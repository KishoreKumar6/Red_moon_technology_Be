import Testimonial from '../models/Testimonial.js';
export const getTestimonials=async(req,res)=>res.json(await Testimonial.find(req.query.admin?{}:{active:true}).sort({createdAt:-1}));
export const createTestimonial=async(req,res)=>res.status(201).json(await Testimonial.create(req.body));
export const updateTestimonial=async(req,res)=>{ const item=await Testimonial.findByIdAndUpdate(req.params.id, req.body,{new:true,runValidators:true}); if(!item) return res.status(404).json({message:'Testimonial not found'}); res.json(item); };
export const deleteTestimonial=async(req,res)=>{ const item=await Testimonial.findById(req.params.id); if(!item) return res.status(404).json({message:'Testimonial not found'}); await item.deleteOne(); res.json({message:'Testimonial deleted'}); };
