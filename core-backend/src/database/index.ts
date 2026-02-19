import mongoose from 'mongoose';
import { config } from '../config';
import { logger } from '../core/logger';
import { connectPostgres } from './postgres';

export const connectDatabase = async () => {
    if (config.dbType === 'postgres') {
        await connectPostgres();
    } else {
        try {
            await mongoose.connect(config.mongoUri);
            logger.info('MongoDB connected successfully');
        } catch (error) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            logger.error(error as any, 'MongoDB connection failed');
            process.exit(1);
        }
    }
};
