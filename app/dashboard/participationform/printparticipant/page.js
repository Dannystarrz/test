"use client"
import ParticipantList from '@/app/components/ParticipantList'
import { useAuth } from '@/app/contexts/AuthContext';
import React, {useState, useEffect} from 'react'

export default function PrintParticipant() {

    const { user } = useAuth();
      const [participants, setParticipants] = useState([]);
        const [loading, setLoading] = useState(true);

  const fetchParticipants = async () => {
    console.log(user)
    try {
      // ✅ pass role & diocese to backend for filtering
      const res = await fetch(`/api/participationform`);
      if (!res.ok) throw new Error("Failed to fetch participants");
      const data = await res.json();

      // ✅ safeguard: filter on frontend too if not admin
      const filtered =
        user?.role === "Admin"
          ? data
          : data?.filter(
            (p) => p.Diocese.trim().toLowerCase() === user.diocese.trim().toLowerCase()
          );

      setParticipants(filtered);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

    useEffect(() => {
      
      fetchParticipants();
    }, []);

  return (
    <ParticipantList participants={participants}/>
  )
}
