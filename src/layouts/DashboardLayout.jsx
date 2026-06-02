import { Outlet } from "react-router-dom";
import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import MobileSidebar from "../components/MobileSidebar";

const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] =
        useState(false);

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Mobile Sidebar */}

            <MobileSidebar
                open={sidebarOpen}
                setOpen={setSidebarOpen}
            />

            <div className="flex">
                {/* Desktop Sidebar */}

                <div className="hidden lg:block">
                    <Sidebar />
                </div>

                {/* Main Content */}

                <div className="flex-1 min-h-screen flex flex-col">
                    <Header
                        setSidebarOpen={
                            setSidebarOpen
                        }
                    />

                    <main className="flex-1 p-4 md:p-6 lg:p-8">
                        <div className="page-container fade-in">
                            <Outlet />
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;