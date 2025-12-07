'use client';
import React, { useState } from 'react';
// Assuming you have a standard Button component configured (e.g., from shadcn/ui)
// If not, you can replace it with a standard <button> element.

type SelectDaysCountUiProps = {
    // The onSelect callback will send the final number of days (as a string) back to ChatBox
    onSelect: (value: string) => void;
};

// Define minimum and maximum days for the counter
const MIN_DAYS = 1;
const MAX_DAYS = 30;

function SelectDaysCountUi({ onSelect }: SelectDaysCountUiProps) {
    const [days, setDays] = useState<number>(7); // Default to 7 days

    const handleIncrement = () => {
        setDays(prev => Math.min(prev + 1, MAX_DAYS));
    };

    const handleDecrement = () => {
        setDays(prev => Math.max(prev - 1, MIN_DAYS));
    };
    
    const handleConfirm = () => {
        // Send the final selected number of days (converted to string)
        onSelect(`${days} Days`);
    };

    return (
        // The main container styled to look like the card in your image
        <div className='p-6 bg-white rounded-xl shadow-lg border border-gray-100 w-full max-w-sm mx-auto my-4'>
            
            <h3 className='text-lg font-semibold text-gray-700 text-center mb-6'>
                How many days do you want to travel?
            </h3>

            <div className='flex items-center justify-center space-x-4 mb-8'>
                
                {/* Minus Button */}
                <button
                    onClick={handleDecrement}
                    disabled={days === MIN_DAYS}
                    className={`h-12 w-12 rounded-full border-2 text-2xl font-bold transition-colors 
                                ${days === MIN_DAYS 
                                    ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                                    : 'bg-white border-gray-400 text-gray-800 hover:bg-gray-50'}`
                                }
                >
                    –
                </button>

                {/* Day Count Display */}
                <span className='text-4xl font-extrabold text-gray-900 w-24 text-center'>
                    {days} Days
                </span>
                
                {/* Plus Button */}
                <button
                    onClick={handleIncrement}
                    disabled={days === MAX_DAYS}
                    className={`h-12 w-12 rounded-full border-2 text-2xl font-bold transition-colors 
                                ${days === MAX_DAYS
                                    ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                                    : 'bg-white border-gray-400 text-gray-800 hover:bg-gray-50'}`
                                }
                >
                    +
                </button>

            </div>

            {/* Confirm Button */}
            <button
                onClick={handleConfirm}
                className='w-full py-3 text-white font-bold text-lg rounded-lg shadow-md 
                           bg-orange-600 hover:bg-orange-700 active:bg-orange-800 transition-colors'
            >
                Confirm
            </button>
        </div>
    );
}

export default SelectDaysCountUi;