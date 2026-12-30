import './Photo.css'

/** A photo from public/assets/, saved at two widths: `studio/window` is `studio/window-1000.webp` and `-2000.webp`. */
export function Photo({ name, widths: [small, large], sizes, alt, className = '', ...props }) {
  const src = (width) => `/assets/${name}-${width}.webp`
  return (
    <img
      className={`photo ${className}`}
      src={src(large)}
      srcSet={`${src(small)} ${small}w, ${src(large)} ${large}w`}
      sizes={sizes}
      alt={alt}
      {...props}
    />
  )
}
