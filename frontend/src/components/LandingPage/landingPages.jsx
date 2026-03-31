import {useState, useEffect} from "react";
import api from "../../api/axios";
import {Link} from "react-router-dom";
import FirstBanner from "./firstBanner";
import { ProductCarousel } from "./productsCarousel";
import Partners from "./partners";
import AudienceSegments from "./audienceSegments";
import Footer from "../footer";

export default function LandingPages({isAuthenticated}) {
    const [exclusiveContent, setExclusiveContent] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() =>{
        
        if (isAuthenticated) {
            setLoading(true);
            // To Do: Fetch exclusive content for authenticated users

        }
        
    }, [isAuthenticated]);

    return(
        <> 
            <ProductCarousel />
            <Partners />
            <AudienceSegments />
            
        </>
    )
}