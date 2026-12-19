import express, { Request, Response } from 'express';
import { Router } from 'express';
import memberController from './controllers/member.controller';
import makeUploader from './libs/utils/uploader';

//React FrontEnd uchun
const routerUser = Router();

// /** Member API*/
// routerUser.get('/member/restaurant', memberController.getRestaurant);
// routerUser.post('/member/login', memberController.login);
// routerUser.post('/member/signup', memberController.signup);
// routerUser.post(
// 	'/member/logout',
// 	memberController.verifyAuth,
// 	memberController.logout,
// );

// routerUser.get(
// 	'/member/detail',
// 	memberController.verifyAuth,
// 	memberController.getMemberDetail,
// );

// routerUser.post(
// 	'/member/update',
// 	memberController.verifyAuth,
// 	makeUploader('members').single('memberImage'),
// 	memberController.updateMember,
// );

// routerUser.get('/member/top-users', memberController.getTopUsers);

// /** Product API */
// routerUser.get('/product/all', productController.getProducts);
// routerUser.get(
// 	'/product/:id',
// 	memberController.retriveAuth,
// 	productController.getProduct,
// );

// /** Order API */
// routerUser.post(
// 	'/order/create',
// 	memberController.verifyAuth,
// 	orderController.createOrder,
// );
// routerUser.get(
// 	'/order/all',
// 	memberController.verifyAuth,
// 	orderController.getMyOrders,
// );
// routerUser.post(
// 	'/order/update',
// 	memberController.verifyAuth,
// 	orderController.updateOrder,
// );

export default routerUser;
