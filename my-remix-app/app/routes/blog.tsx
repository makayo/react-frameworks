import { Link } from "react-router";

export default function Blog() {
  const posts = [
    { slug: "First-Post", title: "Go to My First Post" },
    { slug: "Second-Post", title: "Go to My Second Post" },
  ];

  return (
    <main>
      <h1>Blog Posts Page</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
