import { Router } from 'express';
import healthCheck from './health-check.js';
import challengesRouter from './challenges.js';
import scenariosRouter from './scenarios.js';
import resourcesRouter from './resources.js';
import emailsRouter from './emails.js';

const router = Router();

export default () => {
    router.get('/health', healthCheck);
    router.use('/challenges', challengesRouter);
    router.use('/scenarios', scenariosRouter);
    router.use('/resources', resourcesRouter);
    router.use('/emails', emailsRouter);

    return router;
};