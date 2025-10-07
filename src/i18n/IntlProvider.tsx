import React, { ReactNode } from 'react';
import { IntlProvider as Provider } from 'react-intl';
import { useSelector } from 'react-redux';

import { defaultLocale, locales } from 'src/i18n';
import { ReduxState } from 'src/reducers';

type Props = {
  children: ReactNode;
};

export const IntlProvider: React.FC<Props> = ({ children }) => {
  const userLocale = useSelector(
    (state: ReduxState) => state.user.geoInfo?.locale
  );

  const locale = (userLocale || defaultLocale) as keyof typeof locales;

  return (
    <Provider
      defaultLocale={defaultLocale}
      key={locale}
      locale={locale}
      messages={
        locales[locale]?.dictionary || locales[defaultLocale].dictionary
      }
      textComponent={React.Fragment}
    >
      {children}
    </Provider>
  );
};
