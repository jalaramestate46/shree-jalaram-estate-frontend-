import React from "react";

export default function PropertySearch() {
    return (
        <div className="max-w-4xl mx-auto p-6 font-sans">
            {/* Search Section */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Search properties to rent</h1>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Location */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                        <div className="p-2 border border-gray-300 rounded-md bg-white">
                            New York, USA
                        </div>
                    </div>

                    {/* When */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">When</label>
                        <div className="p-2 border border-gray-300 rounded-md bg-white">
                            Select Move-in Date
                        </div>
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                        <div className="p-2 border border-gray-300 rounded-md bg-white">
                            <Rs></Rs>500-Rs2,500
                        </div>
                    </div>

                    {/* Property Type */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
                        <div className="p-2 border border-gray-300 rounded-md bg-white">
                            Houses
                        </div>
                    </div>
                </div>

                <button className="w-full md:w-auto mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition duration-200">
                    Search
                </button>
            </div>
        </div>
    );
};