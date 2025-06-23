import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function DeleteReasonModal({
  open,
  onClose,
  onConfirm,
  data,
}: {
  open: boolean;
  onClose: () => void;
  data: string;
  onConfirm: (reason: string) => void;
}) {
  const [reason, setReason] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg text-center">
        <h2 className="text-base font-semibold mb-2">
          Are you sure you want to delete the selected {data}?
        </h2>
        <p className="mb-2 text-sm text-[#909099]">
          This action cannot be undone and may affect associated categories or
          products.
        </p>
        <textarea
          className="w-full border border-[#E4E4E7] rounded p-2 mb-4 focus:outline-none placeholder:text-xs placeholder:text-[#71717A]-opacity-100"
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Reason for deletion"
        />
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              onConfirm(reason);
              setReason("");
            }}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
