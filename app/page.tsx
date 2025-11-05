'use client';

import { useState, useEffect, useCallback } from 'react';

interface UserPreferences {
  theme: string;
  language: string;
  notifications: boolean;
}

export default function Home() {
  const [count, setCount] = useState(0);
  const [preferences, setPreferences] = useState<UserPreferences>({
    theme: 'light',
    language: 'en',
    notifications: true,
  });
  const [windowWidth, setWindowWidth] = useState(0);

  // This callback is recreated on every render, causing infinite re-renders
  const handleResize = useCallback(() => {
    setWindowWidth(window.innerWidth);
  }, []);

  // Bug 1: Object in dependency array causes infinite re-renders
  // Bug 2: Event listener not cleaned up (memory leak)
  // Bug 3: State updates in closure can cause stale closures
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', handleResize);
      setWindowWidth(window.innerWidth);
    }

    // Simulate async data fetch that updates preferences
    const fetchPreferences = async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Bug 4: Race condition - if component unmounts, this still tries to update state
      setPreferences(prev => ({
        ...prev,
        theme: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
      }));
    };

    fetchPreferences();

    // Missing cleanup for event listener
    // Missing cleanup for async operation
  }, [preferences, handleResize]); // Bug: preferences object causes infinite loop

  // Bug 5: This effect depends on preferences but also updates it, creating a loop
  useEffect(() => {
    if (preferences.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Bug: This creates another state update cycle
    setPreferences(prev => ({
      ...prev,
      notifications: count > 5 ? true : prev.notifications,
    }));
  }, [preferences, count]); // Bug: dependencies create circular updates

  const incrementCount = () => {
    setCount(prev => prev + 1);
    // Bug 6: Multiple state updates in closure without proper batching consideration
    setPreferences(prev => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {/* Header */}
      <header className="w-full bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center">
              <svg viewBox="0 0 101 14" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="h-6 w-auto text-black">
                <path className="letter-h" d="M14.8545 2.90108H2.96384V0.0326309H0V13.7556H2.96384V10.8708H14.8545V13.7556H17.8183V0.0326309H14.8545V2.91738V2.90108ZM2.96384 8.37722V5.39468H14.8545V8.37722H2.96384Z"></path>
                <path className="letter-u" d="M33.5726 7.13853C33.5726 9.61583 31.826 11.3923 29.4091 11.3923C26.9921 11.3923 25.2456 9.61583 25.2456 7.13853V0H22.2817V7.13853C22.2817 11.0827 25.3161 14 29.4091 14C33.502 14 36.5364 11.0827 36.5364 7.13853V0H33.5726V7.13853Z"></path>
                <path className="letter-m" d="M48.5327 5.7695H48.321L43.6635 0H40.9819V13.7229H43.9458V4.1234H43.9987C43.9987 4.1234 44.2986 5.00349 44.8279 5.65541L46.9096 8.2305H49.8735L51.9552 5.65541C52.4845 5.00349 52.7844 4.1234 52.7844 4.1234H52.8373V13.7229H55.8011V0H53.1196L48.4797 5.7695H48.5327Z"></path>
                <path className="letter-a" d="M65.0635 0L58.9771 13.7229H62.1173L63.3346 10.9849H71.1853L72.4025 13.7229H75.6134L69.5269 0H65.0635ZM64.4284 8.50757L67.11 2.4773H67.4099L70.0915 8.50757H64.446H64.4284Z"></path>
                <path className="letter-i" d="M81.6821 0H78.7183V13.7229H81.6821V0Z"></path>
                <path className="letter-n" d="M98.0362 0V9.46915L88.8271 0H86.1455V13.7229H89.1093V4.25378L98.3184 13.7229H101V0H98.0362Z"></path>
              </svg>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-sm text-gray-800 hover:text-black transition-colors">
                About us
              </a>
              <a href="#" className="text-sm text-gray-800 hover:text-black transition-colors">
                Discover Riyadh
              </a>
              <a href="#" className="text-sm text-gray-800 hover:text-black transition-colors">
                Experience
              </a>
              <a href="#" className="text-sm text-gray-800 hover:text-black transition-colors">
                Media hub
              </a>
              <a href="#" className="text-sm text-gray-800 hover:text-black transition-colors">
                Sfeer
              </a>
            </nav>
            <div className="flex items-center space-x-6">
              <a href="#" className="text-sm text-gray-800 hover:text-black transition-colors">
                Careers
              </a>
              <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center bg-white">
        <div className="relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-medium text-black mb-8">
            Pathway to perfect
          </h1>
          <div className="space-y-4">
            <button 
              onClick={incrementCount}
              className="bg-black text-white px-8 py-4 rounded-sm font-medium hover:bg-gray-900 transition-colors text-sm"
            >
              Count: {count} | Window: {windowWidth}px
            </button>
            <div className="text-sm text-gray-600">
              Theme: {preferences.theme} | Notifications: {preferences.notifications ? 'On' : 'Off'}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
