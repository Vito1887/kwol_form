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
      <div className="h-screen bg-[#E7EAFA] p-8">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-[0_8px_24px_rgba(179,179,199,0.2)] p-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="pr-8 text-3xl font-semibold">Пользователи</h1>
            <Link
              className="rounded-xl bg-[#2F5BFF] text-white px-4 py-2"
              url={{ scheme: PAGES.REGISTER, params: {} }}
            >
              новая регистрация
            </Link>
          </div>

          {!hasUsers && <div className="text-gray-500">Пока пусто</div>}

          {hasUsers && (
            <ul className="divide-y">
              {users.map((u) => (
                <li
                  key={u.email}
                  className="flex items-center justify-between py-3"
                >
                  <div>
                    <div className="font-medium">{u.name}</div>

                    <div className="text-sm text-gray-500">{u.email}</div>
                  </div>

                  <button
                    onClick={() => remove(u.email)}
                    className="rounded-lg bg-red-50 text-red-600 px-3 py-2 hover:bg-red-100"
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
