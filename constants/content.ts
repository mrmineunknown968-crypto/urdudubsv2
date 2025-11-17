import { TvIcon, FilmIcon, MicrophoneIcon, MusicalNoteIcon, DocumentTextIcon, BuildingLibraryIcon } from '@heroicons/react/24/outline';
import type { Service, ContentType, HowItWorksStep, DemoVideo, BlogPost } from '../types';

// To edit website content, modify the values in this file.

export const websiteContent = {
  siteName: 'UrduDub',
  logoUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCAxNTAgNTAiIGZpbGw9Im5vbmUiPgo8cmVjdCB3aWR0aD0iMTUwIiBoZWlnaHQ9IjUwIiByeD0iOCIgZmlsbD0iIzExMTgyNyIvPgo8dGV4dCB4PSI1MCUiIHk9IjUwJSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IlBvcHBpbnMsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNGRkZGRkYiIGZvbnQtd2VpZ2h0PSI2MDAiPlVyZHVEHWI8L3RleHQ+Cjwvc3ZnPgo=',
  hero: {
    headline: 'Professional Urdu Dubbing Services for Turkish, Spanish, Arabic & Global Content.',
    subtext: 'A UK Registered Company Delivering Broadcast-Quality Audio',
    cta1: 'Request a Quote',
    cta2: 'Watch Demos',
  },
  services: {
    title: 'Our Services',
    description: 'We provide a comprehensive suite of audio production services to bring your content to a global audience.',
    serviceList: [
      { title: 'Translation', description: 'Expert translation from any language into culturally nuanced Urdu.' },
      { title: 'Studio Dubbing', description: 'Professional male, female, and child voice actors in our state-of-the-art studio.' },
      { title: 'Sync Dubbing', description: 'Precise lip-sync and time-sync for a seamless viewing experience.' },
      { title: 'Mixing & Mastering', description: 'Broadcast-quality audio mixing and mastering for perfect sound.' },
      { title: 'Full Audio Delivery', description: 'Final audio delivered in high-quality WAV, MP3, or your required format.' },
      { title: 'Unlimited Characters', description: 'No project is too big or small; we can voice any number of characters.' },
    ] as Service[],
    contentTypesTitle: 'We Accept All Content Types',
    contentTypes: [
      { name: 'Turkish Dramas', icon: TvIcon },
      { name: 'Spanish Series', icon: TvIcon },
      { name: 'Arabic Dramas', icon: TvIcon },
      { name: 'Disney/Cartoons', icon: FilmIcon },
      { name: 'Hollywood/Netflix', icon: FilmIcon },
      { name: 'Documentaries', icon: DocumentTextIcon },
      { name: 'Government Projects', icon: BuildingLibraryIcon },
      { name: 'Corporate Videos', icon: MicrophoneIcon },
    ] as ContentType[],
  },
  howItWorks: {
    title: 'How It Works',
    description: 'Our process is simple, transparent, and designed for your convenience.',
    steps: [
      { step: 1, title: 'Upload Your Video', description: 'Securely send us your video files via WeTransfer or your preferred service.' },
      { step: 2, title: 'Send Original Script', description: 'Provide the original script for accurate translation and timing.' },
      { step: 3, title: 'We Do The Magic', description: 'Our team translates, records the dubbing, and mixes the final audio.' },
      { step: 4, title: 'Receive Final Audio', description: 'You get the perfectly synced, high-quality final audio file.' },
      { step: 5, title: 'Optional BGM', description: 'You can also send your background music and effects files for mixing.' },
      { step: 6, title: 'Quality & Speed', description: 'We guarantee a quick turnaround time with professional, broadcast-ready quality.' },
    ] as HowItWorksStep[],
  },
  demos: {
    title: 'Watch Our Demos',
    description: 'Experience the quality of our work. Here are a few samples of our recent projects.',
    videos: [
      { id: '_2Hpg522g3w', title: 'Turkish Drama → Urdu Dub', thumbnailUrl: 'https://img.youtube.com/vi/_2Hpg522g3w/hqdefault.jpg' },
      { id: '_InqQJRqGW4', title: 'Spanish Series → Urdu Dub', thumbnailUrl: 'https://img.youtube.com/vi/_InqQJRqGW4/hqdefault.jpg' },
      { id: 'rY-qO_Vd3_o', title: 'Arabic Drama → Urdu Dub', thumbnailUrl: 'https://img.youtube.com/vi/rY-qO_Vd3_o/hqdefault.jpg' },
      { id: 'H_3qg1aB7-c', title: 'Animation → Urdu Dub', thumbnailUrl: 'https://img.youtube.com/vi/H_3qg1aB7-c/hqdefault.jpg' },
      { id: 'aET_0-f_q58', title: 'Documentary → Urdu Dub', thumbnailUrl: 'https://img.youtube.com/vi/aET_0-f_q58/hqdefault.jpg' },
      { id: 'hA6hldpSTs8', title: 'Hollywood Film → Urdu Dub', thumbnailUrl: 'https://img.youtube.com/vi/hA6hldpSTs8/hqdefault.jpg' },
    ] as DemoVideo[],
  },
  about: {
    title: 'About Us',
    description: 'We are a legally registered UK company committed to providing the highest quality dubbing services.',
    companyName: 'Urdu Dubbing by Sarz Recording Studio',
    companyNumber: '14198314',
    registeredOffice: '71-75 Shelton Street, Covent Garden, London WC2H 9JQ, UK',
  },
  contact: {
    title: 'Contact Us',
    description: 'Ready to start your project? Get in touch with us for a free, no-obligation quote.',
    whatsappNumber: '447774647962', // Use international format without '+' or spaces
    email: 'support@Urdudubbingservices.com',
    contactFormProjectTypes: [
        'Turkish Drama',
        'Spanish Series',
        'Animation',
        'Documentary',
        'Corporate',
        'Other'
    ],
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} Sarz Recording Studio. All rights reserved.`,
    socialLinks: {
      facebook: 'https://facebook.com',
    }
  },
  blog: {
    title: 'Our Blog',
    description: 'Insights, news, and articles from the world of audio dubbing and translation.',
    posts: [
      {
        slug: 'the-art-of-lip-sync-dubbing',
        title: 'The Art of Lip-Sync Dubbing: More Than Just Words',
        author: 'Admin',
        date: 'October 26, 2023',
        excerpt: 'Lip-sync dubbing is a meticulous process that requires precision, artistic talent, and technical expertise. Discover what it takes to create a seamless viewing experience...',
        imageUrl: 'https://picsum.photos/seed/blog1/800/400',
        content: '<p>Lip-sync dubbing is a meticulous process that requires precision, artistic talent, and technical expertise. Discover what it takes to create a seamless viewing experience. It involves not just translating the script, but adapting it to match the lip movements of the on-screen actors. This ensures that the audience remains immersed in the story without being distracted by mismatched audio and visuals.</p><p>Our team of expert translators and voice actors are masters of this craft. We analyze every nuance of the original performance to deliver an authentic and believable Urdu version. From timing the delivery of lines to capturing the emotional tone, every detail is carefully considered.</p>'
      },
      {
        slug: 'why-turkish-dramas-resonate-with-urdu-audiences',
        title: 'Why Turkish Dramas Resonate with Urdu-Speaking Audiences',
        author: 'Admin',
        date: 'October 15, 2023',
        excerpt: 'The popularity of Turkish dramas in Pakistan and other Urdu-speaking regions is undeniable. We explore the cultural connections and storytelling elements that make these shows so successful...',
        imageUrl: 'https://picsum.photos/seed/blog2/800/400',
        content: '<p>The popularity of Turkish dramas in Pakistan and other Urdu-speaking regions is undeniable. We explore the cultural connections and storytelling elements that make these shows so successful. Many themes, such as family values, historical context, and social issues, are shared between the two cultures, creating a strong connection with viewers.</p><p>By providing high-quality Urdu dubbing, we help bridge the language gap, making this compelling content accessible to millions. Our dubbing preserves the original intent and emotion, allowing the powerful stories to shine through.</p>'
      },
       {
        slug: 'choosing-the-right-voice-actor',
        title: 'Choosing the Right Voice Actor for Your Project',
        author: 'Admin',
        date: 'September 28, 2023',
        excerpt: 'The voice actor is the heart of any dubbing project. Learn about our casting process and how we find the perfect voice to bring your characters to life in Urdu...',
        imageUrl: 'https://picsum.photos/seed/blog3/800/400',
        content: '<p>The voice actor is the heart of any dubbing project. Learn about our casting process and how we find the perfect voice to bring your characters to life in Urdu. We maintain a diverse roster of talented male, female, and child voice artists, each with unique vocal qualities and acting ranges. Our casting directors work closely with clients to understand the character profiles and select voices that are not only age and gender-appropriate but also capture the essence of the original performance.</p><p>Auditions and sample reads are a key part of our process, ensuring you are 100% confident in the chosen talent before we even begin recording. This commitment to casting excellence is a cornerstone of our quality guarantee.</p>'
      }
    ] as BlogPost[],
  },
};
