'use client';

import { useState } from 'react';
import ChatBox, { TripPlan } from './_components/ChatBox';
import Iti from './_components/itinerary';

export default function CreateNewTripPage() {
  const [finalTrip, setFinalTrip] = useState<TripPlan | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 px-10">

      {/* LEFT – CHAT */}
      <div>
        <ChatBox onTripPlanSaved={setFinalTrip} />
      </div>

      {/* RIGHT – ITINERARY VIEW ✅ */}
      <div>
        <Iti />
      </div>

    </div>
  );
}
