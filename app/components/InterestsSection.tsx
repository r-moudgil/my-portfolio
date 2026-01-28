import React from 'react';

const InterestsSection: React.FC = () => {
  return (
    <section id="interests" className="max-w-5xl mx-auto bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-12 px-8 mb-8 rounded-xl border border-gray-200 shadow">
      {/* Header */}
      <h2 className="text-4xl font-serif font-bold text-gray-900 text-center">INTERESTS</h2>
      {/* Gradient underline */}
      <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto my-4" />
      {/* Introduction paragraph */}
      <p className="text-lg text-gray-900 text-center max-w-2xl mx-auto">
        I love crocheting because it gives me a deep sense of fulfillment, cooking as a way to express myself, and organizing spaces so they feel aesthetically calm and intentional.
      </p>
      <p></p>
      {/* Interests cards grid */}
      <div className="mt-10 pt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Blogging */}
        <div className="relative bg-purple-700 rounded-xl p-6 pt-16 text-center">
          {/* Overlapping circular image */}
          <img
            src="/bagpack.jpg"
            alt="Crocheting"
            className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 object-cover rounded-full border-4 border-white"
          />
          <p className="mt-12 text-white">
            I <strong>crochet</strong> to turn loose threads into something meaningful. It keeps me patient, detail-oriented, and reminds me that great products emerge one stitch at a time.
          </p>
        </div>
        {/* Card 2: Dance */}
        <div className="relative bg-purple-700 rounded-xl p-6 pt-16 text-center">
          <img
            src="/sushi.jpeg"
            alt="Cooking"
            className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 object-cover rounded-full border-4 border-white"
          />
          <p className="mt-12 text-white">
            <strong>Cooking</strong> is very therapuetic to me, and gives me a creative outlet, helping me unwind and experiment on even the most chaotic days.
          </p>
        </div>
        {/* Card 3: Photography */}
        <div className="relative bg-purple-700 rounded-xl p-6 pt-16 text-center">
          <img
            src="/organize.webp"
            alt="Photography"
            className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 object-cover rounded-full border-4 border-white"
          />
          <p className="mt-12 text-white">
            From kitchen shelves to my inbox, I love <strong>organizing</strong> everything and turning clutter into calm, visually satisfying spaces.
          </p>
        </div>
      </div>
    </section>
  );
};

export default InterestsSection;