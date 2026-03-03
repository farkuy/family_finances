import type { FastifyInstance } from "fastify";
import { User } from "../../../../core/entities/index.js";
import type { UserRepository } from "../../../../core/repositories/UserRepository/UserRepository.js";
import type { CreateUserDto, UpdateUserDto, UserIdDto } from "../../../../core/repositories/UserRepository/dto/index.js";
import { ConflictError, NotFoundError } from "../../../../plugins/errorHandler/errors.js";


export class PgUserRepository implements UserRepository {
    constructor(private pg: FastifyInstance['pg']) { }

    async create(dto: CreateUserDto): Promise<User> {
        try {
            const res = await this.pg.query(
                'INSERT INTO users (email, name) VALUES ($1, $2) RETURNING *',
                [dto.email, dto.name]
            )

            return res.rows[0]
        } catch (error: unknown) {
            console.error('Database Error on Create:', error);

            if (error instanceof Error) {
                if ("code" in error && error.code === '23505') {
                    throw new ConflictError("User with this email already exists");
                }
            }

            throw error;
        }
    }

    async update(id: UserIdDto, dto: UpdateUserDto): Promise<User> {
        try {
            const user = User.validate(dto.email, dto.name);
            const res = await this.pg.query(
                'UPDATE users SET email = $1, name = $2 WHERE id = $3 RETURNING *',
                [user.email, user.name, id]
            );

            return res.rows[0];
        } catch (error) {
            throw error
        }

    }

    async findById(id: UserIdDto) {
        try {
            const res = await this.pg.query(
                'SELECT FROM users WHERE id = $1',
                [id]
            );

            return res.rows[0]
        } catch (error) {
            throw error
        }
    }

    async delete(id: UserIdDto) {
        try {
            const res = await this.pg.query(
                'DELETE FROM users WHERE id = $1',
                [id]
            );

            if (res.rowCount === 0) {
                throw new NotFoundError(`User with id ${id} not found`);
            }
        } catch (error) {
            throw error
        }
    }
}


