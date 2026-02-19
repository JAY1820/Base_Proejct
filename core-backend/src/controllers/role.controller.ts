import { Request, Response } from 'express';
import Role from '../models/role.model';
import Permission from '../models/permission.model';

export const getRoles = async (req: Request, res: Response) => {
    try {
        const roles = await Role.find().populate('permissions');
        res.json(roles);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching roles', error });
    }
};

export const createRole = async (req: Request, res: Response) => {
    try {
        const { name, permissionIds } = req.body;

        const existingRole = await Role.findOne({ name });
        if (existingRole) {
            return res.status(400).json({ message: 'Role already exists' });
        }

        // Validate permissions
        if (permissionIds && permissionIds.length > 0) {
            const validPermissions = await Permission.find({ _id: { $in: permissionIds } });
            if (validPermissions.length !== permissionIds.length) {
                return res.status(400).json({ message: 'One or more permissions are invalid' });
            }
        }

        const newRole = await Role.create({ name, permissions: permissionIds || [] });
        res.status(201).json(newRole);
    } catch (error) {
        res.status(500).json({ message: 'Error creating role', error });
    }
};

export const updateRolePermissions = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { permissionIds } = req.body;

        const role = await Role.findById(id);
        if (!role) {
            return res.status(404).json({ message: 'Role not found' });
        }

        // Validate permissions
        if (permissionIds) {
            const validPermissions = await Permission.find({ _id: { $in: permissionIds } });
            if (validPermissions.length !== permissionIds.length) {
                return res.status(400).json({ message: 'One or more permissions are invalid' });
            }
            role.permissions = permissionIds;
        }

        await role.save();
        res.json({ message: 'Role permissions updated successfully', role });
    } catch (error) {
        res.status(500).json({ message: 'Error updating role permissions', error });
    }
};

export const deleteRole = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const role = await Role.findByIdAndDelete(id);
        if (!role) {
            return res.status(404).json({ message: 'Role not found' });
        }
        res.json({ message: 'Role deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting role', error });
    }
};
