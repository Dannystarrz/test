"use client"
import React from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { AuthProvider, useAuth } from '../contexts/AuthContext';

function DashboardContent({children}) {

    const navigate= useRouter();
    const pathName = usePathname();
    
    const { user, logout } = useAuth();

  return (

    <div className="flex w-full h-screen max-h-screen">
        <div className="h-full flex flex-col w-[18%] pt-6 border-r border-r-[#E0E0E0]">
            <h1 className="pl-4 text-xl font-bold">Church Portal</h1>
            <p className="pl-4 text-sm text-gray-500 font-medium mt-10">Management</p>
            <div>
                <div className={`w-full flex py-3 hover:bg-[#E0E0E0] hover:cursor-pointer ${pathName === "/dashboard" && "bg-[#E0E0E0] text-black"} hover:text-black text-gray-500 pl-6`} 
                onClick={()=>navigate.push("/dashboard")}
                ><p>Dashboard</p></div>
                {user?.role === "Admin" &&<div className={`w-full flex py-3 hover:bg-[#E0E0E0] hover:cursor-pointer ${pathName === "/dashboard/chaplain" && "bg-[#E0E0E0] text-black"} hover:text-black text-gray-500 pl-6`}
                onClick={()=>navigate.push("/dashboard/chaplain")}
                ><p>Chaplains</p></div>}
                {user?.role === "Admin" &&<div className={`w-full flex py-3 hover:bg-[#E0E0E0] hover:cursor-pointer ${pathName === "/dashboard/coordinator" && "bg-[#E0E0E0] text-black"} hover:text-black text-gray-500 pl-6`}
                onClick={()=>navigate.push("/dashboard/coordinator")}
                ><p>Coordinators</p></div>}
                {user?.role === "Admin" &&<div className={`w-full flex py-3 hover:bg-[#E0E0E0] hover:cursor-pointer ${pathName === "/dashboard/diocese" && "bg-[#E0E0E0] text-black"} hover:text-black text-gray-500 pl-6`}
                onClick={()=>navigate.push("/dashboard/diocese")}
                ><p>Diocese</p></div>}
                {user &&<div className={`w-full flex py-3 hover:bg-[#E0E0E0] hover:cursor-pointer ${pathName === "/dashboard/participationform" && "bg-[#E0E0E0] text-black"} hover:text-black text-gray-500 pl-6`}
                onClick={()=>navigate.push("/dashboard/participationform")}
                ><p>Participation Form</p></div>}
                {user?.role === "Admin" &&<div className={`w-full flex py-3 hover:bg-[#E0E0E0] hover:cursor-pointer ${pathName === "/dashboard/province" && "bg-[#E0E0E0] text-black"} hover:text-black text-gray-500 pl-6`}
                onClick={()=>navigate.push("/dashboard/province")}
                ><p>Province</p></div>}
                {user?.role === "Admin" &&<div className={`w-full flex py-3 hover:bg-[#E0E0E0] hover:cursor-pointer ${pathName === "/dashboard/roles" && "bg-[#E0E0E0] text-black"} hover:text-black text-gray-500 pl-6`}
                onClick={()=>navigate.push("/dashboard/roles")}
                ><p>Roles</p></div>}
                {user?.role === "Admin" &&<div className={`w-full flex py-3 hover:bg-[#E0E0E0] hover:cursor-pointer ${pathName === "/dashboard/users" && "bg-[#E0E0E0] text-black"} hover:text-black text-gray-500 pl-6`}
                onClick={()=>navigate.push("/dashboard/users")}
                ><p>Users</p></div>}
                <div className={`w-full flex py-3 hover:bg-red-800 hover:cursor-pointer bg-red-500 text-white pl-6`}
                onClick={()=>{
                    logout();
                    navigate.push("/")}}
                ><p>Logout</p></div>
              
            </div>
        </div>
        <div className="w-[82%] max-h-full flex flex-col">
            <div className="w-full p-4 border-b border-b-[#E0E0E0] font-medium text-lg"><p>Church Management Portal</p></div>
            <div className="grow bg-gray-50 p-8">
                {children}
            </div>
        </div>
    </div>
  )
}


export default function DashboardLayout({ children }) {
  return (
    <AuthProvider>
      <DashboardContent>{children}</DashboardContent>
    </AuthProvider>
  );
}
