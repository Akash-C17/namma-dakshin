import React from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBagIcon, LocationMarkerIcon, SparklesIcon } from "@heroicons/react/outline";
import { useRestaurant } from "../context/RestaurantContext";

function NavBar() {
  const navigate = useNavigate();
  const { selectedBranch, setMobileCartOpen, totals } = useRestaurant();

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-stone-200/80 bg-ivory/95 px-4 py-3 backdrop-blur-md xl:hidden">
      <button
        type="button"
        onClick={() => navigate("/")}
        className="flex items-center gap-2.5 text-left"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-banana-800 text-turmeric-400 shadow-sm">
          <SparklesIcon className="h-5 w-5" />
        </span>
        <div>
          <p className="font-serif text-base font-bold leading-none text-[#291d14]">
            Namma Dakshin
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-stone-500">
            <LocationMarkerIcon className="h-3 w-3 text-turmeric-600" />
            {selectedBranch.city}
          </p>
        </div>
      </button>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => navigate("/reservations")}
          className="hidden rounded-full border border-banana-700/30 bg-banana-50 px-3 py-1.5 text-xs font-semibold text-banana-800 sm:inline-flex"
        >
          Book Table
        </button>
        <button
          type="button"
          onClick={() => setMobileCartOpen(true)}
          className="relative inline-flex items-center gap-2 rounded-full bg-banana-800 px-3.5 py-2 text-xs font-semibold text-white shadow-sm"
        >
          <ShoppingBagIcon className="h-4 w-4 text-turmeric-400" />
          <span>Tray ({totals.itemCount})</span>
        </button>
      </div>
    </header>
  );
}

export default NavBar;
