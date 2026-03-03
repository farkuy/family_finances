import type { SORT } from "../../../plugins/bd/bd.type.js";
import type { Income } from "../../entities/index.js";
import type { CreateIncomeDto, IncomeId } from "./dto/index.js";

export interface IncomeRepository {
    add: (dto: CreateIncomeDto) => Promise<Income>,
    findById: (id: IncomeId) => Promise<Income>,
    findByUserId: (userId: number, sort?: SORT) => Promise<Income[]>
    delete: (dto: IncomeId) => Promise<void>,
}