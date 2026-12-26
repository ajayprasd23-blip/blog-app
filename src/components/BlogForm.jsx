
import { useState } from "react";

function BlogForm({ onSubmit, initialData = {}, buttonText = "Publish Blog" }) {
  const [formData, setFormData] = useState({
    title: initialData.title || "",
    author: initialData.author || "",
    category: initialData.category || "",
    description: initialData.description || "",
    content: initialData.content || "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isEmpty = Object.values(formData).some(
      (value) => value.trim() === ""
    );

    if (isEmpty) {
      setError("Please fill in all fields.");
      return;
    }

    setError("");
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="blog-form">
      <input
        type="text"
        name="title"
        placeholder="Blog Title"
        value={formData.title}
        onChange={handleChange}
      />

      <input
        type="text"
        name="author"
        placeholder="Author Name"
        value={formData.author}
        onChange={handleChange}
      />

      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
      >
        <option value="">Select Category</option>
        <option value="Technology">Technology</option>
        <option value="Education">Education</option>
        <option value="Lifestyle">Lifestyle</option>
        <option value="Travel">Travel</option>
      </select>

      <textarea
        name="description"
        placeholder="Short Description"
        value={formData.description}
        onChange={handleChange}
      />

      <textarea
        name="content"
        placeholder="Write your blog content..."
        value={formData.content}
        onChange={handleChange}
      />

      {error && <p className="error-message">{error}</p>}

      <button type="submit">{buttonText}</button>
    </form>
  );
}

export default BlogForm;
