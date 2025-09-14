"use client";

import { FileUp, Plus, Users } from "lucide-react";
import Button from "./Button";
import { Buyer } from "./Buyers/Buyer.type";
import useCSV from "@/hooks/useCsv";
import Modal from "./Modal";
import { useUser } from "@/context/userContext";

export default function ActionButtons() {
  const { data, setData, errors, importCSV } = useCSV<Buyer>();
  const { user } = useUser();

  const handleImportCsv = () => {
    if (!user) {
      alert("You must be logged in to import a CSV file");
      return;
    }
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".csv";
    input.click();

    input.onchange = () => {
      const file = input.files?.[0];
      if (file) importCSV(file);
    };
  };

  const actions: {
    name: string;
    icon: React.ReactNode;
    variant: "primary" | "secondary";
    onClick?: () => void;
    router?: {
      href: string;
    };
  }[] = [
    {
      name: "Add New Buyer",
      icon: <Plus size={16} />,
      variant: "primary",
      router: { href: "/buyers/new" },
    },
    {
      name: "Import CSV",
      icon: <FileUp size={16} />,
      variant: "secondary",
      onClick: () => {
        handleImportCsv();
      },
    },
    {
      name: "Go to Buyers List",
      icon: <Users size={16} />,
      variant: "secondary",
      router: { href: "/buyers" },
    },
  ];

  return (
    <div className="p-8 w-full max-w-96 h-fit shadow-lg shadow-neutral-200 rounded-lg space-y-1 divide-y divide-neutral-200">
      <h1 className="text-lg font-semibold mb-4">Quick Actions</h1>
      <div className="flex flex-col gap-1">
        {actions.map((action) => (
          <Button
            onClick={() => action.onClick?.()}
            router={action.router?.href ? { href: action.router.href } : null}
            variant={action.variant}
            key={action.name}
          >
            <span className="flex items-center gap-2">
              {action.icon}
              <p>{action.name}</p>
            </span>
          </Button>
        ))}
      </div>
      {data && (
        <Modal onClose={() => setData(null)} data={data} errors={errors} />
      )}
    </div>
  );
}
