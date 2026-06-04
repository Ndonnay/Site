export default function Card({ title, description, icon, href }: { title: string, description: string, icon?: string, href?: string }) {
  const Component = href ? 'a' : 'div';
  return (
    <Component
      href={href}
      className={`bg-white border border-grey rounded-rs p-5 text-left transition-all duration-200 ${href ? 'cursor-pointer hover:-translate-y-[3px] hover:shadow-hover hover:border-teal' : ''}`}
    >
      {icon && <div className="text-[1.8rem] mb-2.5 flex items-center justify-center h-[90px]">{icon}</div>}
      <div className="p-2.5">
        <strong className="font-fraunces text-navy block mb-1 text-[0.95rem] font-semibold leading-[1.3]">{title}</strong>
        <p className="text-[0.85rem] text-text-soft leading-[1.55] m-0">{description}</p>
      </div>
    </Component>
  );
}
