import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";

import Button from "~/components/ui/Button";
import Modal from "~/components/ui/Modal";
import { useAuth } from "~/hooks/useAuth";
import { useCart } from "~/hooks/useCart";
import apiClient from "~/services/apiClient";

interface CheckoutFormData {
  name: string;
  phone: string;
  comment?: string;
  paymentMethod: "card" | "cash";
}

export function meta() {
  return [{ title: "Оформление заказа | НАТК" }];
}

export default function CheckoutPage() {
  const { items, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    defaultValues: {
      paymentMethod: "card",
    },
  });

  const watchedName = watch("name");
  const watchedPhone = watch("phone");
  const paymentMethod = watch("paymentMethod");

  useEffect(() => {
    if (user?.name) {
      setValue("name", user.name);
    }
  }, [user, setValue]);

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold text-stone-800 mb-4">Корзина пуста</h1>
        <p className="text-stone-500 mb-6">Добавьте блюда из меню, чтобы оформить заказ.</p>
        <Link to="/menu" className="text-stone-800 underline">
          Перейти в меню
        </Link>
      </div>
    );
  }

  const onSubmit = async (data: CheckoutFormData) => {
    setIsProcessing(true);

    const orderData = {
      customer: {
        name: data.name,
        phone: data.phone,
        comment: data.comment,
        paymentMethod: data.paymentMethod,
      },
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total: totalAmount,
      userId: user?.uid || null,
    };

    try {
      await apiClient.post("/orders", orderData);
      setIsModalOpen(true);
    } catch (error) {
      console.error(error);
      alert("Не удалось отправить заказ. Проверьте подключение к серверу.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    clearCart();
    navigate("/");
  };

  return (
    <>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-stone-800 mb-8 text-center">Оформление заказа</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-stone-700 font-medium mb-2">Ваше имя</label>
            <input
              type="text"
              placeholder="Иван Иванов"
              className="w-full border border-stone-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-stone-400"
              {...register("name", { required: "Введите имя" })}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-stone-700 font-medium mb-2">Телефон</label>
            <input
              type="tel"
              placeholder="+7 (999) 123-45-67"
              className="w-full border border-stone-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-stone-400"
              {...register("phone", {
                required: "Введите телефон",
                minLength: { value: 6, message: "Телефон слишком короткий" },
              })}
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="block text-stone-700 font-medium mb-2">Комментарий к заказу</label>
            <textarea
              placeholder="Например: не класть лук"
              className="w-full border border-stone-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-stone-400"
              rows={3}
              {...register("comment")}
            />
          </div>

          <div>
            <label className="block text-stone-700 font-medium mb-2">Способ оплаты</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" value="card" {...register("paymentMethod")} />
                <span>Картой онлайн</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" value="cash" {...register("paymentMethod")} />
                <span>Наличными</span>
              </label>
            </div>
          </div>

          <div className="bg-stone-100 rounded-2xl p-5">
            <h2 className="font-bold text-stone-800 mb-3">Ваш заказ:</h2>
            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>{item.price * item.quantity} ₽</span>
                </div>
              ))}
            </div>
            <div className="border-t border-stone-300 mt-4 pt-4 flex justify-between font-bold text-lg">
              <span>Итого:</span>
              <span>{totalAmount} ₽</span>
            </div>
          </div>

          <Button type="submit" disabled={isProcessing} className="w-full py-4 text-lg">
            {isProcessing ? "Отправка заказа..." : "Оформить заказ"}
          </Button>
        </form>
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <div className="text-center py-6">
          <h2 className="text-2xl font-bold text-stone-800 mb-3">Заказ принят!</h2>
          <p className="text-stone-600 mb-6">
            Ваш заказ на сумму {totalAmount} ₽ принят.
          </p>
          <p className="text-stone-600 mb-6">
            Мы свяжемся с вами по телефону {watchedPhone}. Способ оплаты: {paymentMethod === "card" ? "картой" : "наличными"}.
          </p>
          {watchedName && <p className="text-stone-500 mb-6">Спасибо, {watchedName}!</p>}
          <Button onClick={handleCloseModal} className="mx-auto">
            На главную
          </Button>
        </div>
      </Modal>
    </>
  );
}
