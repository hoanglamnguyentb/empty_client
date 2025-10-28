'use client';

import { ProductService } from '@/services/product.service';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function CreateProductPage() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number>(0);
  const router = useRouter();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await ProductService.create({ name, price });
    router.push('/products');
  };

  return (
    <div>
      <h2>Create Product</h2>
      <form onSubmit={submit}>
        <div>
          <label>Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(parseFloat(e.target.value))}
            required
          />
        </div>
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
