"use client"
import PageButton from '@/app/components/PageButton'
import Table from '@/app/components/Table'
import React from 'react'
import { useEffect, useState } from "react";

export default function Roles() {

     const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchRoles() {
    try {
      const res = await fetch("/api/role");
      if (!res.ok) throw new Error("Failed to fetch roles");
      const data = await res.json();
      setRoles(data);
    } catch (err) {
      console.error("Error loading roles:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {

    fetchRoles();
  }, []);





  const columns = [
    { header: "ID", accessor: "Id" },
    { header: "Role", accessor: "Role" },
    { header: "RoleCode", accessor: "RoleCode" },
  ];

  if (loading) return <p className="p-4">Loading roles...</p>;

  return (
        <div className="rounded-lg border border-[#E0E0E0] bg-white w-full p-6 h-full">
            <div className="flex items-center w-full justify-between">
                <p className="text-2xl font-medium">Roles</p>
                <PageButton />
            </div>
            <input type="text" className="w-full rounded-lg border border-[#E0E0E0] px-4 py-3 mt-4 bg-gray-50" placeholder="Search..." />
            <Table columns={columns}
                data={roles}
                updateUrl={"/api/role"}
                refreshData={fetchRoles}
                />
        </div>
    )
}
