const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema({
    // shortCode MUST be unique for the 409 conflict test
    shortCode: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        // Optional Mongoose validation (though checked in API layer too)
        match: /^[A-Za-z0-9]{6,8}$/ 
    },
    targetURL: {
        type: String,
        required: true,
    },
    totalClicks: {
        type: Number,
        default: 0
    },
    lastClicked: {
        type: Date,
        default: null
    },
    // The createdAt field is automatically managed by Mongoose timestamps
}, {
    timestamps: { createdAt: true, updatedAt: false } // We only need createdAt for sorting/info
});

const Link = mongoose.model('Link', linkSchema);

module.exports = Link;