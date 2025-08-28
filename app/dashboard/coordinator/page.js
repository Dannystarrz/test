"use client"
import PageButton from '@/app/components/PageButton'
import Table from '@/app/components/Table'
import React from 'react'
import { useEffect, useState } from "react";

export default function Coordinator() {

     const [coordinators, setCoordinators] = useState([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {

    fetchCoordinators();
  }, []);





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
                <PageButton />
            </div>
            <input type="text" className="w-full rounded-lg border border-[#E0E0E0] px-4 py-3 mt-4 bg-gray-50" placeholder="Search..." />
            <Table columns={columns}
                data={coordinators}
                updateUrl={"/api/coordinator"}
                refreshData={fetchCoordinators}
                />
        </div>
    )
}
