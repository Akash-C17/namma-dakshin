import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  SearchIcon,
  SparklesIcon,
  CalendarIcon,
  LocationMarkerIcon,
  ClockIcon,
  PhoneIcon,
  ChevronRightIcon,
} from "@heroicons/react/outline";
import { images } from "../assets";
import { FoodCard } from "../components";
import { dummyData } from "../utils";
import { useRestaurant } from "../context/RestaurantContext";

function Home() {
  const navigate = useNavigate();
  const { selectedBranch, setSelectedBranch } = useRestaurant();

  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [dietFilter, setDietFilter] = useState("all"); // all | veg | nonveg

  const filteredFood = useMemo(() => {
    return dummyData.foodData.filter((item) => {
      const matchesCategory =
        selectedCategoryId === null || item.menu_id === selectedCategoryId;

      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);

      const matchesDiet =
        dietFilter === "all" ||
        (dietFilter === "veg" && item.isVeg) ||
        (dietFilter === "nonveg" && !item.isVeg);

      return matchesCategory && matchesQuery && matchesDiet;
    });
  }, [selectedCategoryId, searchQuery, dietFilter]);

  const activeCategoryName =
    dummyData.menuData.find((c) => c.id === selectedCategoryId)?.name ||
    "All Authentic Dishes";

  return (
    <div className="space-y-8 pb-24 lg:pb-10">
      {/* Header & Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-banana-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-banana-800">
            <SparklesIcon className="h-3.5 w-3.5 text-turmeric-600" />
            Since 1984 • Five Southern States
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#291d14] sm:text-4xl">
            Namma Dakshin Kitchen
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Freshly fermented stone-ground batters, temple-style sambar, and brass-brewed coffee.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <SearchIcon className="absolute left-4 top-3 h-5 w-5 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dosa, biryani, Kerala, Chettinad..."
            className="w-full rounded-full border border-stone-200 bg-white py-2.5 pl-11 pr-4 text-sm text-[#291d14] shadow-sm outline-none transition focus:border-banana-600 focus:ring-2 focus:ring-banana-600/15"
          />
        </div>
      </div>

      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-banana-900 text-white shadow-xl">
        <img
          src={images.hero_feast}
          alt="Traditional South Indian Banana Leaf Sadhya"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-banana-900 via-banana-900/85 to-transparent" />

        <div className="relative z-10 grid items-center gap-6 p-6 sm:p-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <span className="inline-block rounded-full bg-turmeric-500/20 px-3 py-1 text-xs font-semibold text-turmeric-300 ring-1 ring-turmeric-400/40">
              Use Code DAKSHIN15 • Free Delivery Above ₹499
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold leading-snug sm:text-3xl">
              From Mysore Ghee Roasts to Grand Kerala Banana Leaf Sadhyas
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-banana-100/90">
              Hand-roasted Tellicherry pepper, first-press coconut milk, and heritage Sona Masoori rice cooked fresh to order at our {selectedBranch.city} kitchen.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategoryId(null);
                  document
                    .getElementById("menu-showcase")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="rounded-full bg-turmeric-500 px-5 py-2.5 text-xs font-bold text-[#291d14] shadow-md transition hover:bg-turmeric-400"
              >
                Explore Today's Menu
              </button>
              <button
                type="button"
                onClick={() => navigate("/reservations")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <CalendarIcon className="h-4 w-4 text-turmeric-300" />
                Reserve a Banana Leaf Table
              </button>
            </div>
          </div>

          <div className="hidden justify-end md:col-span-4 md:flex">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-turmeric-300">
                Today's Kitchen Highlight
              </p>
              <p className="mt-1 font-serif text-lg font-bold">
                Grand Banana Leaf Sadhya
              </p>
              <p className="mt-1 text-xs text-banana-100/80">
                14 seasonal curries, sambar, rasam & saffron payasam
              </p>
              <button
                type="button"
                onClick={() => navigate("/food/11")}
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-turmeric-300 hover:text-turmeric-200"
              >
                View Feast Details
                <ChevronRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Category Strip */}
      <section>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[#291d14]">
              Culinary Categories
            </h2>
            <p className="text-xs text-stone-500">
              Tap a category to explore regional specialties
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedCategoryId(null)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedCategoryId === null
                ? "bg-banana-700 text-white shadow-sm"
                : "bg-white text-banana-800 ring-1 ring-stone-200 hover:bg-banana-50"
            }`}
          >
            View All ({dummyData.foodData.length})
          </button>
        </div>

        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {dummyData.menuData.map((category) => {
            const active = selectedCategoryId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  setSelectedCategoryId(active ? null : category.id)
                }
                className={`flex min-w-[140px] shrink-0 flex-col items-center rounded-2xl border p-3.5 text-center transition-all ${
                  active
                    ? "border-banana-700 bg-gradient-to-b from-banana-700 to-banana-800 text-white shadow-md"
                    : "border-stone-200/80 bg-white text-[#291d14] hover:border-turmeric-400 hover:shadow-sm"
                }`}
              >
                <img
                  src={category.menu_image}
                  alt={category.name}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-white/80"
                />
                <span className="mt-2.5 text-xs font-bold leading-tight">
                  {category.name}
                </span>
                <span
                  className={`mt-0.5 text-[10px] ${
                    active ? "text-turmeric-300" : "text-stone-400"
                  }`}
                >
                  {category.tagline}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Dishes Grid */}
      <section id="menu-showcase">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[#291d14]">
              {activeCategoryName}
            </h2>
            <p className="text-xs text-stone-500">
              Showing {filteredFood.length} freshly prepared dishes
            </p>
          </div>

          <div className="flex items-center gap-2">
            {[
              { id: "all", label: "All Dishes" },
              { id: "veg", label: "Pure Veg" },
              { id: "nonveg", label: "Non-Veg" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDietFilter(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  dietFilter === tab.id
                    ? "bg-[#291d14] text-white"
                    : "border border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredFood.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
            <p className="font-serif text-lg font-bold text-[#291d14]">
              No matching South Indian dishes found
            </p>
            <p className="mt-1 text-xs text-stone-500">
              Try clearing your search or switching back to All Dishes.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategoryId(null);
                setDietFilter("all");
              }}
              className="mt-4 rounded-full bg-banana-700 px-4 py-2 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFood.map((item) => (
              <FoodCard key={item.id} foodItem={item} />
            ))}
          </div>
        )}
      </section>

      {/* Our Flagship Kitchens */}
      <section className="rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-turmeric-700">
              Dine With Us
            </p>
            <h2 className="font-display text-xl font-bold text-[#291d14]">
              Our South Indian Flagship Kitchens
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate("/reservations")}
            className="text-xs font-bold text-banana-700 hover:underline"
          >
            Book a Table →
          </button>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {dummyData.branchesData.map((branch) => {
            const isCurrent = selectedBranch.id === branch.id;
            return (
              <div
                key={branch.id}
                onClick={() => setSelectedBranch(branch)}
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  isCurrent
                    ? "border-banana-600 bg-banana-50/70"
                    : "border-stone-200 bg-ivory/60 hover:border-turmeric-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 font-serif text-base font-bold text-[#291d14]">
                    <LocationMarkerIcon className="h-4 w-4 text-banana-700" />
                    {branch.city}
                  </span>
                  {isCurrent ? (
                    <span className="rounded-full bg-banana-700 px-2 py-0.5 text-[10px] font-bold text-white">
                      Active
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-xs font-semibold text-turmeric-700">
                  {branch.area}
                </p>
                <p className="mt-1.5 text-xs text-stone-500">{branch.address}</p>
                <div className="mt-3 space-y-1 text-[11px] text-stone-600">
                  <p className="flex items-center gap-1.5">
                    <ClockIcon className="h-3.5 w-3.5 text-stone-400" />
                    {branch.hours}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <PhoneIcon className="h-3.5 w-3.5 text-stone-400" />
                    {branch.phone}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Home;
