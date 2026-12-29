import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/useAuth';

export default function AppShell() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  async function handleLogout() {
    try { await logout(); }
    finally { navigate('/communities', { replace: true }); }
  }
  return <div className="app-shell">
    <header className="site-header"><div className="site-header__inner">
      <Link className="brand" to="/communities"><span className="brand-mark">U</span><span>Umoja <strong>Connect</strong></span></Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/communities" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Communities</NavLink>
        {loading ? <span className="header-note">Checking session…</span> : user ? <><NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>My profile</NavLink><span className="welcome">Hi, {user.name}</span><button className="button button--quiet" type="button" onClick={handleLogout}>Sign out</button></> : <><NavLink to="/login" className="nav-link">Sign in</NavLink><Link className="button button--small" to="/register">Create account</Link></>}
      </nav>
    </div></header>
    <main className="main-content"><Outlet /></main>
    <footer className="site-footer"><p>© {new Date().getFullYear()} Umoja Community Connect · Stronger, together.</p></footer>
  </div>;
}
