import exp from 'express'
import {ProductModel} from '../models/ProductModel.js'


export const prodRoute=exp.Router()

prodRoute.get('/products',async(req,res)=>{
    let products=await ProductModel.find() 
    res.status(200).json({message:"products created",payload:products})
})

prodRoute.post('/products',async(req,res)=>{
    let productObj=req.body
    let productDocument=new ProductModel(productObj);
    await productDocument.save()
    res.status(201).json({message:"product created"})
})