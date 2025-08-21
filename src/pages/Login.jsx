import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleLogin = () => {
    let newErrors = {};
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      navigate("/account");
    }
  };

  return (
    <div className="w-[375px] h-[812px] flex flex-col justify-start bg-[#F7F8F9] p-6">
      <h1 className="text-heading-xl mb-2">
        Signin to your <br /> PopX account
      </h1>

      <p className="text-body-sm mb-6">
        Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit,
      </p>

      <form className="space-y-5 w-full">
        <div className="relative">
          <label className="absolute -top-2 left-3 px-1 text-xs font-medium text-[#6A0DFF] z-20 bg-[#F7F8F9]">
            Email Address{" "}
            {errors.email && <span className="text-red-500">*</span>}
          </label>
          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full border rounded-lg px-3 pt-4 pb-2 focus:outline-none focus:ring-2 transition hover:opacity-95 relative z-10 ${
              errors.email
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-brand-400"
            }`}
          />
          {errors.email && (
            <p className="text-body-error mt-1">{errors.email}</p>
          )}
        </div>
        <div className="relative">
          <label className="absolute -top-2 left-3 px-1 text-xs font-medium text-[#6A0DFF] z-20 bg-[#F7F8F9]">
            Password {errors.password && <span className="text-red-500">*</span>}
          </label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full border rounded-lg px-3 pt-4 pb-2 focus:outline-none focus:ring-2 transition hover:opacity-95 relative z-10 ${
              errors.password
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-brand-400"
            }`}
          />
          {errors.password && (
            <p className="text-body-error mt-1">{errors.password}</p>
          )}
        </div>
        <button
          type="button"
          onClick={handleLogin}
          className="w-full py-3 bg-[#CBCBCB] rounded-lg text-button transition hover:opacity-95"
        >
          Login
        </button>
      </form>
    </div>
  );
}
