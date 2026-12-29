import { usePlaces } from '@/hooks';
import Spinner from '@/components/ui/Spinner';
import PlaceCard from '@/components/ui/PlaceCard';

const samplePlaces = [
    {
        _id: '1',
        title: 'Cozy Apartment in Connaught Place',
        address: 'Connaught Place, New Delhi',
        price: 2500,
        maxGuests: 4,
        photos: [
            'https://images.unsplash.com/photo-1502672260266-1c1ef1d6f3f6?w=800&q=80',
            'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
        ],
        description: 'Beautiful apartment in the heart of Delhi with city views.',
        perks: ['WiFi', 'Kitchen', 'Washer'],
    },
    {
        _id: '2',
        title: 'Modern Sea View Apartment',
        address: 'Marine Drive, Mumbai',
        price: 3500,
        maxGuests: 2,
        photos: [
            'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
            'https://images.unsplash.com/photo-1502672260266-1c1ef1d6f3f6?w=800&q=80',
        ],
        description: 'Stylish apartment with Arabian Sea views.',
        perks: ['WiFi', 'Pool', 'Gym'],
    },
    {
        _id: '3',
        title: 'Beachfront Villa Goa',
        address: 'Baga Beach, Goa',
        price: 4500,
        maxGuests: 6,
        photos: [
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
        ],
        description: 'Relaxing villa steps from the beach with ocean breeze.',
        perks: ['Beach access', 'Parking', 'Patio'],
    },
    {
        _id: '4',
        title: 'Hillside Cottage',
        address: 'MG Road, Shimla',
        price: 3000,
        maxGuests: 8,
        photos: [
            'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
            'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
        ],
        description: 'Cozy cottage in the hills perfect for a group getaway.',
        perks: ['Fireplace', 'Mountain view', 'Hiking'],
    },
    {
        _id: '5',
        title: 'Luxury Penthouse',
        address: 'Bandra West, Mumbai',
        price: 8000,
        maxGuests: 4,
        photos: [
            'https://images.unsplash.com/photo-1502672260266-1c1ef1d6f3f6?w=800&q=80',
            'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
        ],
        description: 'Elegant penthouse with premium amenities and skyline views.',
        perks: ['Concierge', 'Rooftop', 'Spa'],
    },
    {
        _id: '6',
        title: 'Heritage Palace Stay',
        address: 'Hawa Mahal Road, Jaipur',
        price: 5000,
        maxGuests: 5,
        photos: [
            'https://images.unsplash.com/photo-1502672260266-1c1ef1d6f3f6?w=800&q=80',
            'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
        ],
        description: 'Charming heritage property with Rajasthani architecture.',
        perks: ['WiFi', 'Garden', 'Patio'],
    },
];

const IndexPage = () => {
  const allPlaces = usePlaces();
  const { places, loading } = allPlaces;

  if (loading) {
    return <Spinner />;
  }

  const displayPlaces = (places.length > 0 ? places : samplePlaces).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gray-50 py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-50" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Find your perfect stay
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover unique homes, apartments, and experiences across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center w-full max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search destinations in India..."
              className="flex-1 px-5 py-4 rounded-2xl text-gray-900 shadow-sm border border-gray-200 focus:ring-2 focus:ring-primary focus:outline-none text-base"
            />
            <button className="px-8 py-4 bg-[#f5385d] text-white rounded-2xl font-bold text-base hover:bg-[#e02e4c] transition-all shadow-[0_0_20px_rgba(245,56,93,0.5)] hover:shadow-[0_0_30px_rgba(245,56,93,0.7)] whitespace-nowrap">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Places Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Places to stay in India</h2>
            <a href="/account/places/new" className="text-[#f5385d] font-medium hover:underline">
              List your place →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayPlaces.map((place) => (
              <PlaceCard key={place._id} place={place} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndexPage;
