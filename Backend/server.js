import express from 'express'
import cors from 'cors'
import { connectDB } from './config/db.js'
import foodRouter from './routes/foodroute.js'


// app config
const app = express()
const port = 4000

// middleware
app.use(express.json())
app.use(cors())

// db connection

connectDB()

// api endpoints
//Here the app.use combine the router and middlewares hrer it combine /api/food/add this endpoint in the foodRouter
app.use('/api/food',foodRouter)

app.use('/images',express.static('uploads'))



app.get("/",(req,res)=>{
    res.send('API Working')
})


app.listen(port,()=>{
    console.log(`Server Started on http://localhost:${port}`)
})


//mongodb+srv://umairStack:umairStack123@cluster0.jepc3ii.mongodb.net/?appName=Cluster0