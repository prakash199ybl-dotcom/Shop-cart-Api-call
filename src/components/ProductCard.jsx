import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "16px",
          margin: "10px",
          cursor: "pointer",
          textAlign: "center",
        }}
      >
        {/* <img src={product.image} alt={product.tittle} 
        style={{height:'150px', objectFit: 'contain'}}/>
      <h4>{product.tittle.slice(0, 30)}...</h4> */}

        <img
          src={product.image}
          alt={product.title}
          style={{ height: "150px", objectFit: "contain" }}
        />

        <h4>{product.title.slice(0, 30)}...</h4>
        <p>${product.price}</p>
      </div>
    </Link>
  );
}

export default ProductCard;
