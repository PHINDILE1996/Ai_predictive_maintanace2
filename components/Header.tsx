
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 shadow-md p-4">
      <div className="container mx-auto flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400 mr-3" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0L7.86 5.89c-.33.19-.7.29-1.08.29h-2.8c-1.66 0-2.34 2.01-1.08 3.07l2.11 1.82c.29.25.43.64.33 1.01l-.75 2.72c-.38 1.56 1.28 2.85 2.7 2.02l2.35-1.36c.33-.19.73-.19 1.06 0l2.35 1.36c1.42.83 3.08-.46 2.7-2.02l-.75-2.72c-.1-.37.04-.76.33-1.01l2.11-1.82c1.26-1.06.58-3.07-1.08-3.07h-2.8c-.38 0-.75-.1-1.08-.29L11.49 3.17z" clipRule="evenodd" />
        </svg>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-wider">
          AI Predictive Maintenance Dashboard
        </h1>
      </div>
    </header>
  );
};

export default Header;
