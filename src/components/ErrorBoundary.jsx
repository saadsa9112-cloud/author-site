import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering issue' };
  }

  componentDidCatch() {
    // Keep UI recoverable instead of blank white screen
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
            background: '#f8f5ef',
            color: '#382d27',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              maxWidth: 460,
              padding: '36px 30px',
              background: '#ffffff',
              border: '1px solid #ded6ca',
              borderTop: '2px solid #b69a68',
              boxShadow: '0 22px 54px rgba(56,45,39,0.08)',
            }}
          >
            <h1 style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '2rem', marginBottom: 10 }}>
              Reload Needed
            </h1>
            <p style={{ color: '#81786f', fontSize: '0.95rem', marginBottom: 20 }}>
              {this.state.message}
            </p>
            <button
              type="button"
              className="btn-gold"
              onClick={() => window.location.reload()}
            >
              Reload Website
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
