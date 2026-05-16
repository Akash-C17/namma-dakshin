import React from "react";
import { useNavigate } from "react-router-dom";
import { HeartIcon } from "@heroicons/react/outline";
import { FoodCard } from "../components";
import { dummyData } from "../utils";
import { useRestaurant } from "../context/RestaurantContext";

function Favorites() {
  const navigate = useNavigate();
  const { favorites } = useRestaurant();

  const savedDishes = dummyData.foodData.filter((dish) =>
    favorites.includes(dish.id)
  );

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#291d14] sm:text-3xl">
          Your Saved Favourites
        </h1>
        <p className="mt-1 text-xs text-stone-500">
          Your go-to dosas, sambar bowls, and filter coffee picks ready for one-tap ordering.
        </p>
      </div>

      {savedDishes.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-10 text-center">
          <HeartIcon className="mx-auto h-10 w-10 text-stone-300" />
          <p className="mt-3 font-serif text-lg font-bold text-[#291d14]">
            No favourites saved yet
          </p>
          <p className="mt-1 text-xs text-stone-500">
            Tap the heart icon on any dish to bookmark it here.
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-4 rounded-full bg-banana-700 px-5 py-2.5 text-xs font-bold text-white"
          >
            Explore Menu
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {savedDishes.map((dish) => (
            <FoodCard key={dish.id} foodItem={dish} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
