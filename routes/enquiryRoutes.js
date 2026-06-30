import express from 'express'; import {body} from 'express-validator'; import {protect} from '../middleware/authMiddleware.js'; import {createEnquiry,getEnquiries,getEnquiryById,updateEnquiryStatus,deleteEnquiry} from '../controllers/enquiryController.js';
const router=express.Router();
router.post('/',[body('fullName').notEmpty(),body('email').isEmail(),body('phone').notEmpty(),body('serviceRequired').notEmpty(),body('message').notEmpty()],createEnquiry);
router.get('/',protect,getEnquiries); router.get('/:id',protect,getEnquiryById); router.patch('/:id/status',protect,updateEnquiryStatus); router.delete('/:id',protect,deleteEnquiry); export default router;
