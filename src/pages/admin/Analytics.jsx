import { useEffect, useState } from "react";
import {
    fetchBlogStatusStats,
    fetchBlogsPerCategory,
    fetchBlogsWithAuthors,
} from "../../api/analyticsApi";

function Analytics() {
    const [categoryStats, setCategoryStats] = useState([]);
    const [statusStats, setStatusStats] = useState([]);
    const [authorBlogs, setAuthorBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let mounted = true;

        const loadAnalytics = async () => {
            try {
                const [categories, statuses, authors] = await Promise.all([
                    fetchBlogsPerCategory(),
                    fetchBlogStatusStats(),
                    fetchBlogsWithAuthors(),
                ]);

                if (!mounted) return;

                setCategoryStats(categories.data || []);
                setStatusStats(statuses.data || []);
                setAuthorBlogs(authors.data || []);
            } catch (err) {
                console.log(err);
                if (mounted) {
                    setError(
                        err?.response?.data?.message ||
                        "Could not load analytics"
                    );
                }
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };

        loadAnalytics();

        return () => {
            mounted = false;
        };
    }, []);

    if (loading) {
        return <p className="p-6 text-slate-500">Loading analytics...</p>;
    }

    if (error) {
        return <p className="p-6 text-red-600">{error}</p>;
    }

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-3xl font-bold">Analytics</h1>

            <div className="grid md:grid-cols-2 gap-4">
                <section className="dashboard-card">
                    <h2 className="text-xl font-semibold mb-4">By Category</h2>
                    <div className="space-y-3">
                        {categoryStats.map((item) => (
                            <div
                                key={item._id || "uncategorized"}
                                className="flex justify-between border-b border-slate-100 pb-2"
                            >
                                <span>{item._id || "uncategorized"}</span>
                                <strong>{item.totalBlogs}</strong>
                            </div>
                        ))}
                        {!categoryStats.length && (
                            <p className="text-slate-500">No category data.</p>
                        )}
                    </div>
                </section>

                <section className="dashboard-card">
                    <h2 className="text-xl font-semibold mb-4">By Status</h2>
                    <div className="space-y-3">
                        {statusStats.map((item) => (
                            <div
                                key={item._id || "unknown"}
                                className="flex justify-between border-b border-slate-100 pb-2"
                            >
                                <span>{item._id || "unknown"}</span>
                                <strong>{item.count}</strong>
                            </div>
                        ))}
                        {!statusStats.length && (
                            <p className="text-slate-500">No status data.</p>
                        )}
                    </div>
                </section>
            </div>

            <section className="dashboard-card">
                <h2 className="text-xl font-semibold mb-4">Blogs With Authors</h2>
                <div className="table-container">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Status</th>
                                <th>Author</th>
                            </tr>
                        </thead>
                        <tbody>
                            {authorBlogs.map((blog) => (
                                <tr key={blog._id}>
                                    <td>{blog.title}</td>
                                    <td>{blog.category}</td>
                                    <td>{blog.status}</td>
                                    <td>{blog.authorInfo?.name || "Unknown"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {!authorBlogs.length && (
                    <p className="text-slate-500 mt-4">No author data.</p>
                )}
            </section>
        </div>
    );
}

export default Analytics;
