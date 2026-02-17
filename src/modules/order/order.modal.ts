import { Schema, model, Document } from "mongoose";

export interface IOrder extends Document {
  user: Schema.Types.ObjectId | string;
  items: {
    product: string;
    amount: number;
  }[];
  total: number;
}

const orderSchema = new Schema<IOrder>(
  {
    user: { type: Schema.Types.ObjectId, ref: "users" },
    items: [
      {
        product: { type: Schema.Types.ObjectId, ref: "products" },
        amount: { type: Number },
      },
    ],
    total: { type: Number },
  },
  { versionKey: false, timestamps: true },
);

export const Order = model<IOrder>("orders", orderSchema);
