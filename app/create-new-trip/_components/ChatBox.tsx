    'use client';
    import { Button } from '@/components/ui/button';
    import { Textarea } from '@/components/ui/textarea';
    import { Send } from 'lucide-react';
    import React, { useCallback, useEffect, useState } from 'react';
    import axios from 'axios';

    // Ensure these import paths are correct for your project structure
    import EmptyBoxState from './EmptyBoxState';
    import GroupSize from '../_components/GroupSize'; 
    import BudgetUi from '../_components/BudgetUi'; 
    import FinalUi from '../_components/FinalUi';
    import SelectDaysCountUi from '../_components/SelectDaysUi';
    import { useMutation } from 'convex/react';
    import { api } from '@/convex/_generated/api'; 
    import { useUserDetails } from '@/app/provider'; 
    import { v4 as uuidv4 } from 'uuid'; 

    // --- TYPE DEFINITIONS ---
    type Message = {
        role: string,
        content: string;
        ui?: string,
    }

    // Define the structure for the complete trip plan data received from the API
    export type TripPlan = { // 👈 EXPORTED TYPE
        budget: string | null;
        group_size: string | null;
        duration: string | null;
        origin: string | null;
        destination: string | null;
        interests: string[] | null;
        itinerary: any; 
    }

    // Define the initial state for trip details
    const initialTripDetail: TripPlan = {
        budget: null,
        group_size: null,
        duration: null,
        origin: null,
        destination: null,
        interests: null,
        itinerary: null,
    };
    // ------------------------

    // --- NEW PROPS INTERFACE FOR STATE LIFTING ---
    interface ChatBoxProps {
        onTripPlanSaved: (plan: TripPlan) => void; // Function passed from CreateNewTripPage.tsx
    }

    // 🎯 Accept the prop here
    export default function ChatBox({ onTripPlanSaved }: ChatBoxProps) { 
        const [messages, setMessages] = useState<Message[]>([]);
        const [userInput, setUserInput] = useState<string>('');
        const [loading, setLoading] = useState<boolean>(false);
        const [isFinal, setIsFinal] = useState(false); 
        // Internal state is kept for rendering the FinalUi *inside* the chat box
        const [tripDetail, setTripDetail] = useState<TripPlan>(initialTripDetail); 

        const saveTripPlan = useMutation(api.tripDtetail.CreateTripPlan); 
        const { userDetail } = useUserDetails();

        /**
         * Handles sending the message to the AI model API.
         */
        const onsend = useCallback(async (messageContent?: string) => {
            
            const contentToSend = messageContent?.trim() || userInput.trim();

            if (contentToSend === '') return;

            setLoading(true);
            
            if (!messageContent) {
                setUserInput('');
            }

            const newMsg: Message = { role: 'user', content: contentToSend };
            const messagesForApi = [...messages, newMsg];
            setMessages((prev: Message[]) => [...prev, newMsg]);

            try {
                const result = await axios.post('/api/aimodel', {
                    messages: messagesForApi,
                    isFinal: isFinal 
                });

                const responseData = result.data;
                
                if (!isFinal) {
                    // Conversation phase
                    setMessages((prev: Message[]) => [...prev, {
                        role: 'assistant',
                        content: responseData?.resp,
                        ui: responseData?.ui
                    }]);
                } else {
                    // Final generation phase
                    const trip_id = uuidv4(); 
                    const finalTripPlan: TripPlan = responseData?.trip_plan || initialTripDetail;
                    
                    // Saving to Convex
                    const currentUserId = userDetail?.email; 

                    if (!currentUserId || typeof currentUserId !== 'string') { 
                        console.error("FAILURE: Cannot save trip plan because user email is missing or invalid:", currentUserId);
                        setMessages(prev => [...prev, {
                            role: 'assistant',
                            content: "I can't save the trip plan. Please ensure you are logged in.",
                        }]);
                    } else {
                        try {
                            const savedResult = await saveTripPlan({
                                tripDetails: finalTripPlan, 
                                userExternalId: currentUserId, 
                                tripId: trip_id, 
                            });
                            console.log("SUCCESS: Trip Plan saved with ID:", savedResult);
                        } catch (saveError) {
                            console.error("FAILURE: Error saving trip plan to Convex:", saveError);
                            setMessages(prev => [...prev, {
                                role: 'assistant',
                                content: `Failed to save the trip plan.`,
                            }]);
                        }
                    }

                    // 🎯 CRITICAL: LIFT STATE - Pass the final data up to the parent component
                    onTripPlanSaved(finalTripPlan); 
                    
                    // Update local state (for FinalUi card visibility inside chat)
                    setTripDetail(finalTripPlan); 
                    
                    // Add a final assistant message to display FinalUi 
                    setMessages((prev: Message[]) => [...prev, {
                        role: 'assistant',
                        content: "Great! Your personalized trip plan is ready.",
                        ui: 'final' // Force UI to display FinalUi after the API call finishes
                    }]);
                }

            } catch (error) {
                console.error("API call failed:", error);
                // Add a friendly error message to the chat
                setMessages((prev: Message[]) => [...prev, {
                    role: 'assistant',
                    content: "Oops! Something went wrong while talking to the model. Please try again.",
                }]);
            }
            
            setLoading(false);
        }, [messages, userInput, isFinal, saveTripPlan, userDetail?.email, onTripPlanSaved]); // 👈 Added onTripPlanSaved dependency

        // Effect to check if the final plan should be triggered
        useEffect(() => {
            const lastMessage = messages[messages.length - 1];
            
            if (lastMessage?.role === 'assistant' && lastMessage.ui === 'final' && !isFinal) {
                
                setIsFinal(true);
                
                setTimeout(() => {
                    onsend('ok, proceed');
                }, 0); 
                
                console.log("Transitioning to FINAL generation...");
            }
        }, [messages, onsend, isFinal]); 

        
        // Generative UI Renderer
        const RenderGenerativeUi = (ui: string) => {
            const normalizedUi = ui.toLowerCase(); 

            if (normalizedUi === 'budget') {
                return (<BudgetUi onSelect={onsend} />);
            } else if (normalizedUi === 'groupsize') {
                return (<GroupSize onSelect={onsend} />);
            } 
            else if (normalizedUi === 'selectdays' || normalizedUi === 'tripduration') {
                return (<SelectDaysCountUi onSelect={onsend} />);
            }
            else if (normalizedUi === 'final' || normalizedUi === 'itinerary' || normalizedUi === 'viewtrip') {
                // Use the internal state for rendering the card inside the chat
                return (<FinalUi tripData={tripDetail} />); 
            }
            
            return null
        }

        // Guardrail for SSR/Client state mismatch
        if (!userDetail && typeof window === 'undefined') {
            return null;
        }


        return (
            <div className='h-[85vh] flex flex-col'>
                
                {/* Messages Display */}
                <section className='flex-1 overflow-y-auto px-4'>
                    {/* Empty Box State */}
                    {messages?.length === 0 &&
                        <EmptyBoxState onSelectOption={(v: string) => onsend(v)} />}

                    {messages.map((msg: Message, index) => (
                        msg.role === 'user' ? (
                            <div key={index} className='flex justify-end mt-2'>
                                <div className='max-w-lg bg-primary text-white px-4 py-2 rounded-lg'>
                                    {msg.content}
                                </div>
                            </div>
                        ) : (
                            <div key={index} className='flex justify-start mt-2'>
                                <div className='max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg'>
                                    {msg.content}
                                    {/* UI Rendering */}
                                    {msg.ui && RenderGenerativeUi(msg.ui)} 
                                </div>
                            </div>
                        )
                    ))}

                    {/* Loading State */}
                    {loading && (
                        <div className='flex justify-start mt-2'>
                            <div className='max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg'>
                                <div className="flex space-x-1">
                                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-0"></span>
                                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></span>
                                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-400"></span>
                                </div>
                            </div>
                        </div>
                    )}
                </section>
                
                {/* Input Section */}
                <section>
                    <div className='border rounded-2xl p-4 relative mt-4'>
                        <Textarea
                            placeholder="Say something..."
                            className="w-full p-4 border border-gray-300 rounded-lg resize-none h-32 focus:outline-none focus:ring-2 focus:ring-primary"
                            onChange={(event) => setUserInput(event.target.value)}
                            value={userInput}
                            disabled={loading}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey && !loading && userInput.trim() !== '') {
                                    e.preventDefault();
                                    onsend();
                                }
                            }}
                        />

                        <Button 
                            size={'icon'} 
                            className='absolute bottom-6 right-6' 
                            onClick={() => onsend()}
                            disabled={loading || userInput.trim() === ''}
                        >
                            <Send className='h-4 w-4' />
                        </Button>
                    </div>
                </section>
            </div>
        );
    }