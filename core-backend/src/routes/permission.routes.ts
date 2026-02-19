import { Router } from 'express';
import { getPermissions } from '../controllers/permission.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { hasPermission } from '../middlewares/rbac.middleware';

const router = Router();

router.use(authenticate);

// Listing permissions might be needed by 'role.manage' users to assign them
router.get('/', hasPermission('role.manage'), getPermissions);

export default router;
