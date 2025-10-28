import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <p>Welcome 👋</p>
      <ul>
        <li>
          <Link href="/products">Products</Link>
        </li>
        <li>
          <Link href="/auth/login">Login</Link>
        </li>
        <li>
          <Link href="/auth/register">Register</Link>
        </li>
      </ul>
    </div>
  );
}
