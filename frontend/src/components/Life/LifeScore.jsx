function LifeScore() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-xl font-bold mb-5">
        🌱 LiFE Sustainability Score
      </h2>

      <div className="flex justify-center">

        <div className="relative w-44 h-44 rounded-full border-[14px] border-green-500 flex items-center justify-center">

          <div className="text-center">
            <h1 className="text-5xl font-bold text-green-700">
              92%
            </h1>

            <p className="text-gray-500 mt-2">
              Excellent
            </p>
          </div>

        </div>

      </div>

      <div className="mt-6">

        <div className="flex justify-between py-2">
          <span>Waste Segregation</span>
          <span className="font-semibold">95%</span>
        </div>

        <div className="flex justify-between py-2">
          <span>Recycling</span>
          <span className="font-semibold">90%</span>
        </div>

        <div className="flex justify-between py-2">
          <span>Cleanliness</span>
          <span className="font-semibold">91%</span>
        </div>

      </div>

    </div>
  );
}

export default LifeScore;