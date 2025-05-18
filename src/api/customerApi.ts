export const customerApi = {
  getCustomers: async () => {
    try {
      const allCustomers = [
        {
          id:   "1",
          name: "M Fatwa Fauzan ",
          email: "deanna.curtis@example.com",
          phone: "+61 491 570 157",
          address: "ul. Chodkiewicza Karola 111, Chorzów 41-506",
          orders: 9,
          amountSpent: 543.68,
        },
      ];
      return { data: allCustomers, totalCount: allCustomers.length };
    } catch (error) {
      console.error("Failed to fetch products:", error);
      return { data: [], totalCount: 0 };
    }
  },
};
