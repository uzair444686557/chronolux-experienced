import React from "react";

interface State { hasError: boolean }

export class ErrorBoundary extends React.Component<{ children: React.ReactNode; fallback?: React.ReactNode }, State> {
  state: State = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(err: unknown) { console.error("[ChronoLux ErrorBoundary]", err); }
  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? (
        <div className="absolute inset-0 flex items-center justify-center" style={{
          background: "radial-gradient(circle at 50% 50%, rgba(201,168,76,0.25), transparent 70%), #0A0A0F",
        }}>
          <div className="caption">Visual experience unavailable</div>
        </div>
      );
    }
    return this.props.children;
  }
}
