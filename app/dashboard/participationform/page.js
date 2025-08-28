"use client"
import dynamic from "next/dynamic";

const ParticipationForm = dynamic(() => import("@/app/components/ParticipationForm"), {
  ssr: false,
});

export default function Page() {
  return <ParticipationForm />;
}
