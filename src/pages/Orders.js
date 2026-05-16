import React from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircleIcon,
  ClockIcon,
  LocationMarkerIcon,
  RefreshIcon,
} from "@heroicons/react/outline";
import { useRestaurant } from "../context/RestaurantContext";
import { dummyData } from "../utils";

function Orders() {
  const navigate = useNavigate();
  const { orders, addToCart } = useRestaurant();

  const handleReorder = (order) => {
    order.items.forEach((item) => {
      const match = dummyData.foodData.find((f) => f.name === item.name);
      if (match) {
        addToCart(match, item.quantity);
      }
    });
  };

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#291d14] sm:text-3xl">
            Orders & Kitchen Tracker
          </h1>
          <p className="mt-1 text-xs text-stone-500">
            Track live preparation or reorder your favourite South Indian tiffin & meals.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="self-start rounded-full bg-banana-700 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-banana-800"
        >
          Browse Menu
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-10 text-center">
          <p className="font-serif text-lg font-bold text-[#291d14]">
            No orders placed yet
          </p>
          <p className="mt-1 text-xs text-stone-500">
            Head back to the menu to order fresh dosas, idlis, or biryani.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order, index) => {
            const isActive = order.status !== "Delivered";
            return (
              <div
                key={order.id}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-serif text-lg font-bold text-[#291d14]">
                        Order #{order.id}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[11px] font-bold ${
                          isActive
                            ? "bg-turmeric-100 text-turmeric-700"
                            : "bg-banana-100 text-banana-800"
                        }`}
                      >
                        {isActive ? (
                          <ClockIcon className="h-3.5 w-3.5" />
                        ) : (
                          <CheckCircleIcon className="h-3.5 w-3.5" />
                        )}
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-1 flex flex-wrap items-center gap-3 text-xs text-stone-500">
                      <span>{order.date}</span>
                      <span className="inline-flex items-center gap-1">
                        <LocationMarkerIcon className="h-3.5 w-3.5 text-turmeric-600" />
                        {order.branch}
                      </span>
                      <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-semibold text-stone-600">
                        {order.mode}
                      </span>
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-stone-400">Order Total</p>
                    <p className="text-xl font-extrabold text-[#291d14]">
                      ₹{order.total}
                    </p>
                  </div>
                </div>

                {index === 0 && isActive ? (
                  <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-ivory p-3 text-center text-[11px] font-semibold">
                    <div className="rounded-lg bg-banana-700 py-1.5 text-white">
                      1. Confirmed
                    </div>
                    <div className="rounded-lg bg-turmeric-500 py-1.5 text-[#291d14]">
                      2. Tempering & Cooking
                    </div>
                    <div className="rounded-lg bg-stone-200 py-1.5 text-stone-500">
                      3. {order.mode === "Delivery" ? "At Your Door" : "Ready at Counter"}
                    </div>
                  </div>
                ) : null}

                <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <ul className="space-y-1 text-xs text-stone-600">
                    {order.items.map((item, idx) => (
                      <li key={idx}>
                        <span className="font-bold text-[#291d14]">
                          {item.quantity}×
                        </span>{" "}
                        {item.name} — ₹{item.price * item.quantity}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handleReorder(order)}
                    className="inline-flex items-center gap-1.5 self-start rounded-full border border-banana-700 px-4 py-2 text-xs font-bold text-banana-800 transition hover:bg-banana-50 sm:self-center"
                  >
                    <RefreshIcon className="h-4 w-4" />
                    Reorder Items
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Orders;
