import { Model } from "mongoose";

const fetchData = async (
  modal: Model<any>,
  conditions: Record<string, any>,
  page: Number,
  limit: Number,
) => {
  const skip = (Number(page) - 1) * Number(limit);
  const data = await modal.find(conditions).skip(skip).limit(Number(limit));
  return data;
};

export default fetchData;
