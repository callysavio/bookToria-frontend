import {
    FaTimes,
    FaHome,
    FaBlog,
    FaPlusCircle,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const MobileSidebar = ({
    open,
    setOpen,
}) => {
    const links = [
        {
            name: "Dashboard",
            path: "/",
            icon: <FaHome />,
        },
        {
            name: "Blogs",
            path: "/blogs",
            icon: <FaBlog />,
        },
        {
            name: "Create Blog",
            path: "/blogs/create",
            icon: <FaPlusCircle />,
        },
    ];

    return (
        <>
            {/* Overlay */}

            <div
                onClick={() => setOpen(false)}
                className={`
          fixed
          inset-0
          bg-black/50
          z-40
          transition-all
          ${open
                        ? "opacity-100 visible"
                        : "opacity-0 invisible"
                    }
        `}
            />

            {/* Sidebar */}

            <aside
                className={`
          fixed
          left-0
          top-0
          h-full
          w-72
          bg-white
          z-50
          transition-transform
          duration-300
          ${open
                        ? "translate-x-0"
                        : "-translate-x-full"
                    }
        `}
            >
                <div className="p-6 flex justify-between items-center border-b">
                    <h2 className="font-bold text-xl">
                        Blog Admin
                    </h2>

                    <button
                        onClick={() =>
                            setOpen(false)
                        }
                    >
                        <FaTimes />
                    </button>
                </div>

                <nav className="p-4 space-y-2">
                    {links.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() =>
                                setOpen(false)
                            }
                            className={({ isActive }) =>
                                `
                flex
                items-center
                gap-3
                px-4
                py-3
                rounded-xl
                ${isActive
                                    ? "bg-blue-600 text-white"
                                    : "hover:bg-slate-100"
                                }
              `
                            }
                        >
                            {item.icon}
                            {item.name}
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </>
    );
};

export default MobileSidebar;