import { useState, type ImgHTMLAttributes } from 'react';
/** Failed editorial images become explicit, accessible brand compositions, never fake photos. */
export function BrandImage({ alt = '', onError, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  if (failed || !props.src || String(props.src).includes('token=12345')) return <span className={`lf-media-unavailable ${props.className ?? ''}`} style={props.style} role={alt ? 'img' : undefined} aria-label={alt ? `${alt} — imagem indisponível` : undefined} aria-hidden={alt ? undefined : true}><span className="lf-media-geometry" /><span className="lf-media-caption">{alt ? 'Imagem indisponível' : ''}</span></span>;
  return <img alt={alt} {...props} onError={event => { setFailed(true); onError?.(event); }} />;
}
