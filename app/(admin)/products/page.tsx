import { ProductService } from '@/services/product.service';
import React from 'react';

export default async function ProductsPage() {
  // const products = await ProductService.getAll();

  return (
    <div>
      <h2 className="text-red-500 uppercase font-bold">Products</h2>
      {/* <a href="/products/create">Create</a> */}
      <ul>
        {/* {products.map((p: any) => (
          <li key={p.id}>
            <a href={`/products/${p.id}`}>
              {p.name} - ${p.price}
            </a>
          </li>
        ))} */}
        <p>long content</p>
        {
          // indicates very long content
          Array.from({ length: 100 }, (_, index) => (
            <React.Fragment key={index}>
              {index % 20 === 0 && index ? 'more' : '...'}
              <br />
            </React.Fragment>
          ))
        }
      </ul>
    </div>
  );
}
