import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { requireAdmin } from '../middleware/auth.js';
import {
  adminLogin,
  createService,
  updateService,
  deleteService,
  listInquiries,
  listAppointments,
  exportInquiriesCsv,
  exportAppointmentsCsv,
  approveAppointment,
  rejectAppointment,
  uploadResource,
  deleteResource,
  listAllTestimonials,
  approveTestimonial,
  deleteTestimonial
} from '../controllers/admin.controller.js';

const router = Router();

// file upload storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(process.cwd(), 'ca-firm/server/uploads')),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

router.post('/login', adminLogin);

router.post('/services', requireAdmin, createService);
router.put('/services/:id', requireAdmin, updateService);
router.delete('/services/:id', requireAdmin, deleteService);

router.get('/inquiries', requireAdmin, listInquiries);
router.get('/appointments', requireAdmin, listAppointments);
router.get('/inquiries/export', requireAdmin, exportInquiriesCsv);
router.get('/appointments/export', requireAdmin, exportAppointmentsCsv);
router.post('/appointments/:id/approve', requireAdmin, approveAppointment);
router.post('/appointments/:id/reject', requireAdmin, rejectAppointment);

router.post('/resources', requireAdmin, upload.single('file'), uploadResource);
router.delete('/resources/:id', requireAdmin, deleteResource);

router.get('/testimonials', requireAdmin, listAllTestimonials);
router.post('/testimonials/:id/approve', requireAdmin, approveTestimonial);
router.delete('/testimonials/:id', requireAdmin, deleteTestimonial);

export default router;


