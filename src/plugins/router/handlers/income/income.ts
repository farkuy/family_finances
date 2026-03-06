import type { FastifyInstance } from "fastify";
import { PgIncomeRepository } from "../../../../infrastructure/bd/repositories/Income/IncomeRepository.js";
import { IncomeService } from "../../../../core/services/IncomeService/IncomeService.js";
import { HttpIncomeController } from "../../../../infrastructure/controllers/Income/HttpIncomeController.js";
import { PgUserRepository } from "../../../../infrastructure/bd/repositories/User/PgUserRepository.js";
import { UserService } from "../../../../core/services/UserService/UserService.js";
import { incomeSchema } from "./schema.js";


export function httpIncomeControllersRegister(fastify: FastifyInstance) {
    const userPg = new PgUserRepository(fastify.pg);
    const userSevice = new UserService(userPg)

    const incomePg = new PgIncomeRepository(fastify.pg);
    const incomeService = new IncomeService(incomePg, userSevice);
    const incomeController = new HttpIncomeController(incomeService);

    fastify.post('/income', { schema: incomeSchema }, incomeController.create);
    fastify.get('/income/:id', incomeController.findById);
    fastify.get('/income/user/:id', incomeController.findByUserId);
    fastify.delete('/income/:id', incomeController.delete);
}