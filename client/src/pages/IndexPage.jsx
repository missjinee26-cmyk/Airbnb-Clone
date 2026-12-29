import { usePlaces } from '@/hooks';
import Spinner from '@/components/ui/Spinner';
import PlaceCard from '@/components/ui/PlaceCard';
import heroImg from '@/assets/hero.png';
import reactLogo from '@/assets/react.svg';
import viteLogo from '@/assets/vite.svg';

const IndexPage = () => {
  const allPlaces = usePlaces();
  const { places, loading } = allPlaces;

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gray-50 py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="flex justify-between items-center max-w-md mx-auto mb-8">
            <span className="text-3xl font-bold text-gray-900 tracking-tighter">airbnb</span>
            <div className="flex items-center gap-2">
              <img src={viteLogo} className="h-6 w-6" alt="Vite" />
              <img src={reactLogo} className="h-6 w-6" alt="React" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Find your perfect stay
          </h1>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
            Discover unique homes, apartments, and experiences around the world.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <input
              type="text"
              placeholder="Search destinations..."
              className="px-4 py-3 rounded-xl text-gray-900 shadow-sm border border-gray-200 focus:ring-2 focus:ring-primary focus:outline-none w-full sm:w-96"
            />
            <button className="px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Places Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Places to stay</h2>
            <a href="/account/places/new" className="text-primary font-medium hover:underline">
              List your place →
            </a>
          </div>

          {places.length > 0 ? (
            <div className="grid grid-cols-1 justify-items-center py-32 px-4 md:grid-cols-2 md:gap-0 lg:grid-cols-3 lg:gap-2 xl:grid-cols-4 xl:gap-10">
              {places.map((place) => <PlaceCard place={place} key={place._id} />)}
            </div>
          ) : (
            <div className="text-center py-20">
              <img src={heroImg} className="mx-auto mb-6" alt="Hero" width="400" />
              <h2 className="text-3xl font-semibold text-gray-900 mb-4">
                Result not found!
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
                Sorry, we couldn't find any places. Add your first listing to get started!
              </p>
              <button className="px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition">
                <a href="/account/places/new" className="text-white">
                  Add your first place
                </a>
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default IndexPage;
