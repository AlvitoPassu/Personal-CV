import { useEffect, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

const ENDPOINTS = {
  profile: "profile",
  navigation: "navigation",
  subjects: "subjects",
  education: "education",
  skills: "skills",
  positions: "positions",
  contact: "contact",
  hobbies: "hobbies",
  socials: "socials"
};

export function useResumeData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      try {
        const entries = await Promise.all(
          Object.entries(ENDPOINTS).map(async ([key, path]) => {
            const response = await fetch(`${API_BASE_URL}/${path}`, {
              signal: controller.signal
            });

            if (!response.ok) {
              throw new Error(`Gagal memuat data ${key}`);
            }

            const payload = await response.json();
            return [key, payload];
          })
        );

        setData(Object.fromEntries(entries));
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError(fetchError);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();

    return () => controller.abort();
  }, []);

  return { data, loading, error };
}

