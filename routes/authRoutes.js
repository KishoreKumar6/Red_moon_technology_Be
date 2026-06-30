import express from 'express'; import {body} from 'express-validator'; import {login,me} from '../controllers/authController.js'; import {protect} from '../middleware/authMiddleware.js';
const router=express.Router(); router.post('/login',[body('email').isEmail(),body('password').notEmpty()],login); router.get('/me',protect,me); export default router;
