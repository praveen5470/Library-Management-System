import { NavLink } from 'react-router-dom';
import logoUrl from '../assets/logo.svg';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <img src={logoUrl} width="28" height="28" alt="Logo" />
          <span className="font-semibold">Onboarding</span>
        </div>
        <nav className="flex items-center gap-6 text-sm">
          <NavLink to="/" className={({ isActive }) => isActive ? 'text-primary-600 font-medium' : 'hover:text-primary-600'}>Home</NavLink>
          <NavLink to="/submit" className={({ isActive }) => isActive ? 'text-primary-600 font-medium' : 'hover:text-primary-600'}>Submit</NavLink>
        </nav>
      </div>
    </header>
  );
}