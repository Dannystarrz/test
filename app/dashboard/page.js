"use client"
import React from 'react'
import Action from '../components/Action'

export default function Dashboard() {
    return (
        <div className="w-full h-full overflow-y-scroll">
            <p>Church Management Dashboard</p>
            <p>Manage your church entities and records efficiently</p>
            <div className="flex flex-wrap gap-4 w-full py-6">

                <Action text={"Manage Chaplains"} />
                <Action text={"Manage Coordinators"} />
                <Action text={"Manage Diocese"} />
                <Action text={"Manage Province"} />
                <Action text={"Manage Roles"} />
                <Action text={"Manage Users"} />
                <Action text={"Manage Participation Form"} />

            </div>
        </div>
    )
}
