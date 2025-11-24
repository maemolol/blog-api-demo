import React from "react";
import PostsList from "./gql/PostView";
import CreatePost from "./gql/CreatePost";

export default function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Blog API – GraphQL Client</h1>

      <CreatePost />
      <hr />
      <PostsList />
    </div>
  );
}
