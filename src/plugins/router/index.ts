import type { FastifyInstance } from "fastify";
import { httpUserControllersRegister } from "./handlers/User/user.js";
import { httpIncomeControllersRegister } from "./handlers/Income/income.js";
import { httpWalletControllersRegister } from "./handlers/Wallet/wallet.js";

async function userRoutes(fastify: FastifyInstance) {
    httpUserControllersRegister(fastify)
    httpIncomeControllersRegister(fastify)
    httpWalletControllersRegister(fastify)
}

export async function startRoute(fastify: FastifyInstance) {
    await fastify.register(userRoutes, { prefix: '/api' })
}