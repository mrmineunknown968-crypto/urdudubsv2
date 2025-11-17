import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { websiteContent } from '../constants/content';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { name: 'Services', hash: '#services' },
    { name: 'How It Works', hash: '#how-it-works' },
    { name: 'Demos', hash: '#demos' },
    { name: 'About', hash: '#about' },
    { name: 'Blog', path: '/blog' },
  ];

  const handleNavClick = (hash: string) => {
    setIsOpen(false);
    if (location.pathname === '/') {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/' + hash);
    }
  };

  const AuthButtons: React.FC<{isMobile?: boolean}> = ({ isMobile = false }) => {
    const baseClasses = isMobile ? "block px-3 py-2 rounded-md text-base font-medium" : "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300";
    const primaryButtonClasses = isMobile ? "bg-gray-800 text-white block w-full text-center my-2" : "bg-gray-800 text-white hover:bg-gray-700 shadow-sm font-bold";
    const secondaryButtonClasses = isMobile ? "text-gray-600 hover:bg-gray-700 hover:text-white" : "text-gray-600 hover:text-gray-900";

    if (currentUser?.role === 'admin') {
      return (
         <div className={`flex ${isMobile ? 'flex-col space-y-2' : 'items-center space-x-4'}`}>
           <Link to="/admin" className={`${baseClasses} ${secondaryButtonClasses}`} onClick={() => setIsOpen(false)}>Admin Panel</Link>
           <button onClick={handleLogout} className={`${baseClasses} ${primaryButtonClasses}`}>Logout</button>
        </div>
      );
    }
    return (
       <div className={`flex ${isMobile ? 'flex-col space-y-2' : 'items-center space-x-2'}`}>
         <Link to="/login" className={`${baseClasses} ${secondaryButtonClasses}`} onClick={() => setIsOpen(false)}>Login</Link>
         <Link to="/register" className={`${baseClasses} ${primaryButtonClasses}`} onClick={() => setIsOpen(false)}>Register</Link>
      </div>
    );
  };
  

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
             <Link to="/" className="block" aria-label="Homepage">
                {websiteContent.logoUrl ? (
                    <img src={websiteContent.logoUrl} alt={websiteContent.siteName} className="h-10 w-auto" />
                ) : (
                    <span className="text-2xl font-bold text-gray-900">{websiteContent.siteName}</span>
                )}
             </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              {navLinks.map((link) => {
                if(link.path) {
                    return (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300"
                        >
                            {link.name}
                        </Link>
                    )
                }
                return (
                  <a
                    key={link.name}
                    href={link.hash}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.hash); }}
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                );
              })}
              <div className="w-px h-6 bg-gray-200 mx-2"></div>
              <AuthButtons />
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => {
                 if(link.path) {
                    return (
                        <Link
                            key={link.name}
                            to={link.path}
                             onClick={() => setIsOpen(false)}
                            className="text-gray-600 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                        >
                            {link.name}
                        </Link>
                    )
                }
              return (
                <a
                  key={link.name}
                  href={link.hash}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.hash); }}
                  className="text-gray-600 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                >
                  {link.name}
                </a>
              );
            })}
             <div className="border-t border-gray-200 my-3"></div>
             <AuthButtons isMobile={true}/>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
