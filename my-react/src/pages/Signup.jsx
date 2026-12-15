import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FormInput from "../components/FormInput";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { UserPlus } from "lucide-react";

function strength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}
const LABELS = ["Too short", "Weak", "Okay", "Good", "Strong"];

function Signup() {
  const { signup } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const score = strength(form.password);

  async function submit(e) {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = "Enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email address";
    if (form.password.length < 8 || !/\d/.test(form.password)) errs.password = "Use at least 8 characters including a number";
    if (form.confirm !== form.password) errs.confirm = "Passwords do not match";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    setServerError("");
    try {
      await signup(form.name, form.email, form.password);
      toast("Account created. Welcome to Trifecta!");
      navigate("/", { replace: true });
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
    className="max-w-md mx-auto mt-6 bg-white
               p-7 rounded-xl flex flex-col gap-4
               border border-solid border-gray-200"
  >

    <div className="text-center mb-2">

      <div className="bg-green-100 text-green-700
                      rounded-xl w-14 h-14 mx-auto
                      flex items-center justify-center">
        <UserPlus size={27} />
      </div>

      <h1 className="text-2xl font-bold mb-2">
        Create Account
      </h1>

      <p className="text-sm text-gray-500">
        Start your wellness journey with Trifecta.
      </p>

    </div>

    <FormInput
      label="Full name"
      name="name"
      type="text"
      placeholder="Full name"
      value={form.name}
      onChange={change}
      error={errors.name}
      autoComplete="name"
    />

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
      autoComplete="new-password"
    />
    
    {form.password && (
      <div>

        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">

          <div
            className={`h-full rounded-full ${
              score <= 1
                ? "bg-red-500"
                : score === 2
                ? "bg-yellow-500"
                : "bg-green-600"
            }`}
            style={{ width: `${score * 25}%` }}
          />

        </div>

        <small className="text-gray-500">
          {LABELS[score]}
        </small>

      </div>
    )}

    <FormInput
      label="Confirm password"
      name="confirm"
      type="password"
      placeholder="Repeat password"
      value={form.confirm}
      onChange={change}
      error={errors.confirm}
      autoComplete="new-password"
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
      <UserPlus size={18} />

      {busy ? "Creating..." : "Create Account"}
    </button>

    <p className="text-sm text-center text-gray-500">
      Already have an account?{" "}
      <Link
        to="/login"
        className="text-green-700 font-semibold no-underline"
      >
        Log in
      </Link>
    </p>

  </form>
);
}

export default Signup;
