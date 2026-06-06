import styles from "./Card.module.css";
import Location from "../icons/Location";
import Link from "next/link";

function Card(probs) {
  const { id, name, model, distance, yaer, location, price, image } = probs;

  return (
    <Link href={`car/${id}`}>
    <div className={styles.container}>
      <img src={image} className={styles.image} />
      <h4 className={styles.title}>{`${name} ${model}`}</h4>
      <p className={styles.detail}>{`${yaer} . ${distance}km`}</p>
      <div className={styles.footer}>
        <p className={styles.parag}>$ {price}</p>
        <div className={styles.location}>
          <p>{location}</p>
          <Location />
        </div>
      </div>
    </div>
    </Link>
  );
}

export default Card;
