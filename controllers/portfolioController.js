import Portfolio from '../models/Portfolio.js';
export const getPortfolio=async(req,res)=>res.json(await Portfolio.find(req.query.admin?{}:{active:true}).sort({createdAt:-1}));
export const createPortfolio=async(req,res)=>res.status(201).json(await Portfolio.create(req.body));
export const updatePortfolio=async(req,res)=>{ const item=await Portfolio.findByIdAndUpdate(req.params.id, req.body,{new:true,runValidators:true}); if(!item) return res.status(404).json({message:'Portfolio item not found'}); res.json(item); };
export const deletePortfolio=async(req,res)=>{ const item=await Portfolio.findById(req.params.id); if(!item) return res.status(404).json({message:'Portfolio item not found'}); await item.deleteOne(); res.json({message:'Portfolio item deleted'}); };
