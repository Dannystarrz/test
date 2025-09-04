"use client"
import PageButton from '@/app/components/PageButton'
import Table from '@/app/components/Table'
import React from 'react'
import { useEffect, useState } from "react";
import * as yup from "yup";
import CreateModal from '@/app/components/CreateModal';

export default function Users() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [roles, setRoles] = useState([]);
  const [diocese, setDiocese] = useState([]);
  
  const toggleModal = ()=>{
        setIsModalOpen(true);
    }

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

  async function fetchRoles() {
    try {
      const res = await fetch("/api/role");
      if (!res.ok) throw new Error("Failed to fetch roles");
      const data = await res.json();
      setRoles(data);
    } catch (err) {
      console.error("Error loading roles:", err);
    }
  }
  async function fetchDiocese() {
    try {
      const res = await fetch("/api/diocese");
      if (!res.ok) throw new Error("Failed to fetch diocese");
      const data = await res.json();
      setDiocese(data);
    } catch (err) {
      console.error("Error loading diocese:", err);
    }
  }

        const handleCreate = async (newRow) => {
          console.log(newRow);
        try {
            const res = await fetch("/api/user", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newRow),
            });

            if (!res.ok) throw new Error("Failed to create row");

            const createdRow = await res.json();

            // Update table state immediately
            setUsers((prev) => [...prev, createdRow]);

        } catch (err) {
            console.error(err);
            alert("Failed to create new user");
        }finally{
          fetchUsers();
        }
    };

  useEffect(() => {

    fetchUsers();
    fetchRoles();
    fetchDiocese();
  }, []);


  const fields = [
    { name: "Username", label: "Username", placeholder: "Enter username" },
    { name: "Email", label: "Email", placeholder: "Enter email", type: "email" },
    {
      name: "Role", label: "User Role", type: "select",
      options: roles.map((role) => ({
        value: role.Role,
      })),
    },
    {
      name: "Diocese", label: "Diocese", type: "select",
      options: diocese.map((dio) => ({
        value: dio.Diocese,
      })),
    },
    { name: "PhoneNumber", label: "Phone Number", placeholder: "Enter phone" },
    { name: "Password", label: "Password", placeholder: "Create a password" },
  ];

    const schema = yup.object().shape({
        Username: yup.string().required("Username is required"),
        Email: yup.string().email("Invalid email").required("Email is required"),
        Role: yup.string().required("User role is required"),
        Diocese: yup.string().required("Diocese is required"),
        PhoneNumber: yup
            .string()
            .matches(/^[0-9]+$/, "Phone number must be digits only")
            .min(10, "Phone number must be at least 10 digits")
            .required("Phone number is required"),
        Password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
    });


  const columns = [
    { header: "ID", accessor: "Id" },
    { header: "Username", accessor: "Username" },
    { header: "Email", accessor: "Email" },
    { header: "Role", accessor: "Role" },
    { header: "Diocese", accessor: "Diocese" },
    { header: "Phone Number", accessor: "PhoneNumber" },
  ];

  if (loading) return <p className="p-4">Loading users...</p>;

  return (
        <div className="rounded-lg border border-[#E0E0E0] bg-white w-full p-6 h-full">
            <div className="flex items-center w-full justify-between">
                <p className="text-2xl font-medium">Users</p>
                <PageButton popModal={toggleModal}/>
            </div>
            <input type="text" className="w-full rounded-lg border border-[#E0E0E0] px-4 py-3 mt-4 bg-gray-50" placeholder="Search..." />
            <Table columns={columns}
                data={users}
                updateUrl={"/api/user"}
                refreshData={fetchUsers}
                />

            <CreateModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmitData={handleCreate}
                fields={fields}
                schema={schema}
                title="Add New User"
            />
        </div>
    )
}
