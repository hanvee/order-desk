import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

function BaseIcon({ children, className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function BoxIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M8 1.5L14 4.8v6.4L8 14.5l-6-3.3V4.8L8 1.5z" />
      <path d="M2 4.8L8 8l6-3.2M8 8v6.5" />
    </BaseIcon>
  );
}

export function InboxIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M2.5 3.5h11l1 6.5v3h-13v-3l1-6.5z" />
      <path d="M1.5 10h3.7l1.3 1.7h3l1.3-1.7h3.7" />
    </BaseIcon>
  );
}

export function FlaskIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 2h4M7 2v3.8l-3.5 5.9a1.2 1.2 0 001 1.8h7a1.2 1.2 0 001-1.8L9 5.8V2" />
    </BaseIcon>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M8 2.5v8M5 7.5l3 3 3-3M2.5 13h11" />
    </BaseIcon>
  );
}

export function GearIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="8" cy="8" r="2.2" />
      <path d="M8 1.8v1.4M8 12.8v1.4M1.8 8h1.4M12.8 8h1.4M3.6 3.6l1 1M11.4 11.4l1 1M12.4 3.6l-1 1M4.6 11.4l-1 1" />
    </BaseIcon>
  );
}

export function FileIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 2h5.5L12.5 5v9h-8.5V2z" />
      <path d="M9.5 2v3h3" />
    </BaseIcon>
  );
}

export function CameraIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="2" y="4.2" width="12" height="9.3" rx="1.5" />
      <path d="M5.5 4.2L6.5 2.5h3l1 1.7" />
      <circle cx="8" cy="8.8" r="2.2" />
    </BaseIcon>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M2.5 3.5h11v7.5H6l-3.5 2.5V3.5z" />
    </BaseIcon>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 3.5L10.5 8 6 12.5" />
    </BaseIcon>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12.5 8H3.5M7 4.5L3.5 8 7 11.5" />
    </BaseIcon>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M8 3v10M3 8h10" />
    </BaseIcon>
  );
}
