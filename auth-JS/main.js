// ==========================================
// auth-JS - Social Dashboard Controller
// ==========================================

const API_BASE = "https://jsonplaceholder.typicode.com";

// Load posts from JSONPlaceholder API
async function loadFeed() {
  const postsSection = document.querySelector(".posts-section");
  if (!postsSection) return;

  // Show a beautiful loading message/spinner
  postsSection.innerHTML = `
    <div class="feed-loader">
      <div class="spinner"></div>
      <p>Loading your feed...</p>
    </div>
  `;

  try {
    // Fetch posts and users concurrently
    const [postsRes, usersRes] = await Promise.all([
      fetch(`${API_BASE}/posts?_limit=4`),
      fetch(`${API_BASE}/users`)
    ]);

    const posts = await postsRes.json();
    const users = await usersRes.json();

    postsSection.innerHTML = ""; // Clear loader

    posts.forEach((post, index) => {
      // Find author name or default to a mock name
      const author = users.find(u => u.id === post.userId) || { name: "Ahmad Ali" };
      const commentCount = Math.floor(Math.random() * 15) + 3;
      
      const postCard = document.createElement("div");
      postCard.className = "post-card";
      postCard.innerHTML = `
        <div class="post-header">
          <div class="author-avatar">${author.name.charAt(0)}</div>
          <div class="author-details">
            <h3 class="author-name">${author.name}</h3>
            <span class="post-time">${index + 1}h ago • Public</span>
          </div>
        </div>
        <div class="post-content">
          <p class="post-text">${post.body}</p>
          <div class="post-image-placeholder">
            <div class="post-img-overlay">Interactive Learning Series</div>
            <img src="post.png" alt="Post graphic" onerror="this.style.display='none';" />
          </div>
        </div>
        <div class="post-actions">
          <button class="action-btn like-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
            <span>Like</span>
          </button>
          <button class="action-btn comment-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <span>Comments (${commentCount})</span>
          </button>
        </div>
      `;
      postsSection.appendChild(postCard);

      // Add a simple toggle like interaction
      const likeBtn = postCard.querySelector(".like-btn");
      likeBtn.addEventListener("click", () => {
        likeBtn.classList.toggle("liked");
        const span = likeBtn.querySelector("span");
        span.textContent = likeBtn.classList.contains("liked") ? "Liked" : "Like";
      });
    });
  } catch (error) {
    console.error("Failed to load social feed:", error);
    postsSection.innerHTML = `
      <div class="feed-error">
        <p>⚠️ Failed to load feed. Please check your network connection.</p>
        <button onclick="loadFeed()" class="retry-btn">Retry</button>
      </div>
    `;
  }
}

// Simple event listeners for header buttons
document.addEventListener("DOMContentLoaded", () => {
  loadFeed();

  const logoutBtn = document.querySelector(".logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      alert("Mock Logout: You have been logged out!");
    });
  }
  
  const navBtns = document.querySelectorAll(".mid-header button");
  navBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      navBtns.forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
    });
  });
});
