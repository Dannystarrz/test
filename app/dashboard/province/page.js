"use client"
import PageButton from '@/app/components/PageButton'
import Table from '@/app/components/Table'
import React from 'react'
import { useEffect, useState } from "react";
import * as yup from "yup";
import CreateModal from '@/app/components/CreateModal';

export default function Province() {

     const [province, setProvince] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModal = ()=>{
        setIsModalOpen(true);
    }

  async function fetchProvince() {
    try {
      const res = await fetch("/api/province");
      if (!res.ok) throw new Error("Failed to fetch province");
      const data = await res.json();
      setProvince(data);
    } catch (err) {
      console.error("Error loading province:", err);
    } finally {
      setLoading(false);
    }
  }

        const handleCreate = async (newRow) => {
        try {
            const res = await fetch("/api/province", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newRow),
            });

            if (!res.ok) throw new Error("Failed to create row");

            const createdRow = await res.json();

            // Update table state immediately
            setProvince((prev) => [...prev, createdRow]);

        } catch (err) {
            console.error(err);
            alert("Failed to create new Province");
        }finally{
          fetchProvince();
        }
    };

  useEffect(() => {

    fetchProvince();
  }, []);

      const fields = [
        { name: "ProvinceCode", label: "Province Code", placeholder: "Enter province code" },
        { name: "Branch", label: "Branch", placeholder: "Enter province branch" },
    ];

    const schema = yup.object().shape({
        ProvinceCode: yup.string().required("Province code is required"),
        Branch: yup.string().required("Province branch is required"),
    });


  const columns = [
    { header: "ID", accessor: "Id" },
    { header: "ProvinceCode", accessor: "ProvinceCode" },
    { header: "Branch", accessor: "Branch" },
  ];

  if (loading) return <p className="p-4">Loading Province...</p>;

  return (
        <div className="rounded-lg border border-[#E0E0E0] bg-white w-full p-6 h-full">
            <div className="flex items-center w-full justify-between">
                <p className="text-2xl font-medium">Province</p>
                <PageButton popModal={toggleModal}/>
            </div>
            <input type="text" className="w-full rounded-lg border border-[#E0E0E0] px-4 py-3 mt-4 bg-gray-50" placeholder="Search..." />
            <Table columns={columns}
                data={province}
                updateUrl={"/api/province"}
                refreshData={fetchProvince}
                />
              
            <CreateModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmitData={handleCreate}
                fields={fields}
                schema={schema}
                title="Add New Province"
            />
        </div>
    )
}
