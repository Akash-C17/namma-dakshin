import React from "react";
import { StarIcon as SolidStarIcon } from "@heroicons/react/solid";

function Rating({ rating = 4.8, reviews }) {
  const filledStars = Math.round(rating);

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <SolidStarIcon
            key={star}
            className={`h-3.5 w-3.5 ${
              star <= filledStars ? "text-turmeric-500" : "text-stone-300"
            }`}
          />
        ))}
      </div>
      <span className="text-xs font-semibold text-[#291d14]">{rating.toFixed(1)}</span>
      {reviews ? (
        <span className="text-[11px] text-stone-400">({reviews})</span>
      ) : null}
    </div>
  );
}

export default Rating;
