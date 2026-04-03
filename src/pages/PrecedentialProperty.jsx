import React, { useEffect, useState } from 'react'
import Alert from '@/components/Alert';
import PropertyGrid from '@/components/PropertyGrid';
import { propertyService } from '@/service/propertyService';
import { useLocation } from 'react-router-dom'
import { toast } from 'react-toastify';

export default function PrecedentialProperty() {

    const location = useLocation();

    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [properties, setProperties] = useState([])

    const fetchProperties = async () => {
        try {
            const propertyType = location.pathname === "/residential" ? "Residential" : "Commercial";
            const response = await propertyService.search({ propertyType })
            setProperties(response.data);
        } catch (error) {
            setErrorMessage("Something went wrong");
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    }


    useEffect(() => {

        fetchProperties();

    }, []);


    return (
        <div className="w-full min-h-screen">

            <section className="bg-blue-700 text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-3xl font-bold mb-3">
                            Explore {location.pathname === "/residential" ? "Residential" : "Commercial"} Properties In Surat
                        </h1>
                        <p className="text-blue-100">
                            Browse verified {location.pathname === "/residential" ? "homes, plots, apartments, and bungalows" : "shops, offices, showrooms, and commercial plots"} with trusted local guidance.
                        </p>
                    </div>
                </div>
            </section>

            {errorMessage && <Alert message={errorMessage} />}

            {loading ? <PropertyGrid
                filteredProperties={Array.from(new Array(10))}
            /> :
                <div className="container p-4">
                    <PropertyGrid
                        filteredProperties={properties}
                    />
                </div>}
        </div>
    )
}
