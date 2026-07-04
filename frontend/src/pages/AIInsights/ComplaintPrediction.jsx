function ComplaintPrediction() {

    const complaints=[
        "Garbage complaints may rise in Zone A",
        "Overflow bins expected tomorrow",
        "Cleaning staff requirement increased",
        "Road cleaning schedule recommended"
    ];

    return(

        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold mb-4">

                Complaint Forecast

            </h2>

            <ul className="space-y-3">

                {complaints.map((item,index)=>

                    <li key={index}>

                        📌 {item}

                    </li>

                )}

            </ul>

        </div>

    )

}

export default ComplaintPrediction;