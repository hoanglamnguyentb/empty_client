export default function ProductCard({
  product,
}: {
  product: { id: number; name: string; price: number };
}) {
  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: 8,
        padding: 12,
        marginBottom: 8,
      }}
    >
      <strong>{product.name}</strong>
      <div>${product.price}</div>
      <a href={`/products/${product.id}`}>View</a>
    </div>
  );
}
