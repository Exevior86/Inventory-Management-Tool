import { Link, Outlet } from 'react-router-dom';

export default function MainLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
            {/* Top Navigation Bar */}
            <header className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center space-x-6">
                    <Link to="/" className="text-xl font-bold text-emerald-400 hover:text-emerald-300">
                        FreshGrid POS
                    </Link>
                    <nav className="flex items-center space-x-4 text-sm font-medium">
                        <Link to="/inventory" className="text-slate-300 hover:text-white transition">
                            Stock & Inventory
                        </Link>
                        <Link to="/products" className="text-slate-300 hover:text-white transition">
                            Product Catalog
                        </Link>
                        <Link to="/reports" className="text-slate-300 hover:text-white transition">
                            Reports
                        </Link>
                    </nav>
                </div>

                {/* Quick Jump to POS */}
                <Link
                    to="/checkout"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
                >
                    Open Register 🛒
                </Link>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 p-6">
                <Outlet />
            </main>
        </div>
    );
}