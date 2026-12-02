import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    username: "mayur",
    email: "",
    password: "password123",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setError("");
    setSuccess("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    let users = [];
    try {
      users = JSON.parse(localStorage.getItem("luxjuris_users") || "[]");
      if (!Array.isArray(users)) users = [];
    } catch {
      users = [];
    }

    const email = formData.email.trim().toLowerCase();
    const username = formData.username.trim().toLowerCase();

    // REGISTER
    if (!isLogin) {
      if (formData.name.trim().length < 2) {
        setError("Please enter your full name.");
        return;
      }
      if (username.length < 3) {
        setError("Username must contain at least 3 characters.");
        return;
      }
      if (formData.password.length < 8) {
        setError("Password must contain at least 8 characters.");
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      if (users.some((user) => user.email === email)) {
        setError("This email is already registered.");
        return;
      }

      if (users.some((user) => user.username?.toLowerCase() === username)) {
        setError("This username is already taken.");
        return;
      }

      const newUser = {
        name: formData.name.trim(),
        username,
        email,
        password: formData.password,
      };

      users.push(newUser);

      localStorage.setItem(
        "luxjuris_users",
        JSON.stringify(users)
      );

      setFormData({
        name: "",
        username,
        email,
        password: "",
        confirmPassword: "",
      });
      setIsLogin(true);
      setSuccess("Account created successfully. Sign in to continue.");

      return;
    }

    // LOGIN
    const demoUser = {
      name: "Mayur",
      username: "mayur",
      email: "mayur@example.com",
      password: "password123",
    };
    const isDemoUser =
      username === demoUser.username &&
      formData.password === demoUser.password;
    const loggedInUser =
      users.find(
        (user) =>
          (user.username?.trim().toLowerCase() ||
            user.name?.trim().toLowerCase()) === username &&
          user.password === formData.password
      ) || (isDemoUser ? demoUser : null);

    if (!loggedInUser) {
      setError("Invalid username or password. Please try again.");
      return;
    }

    // SAVE LOGIN SESSION
    localStorage.setItem(
      "luxjuris_current_user",
      JSON.stringify({
        name: loggedInUser.name,
        email: loggedInUser.email,
      })
    );

    console.log("Login successful!");

    // REDIRECT TO HOME PAGE
    navigate("/home", { replace: true });
  };

  return (
    <div className="lux-auth">

      <div className="lux-visual">
        <div className="lux-brand">
          <span className="brand-icon">L</span>
          <span>LUXJURIS</span>
        </div>

        <div className="visual-content">
          <span className="visual-tag">THE ART OF FINE DINING</span>

          <h1>
            Exceptional food.
            <br />
            <span>Delivered beautifully.</span>
          </h1>

          <p>
            Discover extraordinary flavours, carefully crafted
            meals and an elevated dining experience delivered
            directly to your doorstep.
          </p>
        </div>
      </div>

      <div className="lux-form-section">

        <div className="form-top">
          <span>WELCOME TO LUXJURIS</span>

          <p>
            {isLogin ? "New to LuxJuris?" : "Already a member?"}

            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
                setFormData(
                  isLogin
                    ? {
                        name: "",
                        username: "",
                        email: "",
                        password: "",
                        confirmPassword: "",
                      }
                    : {
                        name: "",
                        username: "mayur",
                        email: "",
                        password: "password123",
                        confirmPassword: "",
                      }
                );
              }}>

              {isLogin ? "Create account" : "Sign in"}

            </button>
            
          </p>
        </div>

        <div className="auth-content">

          <div className="auth-heading">
            <span className="small-heading">
              {isLogin ? "WELCOME BACK" : "JOIN OUR TABLE"}
            </span>

            <h2>
              {isLogin ? "Sign in" : "Create account"}
            </h2>

            <p>
              {isLogin
                ? "Sign in to explore your favourite dining experiences."
                : "Create an account and discover exceptional food."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {!isLogin && (
              <div className="input-group">
                <label>FULL NAME</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>
            )}

            <div className="input-group">
              <label>USERNAME</label>
              <input
                type="text"
                name="username"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
                autoComplete="username"
                required
              />
            </div>

            {!isLogin && (
              <div className="input-group">
                <label>EMAIL ADDRESS</label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="input-group">
              <label>PASSWORD</label>

              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div className="input-group">
                <label>CONFIRM PASSWORD</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
              </div>
            )}

            {error && (
              <p style={{
                color: "#c0392b",
                fontSize: "12px",
                marginBottom: "15px"
              }}>
                {error}
              </p>
            )}
            {success && (
              <p style={{
                color: "#315c45",
                fontSize: "12px",
                marginBottom: "15px"
              }}>
                {success}
              </p>
            )}

            {isLogin && (
              <div className="form-options">
                <label className="remember">
                  <input type="checkbox" />
                  Remember me
                </label>

                <a href="#forgot">Forgot password?</a>
              </div>
            )}

            <button type="submit" className="submit-btn">
              {isLogin ? "SIGN IN" : "CREATE ACCOUNT"}
              <span>→</span>
            </button>

          </form>

          <div className="form-divider">
            <span>OR CONTINUE WITH</span>
          </div>

          <button
            type="button"
            className="google-btn"
            onClick={() => alert("Google login is not configured yet.")}
          >
            <span className="google-icon">G</span>
            Continue with Google
          </button>

          <p className="terms">
            By continuing, you agree to our
            <a href="#terms"> Terms of Service </a>
            and
            <a href="#privacy"> Privacy Policy.</a>
          </p>

        </div>

        <div className="form-footer">
          © 2026 LUXJURIS. ALL RIGHTS RESERVED.
        </div>

      </div>
    </div>
  );
}

export default Login;