

import { configureStore } from "@reduxjs/toolkit";
import blogsReducer, {
  saveBlogsToLocalStorage,
} from "./blogsSlice";

export const store = configureStore({
  reducer: {
    blogs: blogsReducer,
  },
});


store.subscribe(() => {
  const blogs = store.getState().blogs.blogs;
  saveBlogsToLocalStorage(blogs);
});
