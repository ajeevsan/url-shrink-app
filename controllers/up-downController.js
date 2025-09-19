const { nanoid } = require("nanoid")
const { redisClient } = require('../config/redisConnect')
const Url = require('../models/Shrink')

exports.shortner = async (req, res) => {
    try {
        const { url } = req.body

        if (!url.startsWith('http://') && !url.startsWith('https://')) return res.status(400).json({
            success: false,
            message: 'URL must starts with http:// or https://'
        })

        const shrink_id = nanoid(7)
        console.log('url__', url, shrink_id)
        await Url.create({
            originalURL: url,
            shortCode: shrink_id,
        })

        const shortURL = `${req.protocol}://${req.get('host')}/${shrink_id}`

        res.status(200).json({
            message: "success",
            data: shortURL
        })
    } catch (error) {
        console.error('Error:', error)
        res.status(500).json({
            success: false,
            message: 'Error in from the server'
        })
    }
}

exports.getShort = async (req, res) => {
    const { uid } = req.params

    //! checking the cache 
    const cacheData = await redisClient.get(uid)
    if (cacheData) {
        console.log('redis hit', cacheData)
        return res.redirect(cacheData)
    }

    const record = await Url.findOne({ shortCode: uid })

    if (!record) {
        res.status(404).json({
            success: false,
            message: 'Short URL not found or has expired.'
        })
    }

    //! cache the data in redis
    await redisClient.setEx(uid, 1800, record.originalURL)

    return res.redirect(record.originalURL)
}