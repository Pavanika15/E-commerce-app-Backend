import { Schema,model } from "mongoose";

const productSchema=new Schema({
    productName:{
        type:String,
        required:[true,"product name required"]
    },
    price:{
        type:Number,
        required:[true,"product price required"]
    },
    brand:{
        type:String,
        required:[true,"product brand required"]
    }
},{
    strict:"throw",
    timestamps:true,
    versionKey:false
})

export const ProductModel=model("product",productSchema)