import type { FastifyReply, FastifyRequest } from "fastify";
import type { UserService } from "../../../core/services/UserService/UserService.js";

type UserRequest = {
    Body: { email: string; name: string }
};

type UserPrarams = {
    Params: { id: string }
}


export class HttpUserControler {
    constructor(private userService: UserService) { }

    create = async (request: FastifyRequest<UserRequest>, reply: FastifyReply) => {
        const { email, name } = request.body
        const user = await this.userService.create({
            email,
            name,
        })

        return reply.code(201).send({
            status: 'success',
            data: user,
            error: null
        });
    }

    update = async (request: FastifyRequest<UserRequest & UserPrarams>, reply: FastifyReply) => {
        const { id } = request.params
        const { email, name } = request.body
        const user = await this.userService.update(id, {
            email,
            name,
        })

        return reply.code(201).send({
            status: 'success',
            data: user,
            error: null
        });
    }

    delete = async (request: FastifyRequest<UserPrarams>, reply: FastifyReply) => {
        const { id } = request.params
        await this.userService.delete(id)

        return reply.code(201).send({
            status: 'success',
            data: undefined,
            error: null
        });
    }
}