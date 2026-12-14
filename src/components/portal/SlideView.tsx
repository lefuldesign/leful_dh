import { embedVideoUrl, sanitizeSlideHtml, type Slide } from "@/lib/portal-validation";

export function SlideView({ slide, editable = false, onBody }: { slide: Slide; editable?: boolean; onBody?: (html: string) => void }) {
  const video = embedVideoUrl(slide.videoUrl);
  const hasMedia = Boolean(slide.imageUrl || video);
  const center = slide.layout === "center" && !hasMedia;
  return (
    <div className="lf-slide" style={{ background: slide.bg, color: slide.fg, textAlign: center ? "center" : "left", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: center ? "center" : "flex-start" }}>
      {slide.shapes.map((s) => <span key={s} className={`lf-slide-shape lf-slide-shape--${s}`} aria-hidden="true" />)}
      <h2 style={{ color: slide.fg }}>{slide.title}</h2>
      <div
        className="lf-slide-body"
        style={center ? { maxWidth: "80%" } : undefined}
        contentEditable={editable}
        suppressContentEditableWarning
        aria-label={editable ? "Texto do slide" : undefined}
        onBlur={(e) => onBody?.(sanitizeSlideHtml(e.currentTarget.innerHTML))}
        dangerouslySetInnerHTML={{ __html: sanitizeSlideHtml(slide.body) }}
      />
      {hasMedia && (
        <div className="lf-slide-media">
          {video?.kind === "iframe" ? <iframe src={video.src} title="Vídeo do slide" allow="fullscreen" />
            : video ? <video src={video.src} controls />
            : <img src={slide.imageUrl} alt="" />}
        </div>
      )}
    </div>
  );
}
