import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { FiArrowRight, FiCheckCircle, FiShield, FiStar } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import Alert from "../components/Alert";
import Input from "../components/forms/Input";
import Button from "../components/forms/Button";
import Spinner from "../components/Spinner";
import { loginSchema, registerSchema } from "../schema/auth.schema";
import { authService } from "../service/authService";
import { setUser } from "@/redux/slices/authSlice";

const authHighlights = [
  {
    title: "Fast access",
    description: "Sign in quickly and continue browsing properties without extra steps.",
    icon: <FiArrowRight className="text-lg" />,
  },
  {
    title: "Trusted onboarding",
    description: "Create an account with the details your backend already expects.",
    icon: <FiCheckCircle className="text-lg" />,
  },
  {
    title: "Protected session",
    description: "Authentication is stored securely with token-based backend support.",
    icon: <FiShield className="text-lg" />,
  },
];

const authTestimonials = [
  "Explore premium residential and commercial listings.",
  "Save favourites and manage your profile after login.",
  "Clean sign in and sign up flow built for daily use.",
];

export function AuthPage({ defaultMode = "signin" }) {
  const [mode, setMode] = useState(defaultMode);
  const [loginLoading, setLoginLoading] = useState(false);
  const [signupLoading, setSignupLoading] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [globalMessage, setGlobalMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { loggedIn } = useSelector((state) => state.auth);

  const fromPath = useMemo(() => location.state?.from?.pathname || "/", [location.state]);

  const loginForm = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const signupForm = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      fullName: "",
      email: "",
      password: "",
      mobile: "",
    },
  });

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  useEffect(() => {
    if (loggedIn) {
      navigate(fromPath, { replace: true });
    }
  }, [fromPath, loggedIn, navigate]);

  const switchMode = (nextMode) => {
    setGlobalMessage("");
    setMode(nextMode);
  };

  const onLoginSubmit = async (data) => {
    setLoginLoading(true);
    setGlobalMessage("");

    try {
      const response = await authService.login(data);
      dispatch(setUser(response.data));
      toast.success(response.message || "Login successful");
      navigate(fromPath, { replace: true });
    } catch (error) {
      const message = error?.message || "An error occurred while signing you in.";
      setGlobalMessage(message);
      toast.error(message);
    } finally {
      setLoginLoading(false);
    }
  };

  const onSignupSubmit = async (data) => {
    setSignupLoading(true);
    setGlobalMessage("");

    try {
      const response = await authService.signup(data);
      toast.success(response.message || "Account created successfully");
      loginForm.setValue("email", data.email);
      loginForm.setValue("password", data.password);
      signupForm.reset();
      setMode("signin");
      setGlobalMessage("Account created successfully. You can sign in now.");
    } catch (error) {
      const message = error?.message || "An error occurred while creating your account.";
      setGlobalMessage(message);
      toast.error(message);
    } finally {
      setSignupLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.2),_transparent_28%),linear-gradient(135deg,_#082032_0%,_#0c1a2e_45%,_#07111f_100%)] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] w-full max-w-7xl gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <section className="overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/45 p-7 shadow-[0_24px_80px_rgba(2,6,23,0.45)] backdrop-blur xl:p-10">
          <div className="inline-flex items-center gap-3 rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-sky-100">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(74,222,128,0.9)]"></span>
            Jalaram Estate Access
          </div>

          <h1 className="mt-8 max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.05em] text-slate-100 sm:text-6xl xl:text-8xl">
            Sign in or create your account in one clean flow.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Use one modern auth page for both login and registration. New users can sign up,
            existing users can sign in, and the backend-ready form validation keeps the process working smoothly.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {authHighlights.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-white/10 bg-slate-950/45 p-5 text-slate-200"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-400/15 text-sky-200">
                  {item.icon}
                </div>
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-[28px] border border-white/10 bg-gradient-to-r from-white/5 to-white/[0.03] p-6">
            <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-amber-200/90">
              <FiStar />
              Why this flow works
            </div>
            <div className="mt-4 grid gap-3">
              {authTestimonials.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-slate-900/55 px-4 py-3 text-sm text-slate-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[32px] border border-white/10 bg-slate-950/55 p-5 shadow-[0_24px_80px_rgba(2,6,23,0.45)] backdrop-blur sm:p-7 xl:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Account Access</p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-slate-50">
                {mode === "signin" ? "Welcome back" : "Create your account"}
              </h2>
            </div>
            <div className="rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-sm font-medium text-amber-100">
              {mode === "signin" ? "Sign in mode" : "Sign up mode"}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 rounded-2xl border border-white/10 bg-slate-900/70 p-1">
            <button
              type="button"
              onClick={() => switchMode("signin")}
              className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                mode === "signin"
                  ? "bg-sky-400 text-slate-950 shadow-[0_12px_30px_rgba(56,189,248,0.28)]"
                  : "text-slate-300 hover:bg-white/5"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode("signup")}
              className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                mode === "signup"
                  ? "bg-sky-400 text-slate-950 shadow-[0_12px_30px_rgba(56,189,248,0.28)]"
                  : "text-slate-300 hover:bg-white/5"
              }`}
            >
              Sign Up
            </button>
          </div>

          {globalMessage ? (
            <Alert
              className="mt-5 border border-white/10 bg-slate-900/80 text-slate-100"
              variant="default"
              message={globalMessage}
            />
          ) : null}

          {mode === "signin" ? (
            <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">Email address</label>
                <Input
                  {...loginForm.register("email")}
                  type="email"
                  placeholder="you@example.com"
                  className={`min-h-14 rounded-2xl border border-white/10 bg-slate-900/90 px-5 text-base text-slate-100 placeholder:text-slate-500 ${
                    loginForm.formState.errors.email ? "border-red-500" : ""
                  }`}
                  fullWidth
                />
                {loginForm.formState.errors.email ? (
                  <p className="mt-2 text-sm text-red-300">{loginForm.formState.errors.email.message}</p>
                ) : null}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">Password</label>
                <Input
                  {...loginForm.register("password")}
                  type={showLoginPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className={`min-h-14 rounded-2xl border border-white/10 bg-slate-900/90 px-5 text-base text-slate-100 placeholder:text-slate-500 ${
                    loginForm.formState.errors.password ? "border-red-500" : ""
                  }`}
                  showPassword={showLoginPassword}
                  togglePassword={() => setShowLoginPassword((value) => !value)}
                  fullWidth
                />
                {loginForm.formState.errors.password ? (
                  <p className="mt-2 text-sm text-red-300">{loginForm.formState.errors.password.message}</p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
                <span>Use your existing account to continue.</span>
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className="font-medium text-sky-300 transition hover:text-sky-200"
                >
                  Need an account? Sign up
                </button>
              </div>

              <Button
                disabled={loginLoading}
                className="min-h-14 w-full rounded-2xl bg-sky-400 text-base font-semibold text-slate-950 hover:bg-sky-300"
              >
                {loginLoading ? <Spinner /> : "Sign In"}
              </Button>

              <div className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-slate-400">
                Seeded admin for backend testing: <span className="font-semibold text-slate-200">admin@admin.com</span> /{" "}
                <span className="font-semibold text-slate-200">12345678</span>
              </div>
            </form>
          ) : (
            <form onSubmit={signupForm.handleSubmit(onSignupSubmit)} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">Full name</label>
                  <Input
                    {...signupForm.register("fullName")}
                    type="text"
                    placeholder="Your full name"
                    className={`min-h-14 rounded-2xl border border-white/10 bg-slate-900/90 px-5 text-base text-slate-100 placeholder:text-slate-500 ${
                      signupForm.formState.errors.fullName ? "border-red-500" : ""
                    }`}
                    fullWidth
                  />
                  {signupForm.formState.errors.fullName ? (
                    <p className="mt-2 text-sm text-red-300">{signupForm.formState.errors.fullName.message}</p>
                  ) : null}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">Username</label>
                  <Input
                    {...signupForm.register("username")}
                    type="text"
                    placeholder="Choose a username"
                    className={`min-h-14 rounded-2xl border border-white/10 bg-slate-900/90 px-5 text-base text-slate-100 placeholder:text-slate-500 ${
                      signupForm.formState.errors.username ? "border-red-500" : ""
                    }`}
                    fullWidth
                  />
                  {signupForm.formState.errors.username ? (
                    <p className="mt-2 text-sm text-red-300">{signupForm.formState.errors.username.message}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">Email address</label>
                <Input
                  {...signupForm.register("email")}
                  type="email"
                  placeholder="you@example.com"
                  className={`min-h-14 rounded-2xl border border-white/10 bg-slate-900/90 px-5 text-base text-slate-100 placeholder:text-slate-500 ${
                    signupForm.formState.errors.email ? "border-red-500" : ""
                  }`}
                  fullWidth
                />
                {signupForm.formState.errors.email ? (
                  <p className="mt-2 text-sm text-red-300">{signupForm.formState.errors.email.message}</p>
                ) : null}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">Password</label>
                  <Input
                    {...signupForm.register("password")}
                    type={showSignupPassword ? "text" : "password"}
                    placeholder="Create a password"
                    className={`min-h-14 rounded-2xl border border-white/10 bg-slate-900/90 px-5 text-base text-slate-100 placeholder:text-slate-500 ${
                      signupForm.formState.errors.password ? "border-red-500" : ""
                    }`}
                    showPassword={showSignupPassword}
                    togglePassword={() => setShowSignupPassword((value) => !value)}
                    fullWidth
                  />
                  {signupForm.formState.errors.password ? (
                    <p className="mt-2 text-sm text-red-300">{signupForm.formState.errors.password.message}</p>
                  ) : null}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">Mobile number</label>
                  <Input
                    {...signupForm.register("mobile")}
                    type="text"
                    placeholder="9876543210"
                    className={`min-h-14 rounded-2xl border border-white/10 bg-slate-900/90 px-5 text-base text-slate-100 placeholder:text-slate-500 ${
                      signupForm.formState.errors.mobile ? "border-red-500" : ""
                    }`}
                    fullWidth
                  />
                  {signupForm.formState.errors.mobile ? (
                    <p className="mt-2 text-sm text-red-300">{signupForm.formState.errors.mobile.message}</p>
                  ) : null}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-slate-400">
                After sign up, this page will switch back to sign in with your email ready to use.
              </div>

              <Button
                disabled={signupLoading}
                className="min-h-14 w-full rounded-2xl bg-sky-400 text-base font-semibold text-slate-950 hover:bg-sky-300"
              >
                {signupLoading ? <Spinner /> : "Create Account"}
              </Button>

              <div className="text-center text-sm text-slate-400">
                Already registered?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className="font-medium text-sky-300 transition hover:text-sky-200"
                >
                  Sign in here
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 border-t border-white/10 pt-5 text-center text-sm text-slate-400">
            <Link to="/" className="font-medium text-slate-200 transition hover:text-sky-200">
              Return to home
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export function LoginPage() {
  return <AuthPage defaultMode="signin" />;
}

