import { ButtonHTMLAttributes, FC } from 'react';
import { clsx } from 'clsx';

const Button: FC<ButtonHTMLAttributes<HTMLButtonElement>> = ({
  className,
  ...props
}) => (
  <button
    {...props}
    className={clsx(
      'px-4 py-2 rounded-lg font-semibold transition',
      'bg-brand-900 text-slate-100',
      'hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-400',
      className
    )}
  />
);
export default Button;