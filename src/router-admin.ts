import { Router } from 'express';
import adminController from './controllers/admin.controller';
import makeUploader from './libs/utils/uploader';

const routerAdmin = Router();

/** Store */
routerAdmin.get('/', adminController.goHome);
routerAdmin
	.get('/login', adminController.getLogin)
	.post('/login', adminController.processLogin);

routerAdmin
	.get('/signup', adminController.getSignup)
	.post(
		'/signup',
		makeUploader('members').single('memberImage'),
		adminController.processSignup,
	);

routerAdmin.get('/logout', adminController.logout);

routerAdmin.get('/check-me', adminController.checkAuthSession);
/** Products */

/** Users */
export default routerAdmin;
