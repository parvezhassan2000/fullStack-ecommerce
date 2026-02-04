import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import CartContext from "../store/cart-context";
import AuthContext from "../store/auth-context";
import { Link } from "react-router-dom";

const productsArr = [
  {
    id: "p1",
    title: "Colors",
    price: 100,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%201.png",
  },
  {
    id: "p2",
    title: "Black and white Colors",
    price: 50,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%202.png",
  },
  {
    id: "p3",
    title: "Yellow and Black Colors",
    price: 70,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%203.png",
  },
  {
    id: "p4",
    title: "Blue Color",
    price: 100,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%204.png",
  },
];
export default function Products() {
  const cartCtx = useContext(CartContext);

  return (
    <div className="container mt-5">
      <h2>Products</h2>
      <div className="row">
  {productsArr.map((product) => (
    <div className="col-md-4" key={product.id}>
      <div className="card mb-3 shadow-sm">
        
        {/* Link wraps the image */}
        <Link to={`/products/${product.id}`}>
          <img 
            src={product.imageUrl} 
            className="card-img-top" 
            alt={product.title} 
          />
        </Link>

        <div className="card-body">
          {/* Link wraps the title */}
          <Link 
            to={`/products/${product.id}`} 
            style={{ textDecoration: 'none', color: 'black' }}
          >
            <h5 className="card-title">{product.title}</h5>
          </Link>
          
          <p>₹{product.price}</p>
          
          <button
            className="btn btn-primary w-100"
            onClick={(e) => {
              // Standard practice: stop navigation if button is inside a clickable area
              e.preventDefault(); 
              cartCtx.addItem(product);
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  ))}
</div>
    </div>
  );
}
//