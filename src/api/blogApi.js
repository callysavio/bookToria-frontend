import API from "./axios";

export const fetchBlogs = async () => {
  const response = await API.get("/blogs/fetch");
  return response.data;
};

export const fetchBlogDetails = async (id) => {
  const response = await API.get(`/blogs/details/${id}`);
  return response.data;
};

export const createBlog = async (data) => {
  const response = await API.post("/blogs/create", data);
  return response.data;
};

export const deleteBlog = async (id) => {
  const response = await API.delete(`/blogs/delete/${id}`);
  return response.data;
};
