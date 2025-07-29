
import { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { authAPI } from "../api";
import { AuthContext } from "../context/AuthContext";

const VerifyEmail = () => {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { email, password } = location.state || {};
  const { login } = useContext(AuthContext);

  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");
    setIsVerifying(true);

    try {
      await authAPI.verify({ email, code });

      const loginResponse = await authAPI.login({
        email: email,
        password: password,
      });

      const { access_token, user } = loginResponse.data;

      // Step 3: Save user in context and localStorage
      login(access_token, user, true);

      setTimeout(() => {
        navigate("/entrance-exam");
      }, 2000);

      //   const loginRes = await authAPI.login({ email, password });
      //   const { access_token, user } = loginRes.data;

      //   localStorage.setItem("token", access_token);
      //   localStorage.setItem("user", JSON.stringify(user));
      //   navigate("/entrance-exam");
    } catch (err) {
      setError(err.response?.data?.message || "Verification failed.");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-4">
          Verify Your Email
        </h2>
        <p className="text-sm text-gray-600 text-center mb-6">
          A 6-digit code was sent to{" "}
          <span className="font-medium">{email}</span>
        </p>

        {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}

        <form onSubmit={handleVerify} className="space-y-4">
          <input
            type="text"
            maxLength={6}
            className="w-full border px-4 py-3 rounded-md focus:ring-2 focus:ring-purple-500"
            placeholder="Enter 6-digit code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={isVerifying}
            className="w-full bg-purple-600 text-white py-3 rounded-md font-medium hover:bg-purple-700 transition disabled:opacity-50"
          >
            {isVerifying ? "Verifying..." : "Verify & Continue"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerifyEmail;