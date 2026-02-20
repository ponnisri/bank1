import { useEffect, useState } from "react";

export default function AllUsers() {
  const [users, setUsers] = useState([]);

  const loadUsers = () => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  };

  useEffect(() => {
    // initial load
    loadUsers();

    // 🔄 reload when tab regains focus
    window.addEventListener("focus", loadUsers);

    // 🔄 reload every 1 second (to catch deposit/withdraw)
    const interval = setInterval(loadUsers, 1000);

    return () => {
      window.removeEventListener("focus", loadUsers);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="table-page">
      <h2>All Users</h2>

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Password</th>
              <th>Balance (₹)</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.password}</td>
                <td>
                  {(Number(user.balance) || 0).toLocaleString("en-IN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
