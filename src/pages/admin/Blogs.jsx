import { useEffect, useState } from "react";
import {
    fetchBlogs,
    deleteBlog,
} from "../../api/blogApi";

export default function Blogs() {
    const [blogs, setBlogs] = useState([]);

    const loadBlogs = async () => {
        const res = await fetchBlogs();
        setBlogs(res.data.data);
    };

    useEffect(() => {
        let mounted = true;

        (async () => {
            const res = await fetchBlogs();
            if (mounted) setBlogs(res.data.data);
        })();

        return () => {
            mounted = false;
        };
    }, []);

    const removeBlog = async (id) => {
        await deleteBlog(id);

        loadBlogs();
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-5">
                Manage Blogs
            </h1>

            <div className="space-y-4">
                {blogs.map((blog) => (
                    <div
                        key={blog.id}
                        className="border p-4 rounded flex justify-between"
                    >
                        <h2>{blog.title}</h2>

                        <button
                            onClick={() =>
                                removeBlog(blog.id)
                            }
                            className="bg-red-500 text-white px-4 py-2 rounded"
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}