const mongoose = require("mongoose");
const holdingSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    qty:{
        type: Number,
    },
    avg:{
        type: Number,
    },
    price:{
        type: Number,
    },
    net: {
        type: String,
    },
    day: {
        type: String,
    }
})

const holding  = mongoose.model("Holding", holdingSchema);
module.exports = holding;