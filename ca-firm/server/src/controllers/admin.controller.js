import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import fs from 'fs';
import path from 'path';
import { Parser } from 'json2csv';
import { Admin } from '../models/Admin.js';
import { Service } from '../models/Service.js';
import { Resource } from '../models/Resource.js';
import { Inquiry } from '../models/Inquiry.js';
import { Appointment } from '../models/Appointment.js';
import { Testimonial } from '../models/Testimonial.js';
import { sendMail } from '../utils/mailer.js';
import { sendSms } from '../utils/sms.js';

export async function adminLogin(req, res) {
  const { email, password } = req.body || {};
  const admin = await Admin.findOne({ email });
  if (!admin) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await admin.verifyPassword(password);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: admin._id, email: admin.email, name: admin.name }, process.env.JWT_SECRET, { expiresIn: '7d' });
  return res.json({ token, admin: { email: admin.email, name: admin.name } });
}

export async function createService(req, res) {
  const svc = await Service.create(req.body);
  return res.status(201).json(svc);
}

export async function updateService(req, res) {
  const { id } = req.params;
  const svc = await Service.findByIdAndUpdate(id, req.body, { new: true });
  return res.json(svc);
}

export async function deleteService(req, res) {
  const { id } = req.params;
  await Service.findByIdAndDelete(id);
  return res.json({ ok: true });
}

export async function listInquiries(_req, res) {
  const rows = await Inquiry.find().sort({ createdAt: -1 });
  return res.json(rows);
}

export async function listAppointments(_req, res) {
  const rows = await Appointment.find().sort({ createdAt: -1 });
  return res.json(rows);
}

export async function exportInquiriesCsv(_req, res) {
  const rows = await Inquiry.find().lean();
  const parser = new Parser();
  const csv = parser.parse(rows);
  res.header('Content-Type', 'text/csv');
  res.attachment('inquiries.csv');
  return res.send(csv);
}

export async function exportAppointmentsCsv(_req, res) {
  const rows = await Appointment.find().lean();
  const parser = new Parser();
  const csv = parser.parse(rows);
  res.header('Content-Type', 'text/csv');
  res.attachment('appointments.csv');
  return res.send(csv);
}

export async function approveAppointment(req, res) {
  const { id } = req.params;
  const appt = await Appointment.findByIdAndUpdate(id, { status: 'approved' }, { new: true });
  if (!appt) return res.status(404).json({ error: 'Not found' });
  await notifyAppointment(appt, 'approved');
  return res.json(appt);
}

export async function rejectAppointment(req, res) {
  const { id } = req.params;
  const appt = await Appointment.findByIdAndUpdate(id, { status: 'rejected' }, { new: true });
  if (!appt) return res.status(404).json({ error: 'Not found' });
  await notifyAppointment(appt, 'rejected');
  return res.json(appt);
}

async function notifyAppointment(appt, state) {
  const subject = `Appointment ${state.toUpperCase()} - ${appt.date} ${appt.slot}`;
  const html = `Dear ${appt.name}, your appointment for ${appt.date} at ${appt.slot} has been ${state}.`;
  try { if (appt.email) await sendMail({ to: appt.email, subject, html }); } catch {}
  try { if (appt.phone) await sendSms({ to: appt.phone, message: subject }); } catch {}
  try {
    const adminMail = process.env.ADMIN_EMAIL || process.env.SMTP_USER;
    if (adminMail) await sendMail({ to: adminMail, subject, html });
  } catch {}
}

export async function uploadResource(req, res) {
  if (!req.file) return res.status(400).json({ error: 'file required' });
  const filePath = req.file.path;
  const fileUrl = `/uploads/${path.basename(filePath)}`;
  const resource = await Resource.create({
    title: req.body.title || req.file.originalname,
    fileName: req.file.originalname,
    fileUrl,
    sizeBytes: req.file.size
  });
  return res.status(201).json(resource);
}

export async function deleteResource(req, res) {
  const { id } = req.params;
  const resource = await Resource.findById(id);
  if (!resource) return res.status(404).json({ error: 'Not found' });
  try { fs.unlinkSync(path.join(process.cwd(), 'ca-firm/server', resource.fileUrl)); } catch {}
  await resource.deleteOne();
  return res.json({ ok: true });
}

export async function listAllTestimonials(_req, res) {
  const rows = await Testimonial.find().sort({ createdAt: -1 });
  return res.json(rows);
}

export async function approveTestimonial(req, res) {
  const { id } = req.params;
  const row = await Testimonial.findByIdAndUpdate(id, { approved: true }, { new: true });
  return res.json(row);
}

export async function deleteTestimonial(req, res) {
  const { id } = req.params;
  await Testimonial.findByIdAndDelete(id);
  return res.json({ ok: true });
}


