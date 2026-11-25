'use client';

import type { ErrorBoundaryProps, ErrorBoundaryState } from '@/shared/types';

import { Component } from 'react';

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? this.props.fallback() : this.props.children;
  }
}
