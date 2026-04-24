const mongoose = require("mongoose")
const userSchema = new mongoose.Schema({
    fullname:{
        type:String,
        required:true,
        minlength:[3,"Name must be 3 characters"]
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },
},
{timestamps:true})
module.exports = mongoose.model("user",userSchema)