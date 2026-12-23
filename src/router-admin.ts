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
routerAdmin.get(
	'/product/all',
	storeController.verifyStore,
	productController.getAllProducts,
);
routerAdmin.post(
	'/product/create',
	storeController.verifyStore,
	makeUploader('products').array('productImages', 5), // universal
	// uploadProductImage.single('productImage') - maxsus holat uchun
	productController.createNewProduct,
);

routerAdmin.post(
	'/product/:id',
	storeController.verifyStore,
	makeUploader('products').array('productImages', 5),
	productController.updateChosenProduct,
);

//** User */
routerAdmin.get(
	'/users/all',
	storeController.verifyStore,
	storeController.getUsers,
);

routerAdmin.post(
	'/user/edit',
	storeController.verifyStore,
	storeController.updateChosenUser,
);

/**Dashboard */
routerAdmin.get(
	'/dashboard',
	storeController.verifyStore,
	storeController.getDashboard,
);

export default routerAdmin;
