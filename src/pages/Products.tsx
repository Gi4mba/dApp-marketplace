import { products } from "../data/productsCatalog";
import { useAppStore } from "../store/state";

export default function ProductsPage(){
    const addToCart = useAppStore(s=>s.addToCart)
    return(
        <div className="grid">
            {products.map(p=>(
                <div key={p.id} className="card">
                    <img src={p.image} alt={p.title} />
                    <h3>{p.title}</h3>
                    <p>{p.priceEth} ETH</p>
                    <button onClick={()=> addToCart(p)}>Aggiungi al carrello</button>
                </div>
            ))}
        </div>
    )
}