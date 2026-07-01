import { useApp } from "../../context/AppContext";
import {
  IoTrashOutline,
  IoAdd,
  IoRemove,
  IoArrowBackOutline,
} from "react-icons/io5";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useApp();

  const subtotal = cart.reduce((sum, item) => {
    const price = item.pricing?.wholesalePrice || 0;
    return sum + price * item.quantity;
  }, 0);

  const shippingCost = subtotal > 150 || subtotal === 0 ? 0 : 15.0;
  const estimatedTax = subtotal * 0.08;
  const totalOrderPrice = subtotal + shippingCost + estimatedTax;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          /* Empty Cart State */
          <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100 max-w-2xl mx-auto">
            <span className="text-5xl" role="img" aria-label="cart">
              🛒
            </span>
            <h2 className="mt-4 text-xl font-semibold text-gray-700">
              Your cart is empty
            </h2>
            <p className="mt-2 text-gray-500 mb-6">
              Looks like you haven't added anything to your cart yet.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-sm"
            >
              <IoArrowBackOutline /> Start Shopping
            </Link>
          </div>
        ) : (
          /* Cart Grid Content Layout */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left Column: Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <span className="text-sm font-medium text-gray-600">
                  Cart Subtotal ({cart.reduce((a, b) => a + b.quantity, 0)}{" "}
                  items)
                </span>
                <button
                  onClick={clearCart}
                  className="text-sm font-semibold text-red-600 hover:underline"
                >
                  Clear All Items
                </button>
              </div>

              {cart.map((item) => {
                const itemId = item.id || item.name;
                const price = item.pricing?.wholesalePrice || 0;
                
                const maxStock = item.inventory?.stock ?? 0;
                const minFloor = item.inventory?.minimumOrderQuantity || 20;

                const allowedToIncrement = Math.max(0, maxStock - item.quantity);
                const allowedToDecrement = Math.max(0, item.quantity - minFloor);

                return (
                  <div
                    key={itemId}
                    className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 gap-4"
                  >
                    {/* Item Info Frame */}
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <img
                        src={item.image || item.images?.[0] || "/product_Not_Upload.webp"}
                        alt={item.name}
                        className="w-20 h-20 object-contain bg-gray-50 rounded-lg p-2 flex-shrink-0"
                        onError={(e) => {
                          e.target.src = "/product_Not_Upload.webp";
                        }}
                      />
                      <div>
                        <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
                          {item.category}
                        </span>
                        <h3 className="font-semibold text-gray-800 text-base line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-500 mt-0.5">
                          ${price.toFixed(2)} each
                        </p>
                        <p className="text-xs mt-1">
                          Available Stock: <span className="font-bold text-slate-700">{maxStock}</span>
                        </p>
                      </div>
                    </div>

                    {/* Quantity Controls & Line Calculations */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-none pt-3 sm:pt-0">
                      <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                        <button
                          onClick={() => {
                            if (allowedToDecrement > 0) updateQuantity(itemId, -1);
                          }}
                          onDoubleClick={() => {
                            if (allowedToDecrement > 0) {
                              // Safely reduce by 10 or whatever amount brings it down exactly to the floor limit
                              const reduction = Math.min(10, allowedToDecrement);
                              updateQuantity(itemId, -reduction);
                            }
                          }}
                          disabled={item.quantity <= minFloor} 
                          className="p-2 hover:bg-gray-200 text-gray-600 disabled:opacity-30 disabled:hover:bg-transparent transition rounded-l-lg"
                          title={`Minimum order quantity is ${minFloor}`}
                        >
                          <IoRemove size={16} />
                        </button>
                        
                        <span className="w-10 text-center text-sm font-bold text-gray-800 select-none">
                          {item.quantity}
                        </span>
                        
                        <button
                          onClick={() => {
                            if (allowedToIncrement > 0) updateQuantity(itemId, 1);
                          }}
                          onDoubleClick={() => {
                            if (allowedToIncrement > 0) {
                              const addition = Math.min(10, allowedToIncrement);
                              updateQuantity(itemId, addition);
                            }
                          }}
                          disabled={item.quantity >= maxStock}
                          className="p-2 hover:bg-gray-200 text-gray-600 disabled:opacity-30 disabled:hover:bg-transparent transition rounded-r-lg"
                          title={item.quantity >= maxStock ? "Maximum warehouse stock reached" : "Add quantity"}
                        >
                          <IoAdd size={16} />
                        </button>
                      </div>

                      <div className="text-right min-w-[70px]">
                        <p className="font-bold text-gray-900 text-base">
                          ${(price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      <button
                        onClick={() => removeFromCart(itemId)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                        title="Remove product"
                      >
                        <IoTrashOutline size={18} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Order Summary Card Box */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sticky top-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-3">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium text-gray-900">
                    {shippingCost === 0
                      ? "FREE"
                      : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (8%)</span>
                  <span className="font-medium text-gray-900">
                    ${estimatedTax.toFixed(2)}
                  </span>
                </div>

                {shippingCost > 0 && (
                  <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded-md mt-2">
                    💡 Add <b>${(150 - subtotal).toFixed(2)}</b> more to qualify
                    for <b>FREE shipping</b>!
                  </p>
                )}

                <div className="border-t border-gray-100 pt-3 flex justify-between text-base font-bold text-gray-900 mt-4">
                  <span>Order Total</span>
                  <span className="text-xl text-blue-600">
                    ${totalOrderPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={() =>
                  alert("Proceeding to secure checkout integration pipeline...")
                }
                className="w-full mt-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition shadow-sm text-center"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}