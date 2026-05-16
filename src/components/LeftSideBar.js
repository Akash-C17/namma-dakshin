import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LogoutIcon, SparklesIcon } from "@heroicons/react/outline";
import { LeftBarRoutes } from "../routes";
import { useRestaurant } from "../context/RestaurantContext";

export default function LeftSideBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, toggleAuth, favorites, totals } = useRestaurant();

  const isActive = (route) => {
    if (route === "/") return location.pathname === "/";
    return location.pathname.startsWith(route);
  };

  return (
    <>
      {/* Desktop Left Navigation Rail */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-24 flex-col items-center justify-between border-r border-banana-800/20 bg-banana-800 py-6 text-white shadow-xl lg:flex">
        <div className="flex flex-col items-center gap-6">
          <button
            type="button"
            onClick={() => navigate("/")}
            title="Namma Dakshin"
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-turmeric-400 to-turmeric-600 text-[#291d14] shadow-md transition hover:scale-105"
          >
            <SparklesIcon className="h-6 w-6" />
          </button>

          <nav className="flex flex-col items-center gap-2.5">
            {LeftBarRoutes.map((item) => {
              const active = isActive(item.route);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.route)}
                  title={item.name}
                  className={`group relative flex h-12 w-16 flex-col items-center justify-center rounded-2xl transition-all ${
                    active
                      ? "bg-turmeric-500 text-[#291d14] shadow-md"
                      : "text-banana-100/80 hover:bg-banana-700/80 hover:text-white"
                  }`}
                >
                  {item.icon}
                  <span className="mt-0.5 text-[10px] font-semibold tracking-tight">
                    {item.name}
                  </span>
                  {item.route === "/orders" && totals.itemCount > 0 ? (
                    <span className="absolute right-2 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                      {totals.itemCount}
                    </span>
                  ) : null}
                  {item.route === "/favorite" && favorites.length > 0 ? (
                    <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full bg-turmeric-400" />
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={() => {
            if (user.authenticated) {
              toggleAuth();
            } else {
              navigate("/login");
            }
          }}
          title={user.authenticated ? "Sign Out" : "Sign In"}
          className="flex h-12 w-16 flex-col items-center justify-center rounded-2xl text-banana-100/80 transition hover:bg-banana-700 hover:text-white"
        >
          <LogoutIcon className="h-5 w-5" />
          <span className="mt-0.5 text-[10px] font-medium">
            {user.authenticated ? "Sign Out" : "Sign In"}
          </span>
        </button>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-stone-200 bg-white/95 px-2 py-2 backdrop-blur-md lg:hidden">
        {LeftBarRoutes.slice(0, 5).map((item) => {
          const active = isActive(item.route);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.route)}
              className={`relative flex flex-col items-center rounded-xl px-3 py-1.5 text-[11px] font-semibold transition ${
                active ? "text-banana-700" : "text-stone-500"
              }`}
            >
              {item.icon}
              <span className="mt-0.5">{item.name}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
