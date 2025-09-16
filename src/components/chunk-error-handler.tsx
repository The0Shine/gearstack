"use client";

import { useEffect } from "react";

/**
 * ChunkErrorHandler Component
 * Handles ChunkLoadError by automatically reloading the page
 */
export function ChunkErrorHandler() {
  useEffect(() => {
    const handleChunkError = (event: ErrorEvent) => {
      const error = event.error;
      
      // Check if it's a ChunkLoadError
      if (
        error &&
        (error.name === 'ChunkLoadError' ||
         error.message?.includes('Loading chunk') ||
         error.message?.includes('timeout'))
      ) {
        console.warn('🔄 ChunkLoadError detected, reloading page...', error);
        
        // Clear any cached chunks
        if ('caches' in window) {
          caches.keys().then(names => {
            names.forEach(name => {
              if (name.includes('next-static')) {
                caches.delete(name);
              }
            });
          });
        }
        
        // Reload the page after a short delay
        setTimeout(() => {
          window.location.reload();
        }, 100);
      }
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const error = event.reason;
      
      // Check if it's a chunk loading promise rejection
      if (
        error &&
        typeof error === 'object' &&
        (error.name === 'ChunkLoadError' ||
         (typeof error.message === 'string' && 
          (error.message.includes('Loading chunk') ||
           error.message.includes('timeout'))))
      ) {
        console.warn('🔄 Chunk loading promise rejection, reloading...', error);
        
        // Prevent the error from being logged
        event.preventDefault();
        
        // Reload the page
        setTimeout(() => {
          window.location.reload();
        }, 100);
      }
    };

    // Listen for chunk loading errors
    window.addEventListener('error', handleChunkError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    // Cleanup
    return () => {
      window.removeEventListener('error', handleChunkError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, []);

  return null; // This component doesn't render anything
}

/**
 * Enhanced Error Boundary for Chunk Errors
 */
import { Component, ReactNode } from "react";

interface ChunkErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ChunkErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export class ChunkErrorBoundary extends Component<
  ChunkErrorBoundaryProps,
  ChunkErrorBoundaryState
> {
  constructor(props: ChunkErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ChunkErrorBoundaryState {
    // Check if it's a chunk loading error
    if (
      error.name === 'ChunkLoadError' ||
      error.message?.includes('Loading chunk') ||
      error.message?.includes('timeout')
    ) {
      console.warn('🔄 ChunkLoadError caught by boundary, reloading...', error);
      
      // Reload the page instead of showing error UI
      setTimeout(() => {
        window.location.reload();
      }, 100);
    }
    
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('ChunkErrorBoundary caught an error:', error, errorInfo);
    
    // If it's a chunk error, reload instead of showing error
    if (
      error.name === 'ChunkLoadError' ||
      error.message?.includes('Loading chunk') ||
      error.message?.includes('timeout')
    ) {
      setTimeout(() => {
        window.location.reload();
      }, 100);
    }
  }

  render() {
    if (this.state.hasError) {
      // For chunk errors, show loading state while reloading
      if (
        this.state.error?.name === 'ChunkLoadError' ||
        this.state.error?.message?.includes('Loading chunk') ||
        this.state.error?.message?.includes('timeout')
      ) {
        return (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Reloading application...</p>
            </div>
          </div>
        );
      }
      
      // For other errors, show fallback or default error UI
      return (
        this.props.fallback || (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
              >
                Reload Page
              </button>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
