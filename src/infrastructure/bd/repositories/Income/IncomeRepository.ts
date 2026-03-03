import type { FastifyInstance } from "fastify";
import type { Income } from "../../../../core/entities/index.js";
import type { CreateIncomeDto, IncomeId } from "../../../../core/repositories/IncomeRepository/dto/index.js";
import type { IncomeRepository } from "../../../../core/repositories/IncomeRepository/IncomeRepository.js";
import { NotFoundError } from "../../../../plugins/errorHandler/errors.js";
import type { SORT } from "../../../../plugins/bd/bd.type.js";

export class PgIncomeRepository implements IncomeRepository {
    constructor(private pg: FastifyInstance['pg']) { }

    async add(dto: CreateIncomeDto): Promise<Income> {
        try {
            const res = await this.pg.query<Income>(
                'INSERT INTO income (user_id, quantity, currency, period, flow_direction) VALUES ($1, $2, $3, $4, $5) RETURNING *',
                [dto.userId, dto.quantity, dto.currency, dto.period, dto.flow_direction]
            )
            if (!res.rows[0]) {
                throw new NotFoundError(`Failed create income`);
            }

            return res.rows[0]
        } catch (error: unknown) {
            console.error('Database Error on Create:', error);
            throw error;
        }
    }

    async findById(id: IncomeId): Promise<Income> {
        try {
            const res = await this.pg.query<Income>(
                'SELECT * FROM income WHERE id = $1',
                [id]
            );

            if (!res.rows[0]) {
                throw new NotFoundError(`Not Found income with id ${id}`);
            }

            return res.rows[0];
        } catch (error: unknown) {
            console.error('Database Error on Create:', error);
            throw error;
        }
    }

    async findByUserId(userId: number, sort: SORT = "DESC"): Promise<Income[]> {
        try {
            const res = await this.pg.query<Income>(
                `SELECT * FROM income WHERE "user_id" = $1 ORDER BY created_at ${sort}`,
                [userId]
            );
            return res.rows;
        } catch (error: unknown) {
            console.error('Database Error on Create:', error);
            throw error;
        }
    }

    async delete(id: IncomeId) {
        try {
            const res = await this.pg.query(
                'DELETE FROM income WHERE id = $1',
                [id]
            );

            if (res.rowCount === 0) {
                throw new NotFoundError(`Income with id ${id} not found`);
            }
        } catch (error) {
            throw error
        }

    }
}