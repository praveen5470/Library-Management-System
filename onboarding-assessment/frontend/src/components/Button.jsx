export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const base = 'inline-flex items-center justify-center rounded-md transition-all duration-200 ease-figma focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-400 disabled:opacity-60 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800',
    secondary: 'bg-white text-secondary border border-border hover:bg-surface active:bg-surface',
    ghost: 'bg-transparent text-secondary hover:bg-surface active:bg-surface',
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-5 py-3 text-base',
  };

  const classes = [base, variants[variant], sizes[size], className].join(' ');

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}