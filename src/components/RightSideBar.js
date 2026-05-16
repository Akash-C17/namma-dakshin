import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BellIcon,
  ChevronRightIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
  TrashIcon,
  XIcon,
  LocationMarkerIcon,
  TagIcon,
} from "@heroicons/react/outline";
import { useRestaurant } from "../context/RestaurantContext";
import dummyData from "../utils/dummyData";

function RightSideBar() {
  const navigate = useNavigate();
  const {
    cart,
    user,
    selectedBranch,
    promoApplied,
    diningMode,
    setDiningMode,
    mobileCartOpen,
    setMobileCartOpen,
    updateCartQuantity,
    removeFromCart,
    applyPromoCode,
    placeOrder,
    totals,
  } = useRestaurant();

  const [promoInput, setPromoInput] = useState("");
  const card = user?.cards?.[0];

  const handleCheckout = () => {
    const placed = placeOrder();
    if (placed) {
      navigate("/orders");
    }
  };

  const panelContent = (
    <div className="flex h-full flex-col justify-between bg-white p-5">
      <div className="overflow-y-auto pr-1">
        {/* Top bar: Notifications + Member Pill */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate("/orders")}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-stone-600 transition hover:bg-banana-50 hover:text-banana-700"
            title="Order updates"
          >
            <BellIcon className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-turmeric-500 text-[10px] font-bold text-white">
              2
            </span>
          </button>

          <div
            onClick={() => navigate("/settings")}
            className="flex cursor-pointer items-center gap-2.5 rounded-full border border-stone-200 bg-ivory py-1 pl-2 pr-3 transition hover:border-banana-600"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-banana-700 text-xs font-bold text-white">
              {user.first_name?.slice(0, 1) || "A"}
            </div>
            <div className="leading-tight">
              <p className="text-xs font-bold text-[#291d14]">{user.first_name}</p>
              <p className="text-[10px] text-banana-700">{user.user_type}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileCartOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 text-stone-600 xl:hidden"
            aria-label="Close order tray"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Dakshin Pay Loyalty Card */}
        <div className="mt-5 rounded-2xl bg-gradient-to-br from-banana-800 via-banana-700 to-emerald-900 p-4 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-turmeric-300">
              {card?.type || "DAKSHIN PAY"}
            </span>
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold">
              {card?.points ?? 0} Spice Pts
            </span>
          </div>

          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-[11px] text-banana-100/80">Wallet Balance</p>
              <p className="text-2xl font-extrabold tracking-tight">
                ₹{(card?.balance ?? 0).toLocaleString("en-IN")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileCartOpen(false);
                navigate("/wallet");
              }}
              className="rounded-full bg-turmeric-500 px-3 py-1 text-[11px] font-bold text-[#291d14] transition hover:bg-turmeric-400"
            >
              Top Up
            </button>
          </div>
          <p className="mt-3 text-[11px] tracking-widest text-banana-100/75">
            {card?.card_number}
          </p>
        </div>

        {/* Branch & Dining Mode */}
        <div className="mt-4 rounded-xl border border-stone-200 bg-ivory p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-banana-800">
              <LocationMarkerIcon className="h-4 w-4 text-turmeric-600" />
              {selectedBranch.city} — {selectedBranch.area}
            </span>
            <button
              type="button"
              onClick={() => {
                setMobileCartOpen(false);
                navigate("/settings");
              }}
              className="text-[11px] font-semibold text-turmeric-700 hover:underline"
            >
              Change
            </button>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-1.5 rounded-lg bg-stone-200/70 p-1">
            {["Delivery", "Dine-In Pickup"].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setDiningMode(mode)}
                className={`rounded-md py-1.5 text-xs font-semibold transition ${
                  diningMode === mode
                    ? "bg-white text-banana-800 shadow-sm"
                    : "text-stone-600 hover:text-[#291d14]"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Order Tray Header */}
        <div className="mt-5 flex items-center justify-between">
          <h2 className="font-serif text-lg font-bold text-[#291d14]">
            Your Order Tray
          </h2>
          <button
            type="button"
            onClick={() => {
              setMobileCartOpen(false);
              navigate("/orders");
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-turmeric-700 hover:text-turmeric-800"
          >
            Past Orders
            <ChevronRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Cart Items */}
        {cart.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-stone-300 bg-ivory p-6 text-center">
            <ShoppingBagIcon className="mx-auto h-8 w-8 text-stone-400" />
            <p className="mt-2 text-xs font-semibold text-stone-600">
              Your banana leaf tray is empty
            </p>
            <p className="mt-1 text-[11px] text-stone-400">
              Add a crisp dosa, biryani, or filter coffee to get started.
            </p>
          </div>
        ) : (
          <div className="mt-3 space-y-2.5">
            {cart.map((item) => (
              <div
                key={item.food_id}
                className="flex items-center justify-between gap-2.5 rounded-xl border border-stone-100 bg-ivory/70 p-2.5"
              >
                <img
                  src={item.food_image}
                  alt={item.name}
                  className="h-12 w-12 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-[#291d14]">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-stone-500">
                    ₹{item.price} × {item.quantity} ={" "}
                    <span className="font-bold text-banana-800">
                      ₹{item.price * item.quantity}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`Decrease ${item.name}`}
                    onClick={() => updateCartQuantity(item.food_id, -1)}
                    className="flex h-6 w-6 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
                  >
                    <MinusIcon className="h-3 w-3" />
                  </button>
                  <span className="w-5 text-center text-xs font-bold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase ${item.name}`}
                    onClick={() => updateCartQuantity(item.food_id, 1)}
                    className="flex h-6 w-6 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
                  >
                    <PlusIcon className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeFromCart(item.food_id)}
                    className="ml-1 text-stone-400 hover:text-red-500"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Totals & Checkout Footer */}
      <div className="mt-4 border-t border-stone-200 pt-4">
        {/* Promo Code */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (promoInput.trim()) applyPromoCode(promoInput);
          }}
          className="mb-3 flex gap-2"
        >
          <div className="relative flex-1">
            <TagIcon className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-stone-400" />
            <input
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder={`Promo (${dummyData.restaurantInfo.promoCode})`}
              className="w-full rounded-xl border border-stone-200 bg-ivory py-1.5 pl-8 pr-2 text-xs outline-none focus:border-banana-600"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-banana-700"
          >
            {promoApplied ? "Applied" : "Apply"}
          </button>
        </form>

        <div className="space-y-1 text-xs text-stone-600">
          <div className="flex justify-between">
            <span>Item Subtotal</span>
            <span>₹{totals.subtotal}</span>
          </div>
          {totals.discount > 0 ? (
            <div className="flex justify-between font-semibold text-banana-700">
              <span>DAKSHIN15 (15% Off)</span>
              <span>-₹{totals.discount}</span>
            </div>
          ) : null}
          <div className="flex justify-between">
            <span>{diningMode === "Delivery" ? "Delivery Fee" : "Pickup Packaging"}</span>
            <span>
              {totals.deliveryFee === 0 ? (
                <span className="font-semibold text-banana-700">FREE</span>
              ) : (
                `₹${totals.deliveryFee}`
              )}
            </span>
          </div>
          <div className="flex justify-between">
            <span>GST (5%)</span>
            <span>₹{totals.gst}</span>
          </div>
          <div className="flex justify-between border-t border-stone-200 pt-2 text-sm font-extrabold text-[#291d14]">
            <span>Total</span>
            <span>₹{totals.grandTotal}</span>
          </div>
        </div>

        <button
          type="button"
          disabled={cart.length === 0}
          onClick={handleCheckout}
          className="mt-4 w-full rounded-2xl bg-gradient-to-r from-turmeric-500 to-turmeric-600 py-3 text-sm font-bold text-[#291d14] shadow-md transition hover:from-turmeric-400 hover:to-turmeric-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Place Order • ₹{totals.grandTotal}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Right Order Panel */}
      <aside className="fixed inset-y-0 right-0 z-20 hidden w-80 border-l border-stone-200 bg-white shadow-sm xl:block">
        {panelContent}
      </aside>

      {/* Mobile / Tablet Slide-over Order Drawer */}
      {mobileCartOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs xl:hidden">
          <div className="h-full w-full max-w-sm shadow-2xl">{panelContent}</div>
        </div>
      ) : null}
    </>
  );
}

export default RightSideBar;
