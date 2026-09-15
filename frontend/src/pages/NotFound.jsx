import { Link } from "react-router-dom";
import Button from "../components/common/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 text-center">
      <p className="text-6xl font-bold text-primary-500">404</p>
      <h1 className="mt-2 text-xl font-bold text-ink">Page not found</h1>
      <p className="mt-1 text-sm text-ink/50">The page you're looking for doesn't exist.</p>
      <Link to="/login" className="mt-6">
        <Button>Back to login</Button>
      </Link>
    </div>
  );
}
