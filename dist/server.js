"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fastify_1 = __importDefault(require("fastify"));
const fastify = (0, fastify_1.default)({
    logger: true
});
// Home route
fastify.get('/', async (request, reply) => {
    return {
        message: 'Welcome to my Fastify application!'
    };
});
// Health check route
fastify.get('/health', async (request, reply) => {
    return {
        status: 'OK',
        message: 'Application is running'
    };
});
// Start server
const start = async () => {
    try {
        await fastify.listen({
            port: 3000,
            host: '0.0.0.0'
        });
        console.log('Server running on port 3000');
    }
    catch (error) {
        fastify.log.error(error);
        process.exit(1);
    }
};
start();
