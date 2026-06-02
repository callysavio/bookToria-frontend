import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchBlogDetails } from "../../api/blogApi";
import { toast } from "react-toastify";

const BlogDetails = () => {
    const { id } = useParams();

    const [blog, setBlog] = useState(null);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {
        const getBlog = async () => {
            try {
                const res =
                    await fetchBlogDetails(id);

                setBlog(res.data.data);
            } catch (error) {
                toast.error(
                    error.response?.data?.message
                );
            } finally {
                setLoading(false);
            }
        };

        getBlog();
    }, [id]);

    if (loading)
        return <p>Loading...</p>;

    if (!blog)
        return (
            <p>Blog could not be loaded</p>
        );

    return (
        <div className="max-w-5xl">
            <h1 className="text-4xl font-bold mb-4">
                {blog.title}
            </h1>

            <div className="flex gap-4 mb-6">
                <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full">
                    {blog.category}
                </span>
            </div>

            {(blog.blogImage || blog.image) && (
                <img
                    src={blog.blogImage || blog.image}
                    alt={blog.title}
                    className="rounded-2xl mb-8"
                />
            )}

            <div className="blog-content">
                {blog.content}
            </div>
        </div>
    );
};

export default BlogDetails;
