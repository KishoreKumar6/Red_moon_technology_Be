import mongoose from 'mongoose';
const serviceSchema = new mongoose.Schema({ title:{type:String,required:true}, description:{type:String,required:true}, features:[String], icon:String, image:String, active:{type:Boolean,default:true} },{timestamps:true});
export default mongoose.model('Service', serviceSchema);
