import { Component, Suspense, type ReactNode } from "react";

type Props = { children: ReactNode; onLost: () => void };

/** Keep the HTML poster and controls usable if the scene chunk or renderer fails. */
export class SceneBoundary extends Component<Props> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onLost();
  }

  render() {
    return this.state.failed ? null : <Suspense fallback={null}>{this.props.children}</Suspense>;
  }
}
