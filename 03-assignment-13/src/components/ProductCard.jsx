function ProductCard(props) {
  return (
    <article>
      <h2>{props.productName}</h2>
      <p>Price: {props.price}</p>
      <p>Total: {props.price + 20}</p>
    </article>
  );
}

export default ProductCard;
