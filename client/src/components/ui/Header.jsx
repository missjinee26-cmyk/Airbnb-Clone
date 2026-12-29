import React, { useEffect } from 'react';
import { useContext, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { useAuth } from '@/hooks';
import SearchBar from './SearchBar';
import { Avatar, AvatarImage, AvatarFallback } from '@radix-ui/react-avatar';

export const Header = () => {
  const auth = useAuth();
  const location = useLocation();

  const [showSearchBar, setShowSearchBar] = useState(true);
  const [hasShadow, setHasShadow] = useState(false);

  const { user } = auth;

  const handleScroll = () => {
    const shouldHaveShadow = window.scrollY > 0;
    setHasShadow(shouldHaveShadow);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    // hide searchbar based on url
    if (location.pathname === '/') {
      setShowSearchBar(true);
    } else {
      setShowSearchBar(false);
    }
    // clean up the event listener when the component is unmounted
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [location]);

  return (
    <header
      className={`fixed top-0 z-10 flex w-screen justify-center bg-white py-4 ${
        hasShadow ? 'shadow-md' : ''
      }`}
    >
      <div
        className={`flex ${
          showSearchBar ? 'justify-around' : 'justify-between px-10'
        } w-screen max-w-screen-xl`}
      >
        <a href="/" className="flex items-center gap-1">
          <span className="text-2xl font-bold text-primary tracking-tighter">airbnb</span>
        </a>

        {showSearchBar && <SearchBar />}

        <Link
          to={user ? '/account' : '/login'}
          className="w-50 flex h-full items-center gap-2 rounded-full border border-gray-300 py-2 px-3"
        >
          <svg
            xmlns={'http://www.' + 'w3.org/2000/svg'}
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="hidden h-6 w-6 md:block"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>

          <div className="z-10 h-[35px] w-[35px] overflow-hidden rounded-full">
            {user ? (
              <Avatar>
                {user?.picture ? (
                  <AvatarImage src={user.picture} className="h-full w-full" />
                ) : (
                  <AvatarFallback className="h-full w-full">
                    {user.name.slice(0, 1)}
                  </AvatarFallback>
                )}
              </Avatar>
            ) : (
              <svg
                fill="#858080"
                version="1.1"
                id="Layer_1"
                xmlns={'http://www.' + 'w3.org/2000/svg'}
                xmlnsXlink={'http://www.' + 'w3.org/1999/xlink'}
                viewBox="796 796 200 200"
                enableBackground="new 796 796 200 200"
                xmlSpace="preserve"
                stroke="#858080"
                className="h-8 w-8"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <path d="M896,796c-55.14,0-100,44.86-100,100c0,55.14,44.86,100,100,100s100-44.86,100-100C996,840.86,951.14,796,896,796z M896,826c16.568,0,30,13.432,30,30c0,16.568-13.432,30-30,30s-30-13.432-30-30C866,839.432,879.432,826,896,826z M896,970c-25,0-47.1-12.8-60-32.2c0.3-19.9,40-30.8,60-30.8c19.9,0,59.7,10.9,60,30.8C943.1,957.2,921,970,896,970z" />
                </g>
              </svg>
            )}
          </div>

          {user ? (
              <div className="hidden md:block">{user.name}</div>
          ) : (
              <div className="hidden md:block">Login / Sign up</div>
          )}
        </Link>
      </div>
    </header>
  );
};