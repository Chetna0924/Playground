import { useEffect, useState } from "react";
import { getProfile, searchBySkill } from "./services/api";
import "./App.css";

function App() {
  const [profile, setProfile] = useState(null);
  const [skill, setSkill] = useState("");
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    getProfile().then(res => setProfile(res.data));
  }, []);

  const handleSearch = async () => {
    const res = await searchBySkill(skill);
    setProjects(res.data);
  };

  return (
    <div className="container">
      <h1>My Profile</h1>

      {profile && (
        <div className="card">
          <h2>{profile.name}</h2>
          <p><b>Email:</b> {profile.email}</p>
          <p><b>Education:</b> {profile.education}</p>

          <h3>Skills</h3>
          <ul>
            {profile.skills.map((s, i) => <li key={i}>{s}</li>)}
          </ul>

          <h3>Projects</h3>
          {profile.projects.map((p, i) => (
            <div key={i} className="project">
              <h4>{p.title}</h4>
              <p>{p.description}</p>
              <a href={p.links} target="_blank" rel="noreferrer">View</a>
            </div>
          ))}
        </div>
      )}

      <div className="search-box">
        <input
          placeholder="Search by skill..."
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div>
        <h3>Search Results</h3>
        {projects.map((p, i) => (
          <div key={i}>
            <h4>{p.title}</h4>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
