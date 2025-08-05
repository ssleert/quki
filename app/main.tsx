import "https://cdn.tailwindcss.com";

import { render } from "preact";
import { useState } from "preact/hooks";

// Simple hash function for demonstration (not cryptographically secure)
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  // Convert to base36 for alphanumeric output and take first 12 characters
  return Math.abs(hash).toString(36).slice(0, 12);
}

const App = () => {
  const [siteName, setSiteName] = useState("");
  const [privateKey, setPrivateKey] = useState("");
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [error, setError] = useState("");

  const generatePassword = () => {
    if (siteName && privateKey) {
      const combined = siteName + privateKey;
      const password = simpleHash(combined);
      setGeneratedPassword(password);
      setError("");
    } else {
      setError("Please fill both fields");
      setGeneratedPassword("");
    }
  };

  const copyToClipboard = () => {
    if (generatedPassword) {
      navigator.clipboard.writeText(generatedPassword);
      alert("Password copied to clipboard!");
    }
  };

  return (
    <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div class="max-w-md w-full bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 space-y-6 border border-gray-200/50">
        <h1 class="text-2xl font-semibold text-center text-gray-900">
          Password Manager
        </h1>
        <div class="space-y-4">
          <div class="flex flex-col">
            <label class="text-sm font-medium text-gray-700 mb-1">
              Site Name
            </label>
            <input
              type="text"
              value={siteName}
              onInput={(e) => setSiteName(e.target.value)}
              placeholder="Enter site name (e.g., example.com)"
              class="border border-gray-200 rounded-lg p-2.5 bg-white/50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
          </div>
          <div class="flex flex-col">
            <label class="text-sm font-medium text-gray-700 mb-1">
              Private Key
            </label>
            <input
              type="password"
              value={privateKey}
              onInput={(e) => setPrivateKey(e.target.value)}
              placeholder="Enter your private key"
              class="border border-gray-200 rounded-lg p-2.5 bg-white/50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
          </div>
          <button
            onClick={generatePassword}
            class="w-full bg-blue-500 text-white py-2.5 rounded-lg hover:bg-blue-600 transition-colors font-medium"
          >
            Generate Password
          </button>
          {error && <p class="text-red-500 text-sm text-center">{error}</p>}
          {generatedPassword && (
            <div class="p-4 bg-gray-50/50 rounded-lg border border-gray-200/50">
              <h2 class="text-base font-semibold text-gray-900">
                Generated Password:
              </h2>
              <div class="flex items-center justify-between mt-2">
                <p class="text-gray-700 break-all font-mono">
                  {generatedPassword}
                </p>
                <button
                  onClick={copyToClipboard}
                  class="ml-4 bg-gray-200/50 text-gray-900 py-1.5 px-3 rounded-lg hover:bg-gray-300/50 transition-colors font-medium"
                >
                  Copy
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
render(<App />, document.body);
