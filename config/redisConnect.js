const redis = require('redis')

const redisClient = redis.createClient({
    url: process.env.REDIS_URI
})

redisClient.on('error', (err) => {
    console.error("Redis connection Error: ", err)
})

redisClient.on('connect', () => {
    console.log('Successfully Connected to Reids Client.')
})

redisClient.on('disconnect', () => {
    console.log('Successfully disconnected to Redis Client')
})

redisClient.on('reconnecting', () => {
    console.log('Redis Reconnecting...')
})

const connectRedis = async () => {
    try {
        await redisClient.connect()
        console.log("Established Connection.")
    } catch (error) {
        console.error("Error while connection: ", error)
    }
}

module.exports = {connectRedis, redisClient}