import { useState } from "react";

export default function Withdraw() {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");

  const handleWithdraw = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.email === email);
    if (!user) {
      alert("User not found");
      return;
    }

    if (Number(amount) > Number(user.balance)) {
      alert("Insufficient balance");
      return;
    }

    user.balance = Number(user.balance) - Number(amount);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Withdraw successful");
    setEmail("");
    setAmount("");
  };

  return (
    <div className="center-page">
      <div className="card">
        <h2>Withdraw</h2>

        <input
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

        <button onClick={handleWithdraw}>Withdraw</button>
      </div>
    </div>
  );
}
