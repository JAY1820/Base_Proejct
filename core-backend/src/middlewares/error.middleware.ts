import { Request, Response, NextFunction } from 'express';
import { HttpException } from '../core/error';
import { logger } from '../core/logger';
import { config } from '../config';

export const errorMiddleware = (
    error: HttpException,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const status = error.status || 500;
    const message = error.message || 'Something went wrong';

    logger.error(`[${req.method}] ${req.path} >> StatusCode:: ${status}, Message:: ${message}`);

    res.status(status).json({
        success: false,
        status,
        message,
        stack: config.isProduction ? undefined : error.stack,
    });
};
