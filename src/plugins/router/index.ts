import type { FastifyInstance } from "fastify";
import { httpUserControllersRegister } from "./handlers/User/user.js";
import { httpIncomeControllersRegister } from "./handlers/income/income.js";

async function userRoutes(fastify: FastifyInstance) {
    httpUserControllersRegister(fastify)
    httpIncomeControllersRegister(fastify)
}

export async function startRoute(fastify: FastifyInstance) {
    await fastify.register(userRoutes, { prefix: '/api' })
}