import React from 'react';
import EmailGenerator from './components/EmailGenerator';

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-10 px-4">
      <header className="mb-12 text-center space-y-4">
        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-200 via-white to-blue-200 drop-shadow-2xl tracking-tight">
          AI Email Architect
        </h1>
        <p className="text-lg md:text-xl text-purple-200/60 font-light max-w-2xl mx-auto">
          Craft perfect professional communication in seconds, powered by your local local LLMs.
        </p>
      </header>

      <EmailGenerator />
    </div>
  );
}

export default App;
