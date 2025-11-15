'use client'

import dynamic from 'next/dynamic'

const Knight3D = dynamic(() => import('./Knight3D'), { ssr: false })

export default function Home() {
  return (
    <>
      <div className="info">
        <h1>White Knight</h1>
        <p>3D Model Viewer</p>
      </div>
      <Knight3D />
      <div className="controls">
        Drag to rotate • Scroll to zoom • Right-click to pan
      </div>
    </>
  )
}
