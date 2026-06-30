import mongoose from 'mongoose';
const enquirySchema = new mongoose.Schema({ fullName:{type:String,required:true,trim:true}, email:{type:String,required:true,trim:true}, phone:{type:String,required:true,trim:true}, serviceRequired:{type:String,required:true}, budgetRange:{type:String,default:'Not specified'}, message:{type:String,required:true}, status:{type:String,enum:['pending','contacted','closed'],default:'pending'} },{timestamps:true});
export default mongoose.model('Enquiry', enquirySchema);
