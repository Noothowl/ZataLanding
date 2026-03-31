import styles from './popOutCard.module.css';

export function PopOutCard({bgImage, productImage, title}) {
    return(
        <div className='group relative w-[260px] md:w-[320] lg:w-[380px] h-[380px] h-[350px] md:h-[400px] lg:h-[450px] perspective-1000'>  
            <article className={`${styles.cardContainer} w-full h-full relative z-0 hover:z-50 duration-300`}>
                <img src={bgImage} alt="Fondo" className={`${styles.bgImage} h-[350px] md:h-[400px] lg:h-[450px] object-cover`}/>
                <div className={styles.overlay}></div>
                <div className='absolute top-0 w-full text-center p-2 z-50'>
                    <h3 className="text-white font-bold bg-black/50 inline-block px-2">{title}</h3>
                </div>

                <img src={productImage} alt="Producto" className={`${styles.principalImage} w-[85%] max-h-[90%] object-contain`}/>
            </article>
        </div>
    )
}