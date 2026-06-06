import { useState } from "react";
import styles from "./Searchbar.module.css";
import { useRouter } from "next/router";

function Searcgbar() {
  const [max, setMax] = useState("");
  const [min, setMin] = useState("");

  const router = useRouter();

  const searchHandler = () => {
    if (max && min) {
      router.push(`filter/${min}/${max}`);
    } else {
      alert("inter min and max price both");
    }
  };

  return (
    <div className={styles.container}>
      <div>
        <input
          placeholder="inter max-price"
          value={max}
          onChange={(e) => setMax(e.target.value)}
        />
        <input
          placeholder="inter min-price"
          value={min}
          onChange={(e) => setMin(e.target.value)}
        />
      </div>
      <button onClick={searchHandler}>Search</button>
    </div>
  );
}

export default Searcgbar;
