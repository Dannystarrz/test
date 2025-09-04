"use client";
import Image from "next/image";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";

// import ParticipantRow from "./ParticipantRow";

export default function ParticipantList({ participants }) {

const contentRef = useRef(null);
const reactToPrintFn = useReactToPrint({ contentRef });




  if (!participants?.length) {
    return <p className="text-center text-gray-500">No participants found</p>;
  }

  return (
    <div className="space-y-4">
      
      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg no-print" onClick={reactToPrintFn}>Print Participants</button>

      <div ref={contentRef} className="print-container" style={{ margin: "0", padding: "0" }}>


        <div className="page-break" />
        {participants.map((p) => (
          <div key={p.id} className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-200">

            {/* Passport Photo */}
            <div className="w-20 h-20 flex-shrink-0">
              <Image
                src={`${p.PassportPhoto}`}
                alt={`${p.Name} ${p.Surname}`}
                width={80}
                height={80}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>

            {/* Info */}
            <div className="flex-1 grid grid-cols-2 gap-y-1 text-sm">
              <span className="font-medium">{p.Title} {p.Name} {p.Surname}</span>
              <span className="text-gray-600">Age: {p.Age}</span>

              <span className="text-gray-600">Province: {p.Province}</span>
              <span className="text-gray-600">Diocese: {p.Diocese}</span>

              <span className="text-gray-600">Parish: {p.Parish}</span>
              <span className="text-gray-600">Designation: {p.Designation}</span>

              <span className="text-gray-600 col-span-2">Address: {p.Address}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ParticipantRow({ participant }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-200">

      {/* Passport Photo */}
      <div className="w-20 h-20 flex-shrink-0">
        <Image
          src={`${participant.PassportPhoto}`}
          alt={`${participant.Name} ${participant.Surname}`}
          width={80}
          height={80}
          className="rounded-lg object-cover w-full h-full"
        />
      </div>

      {/* Info */}
      <div className="flex-1 grid grid-cols-2 gap-y-1 text-sm">
        <span className="font-medium">{participant.Title} {participant.Name} {participant.Surname}</span>
        <span className="text-gray-600">Age: {participant.Age}</span>

        <span className="text-gray-600">Province: {participant.Province}</span>
        <span className="text-gray-600">Diocese: {participant.Diocese}</span>

        <span className="text-gray-600">Parish: {participant.Parish}</span>
        <span className="text-gray-600">Designation: {participant.Designation}</span>

        <span className="text-gray-600 col-span-2">Address: {participant.Address}</span>
      </div>
    </div>
  );
}
