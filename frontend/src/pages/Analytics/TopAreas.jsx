const areas = [
  {
    name: "Anna Nagar",
    score: "98%",
  },
  {
    name: "Velachery",
    score: "95%",
  },
  {
    name: "Tambaram",
    score: "93%",
  },
  {
    name: "Adyar",
    score: "91%",
  },
];

function TopAreas() {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-4">
        Top Performing Areas
      </h2>

      <table className="w-full">

        <thead>

          <tr className="text-left border-b">
            <th className="py-3">Area</th>
            <th>Cleanliness Score</th>
          </tr>

        </thead>

        <tbody>

          {areas.map((item) => (

            <tr
              key={item.name}
              className="border-b"
            >
              <td className="py-3">
                {item.name}
              </td>

              <td className="font-bold text-green-600">
                {item.score}
              </td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default TopAreas;