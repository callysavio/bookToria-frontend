const Dashboard = () => {
    return (
        <div>
            <h1 className="dashboard-title">
                Dashboard
            </h1>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="dashboard-card">
                    <h3>Total Blogs</h3>
                    <p className="text-3xl font-bold mt-4">
                        --
                    </p>
                </div>

                <div className="dashboard-card">
                    <h3>Categories</h3>
                    <p className="text-3xl font-bold mt-4">
                        --
                    </p>
                </div>

                <div className="dashboard-card">
                    <h3>Authors</h3>
                    <p className="text-3xl font-bold mt-4">
                        --
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;