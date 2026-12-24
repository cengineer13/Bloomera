import OrderItemModel from '../schema/OrderItem.model';
import OrderModel from '../schema/Order.model';
import ProductModel from '../schema/Product.model';
import { Member } from '../libs/types/member';
import {
	Order,
	OrderInquiry,
	OrderItem,
	OrderItemInput,
	OrderUpdateInput,
} from '../libs/types/order';
import { shapeIntoMongooseObjectId } from '../libs/config';
import Errors, { HttpCode, Message } from '../libs/errors';
import { ObjectId } from 'mongoose';
import { OrderStatus } from '../libs/enums/order.enum';
import MemberService from './Member.Service';
import { T } from '../libs/types/common';

class OrderService {
	private readonly orderModel;
	private readonly orderItemModel;
	private readonly productModel;
	private readonly memberService;

	constructor() {
		this.orderModel = OrderModel;
		this.orderItemModel = OrderItemModel;
		this.productModel = ProductModel;
		this.memberService = new MemberService();
	}

	public async createOrder(
		member: Member,
		input: OrderItemInput[],
	): Promise<Order> {
		const memberId = shapeIntoMongooseObjectId(member._id);
		const amount = input.reduce((accumulator: number, item: OrderItemInput) => {
			return accumulator + item.itemPrice * item.itemQuantity;
		}, 0);

		const delivery = amount < 500000 ? 50000 : 0;

		try {
			const newOrder: Order = await this.orderModel.create({
				orderTotal: amount + delivery,
				orderDelivery: delivery,
				memberId: memberId,
			});

			const orderId = newOrder._id;
			console.log('OrderId:', orderId);
			// TODO: create order items
			await this.recordOrderItems(orderId, input);
			return newOrder;
		} catch (err) {
			console.log('Error, model: createOrder:', err);
			throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
		}
	}

	private async recordOrderItems(
		orderId: ObjectId,
		input: OrderItemInput[],
	): Promise<void> {
		const promisedList = input.map(async (item: OrderItemInput) => {
			item.orderId = orderId;
			item.productId = shapeIntoMongooseObjectId(item.productId);
			await this.orderItemModel.create(item);

			return 'INSERTED';
		});
		// console.log("promised List:", promisedList);
		const orderItemState = await Promise.all(promisedList);
		console.log('orderItemState', orderItemState);
	}

	public async getMyOrders(
		member: Member,
		inquiry: OrderInquiry,
	): Promise<Order[]> {
		const memberId = shapeIntoMongooseObjectId(member._id);
		const matches = { memberId: memberId, orderStatus: inquiry.orderStatus };

		const result = await this.orderModel
			.aggregate([
				{ $match: matches },
				{ $sort: { updatedAt: -1 } },
				{ $skip: (inquiry.page - 1) * inquiry.limit },
				{ $limit: inquiry.limit },
				{
					$lookup: {
						from: 'orderItems',
						localField: '_id', //hozirgi collectiondagi _id
						foreignField: 'orderId', // boshqa collectiondagi dataset id
						as: 'orderItems',
					},
				},
				{
					$lookup: {
						from: 'products',
						localField: 'orderItems.productId',
						foreignField: '_id',
						as: 'productData',
					},
				},
			])
			.exec();
		if (!result) throw new Errors(HttpCode.NOT_FOUND, Message.NO_DATA_FOUND);

		return result;
	}

	public async updateOrder(
		member: Member,
		input: OrderUpdateInput,
	): Promise<Order> {
		const memberId = shapeIntoMongooseObjectId(member._id),
			orderId = shapeIntoMongooseObjectId(input.orderId),
			orderStatus = input.orderStatus;

		// To'lov faqat PAUSE holatidan o'tadi, takroriy so'rov ombor va ballga ta'sir qilmaydi
		const match: T = { memberId: memberId, _id: orderId };
		if (orderStatus === OrderStatus.PROCESS)
			match.orderStatus = OrderStatus.PAUSE;
		// Yakunlash faqat PROCESS holatidan o'tadi, ball bir marta qo'shiladi
		if (orderStatus === OrderStatus.FINISH)
			match.orderStatus = OrderStatus.PROCESS;

		const result = await this.orderModel
			.findOneAndUpdate(
				match,
				{ orderStatus: orderStatus },
				{ new: true },
			)
			.exec();
		if (!result) throw new Errors(HttpCode.NOT_MODIFIED, Message.UPDATE_FAILED);

		// orderStatus PAUSE => PROCESS o'tsa mahsulotlar ombordan ayiriladi
		if (orderStatus === OrderStatus.PROCESS) {
			try {
				await this.reduceStock(orderId);
			} catch (err) {
				// Mahsulot yetmasa buyurtma to'lanmagan holatga qaytadi
				await this.orderModel
					.findByIdAndUpdate(orderId, { orderStatus: OrderStatus.PAUSE })
					.exec();
				throw err;
			}
		}

		// orderStatus PROCESS => FINISH o'tsa memberPoints ++1
		if (orderStatus === OrderStatus.FINISH) {
			await this.memberService.addUserPoint(member, 1);
		}
		return result;
	}

	/** Buyurtmadagi mahsulotlarni ombordan ayiradi, birortasi yetmasa hammasini qaytaradi */
	private async reduceStock(orderId: ObjectId): Promise<void> {
		const orderItems: OrderItem[] = await this.orderItemModel
			.find({ orderId: orderId })
			.exec();
		const reduced: OrderItem[] = [];

		try {
			for (const item of orderItems) {
				const product =
					item.itemQuantity > 0
						? await this.productModel
								.findOneAndUpdate(
									{
										_id: item.productId,
										productLeftCount: { $gte: item.itemQuantity },
									},
									{ $inc: { productLeftCount: -item.itemQuantity } },
								)
								.exec()
						: null;
				if (!product)
					throw new Errors(HttpCode.BAD_REQUEST, Message.OUT_OF_STOCK);
				reduced.push(item);
			}
		} catch (err) {
			console.log('Error, model: reduceStock:', err);
			for (const item of reduced) {
				await this.productModel
					.findByIdAndUpdate(item.productId, {
						$inc: { productLeftCount: item.itemQuantity },
					})
					.exec();
			}
			throw err;
		}
	}
}

export default OrderService;
