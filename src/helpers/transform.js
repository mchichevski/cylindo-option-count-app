

export function extractProductionProductCodes(listData) {
  return (listData.products || [])
    .filter((p) => p.productType === "Production")
    .map((p) => p.code);
}

export function buildProductStatsFromConfig(configData, productCodeFallback, featureMap) {
  const features = configData.features || [];
  let totalOptions = 0;

  const featureStats = features.map((f) => {
    const optionCount = (f.options || []).length;
    totalOptions += optionCount;

    if (!featureMap.has(f.code)) {
      featureMap.set(f.code, f.name || f.code);
    }

    return {
      code: f.code,
      name: f.name || f.code,
      optionCount,
    };
  });

  return {
    productCode: configData.code || productCodeFallback,
    totalOptions,
    features: featureStats,
  };
}

export function featureMapToList(featureMap) {
  return Array.from(featureMap.entries()).map(([code, name]) => ({ code, name }));
}
