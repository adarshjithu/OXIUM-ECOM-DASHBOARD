
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function DeleteReasonModal({ open, onClose, onConfirm,data }: {
  open: boolean;
  onClose: () => void;
  data: string;
  onConfirm: (reason: string) => void;
}) {
  const [reason, setReason] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30">
      <div className="bg-white p-6 rounded shadow-lg w-full max-w-sm">
        <h2 className="text-lg font-semibold mb-2">Delete {data}</h2>
        <p className="mb-2">Please provide a reason for deleting this {data}:</p>
        <textarea
          className="w-full border rounded p-2 mb-4"
          rows={3}
          value={reason}
          onChange={e => setReason(e.target.value)}
          placeholder="Enter reason..."
        />
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button
            variant="destructive"
            onClick={() => {
              onConfirm(reason);
              setReason("");
            }}
            disabled={!reason.trim()}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
