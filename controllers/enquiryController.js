import { validationResult } from 'express-validator';
import Enquiry from '../models/Enquiry.js';
import { sendEnquiryEmail } from '../utils/sendEnquiryEmail.js';

export const createEnquiry=async(req,res)=>{
  const errors=validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({errors:errors.array()});

  const enquiry=await Enquiry.create(req.body);
  let emailSent = false;

  try {
    emailSent = await sendEnquiryEmail(enquiry);
  } catch (emailError) {
    console.error(`Enquiry email failed: ${emailError.message}`);
  }

  res.status(201).json({
    message:'Enquiry submitted successfully',
    enquiry,
    emailSent,
    emailNote: emailSent
      ? 'Email sent successfully'
      : 'Enquiry saved, but email was not sent. Check SMTP env values or Gmail app password.',
  });
};
export const getEnquiries=async(req,res)=> res.json(await Enquiry.find().sort({createdAt:-1}));
export const getEnquiryById=async(req,res)=>{ const item=await Enquiry.findById(req.params.id); if(!item) return res.status(404).json({message:'Enquiry not found'}); res.json(item); };
export const updateEnquiryStatus=async(req,res)=>{ const item=await Enquiry.findById(req.params.id); if(!item) return res.status(404).json({message:'Enquiry not found'}); item.status=req.body.status||item.status; await item.save(); res.json(item); };
export const deleteEnquiry=async(req,res)=>{ const item=await Enquiry.findById(req.params.id); if(!item) return res.status(404).json({message:'Enquiry not found'}); await item.deleteOne(); res.json({message:'Enquiry deleted'}); };
