// BodyEvents.jsx
import React from "react";

function BodyEvents() {
  return (
    // Section wrapper (centered)
    <section className="w-full flex justify-center py-10 px-40">
      <div className="max-w-6xl w-full px-8">
        {/* Heading */}
        <p className="text-gray-400">Easy and Fast</p>

        <h1 className="text-4xl font-bold mt-2">
          Book Your Next Trip <br />
          In 3 Easy Steps
        </h1>

        {/* Main Layout */}
        <div className="grid md:grid-cols-2 gap-6 items-center">
          {/* LEFT SIDE (Steps) */}
          <div className="space-y-8">
            {/* Step 1 */}
            <div className="flex gap-4">
              <div className="bg-yellow-400 text-white w-10 h-10 flex items-center justify-center rounded-lg">
                <img src="/images/event1.png" alt="image" />
              </div>

              <div>
                <h3 className="font-bold">Choose Destination</h3>
                <p className="text-gray-500 text-sm">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-4">
              <div className="bg-orange-500 text-white w-10 h-10 flex items-center justify-center rounded-lg">
                <img src="/images/event2.png" alt="image" />
              </div>

              <div>
                <h3 className="font-bold">Make Payment</h3>
                <p className="text-gray-500 text-sm">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-4">
              <div className="bg-blue-500 text-white w-10 h-10 flex items-center justify-center rounded-lg">
                <img src="/images/event3.png" alt="image" />
              </div>

              <div>
                <h3 className="font-bold">Reach Airport</h3>
                <p className="text-gray-500 text-sm">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE (Cards) */}
          <div className="relative w-[320px] mx-auto">
            {/* Main Trip Card */}
            <div className="bg-white p-5 rounded-2xl shadow-lg">
              <img
                src="/images/event-image.jpg"
                alt="trip"
                className="w-full h-40 object-cover rounded-xl"
              />

              <h3 className="font-semibold mt-3">Trip To Greece</h3>

              <p className="text-gray-400 text-sm">14-29 June | by Robbin</p>

              {/* Icons */}
              <div className="flex gap-3 mt-3 text-gray-400">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <img src="/images/card1.png" alt="image" />
                </div>

                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <img src="/images/card2.png" alt="image" />
                </div>

                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <img src="/images/card3.png" alt="image" />
                </div>
              </div>

              <p className="text-gray-500 text-sm mt-4">24 people going</p>
            </div>

            {/* Small Floating Card */}
            <div className="absolute top-40 -right-16 bg-white p-4 rounded-xl shadow-lg w-56">
              <div className="flex items-start gap-3">
                <img
                  src="/images/event-icon.png"
                  alt="user"
                  className="w-10 h-10 rounded-full"
                />

                <div>
                  <p className="text-gray-400 text-xs">Ongoing</p>

                  <h4 className="text-sm font-semibold">Trip to Rome</h4>

                  <p className="text-xs text-purple-600">40% completed</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 h-1 rounded mt-3">
                <div className="bg-purple-500 h-1 w-2/5 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BodyEvents;
