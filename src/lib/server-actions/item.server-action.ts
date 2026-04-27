/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import "reflect-metadata";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import { CreateItemDto } from "@/backend/building-blocks/request-dto/item/create-item.dto";
import { ItemService } from "@/backend/modules/item/services/item.service";
import { validateDto } from "@/backend/utils/input-validator.util";

const itemService = new ItemService();

interface ICreateOrUpdatePayload {
  name: string;
  price: string;
  description?: string;
}

interface ActionResult {
  success: boolean;
  error?: string;
}

export async function createItemAction(
  payload: ICreateOrUpdatePayload,
): Promise<ActionResult> {
  try {
    const dto = await validateDto(CreateItemDto, payload);
    await itemService.create(dto);
    revalidatePath("/"); // adjust path as needed
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || "Something went wrong" };
  }
}

export async function updateItemAction(
  id: string,
  payload: ICreateOrUpdatePayload,
): Promise<ActionResult> {
  try {
    const categoryId = new mongoose.Types.ObjectId(id);

    const dto = await validateDto(CreateItemDto, payload);
    await itemService.update(categoryId, dto); // adjust to your service method
    revalidatePath("/");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || "Something went wrong" };
  }
}

export async function deleteItemAction(id: string): Promise<ActionResult> {
  const categoryId = new mongoose.Types.ObjectId(id);

  try {
    await itemService.delete(categoryId);
    revalidatePath("/");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || "Something went wrong" };
  }
}

export async function getCategoryByIdAction(id: string) {
  try {
    const categoryId = new mongoose.Types.ObjectId(id);
    const category = await itemService.findById(categoryId);

    if (!category) return { success: false, error: "Category not found" };

    // Serialize: converts ObjectId, Date, etc. to plain strings
    const serialized = JSON.parse(JSON.stringify(category));

    return { success: true, data: serialized };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
