import { Router } from 'express'
import adminController from './controllers/admin.controller'

const routerAdmin = Router()

/** Store */
routerAdmin.get('/', adminController.goHome)
routerAdmin
    .get('/login', adminController.getLogin)
    .post('/login', adminController.processLogin)

routerAdmin
    .get('/signup', adminController.getSignup)
    .post('/signup', adminController.processSignup)

/** Products */

/** Users */
export default routerAdmin
