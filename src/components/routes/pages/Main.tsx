import React from 'react';

import { Page } from 'src/components/organisms/Page';
import { PAGES } from 'src/constants/navigation';
import { Link } from 'src/navigation/Link';

const Main: React.FC = () => (
  <Page template="entry" title>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Link url={{ scheme: PAGES.REGISTER, params: {} }}>Регистрация</Link>
      <Link url={{ scheme: PAGES.USERS, params: {} }}>
        Список пользователей
      </Link>
    </div>
  </Page>
);

export default Main;
