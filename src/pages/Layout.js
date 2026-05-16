import React from "react";
import { Route, Routes } from "react-router-dom";
import { LeftSideBar, NavBar, RightSideBar } from "../components";
import { ChildRoutes, PrivateRoute } from "../routes";
import { useRestaurant } from "../context/RestaurantContext";

function Layout() {
  const { toast } = useRestaurant();

  return (
    <div className="min-h-screen bg-ivory text-[#291d14]">
      <LeftSideBar />
      <NavBar />

      <main className="px-4 pt-6 sm:px-6 lg:ml-24 xl:mr-80 xl:px-8">
        <div className="mx-auto max-w-6xl">
          <Routes>
            {ChildRoutes.map((route, index) => (
              <Route
                key={index}
                path={route.path}
                element={
                  <PrivateRoute route={route}>
                    <route.element />
                  </PrivateRoute>
                }
              />
            ))}
          </Routes>
        </div>
      </main>

      <RightSideBar />

      {toast ? (
        <div className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#291d14] px-5 py-2.5 text-xs font-semibold text-white shadow-xl lg:bottom-6">
          {toast.message}
        </div>
      ) : null}
    </div>
  );
}

export default Layout;
