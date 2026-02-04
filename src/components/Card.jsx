import { twMerge } from 'tailwind-merge';
export const Card = ({ className, children, ...props }) => <div className={twMerge('bg-surface border border-white/5 rounded-3xl p-6', className)} {...props}>{children}</div>;
