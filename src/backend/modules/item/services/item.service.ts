/* eslint-disable @typescript-eslint/no-explicit-any */
import mongoose from "mongoose";
import ItemEntity from "@/backend/building-blocks/entities/Item.entity";
import connectToDB from "@/backend/utils/database.util";
import { CreateItemDto } from "@/backend/building-blocks/request-dto/item/create-item.dto";

export class ItemService {
  private readonly itemEntity = ItemEntity;

  async findById(id: string | mongoose.Types.ObjectId) {
    await connectToDB();

    const data = await this.itemEntity.findById(id).lean({ virtuals: true });

    if (!data) {
      throw new Error(`Item with id ${id} not found`);
    }

    return data;
  }

  async findByName(name: string) {
    await connectToDB();

    const data = await this.itemEntity
      .findOne({ name })
      .lean({ virtuals: true });

    return data;
  }

  async create(payload: CreateItemDto) {
    await connectToDB();

    const { description, name, price } = payload;

    const existing = await this.findByName(name);

    if (existing) {
      // If it exists but is inactive, reactivate it
      if (!existing.isActive) {
        return await this.itemEntity.findByIdAndUpdate(
          existing._id,
          { $set: { isActive: true, price, description } },
          { new: true },
        );
      }

      // If it exists and is active, throw as before
      throw new Error(
        `Item with name ${name} already exists, please use a different name.`,
      );
    }

    const saved = await this.itemEntity.create({
      name: name?.trim()?.toLowerCase(),
      price,
      description,
    });

    return saved;
  }

  async update(id: mongoose.Types.ObjectId, payload: CreateItemDto) {
    const { name, description, price } = payload;

    const [data, existingName] = await Promise.all([
      this.findById(id),
      this.findByName(name),
    ]);

    if (!data) {
      throw new Error(`Item with id ${id} not found`);
    }

    if (existingName && existingName._id.toString() !== id.toString()) {
      throw new Error(
        `Item with name ${payload.name} already exists, please use a different name.`,
      );
    }

    await connectToDB();

    return await this.itemEntity.findByIdAndUpdate(
      id,
      { name, description, price },
      { new: true }, // return updated document
    );
  }

  async delete(id: mongoose.Types.ObjectId) {
    await connectToDB();

    const item = await this.findById(id);

    return await this.itemEntity.findByIdAndUpdate(
      id,
      { isActive: !item.isActive },
      { new: true },
    );
  }

  async findAll({
    search,
    page = 1,
    limit = 10,
  }: {
    search?: string;
    page?: number;
    limit?: number;
  }) {
    await connectToDB();

    const query: Record<string, any> = {
      isActive: true,
    };

    if (search) {
      query["$or"] = [{ name: { $regex: search, $options: "i" } }];
    }

    const skip = (page - 1) * limit;
    const totalRecords = await this.itemEntity.countDocuments(query);

    const items = await this.itemEntity
      .find(query)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .lean();

    const totalPages = Math.ceil(totalRecords / limit);

    const filteredItems = items.map((item) => ({
      _id: item._id.toString(),
      price: item.price.toString(),
      name: item.name,
      description: item.description,
    }));

    return { data: filteredItems, meta: { page, totalRecords, totalPages } };
  }
}
