export interface DashboardStats {
	totalProducts: number;
	activeProducts: number;
	totalCustomers: number;
	blockedCustomers: number;
	totalInventoryValue: number;
	categories: { _id: string; count: number }[];
	statusDistribution: { _id: string; count: number }[];
	lowStockProducts: {
		_id: string;
		productName: string;
		productLeftCount: number;
		productPrice: number;
		productImages: string[];
	}[];
	topCustomers: {
		_id: string;
		memberNick: string;
		memberPhone: string;
		memberPoints: number;
		memberImage?: string;
	}[];
}
