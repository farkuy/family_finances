import type { FastifyInstance } from "fastify";
import postgres from '@fastify/postgres'

export const initBD = async (fastify: FastifyInstance) => {
    fastify.log.info('Start inited data base')

    const env = fastify.getEnvs<{
        DB_USER: string;
        DB_PASSWORD: string;
        DB_HOST: string;
        DB_PORT: string;
        DB_NAME: string;
    }>();
    const path = `postgres://${env.DB_USER}:${env.DB_PASSWORD}@${env.DB_HOST}:${env.DB_PORT}/${env.DB_NAME}`

    try {
        await fastify.register(postgres, {
            connectionString: path
        })
        fastify.log.info('server connected to bd')


        await fastify.pg.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`
        );

        await fastify.pg.query(`
            CREATE TABLE IF NOT EXISTS income (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL,
                wallet_id INTEGER NOT NULL, 
                quantity DECIMAL(10,2) NOT NULL,
                currency VARCHAR(5) NOT NULL CHECK (currency IN ('RUB', 'USD', 'EUR')),
                period VARCHAR(20) NOT NULL CHECK (period IN ('monthly', 'multi-month', 'yearly', 'one-time')),
                flow_direction VARCHAR(20) NOT NULL CHECK (flow_direction IN ('income', 'assets', 'debts')),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`
        );

        await fastify.pg.query(`
            CREATE TABLE IF NOT EXISTS wallet (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL,
                quantity DECIMAL(10,2) NOT NULL,
                currency VARCHAR(5) NOT NULL CHECK (currency IN ('RUB', 'USD', 'EUR'))
            )`
        );


        await fastify.after()
        fastify.log.info('Database initialization successful')
    } catch (error) {
        fastify.log.error(`Database initialization failed: ${error}`);
        process.exit(1)
    }
}