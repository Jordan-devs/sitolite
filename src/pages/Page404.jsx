import { Link } from "react-router";

const Page404 = () => {
  return (
    <div className="min-h-[calc(100vh-110px)] flex flex-col items-center justify-center text-center text-white">
      <h2 className="text-9xl font-bold mb-2 text-secondary">404</h2>
      <hr className="w-16 border-t-2 border-secondary mb-4" />
      <p className="text-lg text-text">
        Page Not Found.{" "}
        <Link
          to="/"
          className="text-secondary underline hover:text-orange-400 transition-colors"
        >
          Go Home
        </Link>
      </p>
    </div>
  );
};

export default Page404;
