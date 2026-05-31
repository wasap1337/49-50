import { useEffect, useState } from "react";
import { Link } from "react-router";

import { useAuth } from "~/hooks/useAuth";
import apiClient from "~/services/apiClient";
import type { ServerOrder } from "~/types";

export function meta() {
  return [{ title: "История заказов | НАТК" }];
}

export default function OrdersPage() {
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState<ServerOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (loading) return;

    if (!user) {
      setIsLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        const response = await apiClient.get("/orders", {
          params: { userId: user.uid },
        });
        setOrders(response.data);
      } catch (error) {
        console.error("Ошибка при загрузке заказов:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [user, loading]);

  if (loading || isLoading) {
    return <div className="text-center py-20">Загрузка истории заказов...</div>;
  }

  if (!user) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold text-stone-800 mb-4">
          История заказов недоступна
        </h1>
        <p className="text-stone-500 mb-6">
          Чтобы посмотреть свои заказы, необходимо войти в аккаунт.
        </p>
        <Link
          to="/auth"
          className="inline-block bg-stone-800 text-white px-6 py-3 rounded-xl hover:bg-stone-700 transition-colors"
        >
          Войти в профиль
        </Link>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold text-stone-800 mb-4">Заказов пока нет</h1>
        <p className="text-stone-500 mb-6">Вы еще не делали заказов.</p>
        <Link
          to="/menu"
          className="inline-block bg-stone-800 text-white px-6 py-3 rounded-xl hover:bg-stone-700 transition-colors"
        >
          Перейти в меню
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-stone-800 mb-8">Мои заказы</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-5 bg-stone-50 border-b border-stone-200">
              <div>
                <p className="font-semibold text-stone-800">Заказ № {order.id}</p>
                <p className="text-sm text-stone-500">
                  {order.created_at
                    ? new Date(order.created_at).toLocaleString("ru-RU", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "Дата не указана"}
                </p>
              </div>
              <span className="self-start md:self-auto rounded-full bg-stone-100 text-stone-700 px-4 py-2 text-sm font-medium">
                {order.status}
              </span>
            </div>

            <div className="p-5 space-y-3">
              {order.items.map((item) => (
                <div key={`${order.id}-${item.id}`} className="flex justify-between gap-4 text-stone-700">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-medium">{item.price * item.quantity} ₽</span>
                </div>
              ))}
            </div>

            <div className="p-5 border-t border-stone-200 flex justify-between items-center font-bold text-lg">
              <span>Итого</span>
              <span>{order.total} ₽</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
