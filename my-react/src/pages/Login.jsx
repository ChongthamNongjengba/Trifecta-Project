import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import FormInput from "../components/FormInput";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { LogIn } from "lucide-react";

function Login() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const errs = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email address";
    if (!form.password) errs.password = "Enter your password";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    setServerError("");
    try {
      await login(form.email, form.password);
      toast("Welcome back!");
      navigate(location.state?.from || "/", { replace: true });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setBusy(false);
    }
  }

return (
  <form
    onSubmit={submit}
    noValidate
    className="max-w-md mx-auto mt-10 bg-white
               p-7 rounded-xl flex flex-col gap-4
               border border-solid border-gray-200"
  >

    <div className="text-center mb-3">

      <div className="bg-green-100 text-green-700
                      rounded-xl w-14 h-14 mx-auto
                      flex items-center justify-center">
        <LogIn size={27} />
      </div>

      <h1 className="text-2xl font-bold mb-2">
        Welcome Back
      </h1>

      <p className="text-sm text-gray-500">
        Log in to your Trifecta account.
      </p>

    </div>

    <FormInput
      label="Email"
      name="email"
      type="email"
      placeholder="you@example.com"
      value={form.email}
      onChange={change}
      error={errors.email}
      autoComplete="email"
    />

    <FormInput
      label="Password"
      name="password"
      type="password"
      placeholder="Password"
      value={form.password}
      onChange={change}
      error={errors.password}
      autoComplete="current-password"
    />

    {serverError && (
      <div role="alert"
           className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
        {serverError}
      </div>
    )}

    <button
      type="submit"
      disabled={busy}
      className="flex items-center justify-center gap-2
                 bg-green-700 text-white p-3 rounded-lg
                 border-0 cursor-pointer disabled:opacity-50"
    >
      <LogIn size={18} />

      {busy ? "Logging in..." : "Log in"}
    </button>

    <p className="text-center text-sm text-gray-500">
      New here?{" "}
      <Link
        to="/signup"
        className="text-green-700 font-semibold no-underline"
      >
        Create an account
      </Link>
    </p>

  </form>
);
}

export default Login;
