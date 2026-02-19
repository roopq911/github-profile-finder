# 🔍 GitHub Profile Finder

A modern web application that allows users to search for any GitHub username and view their complete profile details, statistics, and repositories using the GitHub REST API.

## 📋 Project Description

The GitHub Profile Finder is a web application that allows users to search for any GitHub username and view their profile details such as avatar, bio, repositories, followers, and more. This project demonstrates working with REST APIs, handling asynchronous JavaScript, dynamic DOM manipulation, and creating responsive user interfaces.

## ✨ Features

### Core Features

#### 🔍 GitHub User Search
- ✅ Search by GitHub username
- ✅ Real-time data fetching
- ✅ Enter key support for quick search
- ✅ Quick access to popular developers

#### 👤 Complete Profile Display
- ✅ **Profile Avatar** with border styling
- ✅ **Name** and username
- ✅ **Bio** description
- ✅ **Location** information
- ✅ **Statistics**:
  - Public repositories count
  - Followers count
  - Following count
  - Public gists count
- ✅ **Additional Details**:
  - Company/Organization
  - Website/Blog link
  - Twitter handle
  - Account creation date
- ✅ **Direct link** to GitHub profile

#### 📂 Repository Display
- ✅ Shows latest 10 repositories
- ✅ **Repository Information**:
  - Repository name (clickable)
  - Description
  - Star count ⭐
  - Fork count 🔱
  - Programming language
- ✅ **Sorting Options**:
  - Recently Created
  - Recently Updated
  - Recently Pushed
- ✅ Click to open repository

#### ❌ Error Handling
- ✅ User not found messages
- ✅ Empty input validation
- ✅ Loading spinner animation
- ✅ Network error handling

#### 📱 Responsive Design
- ✅ Mobile-optimized layout
- ✅ Tablet-friendly interface
- ✅ Desktop full experience
- ✅ Card-based design

### Bonus Features

- 🌓 **Dark/Light Theme Toggle**
- 🎯 **Popular Users Quick Access**
- 📊 **Repository Sorting**
- 🎨 **Modern GitHub-inspired UI**
- 💾 **Theme Persistence** (localStorage)
- ⚡ **Fast API Integration**
- 🔢 **Number Formatting** (K, M notation)

## 🛠️ Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Modern styling, Grid, Flexbox, Animations
- **JavaScript (ES6)** - Async/Await, Fetch API, DOM manipulation
- **GitHub REST API** - Real-time user data
- **LocalStorage** - Theme persistence
- **Google Fonts** - Poppins font family

## 📁 Project Structure

```
github-profile-finder/
│
├── index.html      # Main HTML structure
├── style.css       # Styling and responsive design
├── script.js       # API integration and functionality
└── README.md       # Project documentation
```

## 🚀 How to Use

### Getting Started

1. Open `index.html` in your web browser
2. No API key required! GitHub API allows public access
3. Start searching for GitHub users!

### Searching for Users

1. **Enter Username**: Type a GitHub username in the search box
2. **Search**: Click "Search" button or press Enter
3. **View Profile**: Complete profile information displays
4. **Explore Repos**: Scroll down to see repositories

### Quick Access

Click on popular developer usernames:
- **torvalds** - Linus Torvalds (Linux creator)
- **gaearon** - Dan Abramov (React core team)
- **tj** - TJ Holowaychuk (Express.js creator)
- **sindresorhus** - Sindre Sorhus (Open source developer)

### Viewing Repositories

1. **Repository Cards**: Shows top 10 repositories
2. **Sort Options**: Change sorting (Created/Updated/Pushed)
3. **Click Card**: Opens repository on GitHub
4. **View Details**: See stars, forks, and language

### Theme Toggle

- Click 🌙 icon to switch to dark theme
- Click ☀️ icon to switch back to light theme
- Theme preference is saved automatically

## 🎯 GitHub API Integration

### API Endpoints Used

#### Get User Profile
```
GET https://api.github.com/users/{username}
```

#### Get User Repositories
```
GET https://api.github.com/users/{username}/repos?per_page=100
```

### No API Key Required!

GitHub's public API allows:
- ✅ 60 requests per hour (unauthenticated)
- ✅ Access to public user data
- ✅ Access to public repositories
- ✅ No registration needed

### Response Data Used

**User Profile:**
- avatar_url
- name, login
- bio
- location
- public_repos, followers, following
- public_gists
- company, blog, twitter_username
- created_at
- html_url

**Repositories:**
- name, description
- html_url
- stargazers_count, forks_count
- language
- created_at, updated_at, pushed_at

## 💡 Key Features Explained

### Asynchronous API Calls

Uses async/await for clean code:
```javascript
async function searchUser(username) {
    const response = await fetch(`${API_URL}${username}`);
    const data = await response.json();
    displayProfile(data);
}
```

### Error Handling

Comprehensive error handling:
- 404 errors (user not found)
- Network errors
- Empty input validation
- User-friendly error messages

### Dynamic UI Updates

Real-time DOM manipulation:
- Profile information updates
- Repository cards generation
- Conditional rendering (hide/show elements)
- Number formatting (1.5K, 2.3M)

### Responsive Design

Mobile-first approach:
- Flexbox and Grid layouts
- Media queries for breakpoints
- Touch-friendly buttons
- Adaptive card layouts

## 📱 Supported Browsers

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 🎓 Learning Outcomes

This project teaches:

### API Integration
- Making HTTP requests with Fetch API
- Handling JSON responses
- Working with REST APIs
- Multiple endpoint fetching

### Asynchronous JavaScript
- Promises and async/await
- Error handling in async code
- Loading states management
- Sequential API calls

### DOM Manipulation
- Dynamic content rendering
- Conditional element display
- Event handling
- Template literals for HTML

### Data Handling
- JSON parsing
- Data transformation
- Number formatting
- Date formatting

### UI/UX Design
- Card-based layouts
- Loading indicators
- Error messages
- Responsive design

## 🚀 Future Enhancements

- [ ] Search history with localStorage
- [ ] Pinned repositories section
- [ ] Contribution graph visualization
- [ ] Repository pagination
- [ ] Advanced filtering options
- [ ] Compare multiple users
- [ ] Export profile data
- [ ] Organization search
- [ ] Trending repositories
- [ ] User activity timeline

## 🐛 Troubleshooting

### "User not found" Error
- Check username spelling
- Ensure user exists on GitHub
- Try popular usernames first

### No Data Showing
- Check internet connection
- Verify GitHub API is accessible
- Check browser console for errors

### API Rate Limit
- GitHub allows 60 requests/hour
- Wait an hour or authenticate for more
- Use different network if needed

## 📊 Popular GitHub Users to Try

### Tech Leaders
- **torvalds** - Linus Torvalds
- **gvanrossum** - Guido van Rossum (Python)
- **BrendanEich** - Brendan Eich (JavaScript)

### Framework Creators
- **gaearon** - Dan Abramov (React)
- **tj** - TJ Holowaychuk (Express)
- **yyx990803** - Evan You (Vue.js)

### Open Source Stars
- **sindresorhus** - Prolific OSS developer
- **addyosmani** - Google Chrome team
- **paulirish** - Google Chrome DevTools

## 🎨 Design Features

- **Color Scheme**: GitHub-inspired green (#2da44e)
- **Typography**: Poppins font family
- **Layout**: Card-based design with shadows
- **Animations**: Smooth transitions and hover effects
- **Icons**: Emoji-based for universal compatibility

## 📝 Code Structure

### HTML
- Semantic markup
- Accessible elements
- Clean structure
- SEO-friendly

### CSS
- CSS Variables for theming
- Flexbox and Grid layouts
- Responsive breakpoints
- Smooth animations

### JavaScript
- Modular functions
- Async/await patterns
- Error handling
- Clean code practices

## 📄 License

Free to use for educational purposes

## 👨💻 Author

Created as part of 25 Mini Projects series

---

**Start exploring GitHub profiles today! 🔍✨**

## 📞 Support

If you encounter issues:
1. Check Troubleshooting section
2. Verify internet connection
3. Check browser console
4. Try popular usernames first

**Happy Exploring! 🚀**
