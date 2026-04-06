import "./Dedicated.css"
import Banner from "../../Components/Banner/Banner";
import { useState,useEffect } from "react";
import blogs from "../../Utils/MockData";
import { useParams } from "react-router-dom";

function Dedicated(){
    const [blogID,setBlogID] = useState(1)
    let blogToDisplay = blogs.filter(blog => blog.id == blogID)[0]
    const {id} = useParams()
    useEffect(() => {
        if(id){
            setBlogID(id)
        }
    },[])
    return(
        <>
        <Banner/>
        <h1>{blogToDisplay.title}</h1>
        <h3>{blogToDisplay.category}</h3>
        <p>{blogToDisplay.content}</p>
        </>
    )
}

export default Dedicated;