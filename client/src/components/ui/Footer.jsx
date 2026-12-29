import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8 md:px-6 lg:px-8">
        {/* Airbnb logo and links */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl font-bold text-gray-900 tracking-tighter">airbnb</span>
          </div>
          <p className="text-sm text-gray-600 max-w-sm">
            Airbnb Clone — A place to stay, anywhere in India.
          </p>
        </div>

        {/* Footer columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Homes</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Experiences</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Online Experiences</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Flexible Stays</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Hosting</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Host your home</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">AirCover for Hosts</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Hosting resources</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Community forum</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Community</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Accessibility</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Anti-discrimination</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Safety Center</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Trust &amp; Safety</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">About</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Newsroom</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Careers</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Investors</a></li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-200 mb-8" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <span className="cursor-pointer text-sm font-medium decoration-1 underline-offset-1 hover:underline">English (IN)</span>
            </div>
            <span className="cursor-pointer text-sm font-medium decoration-1 underline-offset-1 hover:underline">₹ INR</span>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#f5385d] transition">Privacy</a>
            <a href="#" className="hover:text-[#f5385d] transition">Terms</a>
            <a href="#" className="hover:text-[#f5385d] transition">Sitemap</a>
            <a href="#" className="hover:text-[#f5385d] transition">Company details</a>
          </div>

          <div className="flex gap-3">
            <a href="#" className="text-gray-600 hover:text-[#f5385d] transition">
              <span className="text-2xl">📘</span>
            </a>
            <a href="#" className="text-gray-600 hover:text-[#f5385d] transition">
              <span className="text-2xl">🐦</span>
            </a>
            <a href="#" className="text-gray-600 hover:text-[#f5385d] transition">
              <span className="text-2xl">📸</span>
            </a>
          </div>

          <p className="text-sm">&copy; {new Date().getFullYear()} Airbnb Clone, Inc.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
