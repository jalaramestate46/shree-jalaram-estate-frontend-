import { authService } from '@/service/authService';
import { setUser } from '@/redux/slices/authSlice';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux'
import Input from '../forms/Input';
import { zodResolver } from '@hookform/resolvers/zod';
import { updateUserSchema } from '@/schema/auth.schema';
import Alert from '../Alert';

export default function ProfileEdit() {

    const dispatch = useDispatch();
    const { user, accessToken, refreshToken } = useSelector((state) => state.auth);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const { handleSubmit, formState: { errors }, register } = useForm({
        defaultValues: {
            username: user?.username || "",
            fullName: user?.fullName || "",
            email: user?.email || "",
            mobile: user?.mobile || "",
        },
        resolver: zodResolver(updateUserSchema)
    })


    const updateData = async (data) => {
        setSuccessMessage("");
        setErrorMessage("");
        try {
            const response = await authService.updateUser(user._id, data);
            if (response?.data) {
                dispatch(setUser({ user: response.data, accessToken, refreshToken }));
            }
            setSuccessMessage(response.message || "Profile updated successfully.");

        } catch (error) {
            setErrorMessage(error?.message || "Unable to update profile.");
        }
    }

    return (
        <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Account Information</h3>

            {successMessage && <Alert variant="success" message={successMessage} />}
            {errorMessage && <Alert variant="error" message={errorMessage} />}

            <form onSubmit={handleSubmit(updateData)} className="space-y-6">


                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>

                        <input
                            {...register("fullName",
                                {
                                    required: true,
                                }
                            )}
                            type="text"
                            id="fullName"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />

                        {errors.fullName && (
                            <p className="text-red-600 text-xs my-1">
                                {errors.fullName.message}
                            </p>
                        )}
                    </div>
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                        <input
                            {...register("username",
                                {
                                    required: true,
                                }
                            )}
                            type="text"
                            id="username"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        // readOnly
                        />

                        {errors.username && (
                            <p className="text-red-600 text-xs my-1">
                                {errors.username.message}
                            </p>
                        )}
                    </div>
                </div>

                <div className="relative w-full">
                    <Input
                        {...register("email", {
                            required: true,
                        })}
                        type="email"
                        placeholder="admin@admin.com"
                        className={`${errors.email ? "border-red-600" : ""}`}
                        fullWidth
                    />

                    {errors.email && (
                        <p className="text-red-600 text-xs my-1">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                        {...register("mobile",
                            {
                                required: true,
                            }
                        )}
                        type="tel"
                        id="phone"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    {errors.mobile && (
                        <p className="text-red-600 text-xs my-1">
                            {errors.mobile.message}
                        </p>
                    )}
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
                    >
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    )
}
