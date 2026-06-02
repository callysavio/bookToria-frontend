import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchBlogDetails } from "../../api/blogApi";

export default function PublicBlogDetails() {
    const { id } = useParams();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const loadBlog = async () => {
            try {
                setLoading(true);

                const res = await fetchBlogDetails(id);

                if (isMounted) {
                    setBlog(res.data.data);
                }
            } catch (err) {
                setError(err.message || "Failed to load blog post");

            } finally {
                setLoading(false);
            }
        };

        loadBlog();

        return () => {
            isMounted = false;
        };
    }, [id]);

    if (loading) {
        return (
            <div className="max-w-5xl mx-auto p-6 animate-pulse">
                <div className="h-96 bg-slate-200 rounded-2xl mb-6" />
                <div className="h-10 bg-slate-200 w-2/3 mb-4 rounded" />
                <div className="h-4 bg-slate-200 w-full mb-2 rounded" />
                <div className="h-4 bg-slate-200 w-5/6 rounded" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-3xl mx-auto text-center py-20">
                <h2 className="text-2xl font-bold text-red-500">
                    {error}
                </h2>
            </div>
        );
    }

    if (!blog) {
        return (
            <div className="text-center py-20">
                <h2 className="text-xl font-semibold">
                    Blog not found
                </h2>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen py-10">
            <div className="max-w-4xl mx-auto px-6">

                {/* COVER IMAGE */}
                <div className="overflow-hidden rounded-2xl shadow-md">
                    <img
                        src={
                            blog.blogImage ||
                            "https://via.placeholder.com/1200x600"
                        }
                        alt={blog.title}
                        className="w-full h-[420px] object-cover"
                        onError={(e) => {
                            e.target.src =
                                "https://via.placeholder.com/1200x600";
                        }}
                    />
                </div>

                {/* CONTENT */}
                <div className="mt-8 bg-white p-8 rounded-2xl shadow-sm">

                    {/* CATEGORY */}
                    <div className="mb-4">
                        <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                            {blog.category || "Uncategorized"}
                        </span>
                    </div>

                    {/* TITLE */}
                    <h1 className="text-4xl font-bold leading-tight text-slate-900">
                        {blog.title}
                    </h1>

                    {/* META */}
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500 mt-4">
                        <p>
                            By{" "}
                            <span className="font-medium text-slate-700">
                                {blog.author || "Admin"}
                            </span>
                        </p>

                        <p>
                            {blog.createdAt
                                ? new Date(
                                    blog.createdAt
                                ).toLocaleDateString()
                                : ""}
                        </p>
                    </div>

                    {/* DIVIDER */}
                    <div className="border-t my-6" />

                    {/* CONTENT */}
                    <div className="prose max-w-none text-slate-700 leading-relaxed">
                        <p className="whitespace-pre-wrap">
                            {blog.content}
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}
