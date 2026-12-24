import {
	ProductCollection,
	ProductSize,
	ProductStatus,
} from '../enums/product.enum';
import { ObjectId } from 'mongoose';
export interface Product {
	_id: ObjectId;
	productStatus: ProductStatus;
	productCollection: ProductCollection;
	productName: string;
	productPrice: number;
	productLeftCount: number;
	productSize?: ProductSize;
	productQuantity?: number;
	productDesc?: string;
	productImages: string[];
	productViews: number;
}

export interface ProductInput {
	productStatus?: ProductStatus;
	productCollection: ProductCollection;
	productName: string;
	productPrice: number;
	productLeftCount: number;
	productSize?: ProductSize;
	productQuantity?: number;
	productDesc?: string;
	productImages?: string[];
	productViews?: number;
}

export interface ProductUpdateInput {
	_id: ObjectId;
	productStatus?: ProductStatus;
	productCollection?: ProductCollection;
	productName?: string;
	productPrice?: number;
	productLeftCount?: number;
	productSize?: ProductSize;
	productQuantity?: number;
	productDesc?: string;
	productImages?: string[];
	productViews?: number;
}

export interface ProductInquiry {
	order: string;
	page: number;
	limit: number;
	productCollection?: ProductCollection;
	search?: string;
	productSize?: ProductSize;
	minPrice?: number;
	maxPrice?: number;
}

/** Filter, saralash va pagination so'rov parametrlari */
export interface ProductSortInquiry {
	page?: number;
	limit?: number;
	productCollection?: ProductCollection;
	productSize?: ProductSize;
	productStatus?: ProductStatus;
	sort?: 'createdAt' | 'updatedAt' | 'oldest' | string;
}

/** getAllProducts metodidan qaytadigan javob */
export interface ProductListResult {
	products: Product[];
	totalPages: number;
	currentPage: number;
}
