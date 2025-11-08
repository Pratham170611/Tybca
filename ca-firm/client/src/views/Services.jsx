import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiGet } from '../lib/api.js';

export default function Services() {
  const [services, setServices] = useState([]);
  useEffect(() => { apiGet('/services').then(setServices).catch(() => {}); }, []);
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {services.map(s => (
          <Link key={s._id} to={`/services/${s.slug}`} className="border rounded p-4 hover:shadow">
            <div className="font-semibold mb-2">{s.title}</div>
            <p className="text-sm text-gray-600 line-clamp-3">{s.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}


