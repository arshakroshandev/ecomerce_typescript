import mongoose from "mongoose";

export const connectDb = async () => {
  await mongoose
    .connect(process.env.DB_URL as string)
    .then(() => console.log("Connected"))
    .catch((err) => console.log("Failedto connect", err));
};
