import API from "./axios";

export const fetchBlogs = () => API.get("/blogs/fetch");
export const fetchBlogDetails = (id) => API.get(`/blogs/details/${id}`);

export const createBlog = (data) =>
  API.post("/blogs/create", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const deleteBlog = (id) => API.delete(`/blogs/delete/${id}`);
