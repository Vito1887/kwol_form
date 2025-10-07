import React from 'react';

import { Page } from 'src/components/organisms/Page';
import { Msg } from 'src/i18n/Msg';

const Error404: React.FC = () => (
  <Page template="entry" title>
    <Msg id="components.routes.pages.Error404.body" />
  </Page>
);

export default Error404;
