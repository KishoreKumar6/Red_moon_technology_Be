import express from 'express'; import dotenv from 'dotenv'; import cors from 'cors'; import morgan from 'morgan'; import {fileURLToPath} from 'url'; import path from 'path'; import {connectDB} from './config/db.js';
import authRoutes from './routes/authRoutes.js'; import enquiryRoutes from './routes/enquiryRoutes.js'; import serviceRoutes from './routes/serviceRoutes.js'; import portfolioRoutes from './routes/portfolioRoutes.js'; import testimonialRoutes from './routes/testimonialRoutes.js'; import {notFound,errorHandler} from './middleware/errorMiddleware.js';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') }); connectDB(); const app=express();
app.use(cors({origin:process.env.CLIENT_URL?.split(',')||'*',credentials:true})); app.use(express.json({limit:'10mb'})); app.use(morgan('dev'));
app.get('/',(req,res)=>res.send('Red Moon Technology API is running'));
app.use('/api/auth',authRoutes); app.use('/api/enquiries',enquiryRoutes); app.use('/api/services',serviceRoutes); app.use('/api/portfolio',portfolioRoutes); app.use('/api/testimonials',testimonialRoutes);
app.use(notFound); app.use(errorHandler);

export default app;

if (process.env.VERCEL !== '1') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT,()=>console.log(`Server running on ${PORT}`));
}
