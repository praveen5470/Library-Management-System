import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Submit from './pages/Submit.jsx';
import Header from './components/Header.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main" className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/submit" element={<Submit />} />
          <Route path="*" element={<div className="container py-12">Not Found</div>} />
        </Routes>
      </main>
      <footer className="border-t border-border">
        <div className="container py-6 text-sm text-muted flex flex-col md:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Onboarding Assessment</p>
          <nav className="flex gap-4">
            <NavLink to="/" className="hover:text-secondary">Home</NavLink>
            <NavLink to="/submit" className="hover:text-secondary">Submit</NavLink>
          </nav>
        </div>
      </footer>
    </div>
  );
}