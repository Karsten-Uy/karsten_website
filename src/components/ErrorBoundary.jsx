import { Component } from 'react';

// Catches render errors and failed lazy-chunk loads (e.g. a stale tab after a
// deploy asks for a chunk hash that no longer exists) so one broken page shows
// a recovery panel instead of unmounting the whole app into a white screen.
// `resetKey` (the route path) clears the error when the user navigates away.
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Page crashed:', error, info.componentStack);
  }

  componentDidUpdate(prev) {
    if (this.state.error && prev.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="mx-auto w-[min(92vw,480px)] rounded-2xl border border-[#5ce1e6]/40 bg-[#11101d]/85 p-8 text-center backdrop-blur-sm">
        <h2 className="mb-3 text-2xl text-[#5ce1e6] pixel-shadow">Something glitched</h2>
        <p className="font-source-code-pro text-white/75">
          This page failed to load. A refresh usually fixes it.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-6 rounded-lg bg-blue-gradient px-5 py-2 font-source-code-pro font-semibold text-black transition-transform duration-200 hover:scale-[1.03]"
        >
          Reload
        </button>
      </div>
    );
  }
}

export default ErrorBoundary;
