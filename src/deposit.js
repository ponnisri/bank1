import { useState } from "react";

export default function Deposit() {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");

  const handleDeposit = () => {
    if (!email || !amount || Number(amount) <= 0) {
      alert("Enter valid email and amount");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // 🔑 email compare safe-aa
    const user = users.find(
      u => u.email?.trim().toLowerCase() === email.trim().toLowerCase()
    );

    if (!user) {
      alert("User not found");
      return;
    }

    // ✅ balance update
    user.balance = Number(user.balance || 0) + Number(amount);

    // 🔍 DEBUG PROOF (IMPORTANT)
    console.log("AFTER DEPOSIT 👉", users);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Deposit success");
    setEmail("");
    setAmount("");
  };

  return (
    <div className="center-page">
      <div className="card">
        <h2>Deposit</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />

        <button onClick={handleDeposit}>Deposit</button>
      </div>
    </div>
  );
}
