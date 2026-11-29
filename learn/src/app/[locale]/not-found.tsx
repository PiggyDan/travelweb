import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-28 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 text-4xl text-ink">Page not found · Хуудас олдсонгүй</h1>
      <Link href="/" className="btn btn-primary mt-8">
        Steppeum Learn
      </Link>
    </div>
  );
}
