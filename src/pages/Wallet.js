import React from "react";
import { CashIcon, SparklesIcon, TagIcon } from "@heroicons/react/outline";
import { useRestaurant } from "../context/RestaurantContext";

function Wallet() {
  const { user, walletTransactions, topUpWallet, applyPromoCode } = useRestaurant();
  const card = user.cards[0];

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#291d14] sm:text-3xl">
          Dakshin Pay & Rewards
        </h1>
        <p className="mt-1 text-xs text-stone-500">
          Manage your dining balance, earn Spice Points, and redeem club vouchers.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-3xl bg-gradient-to-br from-banana-900 via-banana-800 to-emerald-900 p-6 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-turmeric-300">
                {card.type}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                <SparklesIcon className="h-3.5 w-3.5 text-turmeric-300" />
                {card.points} Spice Points
              </span>
            </div>

            <p className="mt-6 text-xs text-banana-100/80">Available Dining Balance</p>
            <p className="mt-1 text-3xl font-extrabold">
              ₹{card.balance.toLocaleString("en-IN")}
            </p>

            <div className="mt-6 flex items-center justify-between text-xs text-banana-100/80">
              <span>{card.holder_name}</span>
              <span>{card.card_number}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Instant Top-Up
            </p>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {[500, 1000, 2000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => topUpWallet(amt)}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-banana-600/30 bg-banana-50 py-2.5 text-xs font-bold text-banana-800 transition hover:bg-banana-700 hover:text-white"
                >
                  <CashIcon className="h-4 w-4" />+ ₹{amt}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-turmeric-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-bold text-turmeric-700">
                  <TagIcon className="h-4 w-4" />
                  DAKSHIN15 Voucher
                </p>
                <p className="mt-0.5 text-[11px] text-stone-600">
                  15% off on orders of ₹499 or more + free delivery.
                </p>
              </div>
              <button
                type="button"
                onClick={() => applyPromoCode("DAKSHIN15")}
                className="shrink-0 rounded-full bg-turmeric-500 px-3.5 py-1.5 text-xs font-bold text-[#291d14]"
              >
                Apply to Tray
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm lg:col-span-6">
          <h2 className="font-serif text-lg font-bold text-[#291d14]">
            Recent Transactions
          </h2>
          <div className="mt-4 divide-y divide-stone-100">
            {walletTransactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between py-3 text-xs"
              >
                <div>
                  <p className="font-bold text-[#291d14]">{tx.title}</p>
                  <p className="text-[11px] text-stone-400">
                    {tx.id} • {tx.date}
                  </p>
                </div>
                <span
                  className={`font-extrabold ${
                    tx.type === "credit" ? "text-banana-700" : "text-stone-700"
                  }`}
                >
                  {tx.type === "credit" ? `+₹${tx.amount}` : `-₹${Math.abs(tx.amount)}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Wallet;
