import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PlaceCard = ({ place }) => {
  const { _id: placeId, photos, address, title, price } = place;
  const formattedPrice = price.toLocaleString('en-IN');
  const [imageError, setImageError] = useState(false);
  const fallbackImage = 'https://via.placeholder.com/400x300/cccccc/666666?text=No+Image';

  return (
    <Link to={`/place/${placeId}`} className="m-4 flex flex-col md:m-2 xl:m-0 group">
      <div className="card">
        {photos?.[0] && (
          <img
            src={`${photos?.[0]}`}
            alt={title}
            className="h-48 w-full rounded-xl object-cover"
            onError={() => setImageError(true)}
          />
        )}
        {imageError && (
          <img
            src={fallbackImage}
            alt="No image available"
            className="h-48 w-full rounded-xl object-cover bg-gray-200"
          />
        )}
        <div className="mt-3 px-1">
          <h2 className="text-sm font-bold text-gray-900 leading-tight line-clamp-1">{address}</h2>
          <h3 className="text-xs font-medium text-gray-500 leading-tight line-clamp-1 mt-0.5">{title}</h3>
          <div className="mt-2">
            <span className="font-semibold text-gray-900">₹{formattedPrice} </span>
            <span className="text-sm text-gray-500">per night</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PlaceCard;
