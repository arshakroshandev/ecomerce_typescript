import { redisClient } from "../config/redis";

export const getCache = async <T>(key: string): Promise<T | null> => {
  const data = await redisClient.get(key);
  return data ? (JSON.parse(data) as T) : null;
};

export const setCache = async (key: string, value: string, ttl = 60) => {
  await redisClient.set(key, value, {
    EX: ttl,
  });
};

export const deleteCache = async (key: string) => {
  await redisClient.del(key);
};
