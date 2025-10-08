import { setAttributesList } from "@/redux/slices/addProductSlice";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Select from "react-select";

interface Option {
    value: string;
    label: string;
}

function SingleAttribute({ attribute }: { attribute: any }) {
    // store only array of values
    const [selectedValues, setSelectedValues] = useState<string[]>([]);
    const dispatch = useDispatch();

    const options: Option[] =
        attribute?.values?.map((val: any) => ({
            value: val,
            label: val,
        })) || [];

    const handleChange = (selectedOptions: any) => {
        // selectedOptions is an array of objects, map to only .value
        const valuesArray = selectedOptions.map((opt: any) => opt.value);
        const attrObj = { value: valuesArray, attributeId: attribute?._id };
        dispatch(setAttributesList(attrObj));
        setSelectedValues(valuesArray);
    };

    // turn back into option objects for react-select value prop
    const selectedObjects = options.filter((opt) => selectedValues.includes(opt.value));

    return (
        <div className="w-full p-4 bg-white dark:bg-gray-800 rounded-lg shadow mt-8">
            <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-100">{attribute?.name}</h3>

            <Select
                isMulti
                options={options}
                value={selectedObjects}
                onChange={handleChange}
                className="w-full"
                classNamePrefix="select"
                placeholder={`Select ${attribute?.name}`}
                styles={{
                    container: (base) => ({
                        ...base,
                        width: "100%", // full width
                    }),
                    menu: (base) => ({
                        ...base,
                        zIndex: 9999,
                    }),
                }}
            />

            {selectedValues.length > 0 && (
                <div className="mt-3 text-sm text-gray-600 dark:text-gray-300">Selected: {JSON.stringify(selectedValues)}</div>
            )}
        </div>
    );
}

export default SingleAttribute;
