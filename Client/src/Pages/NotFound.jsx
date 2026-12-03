import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="text-center">
      <h1 className="text-5xl font-bold text-primary">404</h1>
      <p className="mt-2">Page not found</p>
      <Link to="/" className="mt-4 inline-block text-gold underline">
        Go back home
      </Link>
    </div>
  );
};

export default NotFound;