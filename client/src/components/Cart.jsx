
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function getSavedCart() {
  try {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');

    return cart.map(item => ({
      ...item,
      price: Number(item.price) || 0,
      quantity: Math.max(1, Number(item.quantity) || 1),
      stock: Math.max(
        Number(item.quantity) || 1,
        Number(item.stock) || 1
      ),
    }));
  } catch {
    return [];
  }
}

export function Cart() {
  const [items, setItems] = useState(getSavedCart);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const updateQuantity = (slug, amount) => {
    setItems(current =>
      current.map(item => {
        if (item.slug !== slug) return item;

        return {
          ...item,
          quantity: Math.max(
            1,
            Math.min(item.stock, item.quantity + amount)
          ),
        };
      })
    );
  };

  const removeItem = slug => {
    setItems(current => current.filter(item => item.slug !== slug));
  };

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="mb-8 text-3xl font-bold">Your Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-12">
          <p className="mb-6 text-gray-500">Your cart is empty.</p>
          <Link to="/" className="text-amber-700 underline">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-5">
            {items.map(item => (
              <div
                key={item.slug}
                className="flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-center"
              >
                <img
                  src={item.imageUrl || 'https://placehold.co/100x130?text=Book'}
                  alt={item.name}
                  className="h-32 w-24 rounded-lg object-cover"
                />

                <div className="flex-1">
                  <h2 className="text-lg font-bold">{item.name}</h2>
                  <p className="mt-2 text-gray-500">
                    Price: {item.price.toFixed(2)}
                  </p>

                  <div className="mt-4 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.slug, -1)}
                      disabled={item.quantity <= 1}
                      className="rounded border px-4 py-2 disabled:opacity-40"
                    >
                      −
                    </button>

                    <span className="font-bold">{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() => updateQuantity(item.slug, 1)}
                      disabled={item.quantity >= item.stock}
                      className="rounded border px-4 py-2 disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="sm:text-right">
                  <p className="font-bold">
                    {(item.price * item.quantity).toFixed(2)}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    className="mt-3 text-sm text-red-600 underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-gray-50 p-6">
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>{total.toFixed(2)}</span>
            </div>

            <Link
              to="/"
              className="mt-6 inline-block rounded-full bg-amber-700 px-6 py-3 text-white"
            >
              Continue Shopping
            </Link>
          </div>
        </>
      )}
    </main>
  );
}

