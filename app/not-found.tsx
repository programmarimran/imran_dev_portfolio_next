import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 py-24">
      <h1 className="text-7xl font-extrabold gradient-text">404</h1>
      <h2 className="text-2xl font-bold">Page Not Found</h2>
      <p className="text-muted text-center max-w-md">
        Sorry, the page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="btn-primary">
        <FaArrowLeft size={14} /> Back to Home
      </Link>
    </div>
  );
}
