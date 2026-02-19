import { Router } from 'express';
import { getRoles, createRole, updateRolePermissions, deleteRole } from '../controllers/role.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { hasPermission } from '../middlewares/rbac.middleware';

const router = Router();

router.use(authenticate);

// All role management usually requires 'role.manage' permission
router.get('/', hasPermission('role.manage'), getRoles);
router.post('/', hasPermission('role.manage'), createRole);
router.put('/:id/permissions', hasPermission('role.manage'), updateRolePermissions);
router.delete('/:id', hasPermission('role.manage'), deleteRole);

export default router;
