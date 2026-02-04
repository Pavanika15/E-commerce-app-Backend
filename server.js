import exp from 'express'
import {userRoute} from './APIs/UserAPI.js'
import {prodRoute} from './APIs/ProductAPI.js'
import {connect} from 'mongoose'
const app = exp()
const port= 4000

async function connectDB() {
    try{
        await connect('mongodb://localhost:27017/e-comdb')
        console.log("connected to db")
        app.listen(port,()=>console.log("server listening on port 4000..."))
    }catch(err){
        console.log("error connecting to db",err)
    }
}
connectDB()

//use body parser middleware
app.use(exp.json())

// forward req to UserApp
app.use('/user-api',userRoute)
// forward req to ProductApp
app.use('/product-api',prodRoute)

//error handling middleware
app.use((err,req,res,next)=>{
    res.status(500).json({message:"error",reason:err.message})
})