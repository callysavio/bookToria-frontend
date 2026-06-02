import { useEffect, useState } from "react";
import { fetchBlogs } from "../../api/blogApi";
import { Link } from "react-router-dom";

export default function Home() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const loadBlogs = async () => {
            try {
                const res = await fetchBlogs();
                setBlogs(res.data || []);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        loadBlogs();
    }, []);

    const filteredBlogs = blogs.filter((blog) =>
        blog.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* HERO SECTION */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
                <div className="max-w-6xl mx-auto px-6 py-20 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold">
                        Explore Modern Tech Stories
                    </h1>

                    <p className="mt-4 text-blue-100 max-w-2xl mx-auto">
                        Discover insights, tutorials, and articles written by developers for developers.
                    </p>

                    {/* SEARCH */}
                    <div className="mt-8 max-w-md mx-auto">
                        <input
                            type="text"
                            placeholder="Search blog posts..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl text-black outline-none"
                        />
                    </div>
                </div>
            </div>

            {/* CONTENT */}
            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-slate-800">
                        Latest Articles
                    </h2>

                    <p className="text-slate-500">
                        {filteredBlogs.length} posts found
                    </p>
                </div>

                {/* LOADING STATE */}
                {loading && (
                    <div className="grid md:grid-cols-3 gap-6">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div
                                key={i}
                                className="h-48 bg-slate-200 animate-pulse rounded-2xl"
                            />
                        ))}
                    </div>
                )}

                {/* EMPTY STATE */}
                {!loading && filteredBlogs.length === 0 && (
                    <div className="text-center py-20">
                        <h3 className="text-xl font-semibold text-slate-600">
                            No blog posts found
                        </h3>
                        <p className="text-slate-400 mt-2">
                            Try adjusting your search
                        </p>
                    </div>
                )}

                {/* BLOG GRID */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredBlogs.map((blog) => (
                        <div
                            key={blog._id || blog.id}
                            className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition duration-300"
                        >

                            <div className="p-5 space-y-3">
                                <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                                    {blog.category}
                                </span>

                                <h2 className="font-bold text-lg line-clamp-2">
                                    {blog.title}
                                </h2>

                                <p className="text-sm text-slate-500">
                                    {new Date(blog.createdAt || blog.updatedAt).toLocaleDateString()}
                                </p>

                                <Link
                                    to={`/blog/${blog._id || blog.id}`}
                                    className="inline-block mt-2 text-blue-600 font-medium hover:underline"
                                >
                                    Read article →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
