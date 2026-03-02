import type { FastifyError, FastifyInstance } from "fastify";
import { NotFoundError, ConflictError } from "./errors.js";

export function setErrorHandler(fastify: FastifyInstance) {
    fastify.setErrorHandler((error: FastifyError, _request, reply) => {
        fastify.log.error(error);

        if (error.validation) {
            return reply.code(400).send({
                status: 'error',
                data: null,
                error: error.message
            });
        }

        if (error instanceof NotFoundError) {
            return reply.code(404).send({
                status: 'error',
                data: null,
                error: error.message
            });
        }

        if (error instanceof ConflictError) {
            return reply.code(409).send({
                status: 'error',
                data: null,
                error: error.message
            });
        }

        return reply.code(500).send({
            status: 'error',
            data: null,
            error: error.message
        });
    })

}