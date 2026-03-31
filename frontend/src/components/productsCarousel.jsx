import { useRef, useState } from 'react';
import { PopOutCard } from './popOutCard';
import styles from './productsCarousel.module.css';

// DATOS DE EJEMPLO Luego podria importar la data desde un archivo JSON o similar para hacerlo mas sencillo de mantener
//Y si los guardo en la base de datos, los traigo con una llamada a la API, asi me aseguro de que solo se carguen los productos destinados a la vista publica
const cardsData = [
  {
    id:1,
    title: "Mauricio",
    bg: "https://gameranx.com/wp-content/uploads/2022/10/Super-Mario-Galaxy-e1667227236530-720x493.jpg",
    product: "https://th.bing.com/th/id/R.cc01a8c81e3b81ecc3941f341c52c4ce?rik=41dNpMXsPVfExw&riu=http%3a%2f%2fpngimg.com%2fuploads%2fmario%2fmario_PNG125.png&ehk=2hkaxxVxQ3ikWphiA33ReCMn8NYDtpcvL4fkCw%2b%2bi7I%3d&risl=&pid=ImgRaw&r=0"
  },
  {
    id:2,
    title: "2",
    bg: "https://images.myguide-cdn.com/colombia/companies/medellin-outdoor-shooting-range-adventure/large/medellin-outdoor-shooting-range-adventure-3033732.jpg",
    product: "https://pngimg.com/uploads/target/target_PNG64.png"
  },
  {
    id:3,
    title: "3",
    bg: "https://tse4.mm.bing.net/th/id/OIP.2N3yUqpMYG6VHxj1maGVpAHaEo?rs=1&pid=ImgDetMain&o=7&rm=3",
    product: "https://th.bing.com/th/id/R.cc01a8c81e3b81ecc3941f341c52c4ce?rik=41dNpMXsPVfExw&riu=http%3a%2f%2fpngimg.com%2fuploads%2fmario%2fmario_PNG125.png&ehk=2hkaxxVxQ3ikWphiA33ReCMn8NYDtpcvL4fkCw%2b%2bi7I%3d&risl=&pid=ImgRaw&r=0"
  },
  {
    id:4,
    title: "4",
    bg: "https://tse4.mm.bing.net/th/id/OIP.2N3yUqpMYG6VHxj1maGVpAHaEo?rs=1&pid=ImgDetMain&o=7&rm=3",
    product: "https://th.bing.com/th/id/R.cc01a8c81e3b81ecc3941f341c52c4ce?rik=41dNpMXsPVfExw&riu=http%3a%2f%2fpngimg.com%2fuploads%2fmario%2fmario_PNG125.png&ehk=2hkaxxVxQ3ikWphiA33ReCMn8NYDtpcvL4fkCw%2b%2bi7I%3d&risl=&pid=ImgRaw&r=0" // Ejemplo genérico
  },
  {
    id:5,
    title: "5",
    bg: "https://tse4.mm.bing.net/th/id/OIP.2N3yUqpMYG6VHxj1maGVpAHaEo?rs=1&pid=ImgDetMain&o=7&rm=3",
    product: "https://th.bing.com/th/id/R.cc01a8c81e3b81ecc3941f341c52c4ce?rik=41dNpMXsPVfExw&riu=http%3a%2f%2fpngimg.com%2fuploads%2fmario%2fmario_PNG125.png&ehk=2hkaxxVxQ3ikWphiA33ReCMn8NYDtpcvL4fkCw%2b%2bi7I%3d&risl=&pid=ImgRaw&r=0" // Ejemplo genérico
  }
];

export function ProductsCarousel(){
    const carouselRef = useRef(null);

    const scroll = (direction) => {
        const container = carouselRef.current;
        if(container){
          const firstCard = container.firstElementChild;
          if(firstCard){
            const scrollAmount = firstCard.offsetWidth + 40; 
            container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
          }
          
          
        }
      };

      return(
        <section className='py-10 bg-black/80 overflow-hidden'>
          <div className='flex items-center justify-center max-w-[98%] mx-auto gap-2'>
            <button onClick={()=>scroll('left')} className='hidden md:flex bg-black/95 text-white p-4 rounded-full z-40'>←</button>
            <div className={`w-full overflow-hidden relative ${styles.carouselContainer}`}>
              <div ref={carouselRef} className='flex gap-10 overflow-x-auto pt-20 pb-20 md:pb-26 px-10 snap-x hide-scrollbar' style={{ scrollbarWidth: 'none' }}>
                {cardsData.map((card, index) => (
                  <div key={index} className='snap-center shrink-0'> 
                  <PopOutCard 
                    key={index}
                    title={card.title}
                    bgImage={card.bg}
                    productImage={card.product}
                  />
                  </div>
                ))}
              </div>
            </div>
            <button onClick={()=>scroll('right')} className='hidden md:flex bg-black/95 text-white p-4 rounded-full z-40'>→</button>
          </div>
        </section>
      )

}