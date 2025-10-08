import SingleAttribute from "./SingleAttribute";

function SelectedAttributesList({ selectedAttributes, setSelectedAttributes }: any) {
    return <div className="w-full">
        {
            selectedAttributes?.map((obj:any)=>{
                return (
                    <div className="w-full">
                      <SingleAttribute attribute={obj}/>
                    </div>
                )
            })
        }
    </div>;
}

export default SelectedAttributesList;
