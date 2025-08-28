"use client"
import React from 'react'

        export default function PageButton({popModal}) {
        return (
            <button className="rounded-lg bg-[#03064B] hover:bg-[#060D9D] text-white flex items-center justify-center py-3 px-5"
            onClick={()=>popModal()}
            >
                <p className="text-xl font-medium">Add New</p>
            </button>)
        }
