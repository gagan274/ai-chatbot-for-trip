import React, { useState } from 'react'

export const SelectTravelesList = [
    {
        id: 1,
        title: 'Just Me',
        desc: 'A sole traveler in exploration',
        icon: '✈️',
        people: '1'
    },
    {
        id: 2,
        title: 'A Couple',
        desc: 'Two travelers in tandem',
        icon: '🥂',
        people: '2 People'
    },
    {
        id: 3,
        title: 'Family',
        desc: 'A group of fun loving adv',
        icon: '🏡',
        people: '3 to 5 People'
    },
    {
        id: 4,
        title: 'Friends',
        desc: 'A bunch of thrill-seekers',
        icon: '⛵',
        people: '5 to 10 People'
    },
]

type GroupSizeProps = {
    onSelect: (value: string) => void;
};

function GroupSize({ onSelect }: GroupSizeProps) {
    // 💡 ADD STATE: Track the ID of the currently selected option
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const handleSelection = (item: typeof SelectTravelesList[0]) => {
        // Set local state to visually highlight the card
        setSelectedId(item.id);
        
        // Call the parent handler to submit the selection
        onSelect(item.title);
    };

    return (
        <div className='grid grid-cols-2 gap-3 my-3 w-full max-w-sm'>
            {SelectTravelesList.map((item, index) => (
                <div 
                    key={index} 
                    // 💡 ADD DYNAMIC STYLING AND ANIMATION
                    className={`p-3 border rounded-xl shadow-md cursor-pointer 
                                transition-all duration-300 transform 
                                ${selectedId === item.id 
                                    ? 'border-primary bg-primary/10 ring-2 ring-primary scale-100' // Selected State
                                    : 'bg-white hover:border-primary/50 hover:scale-[1.02]'}` // Default/Hover State
                                }
                    onClick={() => handleSelection(item)} // Pass the full item object
                >
                    <div className='text-3xl mb-1'>{item.icon}</div>
                    <h3 className='font-bold text-gray-800'>{item.title}</h3> 
                    <p className='text-xs text-gray-600 mt-1'>{item.desc}</p>
                    <p className='text-xs text-gray-400 mt-1'>({item.people})</p>
                </div>
            ))} 
        </div>
    )
}

export default GroupSize;