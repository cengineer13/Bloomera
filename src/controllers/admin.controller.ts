import { T } from '../libs/types/common';
import { Router, Request, Response } from 'express';
import AdminService from '../models/Admin.service';

const adminController: T = {};

adminController.goHome = (req: Request, res: Response) => {
	try {
		res.send('Home Page');
	} catch (err) {
		console.log('Error, goHome:', err);
	}
};

adminController.getLogin = (req: Request, res: Response) => {
	try {
		res.send('Login Page');
	} catch (err) {
		console.log('Error, getLogin:', err);
	}
};

adminController.getSignup = (req: Request, res: Response) => {
	try {
		res.send('Signup Page');
	} catch (err) {
		console.log('Error, getSignup:', err);
	}
};

export default adminController;
