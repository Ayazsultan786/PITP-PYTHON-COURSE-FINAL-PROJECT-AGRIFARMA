// Application State
let currentUser = null;
let currentPage = 'home';
let cart = [];

// Sample Data
const users = [
  { id: 1, name: "Ahmed Khan", email: "ahmed@example.com", password: "password", role: "farmer", profession: "Farmer", expertise: "intermediate", location: "Karachi, Sindh, Pakistan", mobile: "+92-300-1234567", joinDate: "2025-01-15", posts: 12, likes: 45, picture: "👨‍🌾" },
  { id: 2, name: "Dr. Fatima Ali", email: "fatima@example.com", password: "password", role: "consultant", profession: "Agricultural Consultant", expertise: "expert", location: "Hyderabad, Sindh, Pakistan", mobile: "+92-333-9876543", joinDate: "2024-11-20", posts: 8, likes: 120, picture: "👩‍⚕️" },
  { id: 3, name: "Admin User", email: "admin@agrifarma.com", password: "admin123", role: "admin", profession: "Administrator", expertise: "expert", location: "Karachi, Sindh, Pakistan", mobile: "+92-321-5555555", joinDate: "2024-10-01", posts: 5, likes: 30, picture: "👨‍💼" }
];

const forumCategories = [
  { name: "Crops", subcategories: ["Wheat", "Rice", "Cotton", "Sugarcane", "Vegetables"] },
  { name: "Irrigation", subcategories: ["Drip Irrigation", "Sprinkler Systems", "Water Management"] },
  { name: "Pest Control", subcategories: ["Natural Pesticides", "Integrated Pest Management", "Common Pests"] },
  { name: "Soil Management", subcategories: ["Soil Testing", "Fertilization", "Composting"] }
];

const forumThreads = [
  { id: 1, title: "Best wheat varieties for Sindh region", author: "Ahmed Khan", category: "Crops > Wheat", replies: 8, lastReply: "2 hours ago", views: 156 },
  { id: 2, title: "Dealing with cotton bollworm infestation", author: "Hassan Raza", category: "Pest Control > Common Pests", replies: 15, lastReply: "1 day ago", views: 243 },
  { id: 3, title: "Drip irrigation setup costs and benefits", author: "Zainab Malik", category: "Irrigation > Drip Irrigation", replies: 12, lastReply: "3 hours ago", views: 198 },
  { id: 4, title: "Organic fertilizer recommendations", author: "Ahmed Khan", category: "Soil Management > Fertilization", replies: 20, lastReply: "5 hours ago", views: 312 },
  { id: 5, title: "Rice disease identification help", author: "Fatima Noor", category: "Crops > Rice", replies: 6, lastReply: "1 hour ago", views: 89 },
  { id: 6, title: "Water conservation techniques", author: "Imran Shah", category: "Irrigation > Water Management", replies: 18, lastReply: "4 hours ago", views: 267 },
  { id: 7, title: "Natural pest control methods", author: "Sarah Ahmed", category: "Pest Control > Natural Pesticides", replies: 14, lastReply: "6 hours ago", views: 201 },
  { id: 8, title: "Soil pH testing at home", author: "Dr. Fatima Ali", category: "Soil Management > Soil Testing", replies: 25, lastReply: "2 days ago", views: 445 }
];

const blogPosts = [
  { id: 1, title: "Success Story: Doubled My Yield with Organic Methods", author: "Ahmed Khan", category: "Success Stories", date: "2025-11-08", tags: ["Organic", "Success Story", "Vegetables"], excerpt: "How I increased my vegetable farm productivity by 100% using organic farming techniques...", image: "🌱" },
  { id: 2, title: "A Beginner's Guide to Soil Testing", author: "Dr. Fatima Ali", category: "Techniques", date: "2025-11-05", tags: ["Soil", "Beginner Guide", "Fertilization"], excerpt: "Understanding soil health is crucial for successful farming. Here's everything you need to know...", image: "🔬" },
  { id: 3, title: "Modern Irrigation Systems for Small Farms", author: "Engr. Bilal Ahmed", category: "Techniques", date: "2025-11-03", tags: ["Irrigation", "Technology", "Water Management"], excerpt: "Discover cost-effective irrigation solutions that can transform your farm's water efficiency...", image: "💧" },
  { id: 4, title: "Integrated Pest Management: A Complete Guide", author: "Dr. Fatima Ali", category: "Best Practices", date: "2025-11-01", tags: ["Pest Control", "IPM", "Organic"], excerpt: "Learn how to manage pests effectively without harming the environment or your crops...", image: "🐛" },
  { id: 5, title: "From Struggle to Success: My Farming Journey", author: "Hassan Raza", category: "Success Stories", date: "2025-10-28", tags: ["Success Story", "Farmer Experience"], excerpt: "After years of losses, here's how I turned my farm around and achieved profitability...", image: "🌾" },
  { id: 6, title: "Composting 101: Turn Waste into Gold", author: "Zainab Malik", category: "Techniques", date: "2025-10-25", tags: ["Composting", "Soil Management", "Organic"], excerpt: "Learn the basics of composting and how to create nutrient-rich fertilizer from farm waste...", image: "♻️" }
];

const consultants = [
  { id: 1, name: "Dr. Fatima Ali", category: "Soil Management", expertise: "Soil Science & Fertilization", experience: "15 years", rating: 4.8, reviews: 45, bio: "PhD in Agricultural Science specializing in soil health", approved: true, picture: "👩‍⚕️" },
  { id: 2, name: "Engr. Bilal Ahmed", category: "Irrigation", expertise: "Irrigation Systems Design", experience: "10 years", rating: 4.6, reviews: 32, bio: "Mechanical Engineer specializing in modern irrigation solutions", approved: true, picture: "👨‍🔧" },
  { id: 3, name: "Dr. Sana Khan", category: "Crop Disease", expertise: "Plant Pathology", experience: "12 years", rating: 4.9, reviews: 58, bio: "Expert in crop disease diagnosis and treatment", approved: true, picture: "👩‍🔬" },
  { id: 4, name: "Muhammad Aslam", category: "Fertilization", expertise: "Organic Fertilizers", experience: "8 years", rating: 4.5, reviews: 28, bio: "Specialist in organic and sustainable fertilization methods", approved: true, picture: "👨‍🌾" },
  { id: 5, name: "Ayesha Malik", category: "Pest Control", expertise: "Integrated Pest Management", experience: "11 years", rating: 4.7, reviews: 41, bio: "Expert in eco-friendly pest control solutions", approved: true, picture: "👩‍🌾" }
];

const productCategories = ["All Products", "Seeds", "Fertilizers", "Equipment", "Tools", "Fresh Produce", "Pesticides"];

const products = [
  { id: 1, name: "Premium Wheat Seeds (50kg)", category: "Seeds", price: 4500, seller: "AgroSupply Co.", image: "🌾", featured: true, active: true, rating: 4.5, description: "High-yield wheat variety suitable for Sindh climate" },
  { id: 2, name: "Organic Fertilizer (25kg)", category: "Fertilizers", price: 1200, seller: "BioFarm Solutions", image: "🌱", featured: true, active: true, rating: 4.7, description: "100% organic NPK fertilizer for all crops" },
  { id: 3, name: "Fresh Tomatoes (10kg)", category: "Fresh Produce", price: 800, seller: "Ahmed Khan", image: "🍅", featured: false, active: true, rating: 4.9, description: "Farm-fresh organic tomatoes harvested today" },
  { id: 4, name: "Drip Irrigation Kit", category: "Equipment", price: 15000, seller: "IrrigationPro", image: "💧", featured: true, active: true, rating: 4.4, description: "Complete drip irrigation system for 1 acre" },
  { id: 5, name: "Garden Hand Tools Set", category: "Tools", price: 2500, seller: "ToolMart", image: "🔧", featured: false, active: true, rating: 4.3, description: "5-piece premium hand tools set for gardening" },
  { id: 6, name: "Rice Seeds - Basmati (40kg)", category: "Seeds", price: 6000, seller: "AgroSupply Co.", image: "🌾", featured: false, active: true, rating: 4.6, description: "Premium Basmati rice seeds" },
  { id: 7, name: "Natural Pesticide Spray", category: "Pesticides", price: 850, seller: "BioFarm Solutions", image: "🐛", featured: false, active: true, rating: 4.4, description: "Organic pesticide safe for all crops" },
  { id: 8, name: "Cotton Seeds (30kg)", category: "Seeds", price: 3500, seller: "AgroSupply Co.", image: "🌾", featured: false, active: true, rating: 4.5, description: "High-yield cotton variety" },
  { id: 9, name: "Fresh Potatoes (20kg)", category: "Fresh Produce", price: 1200, seller: "Hassan Raza", image: "🥔", featured: false, active: true, rating: 4.8, description: "Organic potatoes from local farm" },
  { id: 10, name: "Compost Fertilizer (50kg)", category: "Fertilizers", price: 1500, seller: "BioFarm Solutions", image: "♻️", featured: false, active: true, rating: 4.7, description: "Rich organic compost for soil enrichment" },
  { id: 11, name: "Water Pump - 1HP", category: "Equipment", price: 12000, seller: "IrrigationPro", image: "⚙️", featured: false, active: true, rating: 4.5, description: "Efficient water pump for irrigation" },
  { id: 12, name: "Pruning Shears", category: "Tools", price: 750, seller: "ToolMart", image: "✂️", featured: false, active: true, rating: 4.6, description: "Professional grade pruning shears" },
  { id: 13, name: "Fresh Onions (15kg)", category: "Fresh Produce", price: 900, seller: "Zainab Malik", image: "🧅", featured: false, active: true, rating: 4.7, description: "Red onions fresh from harvest" },
  { id: 14, name: "Vegetable Seeds Mix", category: "Seeds", price: 1800, seller: "AgroSupply Co.", image: "🥬", featured: false, active: true, rating: 4.4, description: "Mixed vegetable seeds variety pack" },
  { id: 15, name: "Bio Fungicide", category: "Pesticides", price: 950, seller: "BioFarm Solutions", image: "🍄", featured: false, active: true, rating: 4.3, description: "Organic fungicide for plant diseases" }
];

const orders = [
  { id: 1001, user: "Ahmed Khan", date: "2025-11-10", status: "Delivered", total: 6700, items: ["Premium Wheat Seeds", "Organic Fertilizer"] },
  { id: 1002, user: "Hassan Raza", date: "2025-11-11", status: "Processing", total: 15000, items: ["Drip Irrigation Kit"] },
  { id: 1003, user: "Zainab Malik", date: "2025-11-12", status: "Pending", total: 3300, items: ["Garden Hand Tools Set", "Fresh Tomatoes"] },
  { id: 1004, user: "Ahmed Khan", date: "2025-11-09", status: "Delivered", total: 8500, items: ["Rice Seeds - Basmati", "Natural Pesticide Spray"] },
  { id: 1005, user: "Fatima Noor", date: "2025-11-11", status: "Shipped", total: 2100, items: ["Fresh Potatoes", "Fresh Onions"] }
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  setupEventListeners();
  renderHome();
});

function initializeApp() {
  // Animate feature cards on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 200);
      }
    });
  });

  document.querySelectorAll('.feature-card').forEach(card => {
    observer.observe(card);
  });

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

function setupEventListeners() {
  // Navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('href').substring(1);
      navigateToPage(page);
    });
  });

  // Login/Register
  document.getElementById('btnLogin').addEventListener('click', () => openModal('loginModal'));
  document.getElementById('btnGetStarted').addEventListener('click', () => openModal('registerModal'));
  document.getElementById('btnLearnMore').addEventListener('click', () => navigateToPage('knowledge'));
  document.getElementById('linkRegister').addEventListener('click', (e) => {
    e.preventDefault();
    closeModal('loginModal');
    openModal('registerModal');
  });
  document.getElementById('linkLogin').addEventListener('click', (e) => {
    e.preventDefault();
    closeModal('registerModal');
    openModal('loginModal');
  });

  // Forms
  document.getElementById('loginForm').addEventListener('submit', handleLogin);
  document.getElementById('registerForm').addEventListener('submit', handleRegister);

  // Cart
  document.getElementById('btnCart').addEventListener('click', () => openModal('cartModal'));
  document.getElementById('btnCheckout').addEventListener('click', handleCheckout);

  // Logout
  document.getElementById('btnLogout').addEventListener('click', handleLogout);

  // Admin Dashboard
  document.getElementById('btnAdminDash').addEventListener('click', (e) => {
    e.preventDefault();
    navigateToPage('admin');
  });

  // Modal close buttons
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', (e) => {
      closeModal(e.target.closest('.modal').id);
    });
  });

  // Close modal on outside click
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal.id);
      }
    });
  });

  // Hamburger menu
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('navMenu').classList.toggle('active');
  });

  // Forum
  document.getElementById('btnNewThread')?.addEventListener('click', () => {
    if (!currentUser) {
      showToast('Please login to create a thread', 'error');
      openModal('loginModal');
      return;
    }
    window.location.href = '/forum/create';
  });

  // Knowledge Base
  document.getElementById('btnNewPost')?.addEventListener('click', () => {
    if (!currentUser) {
      showToast('Please login to create a post', 'error');
      openModal('loginModal');
      return;
    }
    window.location.href = '/blog/create';
  });

  // Consultancy
  document.getElementById('btnRegisterConsultant')?.addEventListener('click', () => {
    if (!currentUser) {
      showToast('Please login to register as consultant', 'error');
      openModal('loginModal');
      return;
    }
    window.location.href = '/consultancy/register';
  });

  // Marketplace
  document.getElementById('btnSellProduce')?.addEventListener('click', () => {
    if (!currentUser) {
      showToast('Please login to sell produce', 'error');
      openModal('loginModal');
      return;
    }
    window.location.href = '/marketplace/add_product';
  });

  // Profile Edit
  document.getElementById('btnEditProfile')?.addEventListener('click', () => {
    showToast('Profile edit form would open here', 'success');
  });

  // Admin Tabs
  document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderAdminContent(tab.dataset.tab);
    });
  });

  // Price Range
  const priceRange = document.getElementById('priceRange');
  if (priceRange) {
    priceRange.addEventListener('input', (e) => {
      document.getElementById('priceValue').textContent = e.target.value;
      renderProducts();
    });
  }
}

function navigateToPage(page) {
  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + page) {
      link.classList.add('active');
    }
  });

  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show selected page
  const selectedPage = document.getElementById(page);
  if (selectedPage) {
    selectedPage.classList.add('active');
    currentPage = page;

    // Render page content
    switch(page) {
      case 'home':
        renderHome();
        break;
      case 'forum':
        renderForum();
        break;
      case 'knowledge':
        renderKnowledgeBase();
        break;
      case 'consultancy':
        renderConsultancy();
        break;
      case 'marketplace':
        renderMarketplace();
        break;
      case 'profile':
        renderProfile();
        break;
      case 'admin':
        if (currentUser && currentUser.role === 'admin') {
          renderAdmin();
        } else {
          showToast('Access denied. Admin only.', 'error');
          navigateToPage('home');
        }
        break;
    }

    window.scrollTo(0, 0);
  }
}

function renderHome() {
  // Render blog preview
  const blogPreview = document.getElementById('blogPreview');
  if (blogPreview) {
    blogPreview.innerHTML = blogPosts.slice(0, 3).map(post => `
      <div class="blog-card">
        <div class="blog-card-image">${post.image}</div>
        <div class="blog-card-content">
          <h3 class="blog-card-title">${post.title}</h3>
          <div class="blog-card-meta">By ${post.author} • ${post.date}</div>
          <p class="blog-card-excerpt">${post.excerpt}</p>
          <div class="blog-card-tags">
            ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }
}

function renderForum() {
  // Render categories
  const categoriesContainer = document.getElementById('forumCategories');
  if (categoriesContainer) {
    categoriesContainer.innerHTML = forumCategories.map(cat => `
      <div class="category-item">${cat.name}</div>
    `).join('');
  }

  // Render threads
  const threadList = document.getElementById('threadList');
  if (threadList) {
    threadList.innerHTML = forumThreads.map(thread => `
      <div class="thread-item">
        <h3 class="thread-title">${thread.title}</h3>
        <div class="thread-meta">
          <span class="thread-category">${thread.category}</span>
          <span>By ${thread.author}</span>
          <span>💬 ${thread.replies} replies</span>
          <span>👁️ ${thread.views} views</span>
          <span>Last reply: ${thread.lastReply}</span>
        </div>
      </div>
    `).join('');
  }
}

function renderKnowledgeBase() {
  const blogGrid = document.getElementById('blogGrid');
  if (blogGrid) {
    blogGrid.innerHTML = blogPosts.map(post => `
      <div class="blog-card">
        <div class="blog-card-image">${post.image}</div>
        <div class="blog-card-content">
          <h3 class="blog-card-title">${post.title}</h3>
          <div class="blog-card-meta">By ${post.author} • ${post.date}</div>
          <p class="blog-card-excerpt">${post.excerpt}</p>
          <div class="blog-card-tags">
            ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }

  // Render trending articles
  const trendingArticles = document.getElementById('trendingArticles');
  if (trendingArticles) {
    trendingArticles.innerHTML = blogPosts.slice(0, 5).map(post => `
      <div style="padding: 0.5rem 0; border-bottom: 1px solid var(--color-border);">
        <a href="#" style="color: var(--color-primary); text-decoration: none;">${post.title}</a>
      </div>
    `).join('');
  }
}

function renderConsultancy() {
  const consultantGrid = document.getElementById('consultantGrid');
  if (consultantGrid) {
    consultantGrid.innerHTML = consultants.filter(c => c.approved).map(consultant => `
      <div class="consultant-card">
        <div class="consultant-photo">${consultant.picture}</div>
        <h3 class="consultant-name">${consultant.name}</h3>
        <div class="consultant-expertise">${consultant.expertise}</div>
        <div class="consultant-rating">⭐ ${consultant.rating} (${consultant.reviews} reviews)</div>
        <p class="consultant-bio">${consultant.bio}</p>
        <div style="margin-top: 1rem;">
          <strong>Experience:</strong> ${consultant.experience}
        </div>
        <button class="btn btn-primary" style="margin-top: 1rem; width: 100%;" onclick="contactConsultant(${consultant.id})">Contact</button>
      </div>
    `).join('');
  }
}

function renderMarketplace() {
  // Render categories
  const categoriesContainer = document.getElementById('productCategories');
  if (categoriesContainer) {
    categoriesContainer.innerHTML = productCategories.map(cat => `
      <div class="category-item" onclick="filterProducts('${cat}')">${cat}</div>
    `).join('');
  }

  // Render featured products
  const featuredProducts = document.getElementById('featuredProducts');
  if (featuredProducts) {
    const featured = products.filter(p => p.featured && p.active);
    featuredProducts.innerHTML = `
      <h2 class="section-subtitle">Featured Products</h2>
      <div class="product-grid">
        ${featured.map(product => createProductCard(product)).join('')}
      </div>
    `;
  }

  renderProducts();
}

function renderProducts() {
  const productGrid = document.getElementById('productGrid');
  const priceRange = document.getElementById('priceRange');
  const maxPrice = priceRange ? parseInt(priceRange.value) : 50000;

  if (productGrid) {
    const filtered = products.filter(p => p.active && p.price <= maxPrice);
    productGrid.innerHTML = filtered.map(product => createProductCard(product)).join('');
  }
}

function createProductCard(product) {
  return `
    <div class="product-card">
      <div class="product-image">${product.image}</div>
      <div class="product-content">
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price">PKR ${product.price.toLocaleString()}</div>
        <div class="product-seller">Seller: ${product.seller}</div>
        <div class="product-rating">
          <span class="stars">⭐ ${product.rating}</span>
        </div>
        <button class="btn btn-primary" style="width: 100%;" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>
  `;
}

function renderProfile() {
  if (!currentUser) {
    showToast('Please login to view profile', 'error');
    openModal('loginModal');
    navigateToPage('home');
    return;
  }

  document.getElementById('profilePhotoLarge').textContent = currentUser.picture;
  document.getElementById('profileFullName').textContent = currentUser.name;
  document.getElementById('profileLocation').textContent = currentUser.location;
  document.getElementById('profileBadge').textContent = currentUser.profession;
  document.getElementById('profileJoinDate').textContent = currentUser.joinDate;
  document.getElementById('profilePostCount').textContent = currentUser.posts;
  document.getElementById('profileLikes').textContent = currentUser.likes;

  // Render activity
  const activityList = document.getElementById('activityList');
  if (activityList) {
    activityList.innerHTML = `
      <div class="activity-item">
        <strong>Posted in Forum:</strong> Best wheat varieties for Sindh region<br>
        <small>2 hours ago</small>
      </div>
      <div class="activity-item">
        <strong>Commented on:</strong> Organic fertilizer recommendations<br>
        <small>1 day ago</small>
      </div>
      <div class="activity-item">
        <strong>Published Article:</strong> Success Story: Doubled My Yield<br>
        <small>4 days ago</small>
      </div>
    `;
  }
}

function renderAdmin() {
  renderAdminContent('users');
}

function renderAdminContent(tab) {
  const adminContent = document.getElementById('adminContent');
  if (!adminContent) return;

  switch(tab) {
    case 'users':
      adminContent.innerHTML = `
        <h2>User Management</h2>
        <table class="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Join Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${users.map(user => `
              <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td>${user.joinDate}</td>
                <td class="admin-actions">
                  <button class="btn btn-secondary btn-small">Edit</button>
                  <button class="btn btn-secondary btn-small">Deactivate</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
      break;
    case 'content':
      adminContent.innerHTML = `
        <h2>Content Moderation</h2>
        <h3>Pending Posts</h3>
        <table class="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>How to deal with locusts</td>
              <td>New User</td>
              <td>Pest Control</td>
              <td>2025-11-12</td>
              <td class="admin-actions">
                <button class="btn btn-primary btn-small">Approve</button>
                <button class="btn btn-secondary btn-small">Reject</button>
              </td>
            </tr>
          </tbody>
        </table>
      `;
      break;
    case 'products':
      adminContent.innerHTML = `
        <h2>Product Management</h2>
        <button class="btn btn-primary" style="margin-bottom: 1rem;">Add New Product</button>
        <table class="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${products.map(product => `
              <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>PKR ${product.price.toLocaleString()}</td>
                <td>${product.active ? 'Active' : 'Inactive'}</td>
                <td class="admin-actions">
                  <button class="btn btn-secondary btn-small">Edit</button>
                  <button class="btn btn-secondary btn-small">Delete</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
      break;
    case 'consultants':
      adminContent.innerHTML = `
        <h2>Consultant Approval</h2>
        <h3>Pending Applications</h3>
        <table class="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Expertise</th>
              <th>Experience</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ali Hassan</td>
              <td>Crop Disease Management</td>
              <td>7 years</td>
              <td class="admin-actions">
                <button class="btn btn-primary btn-small">Approve</button>
                <button class="btn btn-secondary btn-small">Reject</button>
              </td>
            </tr>
          </tbody>
        </table>
      `;
      break;
    case 'orders':
      adminContent.innerHTML = `
        <h2>Order Management</h2>
        <table class="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${orders.map(order => `
              <tr>
                <td>#${order.id}</td>
                <td>${order.user}</td>
                <td>${order.date}</td>
                <td>PKR ${order.total.toLocaleString()}</td>
                <td>${order.status}</td>
                <td class="admin-actions">
                  <button class="btn btn-secondary btn-small">View</button>
                  <button class="btn btn-secondary btn-small">Update</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
      break;
    case 'reports':
      adminContent.innerHTML = `
        <h2>Reports & Analytics</h2>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; margin-top: 2rem;">
          <div style="background: var(--color-background); padding: 2rem; border-radius: var(--radius);">
            <h3>Sales Overview</h3>
            <p style="font-size: 2rem; color: var(--color-primary); font-weight: bold;">PKR 2.5M</p>
            <p>Total Revenue This Month</p>
          </div>
          <div style="background: var(--color-background); padding: 2rem; border-radius: var(--radius);">
            <h3>User Growth</h3>
            <p style="font-size: 2rem; color: var(--color-secondary); font-weight: bold;">+15%</p>
            <p>New Registrations This Month</p>
          </div>
          <div style="background: var(--color-background); padding: 2rem; border-radius: var(--radius);">
            <h3>Top Product</h3>
            <p style="font-size: 1.5rem; color: var(--color-primary); font-weight: bold;">Drip Irrigation Kit</p>
            <p>45 Units Sold</p>
          </div>
          <div style="background: var(--color-background); padding: 2rem; border-radius: var(--radius);">
            <h3>Active Orders</h3>
            <p style="font-size: 2rem; color: var(--color-highlight); font-weight: bold;">23</p>
            <p>Orders Being Processed</p>
          </div>
        </div>
      `;
      break;
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    currentUser = user;
    updateUserUI();
    closeModal('loginModal');
    showToast(`Welcome back, ${user.name}!`, 'success');
  } else {
    showToast('Invalid email or password', 'error');
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const mobile = document.getElementById('regMobile').value;
  const city = document.getElementById('regCity').value;
  const state = document.getElementById('regState').value;
  const country = document.getElementById('regCountry').value;
  const profession = document.getElementById('regProfession').value;
  const expertise = document.getElementById('regExpertise').value;
  const password = document.getElementById('regPassword').value;

  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
    role: 'farmer',
    profession,
    expertise,
    location: `${city}, ${state}, ${country}`,
    mobile,
    joinDate: new Date().toISOString().split('T')[0],
    posts: 0,
    likes: 0,
    picture: '👤'
  };

  users.push(newUser);
  currentUser = newUser;
  updateUserUI();
  closeModal('registerModal');
  showToast(`Registration successful! Welcome, ${name}!`, 'success');
}

function handleLogout() {
  currentUser = null;
  document.getElementById('btnLogin').style.display = 'block';
  document.getElementById('userProfile').style.display = 'none';
  showToast('Logged out successfully', 'success');
  navigateToPage('home');
}

function updateUserUI() {
  document.getElementById('btnLogin').style.display = 'none';
  document.getElementById('userProfile').style.display = 'flex';
  document.getElementById('profilePic').textContent = currentUser.picture;
  document.getElementById('profileName').textContent = currentUser.name;

  // Show admin dashboard link if admin
  if (currentUser.role === 'admin') {
    document.getElementById('btnAdminDash').style.display = 'block';
  } else {
    document.getElementById('btnAdminDash').style.display = 'none';
  }
}

function addToCart(productId) {
  if (!currentUser) {
    showToast('Please login to add items to cart', 'error');
    openModal('loginModal');
    return;
  }

  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartBadge();
  showToast(`${product.name} added to cart`, 'success');
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalItems;
  if (totalItems > 0) {
    badge.classList.add('bounce');
    setTimeout(() => badge.classList.remove('bounce'), 500);
  }
}

function renderCart() {
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');

  if (cart.length === 0) {
    cartItems.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--color-text-light);">Your cart is empty</p>';
    cartTotal.textContent = '0';
    return;
  }

  cartItems.innerHTML = `
    <div class="cart-items">
      ${cart.map(item => `
        <div class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">PKR ${item.price.toLocaleString()}</div>
          </div>
          <div class="cart-item-controls">
            <div class="quantity-control">
              <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
              <span>${item.quantity}</span>
              <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="btn btn-secondary btn-small" onclick="removeFromCart(${item.id})">Remove</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotal.textContent = total.toLocaleString();
}

function updateQuantity(productId, change) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      renderCart();
      updateCartBadge();
    }
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  renderCart();
  updateCartBadge();
  showToast('Item removed from cart', 'success');
}

function handleCheckout() {
  if (cart.length === 0) {
    showToast('Your cart is empty', 'error');
    return;
  }

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  showToast(`Order placed successfully! Total: PKR ${total.toLocaleString()}`, 'success');
  cart = [];
  updateCartBadge();
  closeModal('cartModal');
}

function contactConsultant(id) {
  if (!currentUser) {
    showToast('Please login to contact consultants', 'error');
    openModal('loginModal');
    return;
  }
  const consultant = consultants.find(c => c.id === id);
  showToast(`Contact form for ${consultant.name} would open here`, 'success');
}

function filterProducts(category) {
  const productGrid = document.getElementById('productGrid');
  const filtered = category === 'All Products' 
    ? products.filter(p => p.active)
    : products.filter(p => p.active && p.category === category);
  
  productGrid.innerHTML = filtered.map(product => createProductCard(product)).join('');
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    if (modalId === 'cartModal') {
      renderCart();
    }
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
  }
}

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}