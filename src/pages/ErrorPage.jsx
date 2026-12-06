import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  let errorMessage = null;
  let errorStatus = 500;

  if (isRouteErrorResponse(error)) {
    errorStatus = error.status;
    errorMessage = `${error.status} - ${error.statusText || error.message}`;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  } else if (typeof error === "string") {
    errorMessage = error;
  } else {
    errorMessage = "Unknown error";
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f6f1] px-4">
      <div className="max-w-md rounded-[2rem] border border-[#e6e8df] bg-white p-8 text-center shadow-[0_24px_60px_rgba(38,54,36,0.08)] sm:p-10">
        <span className="inline-flex rounded-full bg-[#eef2e6] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#526640]">
          Error {errorStatus}
        </span>
        <h1 className="mt-4 font-serif text-3xl font-semibold text-[#263624]">
          {errorStatus === 404 ? "Lost your way?" : "Something went wrong"}
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#5b6557]">
          {errorStatus === 404
            ? "Sorry, we couldn't find that page. Explore our curated properties and projects from the home page."
            : errorMessage}
        </p>

        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-[#354632] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#263624]"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
