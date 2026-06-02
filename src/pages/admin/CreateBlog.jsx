import { useState } from "react";
import { createBlog } from "../../api/blogApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const CreateBlog = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        content: "",
        category: "technology",
        tags: "",
        blogImage: null,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!formData.title.trim() || !formData.content.trim()) {
            toast.error("Title and Content are required fields.");
            return;
        }

        // ✅ ONLY CHECK TOKEN (NO USER OBJECT)
        const token = localStorage.getItem("token");

        if (!token) {
            toast.error("Session expired. Please log in again.");
            navigate("/login");
            return;
        }

        try {
            setLoading(true);

            const data = new FormData();

            // Append blog fields
            data.append("title", formData.title);
            data.append("content", formData.content);
            data.append("category", formData.category);
            data.append("tags", formData.tags);

            // Only append image if exists
            if (formData.blogImage) {
                data.append("blogImage", formData.blogImage);
            }


            const res = await createBlog(data);

            toast.success(
                res?.data?.message ||
                "Blog post created successfully!"
            );

            navigate("/admin/blogs");
        } catch (error) {
            console.error("Create Blog Error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to create blog post."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">
                Create Blog
            </h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-2xl shadow-md space-y-5"
            >
                {/* Title */}
                <div>
                    <label className="block mb-1 font-medium">
                        Blog Title
                    </label>

                    <input
                        className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        name="title"
                        placeholder="Enter catchy blog title"
                        value={formData.title}
                        onChange={handleChange}
                    />
                </div>

                {/* Category */}
                <div>
                    <label className="block mb-1 font-medium">
                        Category
                    </label>

                    <select
                        className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                    >
                        <option value="technology">
                            Technology
                        </option>
                        <option value="lifestyle">
                            Lifestyle
                        </option>
                        <option value="travel">
                            Travel
                        </option>
                        <option value="food">
                            Food
                        </option>
                        <option value="education">
                            Education
                        </option>
                    </select>
                </div>

                {/* Tags */}
                <div>
                    <label className="block mb-1 font-medium">
                        Tags (Comma-separated)
                    </label>

                    <input
                        className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        name="tags"
                        placeholder="e.g. react, nodejs, webdev"
                        value={formData.tags}
                        onChange={handleChange}
                    />
                </div>

                {/* Content */}
                <div>
                    <label className="block mb-1 font-medium">
                        Content Body
                    </label>

                    <textarea
                        rows={10}
                        name="content"
                        className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Write your blog post content here..."
                        value={formData.content}
                        onChange={handleChange}
                    />
                </div>

                {/* Image */}
                <div>
                    <label className="block mb-1 font-medium">
                        Cover Image
                    </label>

                    <input
                        type="file"
                        accept="image/*"
                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        onChange={(e) =>
                            setFormData((prev) => ({
                                ...prev,
                                blogImage: e.target.files[0],
                            }))
                        }
                    />
                </div>

                {/* Submit */}
                <button
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition disabled:bg-blue-400"
                >
                    {loading
                        ? "Creating..."
                        : "Create Blog"}
                </button>
            </form>
        </div>
    );
};

export default CreateBlog;