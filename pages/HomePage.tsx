import React, { useState } from 'react';
import { websiteContent } from '../constants/content';
import YouTubeEmbed from '../components/YouTubeEmbed';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import type { ContactMessage } from '../types';

const Section: React.FC<{ id: string; children: React.ReactNode, className?: string }> = ({ id, children, className = '' }) => {
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section 
      id={id} 
      ref={ref}
      className={`py-16 md:py-24 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'} ${className}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
};

const SectionTitle: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="text-center mb-12">
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">{title}</h2>
    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">{description}</p>
  </div>
);


const HomePage: React.FC = () => {
  const { hero, services, howItWorks, demos, about, contact } = websiteContent;
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleScrollTo = (id: string) => {
     document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    try {
      const formData = new FormData(e.currentTarget);
      const newMessage: ContactMessage = {
        id: new Date().toISOString(),
        name: formData.get('name') as string,
        email: formData.get('email') as string,
        projectType: formData.get('project-type') as string,
        message: formData.get('message') as string,
        callback: formData.get('callback') === 'on',
        fileName: (formData.get('file-upload') as File)?.name || undefined,
        timestamp: new Date().toLocaleString(),
      };
      
      const existingMessages: ContactMessage[] = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      localStorage.setItem('contactMessages', JSON.stringify([...existingMessages, newMessage]));

      setFormStatus('success');
      e.currentTarget.reset();
      setTimeout(() => setFormStatus('idle'), 5000);
    } catch (error) {
      console.error("Failed to save message:", error);
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[80vh] md:min-h-screen">
          <div className="text-center py-20">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
              {hero.headline}
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
              {hero.subtext}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={() => handleScrollTo('contact')} className="w-full sm:w-auto bg-white text-gray-900 hover:bg-gray-200 font-bold py-3 px-8 rounded-md text-lg transition-transform transform hover:scale-105 duration-300">
                {hero.cta1}
              </button>
              <button onClick={() => handleScrollTo('demos')} className="w-full sm:w-auto bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold py-3 px-8 rounded-md text-lg transition-all duration-300">
                {hero.cta2}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Services Section */}
      <Section id="services">
        <SectionTitle title={services.title} description={services.description} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.serviceList.map((service) => (
            <div key={service.title} className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-start">
                 <CheckCircleIcon className="h-6 w-6 text-gray-800 mr-4 mt-1 flex-shrink-0"/>
                 <div>
                    <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                    <p className="mt-2 text-gray-600">{service.description}</p>
                 </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-20">
            <h3 className="text-2xl font-bold text-center text-gray-900">{services.contentTypesTitle}</h3>
            <div className="mt-8 flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
                {services.contentTypes.map((type) => (
                    <div key={type.name} className="flex items-center text-gray-600 transition-colors duration-300 hover:text-gray-900">
                        <type.icon className="h-5 w-5 mr-2" />
                        <span>{type.name}</span>
                    </div>
                ))}
            </div>
        </div>
      </Section>

      {/* How It Works Section */}
      <Section id="how-it-works" className="bg-gray-50">
        <SectionTitle title={howItWorks.title} description={howItWorks.description} />
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-200 hidden md:block" aria-hidden="true"></div>
          <div className="space-y-12 md:space-y-0">
            {howItWorks.steps.map((step, index) => (
              <div key={step.step} className="flex flex-col md:flex-row items-center md:justify-between group">
                <div className={`flex-1 md:w-5/12 transition-transform duration-300 group-hover:scale-105 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:order-2'}`}>
                  <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                  <p className="mt-2 text-gray-600">{step.description}</p>
                </div>
                <div className="flex-shrink-0 w-12 h-12 bg-gray-800 text-white rounded-full flex items-center justify-center font-bold text-xl my-4 md:my-0 md:order-1 z-10 transition-transform duration-300 group-hover:scale-110 group-hover:bg-gray-900 shadow-lg">
                  {step.step}
                </div>
                <div className="flex-1 md:w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Demos Section */}
      <Section id="demos">
        <SectionTitle title={demos.title} description={demos.description} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {demos.videos.map((video) => (
            <div key={video.id} className="transform hover:-translate-y-2 transition-transform duration-300">
              <YouTubeEmbed videoId={video.id} title={video.title} thumbnailUrl={video.thumbnailUrl} />
              <h3 className="mt-4 text-center font-semibold text-lg text-gray-800">{video.title}</h3>
            </div>
          ))}
        </div>
      </Section>

      {/* About Section */}
      <Section id="about" className="bg-gray-50">
         <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{about.title}</h2>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">{about.description}</p>
            <div className="mt-8 bg-white p-6 rounded-lg shadow-md inline-block border border-gray-200">
                <p className="font-bold text-lg text-gray-800">{about.companyName}</p>
                <p className="text-gray-600 mt-2">Company No. {about.companyNumber}</p>
                <p className="text-gray-600 mt-1">{about.registeredOffice}</p>
            </div>
        </div>
      </Section>

       {/* Contact Section */}
       <Section id="contact">
        <SectionTitle title={contact.title} description={contact.description} />
        <div className="text-center mb-8">
            <p className="text-gray-600">You can also reach us directly via email:</p>
            <a href={`mailto:${contact.email}`} className="text-lg font-semibold text-gray-800 hover:text-gray-600 transition-colors duration-300">{contact.email}</a>
        </div>
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleContactSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                <input type="text" name="name" id="name" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-gray-800 focus:border-gray-800 sm:text-sm"/>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" name="email" id="email" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-gray-800 focus:border-gray-800 sm:text-sm"/>
              </div>
            </div>
            <div>
              <label htmlFor="project-type" className="block text-sm font-medium text-gray-700">Project Type</label>
              <select id="project-type" name="project-type" className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-gray-800 focus:border-gray-800 sm:text-sm">
                {contact.contactFormProjectTypes.map(type => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
              <textarea id="message" name="message" rows={4} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-gray-800 focus:border-gray-800 sm:text-sm"></textarea>
            </div>
             <div>
                <label htmlFor="file-upload" className="block text-sm font-medium text-gray-700">File Upload (Optional)</label>
                <input type="file" id="file-upload" name="file-upload" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-gray-100 file:text-gray-800 hover:file:bg-gray-200"/>
            </div>
            <div className="flex items-center">
                <input id="callback" name="callback" type="checkbox" className="h-4 w-4 text-gray-800 border-gray-300 rounded focus:ring-gray-700"/>
                <label htmlFor="callback" className="ml-2 block text-sm text-gray-900">Request a callback</label>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
                 <button type="submit" disabled={formStatus === 'submitting'} className="flex-1 w-full inline-flex justify-center py-3 px-4 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 disabled:opacity-50 transition-colors duration-300">
                    {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                 </button>
                 <a href={`https://wa.me/${contact.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="flex-1 w-full inline-flex justify-center items-center py-3 px-4 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-300">
                    <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 12c0 1.74.45 3.48 1.34 5l-1.4 5.12 5.26-1.38c1.45.81 3.02 1.24 4.7 1.24 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zM12.04 20.1c-1.55 0-3.05-.44-4.35-1.28l-.31-.18-3.24.85.87-3.17-.2-.32c-.93-1.42-1.42-3.04-1.42-4.74 0-4.46 3.63-8.09 8.1-8.09 4.46 0 8.1 3.63 8.1 8.1 0 4.47-3.64 8.1-8.1 8.1zm4.49-5.92c-.26-.13-1.53-.75-1.76-.84-.24-.09-.41-.13-.58.13-.18.26-.67.84-.82 1.01-.15.18-.3.19-.55.06-.26-.13-1.08-.4-2.05-1.27-.76-.66-1.27-1.48-1.42-1.74-.15-.26 0-.4.12-.52.11-.11.24-.29.36-.43.12-.14.16-.24.24-.41.09-.17.04-.31-.02-.44s-.58-1.39-.79-1.9c-.21-.51-.43-.44-.58-.45-.14-.01-.31-.01-.48-.01-.18 0-.46.06-.7.32-.24.26-.92.9-1.12 2.18-.2 1.28.1 2.53.28 2.73.18.2.58.93 1.4 1.32.82.4 1.47.64 1.99.82.52.18.99.15 1.37.09.43-.06 1.29-.53 1.48-1.03.18-.51.18-.94.12-1.03-.06-.09-.22-.15-.48-.28z"/></svg>
                    Chat on WhatsApp
                 </a>
            </div>
             {formStatus === 'success' && <p className="text-green-600 text-center mt-4">Thank you for your message! We will get back to you shortly.</p>}
            {formStatus === 'error' && <p className="text-red-600 text-center mt-4">Something went wrong. Please try again.</p>}
          </form>
        </div>
      </Section>
    </>
  );
};

export default HomePage;