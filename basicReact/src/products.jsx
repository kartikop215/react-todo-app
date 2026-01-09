import "./products.css"
import Price from "./price";

export default function Product({title,idx}){
    let oldPrices=["1000",["2000"],"4000","3000"];
     let newPrices=["899","1499","3199","2899"];
     let description=[["Smooth ", "rgb buttons"],["Fast " , "light weight"],["Big screen ",  "m4 chip"],["Loud ", "Good battery backup"]];
    return(
        <div className="product">
            <h3>{title}</h3>
            <p>{description[idx][0]}</p>
            <p>{description[idx][1]}</p>
        <Price  oldPrice={oldPrices[idx]} newPrice={newPrices[idx]} />
        </div>
    );
}

