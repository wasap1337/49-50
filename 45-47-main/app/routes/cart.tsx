import { Link } from "react-router";
import { useCart } from "~/hooks/useCart";

export default function CartPage() {
  const { items, totalAmount, updateQuantity } = useCart();

  if (!items.length)
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl font-bold mb-4">Корзина пуста</h2>
        <Link
          to="/menu"
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          Перейти в меню
        </Link>
      </div>
    );

  return (
    <div>
      <h1 className="text-3xl font-bold text-green-700 mb-6">
        Корзина
      </h1>

      {items.map((item) => (
        <div
          key={item.menuItem.id}
          className="bg-white p-4 rounded-xl shadow mb-4 flex justify-between items-center"
        >
          <div>
            <h3 className="font-bold">{item.menuItem.name}</h3>
            <p>{item.menuItem.price} ₽</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                updateQuantity(item.menuItem.id, item.quantity - 1)
              }
              className="bg-gray-200 px-3 py-1 rounded"
            >
              -
            </button>

            <span className="font-bold">{item.quantity}</span>

            <button
              onClick={() =>
                updateQuantity(item.menuItem.id, item.quantity + 1)
              }
              className="bg-gray-200 px-3 py-1 rounded"
            >
              +
            </button>
          </div>
        </div>
      ))}

      <div className="text-right mt-6">
        <h2 className="text-xl font-bold mb-4">
          Итого: {totalAmount} ₽
        </h2>

        <Link
          to="/checkout"
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          Оформить заказ
        </Link>
      </div>
    </div>
  );
}