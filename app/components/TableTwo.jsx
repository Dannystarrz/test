"use client";
import { useState } from "react";
import { Pencil, PrinterIcon, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";

export default function TableTwo({ columns, data, onEdit, updateUrl, refreshData }) {
  const [hoveredRow, setHoveredRow] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const [editedRow, setEditedRow] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  const navigate = useRouter();

  const rowsPerPage = 10;
  const totalPages = Math.ceil(data?.length / rowsPerPage) || 1;

  const closeModal = () => {
    setSelectedRow(null);
    setEditedRow({});
  };

  const handlePrevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  const paginatedData = data?.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleChange = (accessor, value) => {
    setEditedRow((prev) => ({ ...prev, [accessor]: value }));
  };

  const handleSave = async () => {
    try {
      const response = await fetch(`${updateUrl}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editedRow),
      });

      if (!response.ok) throw new Error("Failed to update row");

      const updatedData = await response.json();
      onEdit && onEdit(updatedData); 
      closeModal();
    } catch (error) {
      console.error("Update error:", error);
      alert("Failed to save changes");
    }finally{
        refreshData();
    }
  };

  const openEditModal = (row) => {
    setSelectedRow(row);
    setEditedRow(row);
  };

   const handleDelete = async (row) => {
  if (!confirm(`Are you sure you want to delete ${row.Chaplain}?`)) return;

  try {
    const res = await fetch(updateUrl, {  // re-use the same updateUrl or create a separate deleteUrl prop
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Id: row.Id }),
    });

    if (!res.ok) throw new Error("Failed to delete");

    // Remove deleted row from local table immediately
    const newData = data.filter((r) => r.Id !== row.Id);
    if (refreshData) {
      refreshData(); // optional: fetch fresh data from parent
    } else {
      setSelectedRow(null); // close modal if it was open
      // Update local state in Table if you maintain internal state
      // If data comes only from parent, you'll rely on refreshData()
    }
  } catch (err) {
    console.error(err);
    alert("Failed to delete row");
  }
};

const handlePrint = (row) => {
  const printWindow = window.open("", "", "width=600,height=400");

  printWindow.document.write("<h3>Row Details</h3>");
  printWindow.document.write("<div style='font-family: sans-serif;'>");

  Object.entries(row).forEach(([key, value]) => {
    if (typeof value === "string" && value.match(/\.(jpeg|jpg|png|gif|webp)$/i)) {
      // Render image if value looks like an image URL
      printWindow.document.write(`
        <div style="display:flex; justify-items:center;">
          <p><strong>${key}:</strong><br/>
          <img src="${value}" alt="${key}" style="max-width:200px; margin-top:4px;" /></p>
        </div>
      `);
    } else {
      // Render as plain text
      printWindow.document.write(`<p><strong>${key}:</strong> ${value ?? "-"}</p>`);
    }
  });

  printWindow.document.write("</div>");
  printWindow.document.close();
  printWindow.print();
};




  return (
    <>
      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mt-5">
        {data.length!==0&&<button onClick={()=>navigate.push(`/dashboard/participationform/printparticipant`)}>Print</button>}
        <table className="w-full border-collapse text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              {columns?.map((col, idx) => (
                <th key={idx} className="px-4 py-2 font-medium">
                  {col.header}
                </th>
              ))}
              <th className="px-4 py-2 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData?.length > 0 ? (
              paginatedData.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className={`border-t hover:bg-gray-50 ${
                    hoveredRow === rowIndex ? "bg-gray-50" : ""
                  }`}
                  onMouseEnter={() => setHoveredRow(rowIndex)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  {columns?.map((col, colIndex) => (
                    <td key={colIndex} className="px-4 py-2">
                      {row[col.accessor] ?? "-"}
                    </td>
                  ))}
                  <td className="px-4 py-2 flex gap-2">
                    <button
                      onClick={() => openEditModal(row)}
                      className="rounded-md p-2 hover:bg-gray-200"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => handlePrint(row)}
                      className="rounded-md p-2 hover:bg-gray-200"
                    >
                      <PrinterIcon size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(row)}
                      className="rounded-md p-2 hover:bg-red-100 text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns?.length + 1}
                  className="px-4 py-6 text-center text-gray-400"
                >
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {data?.length > rowsPerPage && (
        <div className="mt-4 flex justify-center items-center gap-3">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className={`px-3 py-1 rounded border ${
              currentPage === 1
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-white hover:bg-gray-50"
            }`}
          >
            Prev
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className={`px-3 py-1 rounded border ${
              currentPage === totalPages
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-white hover:bg-gray-50"
            }`}
          >
            Next
          </button>
        </div>
      )}

      {/* Edit Modal */}
      {selectedRow && (
        <div className="fixed inset-0 bg-black/40 h-screen w-screen flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-[400px] h-[80%] px-6 pb-6 relative overflow-y-auto">
            <div className="w-full flex items-center py-3 bg-white sticky top-0 left-0 justify-between">
              <h2 className="text-lg font-semibold mb-4">Edit Row</h2>
              <button
                onClick={closeModal}
                className=" text-gray-500 hover:text-gray-800"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-3">
              {columns?.map((col, idx) => (
                <div key={idx} className="flex flex-col">
                  <label className="text-sm font-medium mb-1">{col.header}:</label>
                  <input
                    type="text"
                    value={editedRow[col.accessor] ?? ""}
                    onChange={(e) => handleChange(col.accessor, e.target.value)}
                    className="border px-2 py-1 rounded w-full border-gray-300"
                  />
                </div>
              ))}
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={closeModal}
                className="px-3 py-1.5 bg-gray-200 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
