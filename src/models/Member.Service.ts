import { HttpCode, Message } from '../libs/errors';
import {
	LoginInput,
	Member,
	MemberInput,
	MemberUpdateInput,
} from '../libs/types/member';
import MemberModel from '../schema/Member.model';
import Errors from '../libs/errors';
import { MemberStatus, MemberType } from '../libs/enums/member.enum';
import * as bcrypt from 'bcryptjs';
import { shapeIntoMongooseObjectId } from '../libs/config';

class MemberService {
	private readonly memberModel; //DB ni ozgartirmaslik uchun

	constructor() {
		this.memberModel = MemberModel;
	}

	/** BSSR API */
	// Userlarni olish
	public async getUsers(): Promise<Member[]> {
		const result = await this.memberModel
			.find({ memberType: MemberType.USER })
			.exec();

		if (!result) throw new Errors(HttpCode.NOT_FOUND, Message.NO_DATA_FOUND);
		return result;
	}

	// Update user
	public async updateChosenUser(input: MemberUpdateInput): Promise<Member> {
		input._id = shapeIntoMongooseObjectId(input._id);
		const result = await this.memberModel
			.findByIdAndUpdate({ _id: input._id }, input, { new: true })
			.exec();

		if (!result) throw new Errors(HttpCode.NOT_MODIFIED, Message.UPDATE_FAILED);
		return result;
	}

	/** SPA */

	public async signup(input: MemberInput): Promise<Member> {
		const salt = await bcrypt.genSalt();
		// Faqat ruxsat etilgan maydonlar: memberType, memberPoints kabilar qabul qilinmaydi
		const newMember = {
			memberNick: input.memberNick,
			memberPhone: input.memberPhone,
			// bcrypt orqali passwordni hashlash
			memberPassword: await bcrypt.hash(input.memberPassword, salt),
			memberType: MemberType.USER,
		};

		try {
			const result = await this.memberModel.create(newMember);
			result.memberPassword = '';
			return result.toJSON();
		} catch (err) {
			console.log('Error on user sign up process:', err);
			throw new Errors(HttpCode.BAD_REQUEST, Message.USED_NICK_PHONE);
		}
	}

	public async login(input: LoginInput): Promise<Member> {
		// member hosil qilib Schme modeldan DB ichidan qidiramiz
		const member = await this.memberModel
			.findOne(
				{
					memberNick: input.memberNick,
					memberStatus: { $ne: MemberStatus.DELETE },
				},
				{ memberNick: 1, memberPassword: 1, memberStatus: 1 },
			)
			.exec();

		// agar member DB da mavjud bo'lmasa Error qilamiz va uni controler catchga uzatamiz
		if (!member) throw new Errors(HttpCode.NOT_FOUND, Message.NO_MEMBER_NICK);
		else if (member.memberStatus === MemberStatus.BLOCK) {
			throw new Errors(HttpCode.FORBIDDEN, Message.BLOCKED_USER);
		}

		// agar input pw bn DB dagi hashlanga pw bir xilligni tekshirish
		const isMatch = await bcrypt.compare(
			input.memberPassword,
			member.memberPassword,
		);

		// bir xil bo'lmasa Error qilamiz va uni controler catchga uzatamiz
		if (!isMatch)
			throw new Errors(HttpCode.UNAUTHORIZED, Message.WRONG_PASSWORD);
		console.log("Tizimga muvaffaqiyatli login bo'lindi!");
		return await this.memberModel.findById(member._id).lean().exec();
	}

	public async getStore(): Promise<Member> {
		const result = await this.memberModel
			.findOne({
				memberType: MemberType.STORE,
			})
			.lean()
			.exec();
		if (!result) throw new Errors(HttpCode.NOT_FOUND, Message.NO_DATA_FOUND);
		return result;
	}

	public async getMemberDetail(member: Member): Promise<Member> {
		const memberId = shapeIntoMongooseObjectId(member._id);
		const result = await this.memberModel
			.findOne({ _id: memberId, memberStatus: MemberStatus.ACTIVE })
			.exec();

		if (!result) throw new Errors(HttpCode.NOT_FOUND, Message.NO_DATA_FOUND);
		return result;
	}

	public async updateMember(
		member: Member,
		input: MemberUpdateInput,
	): Promise<Member> {
		const memberId = shapeIntoMongooseObjectId(member._id);

		// Faqat ruxsat etilgan maydonlar: memberType, memberPoints, parol kabilar qabul qilinmaydi
		const { memberNick, memberPhone, memberAddress, memberDesc, memberImage } =
			input;
		const allowed = {
			memberNick,
			memberPhone,
			memberAddress,
			memberDesc,
			memberImage,
		};
		const update = Object.fromEntries(
			Object.entries(allowed).filter(([, value]) => typeof value === 'string'),
		);

		const result = await this.memberModel
			.findOneAndUpdate({ _id: memberId }, { $set: update }, { new: true })
			.exec();

		if (!result) throw new Errors(HttpCode.NOT_MODIFIED, Message.UPDATE_FAILED);
		return result;
	}

	public async getTopUsers(): Promise<Member[]> {
		const result = await this.memberModel
			.find({
				memberStatus: MemberStatus.ACTIVE,
				memberPoints: { $gte: 1 },
			})
			.sort({ memberPoints: 'desc' })
			.limit(4)
			.exec();

		if (!result) throw new Errors(HttpCode.NOT_FOUND, Message.NO_DATA_FOUND);
		return result;
	}

	public async addUserPoint(member: Member, point: number): Promise<Member> {
		const memberId = shapeIntoMongooseObjectId(member._id);
		const result = await this.memberModel
			.findOneAndUpdate(
				{
					_id: memberId,
					memberType: MemberType.USER,
					memberStatus: MemberStatus.ACTIVE,
				},
				{ $inc: { memberPoints: point } },
				{ new: true },
			)
			.exec();
		if (!result) throw new Errors(HttpCode.NOT_MODIFIED, Message.UPDATE_FAILED);
		return result;
	}
}
export default MemberService;
