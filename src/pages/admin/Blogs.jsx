import { useEffect, useState } from "react";
import {
    fetchBlogs,
    deleteBlog,
} from "../../api/blogApi";

import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Blogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] =
        useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetchBlogs();

                setBlogs(res.data.data);
            } catch (error) {
                toast.error(
                    error.response?.data?.message
                );
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete =
            window.confirm(
                "Delete this blog post?"
            );

        if (!confirmDelete) return;

        try {
            const res = await deleteBlog(id);

            toast.success(res.data.message);

            setBlogs((prev) =>
                prev.filter((blog) => (blog._id || blog.id) !== id)
            );
        } catch (error) {
            toast.error(
                error.response?.data?.message
            );
        }
    };

    if (loading) {
        return <p>Loading...</p>;
    }

    return (
        <div>
            <h1 className="dashboard-title">
                Blogs
            </h1>

            <Link
                to="/admin/create-blog"
                className="btn btn-primary mb-6"
            >
                Create Blog
            </Link>

            <div className="table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>S/N</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {blogs.map((blog, index) => (
                            <tr key={blog._id || blog.id}>
                                <td>{index + 1}</td>
                                <td>{blog.title}</td>

                                <td>{blog.category}</td>

                                <td>
                                    {new Date(
                                        blog.createdAt || blog.updatedAt
                                    ).toLocaleDateString()}
                                </td>

                                <td className="flex gap-3">
                                    <Link
                                        to={`/admin/blog/${blog._id || blog.id}`}
                                        className="btn btn-primary"
                                    >
                                        View
                                    </Link>

                                    <button
                                        onClick={() =>
                                            handleDelete(blog._id || blog.id)
                                        }
                                        className="btn btn-danger"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Blogs;
