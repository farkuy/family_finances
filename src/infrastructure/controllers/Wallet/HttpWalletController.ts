import type { FastifyReply, FastifyRequest } from "fastify";
import type { WalletService } from "../../../core/services/WalletService/WalletService.js";
import type { WalletId } from "../../../core/repositories/WalletRepository/dto/index.js";
import type { Currency } from "../../../core/entities/Currency/Currency.js";
import type { UserIdDto } from "../../../core/repositories/UserRepository/dto/index.js";

type WalletRequest = {
    Body: {
        userId: number,
        quantity: number,
        currency: Currency,
    }
};
export type WalletPrarams = {
    Params: { id: WalletId }
}

type UserIdQuery = {
    Querystring: { userId: UserIdDto };
};

export class HttpWalletController {
    constructor(private walletService: WalletService) { }

    create = async (request: FastifyRequest<WalletRequest>, reply: FastifyReply) => {
        const user = await this.walletService.create(request.body)

        reply.code(201).send({
            status: 'success',
            data: user,
            error: null
        });
    }

    update = async (request: FastifyRequest<WalletRequest & WalletPrarams>, reply: FastifyReply) => {
        const { id } = request.params
        const user = await this.walletService.update(id, request.body)

        reply.code(201).send({
            status: 'success',
            data: user,
            error: null
        });
    }

    get = async (request: FastifyRequest<WalletPrarams & UserIdQuery>, reply: FastifyReply) => {
        const { params: { id }, query: { userId } } = request
        await this.walletService.get(id, userId)

        reply.code(200).send({
            status: 'success',
            data: undefined,
            error: null
        });
    }

    delete = async (request: FastifyRequest<WalletPrarams & UserIdQuery>, reply: FastifyReply) => {
        const { params: { id }, query: { userId } } = request
        await this.walletService.delete(id, userId)

        reply.code(200).send({
            status: 'success',
            data: undefined,
            error: null
        });
    }
}