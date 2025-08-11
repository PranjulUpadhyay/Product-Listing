import { useEffect, useState } from 'react';


// APIDataPage fetches and displays a list of posts from a public API
import { useEffect, useState } from 'react';

export default function APIDataPage() {
  // State to hold the fetched posts
  const [posts, setPosts] = useState([]);
  // State to track loading status
  const [loading, setLoading] = useState(true);

  // Fetch posts from the API when the component mounts
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
      .then(res => res.json())
      .then(data => {
        setPosts(data);      // Save posts to state
        setLoading(false);   // Set loading to false after data is fetched
      });
  }, []);

  // Show a loading message while data is being fetched
  if (loading) {
    return <p style={{ textAlign: 'center', fontSize: '1.2rem' }}>Loading data...</p>;
  }

  // Render the list of posts in a responsive grid
  return (
    <div className="page-container">
      <h2 style={{ color: '#135ab8', textAlign: 'center', marginBottom: '2rem' }}>Latest Posts</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem"
        }}
      >
        {/* Render each post in a styled card */}
        {posts.map(post => (
          <div
            key={post.id}
            style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "1rem",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              transition: "transform 0.25s",
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            {/* Post title */}
            <h4 style={{ color: '#1a73e8', marginBottom: '0.5rem' }}>{post.title}</h4>
            {/* Post body */}
            <p style={{ color: '#444' }}>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
