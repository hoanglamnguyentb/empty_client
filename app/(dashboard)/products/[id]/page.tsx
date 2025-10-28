import { ProductService } from '@/services/product.service';

export default async function ProductDetail({
  params,
}: {
  params: { id: string };
}) {
  const product = await ProductService.getById(Number(params.id));
  if (!product) return <div>Not found</div>;

  return (
    <div>
      <h2>{product.name}</h2>
      <p>Price: ${product.price}</p>
    </div>
  );
}
