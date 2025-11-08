import { useEffect, useMemo, useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { apiGet, apiPost } from '../lib/api.js';

function toDateString(d) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export default function Appointment() {
  const [services, setServices] = useState([]);
  const [serviceId, setServiceId] = useState('');
  const [date, setDate] = useState(new Date());
  const [slots, setSlots] = useState([]);
  const [slot, setSlot] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [ok, setOk] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => { apiGet('/services').then(list => { setServices(list); if (list[0]) setServiceId(list[0]._id); }); }, []);

  const dateStr = useMemo(() => toDateString(date), [date]);
  useEffect(() => {
    if (!dateStr) return;
    apiGet(`/appointments/slots?date=${dateStr}`).then(r => setSlots(r.slots)).catch(() => setSlots([]));
  }, [dateStr]);

  async function submit(e) {
    e.preventDefault(); setOk(''); setErr('');
    try {
      await apiPost('/appointment', { serviceId, date: dateStr, slot, ...form });
      setOk('Request submitted. You will be notified on approval.');
      setForm({ name: '', phone: '', email: '', message: '' }); setSlot('');
    } catch (e) { setErr('Failed to submit'); }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8">
      <div>
        <h1 className="text-3xl font-bold mb-4">Book an Appointment</h1>
        <div className="mb-4">
          <label className="block text-sm mb-1">Service</label>
          <select className="w-full border p-2 rounded" value={serviceId} onChange={e=>setServiceId(e.target.value)}>
            {services.map(s => <option key={s._id} value={s._id}>{s.title}</option>)}
          </select>
        </div>
        <Calendar value={date} onChange={setDate} minDetail="month" className="border rounded"/>
        <p className="text-xs text-gray-500 mt-2">Available Mon–Sat, 10:00–18:00</p>
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-2">Select Slot</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {slots.map(s => (
            <button key={s} onClick={()=>setSlot(s)} className={`px-3 py-2 rounded border ${slot===s?'bg-black text-white':'bg-white'}`}>{s}</button>
          ))}
        </div>
        <form onSubmit={submit} className="space-y-3">
          <input className="w-full border p-2 rounded" placeholder="Name" value={form.name} onChange={e=>setForm({ ...form, name: e.target.value })} required />
          <input className="w-full border p-2 rounded" placeholder="Phone" value={form.phone} onChange={e=>setForm({ ...form, phone: e.target.value })} required />
          <input className="w-full border p-2 rounded" placeholder="Email" type="email" value={form.email} onChange={e=>setForm({ ...form, email: e.target.value })} />
          <textarea className="w-full border p-2 rounded" placeholder="Message" value={form.message} onChange={e=>setForm({ ...form, message: e.target.value })} />
          <button disabled={!slot || !serviceId} className="w-full bg-black text-white py-2 rounded" type="submit">Submit</button>
          {ok && <div className="text-green-600">{ok}</div>}
          {err && <div className="text-red-600">{err}</div>}
        </form>
      </div>
    </div>
  );
}


