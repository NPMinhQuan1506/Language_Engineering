type MenuItemProps = { label: string; active: boolean; onClick: () => void };

export function MenuItem({ label, active, onClick }: MenuItemProps) {
  return <button className="menu-item" aria-current={active ? 'page' : undefined} onClick={onClick}>{label}</button>;
}
