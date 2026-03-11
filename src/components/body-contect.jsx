// BodyContent.jsx
import React, { useState } from 'react';

const BodyContent = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Subscribed with email:', email);
    setEmail('');
  };

  return (
    <section className="w-full bg-white">
      {/* Light blue top section */}
<div className="bg-slate-100 rounded-lg rounded-tl-[60px] px-6 md:px-12 py-10 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
          Subscribe to get information, latest news and other interesting offers about Jadoo
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <div className="w-full sm:w-auto flex-1 max-w-md">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              required
              className="w-full px-6 py-3 rounded-lg focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200 text-gray-700 placeholder-gray-400 bg-white"
            />
          </div>

          <button
            type="submit"
            className="px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-all duration-300 ease-in-out shadow-md hover:shadow-lg"
          >
            Subscribe
          </button>
        </form>
      </div>

      {/* Bottom white padding section */}
      <div className="bg-white h-16"></div>
    </section>
  );
};

export default BodyContent;