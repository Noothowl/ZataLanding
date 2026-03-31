import { Link } from "react-router-dom";

export default function FirstBanner(){
    return(
        <section className="relative h-screen flex flex-col justify-center py-10 px-6 sm:px-12 bg-cover bg-center bg-no-repeat"
                style={{backgroundImage: "url(https://as1.ftcdn.net/v2/jpg/06/43/97/08/1000_F_643970869_qYWnzzuznbMO7TaymQirwMnQ5fiQHZbu.jpg)"}}>
            
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center text-center">
                <span>ver más</span>
                <span className=" text-gray-400 text-2xl opacity-70">&darr;</span>
            </div>
        </section>
    );
}