import { useRouter } from "next/router";
import React from "react";
import carsData from "../../data/carsData";
import Carslist from "../../components/template/Carslist";

function filterPrice() {
  const router = useRouter();
  const [min, max] = router.query.slug || [];
  console.log(min, max);

  const filterPrice = carsData.filter((i) => {
    return i.price > min && i.price < max;
  });

  console.log(filterPrice);

  if (!filterPrice.length) return <p>not found</p>;

  return <Carslist data={filterPrice} />;
}

export default filterPrice;
