"use client";

import { useForm, FormProvider, useFormContext } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "../loginSchema";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const navigate = useRouter();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);
  // const { login } = useAuth(); // ✅ get login from context

  // Initialize react-hook-form with FormProvider
  const methods = useForm({
    resolver: yupResolver(schema),
  });

  const { handleSubmit, reset } = methods;

  const onSubmit = async (data) => {
    console.log(JSON.stringify(data))
    try {
      setLoading(true);

      const res = await fetch("/api/login", {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (res.ok) {
        const result = await res.json();

        // // ✅ Save user details in context
        // login({
        //   username: result.Username,
        //   role: result.role,
        //   diocese: result.diocese,
        // });

        setToast(true);
        navigate.push("/dashboard");
      } else {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert(err.message || "Invalid credentials!");
    } finally {
      setLoading(false);
      reset(); // optional: reset form after submission
    }
  };

  return (
    <div className="w-1/3 bg-white p-8 rounded-2xl shadow-md flex flex-col items-center justify-center border border-[#E0E0E0] relative">
      <Image src="/Logo.png" alt="Church Logo" width={64} height={64} priority />
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Login</h1>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
          <InputField
            name="Username"
            label="Username"
            placeholder="Enter your Username"
            type="text"
          />
          <InputField
            name="password"
            label="Password"
            placeholder="Enter your password"
            type="password"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#03064B] hover:bg-[#060D9D] text-white font-semibold py-2 px-4 rounded-md transition"
          >
            {!loading ? "Login" : "Logging in..."}
          </button>
        </form>
      </FormProvider>

      {toast && (
        <div className="py-4 shadow-md border border-[#E0E0E0] rounded-lg bg-white px-10 absolute top-10">
          <p className="text-green-600 font-medium text-md">
            Validation successful! Logging in.
          </p>
        </div>
      )}
    </div>
  );
}

// InputField component using useFormContext
function InputField({ name, label, placeholder, type = "text" }) {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div>
      <label htmlFor={name} className="block text-gray-700 font-medium mb-1">
        {label}
      </label>
      <input
        id={name}
        type={type}
        {...register(name)}
        placeholder={placeholder}
        className={`w-full border p-2 rounded-md focus:outline-none ${
          errors[name] ? "border-red-500" : "border-gray-300"
        }`}
      />
      {errors[name] && (
        <p className="text-red-600 text-sm mt-1">❗{errors[name]?.message}</p>
      )}
    </div>
  );
}
