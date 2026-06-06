import styels from "./Cardetails.module.css";
import Company from "../icons/Company";
import Back from "../icons/Back";
import Calender from "../icons/Calender";
import Hatchback from "../icons/Hatchback";
import Location from "../icons/Location";
import Model from "../icons/Model";
import Money from "../icons/Money";
import Road from "../icons/Road";
import Sedan from "../icons/Sedan";
import Sport from "../icons/Sport";
import Suv from "../icons/Suv";

function Cardetails(probs) {
  const {
    id,
    name,
    model,
    year,
    location,
    distance,
    description,
    price,
    image,
  } = probs;
  return (
    <div className={styels.container}>
      <img src={image} className={styels.image} />
      <h3 className={styels.header}>
        {name} {model}
      </h3>
      <div className={styels.details}>
        <div>
          <Company />
          <p>Company</p>
          <span>{name}</span>
        </div>
        <div>
          <Model />
          <p>Model</p>
          <span>{model}</span>
        </div>
        <div>
          <Calender />
          <p>First registration </p>
          <span>{year}</span>
        </div>
        <div>
          <Road />
          <p>Kms driven</p>
          <span>{distance}</span>
        </div>
      </div>
      <div className={styels.details}>
        <div>
          <Location />
          <p>location</p>
          <span>{location}</span>
        </div>
      </div>
      <div className={styels.details}>
        <p className={styels.descriptionTitle}> Extra Information</p>
        <p className={styels.descriptionText}> {description}</p>
      </div>
      <div className={styels.details}>
        <div className={styels.price}>
          <Money />
          <p>Price:</p>
          <span>{price}</span>
        </div>
      </div>
      <button className={styels.button}> Buy</button>
    </div>
  );
}

export default Cardetails;
