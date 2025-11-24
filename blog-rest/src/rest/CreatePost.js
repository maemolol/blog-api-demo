import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchJSON } from './api';

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    const post = await fetchJSON("/posts", {
      method: "POST",
      body: JSON.stringify({ title, content, author_id: 1 })
    });
    nav(`/posts/${post.id}`);
  }

  return (
    <form onSubmit={submit}>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Content" value={content} onChange={e => setContent(e.target.value)} />
      <button>Create</button>
    </form>
  );
}
