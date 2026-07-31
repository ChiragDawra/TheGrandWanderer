'use client'

import { Component, Suspense, lazy, type ReactNode } from 'react'

const Spline = lazy(() => import('@splinetool/react-spline'))

/*
  Spline scene wrapper.

  Two things this project needs on top of the stock component:

  1. A real fallback. The stock version renders `<span className="loader">`,
     a class that does not exist here — so the several seconds it takes to
     pull ~1MB of runtime plus the scene would show nothing at all. The
     caller passes what to show instead, and the avatar passes its drawn
     silhouette, so there is always a figure on the plate.

  2. An error boundary. The scene is fetched from prod.spline.design at
     runtime; offline, blocked, or a bad URL and `lazy()` throws during
     render. Suspense does not catch that — only a boundary does, and
     without one the whole chapter unmounts rather than the avatar
     quietly falling back.
*/

interface SplineSceneProps {
  scene: string
  className?: string
  /** Shown while the runtime streams, and permanently if it fails. */
  fallback?: ReactNode
  onLoad?: () => void
}

export function SplineScene({ scene, className, fallback, onLoad }: SplineSceneProps) {
  const placeholder = fallback ?? (
    <div className="flex h-full w-full items-center justify-center">
      <span className="font-mono text-label tracking-[0.3em] text-fg-muted/60">
        LOADING
      </span>
    </div>
  )

  return (
    <SplineBoundary fallback={placeholder}>
      <Suspense fallback={placeholder}>
        <Spline scene={scene} className={className} onLoad={onLoad} />
      </Suspense>
    </SplineBoundary>
  )
}

class SplineBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    // Not rethrown: a 3D decoration failing is not a page failure.
    console.warn('[Spline] scene failed to load, using fallback', error)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
