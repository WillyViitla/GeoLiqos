import { FC, HTMLAttributes } from 'react';
import { clsx } from 'clsx';

export const Card: FC<HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div
    {...props}
    className={clsx(
      'rounded-2xl bg-slate-800 border border-slate-700 shadow-lg',
      'hover:border-slate-600 transition',
      className
    )}
  />
);