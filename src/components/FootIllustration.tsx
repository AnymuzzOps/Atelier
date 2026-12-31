import {useId,useRef,useState,type PointerEvent} from 'react'
import type {PresserFoot} from '../data/nagoya'

/** Original illustrations of foot geometry: educational, not exact replicas or a fit guarantee. */
export default function FootIllustration({foot,preview=false}:{foot:PresserFoot;preview?:boolean}){
 const uid=useId().replace(/:/g,'')
 const steel='steel'+uid,dark='dark'+uid,plastic='plastic'+uid,edge='edge'+uid
 const [angle,setAngle]=useState({x:0,y:0}),drag=useRef<{x:number;y:number;a:number;b:number}|null>(null)
 const move=(e:PointerEvent<HTMLDivElement>)=>{const d=drag.current;if(d)setAngle({x:Math.max(-32,Math.min(32,d.a+(e.clientY-d.y)*.32)),y:Math.max(-55,Math.min(55,d.b+(e.clientX-d.x)*.45))})}
 const id=foot.id,button=id==='boton',zip=id==='cierre',invisible=id==='cierre-invisible',straight=id==='recta',over=id==='sobrehilado',blind=id==='basta-invisible',hem=id==='dobladillo-enrollado',nonstick=id==='antiadherente',walking=id==='doble-arrastre',buttonhole=id==='ojal'
 const base=nonstick||buttonhole||invisible?`url(#${plastic})`:`url(#${steel})`
 return <div className={'floating-model foot-model '+(preview?'model-preview':'model-active')} role={preview?undefined:'img'} aria-label={preview?undefined:'Ilustración de '+foot.name} data-model-kind="foot" tabIndex={preview?undefined:0} onPointerDown={e=>{if(preview)return;e.stopPropagation();e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:e.clientX,y:e.clientY,a:angle.x,b:angle.y}}} onPointerMove={e=>{if(!preview){e.stopPropagation();move(e)}}} onPointerUp={e=>{if(!preview){e.stopPropagation();drag.current=null}}} onPointerCancel={()=>drag.current=null} onDoubleClick={e=>{e.preventDefault();setAngle({x:0,y:0})}} onKeyDown={e=>{if(preview)return;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','0'].includes(e.key)){e.preventDefault();e.stopPropagation();setAngle(a=>e.key==='0'?{x:0,y:0}:{x:Math.max(-32,Math.min(32,a.x+(e.key==='ArrowDown'?5:e.key==='ArrowUp'?-5:0))),y:Math.max(-55,Math.min(55,a.y+(e.key==='ArrowRight'?7:e.key==='ArrowLeft'?-7:0)))})}}}>
 <svg viewBox="0 0 260 210" aria-hidden="true" className="foot-art" style={{transform:`perspective(650px) rotateX(${angle.x}deg) rotateY(${angle.y}deg)`}}>
  <defs><linearGradient id={steel} x1="0" x2="1" y1="0" y2="1"><stop stopColor="#5f666a"/><stop offset=".24" stopColor="#eaedef"/><stop offset=".43" stopColor="#9ca5a9"/><stop offset=".64" stopColor="#e5e6e1"/><stop offset="1" stopColor="#535b60"/></linearGradient><linearGradient id={dark} x2="0" y2="1"><stop stopColor="#68767b"/><stop offset="1" stopColor="#232a2e"/></linearGradient><linearGradient id={plastic} x2="1" y2="1"><stop stopColor="#f1f1e7"/><stop offset=".45" stopColor="#ced3d4"/><stop offset="1" stopColor="#838e93"/></linearGradient><linearGradient id={edge} x2="0" y2="1"><stop stopColor="#c0c7c8"/><stop offset="1" stopColor="#3d494e"/></linearGradient></defs>
  {/* Mount and horizontal snap-on pin, distinct from the sole. */}
  <path d="M108 79 L104 40 Q104 31 113 30 L145 30 Q153 31 153 41 L149 79 L139 94 L117 92Z" fill={`url(#${dark})`} stroke="#879399" strokeWidth="1.4"/>
  <path d="M113 35L144 35L140 68L117 68Z" fill={`url(#${steel})`} stroke="#b8c2c5" strokeWidth=".7"/>
  <rect x="94" y="67" width="67" height="12" rx="6" fill={`url(#${steel})`} stroke="#ced7d7" strokeWidth="1.5"/>
  <ellipse cx="98" cy="73" rx="5" ry="5" fill="#a2a9ab"/><ellipse cx="157" cy="73" rx="4.8" ry="5" fill="#777c81"/>
  {walking&&<><path d="M91 29 L163 28 L181 96 L174 128 L85 127 L78 81 Z" fill={`url(#${plastic})`} stroke="#b7bdbe" strokeWidth="1.3"/><path d="M161 48 L211 21 L222 26 L178 72 L165 73Z" fill={`url(#${steel})`} stroke="#e5e4d9" strokeWidth="1.5"/><circle cx="163" cy="65" r="8" fill="#828b8b"/></>}
  {buttonhole?<><path d="M58 82 H202 L224 166 Q224 180 210 182 H50 Q36 179 38 165Z" fill={`url(#${edge})`} stroke="#9fa7a9"/><path d="M57 77 H198 L220 161 H42Z" fill={base} stroke="#d8ddda" strokeWidth="2"/><path d="M75 91H181L192 149H66Z" fill="#484e50" stroke="#8b9697"/><path d="M90 98H164L175 144H79Z" fill="#050505" stroke="#ced2c7" strokeWidth="2"/><path d="M70 86H184M66 155H202" stroke="#786d4d" strokeWidth="1.5"/>{[0,1,2,3,4].map(i=><path key={i} d={`M${61+i*8} 85v5`} stroke="#a65c51" strokeWidth="2"/>)}</>:
  <>
   <path d={zip?'M95 77L161 77L175 156Q171 169 155 169L100 166Q88 163 89 152Z':straight?'M83 76H171L184 156Q184 172 168 173H80Q70 171 71 157Z':'M63 78L192 78L220 159Q220 174 205 177H51Q36 172 40 157Z'} fill={`url(#${edge})`} stroke="#6c777a" strokeWidth="1.5"/>
   <path d={zip?'M94 72L157 72L172 151Q170 162 158 162L99 160Q88 156 90 146Z':straight?'M82 71H170L181 151Q181 164 166 166H79Q68 163 71 151Z':'M63 73L191 73L216 153Q216 167 202 169H53Q38 165 41 151Z'} fill={base} stroke="#aebdbf" strokeWidth="1.5"/>
   {straight?<ellipse cx="129" cy="119" rx="8" ry="12" fill="#111619" stroke="#596568" strokeWidth="3"/>:zip?<><path d="M90 112H118V162H90Z" fill="#050505"/><path d="M145 108H172" stroke="#41494d" strokeWidth="4"/></>:button?<><path d="M58 139H116V169H53Z M143 139H201L207 169H143Z" fill="#617b72" stroke="#c5d5cc"/><path d="M111 119H148V174H111Z" fill="#050505"/></>:invisible?<><path d="M91 98L79 162M163 98L176 162" stroke="#646d70" strokeWidth="11" strokeLinecap="round"/><ellipse cx="129" cy="119" rx="8" ry="11" fill="#12191c"/></>:<><path d="M104 103H154L159 125H145L151 169H107L113 125H100Z" fill="#050505" stroke="#667378" strokeWidth="1.4"/><path d="M63 151L105 151M152 151L200 151" stroke="#e2ebed" strokeWidth="1.3"/></>}
   {over&&<path d="M118 109H163L168 154" stroke="#e6e8dc" strokeWidth="3" fill="none"/>}
   {blind&&<><path d="M150 92L185 105L192 158" stroke="#555d60" strokeWidth="8" fill="none"/><circle cx="177" cy="101" r="10" fill="#6b7577" stroke="#e6e9df" strokeWidth="1.3"/></>}
   {hem&&<path d="M146 127 C171 124 167 104 149 107 C135 110 137 121 151 119 C162 116 153 93 135 91 L109 104" stroke="#cbd1cd" strokeWidth="8" fill="none" strokeLinecap="round"/>}
   {walking&&<><path d="M64 144H108M151 144H198" stroke="#151819" strokeWidth="5"/>{[0,1,2,3].map(i=><path key={i} d={`M${67+i*8} 145v14M${158+i*8} 145v14`} stroke="#484f4e" strokeWidth="2"/>)}</>}
  </>}
 <path d="M60 175L201 175" stroke="#aeb9bc" strokeWidth=".9" opacity=".7"/>
 </svg></div>
}
