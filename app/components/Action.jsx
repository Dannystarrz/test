import React from 'react'

export default function Action({text}) {
  return (
    <div className={"bg-white border border-[#E0E0E0] text-xl font-medium rounded-lg p-10 flex gap-2 items-center justify-center shadow-md w-1/3 h-1/4"}
    >
        {text||"text"}
    </div>
  )
}
