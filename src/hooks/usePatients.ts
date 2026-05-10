"use client";
import { useState, useEffect } from "react";
import { patientsAPI } from "@/lib/api";
import { Patient } from "@/types";

export function usePatients(search?: string) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    patientsAPI.list(search)
      .then((data) => {
        setPatients(data);
      })
      .catch((err) => {
        setError(err.message || "Unable to load patients");
      })
      .finally(() => setLoading(false));
  }, [search]);

  return { patients, loading, error, refresh: () => patientsAPI.list(search).then(setPatients) };
}
