export default function SectionHeader({ eyebrow, title, children, light = false, align = 'center', className = '' }) {
  const center = align === 'center'
  return (
    <div className={`reveal max-w-3xl ${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <span className={`${light ? 'eyebrow-light' : 'eyebrow'} ${center ? 'justify-center' : ''}`}>{eyebrow}</span>
      )}
      <h2 className={`section-title ${light ? '!text-white' : ''}`}>{title}</h2>
      {children && (
        <p className={`mt-5 text-[15px] leading-relaxed sm:text-base ${center ? 'mx-auto max-w-2xl' : 'max-w-xl'} ${light ? 'text-white/60' : 'text-slate-500'}`}>
          {children}
        </p>
      )}
    </div>
  )
}
