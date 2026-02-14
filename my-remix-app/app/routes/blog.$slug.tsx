import { useParams } from "react-router";

export default function BlogPost() {
  const { slug } = useParams();

  return (
    <main>
      <h1>{slug.replace("-", " ")}</h1>
      <p>This is where the blog post content would go.</p>
    </main>
  );
}
