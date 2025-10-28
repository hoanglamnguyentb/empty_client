import { ProductService } from '@/services/product.service';

export default async function ProductsPage() {
  const products = await ProductService.getAll();

  return (
    <div>
      <h2 className="text-red-500 uppercase font-bold">Products</h2>
      <a href="/products/create">Create</a>
      <ul>
        {products.map((p: any) => (
          <li key={p.id}>
            <a href={`/products/${p.id}`}>
              {p.name} - ${p.price}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
