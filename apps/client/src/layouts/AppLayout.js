import { Link, Outlet, NavLink } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="min-h-dvh bg-zinc-50">
      <header className="border-b bg-white">
        <nav className="mx-auto max-w-5xl flex items-center justify-between p-4">
          <Link to="/" className="font-semibold">Internship Tracker</Link>
          <div className="flex gap-4 text-sm">
            <NavLink to="/apps" className={({isActive}) => isActive ? "font-medium text-blue-600" : "text-zinc-600"}>Applications</NavLink>
            <NavLink to="/dashboard" className={({isActive}) => isActive ? "font-medium text-blue-600" : "text-zinc-600"}>Dashboard</NavLink>
            <NavLink to="/contacts" className={({isActive}) => isActive ? "font-medium text-blue-600" : "text-zinc-600"}>Contacts</NavLink>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl p-4">
        <Outlet />
      </main>
    </div>
  );
}
