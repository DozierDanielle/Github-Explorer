import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getUser, getRepos } from "../services/github";

function User() {
  const { username } = useParams();

  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {

        const userData = await getUser(username);
        setUser(userData);


        const repoData = await getRepos(username);
        setRepos(repoData);

      } catch (err) {
        setError("User not found");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [username]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>{user.name}</h1>
      <img src={user.avatar_url} width="150" />
      <p>{user.bio}</p>

      <h2>Repositories</h2>

      <ul>
        {repos.map((repo) => (
          <li key={repo.id}>
            <a href={repo.html_url} target="_blank" rel="noreferrer">
              {repo.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default User;