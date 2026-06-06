import { useRouter } from "next/router";
import Back from "../icons/Back";
import Card from "../module/Card";
import styels from "./Carslist.module.css";

function Categoriesdeatil({ data }) {
  const router = useRouter();
  console.log(data);
  const backHandler = () => {
    router.back();
  };
  return (
    <div className={styels.container}>
      <div className={styels.back} onClick={backHandler}>
        <Back />
      </div>
      <div className={styels.cards}>
        {data.map((i) => {
          return <Card key={i.id} {...i} />;
        })}
      </div>
    </div>
  );
}

export default Categoriesdeatil;
