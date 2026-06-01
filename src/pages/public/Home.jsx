import { useEffect, useState } from "react";
import { fetchBlogs } from "../../api/blogApi";
import { Link } from "react-router-dom";

export default function Home() {
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        const loadBlogs = async () => {
            try {
                const res = await fetchBlogs();
                setBlogs(res.data || []);
            } catch (error) {
                console.log(error);
            }
        };

        loadBlogs();
    }, []);

    return (
        <div className="container mx-auto p-5">
            <h1 className="text-4xl font-bold mb-8">
                Blog Posts
            </h1>

            <div className="grid md:grid-cols-3 gap-6">
                {blogs.map((blog) => (
                    <div
                        key={blog._id || blog.id}
                        className="border rounded-lg p-4"
                    >
                        <h2 className="font-bold text-xl">
                            {blog.title}
                        </h2>

                        <p>{blog.category}</p>

                        <Link
                            to={`/blog/${blog._id || blog.id}`}
                            className="text-blue-600"
                        >
                            Read More
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
