"use client";

import { useForm, FormProvider, useFormContext } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

export default function CreateModal({
  isOpen,
  onClose,
  onSubmitData,
  fields,
  schema,
  title = "Form",
}) {
  const methods = useForm({
    resolver: schema ? yupResolver(schema) : undefined,
  });

  const { handleSubmit, reset } = methods;

  const onSubmit = async (data) => {
    await onSubmitData(data);
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">{title}</h2>

        {/* Wrap form with FormProvider */}
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {fields?.map((field) => (
              <FormField key={field.name} field={field} />
            ))}

            {/* Actions */}
            <div className="flex justify-end gap-3 mt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
              >
                Create
              </button>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}

// Separate component to use form context
function FormField({ field }) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <label className="block mb-1 font-medium">{field.label}</label>

      {field.type === "select" ? (
        <select
          {...register(field.name)}
          className="w-full p-2 border rounded border-gray-300"
          defaultValue=""
        >
          <option value="" disabled>
            Select {field.label}
          </option>
          {field.options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.value}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={field.type || "text"}
          {...register(field.name)}
          placeholder={field.placeholder}
          className="w-full p-2 border rounded border-gray-300"
        />
      )}

      {errors[field.name] && (
        <p className="text-red-600 text-sm">{errors[field.name]?.message}</p>
      )}
    </div>
  );
}
