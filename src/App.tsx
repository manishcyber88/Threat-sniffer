import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Account from './pages/Account';
import EditProfile from './pages/account/EditProfile';
import Billing from './pages/account/Billing';
import Notifications from './pages/account/Notifications';
import Authentication from './pages/account/Authentication';
import ActivityLog from './pages/account/ActivityLog';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import { AuthProvider } from './components/AuthProvider';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="pricing" element={<Pricing />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="account" element={<Account />} />
            <Route path="account/edit" element={<EditProfile />} />
            <Route path="account/billing" element={<Billing />} />
            <Route path="account/notifications" element={<Notifications />} />
            <Route path="account/authentication" element={<Authentication />} />
            <Route path="account/activity" element={<ActivityLog />} />
            <Route path="terms" element={<Terms />} />
            <Route path="privacy" element={<Privacy />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
