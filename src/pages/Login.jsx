import { useState, useEffect } from "react";
import { Auth } from "aws-amplify";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return; // prevent multiple clicks
    setLoading(true);
    setError("");

    try {
      const user = await Auth.signIn(email, password);

      // Handle special cases
      if (user.challengeName === "NEW_PASSWORD_REQUIRED") {
        // Ask user for new password AND any required attributes
        const newPassword = prompt("Enter a new password:");
        const name = prompt("Enter your full name (required by Cognito):");

        if (!newPassword || !name) return;

        // Complete the challenge
        const updatedUser = await Auth.completeNewPassword(user, newPassword, {
            name: name, // required attribute
            // Add other required attributes if your pool requires them
        });

        const token = updatedUser.signInUserSession.getIdToken().getJwtToken();
        localStorage.setItem("token", token);
        navigate("/dashboard");
        }

      if (
        user.challengeName === "SMS_MFA" ||
        user.challengeName === "SOFTWARE_TOKEN_MFA"
      ) {
        setError("MFA required. Please complete multi-factor authentication.");
        return;
      }

      if (!user.signInUserSession) {
        throw new Error(
          "No active session found. Make sure your user is confirmed."
        );
      }

      // Get JWT token
      const token = user.signInUserSession.getIdToken().getJwtToken();
      localStorage.setItem("token", token);

      // Redirect to dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        width: "350px",
        margin: "100px auto",
        padding: "30px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        fontFamily: "Arial",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Portal Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: loading ? "not-allowed" : "pointer",
            fontWeight: "bold",
          }}
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
      {error && (
        <p style={{ color: "red", marginTop: "15px", textAlign: "center" }}>
          {error}
        </p>
      )}
    </div>
  );
}
