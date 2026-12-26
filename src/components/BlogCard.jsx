

import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { deleteBlog } from "../redux/blogsSlice";

function BlogCard({ blog }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (confirmDelete) {
      dispatch(deleteBlog(blog.id));
    }
  };

  return (
    <div className="blog-card">
      <h2>{blog.title}</h2>

      <p>{blog.excerpt}</p>

      <p>Author: {blog.author}</p>

      <p>Category: {blog.category}</p>

      <p>Date: {blog.date}</p>

      <Link to={`/blog/${blog.id}`}>Read More</Link>

      <Link to={`/edit/${blog.id}`}>Edit</Link>

      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default BlogCard;
