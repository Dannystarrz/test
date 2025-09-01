"use client"
import PageButton from '@/app/components/PageButton'
import Table from '@/app/components/Table'
import React from 'react'
import { useEffect, useState } from "react";
import * as yup from "yup";
import CreateModal from '@/app/components/CreateModal';

export default function Roles() {

     const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModal = ()=>{
        setIsModalOpen(true);
    }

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

        const handleCreate = async (newRow) => {
        try {
            const res = await fetch("/api/role", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newRow),
            });

            if (!res.ok) throw new Error("Failed to create row");

            const createdRow = await res.json();

            // Update table state immediately
            setRoles((prev) => [...prev, createdRow]);

        } catch (err) {
            console.error(err);
            alert("Failed to create new role");
        }finally{
          fetchRoles();
        }
    };

  useEffect(() => {

    fetchRoles();
  }, []);


      const fields = [
        { name: "Coordinator", label: "Coordinator Name", placeholder: "Enter name" },
        { name: "PhoneNumber", label: "Phone Number", placeholder: "Enter phone" },
        { name: "Email", label: "Email", placeholder: "Enter email", type: "email" },
    ];

    const schema = yup.object().shape({
        Role: yup.string().required("Role name is required"),
        RoleCode: yup.string().required("Role code is required"),
    });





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
                <PageButton popModal={toggleModal}/>
            </div>
            <input type="text" className="w-full rounded-lg border border-[#E0E0E0] px-4 py-3 mt-4 bg-gray-50" placeholder="Search..." />
            <Table columns={columns}
                data={roles}
                updateUrl={"/api/role"}
                refreshData={fetchRoles}
                />

            <CreateModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmitData={handleCreate}
                fields={fields}
                schema={schema}
                title="Add New Role"
            />
        </div>
    )
}
