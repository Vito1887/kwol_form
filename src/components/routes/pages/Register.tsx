import { useFormik } from 'formik';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Page } from 'src/components/organisms/Page';
import { PAGES } from 'src/constants/navigation';
import { Link } from 'src/navigation/Link';

type Step = 1 | 2;

type RegisterFormValues = {
  email: string;
  name: string;
  password: string;
  policy: boolean;
};

const initialValues: RegisterFormValues = {
  email: '',
  name: '',
  password: '',
  policy: true,
};

export default function Register() {
  const [step, setStep] = useState<Step>(1);
  const navigate = useNavigate();

  const formik = useFormik<RegisterFormValues>({
    initialValues,
    validateOnBlur: true,
    validateOnChange: false,
    onSubmit(values) {
      if (step === 1) {
        const errors: Partial<Record<keyof RegisterFormValues, string>> = {};

        const emailRe = /[^@\s]+@[^@\s]+\.[^@\s]+/;

        if (!values.email) errors.email = 'E-mail обязателен';
        else if (!emailRe.test(values.email))
          errors.email = 'Введите корректный e-mail';

        if (!values.policy) errors.policy = 'Необходимо согласие с политикой';

        if (Object.keys(errors).length) {
          formik.setErrors(errors);
          return;
        }
        setStep(2);

        return;
      }

      const errors: Partial<Record<keyof RegisterFormValues, string>> = {};
      if (!values.name) errors.name = 'Имя обязательно';

      if (!values.password) errors.password = 'Пароль обязателен';
      else if (values.password.length < 6)
        errors.password = 'Минимум 6 символов';

      if (Object.keys(errors).length) {
        formik.setErrors(errors);

        return;
      }

      const users: Array<{ email: string; name: string; password: string }> =
        JSON.parse(localStorage.getItem('users') || '[]');
      users.push({
        email: values.email,
        name: values.name,
        password: values.password,
      });
      localStorage.setItem('users', JSON.stringify(users));

      navigate(PAGES.USERS);
    },
  });

  const error = (field: keyof RegisterFormValues) =>
    formik.errors[field] ? (
      <div className="text-red-500 text-sm mt-1">{formik.errors[field]}</div>
    ) : null;

  return (
    <Page template="entry" title>
      <div className="h-screen flex flex-col items-center bg-[#E7EAFA] w-full">
        <div className="w-full md:max-w-md mt-16 md:mt-24 rounded-t-3xl md:rounded-3xl bg-white shadow-[0_8px_24px_rgba(179,179,199,0.2)] p-6 md:p-8 box-border">
          <h1 className="text-3xl md:text-4xl font-semibold text-center mb-6 break-words">
            Регистрация
          </h1>

          <form onSubmit={formik.handleSubmit} noValidate>
            {step === 1 && (
              <div>
                <label className="block text-sm mb-1 text-gray-700">
                  Корпоративный e-mail
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="Введи почту"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-[#2F5BFF] placeholder:text-gray-400 break-words"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {error('email')}

                <label className="mt-4 flex items-start gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    name="policy"
                    checked={formik.values.policy}
                    onChange={formik.handleChange}
                    className="mt-1"
                  />
                  <span className="break-words">
                    Я подтверждаю согласие с{' '}
                    <a href="#" className="text-[#2F5BFF]">
                      политикой конфиденциальности
                    </a>
                  </span>
                </label>
                {error('policy')}

                <button
                  type="submit"
                  className="mt-6 w-full rounded-xl bg-[#2F5BFF] text-white py-3 font-semibold shadow-[0_4px_12px_rgba(47,91,255,0.35)] hover:opacity-95 active:opacity-90"
                >
                  продолжить
                </button>

                <Link
                  className="mt-3 block w-full text-center rounded-xl bg-gray-200 py-3 text-gray-700"
                  url={{ scheme: PAGES.USERS, params: {} }}
                >
                  войти
                </Link>
              </div>
            )}

            {step === 2 && (
              <div>
                <label className="block text-sm mb-1 text-gray-700">Имя</label>
                <input
                  name="name"
                  type="text"
                  placeholder="Ваше имя"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-[#2F5BFF] placeholder:text-gray-400"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {error('name')}

                <label className="block text-sm mb-1 mt-4 text-gray-700">
                  Пароль
                </label>
                <input
                  name="password"
                  type="password"
                  placeholder="Придумайте пароль"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-[#2F5BFF] placeholder:text-gray-400"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {error('password')}

                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 rounded-xl bg-gray-200 py-3 text-gray-700"
                  >
                    назад
                  </button>

                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-[#2F5BFF] text-white py-3 font-semibold shadow-[0_4px_12px_rgba(47,91,255,0.35)] hover:opacity-95 active:opacity-90"
                  >
                    завершить
                  </button>
                </div>
              </div>
            )}
          </form>

          <div className="text-center text-xs text-gray-500 mt-6">
            Возник вопрос или что-то сломалось? <br />
            <a className="text-blue-600" href="#">
              Вступай в чат и задавай вопрос
            </a>
          </div>
        </div>
      </div>
    </Page>
  );
}
