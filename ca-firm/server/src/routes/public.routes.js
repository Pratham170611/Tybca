import { Router } from 'express';
import { getServices, getTestimonials, getResources, postInquiry, postAppointment, getAvailableSlots } from '../controllers/public.controller.js';

const router = Router();

router.get('/services', getServices);
router.get('/testimonials', getTestimonials);
router.get('/resources', getResources);
router.get('/appointments/slots', getAvailableSlots);
router.post('/inquiry', postInquiry);
router.post('/appointment', postAppointment);

export default router;


