import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchJSON } from './api';

export default function PostsList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchJSON("/posts")
      .then(data => setPosts(data.data || data))
      .catch(() => alert("Failed to load posts"));
  }, []);

  return (
    <ul>
      {posts.map(p => (
        <li key={p.id}>
          <h3><Link to={`/posts/${p.id}`}>{p.title}</Link></h3>
          <p>{p.content}</p>
        </li>
      ))}
    </ul>
  );
}
