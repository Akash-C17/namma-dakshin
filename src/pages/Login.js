import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SparklesIcon } from "@heroicons/react/outline";
import { useRestaurant } from "../context/RestaurantContext";

function Login() {
  const navigate = useNavigate();
  const { user, toggleAuth } = useRestaurant();
  const [name, setName] = useState(user.first_name || "Arjun");

  const handleSignIn = (e) => {
    e.preventDefault();
    if (!user.authenticated) {
      toggleAuth(name);
    }
    navigate("/");
  };

  return (
    <div className="mx-auto max-w-md py-12 pb-24">
      <form
        onSubmit={handleSignIn}
        className="space-y-4 rounded-3xl border border-stone-200 bg-white p-8 shadow-md"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-banana-800 text-turmeric-400">
          <SparklesIcon className="h-6 w-6" />
        </div>
        <h1 className="font-display text-2xl font-bold text-[#291d14]">
          Welcome to Namma Dakshin
        </h1>
        <p className="text-xs text-stone-500">
          Sign in to access your Dakshin Pay wallet, saved favourites, and table bookings.
        </p>

        <div>
          <label className="block text-xs font-semibold text-stone-600">
            Your Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-200 bg-ivory px-3.5 py-2.5 text-sm outline-none focus:border-banana-600"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-gradient-to-r from-banana-700 to-banana-600 py-3 text-xs font-bold text-white shadow-md transition hover:from-banana-800 hover:to-banana-700"
        >
          Continue to Namma Dakshin
        </button>
      </form>
    </div>
  );
}

export default Login;
