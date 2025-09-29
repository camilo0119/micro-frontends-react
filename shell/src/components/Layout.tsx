import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-w-full min-h-screen flex">
      <aside className="w-64 bg-gray-800 text-white p-4 space-y-4">
        <h2 className="text-xl font-bold mb-4">Dashboard</h2>
        <nav className="space-y-2">
          <Link to="/mfe1" className="block hover:underline">Micro-Frontend 1</Link>
          <Link to="/mfe2" className="block hover:underline">Micro-Frontend 2</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6 bg-gray-100">
        <div className='button'>
          ver proceso
        </div>
        <Outlet />
      </main>
    </div>
  );
}
