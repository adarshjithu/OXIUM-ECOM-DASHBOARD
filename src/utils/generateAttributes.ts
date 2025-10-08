interface AttributeInput {
    attributeId: string;
    value: string[] | number[];
  }
  
  interface VariantAttribute {
    attribute: string;
    value: string;
  }
  
  interface Variant {
    sku: string;
    attributes: VariantAttribute[];
    variantGroup: string;
    price: Record<string, unknown>;
    inventory: Record<string, unknown>;
    images: any[];
    isActive: boolean;
    isPublished: boolean;
  }
  
  export function generateVariants(
    attributesArray: AttributeInput[],
    baseSKU: string = "CPS"
  ): Variant[] {
    // Validate input
    if (!attributesArray || attributesArray.length === 0) {
      return [];
    }
  
    // Helper: Generate all combinations with type safety
    function getCombinations(arrays: (string | number)[][]): (string | number)[][] {
      if (arrays.length === 0) return [[]];
      
      const [first, ...rest] = arrays;
      const restCombinations = getCombinations(rest);
      const combinations: (string | number)[][] = [];
      
      for (const value of first) {
        for (const combo of restCombinations) {
          combinations.push([value, ...combo]);
        }
      }
      
      return combinations;
    }
  
    // Extract values and attribute IDs with validation
    const attributeValues = attributesArray.map(attr => {
      if (!attr.value || attr.value.length === 0) {
        throw new Error(`Attribute ${attr.attributeId} has no values`);
      }
      return attr.value;
    });
  
    const attributeIds = attributesArray.map(attr => {
      if (!attr.attributeId) {
        throw new Error('Attribute ID is required');
      }
      return attr.attributeId;
    });
  
    // Generate all combinations
    const valueCombinations = getCombinations(attributeValues);
  
    // Create variant objects
    const variants: Variant[] = valueCombinations.map((combo, index) => {
      const attributes: VariantAttribute[] = combo.map((value, i) => ({
        attribute: attributeIds[i],
        value: value.toString()
      }));
  
      // Generate SKU suffix - ensure it's URL-safe and unique
      const skuSuffix = combo
        .map(value => 
          value.toString()
            .replace(/\s+/g, '')
            .replace(/[^a-zA-Z0-9]/g, '')
            .toUpperCase()
            .substring(0, 3)
        )
        .join('');
  
      const variantGroup = combo[0]?.toString() || '';
      
      if (!variantGroup) {
        throw new Error('Variant group cannot be empty');
      }
  
      return {
        sku: `${baseSKU}-${skuSuffix}${index + 1}`,
        attributes,
        variantGroup,
        price: {mrp:"",sellingPrice:"",costPrice:''},
        inventory: {stock:'',lowStockThreshold:5,backorder:true},
        images: [],
        isActive: true,
        isPublished: true
      };
    });
  
    return variants;
  }
  
  // Usage example:
  const input: AttributeInput[] = [
    { 
      attributeId: '684ab1cbd670efcaabaf42fa', 
      value: ['unscented', 'lavender'] 
    },
    { 
      attributeId: '684ab1cbd670efcaabaf42fb', 
      value: ['small', 'large'] 
    },
    { 
      attributeId: '686fdd0ef3b79ccad0af3b65', 
      value: ['green', 'red'] 
    }
  ];
  
  try {
    const variants = generateVariants(input, "CPS");
    console.log(variants);
  } catch (error) {
    console.error('Error generating variants:', error);
  }