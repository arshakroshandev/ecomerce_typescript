import { Schema, model, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  price: number;
}

const productSchema = new Schema<IProduct>(
  {
    name: { type: String },
    price: { type: Number },
  },
  { versionKey: false, timestamps: true },
);

export const Product = model<IProduct>("products", productSchema);
