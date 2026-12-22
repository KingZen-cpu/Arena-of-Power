import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected render error.' };
  }

  componentDidCatch(error) {
    if (typeof this.props.onError === 'function') {
      this.props.onError(error);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
    if (typeof this.props.onReset === 'function') {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full min-h-[220px] grid place-items-center p-4 bg-[#090616] text-slate-100">
          <div className="max-w-sm w-full rounded-2xl border-2 border-rose-500/70 bg-[#140d26] p-4 text-center flex flex-col gap-2.5">
            <div className="text-xs font-black uppercase tracking-widest text-rose-400">
              {this.props.label || 'Arena Shield Tripped'}
            </div>
            <p className="text-xs text-slate-300 break-words">{this.state.message}</p>
            <button
              type="button"
              onClick={this.handleReset}
              className="py-2 px-4 rounded-xl bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider"
            >
              Recover
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
