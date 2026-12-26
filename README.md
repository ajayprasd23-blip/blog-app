# BlogSpace – React Blog Application

A responsive and interactive Blog Application built using React.js, Redux Toolkit, Context API, and React Router.

## Project Overview

BlogSpace is a React-based blog application that allows users to create, view, edit, delete, search, and filter blog posts.

This project was developed as a React.js final project to practice React concepts and state management.

## Features

- Create new blog posts
- View complete blog details
- Edit existing blog posts
- Delete blog posts with confirmation
- Search blogs by title
- Filter blogs by category
- Form validation
- Success notifications
- Empty state and 404 page
- Persistent blog data using LocalStorage
- Responsive user interface

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Redux Toolkit
- Context API
- React Router DOM
- Vite
- Git and GitHub

## Project Structure

```text
blog-app/
├── public/
├── src/
│   ├── components/
│   │   ├── BlogCard.jsx
│   │   ├── BlogForm.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── Navbar.jsx
│   │   └── SearchBar.jsx
│   ├── context/
│   │   └── NotificationContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── CreateBlog.jsx
│   │   ├── BlogDetails.jsx
│   │   ├── EditBlog.jsx
│   │   └── NotFound.jsx
│   ├── redux/
│   │   ├── blogsSlice.js
│   │   └── store.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/ajayprasd23-blip/blog-app.git
```

Navigate to the project folder:

```bash
cd blog-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal.

## State Management

- Redux Toolkit is used to manage blog posts.
- Context API is used to manage notification state.
- LocalStorage is used to persist blog data in the browser.

## Author

**Ajay Prasad S.**

GitHub: [ajayprasd23-blip](https://github.com/ajayprasd23-blip)

## License

This project is created for educational purposes.