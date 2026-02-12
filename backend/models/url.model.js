import mongoose from "mongoose";
const urlSchema=new mongoose.Schema({
    originalUrl:{
        type:String,
        required:true,
        unique:true
    },
    shortUrl:{
        type:String,
        required:true,
        unique:true
    },
    clickCount:{
        type:Number,
        required:true,
        default:0
    },
    expiresAt:{
        type:Date,
    }
})
export default mongoose.model("Url",urlSchema);