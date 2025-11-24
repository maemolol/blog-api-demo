import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchJSON } from './api';

export default function PostView() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetchJSON(`/posts/${id}`)
      .then(setPost)
      .catch(() => alert("Failed to load post"));
  }, [id]);

  if (!post) return <p>Loading...</p>;

  return (
    <>
      <h2>{post.title}</h2>
      <p>{post.content}</p>

      <h3>Comments</h3>
      {post.comments?.map(c => (
        <p key={c.id}><strong>{c.author_name}:</strong> {c.body}</p>
      ))}
    </>
  );
}
