import { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls, Stage } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
type PartId='receiver'|'handguard'|'stock'|'grip'|'magazine'|'optic'|'bolt'
type Props={mode:'orbit'|'zoom'|'pan';resetSignal:number;model:'hk416'|'display';yaw:number;pitch:number;zoom:number;selectedPart:PartId;explode:number;partOffset:number}
function Mat({color='#303943',selected=false,metalness=.72,roughness=.38}:{color?:string;selected?:boolean;metalness?:number;roughness?:number}){return <meshStandardMaterial color={selected?'#718da8':color} metalness={metalness} roughness={roughness}/>}
function Screw({position,selected=false}:{position:[number,number,number];selected?:boolean}){return <group position={position}><mesh><cylinderGeometry args={[.024,.024,.012,16]}/><Mat color="#8a949e" selected={selected} metalness={.85}/></mesh><mesh position={[0,.007,0]}><boxGeometry args={[.024,.003,.004]}/><meshStandardMaterial color="#151b22"/></mesh></group>}
function HK({yaw,pitch,zoom,selectedPart,explode,partOffset}:Omit<Props,'mode'|'resetSignal'|'model'>){
 const sel=(p:PartId)=>selectedPart===p,off=(p:PartId)=>sel(p)?partOffset:0,d=explode
 return <group rotation={[pitch,yaw,0]} scale={zoom} position={[0,.08,0]}>
  <group position={[0,d*.04,0]}>
   <mesh castShadow receiveShadow position={[.02,.08,0]} scale={[1.45,.23,.25]}><boxGeometry/><Mat selected={sel('receiver')}/></mesh>
   <mesh position={[-.02,.225,0]} scale={[1.36,.045,.17]}><boxGeometry/><Mat color="#171d24"/></mesh>
   <mesh position={[.02,.205,.133]}><boxGeometry args={[.78,.025,.012]}/><Mat color="#59636d"/></mesh>
   <mesh position={[.42,.08,.132]}><boxGeometry args={[.22,.14,.012]}/><Mat color="#151c24"/></mesh>
   <mesh position={[-.38,.08,.132]}><boxGeometry args={[.28,.13,.012]}/><Mat color="#151c24"/></mesh>
   {[-.56,-.3,.34,.58].map(x=><Screw key={x} position={[x,.18,.145]} selected={sel('receiver')}/>)}
   <mesh position={[.02,-.055,.145]}><boxGeometry args={[.36,.018,.012]}/><Mat color="#89939d"/></mesh>
   <mesh position={[.18,-.13,.15]} rotation={[0,0,-.4]}><boxGeometry args={[.035,.16,.025]}/><Mat color="#a1aab3"/></mesh>
  </group>
  <group position={[-d*.62+off('handguard'),0,0]}>
   <mesh castShadow receiveShadow position={[-.92,.1,0]} scale={[.95,.27,.31]}><boxGeometry/><Mat color="#252d36" selected={sel('handguard')}/></mesh>
   {Array.from({length:13},(_,i)=><mesh key={i} position={[-1.36+i*.073,.1,.163]}><boxGeometry args={[.026,.22,.018]}/><Mat color="#48515b"/></mesh>)}
   {Array.from({length:8},(_,i)=><Screw key={i} position={[-1.28+i*.1,.1,.177]} selected={sel('handguard')}/>)}
   <mesh position={[-.92,.245,0]}><boxGeometry args={[.92,.035,.2]}/><Mat color="#11171d"/></mesh>
   <mesh castShadow position={[-1.83,.06,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.055,.055,.78,24]}/><Mat color="#171d23"/></mesh>
   <mesh position={[-2.24,.06,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.075,.075,.13,24]}/><Mat color="#11161c"/></mesh>
  </group>
  <group position={[d*.72+off('stock'),0,0]}>
   <mesh castShadow position={[1.16,.06,0]} scale={[.8,.24,.22]}><boxGeometry/><Mat color="#252c34" selected={sel('stock')} metalness={.35}/></mesh>
   <mesh position={[1.55,.06,0]} scale={[.12,.32,.25]}><boxGeometry/><Mat color="#11161b"/></mesh>
   <mesh position={[1.2,.06,.114]}><boxGeometry args={[.52,.035,.012]}/><Mat color="#0e1319"/></mesh>
   {[1.45,1.55].map(x=><Screw key={x} position={[x,.06,.13]} selected={sel('stock')}/>)}
  </group>
  <group position={[0,-d*.58+off('grip'),0]}>
   <mesh castShadow position={[.47,-.34,0]} rotation={[0,0,-.22]} scale={[.22,.62,.22]}><boxGeometry/><Mat color="#171d23" selected={sel('grip')} metalness={.2} roughness={.68}/></mesh>
   {Array.from({length:7},(_,i)=><mesh key={i} position={[.43+i*.012,-.18-i*.065,.115]}><boxGeometry args={[.15,.012,.009]}/><Mat color="#414a54"/></mesh>)}
  </group>
  <group position={[0,-d*.86+off('magazine'),0]}>
   <mesh castShadow position={[-.12,-.48,0]} rotation={[0,0,-.04]} scale={[.29,.76,.2]}><boxGeometry/><Mat color="#202830" selected={sel('magazine')} metalness={.3} roughness={.62}/></mesh>
   {Array.from({length:8},(_,i)=><mesh key={i} position={[-.12,-.22-i*.075,.103]}><boxGeometry args={[.23,.012,.008]}/><Mat color="#46515c"/></mesh>)}
   <mesh position={[-.12,-.88,0]}><boxGeometry args={[.31,.035,.22]}/><Mat color="#10161c"/></mesh>
  </group>
  <group position={[0,d*.75+off('optic'),0]}>
   <mesh position={[-.83,.34,0]} scale={[.12,.2,.13]}><boxGeometry/><Mat color="#11171d" selected={sel('optic')}/></mesh>
   <mesh castShadow position={[.5,.39,0]} scale={[.34,.22,.22]}><boxGeometry/><Mat color="#141a20" selected={sel('optic')}/></mesh>
   {[.115,-.115].map(z=><mesh key={z} position={[.5,.39,z]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.075,.075,.018,24]}/><meshStandardMaterial color="#536b72" metalness={.4} roughness={.18}/></mesh>)}
   <mesh position={[.5,.25,0]}><boxGeometry args={[.23,.04,.13]}/><Mat color="#242c35"/></mesh>
  </group>
  {/* Sealed, abstract display insert; not a functional bolt mechanism. */}
  <group position={[.03+off('bolt'),.42+d*.92,.02]}>
   <mesh castShadow><boxGeometry args={[.42,.13,.16]}/><Mat color="#59636e" selected={sel('bolt')}/></mesh>
   <mesh position={[0,.075,0]}><boxGeometry args={[.32,.025,.12]}/><Mat color="#202832"/></mesh>
   <mesh position={[.12,0,.086]}><boxGeometry args={[.08,.07,.012]}/><Mat color="#89939c"/></mesh>
   <Screw position={[-.13,.075,.07]} selected={sel('bolt')}/><Screw position={[.13,.075,.07]} selected={sel('bolt')}/>
  </group>
 </group>
}
function Pedestal(){return <group rotation={[.12,-.38,0]}><mesh position={[0,.12,0]}><torusGeometry args={[1.02,.018,12,100]}/><Mat color="#66717e"/></mesh><mesh position={[0,.12,0]}><cylinderGeometry args={[.66,.66,.035,96]}/><Mat color="#252c35"/></mesh><mesh position={[0,-.35,0]}><cylinderGeometry args={[.48,.58,.65,64]}/><Mat color="#343d48"/></mesh><mesh position={[0,-.72,0]}><cylinderGeometry args={[.72,.72,.07,64]}/><Mat color="#171c23"/></mesh></group>}
export default function Scene({mode,resetSignal,model,yaw,pitch,zoom,selectedPart,explode,partOffset}:Props){
 const controls=useRef<OrbitControlsImpl>(null),lastReset=useRef(resetSignal)
 if(lastReset.current!==resetSignal&&controls.current){controls.current.reset();lastReset.current=resetSignal}
 return <Canvas camera={{position:[4.1,2.35,4.9],fov:38}} dpr={[1,1.7]} shadows gl={{antialias:true,alpha:true}}><color attach="background" args={['#0b0e13']}/><ambientLight intensity={.72}/><directionalLight position={[4,6,5]} intensity={2.2} castShadow/><Stage environment="city" intensity={.55} adjustCamera={false}>{model==='hk416'?<HK yaw={yaw} pitch={pitch} zoom={zoom} selectedPart={selectedPart} explode={explode} partOffset={partOffset}/>:<Pedestal/>}</Stage><ContactShadows position={[0,-1.12,0]} opacity={.38} scale={6} blur={2.5} far={2}/><Environment preset="city"/><OrbitControls ref={controls} makeDefault enableDamping dampingFactor={.08} enableRotate={mode==='orbit'} enableZoom={mode==='zoom'} enablePan={mode==='pan'} minDistance={2.2} maxDistance={8}/></Canvas>
}