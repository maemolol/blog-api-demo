import React from "react";
import { useQuery } from "@apollo/client";
import { GET_POSTS } from "./queries";

export default function PostsList() {
  const { data, loading, error } = useQuery(GET_POSTS);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>Error loading posts</p>;

  return (
    <div>
      <h2>Posts</h2>
      {data.posts.length === 0 && <p>No posts yet.</p>}

      {data.posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{post.title}</h3>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}