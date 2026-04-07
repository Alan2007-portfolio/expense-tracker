import { useState, useEffect } from "react";
import axios from "axios";
import "./index.css";

function App() {
  const [token, setToken] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  // AUTO LOGIN
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
      getTransactions(savedToken);
    }
  }, []);

  // LOGIN
  const login = async () => {
    try {
      const res = await axios.post("https://expense-tracker-backend-fguq.onrender.com", {
        email,
        password
      });

      setToken(res.data.token);
      localStorage.setItem("token", res.data.token);

      // FORCE LOAD DATA
      getTransactions(res.data.token);
    } catch (err) {
      alert("Login failed");
    }
  };

  // REGISTER
  const register = async () => {
    await axios.post("http://localhost:5000/api/auth/register", {
      email,
      password
    });
    alert("Account created!");
  };

  // LOGOUT
  const logout = () => {
    setToken("");
    localStorage.removeItem("token");
    setTransactions([]);
  };

  // ADD
  const addTransaction = async () => {
    await axios.post(
      "http://localhost:5000/api/transactions/add",
      { text, amount },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    getTransactions(token);
  };

  // GET
  const getTransactions = async (customToken) => {
    setLoading(true);

    const res = await axios.get(
      "http://localhost:5000/api/transactions",
      {
        headers: {
          Authorization: `Bearer ${customToken || token}`
        }
      }
    );

    setTransactions(res.data);
    setLoading(false);
  };

  // DELETE
  const deleteTransaction = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/transactions/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      // instant UI update
      setTransactions(transactions.filter(t => t._id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  // CALCULATIONS
  const balance = transactions.reduce((acc, t) => acc + Number(t.amount), 0);

  const income = transactions
    .filter(t => t.amount > 0)
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const expense = transactions
    .filter(t => t.amount < 0)
    .reduce((acc, t) => acc + Number(t.amount), 0);

  return (
    <div className="container">
      <h1>💰 Expense Tracker</h1>

      {!token ? (
        <div className="card">
          <h2>Account</h2>

          <input className="input" placeholder="Email" onChange={e => setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

          <button className="btn" onClick={login}>Login</button>
          <button className="btn secondary" onClick={register}>Sign Up</button>
        </div>
      ) : (
        <>
          <div className="card">
            <button className="btn logout" onClick={logout}>Logout</button>
          </div>

          <div className="card">
            <h2>Balance: ${balance}</h2>
            <p>Income: ${income}</p>
            <p>Expense: ${expense}</p>
          </div>

          <div className="card">
            <h2>Add Expense</h2>

            <input className="input" placeholder="Description" onChange={e => setText(e.target.value)} />
            <input className="input" placeholder="Amount" onChange={e => setAmount(e.target.value)} />

            <button className="btn add" onClick={addTransaction}>Add</button>
          </div>

          <div className="card">
            <h2>Transactions</h2>

            {loading && <p>Loading...</p>}
            {transactions.length === 0 && <p>No transactions yet</p>}

            <ul className="list">
              {transactions.map(t => (
                <li key={t._id} className={t.amount < 0 ? "expense" : "income"}>
                  <span>{t.text}</span>
                  <span>${t.amount}</span>
                  <button className="delete" onClick={() => deleteTransaction(t._id)}>❌</button>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default App;