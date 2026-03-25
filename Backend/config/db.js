import mongoose from 'mongoose'


export const connectDB = async()=>{
    await mongoose.connect('mongodb+srv://umairStack:umairStack123@cluster0.jepc3ii.mongodb.net/food-del')
    .then(()=>console.log('DB connected'))
}