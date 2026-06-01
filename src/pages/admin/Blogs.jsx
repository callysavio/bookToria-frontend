import { useEffect, useState } from "react";
import {
    fetchBlogs,
    deleteBlog,
} from "../../api/blogApi";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Blogs() {
    const [blogs, setBlogs] = useState([]);

    const loadBlogs = async () => {
        const res = await fetchBlogs();
        setBlogs(res.data || []);
    };

    useEffect(() => {
        let mounted = true;

        (async () => {
            const res = await fetchBlogs();
            if (mounted) setBlogs(res.data || []);
        })();

        return () => {
            mounted = false;
        };
    }, []);

    const removeBlog = async (id) => {
        try {
            const response = await deleteBlog(id);
            toast.success(response.message || "Blog deleted");
            loadBlogs();
        } catch (error) {
            console.log(error);
            toast.error(
                error?.response?.data
                    ?.message ||
                "Could not delete blog"
            );
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-5">
                Manage Blogs
            </h1>

            <Link
                to="/admin/create-blog"
                className="btn btn-primary mb-6"
            >
                Create Blog
            </Link>

            <div className="space-y-4">
                {blogs.map((blog) => (
                    <div
                        key={blog._id || blog.id}
                        className="border p-4 rounded flex justify-between gap-4"
                    >
                        <div>
                            <h2 className="font-semibold">{blog.title}</h2>
                            <p className="text-sm text-slate-500">
                                {blog.category} - {blog.status}
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <Link
                                to={`/admin/blogs/${blog._id || blog.id}`}
                                className="btn btn-secondary"
                            >
                                View
                            </Link>
                            <button
                                onClick={() =>
                                    removeBlog(blog._id || blog.id)
                                }
                                className="btn btn-danger"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}

                {!blogs.length && (
                    <p className="text-slate-500">No blogs found.</p>
                )}
            </div>
        </div>
    );
}
