import {useState} from 'react'
import type {PresserFoot} from '../data/nagoya'
import {footPhotos,manufacturerFootPhoto,photoSource} from '../data/footPhotos'
import FootIllustration from './FootIllustration'

export default function FootPhoto({foot,preview=false}:{foot:PresserFoot;preview?:boolean}){
 const [failed,setFailed]=useState(false),p=footPhotos[foot.id]
 if(!p||failed)return <div className="foot-photo-fallback"><FootIllustration foot={foot} preview={preview}/>{!preview&&<small>Esquema ilustrativo</small>}</div>
 return <div className={'floating-model foot-photo '+(preview?'model-preview':'model-active')} data-model-kind="foot"><img src={import.meta.env.BASE_URL+'feet/'+foot.id+'.jpg'} alt={preview?'':'Fotografía de referencia: '+foot.name} draggable={false} loading={preview?'lazy':'eager'} onError={()=>setFailed(true)}/></div>
}
export function FootPhotoCredit({foot}:{foot:PresserFoot}){
 const p=footPhotos[foot.id],official=manufacturerFootPhoto[foot.id]
 return <div className="photo-credit">{p?<><a href={photoSource(p)} target="_blank" rel="noreferrer">Foto: {p.author}</a> · <a href={p.licenseUrl} target="_blank" rel="noreferrer">{p.license}</a> · recortada. {p.note||'Ejemplo de referencia, no necesariamente el original Nagoya.'}</>:<>Esquema de referencia; foto no disponible con licencia verificada.</>}{official&&<> <a href={official} target="_blank" rel="noreferrer">Foto del fabricante ↗</a></>}</div>
}
