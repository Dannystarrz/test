"use client"
import PageButton from '@/app/components/PageButton'
import Table from '@/app/components/Table'
import React from 'react'
import { useEffect, useState } from "react";
import * as yup from "yup";
import CreateModal from '@/app/components/CreateModal';

export default function Diocese() {

     const [diocese, setDiocese] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModal = ()=>{
        setIsModalOpen(true);
    }

  async function fetchDiocese() {
    try {
      const res = await fetch("/api/diocese");
      if (!res.ok) throw new Error("Failed to fetch diocese");
      const data = await res.json();
      setDiocese(data);
    } catch (err) {
      console.error("Error loading diocese:", err);
    } finally {
      setLoading(false);
    }
  }

     const handleCreate = async (newRow) => {
        try {
            const res = await fetch("/api/diocese", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newRow),
            });

            if (!res.ok) throw new Error("Failed to create row");

            const createdRow = await res.json();

            // Update table state immediately
            setDiocese((prev) => [...prev, createdRow]);

        } catch (err) {
            console.error(err);
            alert("Failed to create new Diocese");
        }finally{
          fetchDiocese();
        }
    };
  
  useEffect(() => {

    fetchDiocese();
  }, []);


      const fields = [
        { name: "Diocese", label: "Diocese Name", placeholder: "Enter Diocese" },
        { name: "DioceseCode", label: "Diocese Code", placeholder: "Enter Diocese code" },
        { name: "State", label: "State", placeholder: "Enter State" },
    ];

    const schema = yup.object().shape({
        Diocese: yup.string().required("Diocese name is required"),
        DioceseCode: yup.string().required("Diocese code is required"),
        State: yup.string().required("State is required"),
    });



  const columns = [
    { header: "ID", accessor: "Id" },
    { header: "Diocese", accessor: "Diocese" },
    { header: "DioceseCode", accessor: "DioceseCode" },
    { header: "State", accessor: "State" },
  ];

  if (loading) return <p className="p-4">Loading diocese...</p>;

  return (
        <div className="rounded-lg border border-[#E0E0E0] bg-white w-full p-6 h-full">
            <div className="flex items-center w-full justify-between">
                <p className="text-2xl font-medium">Diocese</p>
                <PageButton popModal={toggleModal}/>
            </div>
            <input type="text" className="w-full rounded-lg border border-[#E0E0E0] px-4 py-3 mt-4 bg-gray-50" placeholder="Search..." />
            <Table columns={columns}
                data={diocese}
                updateUrl={"/api/diocese"}
                refreshData={fetchDiocese}
                />
            <CreateModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmitData={handleCreate}
                fields={fields}
                schema={schema}
                title="Add New Diocese"
            />
        </div>
    )
}
