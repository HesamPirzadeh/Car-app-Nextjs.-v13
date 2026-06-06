import Categories from "../../components/module/Categories.js";
import Searcgbar from "../../components/module/Searcgbar.js";
import Carspage from "../../components/template/Carspage.js";
import carsData from "../../data/carsData.js";

function DetailCar() {
  return (
    <div>
      <Searcgbar />
      <Categories />
      <Carspage data={carsData} />
    </div>
  );
}

export default DetailCar;
