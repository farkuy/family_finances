import fastify from 'fastify'
import { initBD, loadEnv } from './plugins/index.js'
import { startRoute } from './plugins/router/index.js'
import { setErrorHandler } from './plugins/errorHandler/index.js'

const server = fastify({
    logger: true,
})

await loadEnv(server)
await initBD(server)
setErrorHandler(server)
await startRoute(server)

server.listen({ port: 8080 }, (err, address) => {
    if (err) {
        server.log.error(err)
        process.exit(1)
    }
    server.log.info(`Server listening at ${address}`)
})