import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const fetchPost = async (pageNumber) => {
  try {
    const res = await api.get(`/posts?_start=${pageNumber}&_limit=3`);
    return res.status === 200 ? res.data : [];
  } catch (error) {
    console.log(error);
  }
};

// fetchData
export const fetchIndvPost = async (id) => {
  try {
    const res = await api.get(`/posts/${id}`);
    return res.status === 200 ? res.data : [];
  } catch (error) {
    console.log(error);
    return [];
  }
};

// Delete Post
export const deletePost = (id) => {
  return api.delete(`/posts/${id}`);
};

// Update Post
export const updatePost = (id) => {
  return api.patch(`/posts/${id}`, { title: "i have updated" });
};

export const fetchUser = async ({ pageParam = 1 }) => {
  try {
    const res = await axios.get(
      `https://api.github.com/users?per_page=10&page=${pageParam}`
    );
    return(
        res.data
    )
  } catch (error) {
    console.log(error);
  }
};
