'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import {
  BoxIcon,
  DownloadIcon,
  GearIcon,
  InboxIcon,
  SwapIcon,
} from './Icons';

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
  const [mode, setMode] = useState<'sample' | 'live'>('sample');
  const [modeNotice, setModeNotice] = useState(false);

  const navItems = [
    {
      href: '/',
      label: 'Orders',
      count: String(ordersCount),
      icon: InboxIcon,
      active: pathname === '/' || pathname.startsWith('/orders'),
    },
    {
      href: '/products',
      label: 'Products',
      count: String(productsCount),
      icon: BoxIcon,
      active: pathname.startsWith('/products'),
    },
    {
      href: '/exports',
      label: 'Exports',
      count: '',
      icon: DownloadIcon,
      active: pathname.startsWith('/exports'),
    },
  ];

  const settingsActive = pathname.startsWith('/settings');

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <Link href="/" className="logo" aria-label="Order Desk home">
            <BoxIcon className="i" />
          </Link>
          <span className="name">Order Desk</span>
          <span className="demo">Sample</span>
        </div>

        <div className="mode" role="group" aria-label="Mode switcher">
          <button
            type="button"
            className={mode === 'sample' ? 'on' : undefined}
            onClick={() => {
              setMode('sample');
              setModeNotice(false);
            }}
          >
            Sample Mode
          </button>
          <button
            type="button"
            className={mode === 'live' ? 'on' : undefined}
            onClick={() => {
              setMode('live');
              setModeNotice(true);
            }}
          >
            Live Mode
          </button>
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav${item.active ? ' on' : ''}`}
            >
              <Icon className="i i20" width={20} height={20} />
              {item.label}
              <span className="cnt">{item.count}</span>
            </Link>
          );
        })}

        <div className="side-foot">
          <Link href="/settings" className={`nav${settingsActive ? ' on' : ''}`}>
            <GearIcon className="i i20" width={20} height={20} />
            Settings
          </Link>

          <div className="ws">
            <span className="av">TC</span>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="who">Terang Contoh</div>
              <div className="sub">Sample workspace</div>
            </div>
            <span className="chev">
              <SwapIcon className="i" />
            </span>
          </div>
        </div>
      </aside>

      <div className="panel">
        <div className="content">{children}</div>
        {modeNotice ? (
          <div className="toast" role="status">
            <span>Live Mode starts on Day 3. You are still viewing Sample Mode.</span>
            <button type="button" onClick={() => setModeNotice(false)}>
              Dismiss
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
