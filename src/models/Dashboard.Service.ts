import MemberModel from '../schema/Member.model';
import ProductModel from '../schema/Product.model';
import { DashboardStats } from '../libs/types/dashboard';
import { MemberType, MemberStatus } from '../libs/enums/member.enum';
import { ProductStatus } from '../libs/enums/product.enum';

class DashboardService {
	private readonly productModel = ProductModel;
	private readonly memberModel = MemberModel;

	public async getStats(): Promise<DashboardStats> {
		// 1. Mahsulotlar bo'yicha hisob-kitoblar
		const productStats = await this.productModel
			.aggregate([
				{
					$facet: {
						totals: [
							{
								$group: {
									_id: null,
									totalCount: { $sum: 1 },
									activeCount: {
										$sum: {
											$cond: [
												{ $eq: ['$productStatus', ProductStatus.PROCESS] },
												1,
												0,
											],
										},
									},
									totalValue: {
										$sum: { $multiply: ['$productPrice', '$productLeftCount'] },
									},
								},
							},
						],
						categories: [
							{ $group: { _id: '$productCollection', count: { $sum: 1 } } },
						],
						statusDistribution: [
							{ $group: { _id: '$productStatus', count: { $sum: 1 } } },
						],
						lowStock: [
							{
								$match: {
									productLeftCount: { $lte: 5 },
									productStatus: { $ne: ProductStatus.DELETE },
								},
							},
							{ $sort: { productLeftCount: 1 } },
							{ $limit: 5 },
							{
								$project: {
									productName: 1,
									productLeftCount: 1,
									productPrice: 1,
									productImages: 1,
								},
							},
						],
					},
				},
			])
			.exec();

		// 2. Mijozlar bo'yicha hisob-kitoblar
		const customerStats = await this.memberModel
			.aggregate([
				{ $match: { memberType: MemberType.USER } },
				{
					$facet: {
						totals: [
							{
								$group: {
									_id: null,
									totalCount: { $sum: 1 },
									blockedCount: {
										$sum: {
											$cond: [
												{ $eq: ['$memberStatus', MemberStatus.BLOCK] },
												1,
												0,
											],
										},
									},
								},
							},
						],
						topPoints: [
							{ $sort: { memberPoints: -1 } },
							{ $limit: 5 },
							{
								$project: {
									memberNick: 1,
									memberPhone: 1,
									memberPoints: 1,
									memberImage: 1,
								},
							},
						],
					},
				},
			])
			.exec();

		const pTotals = productStats[0]?.totals[0] || {
			totalCount: 0,
			activeCount: 0,
			totalValue: 0,
		};
		const cTotals = customerStats[0]?.totals[0] || {
			totalCount: 0,
			blockedCount: 0,
		};

		return {
			totalProducts: pTotals.totalCount,
			activeProducts: pTotals.activeCount,
			totalCustomers: cTotals.totalCount,
			blockedCustomers: cTotals.blockedCount,
			totalInventoryValue: pTotals.totalValue,
			categories: productStats[0]?.categories || [],
			statusDistribution: productStats[0]?.statusDistribution || [],
			lowStockProducts: productStats[0]?.lowStock || [],
			topCustomers: customerStats[0]?.topPoints || [],
		};
	}
}

export default DashboardService;
