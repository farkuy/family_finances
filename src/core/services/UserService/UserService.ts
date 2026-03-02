import { User } from "../../entities/index.js";
import type { CreateUserDto, UpdateUserDto, UserIdDto } from "../../repositories/UserRepository/dto/index.ts";
import type { UserRepository } from "../../repositories/UserRepository/UserRepository.ts";

export class UserService {
    constructor(
        readonly userRepository: UserRepository
    ) { }

    async create(user: CreateUserDto): Promise<User> {
        const newUser = User.validate(user.email, user.name);
        return await this.userRepository.create(newUser)
    }

    async update(id: UserIdDto, user: UpdateUserDto): Promise<User> {
        const newUser = User.validate(user.email, user.name);
        return await this.userRepository.update(id, newUser)
    }

    async delete(id: UserIdDto): Promise<void> {
        await this.userRepository.delete(id)
    }
}