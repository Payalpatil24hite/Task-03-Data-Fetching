import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchPosts = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts.");
        }

        const data = await response.json();

        setPosts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchPosts();

    return () => {
      controller.abort();
    };
  }, [retryCount]);

  const handleRetry = () => {
    setRetryCount((count) => count + 1);
  };

  return (
    <div className="app">
      <h1>Data Fetching App</h1>
      <p className="subtitle">
        Explore posts fetched from a public API.
      </p>

      {loading && (
        <div className="message">
          <p>Loading posts...</p>
        </div>
      )}

      {error && (
        <div className="message error">
          <p>{error}</p>
          <button onClick={handleRetry}>Try Again</button>
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <div className="message">
          <p>No posts found.</p>
          <button onClick={handleRetry}>Refresh</button>
        </div>
      )}

      {!loading && !error && posts.length > 0 && (
        <div className="posts-container">
          {posts.map((post) => (
            <div className="post-card" key={post.id}>
              <span className="post-number">
                POST #{post.id}
              </span>

              <h2>{post.title}</h2>

              <p>{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;