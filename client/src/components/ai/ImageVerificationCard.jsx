function ImageVerificationCard({ imageResult }) {

    if (!imageResult) return null;


    return (

        <div className="bg-white border border-blue-200 rounded-2xl shadow-md p-5 mt-5">

            {/* Header */}
            <div className="flex items-center gap-2 mb-4">

                <div className="bg-blue-100 p-2 rounded-full">
                    🖼️
                </div>

                <h2 className="text-lg font-bold text-blue-700">
                    AI Image Verification
                </h2>

            </div>



            {/* Image Match */}
            <div className="mb-4">

                <p className="text-sm text-gray-500">
                    Image Match Result
                </p>


                <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-semibold
                    ${imageResult.matchesIncident === true ||
                            imageResult.matchesIncident === "Yes"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                >

                    {
                        imageResult.matchesIncident === true ||
                            imageResult.matchesIncident === "Yes"
                            ? "✅ Image Matches Incident"
                            : "❌ Image Does Not Match"
                    }

                </span>

            </div>




            {/* Confidence */}
            <div className="mb-4">

                <div className="flex justify-between mb-1">

                    <p className="text-sm text-gray-500">
                        Confidence
                    </p>


                    <p className="font-semibold text-gray-700">
                        {imageResult.confidence}%
                    </p>

                </div>


                <div className="w-full bg-gray-200 rounded-full h-3">

                    <div
                        className="bg-blue-500 h-3 rounded-full"
                        style={{
                            width: `${imageResult.confidence}%`
                        }}
                    ></div>

                </div>

            </div>




            {/* Authenticity */}
            <div className="mb-4">

                <p className="text-sm text-gray-500">
                    Authenticity
                </p>


                <p
                    className={`font-semibold ${imageResult.authenticity === "High"
                            ? "text-green-600"
                            : imageResult.authenticity === "Medium"
                                ? "text-yellow-600"
                                : "text-red-600"
                        }`}
                >

                    {imageResult.authenticity}

                </p>

            </div>




            {/* Reason */}
            <div>

                <p className="text-sm font-semibold text-gray-700 mb-1">
                    Reason
                </p>


                <p className="text-gray-600 text-sm leading-relaxed">
                    {imageResult.reason}
                </p>

            </div>


        </div>

    );

}


export default ImageVerificationCard;