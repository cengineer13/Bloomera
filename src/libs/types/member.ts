import { ObjectId } from 'mongoose'
import { MemberStatus, MemberType } from '../enums/member.enum'
import { Request } from 'express'
import { Session } from 'express-session'

// bazadan
export interface Member {
    _id: ObjectId
    memberType: MemberType
    memberStatus: MemberStatus
    memberNick: string
    memberPhone: string
    memberPassword?: string
    memberAddress?: string
    memberDesc?: string
    memberImage?: string
    memberPoints: number
    createdAt: Date
    updatedAt: Date
}

// Sign Up uchun member Type
export interface MemberInput {
    memberType?: MemberType
    memberStatus?: MemberStatus
    memberNick: string
    memberPhone: string
    memberPassword: string
    memberAddress?: string
    memberDesc?: string
    memberImage?: string
    memberPoints?: number
}
export interface MemberUpdateInput {
    _id: ObjectId
    memberStatus?: MemberStatus
    memberNick?: string
    memberPhone?: string
    memberPassword?: string
    memberAddress?: string
    memberDesc?: string
    memberImage?: string
}

export interface LoginInput {
    memberNick: string
    memberPassword: string
}

// export interface AdminRequests extends Request {
//     member: Member
//     session: Session & { member: Member } // Coockie va memberga oid malumoatlar
//     file: Express.Multer.File
//     files: Express.Multer.File[]
// }

// export interface ExtendedRequest extends Request {
//     member: Member
//     file: Express.Multer.File
//     files: Express.Multer.File[]
// }
