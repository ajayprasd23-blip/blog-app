

import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useContext } from "react";
import { updateBlog } from "../redux/blogsSlice";
import { NotificationContext } from "../context/NotificationContext";
import BlogForm from "../components/BlogForm";

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const blogs = useSelector((state) => state.blogs.blogs);

  const { showNotification } = useContext(NotificationContext);

  const blog = blogs.find((item) => item.id.toString() === id);

  if (!blog) {
    return (
      <div className="edit-blog-page">
        <h1>Blog Not Found</h1>
      </div>
    );
  }

  const handleUpdateBlog = (formData) => {
    const updatedBlog = {
      ...blog,
      ...formData,
      excerpt: formData.description,
    };

    dispatch(updateBlog(updatedBlog));

    showNotification("Blog updated successfully!");

    navigate(`/blog/${id}`);
  };

  return (
    <div className="edit-blog-page">
      <h1>Edit Blog</h1>

      <BlogForm
        onSubmit={handleUpdateBlog}
        initialData={blog}
        buttonText="Update Blog"
      />
    </div>
  );
}

export default EditBlog;
