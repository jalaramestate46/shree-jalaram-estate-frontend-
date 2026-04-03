import React from 'react'
import { formatDate } from '@/utils/helper'
import { FiHeart } from 'react-icons/fi'

export default function FavoritePropertyCard({ property, loading = true }) {

    if (loading || !property) {
        return (
            <div className="animate-pulse border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition duration-300">
                <div
                    className="w-full h-48 object-cover bg-gray-200"
                />
                <div className="p-4">
                    <h4 className="font-medium bg-gray-200"></h4>
                    <div className="flex justify-between items-center mt-2">
                        <span className="bg-gray-200 text-blue-600 font-medium"></span>
                        <span className="bg-gray-200 text-gray-500 text-sm"></span>
                    </div>
                    <div className="mt-4 flex space-x-2">
                        <div className="flex-1 bg-gray-200 text-white py-2 px-4 rounded-lg transition duration-300 text-sm">
                            Contact Agent
                        </div>
                        <div className="w-10 h-10 flex items-center justify-center bg-gray-200 border border-gray-300 rounded-lg">
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition duration-300">
            <img
                src={property.images[0]}
                alt={property.title}
                className="w-full h-48 object-cover"
            />
            <div className="p-4">
                <h4 className="font-medium text-gray-800">{property.title}</h4>
                <div className="flex justify-between items-center mt-2">
                    <span className="text-blue-600 font-medium">Price on inquiry</span>
                    <span className="text-gray-500 text-sm">Saved {formatDate(property.createdAt)}</span>
                </div>
                <div className="mt-4 flex space-x-2">
                    <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300 text-sm">
                        Contact Agent
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100">
                        <FiHeart className="text-red-500 fill-current" />
                    </button>
                </div>
            </div>
        </div>
    )
}
