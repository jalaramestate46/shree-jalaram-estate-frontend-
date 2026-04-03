import React from 'react'

export default function DashboardCardItem({ text, label, icon, color }) {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">{label}</p>
                    <p className="text-2xl font-bold text-gray-800 mt-1">{text}</p>
                </div>
                <div className={`${color ? color : 'bg-blue-100'} p-3 rounded-lg`}>
                    {icon}
                </div>
            </div>
        </div>
    )
}
