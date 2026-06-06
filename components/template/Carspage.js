import Card from "../module/Card";
import styles from "./Cars.module.css";

function Carspage({ data }) {
  console.log(data);
  return (
    <div className={styles.container}>
      {data.map((car) => {
        return <Card key={car.id} {...car} />;
      })}
    </div>
  );
}

export default Carspage;
