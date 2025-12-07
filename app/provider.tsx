"use client";
import { useMutation } from 'convex/react';
import Header from './components/Header'
import { api } from '@/convex/_generated/api';
import { useUser } from '@clerk/nextjs';
import { useContext, useEffect, useState } from 'react';
import { User } from 'lucide-react';
import { UserDetailContext } from '@/context/UserDetailContext';
export default function Provider({ children }: { children: React.ReactNode }) {
  const CreateUser=useMutation(api.user.CreateNewUser)
  const [userDetails, setUserDetail] = useState<any>(null);
  const {user}=useUser();
  useEffect (() => {
    user&& CreateNewUser();
  },[user]);
  const CreateNewUser =async () => {
    if (user) {
    const result= await CreateUser({
      email: user?.emailAddresses[0]?.emailAddress,
      imageUrl: user?.imageUrl,
      name: user?.fullName??''
      
    })
    setUserDetail(result);
    }
  }
return (
  <UserDetailContext.Provider value={{}}>
    <Header />
    {children}
  </UserDetailContext.Provider>
);
}
export const useUserDetails=()=>{
  return useContext(UserDetailContext);
}




