import Button from "./Button";
import { Buyer } from "./Buyers/Buyer.type";
import Table from "./Buyers/Table";
import ModalButton from "./ModalButton";

export default function Modal({
  data,
  errors,
  onClose,
}: {
  data: Buyer[];
  errors: string[];
  onClose: () => void;
}) {
  return (
    <div className="fixed rounded-lg overflow-auto flex-col h-fit z-30 p-2 w-[calc(100vw-3rem)] border border-neutral-800 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white flex gap-2">
      <h1 className="text-lg font-medium">Uploaded CSV</h1>
      <span className="flex gap-2">
        <p>Total: {data.length + errors.length}</p>
        <p className="text-green-500">Success: {data.length}</p>
        <p className="text-red-500">Error: {errors.length}</p>
      </span>
      <div className="max-h-80 overflow-y-scroll">
        <Table fromInput buyers={data} />
      </div>
      <div className="text-sm divide-y divide-red-600 border max-h-44 overflow-auto border-red-200 bg-red-100 rounded-lg p-2">
        <h1 className="text-lg font-medium text-red-800">Errors</h1>
        {errors.length > 0 ? (
          errors.map((error, index) => (
            <p className="text-red-800 py-1" key={index}>
              {error}
            </p>
          ))
        ) : (
          <p>No errors found</p>
        )}
      </div>
      <div className="flex ml-auto mt-auto h-fit gap-2">
        <Button onClick={onClose} variant="secondary">
          Close
        </Button>
        <ModalButton data={data} />
      </div>
    </div>
  );
}
