// GitHub API
const API_URL = 'https://api.github.com/users/';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const profileCard = document.getElementById('profileCard');
const reposSection = document.getElementById('reposSection');
const themeToggle = document.getElementById('themeToggle');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});
themeToggle.addEventListener('click', toggleTheme);

// Search Handler
async function handleSearch() {
    const username = searchInput.value.trim();
    
    if (!username) {
        alert('Please enter a username');
        return;
    }
    
    searchUser(username);
}

// Search User Function
async function searchUser(username) {
    // Hide everything
    profileCard.style.opacity = '0';
    profileCard.style.visibility = 'hidden';
    reposSection.style.opacity = '0';
    reposSection.style.visibility = 'hidden';
    errorMessage.style.opacity = '0';
    errorMessage.style.visibility = 'hidden';
    
    // Show loading
    loading.style.opacity = '1';
    loading.style.visibility = 'visible';
    
    try {
        // Fetch user data
        const response = await fetch(`${API_URL}${username}`);
        
        if (!response.ok) {
            throw new Error('User not found');
        }
        
        const user = await response.json();
        
        // Fetch repos
        const reposResponse = await fetch(`${API_URL}${username}/repos?sort=created&per_page=10`);
        const repos = await reposResponse.json();
        
        // Hide loading
        loading.style.opacity = '0';
        loading.style.visibility = 'hidden';
        
        // Display profile
        displayProfile(user);
        displayRepos(repos);
        
    } catch (error) {
        loading.style.opacity = '0';
        loading.style.visibility = 'hidden';
        errorText.textContent = error.message;
        errorMessage.style.opacity = '1';
        errorMessage.style.visibility = 'visible';
    }
}

// Display Profile
function displayProfile(user) {
    document.getElementById('avatar').src = user.avatar_url;
    document.getElementById('name').textContent = user.name || user.login;
    document.getElementById('username').textContent = '@' + user.login;
    document.getElementById('username').href = user.html_url;
    document.getElementById('bio').textContent = user.bio || 'No bio available';
    document.getElementById('repos').textContent = user.public_repos;
    document.getElementById('followers').textContent = user.followers;
    document.getElementById('following').textContent = user.following;
    document.getElementById('gists').textContent = user.public_gists;
    document.getElementById('created').textContent = 'Joined ' + new Date(user.created_at).toLocaleDateString();
    document.getElementById('profileLink').href = user.html_url;
    
    // Optional fields
    if (user.location) {
        document.getElementById('location').textContent = user.location;
        document.getElementById('locationDiv').style.display = 'flex';
    } else {
        document.getElementById('locationDiv').style.display = 'none';
    }
    
    if (user.company) {
        document.getElementById('company').textContent = user.company;
        document.getElementById('companyDiv').style.display = 'flex';
    } else {
        document.getElementById('companyDiv').style.display = 'none';
    }
    
    if (user.blog) {
        document.getElementById('blog').textContent = user.blog;
        document.getElementById('blog').href = user.blog.startsWith('http') ? user.blog : 'https://' + user.blog;
        document.getElementById('blogDiv').style.display = 'flex';
    } else {
        document.getElementById('blogDiv').style.display = 'none';
    }
    
    if (user.twitter_username) {
        document.getElementById('twitter').textContent = '@' + user.twitter_username;
        document.getElementById('twitter').href = 'https://twitter.com/' + user.twitter_username;
        document.getElementById('twitterDiv').style.display = 'flex';
    } else {
        document.getElementById('twitterDiv').style.display = 'none';
    }
    
    // Show profile
    profileCard.style.opacity = '1';
    profileCard.style.visibility = 'visible';
}

// Display Repos
function displayRepos(repos) {
    const reposGrid = document.getElementById('reposGrid');
    
    if (repos.length === 0) {
        reposGrid.innerHTML = '<p style="text-align:center;padding:40px;">No repositories</p>';
    } else {
        reposGrid.innerHTML = repos.map(repo => `
            <div class="repo-card" onclick="window.open('${repo.html_url}', '_blank')">
                <a href="${repo.html_url}" target="_blank" class="repo-name">${repo.name}</a>
                <p class="repo-description">${repo.description || 'No description'}</p>
                <div class="repo-stats">
                    <span class="repo-stat">⭐ ${repo.stargazers_count}</span>
                    <span class="repo-stat">🔱 ${repo.forks_count}</span>
                    ${repo.language ? `<span class="language-badge">${repo.language}</span>` : ''}
                </div>
            </div>
        `).join('');
    }
    
    reposSection.style.opacity = '1';
    reposSection.style.visibility = 'visible';
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    themeToggle.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
}

// Auto-load example user
setTimeout(() => {
    searchUser('torvalds');
}, 1000);