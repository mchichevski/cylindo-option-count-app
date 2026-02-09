

export function computeResults(productsData, selectedFeatureCodes) {
  const selectedSet = new Set(selectedFeatureCodes);

  return productsData.map((product) => {
    const models = (product.features || [])
      .filter((f) => selectedSet.has(f.code))
      .reduce((sum, f) => sum + (f.optionCount || 0), 0);

    const totalOptions = product.totalOptions || 0;
    const options = totalOptions - models;

    return {
      productCode: product.productCode,
      totalOptions,
      models,
      options,
    };
  });
}
