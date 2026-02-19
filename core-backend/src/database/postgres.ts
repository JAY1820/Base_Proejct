import { Sequelize } from 'sequelize';
import { config } from '../config';
import { logger } from '../core/logger';
import { initUserModel } from '../models/sql/user.model.sql';

export const sequelize = new Sequelize(
    config.dbName || 'my_gsd_test',
    config.dbUser || 'postgres',
    config.dbPassword || 'secret',
    {
        host: config.dbHost || 'localhost',
        dialect: 'postgres',
        logging: (msg) => logger.debug(msg),
    }
);

export const connectPostgres = async () => {
    try {
        await sequelize.authenticate();
        logger.info('PostgreSQL connected successfully');

        // Initialize models
        initUserModel(sequelize);

        // Sync models (dev only, use migrations in prod)
        await sequelize.sync({ alter: true });
        logger.info('PostgreSQL models synced');
    } catch (error) {
        logger.error(error as any, 'PostgreSQL connection failed');
        process.exit(1);
    }
};
