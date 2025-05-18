export const discountApi = {
  getDiscounts: async () => {
    try {
      const allDiscounts = [
        {
          id: "1",
          offer: "BUY1GET1",
          description: "Buy 1 item, get 1 item at 50% off",
          status: "active",
          method: "code",
          type: "Buy X Get Y",
          typeDes: "Product Discount",
          used: 1,
        },
      ];
      return { data: allDiscounts, totalCount: allDiscounts.length };
    } catch (error) {
      console.error("Failed to fetch products:", error);
      return { data: [], totalCount: 0 };
    }
  },
};
