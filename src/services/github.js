// Get user info
export async function getUser(username) {
  const res = await fetch(`https://api.github.com/users/${username}`);

  if (!res.ok) {
    throw new Error("User not found");
  }

  return res.json();
}

// Get user repositories
export async function getRepos(username) {
  const res = await fetch(
    `https://api.github.com/users/${username}/repos`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch repos");
  }

  return res.json();
}