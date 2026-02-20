import { useState } from "react";

export default function CreateUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleCreate = () => {
    if (!name || !email || !phone || !password) {
      alert("Fill all fields");
      return;
    }

    const newUser = {
      name,
      email: email.trim(),
      phone,
      password,
      balance: 0
    };

    // 🔥 OLD DATA CLEAR → ONLY CURRENT USER SAVE
    localStorage.setItem("users", JSON.stringify([newUser]));

    alert("User created (old data cleared)");

    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
  };

  return (
    <div className="center-page">
      <div className="card">
        <h2>Create User</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="tel"
          placeholder="Phone"
          value={phone}
          onChange={e => setPhone(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={handleCreate}>Create</button>
      </div>
    </div>
  );
}
