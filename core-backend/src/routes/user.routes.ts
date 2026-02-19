import { Router } from 'express';
import { getUsers, updateUserRoles, deleteUser } from '../controllers/user.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { hasPermission } from '../middlewares/rbac.middleware';

const router = Router();

router.use(authenticate); // Apply authentication to all routes

// List users -> requires 'user.read' permission
router.get('/', hasPermission('user.read'), getUsers);

// Update user roles -> requires 'user.update' or stricter 'role.manage' permission? Let's say 'user.update' for now based on phase 3 seeding or 'role.manage' is better.
// The default seed has 'role.manage' which includes managing roles. Updating a USER's roles fits better under 'user.update' or a specific 'user.manage_roles'.
// Let's stick to 'user.update' for simplicity as defined in seed-rbac.ts, or verify seed-rbac.ts permissions.
// seed-rbac.ts has: user.create, user.read, user.update, user.delete, role.manage.
// Updating a user's roles feels like a 'user.update' operation. So we'll use that.
router.put('/:id/roles', hasPermission('user.update'), updateUserRoles);

// Delete user -> requires 'user.delete' permission
router.delete('/:id', hasPermission('user.delete'), deleteUser);

export default router;
