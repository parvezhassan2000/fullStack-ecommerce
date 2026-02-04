import { useParams } from "react-router-dom";

// Example Dummy Data (In a real app, you might fetch this from an API)
const PRODUCTS_DATA = [
  {
    id: "p1",
    title: "Colors",
    price: 100,
    images: [
      "https://prasadyash2411.github.io/ecom-website/img/Album%201.png",
      "https://via.placeholder.com/150/0000FF",
      "https://via.placeholder.com/150/FF0000"
    ],
    reviews: [
      { id: 1, user: "Parvez", comment: "Amazing colors!", rating: 5 },
      { id: 2, user: "John", comment: "Very high quality print.", rating: 4 }
    ]
  },
  // ... other products
];

export default function ProductDetail() {
  const { productId } = useParams();

  // Find the product that matches the ID in the URL
  const product = PRODUCTS_DATA.find((p) => p.id === productId);

  if (!product) {
    return <p className="text-center mt-5">Product not found!</p>;
  }

  return (
    <div className="container mt-5">
      <div className="row">
        {/* Left Side: Images */}
        <div className="col-md-6">
          <h3>{product.title}</h3>
          <div className="d-flex flex-wrap gap-2">
            {product.images.map((img, index) => (
              <img 
                key={index} 
                src={img} 
                alt="product" 
                className="img-fluid border rounded" 
                style={{ width: "100%", maxWidth: "300px" }}
              />
            ))}
          </div>
        </div>

        {/* Right Side: Reviews */}
        <div className="col-md-6 border-start ps-4">
          <h4>Customer Reviews</h4>
          <hr />
          {product.reviews.map((rev) => (
            <div key={rev.id} className="mb-3">
              <span className="badge bg-success mb-1">{rev.rating} ★</span>
              <p className="mb-0"><strong>{rev.user}</strong></p>
              <p className="text-muted">{rev.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
//