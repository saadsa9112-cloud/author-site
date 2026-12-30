import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Plus, RotateCcw, Trash2, X } from 'lucide-react';

/**
 * Live browser-based Studio Editor so EVERYTHING on the author website
 * (name, headline, bio, books, short teasers, prices, covers, Amazon URLs)
 * can be defined and saved instantly to localStorage or exported as JSON.
 */
export default function StudioEditor({
  open,
  config,
  onChange,
  onReset,
  onClose,
  onNotify,
}) {
  const [tab, setTab] = useState('books');

  const updateBrand = (field, value) => {
    onChange({ ...config, brand: { ...config.brand, [field]: value } });
  };

  const updateAuthor = (field, value) => {
    onChange({ ...config, author: { ...config.author, [field]: value } });
  };

  const updateBook = (idx, field, value) => {
    const next = [...config.books];
    next[idx] = { ...next[idx], [field]: value };
    onChange({ ...config, books: next });
  };

  const addBook = () => {
    const id = `book-${Date.now()}`;
    const newBook = {
      id,
      title: 'Untitled Manuscript',
      subtitle: 'A New Edition',
      author: config.brand.name,
      genre: 'Literary Fiction',
      year: String(new Date().getFullYear()),
      pages: '320',
      rating: '5.0',
      reviews: '120',
      isbn: '978-0-000000-00-0',
      format: 'Hardcover · Kindle',
      price: '£20.00',
      coverImage: '/images/cover-nocturne.jpg',
      spineColor: '#151218',
      accentColor: '#d4af6a',
      badge: 'New Title',
      shortAbout: 'Write a short, intriguing teaser about this book here.',
      hookLine: '“Add one unforgettable line from the book.”',
      amazonUrl: 'https://www.amazon.co.uk/',
    };
    onChange({ ...config, books: [...config.books, newBook] });
    onNotify('New book added to your 3D shelf');
  };

  const removeBook = (idx) => {
    if (config.books.length <= 1) {
      onNotify('Keep at least one book in the collection');
      return;
    }
    const next = config.books.filter((_, i) => i !== idx);
    onChange({ ...config, books: next });
    onNotify('Book removed');
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'siteConfig.json';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Exported siteConfig.json');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="studio-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="studio-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Studio Content Editor"
          >
            <div className="studio-header">
              <div>
                <div className="studio-title">Studio Editor</div>
                <div className="studio-sub">
                  Define every detail live · auto-saved locally
                </div>
              </div>
              <button
                type="button"
                className="modal-close"
                style={{ position: 'static' }}
                onClick={onClose}
                aria-label="Close studio editor"
              >
                <X size={17} />
              </button>
            </div>

            <div className="studio-tabs">
              {[
                { id: 'books', label: `Books (${config.books.length})` },
                { id: 'brand', label: 'Identity' },
                { id: 'author', label: 'Author Bio' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`studio-tab ${tab === t.id ? 'active' : ''}`}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="studio-body">
              {tab === 'books' && (
                <>
                  {config.books.map((book, idx) => (
                    <div key={book.id} className="studio-book-card">
                      <div className="studio-book-head">
                        <span className="studio-book-name">
                          {idx + 1}. {book.title}
                        </span>
                        <button
                          type="button"
                          className="studio-danger-btn"
                          onClick={() => removeBook(idx)}
                        >
                          <Trash2 size={11} /> Remove
                        </button>
                      </div>

                      <div className="studio-row-2">
                        <label className="studio-field">
                          <span className="studio-label">Title</span>
                          <input
                            className="studio-input"
                            value={book.title}
                            onChange={(e) => updateBook(idx, 'title', e.target.value)}
                          />
                        </label>
                        <label className="studio-field">
                          <span className="studio-label">Subtitle</span>
                          <input
                            className="studio-input"
                            value={book.subtitle || ''}
                            onChange={(e) => updateBook(idx, 'subtitle', e.target.value)}
                          />
                        </label>
                      </div>

                      <label className="studio-field">
                        <span className="studio-label">Amazon Redirect URL</span>
                        <input
                          className="studio-input"
                          value={book.amazonUrl || ''}
                          placeholder="https://www.amazon.co.uk/dp/..."
                          onChange={(e) => updateBook(idx, 'amazonUrl', e.target.value)}
                        />
                      </label>

                      <label className="studio-field">
                        <span className="studio-label">Short Teaser (Shown on select)</span>
                        <textarea
                          className="studio-textarea"
                          value={book.shortAbout || ''}
                          onChange={(e) => updateBook(idx, 'shortAbout', e.target.value)}
                        />
                      </label>

                      <div className="studio-row-2">
                        <label className="studio-field">
                          <span className="studio-label">Price</span>
                          <input
                            className="studio-input"
                            value={book.price || ''}
                            onChange={(e) => updateBook(idx, 'price', e.target.value)}
                          />
                        </label>
                        <label className="studio-field">
                          <span className="studio-label">Genre</span>
                          <input
                            className="studio-input"
                            value={book.genre || ''}
                            onChange={(e) => updateBook(idx, 'genre', e.target.value)}
                          />
                        </label>
                      </div>

                      <div className="studio-row-2">
                        <label className="studio-field">
                          <span className="studio-label">Year</span>
                          <input
                            className="studio-input"
                            value={book.year || ''}
                            onChange={(e) => updateBook(idx, 'year', e.target.value)}
                          />
                        </label>
                        <label className="studio-field">
                          <span className="studio-label">Pages</span>
                          <input
                            className="studio-input"
                            value={book.pages || ''}
                            onChange={(e) => updateBook(idx, 'pages', e.target.value)}
                          />
                        </label>
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    className="btn-outline"
                    style={{ width: '100%' }}
                    onClick={addBook}
                  >
                    <Plus size={15} /> Add Another Book
                  </button>
                </>
              )}

              {tab === 'brand' && (
                <>
                  <label className="studio-field">
                    <span className="studio-label">Author / Brand Name</span>
                    <input
                      className="studio-input"
                      value={config.brand.name}
                      onChange={(e) => updateBrand('name', e.target.value)}
                    />
                  </label>
                  <label className="studio-field">
                    <span className="studio-label">Role Subtitle</span>
                    <input
                      className="studio-input"
                      value={config.brand.role}
                      onChange={(e) => updateBrand('role', e.target.value)}
                    />
                  </label>
                  <label className="studio-field">
                    <span className="studio-label">Hero Headline</span>
                    <input
                      className="studio-input"
                      value={config.brand.heroHeadline}
                      onChange={(e) => updateBrand('heroHeadline', e.target.value)}
                    />
                  </label>
                  <label className="studio-field">
                    <span className="studio-label">Hero Subheadline</span>
                    <textarea
                      className="studio-textarea"
                      value={config.brand.heroSubheadline}
                      onChange={(e) => updateBrand('heroSubheadline', e.target.value)}
                    />
                  </label>
                  <label className="studio-field">
                    <span className="studio-label">Contact Email</span>
                    <input
                      className="studio-input"
                      value={config.brand.email}
                      onChange={(e) => updateBrand('email', e.target.value)}
                    />
                  </label>
                  <label className="studio-field">
                    <span className="studio-label">Locations</span>
                    <input
                      className="studio-input"
                      value={config.brand.location}
                      onChange={(e) => updateBrand('location', e.target.value)}
                    />
                  </label>
                </>
              )}

              {tab === 'author' && (
                <>
                  <label className="studio-field">
                    <span className="studio-label">About Heading</span>
                    <input
                      className="studio-input"
                      value={config.author.heading}
                      onChange={(e) => updateAuthor('heading', e.target.value)}
                    />
                  </label>
                  <label className="studio-field">
                    <span className="studio-label">Pull Quote</span>
                    <textarea
                      className="studio-textarea"
                      value={config.author.quote}
                      onChange={(e) => updateAuthor('quote', e.target.value)}
                    />
                  </label>
                  <label className="studio-field">
                    <span className="studio-label">Bio Paragraph 1</span>
                    <textarea
                      className="studio-textarea"
                      style={{ minHeight: 110 }}
                      value={config.author.bio?.[0] || ''}
                      onChange={(e) =>
                        updateAuthor('bio', [e.target.value, config.author.bio?.[1] || ''])
                      }
                    />
                  </label>
                  <label className="studio-field">
                    <span className="studio-label">Bio Paragraph 2</span>
                    <textarea
                      className="studio-textarea"
                      style={{ minHeight: 110 }}
                      value={config.author.bio?.[1] || ''}
                      onChange={(e) =>
                        updateAuthor('bio', [config.author.bio?.[0] || '', e.target.value])
                      }
                    />
                  </label>
                  <label className="studio-field">
                    <span className="studio-label">Signature Text</span>
                    <input
                      className="studio-input"
                      value={config.author.signature}
                      onChange={(e) => updateAuthor('signature', e.target.value)}
                    />
                  </label>
                </>
              )}
            </div>

            <div className="studio-footer">
              <button type="button" className="btn-outline" onClick={handleExport}>
                <Download size={14} /> Export JSON
              </button>
              <button type="button" className="btn-outline" onClick={onReset}>
                <RotateCcw size={14} /> Reset Default
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
