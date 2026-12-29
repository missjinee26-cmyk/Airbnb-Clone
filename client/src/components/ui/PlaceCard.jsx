import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PlaceCard = ({ place }) => {
  const { _id: placeId, photos, address, title, price } = place;
  const formattedPrice = price.toLocaleString('en-IN');
  const [imageError, setImageError] = useState(false);
  const fallbackImage = 'https://via.placeholder.com/400x300/cccccc/666666?text=No+Image';

  return (
    <Link to={`/place/${placeId}`} className="m-4 flex flex-col md:m-2 xl:m-0">
      <div className="card">
        {photos?.[0] && (
          <img
            src={`${photos?.[0]}`}
            alt={title}
            className="h-4/5 w-full rounded-xl object-cover"
            onError={() => setImageError(true)}
          />
        )}
        {imageError && (
          <img
            src={fallbackImage}
            alt="No image available"
            className="h-4/5 w-full rounded-xl object-cover bg-gray-200"
          />
        )}
        <h2 className="truncate font-bold">{address}</h2>
        <h3 className="truncate text-sm text-gray-500">{title}</h3>
        <div className="mt-1">
          <span className="font-semibold">₹{formattedPrice} </span>
          per night
        </div>
      </div>
    </Link>
  );
};

export default PlaceCard;
