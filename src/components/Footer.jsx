export default function Footer({ brand, socials, onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <a
              href="#top"
              className="brand-mark"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#top');
              }}
            >
              <div className="brand-crest">
                <span>{brand.monogram || brand.name?.[0] || 'K'}</span>
              </div>
              <div className="brand-text">
                <span className="brand-name">{brand.name}</span>
                <span className="brand-sub">{brand.imprint}</span>
              </div>
            </a>
            <p
              style={{
                color: 'var(--muted)',
                fontSize: '0.88rem',
                maxWidth: 360,
                marginTop: 18,
              }}
            >
              {brand.location} · {brand.email}
            </p>
          </div>

          <div className="footer-socials">
            {(socials || []).map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
