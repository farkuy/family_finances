import type { FastifyInstance } from "fastify";
import { PgUserRepository } from "../../../../infrastructure/bd/repositories/User/PgUserRepository.js";
import { UserService } from "../../../../core/services/UserService/UserService.js";
import { HttpUserControler } from "../../../../infrastructure/controllers/User/HttpUserControler.js";
import { userSchema } from "./schema.js";
import { PgWalletRepository } from "../../../../infrastructure/bd/repositories/Wallet/PgWalletRepository.js";
import { WalletService } from "../../../../core/services/WalletService/WalletService.js";

export function httpUserControllersRegister(fastify: FastifyInstance) {
    const walletPg = new PgWalletRepository(fastify.pg);
    const walletService = new WalletService(walletPg);

    const userPg = new PgUserRepository(fastify.pg);
    const userService = new UserService(userPg, walletService);
    const userController = new HttpUserControler(userService);

    fastify.post('/user', { schema: userSchema }, userController.create);
    fastify.put('/user/:id', { schema: userSchema }, userController.update);
    fastify.delete('/user/:id', userController.delete);
}