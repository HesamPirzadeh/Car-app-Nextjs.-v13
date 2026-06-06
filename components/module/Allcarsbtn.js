import Link from "next/link";
import styles from "./Allcarsbtn.module.css";

function Allcarsbtn() {
  return (
    <div className={styles.container}>
      <Link href={`/car`}> See All Car</Link>
    </div>
  );
}

export default Allcarsbtn;
