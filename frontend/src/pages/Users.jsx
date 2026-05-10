import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Users() {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate              = useNavigate();

  const token = localStorage.getItem("token");
  const user  = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const res = await fetch("http://localhost:3000/users", {
        headers: {
          Authorization: `Bearer ${token}` // ← send token with request
        }
      });

      if (res.status === 401) {
        navigate("/login"); // token expired → back to login
        return;
      }

      const data = await res.json();
      setUsers(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>

      {/* Header with logout */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Welcome, {user?.name}!</h1>
        <button onClick={handleLogout} style={{ padding: "8px 16px", backgroundColor: "red", color: "white" }}>
          Logout
        </button>
      </div>

      <h2>All Users ({users.length})</h2>

      {users.map(u => (
        <div key={u._id} style={{ border: "1px solid gray", padding: "10px", margin: "10px 0" }}>
          <h3>{u.name}</h3>
          <p>Email: {u.email}</p>
          <p>Age: {u.age}</p>
        </div>
      ))}
    </div>
  );
}

export default Users;