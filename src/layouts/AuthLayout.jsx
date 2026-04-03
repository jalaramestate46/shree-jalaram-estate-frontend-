import { useEffect, useState } from 'react';
import { FiMail, FiArrowLeft } from 'react-icons/fi';
import { Link, Outlet, useLocation } from 'react-router-dom';

export const AuthLayout = ({ children, title, subtitle }) => {

    const location = useLocation();
    const path = location.pathname;

    useEffect(() => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })

    }, [path]);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">

            {/* Main Content */}
            <main className="flex-grow flex items-center justify-center py-12">
                <div className="w-full max-w-md px-4">
                    <div className="bg-white rounded-xl shadow-md overflow-hidden">
                        <div className="p-1 bg-gradient-to-r from-blue-500 to-blue-700"></div>
                        <div className="px-8 py-8">
                            <div className="text-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
                                <p className="text-gray-600 mt-2">{subtitle}</p>
                            </div>
                            <Outlet />

                            {children}
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-6">
                <div className="container mx-auto px-4 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} DreamHome Real Estate. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

// Forgot Password Page Component
export const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle forgot password logic
        console.log({ email });
    };

    return (
        <AuthLayout
            title="Reset Your Password"
            subtitle="Enter your email to receive a password reset link"
        >
            <form onSubmit={handleSubmit}>
                <InputField
                    icon={<FiMail className="text-gray-400" />}
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-300 font-medium mb-6"
                >
                    Send Reset Link
                </button>

                <div className="text-center">
                    <Link to="/login" className="inline-flex items-center text-blue-600 hover:text-blue-500 text-sm font-medium">
                        <FiArrowLeft className="mr-1" />
                        Back to sign in
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
};