import "./productTab.css";
import Product from "./products";

function ProductTab(){
    


    
    return(
       <div className="productTab">
       <Product title ="Logitech Keyboard"  idx={0}/>
       <Product title ="HP laptop" idx={1}/>
       <Product title ="Apple ipad" idx={2}/>
       <Product title ="JBL speaker" idx={3}/>
       </div> 
    );

}
export default ProductTab;
