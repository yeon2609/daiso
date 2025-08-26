"use client"

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";

const Page = () => {
  
  const params = useParams()
  const [data, setData] = useState({})
  useEffect(() => {
    fetch(`https://dummyjson.com/products/${params.id}`)
    .then(res => res.json())
    .then((v) => setData((prev) => ({title: v.title, price: v.price, rating: v.rating, images: v.images, description: v.description})));
  }, [])

  return ( 
    <div className="flex flex-col">
      <span>제목: {data.title}</span>
      <span>가격: {data.price}</span>
      <span>레이팅: {data.rating}</span>
      <span>이미지: {data.images ? data.images.map((v, i) => (<Image src={v} alt={""} width={50} height={50}/>)) : <>이미지 로딩중</>}</span>
      <span>설명: {data.description}</span>
    </div>
   );
}
 
export default Page;
