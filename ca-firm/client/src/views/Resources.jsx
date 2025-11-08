import { useEffect, useState } from 'react';
import { API_BASE, apiGet } from '../lib/api.js';

export default function Resources() {
  const [resources, setResources] = useState([]);
  useEffect(() => { apiGet('/resources').then(setResources).catch(() => {}); }, []);
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Resources</h1>
      <ul className="space-y-3">
        {resources.map(r => (
          <li key={r._id} className="flex items-center justify-between border rounded p-3">
            <div>
              <div className="font-medium">{r.title}</div>
              <div className="text-xs text-gray-500">{r.fileName}</div>
            </div>
            <a className="text-blue-600" href={`${API_BASE}${r.fileUrl}`} target="_blank" rel="noreferrer">Download</a>
          </li>
        ))}
      </ul>
    </div>
  );
}


