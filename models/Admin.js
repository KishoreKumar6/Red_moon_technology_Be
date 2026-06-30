import mongoose from 'mongoose'; import bcrypt from 'bcryptjs';
const adminSchema = new mongoose.Schema({ name:{type:String,required:true}, email:{type:String,required:true,unique:true,lowercase:true}, password:{type:String,required:true,minlength:6}, role:{type:String,default:'admin'} },{timestamps:true});
adminSchema.pre('save', async function(next){ if(!this.isModified('password')) return next(); this.password=await bcrypt.hash(this.password, await bcrypt.genSalt(10)); next(); });
adminSchema.methods.matchPassword=function(p){ return bcrypt.compare(p,this.password); };
export default mongoose.model('Admin', adminSchema);
