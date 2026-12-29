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
              <li><a href="#" className="text-gray-600 hover:text-[#f5385d] hover:underline transition">Trust & Safety</a></li>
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
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.89 4.388 10.756 10.125 11.854v-7.917h-3.114v3.782h4.717v-3.465c0-2.477 1.431-3.952 3.63-3.952 1.06 0 2.128.182 2.538.228v-3.076c-1.292-.236-2.607-.495-4.027-.495-3.508 0-5.339 2.244-5.339 5.085v2.819H7.658v-3.816c0-2.177 1.06-3.472 2.72-3.472 1.485 0 2.547.708 2.729.818l1.017.492h3.128l-0.485 3.432h-2.64v3.782h4.872v7.917c-5.737-1.098-10.125-5.965-10.125-11.855 0-1.842.382-3.58 1.029-5.133q0.034-0.088 0.067-0.175a12 12 0 0 1 0.3-0.629q0.078-0.157 0.162-0.31q0.108-0.205 0.226-0.403q0.116-0.195 0.244-0.381q0.133-0.192 0.278-0.372q0.141-0.176 0.291-0.344q0.157-0.175 0.323-0.339q0.164-0.161 0.336-0.313q0.18-0.159 0.368-0.307q0.187-0.148 0.382-0.286q0.195-0.137 0.397-0.265q0.202-0.128 0.411-0.247q0.209-0.118 0.423-0.227q0.215-0.108 0.432-0.208q0.219-0.099 0.44-0.19q0.221-0.09 0.446-0.172q0.224-0.081 0.451-0.154q0.228-0.072 0.458-0.137q0.232-0.062 0.468-0.125q0.237-0.053 0.475-0.114q0.241-0.044 0.483-0.104q0.245-0.034 0.491-0.096q0.25-0.025 0.501-0.076q0.253-0.015 0.508-0.056q0.256-0.006 0.514-0.016c1.373 0 2.748 0.43 3.996 1.279a12 12 0 0 1 3.527 3.241c0.951 1.168 1.527 2.652 1.527 4.326 0 2.949-2.228 5.407-5.34 5.848v-3.649h-3.078v3.749h4.902v7.848c-5.485-1.177-9.747-5.948-9.747-11.631 0-1.696.256-3.324 0.72-4.803a12 12 0 0 1 1.64-2.85q0.23-0.492 0.506-0.97q0.179-0.304 0.373-0.601q0.198-0.302 0.414-0.596q0.213-0.288 0.438-0.567q0.226-0.276 0.463-0.543q0.238-0.266 0.485-0.524q0.248-0.256 0.502-0.504q0.254-0.246 0.516-0.486q0.261-0.236 0.529-0.467q0.267-0.226 0.54-0.445q0.272-0.216 0.551-0.426q0.278-0.206 0.561-0.405q0.283-0.196 0.57-0.384q0.286-0.186 0.577-0.364q0.29-0.176 0.585-0.343q0.293-0.166 0.59-0.323q0.297-0.155 0.601-0.302q0.299-0.144 0.605-0.281q0.302-0.133 0.609-0.26q0.304-0.122 0.614-0.24q0.306-0.11 0.617-0.219q0.308-0.099 0.619-0.198q0.31-0.088 0.619-0.176q0.311-0.076 0.62-0.154q0.311-0.064 0.619-0.131q0.31-0.052 0.616-0.108q0.308-0.04 0.614-0.079q0.306-0.028 0.61-0.056q0.304-0.016 0.607-0.028q0.301-0.01 0.601-0.01c1.563 0 3.057 0.501 4.389 1.439a12 12 0 0 1 3.86 3.547c1.039 1.274 1.661 2.886 1.661 4.727c0 3.246-2.448 5.945-5.876 6.453a12 12 0 0 1 3.032 0.451c6.627 0 12-5.373 12-12 0-6.626-5.373-12.001-12-12.001"/></svg>
              </svg>
            </a>
            <a href="#" className="text-gray-600 hover:text-[#f5385d] transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-1.357-.262-2.73-1.17-2.73-5.25 0-1.158.41-2.193 1.195-2.956-.137-.312-.54-1.532.12-3.184 0 0 1.008-.322 3.302 1.23.96-.267 2.01-.399 3.077-.399 1.077 0 2.185.133 3.213.544 1.273-1.066 2.862-1.702 4.549-1.702 3.196 0 5.815 1.584 5.815 4.59 0 3.23-1.955 4.725-4.08 4.996.324.314.606.934.606 1.922 0 1.412-.95 2.557-2.243 2.557-.567 0-1.029-.195-1.424-.55q1.104.327 1.983.69c-1.081-.556-1.826-1.626-1.826-2.978 0-.645.21-1.218.568-1.646-2.702-.27-5.436-1.374-5.436-6.148 0-1.364.469-2.473 1.236-3.267-.129-.276-.248-.582-.248-.925 0-2.086 1.498-3.782 3.344-3.782 1.068 0 2.021.395 2.626 1.034-1.384-.34-2.84-.522-4.327-.522-3.246 0-5.877 2.438-5.877 5.698 0 .459.142.895.315 1.319q-.289 0-.577-.014c2.008.412 3.4 2.348 3.4 4.655 0 3.115-1.97 5.674-4.414 5.925-.423.11-.81.286-1.214.492q-0.273 0.197-0.559 0.349c-0.17 0.094-0.336 0.2-0.511 0.265-0.287 0.108-0.583 0.177-0.886 0.177-0.519 0-1.026-.172-1.493-0.522l-0.629 1.105c0.697 0.814 1.648 1.333 2.721 1.333 0 0-0.216 0.29-0.246 0.295l-0.104 0.019a1 1 0 0 1-0.246-0.098 5 5 0 0 1-0.395-0.182c-0.59-0.348-1.053-0.975-1.349-1.865l-0.185-0.615q-0.021-0.06-0.022-0.061c-0.475-1.573-0.436-3.315-0.436-5.198 0-3.965 2.807-7.193 6.29-7.193 3.136 0 5.765 2.183 5.765 5.206 0 1.223-0.329 2.362-0.922 3.314 2.424-0.241 4.69-1.08 4.69-4.762 0-3.291-2.364-5.97-5.363-5.97-3.344 0-5.994 2.454-5.994 5.407 0 1.696 0.791 3.265 2.028 4.337 0.678-0.252 1.444-0.403 2.273-0.403 1.595 0 2.887 1.293 2.887 2.887 0 1.596-1.292 2.886-2.887 2.886-0.829 0-1.551-0.399-2.076-1.065l-0.625-0.793c0.792-1.177 1.798-2.228 2.946-2.737l0.32-0.143c0.347-0.157 0.704-0.286 1.074-0.399l0.139-0.044a4 4 0 0 1 0.547-0.132q0.297-0.074 0.6-0.131l0.162-0.03q0.318-0.058 0.643-0.104q0.336-0.049 0.679-0.088q0.355-0.04 0.717-0.07q0.373-0.031 0.752-0.052q0.387-0.022 0.777-0.034q0.399-0.012 0.797-0.015c1.034 0 2.052 0.116 3.049 0.345q1.108 0.255 2.17 0.735c0.458 0.209 0.903 0.456 1.34 0.747 0.454 0.304 0.892 0.647 1.323 1.028 0.877 0.781 1.68 1.684 2.375 2.699q0.52 0.76 0.943 1.558c0.168 0.319 0.32 0.642 0.47 0.971q0.223 0.485 0.416 0.984q0.107 0.294 0.201 0.594q0.132 0.421 0.233 0.847q0.055 0.237 0.097 0.475q0.022 0.118 0.037 0.237q0.013 0.119 0.017 0.238c0 2.117-1.551 3.837-3.456 3.837-1.573 0-2.84-1.275-2.84-3.209 0-1.139 0.425-2.167 1.195-2.956 1.455-1.494 3.39-2.326 5.39-2.326 2.003 0 3.842 0.833 5.308 2.099 1.137 0.986 1.949 2.266 2.357 3.681q0.304 1.058 0.304 2.15c0 2.337-1.826 4.282-4.17 4.282"/></svg>
            </a>
          </div>

          <p className="text-sm">&copy; {new Date().getFullYear()} Airbnb Clone, Inc.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
