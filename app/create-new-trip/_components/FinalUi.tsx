'use client'; 
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button'; 

// Shared TripPlan type
export type TripPlan = {
    budget: string | null;
    group_size: string | null;
    duration: string | null;
    origin: string | null;
    destination: string | null;
    interests: string[] | null;
    itinerary: any; 
}

// Props
interface FinalUiProps {
    tripData: TripPlan;
}

const FinalUiContent = {
    loadingTitle: "Planning your dream trip...",
    loadingText: "Gathering best destinations, activities, and travel details for you.",
    viewButtonText: "View Trip",
};

export default function FinalUi({ tripData }: FinalUiProps) {
    const [uiState, setUiState] = useState<'generating' | 'ready'>('generating');
    
    useEffect(() => {
        if (tripData?.itinerary) {
            setUiState('ready');
        } else {
            const timer = setTimeout(() => setUiState('ready'), 3000);
            return () => clearTimeout(timer);
        }
    }, [tripData]);

    // ✅ Smooth scroll to itinerary
    const handleViewTrip = () => {
        const el = document.getElementById('itinerary-view');
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };
    
    const isReady = uiState === 'ready';

    return (
        <div className='w-full max-w-md mx-auto my-4'>
            <p className='text-sm text-gray-800 mb-4'>
                **Thank you!** The final plan for **{tripData.destination || 'your destination'}** is being finalized.
            </p>

            <div className={`p-6 rounded-xl shadow-xl transition-all duration-500 
                            ${isReady ? 'bg-white border-4 border-orange-500' : 'bg-gray-50 border border-gray-200'}`}
            >
                <div className='flex justify-center mb-4'>
                    <div className='text-4xl text-orange-500'>
                        <span role="img" aria-label="Travel Logo">✈️</span>
                    </div>
                </div>

                <h3 className='text-xl font-bold text-center mb-2 text-gray-800 flex items-center justify-center'>
                    <span className='mr-2 text-2xl'>🚀</span>
                    {FinalUiContent.loadingTitle}
                    {!isReady && (
                        <span className="ml-2 flex space-x-1">
                            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse delay-0"></span>
                            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse delay-150"></span>
                            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse delay-300"></span>
                        </span>
                    )}
                </h3>

                <p className='text-sm text-gray-500 text-center mb-6'>
                    {FinalUiContent.loadingText}
                </p>

                <Button
                    onClick={handleViewTrip}
                    disabled={!isReady} 
                    className={`w-full py-3 font-bold text-lg rounded-lg transition-all duration-300 transform 
                                ${isReady 
                                    ? 'bg-orange-600 hover:bg-orange-700 text-white shadow-lg' 
                                    : 'bg-gray-300 text-gray-600 cursor-wait'}`}
                >
                    {FinalUiContent.viewButtonText}
                </Button>
            </div>
        </div>
    );
}
