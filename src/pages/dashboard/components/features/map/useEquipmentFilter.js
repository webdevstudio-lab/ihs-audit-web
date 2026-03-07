import { useState, useEffect } from "react";
import { sitesApi } from "../../../../../api/sites.api.js";

export function useEquipmentFilter() {
  const [filterEquipment, setFilterEquipment] = useState("all");
  const [filterBrand, setFilterBrand] = useState("all");
  const [filterCondition, setFilterCondition] = useState("all");
  const [equipmentSiteIds, setEquipmentSiteIds] = useState(null);
  const [loadingEquipment, setLoadingEquipment] = useState(false);

  // Reset marque + état quand l'équipement change
  useEffect(() => {
    setFilterBrand("all");
    setFilterCondition("all");
  }, [filterEquipment]);

  // Fetch les sites correspondants dès que les filtres changent
  useEffect(() => {
    if (filterEquipment === "all") {
      setEquipmentSiteIds(null);
      return;
    }
    const params = { equipmentType: filterEquipment };
    if (filterBrand !== "all") params.brand = filterBrand;
    if (filterCondition !== "all") params.condition = filterCondition;

    setLoadingEquipment(true);
    sitesApi
      .filterByEquipment(params)
      .then((res) => {
        const ids = (res.data?.data || []).map((s) => s._id);
        setEquipmentSiteIds(ids);
      })
      .catch(() => setEquipmentSiteIds([]))
      .finally(() => setLoadingEquipment(false));
  }, [filterEquipment, filterBrand, filterCondition]);

  const resetEquipment = () => {
    setFilterEquipment("all");
    setFilterBrand("all");
    setFilterCondition("all");
  };

  return {
    filterEquipment,
    setFilterEquipment,
    filterBrand,
    setFilterBrand,
    filterCondition,
    setFilterCondition,
    equipmentSiteIds,
    loadingEquipment,
    resetEquipment,
  };
}
