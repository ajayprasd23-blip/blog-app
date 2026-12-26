

import { useDispatch } from "react-redux";
import { addBlog } from "../redux/blogsSlice";
import { useContext } from "react";
import { NotificationContext } from "../context/NotificationContext";
import BlogForm from "../components/BlogForm";

function CreateBlog() {
  const dispatch = useDispatch();

  const { showNotification } = useContext(NotificationContext);

  const handleCreateBlog = (formData) => {
    const newBlog = {
      id: Date.now(),
      ...formData,
      excerpt: formData.description,
      date: new Date().toLocaleDateString(),
    };

    dispatch(addBlog(newBlog));

    showNotification("Blog created successfully!");
  };

  return (
    <div className="create-blog-page">
      <h1>Create New Blog</h1>
      <p>Share your thoughts with the world.</p>

      <BlogForm
        onSubmit={handleCreateBlog}
        buttonText="Publish Blog"
      />
    </div>
  );
}

export default CreateBlog;
