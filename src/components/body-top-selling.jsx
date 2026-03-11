import React from "react";

function BodyTopSelling() {

  // cards ka data
  const cards = [
    {
      title: "Rome, Italy",
      price: "$5,42k",
      days: "10 Days Trip",
      image: "/images/Rectangle 14.png"
    },
    {
      title: "London, UK",
      price: "$4.2k",
      days: "12 Days Trip",
      image: "/images/Rectangle 15.jpg"
    },
    {
      title: "Full Europe",
      price: "$15k",
      days: "28 Days Trip",
      image: "/images/Rectangle 16.png"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-40 py-12">

      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-gray-500 text-lg mb-2">Top Selling</h2>
        <h1 className="text-3xl font-bold text-gray-800 font-serif">
          Top Destinations
        </h1>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {cards.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden 
            transition duration-300 hover:shadow-2xl hover:-translate-y-2"
          >

            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-64 object-cover"
            />

            {/* Card Content */}
            <div className="p-6">

              {/* Title + Price */}
              <div className="flex justify-between mb-3">
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.title}
                </h3>
                <p className="text-gray-800 font-bold">
                  {item.price}
                </p>
              </div>

              {/* Days */}
              <div className="flex items-center gap-2 text-gray-500">
                <img src="/images/send.png" alt="icon" />
                <span>{item.days}</span>
              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default BodyTopSelling;