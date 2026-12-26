

import { createSlice } from "@reduxjs/toolkit";


const savedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];

const initialState = {
  blogs: savedBlogs,
};

const blogsSlice = createSlice({
  name: "blogs",
  initialState,

  reducers: {
    addBlog: (state, action) => {
      state.blogs.push(action.payload);
    },

    updateBlog: (state, action) => {
      const index = state.blogs.findIndex(
        (blog) => blog.id === action.payload.id
      );

      if (index !== -1) {
        state.blogs[index] = action.payload;
      }
    },

    deleteBlog: (state, action) => {
      state.blogs = state.blogs.filter(
        (blog) => blog.id !== action.payload
      );
    },
  },
});


export const saveBlogsToLocalStorage = (blogs) => {
  localStorage.setItem("blogs", JSON.stringify(blogs));
};

export const { addBlog, updateBlog, deleteBlog } = blogsSlice.actions;

export default blogsSlice.reducer;
