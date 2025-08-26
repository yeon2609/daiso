"use client"
import Image from "next/image";

const Product = (props) => {
  return ( 
    <div className="flex flex-col items-center">
      <Image src={props.thumbnail} alt={""} width={100} height={100}/>
      <span>{props.title}</span>
      <span>price: {props.price}</span>
      <span>rating: {props.rating}</span>
    </div>
   );
}
 
export default Product;