import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiGet } from '../lib/api.js';

export default function ServiceDetail() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  useEffect(() => {
    apiGet('/services').then(list => setService(list.find(s => s.slug === slug))).catch(() => {});
  }, [slug]);
  if (!service) return <div className="max-w-3xl mx-auto px-4 py-10">Loading...</div>;
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-4">{service.title}</h1>
      <p className="text-gray-700 mb-6 whitespace-pre-line">{service.description}</p>
      <h2 className="text-xl font-semibold mb-2">FAQ</h2>
      <div className="space-y-3">
        {(service.faq || []).map((f, i) => (
          <details key={i} className="border rounded p-3">
            <summary className="font-medium">{f.q}</summary>
            <div className="mt-2 text-gray-700">{f.a}</div>
          </details>
        ))}
      </div>
    </div>
  );
}


