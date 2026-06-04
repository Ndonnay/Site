export default function Hero({ eyebrow, title, subtitle, variant = 'navy' }: { eyebrow?: string, title: string, subtitle?: string, variant?: 'navy' | 'peach' }) {
  return (
    <div className={`px-10 pt-12 pb-10 relative overflow-hidden ${variant === 'peach' ? 'hero-peach' : 'bg-navy'}`}>
      {variant === 'navy' && (
        <div className="absolute -top-[60px] -right-[60px] w-[280px] h-[280px] bg-teal/10 rounded-full"></div>
      )}
      {eyebrow && (
        <div className="text-[0.75rem] uppercase tracking-[0.12em] text-teal font-semibold mb-2.5 relative z-10">
          {eyebrow}
        </div>
      )}
      <h1 className="font-fraunces text-[2rem] text-white leading-[1.2] font-bold mb-2 relative z-10">
        {title}
      </h1>
      {subtitle && (
        <p className="text-white/60 text-[0.95rem] font-light max-w-[620px] relative z-10">
          {subtitle}
        </p>
      )}
    </div>
  );
}
