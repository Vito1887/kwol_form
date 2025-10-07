import { useMemo, useState } from 'react';

import { Page } from 'src/components/organisms/Page';
import { PAGES } from 'src/constants/navigation';
import { Link } from 'src/navigation/Link';

type User = { email: string; name: string; password: string };

export default function Users() {
  const [users, setUsers] = useState<User[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('users') || '[]');
    } catch {
      return [];
    }
  });

  const hasUsers = useMemo(() => users.length > 0, [users]);

  const remove = (email: string) => {
    const next = users.filter((u) => u.email !== email);
    setUsers(next);
    localStorage.setItem('users', JSON.stringify(next));
  };

  return (
    <Page template="entry" title>
      <div className="h-screen bg-[#E7EAFA] p-0 md:p-8 w-full box-border">
        <div className="w-full md:max-w-2xl mx-auto bg-white rounded-t-3xl md:rounded-3xl shadow-[0_8px_24px_rgba(179,179,199,0.2)] p-4 md:p-6 box-border">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
            <h1 className="text-2xl md:text-3xl text-center font-semibold break-words">
              Пользователи
            </h1>
            <Link
              className="w-full md:w-auto text-center rounded-xl bg-[#2F5BFF] text-white px-4 py-2"
              url={{ scheme: PAGES.REGISTER, params: {} }}
            >
              новая регистрация
            </Link>
          </div>

          {!hasUsers && <div className="text-gray-500">Пока пусто</div>}

          {hasUsers && (
            <ul className="divide-y">
              {users.map((u, index) => (
                <li
                  key={`${u.email}-${index}`}
                  className="flex md:flex-row items-center md:items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <div className="font-medium break-words">{u.name}</div>

                    <div className="text-sm text-gray-500 break-words">
                      {u.email}
                    </div>
                  </div>

                  <button
                    onClick={() => remove(u.email)}
                    className="w-full md:w-auto text-center rounded-lg bg-red-50 text-red-600 px-3 py-2 hover:bg-red-100"
                  >
                    удалить
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Page>
  );
}
