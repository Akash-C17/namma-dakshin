import React from "react";
import { useNavigate } from "react-router-dom";
import { HeartIcon as SolidHeartIcon, PlusIcon, MinusIcon } from "@heroicons/react/solid";
import { HeartIcon as OutlineHeartIcon, ClockIcon } from "@heroicons/react/outline";
import Rating from "./Rating";
import { useRestaurant } from "../context/RestaurantContext";

export function VegBadge({ isVeg }) {
  return (
    <span
      title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      className={`inline-flex h-4 w-4 items-center justify-center rounded-sm border ${
        isVeg ? "border-banana-600" : "border-red-600"
      } bg-white/95`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? "bg-banana-600" : "bg-red-600"
        }`}
      />
    </span>
  );
}

function FoodCard({ foodItem }) {
  const navigate = useNavigate();
  const { cart, favorites, addToCart, updateCartQuantity, toggleFavorite } = useRestaurant();

  const cartItem = cart.find((item) => item.food_id === foodItem.id);
  const isFav = favorites.includes(foodItem.id);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      <div
        onClick={() => navigate(`/food/${foodItem.id}`)}
        className="relative h-44 w-full cursor-pointer overflow-hidden bg-stone-100"
      >
        <img
          src={foodItem.food_image}
          alt={foodItem.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <VegBadge isVeg={foodItem.isVeg} />
          <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-banana-800 backdrop-blur-sm">
            {foodItem.region}
          </span>
        </div>

        <button
          type="button"
          aria-label={`Favorite ${foodItem.name}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(foodItem.id, foodItem.name);
          }}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-stone-600 shadow-sm transition hover:scale-110"
        >
          {isFav ? (
            <SolidHeartIcon className="h-4 w-4 text-red-500" />
          ) : (
            <OutlineHeartIcon className="h-4 w-4 text-stone-600" />
          )}
        </button>

        {foodItem.bestseller ? (
          <span className="absolute bottom-2.5 left-3 rounded-full bg-turmeric-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow">
            Chef's Special
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3
              onClick={() => navigate(`/food/${foodItem.id}`)}
              className="cursor-pointer font-serif text-base font-bold leading-snug text-[#291d14] transition-colors group-hover:text-banana-700"
            >
              {foodItem.name}
            </h3>
          </div>

          <div className="mt-1.5 flex items-center justify-between">
            <Rating rating={foodItem.rating} reviews={foodItem.reviews} />
            <span className="inline-flex items-center gap-1 text-[11px] text-stone-500">
              <ClockIcon className="h-3.5 w-3.5 text-stone-400" />
              {foodItem.prepTime}
            </span>
          </div>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-stone-500">
            {foodItem.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
          <div>
            <span className="text-xs font-semibold text-turmeric-700">₹</span>
            <span className="text-lg font-extrabold text-[#291d14]">
              {foodItem.price}
            </span>
          </div>

          {cartItem ? (
            <div className="flex items-center gap-2 rounded-full bg-banana-700 px-2 py-1 text-white shadow-sm">
              <button
                type="button"
                aria-label={`Decrease quantity of ${foodItem.name}`}
                onClick={() => updateCartQuantity(foodItem.id, -1)}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
              >
                <MinusIcon className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[16px] text-center text-xs font-bold">
                {cartItem.quantity}
              </span>
              <button
                type="button"
                aria-label={`Increase quantity of ${foodItem.name}`}
                onClick={() => updateCartQuantity(foodItem.id, 1)}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
              >
                <PlusIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(foodItem)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-banana-700 to-banana-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:from-banana-800 hover:to-banana-700"
            >
              <PlusIcon className="h-3.5 w-3.5" />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
