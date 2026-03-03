import type { User } from "../../entities/index.js";
import type { CreateUserDto, UpdateUserDto, UserIdDto } from "./dto/index.js";

export interface UserRepository {
    create: (dto: CreateUserDto) => Promise<User>,
    update: (id: UserIdDto, dto: UpdateUserDto) => Promise<User>
    findById: (id: UserIdDto) => Promise<User>
    delete: (id: UserIdDto) => Promise<void>,
}