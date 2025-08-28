"use client"
import React from 'react'
import PageButton from './PageButton'
import Table from './Table'

export default function Pages({ pageName }) {

    const columns = [
        { header: "Name", accessor: "name" },
        { header: "Phone Number", accessor: "phone" },
        { header: "Email", accessor: "email" },
    ];

    const data = [
        { name: "Fr. John Smith", phone: "+1 (555) 123-4567", email: "john.smith@parish.org" },
        { name: "Fr. Michael Johnson", phone: "+1 (555) 234-5678", email: "michael.johnson@parish.org" },
    ];

    const handleEdit = (row) => console.log("Edit", row);
    const handleDelete = (row) => console.log("Delete", row);


    return (
        <div className="rounded-lg border border-[#E0E0E0] bg-white w-full p-6 h-full">
            <div className="flex items-center w-full justify-between">
                <p className="text-2xl font-medium">{pageName || "Page Name"}</p>
                <PageButton />
            </div>
            <input type="text" className="w-full rounded-lg border border-[#E0E0E0] px-4 py-3 mt-4 bg-gray-50" placeholder="Search..." />
            <Table columns={columns}
                data={data}
                onEdit={handleEdit}
                onDelete={handleDelete} />
        </div>
    )
}
