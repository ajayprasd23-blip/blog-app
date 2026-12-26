

import "./App.css";
import { Routes, Route } from "react-router-dom";
import { useContext } from "react";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import CreateBlog from "./pages/CreateBlog";
import BlogDetails from "./pages/BlogDetails";
import EditBlog from "./pages/EditBlog";
import NotFound from "./pages/NotFound";

import { NotificationContext } from "./context/NotificationContext";

function App() {
  const { notification } = useContext(NotificationContext);

  return (
    <>
      <Navbar />

      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateBlog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/edit/:id" element={<EditBlog />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
