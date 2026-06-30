import mongoose from 'mongoose';
const portfolioSchema = new mongoose.Schema({ title:{type:String,required:true}, category:{type:String,required:true}, description:{type:String,required:true}, image:String, projectUrl:String, technologies:[String], active:{type:Boolean,default:true} },{timestamps:true});
export default mongoose.model('Portfolio', portfolioSchema);
