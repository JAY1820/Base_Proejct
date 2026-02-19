import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';
import User, { IUser } from '../models/user.model';
import { IRole } from '../models/role.model';
import { IPermission } from '../models/permission.model';

export const hasPermission = (requiredPermission: string) => {
    return async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            if (!req.user || !req.user.id) {
                return res.status(401).json({ message: 'Unauthorized' });
            }

            // Check if user has the required permission
            // We assume req.user is populated with roles and roles with permissions
            // But req.user from JWT might only have IDs. 
            // BEST PRACTICE: Fetch fresh user with population here to ensure up-to-date permissions
            // OR encode permissions in JWT (but that makes token large and hard to revoke perms)

            // Let's populate from DB
            // We need to cast to any/unknown to access populated fields if IUser interface doesn't strictly support deep population types effortlessly
            // Or we update IUser to allow populated fields. For now, we will just use basic mongoose population.

            const user = await User.findById(req.user.id).populate({
                path: 'roles',
                populate: {
                    path: 'permissions'
                }
            });

            if (!user) {
                return res.status(401).json({ message: 'User not found' });
            }

            // Flatten permissions
            const userPermissions = new Set<string>();
            (user.roles as unknown as IRole[]).forEach(role => {
                (role.permissions as unknown as IPermission[]).forEach(permission => {
                    userPermissions.add(permission.name);
                });
            });

            if (userPermissions.has(requiredPermission)) {
                return next();
            }

            return res.status(403).json({ message: 'Forbidden: Insufficient permissions' });
        } catch (error) {
            return res.status(500).json({ message: 'Error checking permissions', error });
        }
    };
};
