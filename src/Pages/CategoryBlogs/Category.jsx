import Banner from "../../Components/Banner/Banner";
import TrendingBlog from "../../Components/TrendingBlogs/Trendingblog";
import blogs from "../../Utils/MockData";
import "./Category.css"
import { useState,useEffect } from "react";
import { useParams } from "react-router-dom";

function CategoryBlogs() {
  const [currentCategory,setCurrentCategory] = useState("Programming")
  const {category}=useParams();
  console.log("line - 11",category)
  useEffect(()=>{
    if(category){
      setCurrentCategory(category)
    }
  },[])
  return (
    <>
      <Banner/>
      <div className="trending-blogs-section">
        <h1>{currentCategory}</h1>
        <div className="all-trending-blogs d-flex justify-content-evenly flex-wrap row-gap-2">
          {
            blogs.map(blog => blog.category == currentCategory &&
            <TrendingBlog blog={blog}/>)
          }
        </div>
      </div>
    </>
  );
}

export default CategoryBlogs;
