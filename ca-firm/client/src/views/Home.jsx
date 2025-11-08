import { useEffect, useState } from 'react';
import { apiGet } from '../lib/api.js';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

export default function Home() {
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    apiGet('/services').then(setServices).catch(() => {});
    apiGet('/testimonials').then(setTestimonials).catch(() => {});
  }, []);

  return (
    <div>
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-3">Your Trusted CA Partners</h1>
          <p className="text-gray-600">Audit, Taxation, GST, and Advisory services for businesses and individuals.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            {[{ label: 'Clients', end: 250 }, { label: 'Projects', end: 500 }, { label: 'Years', end: 10 }, { label: 'Team', end: 8 }].map((c, i) => (
              <Counter key={i} end={c.end} label={c.label} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-4">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map(s => (
            <div key={s._id} className="border rounded p-4">
              <div className="font-semibold">{s.title}</div>
              <p className="text-sm text-gray-600 line-clamp-3">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-10">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-semibold mb-4">Testimonials</h2>
          <Swiper spaceBetween={12} slidesPerView={1} breakpoints={{768:{slidesPerView:2}}}>
            {testimonials.map(t => (
              <SwiperSlide key={t._id}>
                <div className="border rounded p-4 h-full">
                  <div className="font-semibold">{t.name}</div>
                  <p className="text-gray-700">{t.content}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </div>
  );
}

function Counter({ end, label }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const inc = Math.max(1, Math.round(end / 60));
    const id = setInterval(() => {
      start += inc;
      if (start >= end) { setVal(end); clearInterval(id); }
      else setVal(start);
    }, 16);
    return () => clearInterval(id);
  }, [end]);
  return (
    <div className="text-center bg-white rounded p-4 shadow-sm">
      <div className="text-3xl font-bold">{val}+</div>
      <div className="text-gray-600 text-sm">{label}</div>
    </div>
  );
}


