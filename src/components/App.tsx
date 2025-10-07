import React from 'react';

import { Header } from 'src/components/organisms/Header';
import { Provider } from 'src/components/providers/Provider';
import { Loader } from 'src/navigation/Loader';
import { Modals } from 'src/navigation/Modals';
import { Router } from 'src/navigation/Router';

export const App: React.FC = () => (
  <Provider>
    <div className="app" data-testid="page">
      <Header />
      <div style={{ height: 64 }} />
      <Router />
      <Loader />
      <Modals />
    </div>
  </Provider>
);
