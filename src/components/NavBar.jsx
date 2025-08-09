import { Link, NavLink } from 'react-router-dom';

export default function NavBar() {
  const linkBase = 'px-4 py-2 rounded-xl hover:bg-brand-100';
  const active = ({ isActive }) => `${linkBase} ${isActive ? 'bg-brand-200 text-brand-900' : 'text-brand-700'}`;

  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b border-brand-100">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="font-semibold text-brand-900 text-lg">Tutor Hours</Link>
        <nav className="flex gap-2">
          <NavLink to="/" className={active} end>Dashboard</NavLink>
          <NavLink to="/manage" className={active}>Manage</NavLink>
        </nav>
      </div>
    </header>
  );
}