import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';
import { type ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
    const { logout, user } = useAuth();
    const location = useLocation();

    const navItems = [
        { name: 'Dashboard', path: '/' },
        { name: 'Users', path: '/users' },
        { name: 'Roles', path: '/roles' },
    ];

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md">
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-blue-600">Admin Panel</h1>
                </div>
                <nav className="mt-6 px-4">
                    <ul className="space-y-2">
                        {navItems.map((item) => (
                            <li key={item.path}>
                                <Link
                                    to={item.path}
                                    className={cn(
                                        "block rounded px-4 py-2 hover:bg-gray-100",
                                        location.pathname === item.path ? "bg-blue-50 font-bold text-blue-600" : "text-gray-700"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="absolute bottom-0 w-64 border-t p-4">
                    <div className="mb-2 text-sm text-gray-600">
                        Logged in as: <span className="font-bold">{user?.firstName}</span>
                    </div>
                    <button
                        onClick={logout}
                        className="w-full rounded bg-red-50 px-4 py-2 text-red-600 hover:bg-red-100"
                    >
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-auto">
                {children}
            </main>
        </div>
    );
}
