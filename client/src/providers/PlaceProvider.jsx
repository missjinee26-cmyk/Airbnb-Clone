import { PlaceContext, useProvidePlaces } from '@/hooks';

export const PlaceProvider = ({ children }) => {
  const allPlaces = useProvidePlaces();

  return (
    <PlaceContext.Provider value={allPlaces}>{children}</PlaceContext.Provider>
  );
};
