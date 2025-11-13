import { useEffect, useState } from "react";
import { DocumentData } from "firebase/firestore";

// Track loaded data per collection to prevent duplicate loading
const loadedData = new Map<string, boolean>();

export function clearLoadedDataTracker() {
  loadedData.clear();
}

interface UseFirebaseDataOptions {
  orderByField?: string;
  orderByDirection?: "asc" | "desc";
  additionalConstraints?: any[];
  enabled?: boolean; // Allow conditional fetching
}

// Firestore disabled - return empty data without making any calls
export function useFirebaseData<T extends DocumentData>(
  collectionName: string,
  options: UseFirebaseDataOptions = {}
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Immediately set loading to false and return empty data
    // No Firestore calls are made
    setLoading(false);
    setData([]);
    setError(null);
  }, [collectionName, options]);

  return { data, loading, error };
}

