

import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

function BlogDetails() {
  const { id } = useParams();

  const blogs = useSelector((state) => state.blogs.blogs);

  const blog = blogs.find((item) => item.id.toString() === id);

  if (!blog) {
    return (
      <div className="blog-details-page">
        <h1>Blog Not Found</h1>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="blog-details-page">
      <h1>{blog.title}</h1>

      <p>Author: {blog.author}</p>
      <p>Category: {blog.category}</p>
      <p>Date: {blog.date}</p>

      <h2>{blog.description}</h2>

      <p>{blog.content}</p>

      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default BlogDetails;
