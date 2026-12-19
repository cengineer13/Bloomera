import { T } from '../libs/types/common';
import { Router, Request, Response } from 'express';
import AdminService from '../models/Admin.service';
import { AdminRequests, LoginInput, MemberInput } from '../libs/types/member';
import Errors, { HttpCode, Message } from '../libs/errors';
import { MemberType } from '../libs/enums/member.enum';

const adminService = new AdminService();

const adminController: T = {};

adminController.goHome = (req: Request, res: Response) => {
	try {
		console.log('goHome');
		res.render('home');
	} catch (err) {
		console.log('Error on goHome:', err);
	}
};

adminController.getSignup = (req: Request, res: Response) => {
	try {
		res.render('signup');
	} catch (err) {
		console.log('Error on goHome:', err);
		res.redirect('/admin');
	}
};
adminController.processSignup = async (req: AdminRequests, res: Response) => {
	try {
		console.log('Process Signup');
		// Requestdan file ni olish
		const file = req.file;
		if (!file)
			throw new Errors(HttpCode.BAD_REQUEST, Message.SOMETHING_WENT_WRONG);
		//Yangi member hosil qilish
		const newMember: MemberInput = req.body;
		newMember.memberImage = file?.path.replace(/\\/g, '/');
		newMember.memberType = MemberType.BOUTIQUE;
		console.log('file:', file);

		const result = await adminService.processSignup(newMember);
		// Sessions - part
		req.session.member = result;
		// session succesfully browser ichidagi coockie ga sid nijoylaydi/
		// Shuningdek DB sessions collectioniga joylab keyingi browserga response qaytaradi
		req.session.save(function () {
			res.redirect('/admin/product/all');
			console.log('Sign Up Done');
		});
	} catch (err) {
		console.log('Error Process Signup:', err);
		const message =
			err instanceof Errors ? err.message : Message.SOMETHING_WENT_WRONG;
		res.send(
			`<script> alert("${message}"); window.location.replace('/admin/signup') </script>`,
		);
	}
};

adminController.getLogin = (req: Request, res: Response) => {
	try {
		console.log('getLogin');
		res.render('login');
	} catch (err) {
		console.log('Error on goHome:', err);
		res.redirect('/admin');
	}
};

adminController.processLogin = async (req: AdminRequests, res: Response) => {
	try {
		console.log('Process Login');

		const input: LoginInput = req.body;

		const result = await adminService.processLogin(input);
		// Sessions - part
		req.session.member = result;
		req.session.save(function () {
			// res.redirect('/admin/product/all');
			res.send(result);
		});
	} catch (err) {
		console.log('Error on Process Login:', err);
		const message =
			err instanceof Errors ? err.message : Message.SOMETHING_WENT_WRONG;
		res.send(
			`<script> alert("${message}"); window.location.replace('/admin/login') </script>`,
		);
	}
};

adminController.logout = async (req: AdminRequests, res: Response) => {
	try {
		console.log('Process Logout');

		req.session.destroy(function () {
			res.redirect('/admin');
		});
	} catch (err) {
		console.log('Error on Logout process:', err);
		res.redirect('/admin');
	}
};

adminController.checkAuthSession = async (
	req: AdminRequests,
	res: Response,
) => {
	try {
		console.log('checkAuthSession');
		if (req.session?.member)
			res.send(
				`<script> alert("Hi, ${req.session.member.memberNick}") </script>`,
			);
		else res.send(`<script> alert('${Message.NOT_AUTHENTICATED}') </script>`);
	} catch (err) {
		console.log('Error on checkAuthSession:', err);
		res.send(err);
	}
};

export default adminController;
