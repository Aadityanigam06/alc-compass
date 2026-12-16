function Icon({ children, ...props }) {
  return (
    <svg
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      {...props}
    >
      {children}
    </svg>
  );
}

export function CompassIcon(props) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="9" strokeWidth="1.6" />
      <path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5 5.5-2.1Z" strokeWidth="1.6" />
    </Icon>
  );
}

export function MenuIcon(props) {
  return (
    <Icon {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" strokeWidth="1.7" />
    </Icon>
  );
}

export function MapPinIcon(props) {
  return (
    <Icon {...props}>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" strokeWidth="1.7" />
      <circle cx="12" cy="10" r="2.5" strokeWidth="1.7" />
    </Icon>
  );
}

export function NavigationIcon(props) {
  return (
    <Icon {...props}>
      <path d="m3 11 18-8-8 18-2-8-8-2Z" strokeWidth="1.7" />
    </Icon>
  );
}

export function StoreIcon(props) {
  return (
    <Icon {...props}>
      <path d="M4 10V20h16V10M3 10l2-6h14l2 6" strokeWidth="1.7" />
      <path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 20v-6h6v6" strokeWidth="1.7" />
    </Icon>
  );
}

export function ArrowUpRightIcon(props) {
  return (
    <Icon {...props}>
      <path d="M7 17 17 7M7 7h10v10" strokeWidth="1.7" />
    </Icon>
  );
}
