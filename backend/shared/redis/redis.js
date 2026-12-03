import Redis from 'ioredis'
import dotenv from 'dotenv'
dotenv.config();

let url = process.env.REDIS_URL

const redis = new Redis(url);


redis.on("connect", () => {
    console.log('redis connected');
})

redis.on("error", (err) => {
    console.error('redis error:', err?.message || err?.code || String(err));
})

export default redis