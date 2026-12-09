import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24">
      <h1 className="text-4xl">Page not found</h1>
      <p className="mt-4">This address does not exist. <Link href="/" className="link">Go to the home page</Link>.</p>
    </div>
  );
}
