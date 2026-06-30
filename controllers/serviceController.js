import Service from '../models/Service.js';
export const getServices=async(req,res)=>res.json(await Service.find(req.query.admin?{}:{active:true}).sort({createdAt:-1}));
export const createService=async(req,res)=>res.status(201).json(await Service.create(req.body));
export const updateService=async(req,res)=>{ const item=await Service.findByIdAndUpdate(req.params.id, req.body,{new:true,runValidators:true}); if(!item) return res.status(404).json({message:'Service not found'}); res.json(item); };
export const deleteService=async(req,res)=>{ const item=await Service.findById(req.params.id); if(!item) return res.status(404).json({message:'Service not found'}); await item.deleteOne(); res.json({message:'Service deleted'}); };
