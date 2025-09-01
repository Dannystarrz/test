"use client"
import { useRouter } from 'next/navigation'
import React from 'react'


export default function Action({text, route}) {

  const navigate= useRouter();

  return (
    <div className={"bg-white hover:bg-gray-100 border border-[#E0E0E0] text-xl font-medium rounded-lg p-10 flex gap-2 items-center justify-center shadow-md w-1/3 h-1/4"}
    onClick={()=>navigate.push(`/dashboard/${route}`)}
    >
        {text||"text"}
    </div>
  )
}
