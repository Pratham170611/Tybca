import { Outlet, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function AppLayout() {
  const { i18n, t } = useTranslation();
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-bold text-xl">{t('brand')}</Link>
          <nav className="flex gap-4">
            <Link to="/">{t('home')}</Link>
            <Link to="/services">{t('services')}</Link>
            <Link to="/about">{t('about')}</Link>
            <Link to="/resources">{t('resources')}</Link>
            <Link to="/appointment" className="font-semibold">{t('appointment')}</Link>
            <Link to="/contact">{t('contact')}</Link>
            <Link to="/admin/login" className="text-gray-500">Admin</Link>
          </nav>
          <div className="flex gap-2">
            <button className="px-2 py-1 border rounded" onClick={() => i18n.changeLanguage('en')}>EN</button>
            <button className="px-2 py-1 border rounded" onClick={() => i18n.changeLanguage('mr')}>MR</button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <a href="https://wa.me/919999999999?text=Hello%20SVKB%20AND%20ASSOCIATES" target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 bg-green-500 text-white px-4 py-2 rounded-full shadow">WhatsApp</a>
      <footer className="border-t py-6 text-center text-sm text-gray-600">© {new Date().getFullYear()} SVKB AND ASSOCIATES</footer>
    </div>
  );
}


