import { useState } from "react";
import axios from "axios";

function App() {
  const [token, setToken] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const [transactions, setTransactions] = useState([]);

  // 🔐 LOGIN
  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password
      });

      setToken(res.data.token);
      alert("Login successful!");
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  // 💰 ADD TRANSACTION
  const addTransaction = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/transactions/add",
        { text, amount },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Transaction added!");
    } catch (err) {
      console.error(err);
      alert("Error adding transaction");
    }
  };

  // 📊 GET TRANSACTIONS
  const getTransactions = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/transactions",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTransactions(res.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching transactions");
    }
  };

  return (
    <div>
      <h1>Expense Tracker</h1>

      {/* 🔐 LOGIN */}
      <h2>Login</h2>
      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={login}>Login</button>

      <p>Token: {token}</p>

      {/* 💰 ADD EXPENSE */}
      <h2>Add Expense</h2>
      <input
        placeholder="Text"
        onChange={(e) => setText(e.target.value)}
      />
      <input
        placeholder="Amount"
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={addTransaction}>Add</button>

      {/* 📊 LOAD + DISPLAY */}
      <h2>Transactions</h2>
      <button onClick={getTransactions}>Load Transactions</button>

      <ul>
        {transactions.map((t) => (
          <li key={t._id}>
            {t.text} : {t.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;