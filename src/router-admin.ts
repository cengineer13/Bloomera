import { Router } from 'express';
import adminController from './controllers/admin.controller';

const routerAdmin = Router();

routerAdmin.get('/', adminController.goHome);

export default routerAdmin;
