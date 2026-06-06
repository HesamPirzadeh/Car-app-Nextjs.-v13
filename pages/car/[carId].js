import { useRouter } from "next/router";
import carsData from "../../data/carsData";
import Cardetails from "../../components/template/Cardetails";

function Cardetail() {
  const router = useRouter();
  const { carId } = router.query;
  const cardetail = carsData[carId - 1];
  return <Cardetails {...cardetail}/>
}

export default Cardetail;
