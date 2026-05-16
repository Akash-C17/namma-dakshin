import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeftIcon,
  ClockIcon,
  FireIcon,
  HeartIcon as OutlineHeartIcon,
} from "@heroicons/react/outline";
import {
  HeartIcon as SolidHeartIcon,
  MinusIcon,
  PlusIcon,
} from "@heroicons/react/solid";
import { dummyData } from "../utils";
import { FoodCard, Rating, VegBadge } from "../components";
import { useRestaurant } from "../context/RestaurantContext";

export default function FoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { favorites, addToCart, toggleFavorite } = useRestaurant();
  const [qty, setQty] = useState(1);

  const dish =
    dummyData.foodData.find((item) => item.id === Number(id)) ||
    dummyData.foodData[0];

  const isFav = favorites.includes(dish.id);
  const category = dummyData.menuData.find((m) => m.id === dish.menu_id);
  const related = dummyData.foodData
    .filter((item) => item.id !== dish.id && (item.menu_id === dish.menu_id || item.bestseller))
    .slice(0, 3);

  return (
    <div className="space-y-8 pb-24 lg:pb-10">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-[#291d14] shadow-sm transition hover:bg-stone-50"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to Menu
      </button>

      <div className="grid gap-8 overflow-hidden rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-2xl lg:col-span-5">
          <img
            src={dish.food_image}
            alt={dish.name}
            className="h-72 w-full object-cover lg:h-full"
          />
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-banana-800 shadow">
            {dish.region} Specialty
          </span>
        </div>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <VegBadge isVeg={dish.isVeg} />
                  <span className="text-xs font-semibold uppercase tracking-wider text-turmeric-700">
                    {category?.name}
                  </span>
                </div>
                <h1 className="mt-2 font-display text-2xl font-bold text-[#291d14] sm:text-3xl">
                  {dish.name}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => toggleFavorite(dish.id, dish.name)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-ivory transition hover:scale-105"
                aria-label="Toggle favorite"
              >
                {isFav ? (
                  <SolidHeartIcon className="h-5 w-5 text-red-500" />
                ) : (
                  <OutlineHeartIcon className="h-5 w-5 text-stone-500" />
                )}
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <Rating rating={dish.rating} reviews={dish.reviews} />
              <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
                <ClockIcon className="h-3.5 w-3.5 text-banana-700" />
                {dish.prepTime}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
                <FireIcon className="h-3.5 w-3.5 text-turmeric-600" />
                Spice: {dish.spiceLevel}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              {dish.description}
            </p>

            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Key Ingredients & Accompaniments
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {dish.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-full border border-banana-600/20 bg-banana-50 px-3 py-1 text-xs font-medium text-banana-800"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-5">
            <div>
              <p className="text-xs text-stone-400">Price per portion</p>
              <p className="text-2xl font-extrabold text-[#291d14]">
                ₹{dish.price}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3 rounded-full border border-stone-200 bg-ivory px-3 py-1.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#291d14] shadow-sm"
                >
                  <MinusIcon className="h-3.5 w-3.5" />
                </button>
                <span className="w-5 text-center text-sm font-bold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#291d14] shadow-sm"
                >
                  <PlusIcon className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(dish, qty)}
                className="rounded-full bg-gradient-to-r from-banana-700 to-banana-600 px-6 py-3 text-xs font-bold text-white shadow-md transition hover:from-banana-800 hover:to-banana-700"
              >
                Add to Order • ₹{dish.price * qty}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pairs Well With */}
      <section>
        <h2 className="font-display text-xl font-bold text-[#291d14]">
          Pairs Well With
        </h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <FoodCard key={item.id} foodItem={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
