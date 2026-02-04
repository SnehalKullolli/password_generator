import { useState } from "react";

const PasswordOutput = ({ password }) => {
  const [copied, setCopied] = useState(false);

  if (!password) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="output">
      <h3 className="password">{password}</h3>

      <button className="copy-btn" onClick={handleCopy}>
        Copy
      </button>

      {copied && <p className="success">Copied successfully!!</p>}
    </div>
  );
};

export default PasswordOutput;
