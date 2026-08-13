import { Link } from 'react-router-dom';

export default function WelcomeScreen() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-900 text-white p-6">
            <div className="text-center max-w-xl mb-10">
                <h1 className="text-4xl font-extrabold text-emerald-400 mb-3">
                    Retail POS & Inventory System
                </h1>
                <p className="text-slate-400 text-lg">
                    Select a workspace below to enter the application.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
                {/* POS Register */}
                <Link
                    to="/checkout"
                    className="group p-6 bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-emerald-500/50 rounded-xl shadow-lg transition duration-200 flex flex-col justify-between"
                >
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-3xl">🛒</span>
                            <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
                                Cashier Terminal
                            </span>
                        </div>
                        <h2 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition">
                            POS Register
                        </h2>
                        <p className="text-sm text-slate-400 mt-2">
                            High-speed checkout interface, barcode scanning, PLU entry, and customer receipt generation.
                        </p>
                    </div>
                    <div className="mt-6 flex items-center text-emerald-400 text-sm font-semibold">
                        Launch Register &rarr;
                    </div>
                </Link>

                {/* Stock & Inventory */}
                <Link
                    to="/inventory"
                    className="group p-6 bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-blue-500/50 rounded-xl shadow-lg transition duration-200 flex flex-col justify-between"
                >
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-3xl">📦</span>
                            <span className="text-xs font-semibold px-2.5 py-1 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
                                Store Operations
                            </span>
                        </div>
                        <h2 className="text-2xl font-bold text-white group-hover:text-blue-400 transition">
                            Stock & Inventory
                        </h2>
                        <p className="text-sm text-slate-400 mt-2">
                            Track stock counts, monitor batch expiration dates, and process manual inventory adjustments.
                        </p>
                    </div>
                    <div className="mt-6 flex items-center text-blue-400 text-sm font-semibold">
                        View Inventory &rarr;
                    </div>
                </Link>

                {/* Product Catalog */}
                <Link
                    to="/products"
                    className="group p-6 bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-amber-500/50 rounded-xl shadow-lg transition duration-200 flex flex-col justify-between"
                >
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-3xl">🏷️</span>
                            <span className="text-xs font-semibold px-2.5 py-1 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/20">
                                Management
                            </span>
                        </div>
                        <h2 className="text-2xl font-bold text-white group-hover:text-amber-400 transition">
                            Product Catalog
                        </h2>
                        <p className="text-sm text-slate-400 mt-2">
                            Manage master items, map 12-digit UPC barcodes / 4-digit PLUs, and configure pricing rules.
                        </p>
                    </div>
                    <div className="mt-6 flex items-center text-amber-400 text-sm font-semibold">
                        Manage Catalog &rarr;
                    </div>
                </Link>

                {/* Reports & Analytics */}
                <Link
                    to="/reports"
                    className="group p-6 bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-purple-500/50 rounded-xl shadow-lg transition duration-200 flex flex-col justify-between"
                >
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-3xl">📊</span>
                            <span className="text-xs font-semibold px-2.5 py-1 bg-purple-500/10 text-purple-400 rounded-full border border-purple-500/20">
                                Analytics
                            </span>
                        </div>
                        <h2 className="text-2xl font-bold text-white group-hover:text-purple-400 transition">
                            Reports & Metrics
                        </h2>
                        <p className="text-sm text-slate-400 mt-2">
                            Review daily revenue, peak sales hours, fast-moving items, and inventory shrinkage logs.
                        </p>
                    </div>
                    <div className="mt-6 flex items-center text-purple-400 text-sm font-semibold">
                        View Reports &rarr;
                    </div>
                </Link>
            </div>
        </div>
    );
}