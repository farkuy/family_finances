import type { FastifyInstance } from "fastify";
import type { WalletRepository } from "../../../../core/repositories/WalletRepository/WalletRepository.js";
import type { WalletDto, WalletId } from "../../../../core/repositories/WalletRepository/dto/index.js";
import { NotFoundError } from "../../../../plugins/errorHandler/errors.js";
import type { UserIdDto } from "../../../../core/repositories/UserRepository/dto/index.js";


export class PgWalletRepository implements WalletRepository {
    constructor(private pg: FastifyInstance['pg']) { }

    async create(dto: WalletDto) {
        try {
            const res = await this.pg.query(
                `INSERT INTO wallet (user_id, quantity, currency) 
                 VALUES ($1, $2, $3) 
                 RETURNING *`,
                [dto.userId, dto.quantity, dto.currency]
            );

            if (!res.rows[0]) {
                throw new NotFoundError('Failed to create wallet');
            }

            return res.rows[0];
        } catch (error: unknown) {
            console.error('Database Error on Create Wallet:', error);
            throw error;
        }
    }

    async update(id: WalletId, dto: WalletDto) {
        try {
            const res = await this.pg.query(
                `UPDATE wallet 
                    SET quantity = $1,
                        currency = $2,
                    WHERE id = $3 AND user_id = $4
                    RETURNING *`,
                [dto.quantity, dto.currency, id, dto.userId]
            );


            if (!res.rows[0]) {
                throw new NotFoundError(`Wallet with id ${id} not found`);
            }

            return res.rows[0];
        } catch (error: unknown) {
            console.error('Database Error on Update Wallet:', error);
            throw error;
        }
    }

    async get(id: WalletId, userId: UserIdDto) {
        try {
            const res = await this.pg.query(
                `SELECT * FROM wallet  WHERE id = $1 AND user_id = $2`,
                [id, userId]
            );

            if (!res.rows[0]) {
                throw new NotFoundError(`Wallet with id ${id} not found for user ${userId}`);
            }

            return res.rows[0];
        } catch (error: unknown) {
            console.error('Database Error on Get Wallet:', error);
            throw error;
        }
    }

    async delete(id: WalletId, userId: UserIdDto) {
        try {
            await this.pg.query(
                `DELETE FROM wallet WHERE id = $1 AND user_id = $2`,
                [id, userId]
            );
        } catch (error: unknown) {
            console.error('Database Error on Delete Wallet:', error);
            throw error;
        }
    }
}