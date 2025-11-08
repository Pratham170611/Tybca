import { useState } from 'react';
import { apiPost } from '../lib/api.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState('');
  async function submit(e) { e.preventDefault(); setErr(''); setOk(false);
    try { await apiPost('/inquiry', form); setOk(true); setForm({ name: '', phone: '', email: '', message: '' }); } catch { setErr('Failed to send'); }
  }
  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Contact</h1>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Name" value={form.name} onChange={e=>setForm({ ...form, name: e.target.value })} required />
        <input className="w-full border p-2 rounded" placeholder="Phone" value={form.phone} onChange={e=>setForm({ ...form, phone: e.target.value })} required />
        <input className="w-full border p-2 rounded" placeholder="Email" type="email" value={form.email} onChange={e=>setForm({ ...form, email: e.target.value })} />
        <textarea className="w-full border p-2 rounded" placeholder="Message" value={form.message} onChange={e=>setForm({ ...form, message: e.target.value })} required />
        <button className="w-full bg-black text-white py-2 rounded" type="submit">Send Inquiry</button>
        {ok && <div className="text-green-600">Thanks! We will get back to you.</div>}
        {err && <div className="text-red-600">{err}</div>}
      </form>
    </div>
  );
}


