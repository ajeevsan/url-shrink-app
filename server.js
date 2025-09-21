require('dotenv').config()
const express = require('express')
const app = express()
const cors = require('cors')
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())

const connectDB = require('./config/mongoConnect')
const { connectRedis } = require('./config/redisConnect')

const PORT = process.env.PORT || 3000

const routes = require('./routes/routes')
app.use('/', routes)

app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is working fine',
        timestamp: new Date().toISOString()
    })
})

const main = () => {
    try {
        connectDB()
        connectRedis()
        app.listen(PORT, () => {
            console.log(`Serve is listning on port ${PORT}`)
        })
    } catch (error) {
        console.error('Error: ', error)
    }
}

main()