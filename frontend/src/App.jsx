import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [inputData, setInputData] = useState({ password: "" });
  const [strength, setStrength] = useState("");

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const checkStrength = (password) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) setStrength("Weak");
    else if (score <= 3) setStrength("Medium");
    else setStrength("Strong");
  };

  const handleInput = (event) => {
    const { name, value } = event.target;
    setInputData({
      ...inputData,
      [name]: value,
    });

    if (name === "password") {
      checkStrength(value);
    }
  };

  return (
    <div>
      <h2>Password Strength Checker</h2>

      <div>
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter Password"
          name="password"
          value={inputData.password}
          onChange={handleInput}
        />
        <button onClick={togglePassword}>
          {showPassword ? <EyeOff /> : <Eye />}
        </button>
      </div>

      <p>
        Password Strength:{" "}
        <span>
          {strength}
        </span>
      </p>
    </div>
  );
}

export default App;
