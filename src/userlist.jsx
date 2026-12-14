import { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [listOfUsers, setListOfUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setListOfUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Something went wrong");
        setLoading(false);
      });
  }, []);

  const filteredUsers = listOfUsers.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );

  const toggleUser = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  if (loading) return <p className="status">Loading users...</p>;
  if (error) return <p className="status error">Error: {error}</p>;

  return (
    <div className="container">
      <h1 className="title">Team Directory</h1>

      <input
        type="text"
        className="search"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid">
        {filteredUsers.map((user) => {
          const isOpen = selectedId === user.id;
          return (
            <div
              key={user.id}
              className={`card ${isOpen ? "open" : ""}`}
              onClick={() => toggleUser(user.id)}
            >
              <div className="avatar">{user.name.charAt(0)}</div>
              <h3>{user.name}</h3>
              <p className="email">{user.email}</p>
              <p className="company">🏢 {user.company.name}</p>

              {isOpen && (
                <div className="details">
                  <p>
                    <strong>📍 Address:</strong> {user.address.street},{" "}
                    {user.address.suite}, {user.address.city}
                  </p>
                  <p>
                    <strong>📞 Phone:</strong> {user.phone}
                  </p>
                  <p>
                    <strong>🌐 Website:</strong> {user.website}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredUsers.length === 0 && <p className="status">No users found.</p>}
    </div>
  );
}

export default UserList;
