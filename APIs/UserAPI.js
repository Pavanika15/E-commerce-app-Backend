import exp from "express";
import { UserModel } from "../models/UserModel.js";
import { ProductModel } from "../models/ProductModel.js";
import { hash } from "bcryptjs";

// create user
export const userRoute = exp.Router();

userRoute.get('/users',async(req,res)=>{
    let users=await UserModel.find()
    res.status(200).json({message:"users created",payload:users})
 })

userRoute.post("/users", async (req, res) => {
  // get newuser from req
  let newUser = req.body;
  // run validator 
  await new UserModel(newUser).validate();
  //hash the passowrd
  let hashedPassword = await hash(newUser.password, 12);
  // bcryptjs for hashing
  // replace plain password with hashed password
  newUser.password = hashedPassword;
  //create newuser document
  let newUserDoc = new UserModel(newUser);
  //save in db
  await newUserDoc.save({validateBeforeSave:false});

  res.status(201).json({ message: "user created" });
});


// // add product to user's cart
// userRoute.put("/user-cart/user-id/:uid/product-id/:pid", async (req, res) => {
//   // read uid and pid from url parameters
//   let { uid, pid } = req.params;
//   // check user
//   let user=await UserModel.findById(uid)
//   if(!user){
//     return res.status(401).json({message:"User not found"})
//   }
//   // check product
//   let product=await ProductModel.findById(pid)
//   if(!product){
//     return res.status(401).json({message:"Product not found"})
//   }

//   //perforn update operation
//   let modifiedUSer=await UserModel.findByIdAndUpdate(uid,
//     {$push:{cart:{product:pid}}},
//     {new:true}).populate('cart.product')      // to get modified document
//   res.status(200).json({message:"Product added to cart",payload:modifiedUSer})
// });

userRoute.put('/user-cart/user-id/:uid/product-id/:pid',async(req,res)=>{
    let {uid,pid}=req.params
    //console.log(pid)
    let user=await UserModel.findById(uid)
    if(!user){
        return res.status(401).json({message:"User not found"})
    }
    //console.log(user.cart.product)
    let product=await ProductModel.findById(pid)
    if(!product){
        return res.status(401).json({message:"Product not found"})
    }
    let prodInCart=user.cart.find(c=>c.product.toString()===pid)
    if(prodInCart){
        //update quantity
        prodInCart.quantity+=1
        await user.save()
        let modifiedUSer=await UserModel.findById(uid).populate('cart.product')
        return res.status(200).json({message:"product quantity updated",payload:modifiedUSer})
    }
    let modifiedUSer=await UserModel.findByIdAndUpdate(uid,
        {$push:{cart:{product:pid,quantity:1}}},
        {new:true}).populate('cart.product')
    res.status(200).json({message:"product added to cart",payload:modifiedUSer})
})



//raed user by id
userRoute.get('/users/:uid',async(req,res)=>{
    let {uid}=req.params
    // find user
    let user=await UserModel.findById(uid).populate('cart.product')  // populate used to get product details
    res.status(200).json({message:"user found",payload:user})
})

