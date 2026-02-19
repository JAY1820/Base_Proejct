import jwt from 'jsonwebtoken';
import { IUser } from '../models/user.model';

if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET must be defined in environment variables');
}
if (!process.env.JWT_REFRESH_SECRET) {
    throw new Error('JWT_REFRESH_SECRET must be defined in environment variables');
}

const SECRET_KEY = process.env.JWT_SECRET;
const REFRESH_SECRET_KEY = process.env.JWT_REFRESH_SECRET;

export const signAccessToken = (user: IUser) => {
    return jwt.sign({ id: user._id, roles: user.roles }, SECRET_KEY, { expiresIn: '15m' });
};

export const signRefreshToken = (user: IUser) => {
    return jwt.sign({ id: user._id, roles: user.roles }, REFRESH_SECRET_KEY, { expiresIn: '7d' });
};

export const verifyAccessToken = (token: string) => {
    try {
        return jwt.verify(token, SECRET_KEY);
    } catch (error) {
        return null;
    }
};

export const verifyRefreshToken = (token: string) => {
    try {
        return jwt.verify(token, REFRESH_SECRET_KEY);
    } catch (error) {
        return null;
    }
};
