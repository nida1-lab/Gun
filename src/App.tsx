import { useState } from 'react'
import { Box, CircleHelp, Expand, Focus, Info, Move, Rotate3D, RotateCcw, Settings2, SlidersHorizontal, Volume2, ZoomIn } from 'lucide-react'
import Scene from './Scene'

type Mode = 'orbit' | 'zoom' | 'pan'
type ModelId = 'hk416' | 'display'

const modes: { id: Mode; label: string; icon: typeof Rotate3D; hint: string }[] = [
  { id: 'orbit', label: 'Touch / Drag', icon: Rotate3D, hint: 'Drag the model to orbit the view' },
  { id: 'zoom', label: 'Zoom', icon: ZoomIn, hint: 'Drag vertically to zoom' },
  { id: 'pan', label: 'Move', icon: Move, hint: 'Drag to move the view' },
]

export default function App() {
  const [mode, setMode] = useState<Mode>('orbit')
  const [resetSignal, setResetSignal] = useState(0)
  const [panel, setPanel] = useState<'info' | 'appearance' | 'settings' | null>(null)
  const [model, setModel] = useState<ModelId>('hk416')
  const [yaw, setYaw] = useState(-0.22)
  const [pitch, setPitch] = useState(0.08)
  const [zoom, setZoom] = useState(1)

  const resetView = () => {
    setYaw(-0.22)
    setPitch(0.08)
    setZoom(1)
    setResetSignal(v => v + 1)
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Nida Arsenal home">
          <span className="brand-mark"><Focus size={17} /></span>
          <span><strong>NIDA</strong><small>ARSENAL</small></span>
        </a>
        <div className="topbar-right">
          <span className="status"><i /> 3D STUDIO</span>
          <button className="icon-button" aria-label="Information" onClick={() => setPanel(panel === 'info' ? null : 'info')}><CircleHelp size={19} /></button>
        </div>
      </header>

      <section className="workspace">
        <div className="model-heading">
          <div>
            <p className="eyebrow">COLLECTION / 001</p>
            <h1>{model === 'hk416' ? 'HK416' : 'Display Pedestal'}</h1>
            <p className="subheading">Interactive 3D model inspection</p>
          </div>
          <label className="model-select-wrap">
            <span className="sr-only">Select 3D model</span>
            <select className="model-select" value={model} onChange={e => setModel(e.target.value as ModelId)}>
              <option value="hk416">HK416</option>
              <option value="display">Display pedestal</option>
            </select>
          </label>
        </div>

        <div className="viewport">
          <div className="viewport-grid" />
          <div className="viewport-label"><span>3D VIEWPORT</span><span>REALTIME</span></div>
          <Scene mode={mode} resetSignal={resetSignal} model={model} yaw={yaw} pitch={pitch} zoom={zoom} />
          <div className="asset-notice">
            <span className="notice-icon"><Box size={16} /></span>
            <span><strong>{model === 'hk416' ? 'HK416 · Visual model' : 'Display pedestal'}</strong><small>Tap and drag to inspect from any angle.</small></span>
          </div>
          <button className="fullscreen-button" aria-label="Reset view" onClick={resetView}><Expand size={17} /></button>
          <div className="axis-cue"><span>X</span><span>Y</span><span>Z</span></div>
        </div>

        <div className="model-footer">
          <div><span className="eyebrow">CURRENT MODEL</span><strong>{model === 'hk416' ? 'Heckler & Koch HK416' : 'Display pedestal'}</strong></div>
          <span className="fps-indicator"><i /> WEBGL ACTIVE</span>
        </div>
      </section>

      {panel && (
        <section className="detail-panel">
          <div className="panel-heading"><strong>{panel === 'info' ? 'About this model' : panel === 'appearance' ? 'Appearance' : 'Viewer settings'}</strong><button className="text-button" onClick={() => setPanel(null)}>Close</button></div>
          {panel === 'info' ? <p>A visual 3D study model for viewing shape, proportions and surface finish. The model is static and does not simulate operation or firing.</p> : <p>Viewer controls are available in the inspection dock below.</p>}
        </section>
      )}

      <nav className="control-dock" aria-label="3D viewer controls">
        <div className="dock-section">
          <div className="dock-label"><span>MODEL CONTROLS</span><span>Sliders or direct touch</span></div>
          <div className="slider-grid">
            <label className="slider-control">
              <span><b>Horizontal</b><output>{Math.round((yaw * 180) / Math.PI)}°</output></span>
              <input aria-label="Horizontal rotation" type="range" min={-Math.PI} max={Math.PI} step="0.01" value={yaw} onChange={e => setYaw(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span><b>Vertical</b><output>{Math.round((pitch * 180) / Math.PI)}°</output></span>
              <input aria-label="Vertical rotation" type="range" min={-1.2} max={1.2} step="0.01" value={pitch} onChange={e => setPitch(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span><b>Zoom</b><output>{zoom.toFixed(1)}×</output></span>
              <input aria-label="Model zoom" type="range" min="0.7" max="1.8" step="0.01" value={zoom} onChange={e => setZoom(Number(e.target.value))} />
            </label>
          </div>
          <div className="camera-controls">
            {modes.map(({ id, label, icon: Icon }) => (
              <button key={id} className={`control-button ${mode === id ? 'active' : ''}`} onClick={() => setMode(id)} aria-pressed={mode === id}>
                <Icon size={19} /><span>{label}</span>
              </button>
            ))}
            <button className="control-button reset-button" onClick={resetView}><RotateCcw size={18} /><span>Reset</span></button>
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
