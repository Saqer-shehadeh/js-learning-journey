// ==========================================
// simple-socialApp - Controller
// ==========================================

// ==========================
// 1. API Layer
// ==========================
async function fetchPosts(limit = 5) {
  try {
    const response = await axios.get(
      `https://jsonplaceholder.typicode.com/posts?_limit=${limit}`
    );
    return response.data;
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return [];
  }
}

// ==========================
// 2. UI Renderer
// ==========================
function renderPosts(posts) {
  const container = document.getElementById("posts");
  if (!container) return;

  if (!posts.length) {
    container.innerHTML = `
      <div class="alert alert-warning text-center" role="alert">
        No posts available at this moment.
      </div>
    `;
    return;
  }

  // Generate HTML using mapping and join to avoid loop innerHTML overrides
  const html = posts.map((post) => {
    // Generate a random number of comments since JSONPlaceholder posts don't have them
    const commentsCount = Math.floor(Math.random() * 20) + 3;
    const minutesAgo = Math.floor(Math.random() * 45) + 5;

    return `
      <div class="card mb-4">
        <div class="card-header d-flex align-items-center gap-2">
          <img src="profile.webp" alt="profile-picture" class="rounded-circle border border-2 border-primary" style="width: 36px; height: 36px; object-fit: cover;" onerror="this.src='https://via.placeholder.com/36/4f46e5/ffffff?text=U';">
          <div class="d-flex flex-column">
            <span class="fw-bold text-dark text-capitalize" style="font-size: 14px;">User ${post.userId}</span>
            <span class="text-muted" style="font-size: 11px;">${minutesAgo} mins ago</span>
          </div>
        </div>
        <div class="card-body">
          <h5 class="card-title text-capitalize fs-6 fw-bold mb-2">${post.title}</h5>
          <p class="card-text text-secondary mb-3" style="font-size: 14px;">${post.body}</p>
          <div class="post-media mb-3 rounded overflow-hidden" style="max-height: 350px;">
            <img src="post.png" alt="post attachment" style="width: 100%; height: auto; max-height: 350px; object-fit: cover;" onerror="this.src='https://via.placeholder.com/600x350/4f46e5/ffffff?text=Eagle+Post';">
          </div>
          <hr class="my-2">
          <div class="d-flex align-items-center gap-1 text-secondary" style="font-size: 13px; cursor: pointer;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chat-left-text" viewBox="0 0 16 16">
              <path d="M14 1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4.414A2 2 0 0 0 3 11.586l-2 2V2a1 1 0 0 1 1-1h12zM2 0a2 2 0 0 0-2 2v12.793a.5.5 0 0 0 .854.353l2.853-2.853A1 1 0 0 1 4.414 12H14a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2z"/>
              <path d="M3 3.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5zM3 6a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 6zm0 2.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5z"/>
            </svg>
            <span class="ms-1 fw-semibold">${commentsCount} comments</span>
          </div>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = html;
}

// ==========================
// 3. App Controller (entry point)
// ==========================
async function init() {
  const container = document.getElementById("posts");
  if (container) {
    container.innerHTML = `
      <div class="d-flex justify-content-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>
    `;
  }
  const posts = await fetchPosts();
  renderPosts(posts);
}

document.addEventListener("DOMContentLoaded", init);
