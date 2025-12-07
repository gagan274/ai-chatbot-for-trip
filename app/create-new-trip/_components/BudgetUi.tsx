import React, { useState } from 'react';

// Define the budget options
export const SelectBudgetList = [
    {
        id: 1,
        title: 'Economy',
        range: 'Under $1,000',
        desc: 'Focus on maximum savings and value.',
        icon: '💵',
    },
    {
        id: 2,
        title: 'Mid-Range',
        range: '$1,000 - $3,000',
        desc: 'A comfortable balance of cost and quality.',
        icon: '💳',
    },
    {
        id: 3,
        title: 'Luxury',
        range: 'Over $3,000',
        desc: 'Prioritizing premium comfort and experiences.',
        icon: '💎',
    },
];

type BudgetUiProps = {
    // The onSelect callback will send the chosen budget title back to ChatBox
    onSelect: (value: string) => void;
};

function BudgetUi({ onSelect }: BudgetUiProps) {
    // State to track the ID of the currently selected option for styling
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const handleSelection = (item: typeof SelectBudgetList[0]) => {
        // 1. Update local state to visually highlight the selected item
        setSelectedId(item.id);

        // 2. Call the parent handler to submit the selection
        onSelect(item.title);
    };

    return (
        <div className='grid grid-cols-1 gap-3 my-3 w-full max-w-sm'>
            {SelectBudgetList.map((item, index) => (
                <div
                    key={index}
                    // Apply dynamic styling based on the selection state
                    className={`p-4 border rounded-xl shadow-sm cursor-pointer 
                                transition-all duration-300 transform 
                                ${selectedId === item.id
                                    ? 'border-green-500 bg-green-50 ring-2 ring-green-500 scale-[1.01]' // Selected State (using green for budget)
                                    : 'bg-white hover:border-gray-400 hover:scale-[1.01]'}` // Default/Hover State
                                }
                    onClick={() => handleSelection(item)}
                >
                    <div className='flex items-center justify-between mb-2'>
                        <h3 className='font-bold text-lg text-gray-800 flex items-center'>
                            <span className='text-xl mr-2'>{item.icon}</span>
                            {item.title}
                        </h3>
                        <p className='text-sm font-semibold text-green-700'>{item.range}</p>
                    </div>
                    <p className='text-xs text-gray-500 italic'>{item.desc}</p>
                </div>
            ))}
        </div>
    );
}

export default BudgetUi;