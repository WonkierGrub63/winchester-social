// Winchester Community Centre - Community Forum & Noticeboard
import { communityPostsData } from './data.js';
import { getIcon } from './icons.js';

let postsList = [...communityPostsData];
let selectedCategory = 'All';
let searchQuery = '';

export function initCommunityPage() {
  renderCategoryTabs();
  renderCommunityPosts();
  setupCommunityEvents();
}

const CATEGORIES = [
  "All",
  "Local Events",
  "Community Groups",
  "Volunteering",
  "Family Activities",
  "Local Recommendations",
  "Sustainability",
  "Education",
  "General Discussion"
];

export function renderCategoryTabs() {
  const container = document.getElementById('communityCategoryPills');
  if (!container) return;

  container.innerHTML = CATEGORIES.map(cat => {
    const count = cat === 'All' 
      ? postsList.length 
      : postsList.filter(p => p.category === cat).length;
    
    const isActive = selectedCategory === cat;
    return `
      <button 
        type="button" 
        class="badge ${isActive ? 'badge-forest' : 'badge-cream'} community-cat-pill" 
        data-cat="${cat}"
        style="padding: 0.5rem 1rem; cursor: pointer; border: 1.5px solid ${isActive ? 'var(--color-forest)' : 'var(--color-border)'}; font-size: 0.88rem; transition: var(--transition-smooth);"
      >
        ${cat} (${count})
      </button>
    `;
  }).join('');

  container.querySelectorAll('.community-cat-pill').forEach(btn => {
    btn.addEventListener('click', (e) => {
      selectedCategory = e.currentTarget.getAttribute('data-cat');
      renderCategoryTabs();
      renderCommunityPosts();
    });
  });
}

export function renderCommunityPosts() {
  const listEl = document.getElementById('communityPostsList');
  const countEl = document.getElementById('communityPostsCount');
  if (!listEl) return;

  const filtered = postsList.filter(post => {
    if (selectedCategory !== 'All' && post.category !== selectedCategory) {
      return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = post.title.toLowerCase().includes(q);
      const matchDesc = post.description.toLowerCase().includes(q);
      const matchAuthor = post.author.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchAuthor) return false;
    }
    return true;
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} discussion${filtered.length === 1 ? '' : 's'}`;
  }

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div style="text-align: center; padding: 4rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1px dashed var(--color-border);">
        <div style="width: 50px; height: 50px; border-radius: 9999px; background-color: var(--color-cream); display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; color: var(--color-charcoal-muted);">
          ${getIcon('messageSquare', 'w-6 h-6', 24)}
        </div>
        <h4 style="font-family: var(--font-heading); font-size: 1.3rem; margin-bottom: 0.5rem;">No posts found</h4>
        <p style="color: var(--color-charcoal-muted); font-size: 0.95rem; margin-bottom: 1.5rem;">Be the first to start a conversation in this topic or clear your search terms.</p>
        <button type="button" class="btn btn-forest" onclick="window.WCC.openCreatePostModal()">
          ${getIcon('plus', 'w-4 h-4', 16)} Create First Post
        </button>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered.map(post => {
    return `
      <article class="card" style="padding: 1.25rem; margin-bottom: 1.25rem;" data-post-id="${post.id}">
        <!-- Post Header -->
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 0.75rem; margin-bottom: 0.9rem;">
          <div style="display: flex; gap: 0.75rem; align-items: center; min-width: 0;">
            <div style="width: 42px; height: 42px; flex-shrink: 0; border-radius: 9999px; background-color: var(--color-sage-light); color: var(--color-forest-dark); font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 0.92rem;">
              ${post.authorAvatar || post.author.substring(0, 2).toUpperCase()}
            </div>
            <div style="min-width: 0;">
              <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-charcoal);">${post.author}</div>
              <div style="font-size: 0.78rem; color: var(--color-charcoal-muted);">${post.authorRole ? post.authorRole + ' • ' : ''}${post.date}</div>
            </div>
          </div>
          <span class="badge badge-cream">${post.category}</span>
        </div>

        <!-- Post Title & Content -->
        <h3 style="font-family: var(--font-heading); font-size: 1.35rem; color: var(--color-forest-dark); margin-bottom: 0.65rem; line-height: 1.25;">
          ${post.title}
        </h3>
        <p style="font-size: 0.95rem; line-height: 1.6; color: var(--color-charcoal); margin-bottom: 1.15rem;">
          ${post.description}
        </p>

        <!-- Post Actions Bar -->
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.65rem; padding-top: 0.9rem; border-top: 1px solid var(--color-border); font-size: 0.88rem;">
          <div style="display: flex; flex-wrap: wrap; gap: 0.55rem; align-items: center;">
            <button type="button" class="btn btn-cream btn-sm btn-like-post" data-id="${post.id}" style="display: inline-flex; align-items: center; gap: 0.35rem;">
              ${getIcon('heart', 'w-4 h-4', 16)} <span>${post.likes || 0}</span> Applaud
            </button>
            <button type="button" class="btn btn-cream btn-sm btn-toggle-comments" data-id="${post.id}" style="display: inline-flex; align-items: center; gap: 0.35rem;">
              ${getIcon('messageSquare', 'w-4 h-4', 16)} <span>${post.comments.length}</span> Comments
            </button>
          </div>
          <button type="button" class="btn-report-post" data-id="${post.id}" style="background: none; border: none; cursor: pointer; font-size: 0.8rem; color: var(--color-charcoal-muted); display: flex; align-items: center; gap: 0.3rem; min-height: 36px; padding: 0 0.25rem;" title="Report inappropriate content">
            ${getIcon('flag', 'w-3.5 h-3.5', 14)} Report
          </button>
        </div>

        <!-- Comments Section -->
        <div class="comments-section" id="comments-section-${post.id}" style="margin-top: 1.25rem; padding-top: 1.25rem; border-top: 1px dashed var(--color-border); display: none;">
          <div class="comments-list" style="display: flex; flex-direction: column; gap: 0.85rem; margin-bottom: 1.25rem;">
            ${post.comments.length > 0 ? post.comments.map(c => `
              <div style="background-color: var(--color-offwhite); border-radius: var(--radius-sm); padding: 0.85rem 1rem; font-size: 0.9rem; border: 1px solid var(--color-border);">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
                  <strong style="color: var(--color-forest-dark);">${c.author}</strong>
                  <span style="font-size: 0.78rem; color: var(--color-charcoal-muted);">${c.time}</span>
                </div>
                <div style="color: var(--color-charcoal);">${c.text}</div>
              </div>
            `).join('') : '<div style="font-size: 0.88rem; color: var(--color-charcoal-muted); font-style: italic;">No comments yet. Start the conversation!</div>'}
          </div>

          <!-- Add Comment Form -->
          <form class="add-comment-form" data-post-id="${post.id}" style="display: flex; gap: 0.5rem;">
            <input type="text" class="form-input comment-input" placeholder="Write a supportive reply..." required style="font-size: 0.9rem; padding: 0.55rem 0.85rem;" />
            <button type="submit" class="btn btn-forest btn-sm" style="flex-shrink: 0;">Reply</button>
          </form>
        </div>
      </article>
    `;
  }).join('');

  // Attach Post Listeners
  listEl.querySelectorAll('.btn-like-post').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      const post = postsList.find(p => p.id === id);
      if (post) {
        post.likes = (post.likes || 0) + 1;
        renderCommunityPosts();
        window.WCC.showToast('Applauded community post!', 'success');
      }
    });
  });

  listEl.querySelectorAll('.btn-toggle-comments').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      const commentsSec = document.getElementById(`comments-section-${id}`);
      if (commentsSec) {
        const isHidden = commentsSec.style.display === 'none';
        commentsSec.style.display = isHidden ? 'block' : 'none';
      }
    });
  });

  listEl.querySelectorAll('.add-comment-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = e.currentTarget.getAttribute('data-post-id');
      const input = e.currentTarget.querySelector('.comment-input');
      const text = input.value.trim();
      if (!text) return;

      const post = postsList.find(p => p.id === id);
      if (post) {
        post.comments.push({
          id: 'c-' + Date.now(),
          author: 'Winchester Neighbour',
          time: 'Just now',
          text: text
        });
        input.value = '';
        renderCommunityPosts();
        // Keep comments section open
        const sec = document.getElementById(`comments-section-${id}`);
        if (sec) sec.style.display = 'block';
        window.WCC.showToast('Reply added to discussion', 'success');
      }
    });
  });

  listEl.querySelectorAll('.btn-report-post').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      openReportPostModal(id);
    });
  });
}

export function setupCommunityEvents() {
  const searchInput = document.getElementById('communitySearchInput');
  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderCommunityPosts();
  });

  const btnOpenModal = document.getElementById('btnOpenCreatePostModal');
  btnOpenModal?.addEventListener('click', () => {
    openCreatePostModal();
  });
}

export function openCreatePostModal() {
  const modal = document.getElementById('createPostModal');
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

export function closeCreatePostModal() {
  const modal = document.getElementById('createPostModal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

export function handleCreatePostSubmit(e) {
  e.preventDefault();
  const title = document.getElementById('postTitleInput').value.trim();
  const author = document.getElementById('postAuthorInput').value.trim();
  const category = document.getElementById('postCategorySelect').value;
  const description = document.getElementById('postContentInput').value.trim();

  if (!title || !author || !description) return;

  const newPost = {
    id: 'post-' + Date.now(),
    title,
    author,
    authorRole: 'Winchester Resident',
    authorAvatar: author.substring(0, 2).toUpperCase(),
    category,
    date: 'Just now',
    description,
    likes: 1,
    comments: []
  };

  postsList.unshift(newPost);
  closeCreatePostModal();
  e.target.reset();
  renderCategoryTabs();
  renderCommunityPosts();
  window.WCC.showToast('Your announcement has been posted to the noticeboard!', 'success');
}

export function openReportPostModal(postId) {
  const reason = prompt('Please let the community moderators know why this post should be reviewed (e.g., spam, commercial advertising, offensive content):');
  if (reason && reason.trim()) {
    window.WCC.showToast('Thank you. Post flagged for moderation review.', 'success');
  }
}
