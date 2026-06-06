import { useRouter } from "next/router";
import React from "react";
import carsData from "../../data/carsData";
import Categories from "../../components/module/Categories";
import Categoriesdeatil from "../../components/template/Carslist";

function CategoryCar() {
  const router = useRouter();
  const { filtercar } = router.query;
  const carName = carsData.filter((i) => i.category === filtercar);

  return <div><Categoriesdeatil data={carName}/></div>;
}

export default CategoryCar;
