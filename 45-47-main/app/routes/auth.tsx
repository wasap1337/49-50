import { useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import { auth } from "~/firebase.config";

interface AuthFormData {
  email: string;
  password: string;
  name?: string;
  confirmPassword?: string;
}

export function meta() {
  return [{ title: "Авторизация | НАТК" }];
}

export default function AuthPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AuthFormData>();

  const onSubmit = async (data: AuthFormData) => {
    setServerError(null);

    if (!isLogin && data.password !== data.confirmPassword) {
      setServerError("Пароли не совпадают");
      return;
    }

    setIsLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, data.email, data.password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          data.email,
          data.password,
        );

        if (data.name) {
          await updateProfile(userCredential.user, { displayName: data.name });
        }
      }

      navigate("/menu");
    } catch (err: any) {
      console.error("Firebase auth error:", err);

      switch (err.code) {
        case "auth/email-already-in-use":
          setServerError("Эта почта уже зарегистрирована");
          break;
        case "auth/weak-password":
          setServerError("Пароль должен быть не короче 6 символов");
          break;
        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found":
          setServerError("Неверная почта или пароль");
          break;
        case "auth/invalid-email":
          setServerError("Некорректный адрес электронной почты");
          break;
        default:
          setServerError(err.code || err.message || "Ошибка входа");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleTabChange = (loginMode: boolean) => {
    setIsLogin(loginMode);
    setServerError(null);
    reset();
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8">
      <h1 className="text-3xl font-bold text-stone-800 mb-6 text-center">
        {isLogin ? "Вход" : "Регистрация"}
      </h1>

      <div className="grid grid-cols-2 gap-2 mb-6 bg-stone-100 rounded-xl p-1">
        <button
          type="button"
          onClick={() => handleTabChange(true)}
          className={`rounded-lg py-2 font-medium transition-colors ${
            isLogin ? "bg-white text-stone-900 shadow" : "text-stone-500"
          }`}
        >
          Войти
        </button>
        <button
          type="button"
          onClick={() => handleTabChange(false)}
          className={`rounded-lg py-2 font-medium transition-colors ${
            !isLogin ? "bg-white text-stone-900 shadow" : "text-stone-500"
          }`}
        >
          Регистрация
        </button>
      </div>

      {serverError && (
        <div className="mb-4 rounded-xl bg-red-50 text-red-700 px-4 py-3 text-sm">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {!isLogin && (
          <div>
            <label className="block text-stone-700 font-medium mb-2">Имя</label>
            <input
              type="text"
              placeholder="Иван Иванов"
              className="w-full border border-stone-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-stone-400"
              {...register("name", {
                required: !isLogin ? "Введите имя" : false,
                minLength: { value: 2, message: "Имя слишком короткое" },
              })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>
        )}

        <div>
          <label className="block text-stone-700 font-medium mb-2">Email</label>
          <input
            type="email"
            placeholder="example@mail.com"
            className="w-full border border-stone-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-stone-400"
            {...register("email", {
              required: "Введите email",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Введите корректный email",
              },
            })}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-stone-700 font-medium mb-2">Пароль</label>
          <input
            type="password"
            placeholder="Введите пароль"
            className="w-full border border-stone-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-stone-400"
            {...register("password", {
              required: "Введите пароль",
              minLength: { value: 6, message: "Минимум 6 символов" },
            })}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
          )}
        </div>

        {!isLogin && (
          <div>
            <label className="block text-stone-700 font-medium mb-2">
              Повторите пароль
            </label>
            <input
              type="password"
              placeholder="Повторите пароль"
              className="w-full border border-stone-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-stone-400"
              {...register("confirmPassword", {
                required: !isLogin ? "Повторите пароль" : false,
              })}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-stone-800 text-white rounded-xl py-3 font-semibold hover:bg-stone-700 transition-colors disabled:opacity-60"
        >
          {isLoading ? "Загрузка..." : isLogin ? "Войти" : "Зарегистрироваться"}
        </button>
      </form>
    </div>
  );
}
