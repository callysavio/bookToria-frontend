import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchBlogDetails } from "../../api/blogApi";

function BlogDetails() {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let mounted = true;

        const loadBlog = async () => {
            try {
                const response = await fetchBlogDetails(id);
                if (mounted) {
                    setBlog(response.data);
                }
            } catch (err) {
                console.log(err);
                if (mounted) {
                    setError(
                        err?.response?.data?.message ||
                        "Could not load blog"
                    );
                }
            }
        };

        loadBlog();

        return () => {
            mounted = false;
        };
    }, [id]);

    if (error) {
        return <p className="p-6 text-red-600">{error}</p>;
    }

    if (!blog) {
        return <p className="p-6 text-slate-500">Loading blog...</p>;
    }

    return (
        <div className="p-6 max-w-4xl">
            <Link to="/admin/blogs" className="text-blue-600">
                Back to blogs
            </Link>

            <img
                src={blog.blogImage || blog.image}
                alt={blog.title}
                className="w-full h-80 object-cover rounded-2xl mt-4"
            />

            <h1 className="text-3xl font-bold mt-6">{blog.title}</h1>
            <p className="text-slate-500 mt-2">
                {blog.category} - {blog.status}
            </p>
            <article className="blog-content mt-6 whitespace-pre-wrap">
                {blog.content}
            </article>
        </div>
    );
}

export default BlogDetails;
