import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
    return (
        <div style={{ display: 'flex' }}>
            <Navbar />
            <main style={{ flexGrow: 1 }}>
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;