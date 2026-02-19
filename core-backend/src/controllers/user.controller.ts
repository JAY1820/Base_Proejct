import { Request, Response } from 'express';
import { userService } from '../services/user.service';

export const getUsers = async (req: Request, res: Response) => {
    try {
        const users = await userService.findAll();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error });
    }
};

export const updateUserRoles = async (req: Request, res: Response) => {
    try {
        const { id } = req.params as { id: string };
        const { roleIds } = req.body;

        const user = await userService.assignRoles(id, roleIds);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({ message: 'User roles updated successfully', user });
    } catch (error) {
        res.status(500).json({ message: 'Error updating user roles', error });
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params as { id: string };
        const success = await userService.delete(id);
        if (!success) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting user', error });
    }
};
