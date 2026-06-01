import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchBlogDetails } from "../../api/blogApi";

export default function BlogDetails() {
    const { id } = useParams();

    const [blog, setBlog] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const loadBlog = async () => {
            const res = await fetchBlogDetails(id);
            if (isMounted) {
                setBlog(res.data);
            }
        };

        loadBlog();

        return () => {
            isMounted = false;
        };
    }, [id]);

    if (!blog) return <p>Loading...</p>;

    return (
        <div className="container mx-auto p-5">
            <img
                src={blog.blogImage || blog.image}
                alt={blog.title}
                className="w-full h-96 object-cover rounded"
            />

            <h1 className="text-4xl font-bold mt-5">
                {blog.title}
            </h1>

            <div className="mt-5 whitespace-pre-wrap">
                {blog.content}
            </div>
        </div>
    );
}
