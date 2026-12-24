import { useState } from 'react'
import { Box, Camera, CircleHelp, Expand, Focus, Info, Move, Rotate3D, RotateCcw, Settings2, SlidersHorizontal, Volume2, ZoomIn } from 'lucide-react'
import Scene from './Scene'

type Mode = 'orbit' | 'zoom' | 'pan'

const modes: { id: Mode; label: string; icon: typeof Rotate3D; hint: string }[] = [
  { id: 'orbit', label: 'Rotate', icon: Rotate3D, hint: 'Drag to rotate the view' },
  { id: 'zoom', label: 'Zoom', icon: ZoomIn, hint: 'Drag vertically to zoom' },
  { id: 'pan', label: 'Pan', icon: Move, hint: 'Drag to move the camera' },
]

export default function App() {
  const [mode, setMode] = useState<Mode>('orbit')
  const [resetSignal, setResetSignal] = useState(0)
  const [panel, setPanel] = useState<'info' | 'appearance' | 'settings' | null>(null)

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Nida Arsenal home">
          <span className="brand-mark"><Focus size={17} /></span>
          <span><strong>NIDA</strong><small>ARSENAL</small></span>
        </a>
        <div className="topbar-right">
          <span className="status"><i /> PREVIEW</span>
          <button className="icon-button" aria-label="Information" onClick={() => setPanel(panel === 'info' ? null : 'info')}><CircleHelp size={19} /></button>
        </div>
      </header>

      <section className="workspace">
        <div className="model-heading">
          <div>
            <p className="eyebrow">COLLECTION / 001</p>
            <h1>Studio Preview</h1>
            <p className="subheading">Interactive 3D inspection environment</p>
          </div>
          <span className="model-tag">ASSET PENDING</span>
        </div>

        <div className="viewport">
          <div className="viewport-grid" />
          <div className="viewport-label"><span>3D VIEWPORT</span><span>REALTIME</span></div>
          <Scene mode={mode} resetSignal={resetSignal} />
          <div className="asset-notice">
            <span className="notice-icon"><Box size={16} /></span>
            <span><strong>Model placeholder</strong><small>The first detailed model will appear here.</small></span>
          </div>
          <button className="fullscreen-button" aria-label="Reset camera" onClick={() => setResetSignal(v => v + 1)}><Expand size={17} /></button>
          <div className="axis-cue"><span>X</span><span>Y</span><span>Z</span></div>
        </div>

        <div className="model-footer">
          <div><span className="eyebrow">CURRENT SCENE</span><strong>Display pedestal</strong></div>
          <span className="fps-indicator"><i /> WEBGL ACTIVE</span>
        </div>
      </section>

      {panel && (
        <section className="detail-panel">
          <div className="panel-heading"><strong>{panel === 'info' ? 'About this preview' : panel === 'appearance' ? 'Appearance' : 'Viewer settings'}</strong><button className="text-button" onClick={() => setPanel(null)}>Close</button></div>
          {panel === 'info' ? <p>This is the first Nida Arsenal prototype. The current 3D object is a neutral placeholder while the first model and its visual inspection details are being prepared.</p> : <p>More viewer options will be added in a later iteration.</p>}
        </section>
      )}

      <nav className="control-dock" aria-label="3D viewer controls">
        <div className="dock-section">
          <div className="dock-label"><span>CAMERA</span><span>{modes.find(item => item.id === mode)?.hint}</span></div>
          <div className="camera-controls">
            {modes.map(({ id, label, icon: Icon }) => (
              <button key={id} className={`control-button ${mode === id ? 'active' : ''}`} onClick={() => setMode(id)} aria-pressed={mode === id}>
                <Icon size={19} /><span>{label}</span>
              </button>
            ))}
            <button className="control-button reset-button" onClick={() => setResetSignal(v => v + 1)}><RotateCcw size={18} /><span>Reset</span></button>
          </div>
        </div>
        <div className="dock-divider" />
        <div className="tool-controls">
          <button className={`tool-button ${panel === 'info' ? 'selected' : ''}`} onClick={() => setPanel(panel === 'info' ? null : 'info')}><Info size={19} /><span>Info</span></button>
          <button className={`tool-button ${panel === 'appearance' ? 'selected' : ''}`} onClick={() => setPanel(panel === 'appearance' ? null : 'appearance')}><SlidersHorizontal size={19} /><span>Finish</span></button>
          <button className="tool-button" onClick={() => setPanel('settings')}><Settings2 size={19} /><span>Settings</span></button>
          <button className="tool-button muted" aria-label="Sound settings" onClick={() => setPanel('settings')}><Volume2 size={19} /><span>Audio</span></button>
        </div>
      </nav>
      <footer className="app-footer"><span>NIDA ARSENAL</span><span>BUILT FOR THE DETAIL</span></footer>
    </main>
  )
}