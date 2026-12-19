import cors from 'cors'
import express from 'express'
import path from 'path'
import morgan from 'morgan'
import { MORGAN_FORMAT } from './libs/config'
import routerAdmin from './router-admin'
import routerUser from './router-user'

// 1 - Kirish
const app = express()
// console.log("dirname", __dirname)
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(morgan(MORGAN_FORMAT))
app.use(
    cors({
        credentials: true,
        origin: true,
    })
)

// 2 - Sessions
export default app

// 3- Views
app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')

// 4 - Routers
app.use('/admin', routerAdmin)
app.use('/', routerUser)
