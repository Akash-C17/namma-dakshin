import React, { useState } from "react";
import { CalendarIcon, CheckCircleIcon, UsersIcon } from "@heroicons/react/outline";
import { dummyData } from "../utils";
import { useRestaurant } from "../context/RestaurantContext";

const TIME_SLOTS = [
  "08:30 AM (Morning Tiffin)",
  "01:00 PM (Banana Leaf Lunch)",
  "04:30 PM (Degree Coffee & Snacks)",
  "07:30 PM (Family Dinner)",
  "09:00 PM (Late Dinner)",
];

function Reservations() {
  const { reservations, addReservation, user, selectedBranch } = useRestaurant();

  const [branch, setBranch] = useState(
    `${selectedBranch.city} — ${selectedBranch.area}`
  );
  const [date, setDate] = useState("2026-05-26");
  const [time, setTime] = useState(TIME_SLOTS[1]);
  const [guests, setGuests] = useState(4);
  const [guestName, setGuestName] = useState(
    `${user.first_name} ${user.last_name}`.trim()
  );
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addReservation({
      branch,
      date,
      time,
      guests: Number(guests),
      guestName: guestName || "Guest",
      notes: notes || "Standard dining table",
    });
    setNotes("");
  };

  return (
    <div className="space-y-8 pb-24 lg:pb-10">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#291d14] sm:text-3xl">
          Reserve a Banana Leaf Table
        </h1>
        <p className="mt-1 text-xs text-stone-500">
          Book traditional courtyard seating for Sadhya lunches, morning tiffins, or family dinners.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm lg:col-span-7"
        >
          <h2 className="font-serif text-lg font-bold text-[#291d14]">
            Table Booking Details
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-stone-600">
                Select Kitchen Branch
              </label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-200 bg-ivory px-3 py-2.5 text-xs font-medium outline-none focus:border-banana-600"
              >
                {dummyData.branchesData.map((b) => {
                  const label = `${b.city} — ${b.area}`;
                  return (
                    <option key={b.id} value={label}>
                      {label}
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-600">
                Guest Name
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-200 bg-ivory px-3 py-2.5 text-xs outline-none focus:border-banana-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-600">
                Date
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-200 bg-ivory px-3 py-2.5 text-xs outline-none focus:border-banana-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-600">
                Number of Guests
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-200 bg-ivory px-3 py-2.5 text-xs outline-none focus:border-banana-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-600">
              Preferred Dining Session
            </label>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-stone-200 bg-ivory px-3 py-2.5 text-xs font-medium outline-none focus:border-banana-600"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-600">
              Special Requests (Optional)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Banana leaf Sadhya thali, Jain / no-garlic preparation, high chair..."
              className="mt-1.5 w-full rounded-xl border border-stone-200 bg-ivory px-3 py-2 text-xs outline-none focus:border-banana-600"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-banana-700 to-banana-600 py-3 text-xs font-bold text-white shadow-md transition hover:from-banana-800 hover:to-banana-700"
          >
            Confirm Table Reservation
          </button>
        </form>

        <div className="space-y-4 lg:col-span-5">
          <h2 className="font-serif text-lg font-bold text-[#291d14]">
            Upcoming Reservations
          </h2>
          {reservations.map((res) => (
            <div
              key={res.id}
              className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-banana-800">
                  {res.id} • {res.branch}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-banana-100 px-2.5 py-0.5 text-[10px] font-bold text-banana-800">
                  <CheckCircleIcon className="h-3 w-3" />
                  {res.status}
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-3 text-xs text-stone-600">
                <span className="inline-flex items-center gap-1">
                  <CalendarIcon className="h-3.5 w-3.5 text-turmeric-600" />
                  {res.date} • {res.time}
                </span>
                <span className="inline-flex items-center gap-1">
                  <UsersIcon className="h-3.5 w-3.5 text-turmeric-600" />
                  {res.guests} Guests ({res.guestName})
                </span>
              </div>
              {res.notes ? (
                <p className="mt-2 rounded-lg bg-ivory px-3 py-1.5 text-[11px] text-stone-500">
                  “{res.notes}”
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Reservations;
