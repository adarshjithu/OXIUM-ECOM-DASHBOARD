// ordersApi.ts
const orderApi = {
  getOrders: async () => {
    try {
      const allOrders = [
        {
          id: "ORD001",
          customerName: "John Doe",
          totalAmount: 250.5,
          status: "Pending",
          date: "2025-05-01",
        },
        {
          id: "ORD002",
          customerName: "Jane Smith",
          totalAmount: 100.0,
          status: "Completed",
          date: "2025-05-03",
        },
        {
          id: "ORD003",
          customerName: "Bob Johnson",
          totalAmount: 175.75,
          status: "Cancelled",
          date: "2025-05-05",
        },
        {
          id: "ORD004",
          customerName: "Alice Green",
          totalAmount: 220.0,
          status: "Pending",
          date: "2025-05-07",
        },
      ];

      return { data: allOrders, totalCount: allOrders.length };
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      return { data: [], totalCount: 0 };
    }
  },
};

export default orderApi;
