import { NotFoundError } from "../../../plugins/errorHandler/errors.js";
import { Income } from "../../entities/index.js";
import type { CreateIncomeDto, IncomeId } from "../../repositories/IncomeRepository/dto/index.js";
import type { IncomeRepository } from "../../repositories/IncomeRepository/IncomeRepository.js";
import type { UserRepository } from "../../repositories/UserRepository/UserRepository.js";
import type { UserService } from "../UserService/UserService.js";

export class IncomeService {
    constructor(
        readonly incomeRepository: IncomeRepository,
        readonly userService: UserService
    ) { }

    async create(income: CreateIncomeDto): Promise<Income> {
        await this.userService.getUserOrFail(income.userId);

        return await this.incomeRepository.add(income)
    }

    async findById(id: IncomeId): Promise<Income> {
        const income = await this.incomeRepository.findById(id);
        if (!income) {
            throw new NotFoundError(`Not Found income with id ${id}`);
        }

        return income;
    }

    async findByUserId(userId: number): Promise<Income[]> {
        await this.userService.getUserOrFail(userId);

        return await this.incomeRepository.findByUserId(userId);
    }

    async delete(id: IncomeId): Promise<void> {
        await this.incomeRepository.delete(id)
    }
}