import React from "react";
import { useNavigate } from "react-router-dom";

function ErrorPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-stone-200 bg-white px-6 py-16 text-center shadow-sm">
      <p className="text-xs font-bold uppercase tracking-widest text-turmeric-700">
        404 • Table Not Found
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#291d14]">
        This page stepped out for filter coffee
      </h1>
      <p className="mt-2 max-w-md text-xs text-stone-500">
        The link you visited doesn't exist. Head back to our South Indian menu to explore fresh dosas, curries, and Sadhya feasts.
      </p>
      <button
        type="button"
        onClick={() => navigate("/")}
        className="mt-6 rounded-full bg-banana-700 px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-banana-800"
      >
        Back to Menu
      </button>
    </div>
  );
}

export default ErrorPage;
