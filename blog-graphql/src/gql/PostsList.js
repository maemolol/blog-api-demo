import React from 'react';
import { useQuery } from '@apollo/client';
import { Link } from 'react-router-dom';
import { GET_POSTS } from './queries';

export default function PostsList() {
  const { data, loading } = useQuery(GET_POSTS);
  if (loading) return <p>Loading...</p>;

  return (
    <ul>
      {data.posts.map(p => (
        <li key={p.id}>
          <Link to={`/posts/${p.id}`}>{p.title}</Link>
        </li>
      ))}
    </ul>
  );
}