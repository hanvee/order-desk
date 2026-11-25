'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import { BoxIcon, DownloadIcon, FlaskIcon, GearIcon, InboxIcon } from './Icons';

interface AppShellProps {
  children: ReactNode;
  ordersCount?: number;
  productsCount?: number;
}

export function AppShell({
  children,
  ordersCount = 5,
  productsCount = 19,
}: AppShellProps) {
  const pathname = usePathname();
  const [modeNotice, setModeNotice] = useState(false);

  const navItems = [
    { href: '/', label: 'Orders', count: String(ordersCount), icon: InboxIcon, active: pathname === '/' || pathname.startsWith('/orders') },
    { href: '/products', label: 'Products', count: String(productsCount), icon: BoxIcon, active: pathname.startsWith('/products') },
    { href: '/exports', label: 'Exports', count: '', icon: DownloadIcon, active: pathname.startsWith('/exports') },
    { href: '/settings', label: 'Settings', count: '', icon: GearIcon, active: pathname.startsWith('/settings') },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#18181B]">
      {/* Topbar: 56px */}
      <header className="h-14 shrink-0 bg-white border-b border-[#E4E4E7] px-6 flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 text-base font-semibold tracking-tight text-[#18181B]">
          <span className="w-6 h-6 rounded-lg bg-[#18181B] text-white grid place-items-center">
            <BoxIcon className="h-3.5 w-3.5" />
          </span>
          <span>Order Desk</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 h-6 px-2 rounded-lg bg-[#F4F4F5] text-[#52525B] text-[13px] font-medium">
          <FlaskIcon className="h-3.5 w-3.5" />
          Sample data
        </span>

        <div className="ml-auto flex items-center gap-4">
          <div className="inline-flex bg-[#F4F4F5] rounded-lg p-0.5 gap-0.5" role="group" aria-label="Mode switcher">
            <button
              type="button"
              onClick={() => setModeNotice(false)}
              className="h-8 px-4 rounded-md text-sm font-medium bg-white text-[#18181B] shadow-[0_0_0_1px_#E4E4E7]"
            >
              Sample Mode
            </button>
            <button
              type="button"
              onClick={() => setModeNotice((v) => !v)}
              className="h-8 px-4 rounded-md text-sm font-medium text-[#52525B] hover:text-[#18181B]"
            >
              Live Mode
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-sm text-[#52525B]">
            <span className="w-8 h-8 rounded-lg bg-[#F4F4F5] text-[#18181B] text-[13px] font-semibold grid place-items-center">
              TC
            </span>
            <span>PT Terang Contoh Elektrik</span>
          </div>
        </div>
      </header>

      {modeNotice && (
        <div className="bg-[#F1F1FE] border-b border-[#E4E4E7] px-6 py-2.5 text-sm text-[#18181B] flex items-center justify-between gap-4">
          <span>
            Live Mode AI extraction and product imports start on Day 3 and Day 6. Right now you are viewing Sample Mode (Days 1 to 2).
          </span>
          <button
            type="button"
            onClick={() => setModeNotice(false)}
            className="text-xs font-medium text-[#4F46E5] hover:underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Body: 232px sidebar + main */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[232px_1fr] min-h-0">
        <aside className="bg-white border-b md:border-b-0 md:border-r border-[#E4E4E7] p-4 flex md:flex-col gap-1 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 h-10 px-3 rounded-lg text-[15px] font-medium whitespace-nowrap transition-colors ${
                  item.active
                    ? 'bg-[#F4F4F5] text-[#18181B]'
                    : 'text-[#52525B] hover:bg-[#FAFAFA] hover:text-[#18181B]'
                }`}
              >
                <Icon className={`h-5 w-5 ${item.active ? 'text-[#18181B]' : 'text-[#A1A1AA]'}`} />
                <span>{item.label}</span>
                {item.count ? (
                  <span className="ml-auto text-sm text-[#52525B]">{item.count}</span>
                ) : null}
              </Link>
            );
          })}
        </aside>

        <main className="min-w-0 p-6 md:px-8 md:py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
