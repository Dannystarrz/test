"use client"
import CreateModal from '@/app/components/CreateModal';
import PageButton from '@/app/components/PageButton'
import Table from '@/app/components/Table'
import React from 'react'
import { useEffect, useState } from "react";
import * as yup from "yup";

export default function Chaplain() {

    const [chaplains, setChaplains] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    async function fetchChaplains() {
        try {
            const res = await fetch("/api/chaplain");
            if (!res.ok) throw new Error("Failed to fetch chaplains");
            const data = await res.json();
            setChaplains(data);
        } catch (err) {
            console.error("Error loading chaplains:", err);
        } finally {
            setLoading(false);
        }
    }

    const toggleModal = ()=>{
        setIsModalOpen(true);
    }

    const handleCreate = async (newRow) => {
        try {
            const res = await fetch("/api/chaplain", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newRow),
            });

            if (!res.ok) throw new Error("Failed to create row");

            const createdRow = await res.json();

            // Update table state immediately
            setChaplains((prev) => [...prev, createdRow]);

        } catch (err) {
            console.error(err);
            alert("Failed to create new chaplain");
        }finally{
          fetchChaplains();
        }
    };

    useEffect(() => {

        fetchChaplains();
    }, []);



    const fields = [
        { name: "Chaplain", label: "Chaplain Name", placeholder: "Enter name" },
        { name: "PhoneNumber", label: "Phone Number", placeholder: "Enter phone" },
        { name: "Email", label: "Email", placeholder: "Enter email", type: "email" },
    ];

    const schema = yup.object().shape({
        Chaplain: yup.string().required("Chaplain name is required"),
        PhoneNumber: yup
            .string()
            .matches(/^[0-9]+$/, "Phone number must be digits only")
            .min(10, "Phone number must be at least 10 digits")
            .required("Phone number is required"),
        Email: yup.string().email("Invalid email").required("Email is required"),
    });


    const columns = [
        { header: "ID", accessor: "Id" },
        { header: "Chaplain", accessor: "Chaplain" },
        { header: "Phone Number", accessor: "PhoneNumber" },
        { header: "Email", accessor: "Email" },
    ];

    if (loading) return <p className="p-4">Loading chaplains...</p>;

    return (
        <div className="rounded-lg border border-[#E0E0E0] bg-white w-full p-6 h-full">
            <div className="flex items-center w-full justify-between">
                <p className="text-2xl font-medium">Chaplains</p>
                <PageButton popModal={toggleModal} />
            </div>
            <input type="text" className="w-full rounded-lg border border-[#E0E0E0] px-4 py-3 mt-4 bg-gray-50" placeholder="Search..." />
            <Table columns={columns}
                data={chaplains}
                updateUrl={"/api/chaplain"}
                refreshData={fetchChaplains}
            />
            <CreateModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmitData={handleCreate}
                fields={fields}
                schema={schema}
                title="Add New Chaplain"
            />
        </div>
    )
}
