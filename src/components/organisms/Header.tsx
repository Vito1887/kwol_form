import React from 'react';

import { TouchableOpacity } from 'src/components/atoms/TouchableOpacity';
import { Launchpad } from 'src/components/atoms/icons/iteractions/Launchpad';
import { Logo } from 'src/components/atoms/icons/iteractions/Logo';
import { Notifications } from 'src/components/atoms/icons/iteractions/Notifications';
import { PAGES } from 'src/constants/navigation';
import { redirect } from 'src/navigation';

export const Header: React.FC = () => (
  <div className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
    {/* desktop */}
    <div className="hidden md:flex items-center justify-between h-16 px-6">
      <TouchableOpacity
        onClick={() =>
          redirect({
            scheme: PAGES.MAIN,
          })
        }
        customStyles="flex items-center gap-3"
      >
        <Logo width={114} height={40} fill="#2F5BFF" />
      </TouchableOpacity>

      <div className="flex items-center gap-4 text-gray-500">
        <Notifications />
        <Launchpad />
      </div>
    </div>

    {/* mobile */}
    <TouchableOpacity
      onClick={() =>
        redirect({
          scheme: PAGES.MAIN,
        })
      }
      customStyles="flex md:hidden items-center justify-center h-14 w-full"
    >
      <Logo width={75} height={26} fill="#2F5BFF" />
    </TouchableOpacity>
  </div>
);
