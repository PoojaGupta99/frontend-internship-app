import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Frontend Assignment</h1>
      <button onClick={() => navigate("/todo")}>Go to Todo App</button>
      <button onClick={() => navigate("/github")}>Go to GitHub Search</button>
    </div>
  );
}

export default Home;
