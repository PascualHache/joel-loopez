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

/** The wide photo that opens a subview, right under its hero. */
export function WidePhoto(props) {
  return (
    <div className="photo__wideWrap">
      <Photo sizes="(max-width: 1360px) 100vw, 1360px" {...props} className="photo--wide" />
    </div>
  )
}
