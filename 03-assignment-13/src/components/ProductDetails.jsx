function ProductDetails({ product }) {
  return (
    <div>
      <p>Name: {product.name}</p>
      <p>Price: {product.price}</p>
      <p>QTY: {product.qty}</p>
      <p>Total Price: {product.price * product.qty}</p>
    </div>
  );
}

export default ProductDetails;
