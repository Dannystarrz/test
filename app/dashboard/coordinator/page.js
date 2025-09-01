"use client"
import PageButton from '@/app/components/PageButton'
import Table from '@/app/components/Table'
import React from 'react'
import { useEffect, useState } from "react";
import * as yup from "yup";
import CreateModal from '@/app/components/CreateModal';

export default function Coordinator() {

     const [coordinators, setCoordinators] = useState([]);
  const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

   const toggleModal = ()=>{
        setIsModalOpen(true);
    }

  async function fetchCoordinators() {
    try {
      const res = await fetch("/api/coordinator");
      if (!res.ok) throw new Error("Failed to fetch coordinators");
      const data = await res.json();
      setCoordinators(data);
    } catch (err) {
      console.error("Error loading coordinators:", err);
    } finally {
      setLoading(false);
    }
  }

      const handleCreate = async (newRow) => {
        try {
            const res = await fetch("/api/coordinator", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newRow),
            });

            if (!res.ok) throw new Error("Failed to create row");

            const createdRow = await res.json();

            // Update table state immediately
            setCoordinators((prev) => [...prev, createdRow]);

        } catch (err) {
            console.error(err);
            alert("Failed to create new coordinator");
        }finally{
          fetchCoordinators();
        }
    };

  useEffect(() => {

    fetchCoordinators();
  }, []);



  
    const fields = [
        { name: "Coordinator", label: "Coordinator Name", placeholder: "Enter name" },
        { name: "PhoneNumber", label: "Phone Number", placeholder: "Enter phone" },
        { name: "Email", label: "Email", placeholder: "Enter email", type: "email" },
    ];

    const schema = yup.object().shape({
        Coordinator: yup.string().required("Coordinator name is required"),
        PhoneNumber: yup
            .string()
            .matches(/^[0-9]+$/, "Phone number must be digits only")
            .min(10, "Phone number must be at least 10 digits")
            .required("Phone number is required"),
        Email: yup.string().email("Invalid email").required("Email is required"),
    });


  const columns = [
    { header: "ID", accessor: "Id" },
    { header: "Coordinator", accessor: "Coordinator" },
    { header: "Phone Number", accessor: "PhoneNumber" },
    { header: "Email", accessor: "Email" },
  ];

  if (loading) return <p className="p-4">Loading coordinators...</p>;

  return (
        <div className="rounded-lg border border-[#E0E0E0] bg-white w-full p-6 h-full">
            <div className="flex items-center w-full justify-between">
                <p className="text-2xl font-medium">Coordinators</p>
                <PageButton popModal={toggleModal}/>
            </div>
            <input type="text" className="w-full rounded-lg border border-[#E0E0E0] px-4 py-3 mt-4 bg-gray-50" placeholder="Search..." />
            <Table columns={columns}
                data={coordinators}
                updateUrl={"/api/coordinator"}
                refreshData={fetchCoordinators}
                />
            <CreateModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmitData={handleCreate}
                fields={fields}
                schema={schema}
                title="Add New Coordinator"
            />
        </div>
    )
}
