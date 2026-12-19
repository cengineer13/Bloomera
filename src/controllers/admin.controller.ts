import { T } from '../libs/types/common'
import { Router, Request, Response } from 'express'
import AdminService from '../models/Admin.service'

const adminController: T = {}

adminController.goHome = (req: Request, res: Response) => {
    try {
        console.log('goHome')
        res.render('home')
    } catch (err) {
        console.log('Error on goHome:', err)
    }
}

adminController.getLogin = (req: Request, res: Response) => {
    try {
        res.send('Login Page')
    } catch (err) {
        console.log('Error, getLogin:', err)
    }
}
adminController.processLogin = (req: Request, res: Response) => {
    try {
        res.send('DOne')
    } catch (err) {
        console.log('Error, processLogin:', err)
    }
}

adminController.getSignup = (req: Request, res: Response) => {
    try {
        res.send('Signup Page')
    } catch (err) {
        console.log('Error, getSignup:', err)
    }
}

adminController.processSignup = (req: Request, res: Response) => {
    try {
        res.send('process Signup Done')
    } catch (err) {
        console.log('Error, processSignup:', err)
    }
}

export default adminController
