import React, { useState } from 'react';

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  thumbnailUrl: string;
}

const YouTubeEmbed: React.FC<YouTubeEmbedProps> = ({ videoId, title, thumbnailUrl }) => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(true);
  };

  return (
    <div className="aspect-video w-full bg-black rounded-lg overflow-hidden relative group shadow-lg">
      {!isClicked ? (
        <button
          onClick={handleClick}
          className="w-full h-full flex items-center justify-center cursor-pointer"
          aria-label={`Play video: ${title}`}
        >
          <img
            src={thumbnailUrl}
            alt={`Thumbnail for ${title}`}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
          <div className="relative z-10 p-4">
            <div className="bg-black/50 backdrop-blur-sm rounded-full h-16 w-16 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <svg
                className="w-8 h-8 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </div>
          </div>
        </button>
      ) : (
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      )}
    </div>
  );
};

export default YouTubeEmbed;
