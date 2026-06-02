import { NavLink } from "react-router-dom";
import {
    FaHome,
    FaBlog,
    FaPlusCircle,
    FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = () => {
    const navItems = [
        {
            name: "Dashboard",
            path: "/admin",
            icon: <FaHome />,
        },
        {
            name: "Blogs",
            path: "/admin/blogs",
            icon: <FaBlog />,
        },
        {
            name: "Create Blog",
            path: "/admin/create-blog",
            icon: <FaPlusCircle />,
        },
    ];

    const handleLogout = () => {
        localStorage.removeItem("token");

        // Optional:
        // navigate("/login");
        // window.location.reload();
    };

    return (
        <aside className="h-screen w-72 bg-white border-r border-slate-200 flex flex-col">
            {/* Logo */}
            <div className="px-6 py-6 border-b border-slate-200">
                <h2 className="text-2xl font-bold text-blue-600">
                    Blog Admin
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                    Management Dashboard
                </p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === "/admin"}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive
                                ? "bg-blue-600 text-white shadow"
                                : "text-slate-700 hover:bg-slate-100"
                            }`
                        }
                    >
                        {item.icon}
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-slate-200">
                <button
                    onClick={handleLogout}
                    className="w-full btn btn-danger"
                >
                    <FaSignOutAlt />
                    <span className="ml-2">
                        Logout
                    </span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;