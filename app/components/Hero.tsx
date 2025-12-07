  "use client"
  import React from 'react'
  import { Textarea } from '@/components/ui/textarea'
  import { Button } from '@/components/ui/button';
  import { Map, PlaneTakeoff, Wallet, Binoculars, Send, ArrowDown } from 'lucide-react';
  import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"
  import { useUser } from '@clerk/nextjs';
  import { useRouter } from "next/navigation";
  export const suggestions = [
    {
      title: "Create a trip itinerary",
      icon: <Map className="h-5 w-5 text-black" />,
      description: "Get a full day-by-day travel itinerary tailored to your preferences."
    },
    {
      title: "Plan flights & travel",
      icon: <PlaneTakeoff className="h-5 w-5 text-black" />,
      description: "Find the best routes, travel times, and transport options."
    },
    {
      title: "Estimate your budget",
      icon: <Wallet className="h-5 w-5 text-black" />,
      description: "Get cost breakdown for hotels, food, transport, and attractions."
    },
    {
      title: "Explore activities",
      icon: <Binoculars className="h-5 w-5 text-black" />,
      description: "Discover attractions, adventures, and hidden gems."
    },
  ];

  const Hero = () => {
  const { user }= useUser();
  const router = useRouter();
  const onSend = () => {
      if(!user){
        router.push('/sign-in');
        return;     
      }
      router.push('/create-new-trip');

    }
    return (
      <div className='mt-24 flex items-center fles-col'>
        <div className='max-w-3xl mx-auto text-center px-4'>
          <h1 className='text-xl md:text-5xl font-bold whitespace-nowrap'>
            Hey there, I'm your AI <span className='text-primary'>Trip Planner!</span>
          </h1>

          <p className='text-lg mt-2'>
            Let’s plan your perfect trip—just tell me the details.
          </p>

          <div className='border rounded-2xl p-4 relative mt-4'>
            <Textarea
              placeholder="E.g., I want to visit Paris for 5 days in June. My budget is $2000. I enjoy art, history, and food."
              className="w-full p-4 border border-gray-300 rounded-lg resize-none h-32 focus:outline-none focus:ring-2 focus:ring-primary"
            />

            <Button size={'icon'} className='absolute bottom-6 right-6' onClick={()=>onSend()}>
              <Send className='h-4 w-4' />
            </Button>
          </div>

          <div className='flex gap-5'>
            {suggestions.map((suggestion, index) => (
            <div key={index} className='flex items-center gap-2 border rounded-full p-2 cursor-pointer hover:bg-primary hover:text-white'>
    {suggestion.icon}
    <h2 className='text-sm font-medium whitespace-nowrap' color='black'>
      {suggestion.title}
    </h2>
  </div>


            ))}
          </div>
          <h2 className="my-7 flex items-center justify-center gap-2 text-center text-lg">
  Not Sure Where to Start? <strong>See How it Works</strong> <ArrowDown className="animate-bounce" />

</h2>

          <HeroVideoDialog
    className="block dark:hidden"
    animationStyle="from-center"
    videoSrc="https://www.example.com/dummy-video"
    thumbnailSrc="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1200"
    thumbnailAlt="Video Thumbnail"
  />


        </div>
      </div>
    )
  }

  export default Hero;
