import mongoose from 'mongoose';
import { config } from '../config';
import { logger } from '../core/logger';
import Permission from '../models/permission.model';
import Role from '../models/role.model';
import { connectDatabase } from '../database';

const permissions = [
    { name: 'user.create', description: 'Create users' },
    { name: 'user.read', description: 'Read users' },
    { name: 'user.update', description: 'Update users' },
    { name: 'user.delete', description: 'Delete users' },
    { name: 'role.manage', description: 'Manage roles and permissions' },
];

const roles = [
    { name: 'admin', permissions: ['user.create', 'user.read', 'user.update', 'user.delete', 'role.manage'] },
    { name: 'user', permissions: ['user.read'] },
];

const seedRBAC = async () => {
    try {
        await connectDatabase();
        logger.info('Seeding RBAC...');

        // 1. Seed Permissions
        const permissionDocs = [];
        for (const perm of permissions) {
            let p = await Permission.findOne({ name: perm.name });
            if (!p) {
                p = await Permission.create(perm);
                logger.info(`Created permission: ${perm.name}`);
            }
            permissionDocs.push(p);
        }

        // 2. Seed Roles
        for (const role of roles) {
            let r = await Role.findOne({ name: role.name });
            if (!r) {
                // Find permission IDs
                const rolePermissions = permissionDocs.filter(p => role.permissions.includes(p.name)).map(p => p._id);
                r = await Role.create({ name: role.name, permissions: rolePermissions });
                logger.info(`Created role: ${role.name}`);
            } else {
                // Update permissions if needed (optional, skipping for now to avoid overwrites)
                const rolePermissions = permissionDocs.filter(p => role.permissions.includes(p.name)).map(p => p._id);
                r.permissions = rolePermissions;
                await r.save();
                logger.info(`Updated role: ${role.name}`);
            }
        }

        logger.info('RBAC Seeding completed successfully');
        process.exit(0);
    } catch (error) {
        logger.error(error, 'Error seeing RBAC');
        process.exit(1);
    }
};

seedRBAC();
