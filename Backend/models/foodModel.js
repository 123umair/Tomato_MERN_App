import mongoose from 'mongoose'

const Schema = mongoose.Schema;

const foodSchema = new Schema({
    name:{type:String,require:true},
    description:{type:String,require:true},
    price:{type:Number,required:true},
    image:{type:String,require:true},
    category:{type:String,require:true}
})

const foodModel = mongoose.models.Food || mongoose.model("Food",foodSchema)
export default foodModel;