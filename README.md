# GitHub User Explorer

## 📌 Description
This is a React application that allows users to search for GitHub profiles and view their information and repositories.

Users can:
- Search for a GitHub username
- View profile details (avatar, name, bio)
- View a list of repositories

---

## ⚙️ Setup Instructions

1. Clone the repository:
   git clone https://github.com/your-username/github-explorer.git

2. Navigate into the project:
   cd github-explorer

3. Install dependencies:
   npm install

4. Run the app:
   npm run dev

---

## 🔌 API Used

GitHub REST API

Endpoints:
- https://api.github.com/users/{username}
- https://api.github.com/users/{username}/repos

---

## ⚠️ Challenges

- Handling API errors when user is not found
- Managing asynchronous data fetching
- Rendering dynamic lists from API

---

## 🐞 Known Bugs

- No pagination for repositories
- API rate limit may block requests after multiple tries

---

## 🌐 Deployment

(Optional: Add Netlify or Vercel link here)

---

## 🧠 Technologies Used

- React
- React Router
- JavaScript (ES6)
- Fetch API