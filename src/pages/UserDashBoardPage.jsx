import Alert from '@/components/Alert';
import Avatar from '@/components/Avatar';
import FavoritePropertyCard from '@/components/cards/FavoritePropertyCard';
import ProfileEdit from '@/components/dashboard/ProfileEdit';
import { BACKEND_API } from '@/utils/api';
import { useEffect, useState } from 'react';
import { FiHeart, FiSettings } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

export default function UserDashboard() {
    const [activeTab, setActiveTab] = useState('properties');

    const { user } = useSelector((state) => state.auth);

    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);
    const [savedProperties, setSavedProperties] = useState([]);

    const fetchProperties = async () => {

        setLoading(true);
        setErrorMessage(null);

        try {

            const { data: response } = await BACKEND_API.get("/favorites");

            setSavedProperties(response.data);

        } catch (error) {
            setErrorMessage(error?.message || "Unable to fetch saved Properties");
        } finally {
            setLoading(false);
        }
    }


    useEffect(() => {
        if (activeTab === "properties") {
            fetchProperties()
        }

        return () => {
            setErrorMessage(null);
        }

    }, [activeTab]);

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Dashboard Content */}
            <main className="container mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar */}
                    <div className="lg:w-64 bg-white rounded-xl shadow-sm p-6">
                        <div className="flex items-center gap-4 mb-8">
                            <Avatar size="md" alt={user?.fullName || "User"} src={user?.avatar} />
                            <div>
                                <p className="font-medium text-gray-800">
                                    {user?.fullName}
                                </p>
                                <small className="text-xs">
                                    {user?.username}
                                </small>
                            </div>
                        </div>

                        <nav className="space-y-2">
                            <button
                                onClick={() => setActiveTab('properties')}
                                className={`w-full text-left px-4 py-2 rounded-lg flex items-center ${activeTab === 'properties' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                            >
                                <FiHeart className="mr-3" />
                                My Properties
                            </button>
                            <button
                                onClick={() => setActiveTab('settings')}
                                className={`w-full text-left px-4 py-2 rounded-lg flex items-center ${activeTab === 'settings' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                            >
                                <FiSettings className="mr-3" />
                                Account Settings
                            </button>
                        </nav>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">
                            {activeTab === 'properties' && 'My Properties'}
                            {activeTab === 'messages' && 'Messages'}
                            {activeTab === 'notifications' && 'Notifications'}
                            {activeTab === 'settings' && 'Account Settings'}
                        </h2>

                        {errorMessage && <Alert message={errorMessage} />}

                        {/* Properties Tab */}
                        {activeTab === 'properties' && (
                            <div className="space-y-8">
                                <div className="bg-white rounded-xl shadow-sm p-6">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                                        <FiHeart className="text-red-500 mr-2" />
                                        Saved Properties ({savedProperties.length})
                                    </h3>

                                    {loading ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {Array.from(new Array(6)).map((_, i) => (
                                                <FavoritePropertyCard key={i} />
                                            ))}
                                        </div>
                                    ) : savedProperties.length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {savedProperties.map((property) => (
                                                <FavoritePropertyCard
                                                    key={property._id}
                                                    loading={false}
                                                    property={property}
                                                    onRemove={(removedId) =>
                                                        setSavedProperties((prev) =>
                                                            prev.filter((item) => item._id !== removedId)
                                                        )
                                                    }
                                                />
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8">
                                            <p className="text-gray-600">You haven&apos;t saved any properties yet.</p>
                                            <Link
                                                to="/search"
                                                className="mt-4 inline-block bg-[#354632] text-white px-6 py-2 rounded-lg hover:bg-[#263624] transition duration-300"
                                            >
                                                Browse Properties
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Settings Tab */}
                        {activeTab === 'settings' && (
                            <ProfileEdit />
                        )}
                    </div>
                </div>
            </main>


        </div>
    );
};
