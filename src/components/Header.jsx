import {
    FaBars,
    FaBell,
} from "react-icons/fa";

const Header = ({
    setSidebarOpen,
}) => {
    return (
        <header
            className="
        bg-white
        border-b
        border-slate-200
        px-6
        py-4
        flex
        items-center
        justify-between
        sticky
        top-0
        z-30
      "
        >
            {/* Mobile Menu */}

            <button
                className="lg:hidden"
                onClick={() =>
                    setSidebarOpen(true)
                }
            >
                <FaBars size={20} />
            </button>

            {/* Search */}

            <div className="hidden md:block w-full max-w-md">
                <input
                    type="text"
                    placeholder="Search..."
                    className="input"
                />
            </div>

            {/* Right Side */}

            <div className="flex items-center gap-5">
                <button>
                    <FaBell size={18} />
                </button>

                <div className="flex items-center gap-3">
                    <div
                        className="
            h-10
            w-10
            rounded-full
            bg-blue-600
            flex
            items-center
            justify-center
            text-white
            font-semibold
          "
                    >
                        A
                    </div>

                    <div className="hidden md:block">
                        <p className="font-medium">
                            Admin User
                        </p>

                        <p className="text-xs text-slate-500">
                            Administrator
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;