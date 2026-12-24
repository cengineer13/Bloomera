import { shapeIntoMongooseObjectId } from '../libs/config';
import { ProductStatus } from '../libs/enums/product.enum';
import Errors, { HttpCode, Message } from '../libs/errors';
import { T } from '../libs/types/common';
import {
	Product,
	ProductInput,
	ProductUpdateInput,
	ProductInquiry,
	ProductSortInquiry,
	ProductListResult,
} from '../libs/types/product';
import ProductModel from '../schema/Product.model';
import { ObjectId } from 'mongoose';
import ViewService from './View.service';
import { ViewInput } from '../libs/types/view';
import { ViewGroup } from '../libs/enums/view.enum';

class ProductService {
	private readonly productModel;
	public viewService;

	constructor() {
		this.productModel = ProductModel;
		this.viewService = new ViewService();
	}

	/** SSR */
	public async getAllProducts(
		query: ProductSortInquiry,
	): Promise<ProductListResult> {
		const page = Number(query.page) || 1;
		const limit = Number(query.limit) || 6;

		const match: Record<string, any> = {};
		if (query.productCollection)
			match.productCollection = query.productCollection;
		if (query.productSize) match.productSize = query.productSize;
		if (query.productStatus) match.productStatus = query.productStatus;

		let sort: Record<string, 1 | -1> = { createdAt: -1 };
		if (query.sort === 'updatedAt') {
			sort = { updatedAt: -1 };
		} else if (query.sort === 'oldest') {
			sort = { createdAt: 1 };
		}

		const result = await this.productModel
			.aggregate([
				{ $match: match },
				{ $sort: sort },
				{
					$facet: {
						list: [{ $skip: (page - 1) * limit }, { $limit: limit }],
						metaCounter: [{ $count: 'total' }],
					},
				},
			])
			.exec();

		const products = result[0]?.list || [];
		const totalProducts = result[0]?.metaCounter[0]?.total || 0;
		const totalPages = Math.ceil(totalProducts / limit) || 1;

		return { products, totalPages, currentPage: page };
	}

	// public async getAllProducts(): Promise<Product[]> {
	// 	const result = await this.productModel.find().exec();
	// 	if (!result) throw new Errors(HttpCode.NOT_FOUND, Message.NO_DATA_FOUND);

	// 	return result;
	// }

	public async createNewProduct(input: ProductInput): Promise<Product> {
		try {
			return await this.productModel.create(input);
		} catch (err) {
			console.error('Error, model: createNewProduct:', err);
			throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
		}
	}

	public async updateChosenProduct(
		id: string,
		input: ProductUpdateInput,
	): Promise<Product> {
		id = shapeIntoMongooseObjectId(id);

		const result = await this.productModel
			.findOneAndUpdate({ _id: id }, input, { new: true })
			.exec();

		if (!result) throw new Errors(HttpCode.NOT_MODIFIED, Message.UPDATE_FAILED);

		return result;
	}

	/** SPA */
	public async getProducts(inquiry: ProductInquiry): Promise<Product[]> {
		console.log('inquiry:', inquiry);
		const match: T = { productStatus: ProductStatus.PROCESS };
		if (inquiry.productCollection)
			match.productCollection = inquiry.productCollection;

		if (inquiry.search) {
			// maxsus belgilar oddiy matn sifatida qidiriladi
			const text = inquiry.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
			match.productName = { $regex: new RegExp(text, 'i') };
		}

		if (inquiry.productSize) match.productSize = inquiry.productSize;
		if (inquiry.minPrice || inquiry.maxPrice) {
			match.productPrice = {};
			if (inquiry.minPrice) match.productPrice.$gte = inquiry.minPrice;
			if (inquiry.maxPrice) match.productPrice.$lte = inquiry.maxPrice;
		}

		const sort: T =
			inquiry.order === 'productPrice'
				? { [inquiry.order]: 1 }
				: { [inquiry.order]: -1 };
		sort._id = -1; // qiymatlar teng bo'lsa ham sahifalarda takrorlanmasligi uchun

		const result = await this.productModel
			.aggregate([
				{ $match: match },
				{ $sort: sort },
				{ $skip: (inquiry.page * 1 - 1) * inquiry.limit },
				{ $limit: inquiry.limit * 1 },
			])
			.exec();
		// if (!result || result.length === 0)
		if (!result) throw new Errors(HttpCode.NOT_FOUND, Message.NO_DATA_FOUND);
		return result;
	}

	public async getProduct(
		memberId: ObjectId | null,
		id: string,
	): Promise<Product> {
		const productId = shapeIntoMongooseObjectId(id);

		let result = await this.productModel
			.findOne({
				_id: productId,
				productStatus: ProductStatus.PROCESS,
			})
			.exec();

		if (!result) throw new Errors(HttpCode.NOT_FOUND, Message.NO_DATA_FOUND);

		// TODO: If authenticated users => first => view log creation
		if (memberId) {
			// Check View  Existance
			const input: ViewInput = {
				memberId: memberId,
				viewRefId: productId,
				viewGroup: ViewGroup.PRODUCT,
			};
			const existView = await this.viewService.checkViewExistance(input);
			console.log('exist view:', !!existView);

			// Insert New View
			if (!existView) {
				console.log('Planning to insert new View');
				await this.viewService.insertMemberView(input);
				// Increase Views
				result = await this.productModel
					.findByIdAndUpdate(
						productId,
						{ $inc: { productViews: +1 } },
						{ new: true },
					)
					.exec();
			}
		}

		return result;
	}
}
export default ProductService;
