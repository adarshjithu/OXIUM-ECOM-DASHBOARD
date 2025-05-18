

export default function CustomerCard() {
  return (
    <div className="mt-4 rounded-lg bg-[#F5F5F5] max-w-3xl  p-4">
    <h2 className="text-lg font-semibold mb-6">General details</h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-4">
      <div>
        <p className="text-[#353535] mb-1 text-xs">Full name</p>
        <p className="text-[#71717A] text-xs">Akshay Mohan</p>
      </div>

      <div>
        <p className="text-[#353535] mb-1 text-xs">Email</p>
        <p className="text-[#71717A] text-xs">
          deanna.curtis@example.com
        </p>
      </div>

      <div>
        <p className="text-[#353535] mb-1 text-xs">Contact</p>
        <p className="text-[#71717A] text-xs">+61 491 570 157</p>
      </div>
    </div>

    <div className="mt-6">
      <p className="text-[#353535] mb-1 text-xs">Street address</p>
      <p className="text-[#71717A] text-xs">
        Kapitana Grudzińskiego Jana 78, Szczecin 70-675
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-4 mt-6">
      <div>
        <p className="text-[#353535] mb-1 text-xs">City</p>
        <p className="text-[#71717A] text-xs">Trivandrum</p>
      </div>

      <div>
        <p className="text-[#353535] mb-1 text-xs">State</p>
        <p className="text-[#71717A] text-xs">Kerala</p>
      </div>

      <div>
        <p className="text-[#353535] mb-1 text-xs">Country</p>
        <p className="text-[#71717A] text-xs">India</p>
      </div>
    </div>

    <div className="mt-6">
      <p className="text-[#353535] mb-1 text-xs">Postal code</p>
      <p className="text-[#71717A] text-xs">564651</p>
    </div>
  </div>
  )
}
