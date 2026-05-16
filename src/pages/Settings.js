import React, { useState } from "react";
import { LocationMarkerIcon, UserIcon } from "@heroicons/react/outline";
import { dummyData } from "../utils";
import { useRestaurant } from "../context/RestaurantContext";

function Settings() {
  const { user, selectedBranch, setSelectedBranch, updateUserProfile } =
    useRestaurant();

  const [firstName, setFirstName] = useState(user.first_name);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.defaultAddress);

  const handleSave = (e) => {
    e.preventDefault();
    updateUserProfile({
      first_name: firstName,
      phone,
      defaultAddress: address,
    });
  };

  return (
    <div className="space-y-8 pb-24 lg:pb-10">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#291d14] sm:text-3xl">
          Kitchen Branch & Profile
        </h1>
        <p className="mt-1 text-xs text-stone-500">
          Choose your nearest Namma Dakshin kitchen and manage your delivery address.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm lg:col-span-6"
        >
          <div className="flex items-center gap-2">
            <UserIcon className="h-5 w-5 text-banana-700" />
            <h2 className="font-serif text-lg font-bold text-[#291d14]">
              Member Details
            </h2>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-600">
              First Name
            </label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-200 bg-ivory px-3 py-2 text-xs outline-none focus:border-banana-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-600">
              Mobile Number
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-200 bg-ivory px-3 py-2 text-xs outline-none focus:border-banana-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-600">
              Delivery Address
            </label>
            <textarea
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-200 bg-ivory px-3 py-2 text-xs outline-none focus:border-banana-600"
            />
          </div>

          <button
            type="submit"
            className="rounded-full bg-banana-700 px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-banana-800"
          >
            Save Preferences
          </button>
        </form>

        <div className="space-y-3 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm lg:col-span-6">
          <div className="flex items-center gap-2">
            <LocationMarkerIcon className="h-5 w-5 text-turmeric-600" />
            <h2 className="font-serif text-lg font-bold text-[#291d14]">
              Active Kitchen Branch
            </h2>
          </div>

          {dummyData.branchesData.map((branch) => {
            const active = selectedBranch.id === branch.id;
            return (
              <button
                key={branch.id}
                type="button"
                onClick={() => setSelectedBranch(branch)}
                className={`w-full rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-banana-700 bg-banana-50"
                    : "border-stone-200 bg-ivory/60 hover:border-turmeric-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-sm font-bold text-[#291d14]">
                    {branch.city} — {branch.area}
                  </span>
                  {active ? (
                    <span className="rounded-full bg-banana-700 px-2.5 py-0.5 text-[10px] font-bold text-white">
                      Selected
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-xs text-stone-500">{branch.address}</p>
                <p className="mt-1 text-[11px] font-medium text-turmeric-700">
                  Specialty: {branch.specialty}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Settings;
