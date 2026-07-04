function SmartSuggestions(){

    return(

        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-2xl font-bold text-green-700">

                AI Recommendations

            </h2>

            <div className="mt-5 space-y-4">

                <div className="p-4 bg-green-100 rounded-lg">

                    Increase waste collection in Zone A.

                </div>

                <div className="p-4 bg-blue-100 rounded-lg">

                    Promote recycling campaign this weekend.

                </div>

                <div className="p-4 bg-yellow-100 rounded-lg">

                    Schedule additional sanitation workers.

                </div>

                <div className="p-4 bg-red-100 rounded-lg">

                    Monitor overflowing bins using IoT sensors.

                </div>

            </div>

        </div>

    )

}

export default SmartSuggestions;