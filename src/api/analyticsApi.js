import API from "./axios";

export const fetchBlogsPerCategory = async () => {
  const response = await API.get("/analytics/blogs-per-category");
  return response.data;
};

export const fetchBlogStatusStats = async () => {
  const response = await API.get("/analytics/blog-status-stats");
  return response.data;
};

export const fetchBlogsWithAuthors = async () => {
  const response = await API.get("/analytics/blogs-with-authors");
  return response.data;
};
