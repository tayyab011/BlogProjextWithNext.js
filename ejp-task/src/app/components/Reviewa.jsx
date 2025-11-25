"use client";

export default function Testimonials() {
  const reviews = [
    {
      name: "Alice",
      text: "Great tutorials, very helpful!",
      img: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      name: "Bob",
      text: "I improved my skills thanks to these blogs.",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Charlie",
      text: "Well-written and easy to understand content.",
      img: "https://randomuser.me/api/portraits/men/76.jpg",
    },
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold">What Readers Say</h2>
        <p className="text-gray-600 mt-2">Testimonials from our readers</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {reviews.map((review, i) => (
          <div
            key={i}
            className="card bg-white shadow-md rounded-xl p-6 text-center transition-transform duration-200 hover:scale-105"
          >
            <div className="flex justify-center mb-4">
              <img
                src={review.img}
                alt={review.name}
                className="w-20 h-20 rounded-full object-cover border-2 border-primary"
              />
            </div>
            <p className="text-gray-700 mb-4">"{review.text}"</p>
            <h3 className="font-semibold">{review.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
