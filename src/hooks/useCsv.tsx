import { useState } from "react";
import Papa from "papaparse";
import { buyerSchema } from "@/app/buyers/new/page";

type UseCSVReturn<T> = {
  data: T[] | null;
  errors: string[];
  setData: React.Dispatch<React.SetStateAction<T[] | null>>;
  importCSV: (file: File) => void;
  exportCSV: (filename?: string) => void;
};

export default function useCSV<T>(): UseCSVReturn<T> {
  const [data, setData] = useState<T[] | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  const importCSV = (file: File) => {
    Papa.parse<T>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const parsedData: T[] = [];
        const errors: string[] = [];
        results.data.forEach((row, i) => {
          const validation = buyerSchema.safeParse(row);
          if (validation.success) {
            parsedData.push(validation.data as T);
          } else {
            errors.push(
              `Row ${i + 1}: ${validation.error.issues
                .map((issue) => issue.message)
                .join(", ")}`
            );
          }
        });
        // console.log(parsedData);
        // console.log(errors);

        setData(parsedData);
        setErrors(errors);
      },
    });
  };

  const exportCSV = (filename = "data.csv") => {
    if (!data) return;
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename || "data.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return {
    data,
    errors,
    setData,
    importCSV,
    exportCSV,
  };
}
