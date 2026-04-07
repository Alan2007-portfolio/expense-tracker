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

  // AUTO LOGIN (load token)
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  // LOGIN
  const login = async () => {
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password
    });

    setToken(res.data.token);
    localStorage.setItem("token", res.data.token);
  };

  // LOGOUT
  const logout = () => {
    setToken("");
    localStorage.removeItem("token");
    setTransactions([]);
  };

  // SIGN UP
  const register = async () => {
    await axios.post("http://localhost:5000/api/auth/register", {
      email,
      password
    });
    alert("Account created!");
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
    getTransactions();
  };

  // GET
  const getTransactions = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/transactions",
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    setTransactions(res.data);
  };

  // DELETE
  const deleteTransaction = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/transactions/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    getTransactions();
  };

  // BALANCE
  const balance = transactions.reduce((acc, t) => acc + Number(t.amount), 0);

  return (
    <div className="container">
      <h1>💰 Expense Tracker</h1>

      {/* SHOW LOGIN IF NOT LOGGED IN */}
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
          {/* LOGOUT */}
          <div className="card">
            <button className="btn logout" onClick={logout}>Logout</button>
          </div>

          {/* BALANCE */}
          <div className="card">
            <h2>Balance: ${balance}</h2>
          </div>

          {/* ADD */}
          <div className="card">
            <h2>Add Expense</h2>

            <input className="input" placeholder="Description" onChange={e => setText(e.target.value)} />
            <input className="input" placeholder="Amount" onChange={e => setAmount(e.target.value)} />

            <button className="btn add" onClick={addTransaction}>Add</button>
          </div>

          {/* LIST */}
          <div className="card">
            <h2>Transactions</h2>

            <button className="btn load" onClick={getTransactions}>Load</button>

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