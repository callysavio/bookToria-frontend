
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { createBlog } from "../../api/blogApi";

const categories = [
    "general",
    "food",
    "travel",
    "technology",
    "lifestyle",
    "education",
];

function CreateBlog() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        content: "",
        category: "general",
        status: "published",
        tags: "",
    });
    const [blogImage, setBlogImage] = useState(null);

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!formData.title.trim()) {
            toast.error("Title is required");
            return;
        }

        if (!formData.content.trim()) {
            toast.error("Content is required");
            return;
        }

        try {
            setLoading(true);

            const payload = new FormData();
            payload.append("title", formData.title);
            payload.append("content", formData.content);
            payload.append("category", formData.category);
            payload.append("status", formData.status);
            payload.append("isPublished", String(formData.status === "published"));

            if (formData.tags.trim()) {
                payload.append("tags", formData.tags);
            }

            if (blogImage) {
                payload.append("blogImage", blogImage);
            }

            const response = await createBlog(payload);
            toast.success(response.message || "Blog created");
            navigate("/admin/blogs");
        } catch (error) {
            console.log(error);
            toast.error(
                error?.response?.data
                    ?.message ||
                "Could not create blog"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-5">Create New Blog</h1>

            <form
                onSubmit={handleSubmit}
                className="max-w-2xl bg-white border border-slate-200 rounded-2xl p-5 space-y-5"
            >
                <div>
                    <label className="block mb-2 font-medium">Title</label>
                    <input
                        className="input"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                    />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block mb-2 font-medium">Category</label>
                        <select
                            className="select"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                        >
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">Status</label>
                        <select
                            className="select"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="published">published</option>
                            <option value="draft">draft</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block mb-2 font-medium">Tags</label>
                    <input
                        className="input"
                        name="tags"
                        value={formData.tags}
                        onChange={handleChange}
                        placeholder="news, books, reading"
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">Cover Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(event) => setBlogImage(event.target.files?.[0] || null)}
                        className="input"
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">Content</label>
                    <textarea
                        className="textarea min-h-60"
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                    />
                </div>

                <button className="btn btn-primary" disabled={loading}>
                    {loading ? "Creating..." : "Create Blog"}
                </button>
            </form>
        </div>
    )
}

export default CreateBlog
