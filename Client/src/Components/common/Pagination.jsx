
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Pagination = ({ page = 1, pages = 1, onPageChange }) => {
  // Hide pagination when there is only one page
  if (pages <= 1) return null;

  const numbers = Array.from(
    { length: pages },
    (_, index) => index + 1
  );

  const buttonStyle =
    "flex h-10 min-w-10 items-center justify-center rounded-lg border text-sm font-semibold transition";

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">

      {/* Previous */}
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className={`${buttonStyle} gap-2 border-gray-300 px-4 text-gray-700 hover:border-blue-600 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <FaChevronLeft size={11} />
        <span>Previous</span>
      </button>

      {/* Page Numbers */}
      {numbers.map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          aria-current={number === page ? "page" : undefined}
          className={`${buttonStyle} ${
            number === page
              ? "border-blue-700 bg-blue-700 text-white shadow-md"
              : "border-gray-300 bg-white text-gray-700 hover:border-blue-600 hover:bg-blue-50"
          }`}
        >
          {number}
        </button>
      ))}

      {/* Next */}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === pages}
        className={`${buttonStyle} gap-2 border-gray-300 px-4 text-gray-700 hover:border-blue-600 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <span>Next</span>
        <FaChevronRight size={11} />
      </button>

    </div>
  );
};

export default Pagination;
