"use client"
import React from 'react'
import Action from '../components/Action'

export default function Dashboard() {
    return (
        <div className="w-full h-full overflow-y-scroll">
            <p className="font-medium text-xl">Church Management Dashboard</p>
            <p className="text-gray-400">Manage your church entities and records efficiently</p>
            <div className="flex flex-wrap gap-4 w-full py-6">

                <Action text={"Manage Chaplains"} route={"chaplain"}/>
                <Action text={"Manage Coordinators"} route={"coordinator"}/>
                <Action text={"Manage Diocese"} route={"diocese"}/>
                <Action text={"Manage Province"} route={"province"}/>
                <Action text={"Manage Roles"} route={"roles"}/>
                <Action text={"Manage Users"} route={"users"}/>
                <Action text={"Manage Participation Form"} route={"participationform"}/>

            </div>
        </div>
    )
}
