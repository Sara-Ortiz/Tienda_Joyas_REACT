// src/shared/components/layout/MainLayout.jsx

import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/header.jsx'
import Footer from '../components/footer.jsx'





const MainLayout = ({ cartItems }) => {
    return (
        <div className="app-layout">
            <Header cartItems={cartItems} />
            <main className="app-main-content">
                <Outlet /> {/* Aquí se renderizarán HomePage, ProductsPage, etc. */}
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;