import mongoose, { Schema } from 'mongoose';
import {
	ProductCollection,
	ProductStatus,
	ProductSize,
} from '../libs/enums/product.enum';

//Scheme based
const productScheme = new Schema(
	{
		productStatus: {
			type: String,
			enum: ProductStatus,
			default: ProductStatus.PAUSE,
		},

		productCollection: {
			type: String,
			enum: ProductCollection,
			required: true,
		},

		productName: {
			type: String,
			required: true,
		},

		productPrice: {
			type: Number,
			required: true,
		},

		productLeftCount: {
			type: Number,
			required: true,
		},

		productSize: {
			type: String,
			enum: ProductSize,
			default: ProductSize.NORMAL,
		},
		productQuantity: {
			type: Number,
			required: false,
			min: 1, // ixtiyoriy: manfiy yoki 0 kiritilmasligi uchun
		},
		productDesc: {
			type: String,
		},

		productImages: {
			type: [String],
			default: [],
		},

		productViews: {
			type: Number,
			default: 0,
		},
	},
	{ timestamps: true }, // createdAt, updatedAt qurib beradi
);

productScheme.index(
	{ productName: 1, productSize: 1, productVolume: 1 },
	{ unique: true },
);
export default mongoose.model('Product', productScheme);
