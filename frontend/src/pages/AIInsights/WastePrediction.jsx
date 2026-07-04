function WastePrediction() {

    const predictions = [
        "Plastic waste may increase by 12%",
        "Organic waste likely to decrease",
        "Recycling efficiency improving",
        "Landfill usage expected to reduce"
    ];

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold mb-4">

                Waste Predictions

            </h2>

            <ul className="space-y-3">

                {predictions.map((item,index)=>

                    <li key={index}>

                        ✅ {item}

                    </li>

                )}

            </ul>

        </div>

    );

}

export default WastePrediction;