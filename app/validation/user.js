/**
 * User validation rules and middleware
 */

/**
 * Validate user update data
 */
export const validateUserUpdate = (req, res, next) => {
  const { email, role } = req.body;
  const errors = [];

  // Email validation (if provided)
  if (email && !isValidEmail(email)) {
    errors.push('Please provide a valid email address');
  }

  // Role validation (if provided)
  if (role && !['user', 'admin', 'moderator'].includes(role)) {
    errors.push('Invalid role. Must be one of: user, admin, moderator');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

/**
 * Validate user ID parameter
 */
export const validateUserId = (req, res, next) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: 'User ID is required'
    });
  }

  if (!isValidId(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid user ID format'
    });
  }

  next();
};

/**
 * Validate pagination parameters
 */
export const validatePagination = (req, res, next) => {
  const { page = 1, limit = 10 } = req.query;
  const errors = [];

  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);

  if (isNaN(pageNum) || pageNum < 1) {
    errors.push('Page must be a positive integer');
  }

  if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
    errors.push('Limit must be between 1 and 100');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  // Add validated values to request
  req.pagination = {
    page: pageNum,
    limit: limitNum,
    skip: (pageNum - 1) * limitNum
  };

  next();
};

/**
 * Validate search parameters
 */
export const validateSearch = (req, res, next) => {
  const { search, role, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
  const errors = [];

  // Search validation
  if (search && typeof search !== 'string') {
    errors.push('Search term must be a string');
  }

  // Role filter validation
  if (role && !['user', 'admin', 'moderator'].includes(role)) {
    errors.push('Invalid role filter');
  }

  // Sort validation
  const allowedSortFields = ['id', 'email', 'role', 'createdAt'];
  if (!allowedSortFields.includes(sortBy)) {
    errors.push(`Invalid sort field. Must be one of: ${allowedSortFields.join(', ')}`);
  }

  if (!['asc', 'desc'].includes(sortOrder)) {
    errors.push('Sort order must be either "asc" or "desc"');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  // Add validated values to request
  req.search = {
    search: search?.trim(),
    role,
    sortBy,
    sortOrder
  };

  next();
};

/**
 * Helper function to validate email format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Helper function to validate ID format
 */
function isValidId(id) {
  return /^\d+$/.test(id);
}
