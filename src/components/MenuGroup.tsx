import type { ReactNode } from 'react';

type MenuGroupProps = { title: string; children: ReactNode };

export function MenuGroup({ title, children }: MenuGroupProps) {
  return <details className="menu-group" open>
    <summary>{title}</summary>
    <div className="menu-group__items">{children}</div>
  </details>;
}
