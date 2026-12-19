import { MemberType } from '../libs/enums/member.enum';
import Errors, { HttpCode, Message } from '../libs/errors';
import { LoginInput, Member, MemberInput } from '../libs/types/member';
import MemberModel from '../schema/Member.model';
import * as bcrypt from 'bcryptjs';
import { shapeIntoMongooseObjectId } from '../libs/config';

class AdminService {
	private readonly memberModel; //DB ni ozgartirmaslik uchun

	constructor() {
		this.memberModel = MemberModel;
	}
	/** SSR */
	/** BOUTIQUE user royxatdan otish */
	public async processSignup(input: MemberInput): Promise<Member> {
		const exist = await this.memberModel
			.findOne({ memberType: MemberType.BOUTIQUE })
			.exec();
		if (exist) throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);

		// bcrypt orqali passwordni hashlash
		const salt = await bcrypt.genSalt();
		const hashedPassword = await bcrypt.hash(input.memberPassword, salt);

		try {
			const created = await this.memberModel.create({
				...input,
				memberPassword: hashedPassword,
			});

			const result = created.toObject() as unknown as Member;
			result.memberPassword = '';
			return result;
		} catch (err) {
			console.log('Error on processSignup:', err);
			throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
		}
	}

	/**Logindan otish */
	public async processLogin(input: LoginInput): Promise<Member> {
		const member = await this.memberModel
			.findOne(
				{ memberNick: input.memberNick },
				{ memberNick: 1, memberPassword: 1 },
			)
			.exec();

		if (!member) throw new Errors(HttpCode.NOT_FOUND, Message.NO_MEMBER_NICK);

		const isMatch = await bcrypt.compare(
			input.memberPassword,
			member.memberPassword,
		);

		if (!isMatch)
			throw new Errors(HttpCode.UNAUTHORIZED, Message.WRONG_PASSWORD);
		console.log("Tizimga muvaffaqiyatli login bo'lindi!");
		const fullMember = await this.memberModel.findById(member._id).exec();
		if (!fullMember)
			throw new Errors(HttpCode.NOT_FOUND, Message.NO_MEMBER_NICK);
		return fullMember.toObject() as unknown as Member;
	}
}

export default AdminService;
