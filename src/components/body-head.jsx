import React from "react";

function BodyHead() {
  return (
    <section className="bg-white py-4 px-50 md:py-6 lg:py-15">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center">
        {/* Left Side - Text */}
        <div className="space-y-4">
          {/* Small Heading */}
          <h1 className="text-xl text-red-500">
            BEST DESTINATIONS AROUND THE WORLD
          </h1>

          {/* Big Heading */}
          <p className="text-5xl md:text-6xl text-indigo-950 font-bold font-serif">
            Travel, enjoy and live a new and full life
          </p>

          {/* Description */}
          <p className="text-gray-600 text-base md:text-lg max-w-xl">
            BuiltWicket longer admired obarton vanity itself do in it. Preferred
            to sportsmen it engrossed listening. Parkgate sell they west hard
            for the.
          </p>

          {/* Buttons */}
          <div className="flex items-center gap-4 pt-4">
            {/* Yellow Button */}
            <button className="bg-yellow-400 hover:bg-yellow-500 text-white py-3 px-8 shadow-md">
              Find out more
            </button>

            {/* Play Demo Button */}
            <button className="flex items-center text-gray-700 hover:text-yellow-400">
              <img
                src="/images/playbutton.png"
                alt="play"
                className="h-15 w-15"
              />
              Play Demo
            </button>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="flex justify-center">
          <img src="/images/Image.png" alt="travel" />
        </div>
      </div>
    </section>
  );
}

export default BodyHead;
