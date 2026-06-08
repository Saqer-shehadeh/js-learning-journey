// ==========================================
// jsonPlaceholderApi-Promises - Controller
// ==========================================

const API_BASE = "https://jsonplaceholder.typicode.com";

// Fetch users from API
function getUsers(id) {
  const url = id ? `${API_BASE}/users?id=${id}` : `${API_BASE}/users`;
  
  fetch(url)
    .then((response) => {
      if (!response.ok) throw new Error("Failed to fetch users");
      return response.json();
    })
    .then((users) => displayUsers(users))
    .catch((error) => {
      console.error("Error fetching users:", error);
      document.getElementById("users").innerHTML = `
        <div class="error-msg">⚠️ Failed to load users.</div>
      `;
    });
}

// Display users list
function displayUsers(users) {
  const usersContainer = document.getElementById("users");
  if (!usersContainer) return;

  // Build the list in memory to avoid multiple DOM writes
  const htmlContent = users.map((user) => `
    <div class="user-card" onclick="handleClick(${user.id}, this)">
      <div class="user-avatar-badge">${user.name.charAt(0)}</div>
      <div class="user-info">
        <div class="user-name-text">${user.name}</div>
        <div class="user-email-text">${user.email}</div>
      </div>
    </div>
  `).join("");

  usersContainer.innerHTML = htmlContent;
}

// Fetch posts by user ID
function getPosts(userId) {
  const url = userId ? `${API_BASE}/posts?userId=${userId}` : `${API_BASE}/posts`;
  
  const postsContainer = document.getElementById("Posts");
  if (postsContainer) {
    postsContainer.innerHTML = `
      <div class="loader-inline">
        <div class="spinner-small"></div>
        <span>Fetching posts...</span>
      </div>
    `;
  }

  fetch(url)
    .then((response) => {
      if (!response.ok) throw new Error("Failed to fetch posts");
      return response.json();
    })
    .then((posts) => displayPosts(posts))
    .catch((error) => {
      console.error("Error fetching posts:", error);
      if (postsContainer) {
        postsContainer.innerHTML = `
          <div class="error-msg">⚠️ Failed to load posts for this user.</div>
        `;
      }
    });
}

// Display posts list
function displayPosts(posts) {
  const postsContainer = document.getElementById("Posts");
  if (!postsContainer) return;

  if (posts.length === 0) {
    postsContainer.innerHTML = `<div class="empty-msg">No posts found for this user.</div>`;
    return;
  }

  // Build the posts HTML in memory
  const htmlContent = posts.map((post) => `
    <div class="post-card-simple">
      <h3 class="post-title-text">${post.title}</h3>
      <p class="post-body-text">${post.body}</p>
    </div>
  `).join("");

  postsContainer.innerHTML = htmlContent;
}

// Handle clicking on a user card
function handleClick(userId, clickedUserElement) {
  getPosts(userId);
  
  // Update UI active styling
  const allUsers = document.querySelectorAll(".user-card");
  allUsers.forEach((card) => card.classList.remove("active"));
  
  if (clickedUserElement) {
    clickedUserElement.classList.add("active");
  }
}

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
  getUsers();
  getPosts(); // Loads all posts initially
});
