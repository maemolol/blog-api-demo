import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import PostsList from './rest/PostsList';
import PostView from './rest/PostView';
import CreatePost from './rest/CreatePost';

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>Blog (REST)</h1>
        <Link to="/">Posts</Link> | <Link to="/create">Create Post</Link>
      </header>

      <Routes>
        <Route path="/" element={<PostsList />} />
        <Route path="/posts/:id" element={<PostView />} />
        <Route path="/create" element={<CreatePost />} />
      </Routes>
    </div>
  );
}
