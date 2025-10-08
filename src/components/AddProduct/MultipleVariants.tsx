import { generateVariants } from "@/utils/generateAttributes";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import SingleVariant from "./SingleVariant";

function MultipleVariants({variants,setVariants}:any) {
   

    const add = useSelector((data: any) => data?.addProduct.attributes);
    
    useEffect(() => {
        const data = generateVariants(add);
        setVariants(data);
    }, [add]);
    return (
        <div className="w-full">
            <h1 className="text-xl font-md mt-8">Variants</h1>
            {variants.map((obj: any) => {
                return <SingleVariant variant={obj} setVariants={setVariants} />;
            })}
        </div>
    );
}

export default MultipleVariants;
