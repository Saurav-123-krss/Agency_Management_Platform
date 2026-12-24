const styles = {
  solid: 'bg-bronze-900 text-sand-100 hover:bg-ink',
  ghost: 'border border-bronze-900/40 text-bronze-900 hover:bg-bronze-900/10',
};

export default function Button({ as: Tag = 'button', variant = 'solid', className = '', ...props }) {
  return (
    <Tag
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
