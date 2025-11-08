import { createBrowserRouter } from 'react-router-dom';
import AppLayout from './App.jsx';
import Home from './views/Home.jsx';
import Services from './views/Services.jsx';
import ServiceDetail from './views/ServiceDetail.jsx';
import About from './views/About.jsx';
import Resources from './views/Resources.jsx';
import Appointment from './views/Appointment.jsx';
import Contact from './views/Contact.jsx';
import AdminLogin from './views/AdminLogin.jsx';
import AdminDashboard from './views/AdminDashboard.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'services', element: <Services /> },
      { path: 'services/:slug', element: <ServiceDetail /> },
      { path: 'about', element: <About /> },
      { path: 'resources', element: <Resources /> },
      { path: 'appointment', element: <Appointment /> },
      { path: 'contact', element: <Contact /> },
      { path: 'admin/login', element: <AdminLogin /> },
      { path: 'admin', element: <AdminDashboard /> }
    ]
  }
]);


