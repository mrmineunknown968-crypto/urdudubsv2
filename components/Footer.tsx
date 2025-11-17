import React from 'react';
import { Link } from 'react-router-dom';
import { websiteContent } from '../constants/content';

const Footer: React.FC = () => {
  const { about, footer, contact, siteName } = websiteContent;

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-lg font-semibold">{siteName}</h3>
            <p className="mt-2 text-gray-400 text-sm">
              Professional Urdu Dubbing Services.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Company Information</h3>
            <address className="mt-2 text-gray-400 text-sm not-italic">
              <p>{about.companyName}</p>
              <p>Company No. {about.companyNumber}</p>
              <p>{about.registeredOffice}</p>
              <a href={`mailto:${contact.email}`} className="mt-2 inline-block hover:text-white transition-colors duration-300">{contact.email}</a>
            </address>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Connect With Us</h3>
            <div className="mt-4 flex justify-center md:justify-start space-x-6">
              <a href={footer.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300">
                 <span className="sr-only">Facebook</span>
                 <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                   <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                 </svg>
               </a>
               <a href={`https://wa.me/${contact.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300">
                <span className="sr-only">WhatsApp</span>
                 <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 12c0 1.74.45 3.48 1.34 5l-1.4 5.12 5.26-1.38c1.45.81 3.02 1.24 4.7 1.24 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zM12.04 20.1c-1.55 0-3.05-.44-4.35-1.28l-.31-.18-3.24.85.87-3.17-.2-.32c-.93-1.42-1.42-3.04-1.42-4.74 0-4.46 3.63-8.09 8.1-8.09 4.46 0 8.1 3.63 8.1 8.1 0 4.47-3.64 8.1-8.1 8.1zm4.49-5.92c-.26-.13-1.53-.75-1.76-.84-.24-.09-.41-.13-.58.13-.18.26-.67.84-.82 1.01-.15.18-.3.19-.55.06-.26-.13-1.08-.4-2.05-1.27-.76-.66-1.27-1.48-1.42-1.74-.15-.26 0-.4.12-.52.11-.11.24-.29.36-.43.12-.14.16-.24.24-.41.09-.17.04-.31-.02-.44s-.58-1.39-.79-1.9c-.21-.51-.43-.44-.58-.45-.14-.01-.31-.01-.48-.01-.18 0-.46.06-.7.32-.24.26-.92.9-1.12 2.18-.2 1.28.1 2.53.28 2.73.18.2.58.93 1.4 1.32.82.4 1.47.64 1.99.82.52.18.99.15 1.37.09.43-.06 1.29-.53 1.48-1.03.18-.51.18-.94.12-1.03-.06-.09-.22-.15-.48-.28z"/>
                 </svg>
               </a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>{footer.copyright}</p>
           <div className="mt-2 opacity-50 hover:opacity-100 transition-opacity duration-300">
            <Link to="/admin" className="hover:text-white">CMS Panel</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;