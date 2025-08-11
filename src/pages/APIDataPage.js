import { useEffect, useState } from 'react';

export default function APIDataPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p style={{ textAlign: 'center', fontSize: '1.2rem' }}>Loading data...</p>;
  }

  return (
    <div className="page-container">
      <h2 style={{ color: '#135ab8', textAlign: 'center', marginBottom: '2rem' }}>Latest Posts</h2>
      
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "1.5rem"
      }}>
        {posts.map(post => (
          <div key={post.id} style={{
            background: "#fff",
            borderRadius: "12px",
            padding: "1rem",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            transition: "transform 0.25s",
          }}
          onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
          onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
            <h4 style={{ color: '#1a73e8', marginBottom: '0.5rem' }}>{post.title}</h4>
            <p style={{ color: '#444' }}>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
