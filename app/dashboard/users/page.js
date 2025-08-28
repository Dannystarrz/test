"use client"
import PageButton from '@/app/components/PageButton'
import Table from '@/app/components/Table'
import React from 'react'
import { useEffect, useState } from "react";

export default function Users() {

     const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchUsers() {
    try {
      const res = await fetch("/api/user");
      if (!res.ok) throw new Error("Failed to fetch users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Error loading users:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {

    fetchUsers();
  }, []);





  const columns = [
    { header: "ID", accessor: "Id" },
    { header: "Username", accessor: "Username" },
    { header: "Email", accessor: "Email" },
    { header: "Role", accessor: "Role" },
    { header: "Phone Number", accessor: "PhoneNumber" },
  ];

  if (loading) return <p className="p-4">Loading users...</p>;

  return (
        <div className="rounded-lg border border-[#E0E0E0] bg-white w-full p-6 h-full">
            <div className="flex items-center w-full justify-between">
                <p className="text-2xl font-medium">Users</p>
                <PageButton />
            </div>
            <input type="text" className="w-full rounded-lg border border-[#E0E0E0] px-4 py-3 mt-4 bg-gray-50" placeholder="Search..." />
            <Table columns={columns}
                data={users}
                updateUrl={"/api/user"}
                refreshData={fetchUsers}
                />
        </div>
    )
}
