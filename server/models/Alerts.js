const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
    userID:String,
    title:{
        type:String,
    },
    issuerType:{
        type:String,
        enum:['patient','doctor','pharmacy']
    },
    issuerName: String,
    information:String,
    alertStatus:{
        type:String,
        enum:['critical','high','moderate','low']
    },

});

module.exports = mongoose.model('Alert', alertSchema);