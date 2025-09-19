const mongoose = require('mongoose')

const shrinkSchema = mongoose.Schema({
    originalURL: String,
    shortCode: { type: String, unique: true },
    clicks: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now, expires: 172800 }
})

module.exports = mongoose.model("Url", shrinkSchema)