import {useEffect,useRef,useState,useId,type ReactNode} from 'react'
import { Check, GitCompare, Maximize2, RotateCcw, Bookmark, X, Palette } from 'lucide-react'
import type {Fabric} from '../data/types'
import {validHex} from '../services'
import Texture from './Texture'
export function Modal({title,children,onClose}:{title:string;children:ReactNode;onClose:()=>void}){
 const ref=useRef<HTMLDialogElement>(null), headingId=useId();
 useEffect(()=>{const d=ref.current;if(d&&!d.open)d.showModal();return()=>{if(d?.open)d.close()}},[]);
 return <dialog ref={ref} className="dialog" aria-labelledby={headingId} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}}><div className="dialog-inner"><header className="dialog-head"><h2 id={headingId}>{title}</h2><button className="icon-button" onClick={onClose} aria-label="Cerrar"><X size={22}/></button></header>{children}</div></dialog>
}
const palettes={
 'Pastel':['#F3D4DA','#D9A7A7','#B7C7DA','#C7D1B9','#EEE2A9','#D4C4E7','#F0BEA0','#A8D9D1'],
 'Neutros':['#FAF7F2','#E6D8C7','#C9B49A','#A8B5A2','#8D8277','#B9B9BA','#515256','#343434'],
 'Intensos':['#C58B70','#A54344','#A25277','#BC8A29','#3E7771','#2373AA','#554C88','#1A3D35']
}
type PaletteName=keyof typeof palettes
export default function ColorLab({fabric,color,onColor,recent,onSavePair}:{fabric:Fabric;color:string;onColor:(hex:string)=>void;recent:string[];onSavePair:(first:string,second:string)=>void}){
 const [palette,setPalette]=useState<PaletteName>('Pastel')
 const [hex,setHex]=useState(color)
 const [compare,setCompare]=useState(false)
 const [second,setSecond]=useState('#A8B5A2')
 const [zoom,setZoom]=useState(false)
 const [error,setError]=useState('')
 useEffect(()=>{setHex(color);setError('')},[color])
 const change=(value:string)=>{if(validHex(value)){onColor(value.toUpperCase());setError('')}else setError('Escribe un código como #D9A7A7.')}
 return <section className="lab" aria-label="Laboratorio de colores">
   <div className="lab-surface">
     <div className="texture-hero" aria-label={'Muestra de '+fabric.name}>
       <Texture type={fabric.texture} color={color} label={fabric.name+' en '+color} className="texture-sample"/>
       <button className="texture-enlarge" onClick={()=>setZoom(true)} aria-label="Ampliar textura"><Maximize2 size={18}/> <span>Ampliar</span></button>
       <div className="swatch-label"><span className="swatch-tiny" style={{background:color}}/>{fabric.name} <span>{color}</span></div>
     </div>
     <div className="lab-controls">
       <div className="section-title"><span className="eyebrow"><Palette size={14}/> Laboratorio cromático</span><h2>Elige tu color</h2><p>La trama permanece, tú cambias el tono.</p></div>
       <div className="tab-row" role="group" aria-label="Gamas de colores">{(Object.keys(palettes) as PaletteName[]).map(p=><button key={p} className={p===palette?'active':''} aria-pressed={p===palette} onClick={()=>setPalette(p)}>{p}</button>)}</div>
       <div className="palette">{palettes[palette].map(c=><button className={'color-chip '+(c.toUpperCase()===color.toUpperCase()?'active':'')} key={c} style={{background:c}} aria-label={'Elegir '+c} aria-pressed={c.toUpperCase()===color.toUpperCase()} title={c} onClick={()=>change(c)}>{c.toUpperCase()===color.toUpperCase()&&<Check size={15}/>}</button>)}</div>
       <div className="hex-row"><label className="color-picker-label"><input aria-label="Color personalizado" type="color" value={color} onChange={e=>change(e.target.value)}/><span>Personalizado</span></label>
       <label className="hex-label">HEX<input className="input" aria-label="Código hexadecimal" maxLength={7} value={hex} onChange={e=>{setHex(e.target.value);if(validHex(e.target.value))change(e.target.value.toUpperCase())}} onBlur={()=>{if(!validHex(hex)){setHex(color);setError('El código anterior se restauró; usa #RRGGBB.')}}}/></label></div>
       {error&&<p className="form-error" role="alert">{error}</p>}
       {recent.length>0&&<div className="recent-colors"><span>Recientes</span><div className="palette recent">{recent.slice(0,8).map(c=><button title={c} aria-label={'Usar color reciente '+c} key={c} className="color-chip" style={{background:c}} onClick={()=>change(c)}/>)}</div></div>}
       <div className="lab-actions"><button className="secondary-button" onClick={()=>change(fabric.color)}><RotateCcw size={15}/> Restaurar</button><button className={'secondary-button '+(compare?'active':'')} aria-pressed={compare} onClick={()=>setCompare(v=>!v)}><GitCompare size={15}/> Comparar tonos</button></div>
     </div>
   </div>
   {compare&&<div className="comparison-preview"><div className="comparison-color"><Texture type={fabric.texture} color={color} label="Primer tono"/><span>Primer tono · {color}</span></div><div className="comparison-color"><Texture type={fabric.texture} color={second} label="Segundo tono"/><label>Segundo tono <input aria-label="Segundo color" type="color" value={second} onChange={e=>setSecond(e.target.value.toUpperCase())}/> {second}</label></div><button className="action-button" onClick={()=>onSavePair(color,second)}><Bookmark size={16}/> Guardar combinación</button></div>}
   <p className="footer-note">Texturas y colores simulados con fines educativos. El resultado real depende de la fibra, el acabado, la iluminación y la pantalla.</p>
   {zoom&&<Modal title={fabric.name+' · '+color} onClose={()=>setZoom(false)}><div className="zoom-texture"><Texture type={fabric.texture} color={color} label={'Textura ampliada de '+fabric.name} zoom/></div><p className="footer-note">Detalle ilustrativo de la trama, no una fotografía microscópica.</p></Modal>}
 </section>
}
