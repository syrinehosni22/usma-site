// Bandeau défilant en continu (le contenu est dupliqué pour une boucle sans saut)
export default function Marquee({ children, className = '', speed = '40s', reverse = false }) {
  return (
    <div className={`marquee-mask overflow-hidden ${className}`}>
      <div
        className="marquee-track flex w-max animate-marquee"
        style={{ animationDuration: speed, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">{children}</div>
      </div>
    </div>
  )
}
