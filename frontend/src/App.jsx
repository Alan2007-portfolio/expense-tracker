import { useState } from "react";
import axios from "axios";
import "./index.css";

function App() {
  const [token, setToken] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const [transactions, setTransactions] = useState([]);

  // LOGIN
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

  // ADD TRANSACTION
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

  // GET TRANSACTIONS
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
    <div className="container">
      <h1>💰 Expense Tracker</h1>

      {/* LOGIN */}
      <div className="card">
        <h2>Login</h2>
        <input
          className="input"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="input"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="btn" onClick={login}>Login</button>
      </div>

      {/* ADD EXPENSE */}
      <div className="card">
        <h2>Add Expense</h2>
        <input
          className="input"
          placeholder="Description"
          onChange={(e) => setText(e.target.value)}
        />
        <input
          className="input"
          placeholder="Amount"
          onChange={(e) => setAmount(e.target.value)}
        />
        <button className="btn add" onClick={addTransaction}>Add</button>
      </div>

      {/* TRANSACTIONS */}
      <div className="card">
        <h2>Transactions</h2>
        <button className="btn load" onClick={getTransactions}>
          Load Transactions
        </button>

        <ul className="list">
          {transactions.map((t) => (
            <li
              key={t._id}
              className={t.amount < 0 ? "expense" : "income"}
            >
              <span>{t.text}</span>
              <span>${t.amount}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;