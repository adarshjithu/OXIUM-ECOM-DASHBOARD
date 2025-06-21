type Address = {
  coordinates?: { lat?: number; lng?: number };
  emirate?: string;
  city?: string;
  area?: string;
  street?: string;
  building?: string;
  apartment?: string;
  landmark?: string;
  isDefault?: boolean;
  _id?: string;
};
type Customer = {
  name?: string;
  email?: string;
  phone?: { code?: string; number?: string };
  addressList?: Address[];
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
};

function getPrimaryAddress(addressList?: Address[]) {
  if (!addressList || addressList.length === 0) return undefined;
  return addressList.find((addr) => addr.isDefault) || addressList[0];
}

function formatAddress(address?: Address) {
  if (!address) return "-";
  const parts = [
    address.street,
    address.building,
    address.apartment,
    address.area,
    address.city,
    address.emirate,
    address.landmark,
  ].filter(Boolean);
  return parts.join(", ");
}

export default function CustomerCard({
  customer,
  isLoading,
}: {
  customer?: Customer;
  isLoading?: boolean;
}) {
  if (isLoading) {
    return (
      <div className="mt-4 rounded-lg bg-[#F5F5F5] max-w-3xl  p-4">
        <h2 className="text-lg font-semibold mb-6">General details</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="mt-4 rounded-lg bg-[#F5F5F5] max-w-3xl  p-4">
        <h2 className="text-lg font-semibold mb-6">General details</h2>
        <p>No customer data found.</p>
      </div>
    );
  }

  const address = getPrimaryAddress(customer.addressList);
  return (
    <div className="mt-4 rounded-lg bg-[#F5F5F5] max-w-3xl  p-4">
      <h2 className="text-lg font-semibold mb-6">General details</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-4">
        <div>
          <p className="text-[#353535] mb-1 text-xs">Full name</p>
          <p className="text-[#71717A] text-xs">{customer.name}</p>
        </div>

        <div>
          <p className="text-[#353535] mb-1 text-xs">Email</p>
          <p className="text-[#71717A] text-xs">{customer.email}</p>
        </div>

        <div>
          <p className="text-[#353535] mb-1 text-xs">Contact</p>
          <p className="text-[#71717A] text-xs">{customer.phone?.number}</p>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-[#353535] mb-1 text-xs">Street address</p>
        <p className="text-[#71717A] text-xs">{formatAddress(address)}</p>
      </div>

      {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-4 mt-6">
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
    </div> */}
    </div>
  );
}
