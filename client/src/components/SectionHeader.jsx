export default function SectionHeader({ eyebrow, title, children, light = false, align = 'center' }) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <div className={`reveal max-w-2xl ${alignCls}`}>
      {eyebrow && (
        <span className={`${light ? 'eyebrow-light' : 'eyebrow'} ${align === 'center' ? 'eyebrow-center' : ''}`}>{eyebrow}</span>
      )}
      <h2 className={`section-title ${light ? '!text-white' : ''}`}>{title}</h2>
      {children && (
        <p className={`mt-4 text-base leading-relaxed ${light ? 'text-white/75' : 'text-slate-600'}`}>
          {children}
        </p>
      )}
    </div>
  )
}
