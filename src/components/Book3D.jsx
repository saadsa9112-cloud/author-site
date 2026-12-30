/**
 * Physically styled 3D hardcover book with front cover art, crisp editable
 * foil typography, 3D spine, gilded page edges, and back cover.
 */
export default function Book3D({
  book,
  size = 'sm',
  rotateX = 4,
  rotateY = -22,
  rotateZ = 0,
  interactive = true,
  className = '',
}) {
  const style = {
    '--spine-color': book.spineColor || '#151218',
    '--book-accent': book.accentColor || '#d4af6a',
    transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
    transition: interactive ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
  };

  return (
    <div className={`book3d-wrapper ${className}`}>
      <div className={`book3d size-${size}`} style={style}>
        {/* Front Cover */}
        <div className="book3d-face book3d-front">
          {book.coverImage ? (
            <img
              src={book.coverImage}
              alt={book.title}
              className="book3d-cover-img"
              loading="lazy"
            />
          ) : (
            <div
              className="book3d-cover-img"
              style={{
                background: `radial-gradient(circle at 50% 35%, ${book.accentColor || '#d4af6a'}33, ${book.spineColor || '#141218'} 72%)`,
              }}
            />
          )}
          <div className="book3d-cover-vignette" />
          <div className="book3d-crease" />
          <div className="book3d-foil-frame" style={{ borderColor: `${book.accentColor || '#d4af6a'}58` }}>
            <div className="book3d-author-top">{book.author}</div>
            <div className="book3d-title-block">
              <div className="book3d-cover-title">{book.title}</div>
              {book.subtitle && <div className="book3d-cover-sub">{book.subtitle}</div>}
            </div>
            <div className="book3d-cover-bottom">
              <span>{book.year}</span>
              <span>·</span>
              <span>{book.genre?.split(' ')[0]}</span>
            </div>
          </div>
          <div className="book3d-glare" />
        </div>

        {/* Left Spine */}
        <div className="book3d-face book3d-spine">
          <span className="book3d-spine-band" />
          <span className="book3d-spine-text">{book.title}</span>
          <span className="book3d-spine-band" />
        </div>

        {/* Right Page Block */}
        <div className="book3d-face book3d-pages" />

        {/* Top & Bottom Page Edges */}
        <div className="book3d-face book3d-top" />
        <div className="book3d-face book3d-bottom" />

        {/* Back Cover */}
        <div className="book3d-face book3d-back">
          <div className="book3d-author-top">{book.author}</div>
          <p className="book3d-back-quote">{book.hookLine || book.shortAbout}</p>
          <div className="book3d-back-isbn">ISBN {book.isbn || 'EDITION'}</div>
        </div>
      </div>
    </div>
  );
}
