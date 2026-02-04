import { twMerge } from 'tailwind-merge';
export const Button = ({ className, variant = 'primary', ...props }) => {
  const variants = { primary: 'bg-primary text-black font-bold', secondary: 'bg-surface text-white border border-white/10', outline: 'border border-primary/50 text-white', ghost: '' };
  return <button className={twMerge('px-6 py-3 rounded-2xl active:scale-95 transition-all', variants[variant], className)} {...props} />;
};
