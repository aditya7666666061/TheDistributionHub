import { IoCartOutline } from "react-icons/io5";
import { useApp } from "../../context/AppContext";

export default function WishList() {
  const { wishlist, removeWishlistItem, clearWishlist, addToCart } = useApp();

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="flex justify-between items-center border-b border-gray-200 pb-5 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              My Wishlist
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              You have{" "}
              <span className="font-semibold text-blue-600">
                {wishlist.length}
              </span>{" "}
              {wishlist.length === 1 ? "item" : "items"} saved.
            </p>
          </div>
          {wishlist.length > 0 && (
            <button
              onClick={clearWishlist}
              className="text-sm font-medium text-red-600 hover:text-red-700 hover:underline transition"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Empty State */}
        {wishlist.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
            <span className="text-5xl" role="img" aria-label="Heart">
              ❤️
            </span>
            <h2 className="mt-4 text-xl font-semibold text-gray-700">
              Your wishlist is empty
            </h2>
            <p className="mt-2 text-gray-500">
              Explore our shop and save your favourite items!
            </p>
          </div>
        ) : (
          /* Wishlist Items List */
          <div className="space-y-4">
            {wishlist.map((item) => {
              const itemId = item.id || item.name;
              const isAvailable =
                (item.inventory?.stock ?? 0) > 0 || item.inStock === true;

              return (
                <div
                  key={itemId}
                  className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 gap-4 hover:shadow-md transition"
                >
                  {/* Details */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                    <img
                      src={item.image || "/product_Not_Upload.webp"}
                      alt={item.name}
                      className="w-24 h-24 object-contain rounded-lg bg-gray-50 p-2"
                      onError={(e) => {
                        e.target.src = "/product_Not_Upload.webp";
                      }}
                    />
                    <div className="text-center sm:text-left">
                      <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-0.5">
                        {item.category}
                      </span>
                      <h3 className="font-semibold text-gray-800 text-lg line-clamp-1">
                        {item.name}
                      </h3>
                      <p className="text-xl font-bold text-gray-900 mt-1">
                        ${item.pricing?.wholesalePrice?.toFixed(2) || "0.00"}
                      </p>

                      <span
                        className={`inline-block mt-2 text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          isAvailable
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {isAvailable ? "In Stock" : "Out of Stock"}
                      </span>
                    </div>
                  </div>

                  {/* Actions Area */}
                  <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-end">
                    <button
                      onClick={() => addToCart(item)}
                      disabled={!isAvailable}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition shadow-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-blue-600 whitespace-nowrap min-w-[130px]"
                    >
                      <IoCartOutline className="text-base" />
                      <span>
                        Add{" "}
                        <span className="text-xs opacity-80 bg-blue-700 px-1.5 py-0.5 rounded ml-0.5">
                          Min. 20
                        </span>
                      </span>
                    </button>

                    <button
                      onClick={() => removeWishlistItem(itemId)}
                      className="p-2 text-gray-400 hover:text-red-500 rounded-lg border border-gray-200 hover:border-red-200 transition flex-shrink-0"
                      title="Remove item"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
