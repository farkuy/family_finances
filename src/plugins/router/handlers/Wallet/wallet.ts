import type { FastifyInstance } from "fastify";
import { UserService } from "../../../../core/services/UserService/UserService.js";
import { WalletService } from "../../../../core/services/WalletService/WalletService.js";
import { PgUserRepository } from "../../../../infrastructure/bd/repositories/User/PgUserRepository.js";
import { PgWalletRepository } from "../../../../infrastructure/bd/repositories/Wallet/PgWalletRepository.js";
import { HttpWalletController } from "../../../../infrastructure/controllers/Wallet/HttpWalletController.js";
import { walletSchema } from "./schema.js";


export function httpWalletControllersRegister(fastify: FastifyInstance) {
    const userPg = new PgUserRepository(fastify.pg);
    const userSevice = new UserService(userPg)

    const walletPg = new PgWalletRepository(fastify.pg);
    const walletService = new WalletService(walletPg, userSevice);
    const walletController = new HttpWalletController(walletService);

    fastify.post('/wallet', { schema: walletSchema }, walletController.create);
    fastify.put('/wallet/:id', walletController.update);
    fastify.get('/wallet/:id', walletController.get);
    fastify.delete('/wallet/:id', walletController.delete);
}