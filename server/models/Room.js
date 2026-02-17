const mongoose = require('mongoose');

const RoomSchema = new mongoose.Schema({
    roomNumber: {
        type: String,
        required: true,
        unique: true
    },
    capacity: {
        type: Number,
        required: true
    },
    occupancy: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        enum: ['Available', 'Full', 'Maintenance'],
        default: 'Available'
    },
    pricePerMonth: {
        type: Number,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Room', RoomSchema);
