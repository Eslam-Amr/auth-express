// Controllers
export { default as AuthController } from './controllers/auth.js';

// Middleware
export { authenticate, optionalAuth } from './middleware/auth.js';
export { requireAdmin, requireRole, requireOwnershipOrAdmin, requireAuth } from './middleware/role.js';

// Validation
export { validateRegistration, validateLogin, validatePasswordChange } from './validation/auth.js';
export { validateUserUpdate, validateUserId, validatePagination, validateSearch } from './validation/user.js';

// Models
export { default as User } from './models/User.js';
export { default as BaseModel } from './models/BaseModel.js';
