"use client"
import React from "react";
import { useEffect, useState } from "react";
import { useForm, Controller, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import TableTwo from "@/app/components/TableTwo";
// import { CldUploadButton } from "next-cloudinary";
import dynamic from "next/dynamic";

// dynamically import Cloudinary component with SSR disabled
const CldUploadButton = dynamic(
  () => import("next-cloudinary").then((mod) => mod.CldUploadButton),
  { ssr: false }
);


const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  title: yup.string().required("Title is required"),
  surname: yup.string().required("Surname is required"),
  age: yup
    .number()
    .typeError("Age must be a number")
    .required("Age is required")
    .positive("Age must be positive")
    .integer("Age must be an integer"),
  address: yup.string().required("Address is required"),
  province: yup.string().required("Province is required"),
  diocese: yup.string().required("Diocese is required"),
  parish: yup.string().required("Parish is required"),
  designation: yup.string().required("Designation is required"),
  passportPhoto: yup.string().required("Passport photo is required"),
});

export default function ParticipationForm() {
  //  if (typeof window === "undefined") return null;

  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);


  const methods = useForm({
    resolver: yupResolver(schema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      title: "",
      surname: "",
      age: "",
      address: "",
      province: "",
      diocese: "",
      parish: "",
      designation: "",
      passportPhoto: "",
    },
  });

  const {
    handleSubmit,
    register,
    control,
    reset,
    setValue,
    formState: { errors },
  } = methods;

  // const {
  //   register,
  //   handleSubmit,
  //   reset,
  //   control,
    
  //   setValue,
  //   formState: { errors },
  // } = useForm({
  //   resolver: yupResolver(schema),
  // });

 

  const fetchParticipants = async () => {
    try {
      const res = await fetch("/api/participationform");
      if (!res.ok) throw new Error("Failed to fetch participants");
      const data = await res.json();
      setParticipants(data);
      console.log(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

   const onSubmit = async (data) => {
    try {
      const res = await fetch("/api/participationform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to submit form");

      const result = await res.json();
      console.log("Form submitted ✅", result);
      setIsOpen(false);
      fetchParticipants();
      alert("Form submitted successfully!");
    } catch (err) {
      console.error("Submission error:", err);
      alert("Something went wrong ❌");
    }
  };


  useEffect(() => {

    fetchParticipants();
  }, []);

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Title", accessor: "title" },
    { header: "Surname", accessor: "surname" },
    { header: "Age", accessor: "age" },
    { header: "Address", accessor: "address" },
    { header: "Province", accessor: "province" },
    { header: "Diocese", accessor: "diocese" },
    { header: "Parish", accessor: "parish" },
    { header: "Designation", accessor: "designation" },
  ];

  if (loading) return <p className="text-center mt-10">Loading participants...</p>;


  return (
    <div className="rounded-lg border border-[#E0E0E0] bg-white w-full p-6 h-full">
      <div className="flex items-center w-full justify-between">
        <p className="text-2xl font-medium">Chaplains</p>
        <button className="rounded-lg bg-[#03064B] hover:bg-[#060D9D] text-white flex items-center justify-center py-3 px-5"
          onClick={() => setIsOpen(true)}
        >
          <p className="text-xl font-medium">Add New</p>
        </button>
      </div>
      <input type="text" className="w-full rounded-lg border border-[#E0E0E0] px-4 py-3 mt-4 bg-gray-50" placeholder="Search..." />
      <TableTwo columns={columns}
        data={participants}
        updateUrl={"/api/participationform"}
        refreshData={fetchParticipants}
      />

      {/* Modal Overlay */}
      {isOpen && (

        <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-6 z-50">
          {/* Modal Container */}
          <div className="bg-white max-w-2xl h-full overflow-y-auto w-full mx-4 rounded-lg shadow-lg p-6 relative">
            {/* Close Button */}
            <div className="w-full bg-white p-4 sticky top-o right-0">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
              >
                ✖
              </button>

              <h2 className="text-xl font-bold flex items-center mb-4">
                <span className="mr-2">🧑‍💼</span> Personal Information
              </h2>
            </div>
            <p className="text-sm text-gray-500 mb-6">
              Please fill in all required fields marked with an asterisk (*)
            </p>

            {/* Form */}
            <FormProvider  {...methods}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Title & First Name */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-500 font-medium">
                    Title<span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("title", { required: "Title is required" })}
                    className="w-full border border-[#E0E0E0] p-2 rounded"
                    placeholder="e.g., Mr, Mrs, Dr"
                  />
                  <p className="text-red-500 text-sm">{errors.title?.message}</p>
                </div>
                <div>
                  <label className="block text-gray-500 font-medium">
                    First Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("name", { required: "First name is required" })}
                    className="w-full border border-[#E0E0E0] p-2 rounded"
                    placeholder="Enter your name"
                  />
                  <p className="text-red-500 text-sm">{errors.name?.message}</p>
                </div>
              </div>

              {/* Surname & Age */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-500 font-medium">
                    Surname<span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("surname", {
                      required: "Surname is required",
                    })}
                    className="w-full border border-[#E0E0E0] p-2 rounded"
                    placeholder="Enter your surname"
                  />
                  <p className="text-red-500 text-sm">
                    {errors.surname?.message}
                  </p>
                </div>
                <div>
                  <label className="block text-gray-500 font-medium">
                    Age<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    {...register("age", { required: "Age is required" })}
                    className="w-full border border-[#E0E0E0] p-2 rounded"
                    placeholder="Enter your age"
                  />
                  <p className="text-red-500 text-sm">{errors.age?.message}</p>
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-gray-500 font-medium">
                  Address<span className="text-red-500">*</span>
                </label>
                <input
                  {...register("address", { required: "Address is required" })}
                  className="w-full border border-[#E0E0E0] p-2 rounded"
                  placeholder="Enter your full address"
                />
                <p className="text-red-500 text-sm">
                  {errors.address?.message}
                </p>
              </div>

              {/* Province & Diocese */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-500 font-medium">
                    Province<span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register("province", {
                      required: "Province is required",
                    })}
                    className="w-full border border-[#E0E0E0] p-2 rounded"
                  >
                    <option value="">Select province</option>
                    <option value="Province1">Province 1</option>
                    <option value="Province2">Province 2</option>
                  </select>
                  <p className="text-red-500 text-sm">
                    {errors.province?.message}
                  </p>
                </div>
                <div>
                  <label className="block text-gray-500 font-medium">
                    Diocese<span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register("diocese", {
                      required: "Diocese is required",
                    })}
                    className="w-full border border-[#E0E0E0] p-2 rounded"
                  >
                    <option value="">Select diocese</option>
                    <option value="Diocese1">Diocese 1</option>
                    <option value="Diocese2">Diocese 2</option>
                  </select>
                  <p className="text-red-500 text-sm">
                    {errors.diocese?.message}
                  </p>
                </div>
              </div>

              {/* Parish & Designation */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-500 font-medium">
                    Parish<span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("parish", { required: "Parish is required" })}
                    className="w-full border border-[#E0E0E0] p-2 rounded"
                    placeholder="Enter your parish"
                  />
                  <p className="text-red-500 text-sm">
                    {errors.parish?.message}
                  </p>
                </div>
                <div>
                  <label className="block text-gray-500 font-medium">
                    Designation<span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("designation", {
                      required: "Designation is required",
                    })}
                    className="w-full border border-[#E0E0E0] p-2 rounded"
                    placeholder="Enter your designation"
                  />
                  <p className="text-red-500 text-sm">
                    {errors.designation?.message}
                  </p>
                </div>
              </div>

              {/* Passport Photo */}
              <Controller
                name="passportPhoto"
                control={control}
                render={({ field }) => (
                  <div>
                    <CldUploadButton
                      uploadPreset="new_preset"
                      onSuccess={(result) => {
                        const url = result?.info?.secure_url;
                        if (url) {
                          setImageUrl(url);
                          setValue("passportPhoto", url, { shouldValidate: true });
                          field.onChange(url);
                        }
                      }}
                      aschild="true"
                    >
                      {/* you probably want a trigger button here */}
                      
                    </CldUploadButton>

                    {imageUrl && (
                      <div className="mt-4">
                        <img src={imageUrl} alt="Uploaded" width={200} />
                      </div>
                    )}

                    {errors.passportPhoto && (
                      <p className="text-red-500 text-sm">
                        {errors.passportPhoto.message}
                      </p>
                    )}
                  </div>
                )}
              />


              {/* Buttons */}
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex justify-center items-center mt-6 w-full py-3 rounded-lg bg-[#03064B] hover:bg-[#060D9D] text-white"
                >
                  Submit Form
                </button>
                <button
                  type="button"
                  onClick={() => reset()}
                  className="flex justify-center items-center mt-6 px-6 py-2 rounded-lg border border-[#E0E0E0] hover:bg-gray-100"
                >
                  Reset
                </button>
              </div>
            </form>
            </FormProvider>
          </div>
        </div>

      )}
    </div>
  );
}
