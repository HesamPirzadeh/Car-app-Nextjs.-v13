import Allcarsbtn from "../components/module/Allcarsbtn.js";
import Categories from "../components/module/Categories.js";
import Searcgbar from "../components/module/Searcgbar.js";
import Carspage from "../components/template/Carspage.js";
import carsData from "../data/carsData.js";

function Index() {
  return (
    <>
      <Searcgbar />
      <Allcarsbtn />
      <Categories />
      <Carspage data={carsData} />
    </>
  );
}

export default Index;
