

const productApi = {
  getProducts: async () => {
    try {
      const allProducts = [
        {
          id: "PROD001",
          name: "Too Busy To Care Crop Tee And Jogger Set - Heather Grey",
          stock: {
            onHand: 12,
            min: 500,
            max: 1000,
          },
          price: {
            actual: 700,
            offer: 500,
          },
          createdDate: "13/08/2025",
          category: "Women's Fashion",
          dealOfTheDay: true,
        },
      ];

      return { data: allProducts, totalCount: allProducts.length };
    } catch (error) {
      console.error("Failed to fetch products:", error);
      return { data: [], totalCount: 0 };
    }
  },
};

export default productApi;
