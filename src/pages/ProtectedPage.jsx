import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import AccessDenied from '@/components/AccessDenied';

export default function ProtectedPage({ role }) {
    const { user, loggedIn } = useSelector((state) => state.auth);
    
    if (!loggedIn) {
        return <Navigate to="/login" replace />;
    }

    if (role && user.role !== role) {
        return <AccessDenied />;
    }

    return <Outlet />;
};