import { BrowserRouter, Routes, Route } from 'react-router-dom';

import MainLayout from './components/MainLayout';
import WelcomeScreen from './Pages/WelcomeScreen/WelcomeScreen';
import POSRegister from './Pages/POSRegister/POSRegister';
import InventoryScreen from './Pages/InventoryScreen/InventoryScreen';
import ProductCatalogScreen from './Pages/ProductCatalogScreen/ProductCatalogScreen';
import ReportsScreen from './Pages/ReportsScreen/ReportsScreen';
import NotFoundScreen from './Pages/NotFoundScreen/NotFoundScreen';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Full-screen pages */}
                <Route path="/" element={<WelcomeScreen />} />
                <Route path="/checkout" element={<POSRegister />} />

                {/* Dashboard layout with shared top navigation bar */}
                <Route element={<MainLayout />}>
                    <Route path="/inventory" element={<InventoryScreen />} />
                    <Route path="/products" element={<ProductCatalogScreen />} />
                    <Route path="/reports" element={<ReportsScreen />} />
                </Route>

                {/* Fallback */}
                <Route path="*" element={<NotFoundScreen />} />
            </Routes>
        </BrowserRouter>
    );
}