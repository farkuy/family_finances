import { NotFoundError } from "../../../plugins/errorHandler/errors.js";
import { User } from "../../entities/index.js";
import type { CreateUserDto, UpdateUserDto, UserIdDto } from "../../repositories/UserRepository/dto/index.ts";
import type { UserRepository } from "../../repositories/UserRepository/UserRepository.ts";
import type { WalletService } from "../WalletService/WalletService.js";

export class UserService {
    constructor(
        readonly userRepository: UserRepository,
        readonly walletService?: WalletService
    ) { }

    async create(user: CreateUserDto): Promise<User> {
        User.validate(user.email, user.name);

        const newUser = await this.userRepository.create(user)
        this.walletService?.create({ userId: newUser.id, currency: "RUB", quantity: 0 })

        return newUser
    }

    async update(id: UserIdDto, user: UpdateUserDto): Promise<User> {
        User.validate(user.email, user.name);

        return await this.userRepository.update(id, user)
    }

    async findById(id: UserIdDto): Promise<User> {
        return this.getUserOrFail(id)
    }

    async getUserOrFail(userId: UserIdDto): Promise<User> {
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new NotFoundError(`User with id = ${userId} not found`);
        }
        return user;
    }

    async delete(id: UserIdDto): Promise<void> {
        await this.userRepository.delete(id)
    }
}