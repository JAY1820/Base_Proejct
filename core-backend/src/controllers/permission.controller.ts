import { Request, Response } from 'express';
import Permission from '../models/permission.model';

export const getPermissions = async (req: Request, res: Response) => {
    try {
        const permissions = await Permission.find();
        res.json(permissions);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching permissions', error });
    }
};
