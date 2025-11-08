import { Service } from '../models/Service.js';
import { Testimonial } from '../models/Testimonial.js';
import { Resource } from '../models/Resource.js';
import { Inquiry } from '../models/Inquiry.js';
import { Appointment } from '../models/Appointment.js';
import { generateSlotsForDate } from '../utils/slots.js';
import { sendMail } from '../utils/mailer.js';
import { sendSms } from '../utils/sms.js';

export async function getServices(_req, res) {
  const services = await Service.find({ isActive: true }).sort({ createdAt: -1 });
  return res.json(services);
}

export async function getTestimonials(_req, res) {
  const testimonials = await Testimonial.find({ approved: true }).sort({ createdAt: -1 });
  return res.json(testimonials);
}

export async function getResources(_req, res) {
  const resources = await Resource.find().sort({ createdAt: -1 });
  return res.json(resources);
}

export async function getAvailableSlots(req, res) {
  const { date } = req.query;
  if (!date) return res.status(400).json({ error: 'date required (YYYY-MM-DD)' });
  const allSlots = generateSlotsForDate(date);
  const booked = await Appointment.find({ date, status: { $in: ['pending', 'approved'] } }).select('slot');
  const bookedSet = new Set(booked.map(b => b.slot));
  const available = allSlots.filter(s => !bookedSet.has(s));
  return res.json({ date, slots: available });
}

export async function postInquiry(req, res) {
  const { name, phone, email, message } = req.body || {};
  if (!name || !phone || !message) return res.status(400).json({ error: 'Missing fields' });
  const inquiry = await Inquiry.create({ name, phone, email, message });
  // Notify admin
  await safeNotifyAdmin(`New Inquiry from ${name} (${phone})`, `Message: ${message}\nEmail: ${email || '-'}\n`);
  return res.status(201).json(inquiry);
}

export async function postAppointment(req, res) {
  const { serviceId, date, slot, name, phone, email, message } = req.body || {};
  if (!serviceId || !date || !slot || !name || !phone) return res.status(400).json({ error: 'Missing fields' });
  // check availability
  const available = generateSlotsForDate(date);
  if (!available.includes(slot)) return res.status(400).json({ error: 'Invalid slot' });
  const exists = await Appointment.findOne({ date, slot, status: { $in: ['pending', 'approved'] } });
  if (exists) return res.status(409).json({ error: 'Slot already booked' });
  const appt = await Appointment.create({ serviceId, date, slot, name, phone, email, message, status: 'pending' });
  // notify admin & client
  await safeNotifyAdmin('New Appointment Request', `Client: ${name}\nPhone: ${phone}\nDate: ${date} ${slot}`);
  await safeNotifyClient(phone, email, 'Appointment request received', `Dear ${name}, your appointment request for ${date} at ${slot} is pending approval.`);
  return res.status(201).json(appt);
}

async function safeNotifyAdmin(subject, content) {
  try {
    const adminMail = process.env.ADMIN_EMAIL || process.env.SMTP_USER;
    if (adminMail) await sendMail({ to: adminMail, subject, html: content.replace(/\n/g, '<br/>') });
  } catch {}
  try {
    const adminPhone = process.env.ADMIN_PHONE;
    if (adminPhone) await sendSms({ to: adminPhone, message: subject });
  } catch {}
}

async function safeNotifyClient(phone, email, subject, content) {
  try { if (email) await sendMail({ to: email, subject, html: content.replace(/\n/g, '<br/>') }); } catch {}
  try { if (phone) await sendSms({ to: phone, message: subject }); } catch {}
}


