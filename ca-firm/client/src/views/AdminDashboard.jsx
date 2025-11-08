import { useEffect, useState } from 'react';
import { API_BASE } from '../lib/api.js';

function authHeaders() {
  const t = localStorage.getItem('token');
  return { Authorization: `Bearer ${t}` };
}

export default function AdminDashboard() {
  const [tab, setTab] = useState('appointments');
  const [appointments, setAppointments] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [services, setServices] = useState([]);
  const [serviceForm, setServiceForm] = useState({ title: '', slug: '', description: '' });
  const [resources, setResources] = useState([]);
  const [resourceFile, setResourceFile] = useState(null);
  const [testimonials, setTestimonials] = useState([]);

  async function load() {
    const [a,i,s,t,r] = await Promise.all([
      fetch(`${API_BASE}/api/admin/appointments`, { headers: authHeaders() }),
      fetch(`${API_BASE}/api/admin/inquiries`, { headers: authHeaders() }),
      fetch(`${API_BASE}/api/services`), // public services for now
      fetch(`${API_BASE}/api/admin/testimonials`, { headers: authHeaders() }),
      fetch(`${API_BASE}/api/resources`)
    ]);
    setAppointments(await a.json());
    setInquiries(await i.json());
    setServices(await s.json());
    setTestimonials(await t.json());
    setResources(await r.json());
  }
  useEffect(() => { load().catch(()=>{}); }, []);

  async function act(id, action) {
    await fetch(`${API_BASE}/api/admin/appointments/${id}/${action}`, { method: 'POST', headers: authHeaders() });
    load();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex gap-4 mb-6">
        <button className={`px-3 py-2 border rounded ${tab==='appointments'?'bg-black text-white':''}`} onClick={()=>setTab('appointments')}>Appointments</button>
        <button className={`px-3 py-2 border rounded ${tab==='inquiries'?'bg-black text-white':''}`} onClick={()=>setTab('inquiries')}>Inquiries</button>
        <button className={`px-3 py-2 border rounded ${tab==='services'?'bg-black text-white':''}`} onClick={()=>setTab('services')}>Services</button>
        <button className={`px-3 py-2 border rounded ${tab==='resources'?'bg-black text-white':''}`} onClick={()=>setTab('resources')}>Resources</button>
        <button className={`px-3 py-2 border rounded ${tab==='testimonials'?'bg-black text-white':''}`} onClick={()=>setTab('testimonials')}>Testimonials</button>
      </div>
      {tab === 'appointments' && (
        <div className="space-y-3">
          {appointments.map(a => (
            <div key={a._id} className="border rounded p-3 flex items-center justify-between">
              <div>
                <div className="font-medium">{a.name} — {a.phone}</div>
                <div className="text-sm text-gray-600">{a.date} {a.slot} — {a.status}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={()=>act(a._id,'approve')} className="px-3 py-1 border rounded">Approve</button>
                <button onClick={()=>act(a._id,'reject')} className="px-3 py-1 border rounded">Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
      {tab === 'inquiries' && (
        <div className="space-y-3">
          {inquiries.map(i => (
            <div key={i._id} className="border rounded p-3">
              <div className="font-medium">{i.name} — {i.phone}</div>
              <div className="text-sm text-gray-600">{i.email}</div>
              <div className="text-gray-800">{i.message}</div>
            </div>
          ))}
          <div className="mt-4">
            <a className="px-3 py-2 border rounded" href={`${API_BASE}/api/admin/inquiries/export`} target="_blank" rel="noreferrer" onClick={e=>{ if(!authHeaders().Authorization){ e.preventDefault(); } }}>Export CSV</a>
          </div>
        </div>
      )}
      {tab === 'services' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Create / Update Service</h3>
            <div className="space-y-2">
              <input className="w-full border p-2 rounded" placeholder="Title" value={serviceForm.title} onChange={e=>setServiceForm({ ...serviceForm, title: e.target.value })} />
              <input className="w-full border p-2 rounded" placeholder="Slug" value={serviceForm.slug} onChange={e=>setServiceForm({ ...serviceForm, slug: e.target.value })} />
              <textarea className="w-full border p-2 rounded" placeholder="Description" value={serviceForm.description} onChange={e=>setServiceForm({ ...serviceForm, description: e.target.value })} />
              <div className="flex gap-2">
                <button className="px-3 py-2 border rounded" onClick={async()=>{ await fetch(`${API_BASE}/api/admin/services`, { method:'POST', headers: { ...authHeaders(), 'content-type':'application/json' }, body: JSON.stringify(serviceForm) }); setServiceForm({ title:'', slug:'', description:'' }); load(); }}>Create</button>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Services</h3>
            <div className="space-y-2">
              {services.map(s => (
                <div key={s._id} className="border rounded p-3">
                  <div className="font-medium">{s.title} <span className="text-xs text-gray-500">({s.slug})</span></div>
                  <div className="text-sm text-gray-600 line-clamp-2">{s.description}</div>
                  <div className="flex gap-2 mt-2">
                    <button className="px-2 py-1 border rounded" onClick={()=>setServiceForm({ title: s.title, slug: s.slug, description: s.description, _id: s._id })}>Edit</button>
                    <button className="px-2 py-1 border rounded" onClick={async()=>{ if(serviceForm._id===s._id){ await fetch(`${API_BASE}/api/admin/services/${s._id}`, { method:'PUT', headers: { ...authHeaders(), 'content-type':'application/json' }, body: JSON.stringify({ title: serviceForm.title, slug: serviceForm.slug, description: serviceForm.description }) }); setServiceForm({ title:'', slug:'', description:'' }); load(); } }}>Save</button>
                    <button className="px-2 py-1 border rounded" onClick={async()=>{ await fetch(`${API_BASE}/api/admin/services/${s._id}`, { method:'DELETE', headers: authHeaders() }); load(); }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {tab === 'resources' && (
        <div className="space-y-4">
          <form onSubmit={async e=>{ e.preventDefault(); if(!resourceFile) return; const fd = new FormData(); fd.append('file', resourceFile); fd.append('title', resourceFile.name); await fetch(`${API_BASE}/api/admin/resources`, { method:'POST', headers: authHeaders(), body: fd }); setResourceFile(null); load(); }} className="flex items-center gap-2">
            <input type="file" onChange={e=>setResourceFile(e.target.files?.[0]||null)} />
            <button className="px-3 py-2 border rounded" type="submit">Upload</button>
          </form>
          <div className="space-y-2">
            {resources.map(r => (
              <div key={r._id} className="border rounded p-3 flex items-center justify-between">
                <div>
                  <div className="font-medium">{r.title}</div>
                  <div className="text-xs text-gray-500">{r.fileName}</div>
                </div>
                <button className="px-3 py-1 border rounded" onClick={async()=>{ await fetch(`${API_BASE}/api/admin/resources/${r._id}`, { method:'DELETE', headers: authHeaders() }); load(); }}>Delete</button>
              </div>
            ))}
          </div>
        </div>
      )}
      {tab === 'testimonials' && (
        <div className="space-y-3">
          {testimonials.map(t => (
            <div key={t._id} className="border rounded p-3 flex items-center justify-between">
              <div>
                <div className="font-medium">{t.name}</div>
                <div className="text-gray-700">{t.content}</div>
                <div className="text-xs text-gray-500">Approved: {String(t.approved)}</div>
              </div>
              <div className="flex gap-2">
                {!t.approved && <button className="px-3 py-1 border rounded" onClick={async()=>{ await fetch(`${API_BASE}/api/admin/testimonials/${t._id}/approve`, { method:'POST', headers: authHeaders() }); load(); }}>Approve</button>}
                <button className="px-3 py-1 border rounded" onClick={async()=>{ await fetch(`${API_BASE}/api/admin/testimonials/${t._id}`, { method:'DELETE', headers: authHeaders() }); load(); }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


