import React from "react";

const BodyCategory = () => {
  // Cards ka data
  const services = [
    {
      title: "Calculated Weather",
      description:
        "Built Wicket longer admire do barton vanity itself do in it.",
      icon: "/images/Group 48.png",
    },
    {
      title: "Best Flights",
      description:
        "Engrossed listening. Park gate sell they west hard for the.",
      icon: "/images/plane.png",
    },
    {
      title: "Local Events",
      description:
        "Barton vanity itself do in it. Preferd to men it engrossed listening.",
      icon: "/images/Group 49.png",
    },
    {
      title: "Customization",
      description:
        "We deliver outsourced aviation services for military customers.",
      icon: "/images/Group 50.png",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-40 py-16 bg-white">
      {/* Top small text */}
      <p className="text-center text-sm text-gray-500 font-semibold tracking-widest uppercase">
        Category
      </p>

      {/* Main Heading */}
      <h2 className="text-center text-4xl md:text-5xl font-bold text-indigo-950 mt-2 mb-12">
        We Offer Best Services
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((item, index) => {
          return (
            <div
              key={index}
              className="bg-white p-6 text-center rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition"
            >
              {/* Icon */}
              <div className="w-12 h-12 mx-auto mb-4">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600">{item.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default BodyCategory;
