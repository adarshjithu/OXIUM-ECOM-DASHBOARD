import React, { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useAttributeService } from "@/store/useAttribute";
import toast from "react-hot-toast";

interface AddAttributeProps {
  onClose: () => void;
  onSave?: (data: AttributeForm) => void;
  initialData?: Partial<AttributeForm>;
  isEdit?: boolean;
}

interface AttributeForm {
  _id?: string;
  name: string;
  isGlobal: boolean;
  isActive: boolean;
  isVariantAttribute: boolean;
  values: Array<string>;
}

const initialForm: AttributeForm = {
  name: "",
  isGlobal: true,
  isActive: true,
  isVariantAttribute: true,
  values: [],
};

const AddAttribute: React.FC<AddAttributeProps> = ({
  onClose,
  onSave,
  initialData,
  isEdit,
}) => {
  const [form, setForm] = useState<AttributeForm>(initialForm);
   const [newValue, setNewValue] = useState("");
  const { useCreateAttribute, useEditAttribute } = useAttributeService();
  const { mutate: createAttribute } = useCreateAttribute();
  const { mutate: editAttribute } = useEditAttribute();
  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || "",
        isGlobal: initialData.isGlobal ?? true,
        isVariantAttribute: initialData.isVariantAttribute ?? false,
        isActive: initialData.isActive ?? true,
        values: initialData.values || [],
      });
    }
  }, [initialData]);
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setForm((prev) => ({ ...prev, [name]: checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };
 const handleValueAdd = () => {
    const trimmed = newValue.trim();
    if (trimmed && !form.values.includes(trimmed)) {
      setForm((prev) => ({
        ...prev,
        values: [...prev.values, trimmed],
      }));
      setNewValue("");
    }
  };

  const handleValueRemove = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      values: prev.values.filter((_, i) => i !== idx),
    }));
  };

  const handleValueInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleValueAdd();
    }
  };
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if(!form?.name){
      toast.error("Attribute name is required");
      return;
    }
    if(form?.values?.length === 0){
      toast.error("At least one value is required");
      return;
    }
    const formData ={
      name: form.name,
      isGlobal: form.isGlobal,
      isVariantAttribute: form.isVariantAttribute,
      isActive: form.isActive,
      values: form.values
    }
    if (isEdit && initialData?._id) {
      editAttribute({ id: initialData._id, data: formData });
    } else {
      createAttribute(formData);
    }
    if (onSave) onSave(form);
    onClose();
  };
  return (
    <div className="fixed top-0 right-0 z-50 h-full w-full max-w-xl bg-white rounded-l-lg shadow-lg flex flex-col animate-slide-in">
      <div className="flex justify-between items-center p-6 border-b border-[#E3E3E5]">
        <h2 className="text-lg font-medium">Adding Attribute</h2>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition"
          aria-label="Close"
          type="button"
        >
          <span className="text-2xl text-gray-400 hover:text-gray-600">
            &times;
          </span>
        </button>
      </div>
      <form className="flex-1 flex flex-col gap-6 p-6" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm  mb-1">
            Attribute Name<span className="text-red-500">*</span>
          </label>
          <Input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border border-[#E4E4E7] rounded px-3 py-2 focus:outline-none  placeholder:text-xs placeholder:text-[#71717A]"
            placeholder="Enter"
          />
        </div>
         <div>
          <label className="block text-sm mb-1">Values</label>
          <div className="flex gap-2">
            <Input
              type="text"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              onKeyDown={handleValueInputKeyDown}
              placeholder="Add value and press Enter"
             className="w-full border border-[#E4E4E7] rounded px-3 py-2 focus:outline-none  placeholder:text-xs placeholder:text-[#71717A]"
            />
            <Button
              type="button"
              onClick={handleValueAdd}
              disabled={!newValue.trim()}
              variant="outline"
            >
              Add
            </Button>
          </div>
          {/* Display list of values */}
          <div className="flex flex-wrap gap-2 mt-2">
            {form.values.map((val, idx) => (
              <span
                key={idx}
                className="flex items-center bg-gray-100 text-sm px-2 py-1 rounded"
              >
                {val}
                <button
                  type="button"
                  onClick={() => handleValueRemove(idx)}
                  className="ml-1 text-gray-500 hover:text-red-500"
                  aria-label="Remove"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
          <div className="text-xs text-[#71717A] mt-1">
            Add multiple values. Press Enter or click Add.
          </div>
        </div>

        <div className="flex gap-4">
          <div>
            <label className="block text-sm  mb-1">isActive</label>
            <div className="flex items-center gap-2">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={form.isActive}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full transition-all peer-checked:bg-[linear-gradient(180deg,#0D2C8D_0%,#2948AA_100%)]"></div>
                <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow transition-all peer-checked:translate-x-5"></div>
              </label>
            </div>
            <span className="text-xs text-gray-500">Default ON (active)</span>
          </div>{" "}
          <div>
            <label className="block text-sm  mb-1">Global</label>
            <div className="flex items-center gap-2">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="isGlobal"
                  checked={form.isGlobal}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full transition-all peer-checked:bg-[linear-gradient(180deg,#0D2C8D_0%,#2948AA_100%)]"></div>
                <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow transition-all peer-checked:translate-x-5"></div>
              </label>
            </div>
            <span className="text-xs text-gray-500">Default ON (active)</span>
          </div>
          <div>
            <label className="block text-sm  mb-1">Variant</label>
            <div className="flex items-center gap-2">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="isVariantAttribute"
                  checked={form.isVariantAttribute}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full transition-all peer-checked:bg-[linear-gradient(180deg,#0D2C8D_0%,#2948AA_100%)]"></div>
                <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow transition-all peer-checked:translate-x-5"></div>
              </label>
            </div>
            <span className="text-xs text-gray-500">Default ON (active)</span>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-auto">
          <Button variant={"outline"} onClick={onClose}>
            Cancel
          </Button>
          <Button className="bg-[linear-gradient(180deg,_#0D2C8D_0%,_#2948AA_100%)] text-white hover:text-white">
            Save
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddAttribute;
