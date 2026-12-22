import { Router } from 'express';
import storeController from './controllers/store.controller';
import makeUploader from './libs/utils/uploader';
import productController from './controllers/product.controller';

const routerAdmin = Router();

/** Store */
routerAdmin.get('/', storeController.goHome);
routerAdmin
	.get('/login', storeController.getLogin)
	.post('/login', storeController.processLogin);

routerAdmin
	.get('/signup', storeController.getSignup)
	.post(
		'/signup',
		makeUploader('members').single('memberImage'),
		storeController.processSignup,
	);

routerAdmin.get('/logout', storeController.logout);
routerAdmin.get('/check-me', storeController.checkAuthSession);

/** Products */
routerAdmin.get('/product/all', productController.getProducts);

/** Users */
export default routerAdmin;
