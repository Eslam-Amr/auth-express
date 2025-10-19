import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

/**
 * User Model
 * Handles all user-related database operations
 */
class User {
  /**
   * Create a new user
   */
  static async create(userData) {
    const { email, password, role = 'user' } = userData;
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    return await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role
      },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true
      }
    });
  }

  /**
   * Find user by ID
   */
  static async findById(id) {
    return await prisma.user.findUnique({
      where: { id: parseInt(id) },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true
      }
    });
  }

  /**
   * Find user by email
   */
  static async findByEmail(email) {
    return await prisma.user.findUnique({
      where: { email }
    });
  }

  /**
   * Find user by email (without password)
   */
  static async findByEmailSafe(email) {
    return await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true
      }
    });
  }

  /**
   * Get all users with pagination
   */
  static async findAll(options = {}) {
    const {
      page = 1,
      limit = 10,
      search,
      role,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = options;

    const skip = (page - 1) * limit;
    
    // Build where clause
    const where = {};
    
    if (search) {
      where.email = {
        contains: search,
        mode: 'insensitive'
      };
    }
    
    if (role) {
      where.role = role;
    }

    // Build orderBy clause
    const orderBy = {};
    orderBy[sortBy] = sortOrder;

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        select: {
          id: true,
          email: true,
          role: true,
          createdAt: true
        }
      }),
      prisma.user.count({ where })
    ]);

    return {
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Update user
   */
  static async update(id, updateData) {
    const { email, role, password } = updateData;
    const data = {};

    if (email) data.email = email;
    if (role) data.role = role;
    if (password) {
      data.password = await bcrypt.hash(password, 10);
    }

    return await prisma.user.update({
      where: { id: parseInt(id) },
      data,
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true
      }
    });
  }

  /**
   * Delete user
   */
  static async delete(id) {
    return await prisma.user.delete({
      where: { id: parseInt(id) }
    });
  }

  /**
   * Check if user exists
   */
  static async exists(id) {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
      select: { id: true }
    });
    return !!user;
  }

  /**
   * Check if email exists
   */
  static async emailExists(email) {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true }
    });
    return !!user;
  }

  /**
   * Verify password
   */
  static async verifyPassword(email, password) {
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return false;
    }

    return await bcrypt.compare(password, user.password);
  }

  /**
   * Get user statistics
   */
  static async getStats() {
    const [total, byRole] = await Promise.all([
      prisma.user.count(),
      prisma.user.groupBy({
        by: ['role'],
        _count: {
          role: true
        }
      })
    ]);

    return {
      total,
      byRole: byRole.reduce((acc, item) => {
        acc[item.role] = item._count.role;
        return acc;
      }, {})
    };
  }
}

export default User;
