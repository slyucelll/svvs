function ProductCard({ product, addToCart, setSelectedProduct }) {
  return (
    <div style={card}>
      <img src={product.imageUrl} alt={product.name} style={image} />

      <h3 style={title}>{product.name}</h3>

      <h2 style={price}>{product.price} TL</h2>

      <div style={buttonContainer}>
        <button
          style={detailButton}
          onClick={() => setSelectedProduct(product)}
        >
          Detay
        </button>

        <button style={cartButton} onClick={() => addToCart(product)}>
          Sepete Ekle
        </button>
      </div>
    </div>
  );
}

const card = {
  backgroundColor: "white",
  borderRadius: "20px",
  padding: "15px",
  textAlign: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
};

const image = {
  width: "100%",
  height: "220px", // küçüldü
  objectFit: "contain",
};

const title = {
  fontSize: "16px", // küçüldü
  fontWeight: "600",
  color: "#222",
  marginTop: "10px",
  minHeight: "45px",
};

const price = {
  fontSize: "24px", // küçüldü
  color: "#ff6a00",
  marginTop: "8px",
};

const buttonContainer = {
  display: "flex",
  gap: "10px",
  marginTop: "15px",
};

const detailButton = {
  flex: 1,
  padding: "12px",
  borderRadius: "10px",
  border: "2px solid #ff6a00",
  backgroundColor: "white",
  color: "#ff6a00",
  fontWeight: "bold",
  cursor: "pointer",
};

const cartButton = {
  flex: 1,
  padding: "12px",
  borderRadius: "10px",
  border: "none",
  backgroundColor: "#ff6a00",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};

export default ProductCard;
