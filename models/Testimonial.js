import mongoose from 'mongoose';
const testimonialSchema = new mongoose.Schema({ clientName:{type:String,required:true}, companyName:String, review:{type:String,required:true}, rating:{type:Number,min:1,max:5,default:5}, image:String, active:{type:Boolean,default:true} },{timestamps:true});
export default mongoose.model('Testimonial', testimonialSchema);
