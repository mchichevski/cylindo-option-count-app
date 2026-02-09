

import { useCallback, useMemo, useState } from "react";
import { listCustomerProducts, getConfiguration } from "../api/fetching.js";
import {
  extractProductionProductCodes,
  buildProductStatsFromConfig,
  featureMapToList,
} from "../helpers/transform.js";
import { computeResults } from "../helpers/compute.js";

export default function useCustomerCatalog() {
  const [productsData, setProductsData] = useState([]);
  const [allFeatures, setAllFeatures] = useState([]);
  const [selectedFeatureCodes, setSelectedFeatureCodes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const reset = useCallback(() => {
    setProductsData([]);
    setAllFeatures([]);
    setSelectedFeatureCodes([]);
    setError(null);
  }, []);

  const toggleFeature = useCallback((featureCode) => {
    setSelectedFeatureCodes((prev) =>
      prev.includes(featureCode) ? prev.filter((c) => c !== featureCode) : [...prev, featureCode]
    );
  }, []);

  const loadCustomer = useCallback(async (customerId) => {
    reset();
    setLoading(true);

    try {
      const listData = await listCustomerProducts(customerId);
      const productionCodes = extractProductionProductCodes(listData);

      if (!productionCodes.length) {
        setError("No Production products found.");
        setLoading(false);
        return;
      }

      const featureMap = new Map();

      const productStats = await Promise.all(
        productionCodes.map(async (productCode) => {
          const configData = await getConfiguration(customerId, productCode);
          return buildProductStatsFromConfig(configData, productCode, featureMap);
        })
      );

      setProductsData(productStats);
      setAllFeatures(featureMapToList(featureMap));
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [reset]);

  const results = useMemo(
    () => computeResults(productsData, selectedFeatureCodes),
    [productsData, selectedFeatureCodes]
  );

  return {
    // data
    productsData,
    allFeatures,
    selectedFeatureCodes,
    results,

    // status
    loading,
    error,

    // actions
    loadCustomer,
    toggleFeature,
    setSelectedFeatureCodes, 
    reset,
  };
}
