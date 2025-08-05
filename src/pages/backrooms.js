import Head from "next/head";
import { useState } from "react";
import FileFormattingForm from "../backrooms/fileformattingform"; // Adjust path if needed

const USERS = {
  bimal: { password: "adminpass", role: "admin" },
  gaurab: { password: "devpass", role: "developer" },
};

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const handleLogin = () => {
    const user = USERS[username.toLowerCase()];
    if (user && user.password === password) {
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Invalid username or password.");
    }
  };

  return (
    <>
      <Head>
        <title>Financial Backroom</title>
        <meta name="description" content="Excel file split and export" />
      </Head>

      <main style={{ padding: "2rem" }}>

        {!isLoggedIn ? (
          <div style={{ marginTop: "2rem", maxWidth: "300px" }}>
            <h3>Login Required</h3>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ width: "100%", marginBottom: "0.5rem" }}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: "100%", marginBottom: "0.5rem" }}
            />
            <button onClick={handleLogin} style={{ width: "100%" }}>
              Login
            </button>
            {loginError && (
              <p style={{ color: "red", marginTop: "0.5rem" }}>{loginError}</p>
            )}
          </div>
        ) : (
          <>
                  <h1>VeloNepa Financial Toolkit </h1>

            {!showForm && (
              <div
                style={{
                  border: "2px dashed gray",
                  padding: "1rem",
                  marginTop: "2rem",
                  cursor: "pointer",
                  textAlign: "center",
                  width: "300px",
                }}
                onClick={() => setShowForm(true)}
              >
                📁 File Formatting
              </div>
            )}

            {showForm && (
              <FileFormattingForm onClose={() => setShowForm(false)} />
            )}
          </>
        )}
      </main>
    </>
  );
}
