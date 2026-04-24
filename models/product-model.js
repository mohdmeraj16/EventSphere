const mongoose = require("mongoose");
const serviceschema = new mongoose.Schema({
    image:Buffer,
    title:String,
    description:String,
    location:String,
    price:Number
})
module.exports = mongoose.model("product", serviceschema)