import app from './app';
import { config } from './config';
import { logger } from './core/logger';
import { connectDatabase } from './database';

const startServer = async () => {
    await connectDatabase();

    app.listen(config.port, () => {
        logger.info(`Server running on port ${config.port}`);
    });
};

startServer();
