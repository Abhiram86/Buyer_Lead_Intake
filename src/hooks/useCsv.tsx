import { useState } from "react";
import Papa from "papaparse";
import { buyerSchema } from "@/components/Buyers/BuyerForm";
import { Buyer } from "@/components/Buyers/Buyer.type";
import { useUser } from "@/context/userContext";

type UseCSVReturn = {
  data: Buyer[] | null;
  errors: string[];
  setData: React.Dispatch<React.SetStateAction<Buyer[] | null>>;
  importCSV: (file: File) => void;
  exportCSV: (filename?: string) => void;
};

export default function useCSV() {
  const [data, setData] = useState<Buyer[] | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const { user } = useUser();

  const importCSV = (file: File) => {
    Papa.parse<Buyer>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const parsedData: Buyer[] = [];
        const errors: string[] = [];
        results.data.forEach((row, i) => {
          const rowWithId = { ...row, ownerId: user?.id };
          const validation = buyerSchema.safeParse(rowWithId);
          if (validation.success) {
            parsedData.push(validation.data as Buyer);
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
