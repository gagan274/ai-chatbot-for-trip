'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SignInButton, useUser } from '@clerk/nextjs';
import { u } from 'motion/react-client';

const menuOptions = [
  { name: 'Home', path: '/' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Contact Us', path: '/contact-us' }
];

function Header() {
  const {user}=useUser();
  return (
    <div className='flex justify-between items-center p-4'>
      <div className='flex gap-2 items-center'>
        <Image src={'/logo.svg'} alt='logo' width={40} height={40} />
        <h2 className='font-bold text-xl'> AI TRIP PLANNER</h2>
      </div>

      <div className='flex gap-8 items-center'>
        {menuOptions.map((menu) => (
          <Link key={menu.path} href={menu.path}>
            <h2 className='text-lg hover:scale-105 transition-all hover:text-primary texy-bold'>
              {menu.name}
            </h2>
          </Link>
        ))}
      </div>

      <div>
  {!user ? (
    <SignInButton mode="modal">
      <Button>Get started</Button>
    </SignInButton>
  ) : (<Link href={'/create-new-trip'}>
    <Button>Create New Trip</Button>
  
  </Link>)}
</div>
</div>
);
}

export default Header;
