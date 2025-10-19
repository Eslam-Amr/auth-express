import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Base Model Class
 * Provides common database operations that can be extended by other models
 */
class BaseModel {
  constructor(modelName) {
    this.model = prisma[modelName];
    this.modelName = modelName;
  }

  /**
   * Find record by ID
   */
  async findById(id) {
    return await this.model.findUnique({
      where: { id: parseInt(id) }
    });
  }

  /**
   * Find all records with pagination
   */
  async findAll(options = {}) {
    const {
      page = 1,
      limit = 10,
      where = {},
      orderBy = { createdAt: 'desc' },
      select
    } = options;

    const skip = (page - 1) * limit;

    const [records, total] = await Promise.all([
      this.model.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        ...(select && { select })
      }),
      this.model.count({ where })
    ]);

    return {
      [this.modelName]: records,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Create a new record
   */
  async create(data) {
    return await this.model.create({
      data
    });
  }

  /**
   * Update record by ID
   */
  async update(id, data) {
    return await this.model.update({
      where: { id: parseInt(id) },
      data
    });
  }

  /**
   * Delete record by ID
   */
  async delete(id) {
    return await this.model.delete({
      where: { id: parseInt(id) }
    });
  }

  /**
   * Check if record exists
   */
  async exists(id) {
    const record = await this.model.findUnique({
      where: { id: parseInt(id) },
      select: { id: true }
    });
    return !!record;
  }

  /**
   * Count records
   */
  async count(where = {}) {
    return await this.model.count({ where });
  }

  /**
   * Find first record matching criteria
   */
  async findFirst(where) {
    return await this.model.findFirst({ where });
  }

  /**
   * Find many records matching criteria
   */
  async findMany(where, options = {}) {
    return await this.model.findMany({
      where,
      ...options
    });
  }

  /**
   * Update many records
   */
  async updateMany(where, data) {
    return await this.model.updateMany({
      where,
      data
    });
  }

  /**
   * Delete many records
   */
  async deleteMany(where) {
    return await this.model.deleteMany({ where });
  }

  /**
   * Get aggregated data
   */
  async aggregate(aggregateData) {
    return await this.model.aggregate(aggregateData);
  }

  /**
   * Group by field
   */
  async groupBy(groupByData) {
    return await this.model.groupBy(groupByData);
  }

  /**
   * Raw query
   */
  async rawQuery(query) {
    return await prisma.$queryRaw(query);
  }

  /**
   * Transaction
   */
  async transaction(callback) {
    return await prisma.$transaction(callback);
  }
}

export default BaseModel;
