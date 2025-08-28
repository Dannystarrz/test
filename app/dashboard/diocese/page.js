"use client"
import PageButton from '@/app/components/PageButton'
import Table from '@/app/components/Table'
import React from 'react'
import { useEffect, useState } from "react";

export default function Diocese() {

     const [diocese, setDiocese] = useState([]);
  const [loading, setLoading] = useState(true);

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
  
  useEffect(() => {

    fetchDiocese();
  }, []);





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
                <PageButton />
            </div>
            <input type="text" className="w-full rounded-lg border border-[#E0E0E0] px-4 py-3 mt-4 bg-gray-50" placeholder="Search..." />
            <Table columns={columns}
                data={diocese}
                updateUrl={"/api/diocese"}
                refreshData={fetchDiocese}
                />
        </div>
    )
}
