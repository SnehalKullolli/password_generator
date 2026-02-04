import { useState } from "react";
import PasswordOutput from "./PasswordOutput";
import { FaLock } from "react-icons/fa";
const PasswordGenerator = () => {
  const [length, setLength] = useState(8);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const generatePassword = () => {
    setError("");

    if (length < 8) {
      setError("Minimum password length is 8");
      return;
    }

    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const number = "0123456789";
    const symbol = "!@#$%^&*()_+";
    const allChars = upper + lower + number + symbol;

    const requiredChars = [
      upper[Math.floor(Math.random() * upper.length)],
      lower[Math.floor(Math.random() * lower.length)],
      number[Math.floor(Math.random() * number.length)],
      symbol[Math.floor(Math.random() * symbol.length)],
    ];

    const remainingLength = length - requiredChars.length;
    const passwordArray = [...requiredChars];

    for (let i = 0; i < remainingLength; i++) {
      passwordArray.push(allChars[Math.floor(Math.random() * allChars.length)]);
    }

    // Shuffle
    for (let i = passwordArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [passwordArray[i], passwordArray[j]] = [
        passwordArray[j],
        passwordArray[i],
      ];
    }

    setPassword(passwordArray.join(""));
  };

  return (
    <div className="app-container">
      <div className="card">
        <h2 className="heading">
          <FaLock className="lock-icon" />
          Password Generator
        </h2>

        <label className="slider-label">
          Length: {length}
          <input
            type="range"
            min="8"
            max="20"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </label>

        <p className="rules">
          Must include uppercase, lowercase, number & symbol
        </p>

        <button className="generate-btn" onClick={generatePassword}>
          Generate Password
        </button>

        {error && <p className="error">{error}</p>}

        <PasswordOutput password={password} />
      </div>
    </div>
  );
};

export default PasswordGenerator;
