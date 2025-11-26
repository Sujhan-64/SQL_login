"use client";

import React, { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const [showSignup, setShowSignup] = useState(false);

  const handleLogin = async () => {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.status === 200) {
      console.log("Login OK:", data.token);
      alert("Login Successful");
    } else {
      alert(data.message);
    }
  };

  const handleSignup = async () => {
    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: signupEmail,
        password: signupPassword
      })
    });

    const data = await res.json();

    if (res.status === 200) {
      alert("Account Created!");
      setShowSignup(false);
    } else {
      alert(data.message);
    }
  };
  return (
    <section>
      <div className="flex bg-white items-center justify-center px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-8">
        <div className="xl:mx-auto xl:w-full shadow-md p-4 xl:max-w-sm 2xl:max-w-md">

          <h2 className="text-center text-2xl font-bold leading-tight text-black">
            Sign in to your account
          </h2>

          <form className="mt-8" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-5">

              <div>
                <label className="text-base font-medium text-black">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="mt-2 w-full border px-3 py-2 rounded-md text-black"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="text-base font-medium text-black">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Your Password"
                  className="mt-2 w-full border px-3 py-2 rounded-md text-black"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                type="button"
                onClick={handleLogin}
                className="w-full bg-black text-white px-3.5 py-2.5 rounded-md"
              >
                Login
              </button>
            </div>
          </form>

          <div className="mt-4">
            <button
              onClick={() => setShowSignup(true)}
              className="w-full border border-gray-400 px-3.5 py-2.5 rounded-md"
            >
              Create an Account
            </button>
          </div>
        </div>
      </div>

      {showSignup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 shadow-md rounded-md w-80 text-black">

            <h2 className="text-xl font-semibold mb-4">Create Account</h2>

            <input
              type="email"
              placeholder="Email"
              className="w-full border px-3 py-2 rounded-md mb-3"
              value={signupEmail}
              onChange={(e) => setSignupEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full border px-3 py-2 rounded-md mb-4"
              value={signupPassword}
              onChange={(e) => setSignupPassword(e.target.value)}
            />

            <button
              onClick={handleSignup}
              className="w-full bg-black text-white px-3 py-2 rounded-md mb-2"
            >
              Sign Up
            </button>

            <button
              className="w-full border px-3 py-2 rounded-md"
              onClick={() => setShowSignup(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
