import mongoose, { Schema, Document, Model } from "mongoose";

export interface IItem extends Document {
  name: string;
  price: string;
  description?: string;
  isActive?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ItemSchema = new Schema<IItem>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    price: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  },
);

const ItemEntity: Model<IItem> = mongoose.models.Item
  ? mongoose.model<IItem>("Item")
  : mongoose.model<IItem>("Item", ItemSchema);

export default ItemEntity;
