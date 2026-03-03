import type { FastifyReply, FastifyRequest } from "fastify";
import type { IncomeService } from "../../../core/services/IncomeService/IncomeService.js";
import type { Currency } from "../../../core/entities/Currency/Currency.js";
import type { FlowDirection, Owner, Period } from "../../../core/entities/Income/Income.js";
import type { UserPrarams } from "../User/HttpUserControler.js";

type IncomeRequest = {
    Body: {
        userId: number,
        quantity: number,
        currency: Currency,
        period: Period,
        target: Owner[],
        flow_direction: FlowDirection,
    }
};
type IncomePrarams = {
    Params: { id: number }
}

export class HttpIncomeController {
    constructor(private incomeService: IncomeService) { }

    create = async (request: FastifyRequest<IncomeRequest>, reply: FastifyReply) => {
        const income = await this.incomeService.create(request.body)

        reply.code(201).send({
            status: 'success',
            data: income,
            error: null
        });
    }

    findById = async (request: FastifyRequest<IncomePrarams>, reply: FastifyReply) => {
        const { id } = request.params
        const user = await this.incomeService.findById(id)

        reply.code(201).send({
            status: 'success',
            data: user,
            error: null
        });
    }

    findByUserId = async (request: FastifyRequest<UserPrarams>, reply: FastifyReply) => {
        const { id } = request.params
        const user = await this.incomeService.findByUserId(id)

        reply.code(201).send({
            status: 'success',
            data: user,
            error: null
        });
    }

    delete = async (request: FastifyRequest<IncomePrarams>, reply: FastifyReply) => {
        const { id } = request.params
        await this.incomeService.delete(id)

        reply.code(201).send({
            status: 'success',
            data: undefined,
            error: null
        });
    }
}