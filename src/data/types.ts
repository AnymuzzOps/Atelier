export type Level = 1|2|3|4|5
export type FabricKind = 'Fibra natural'|'Fibra manufacturada'|'Tejido plano'|'Tejido de punto'|'No tejido'|'Acabado o estructura'|'Material especial'
export type Texture =
  'cotton'|'linen'|'silk'|'wool'|'coarse'|'smooth'|'satin'|'chiffon'|'organza'|'tulle'|'velvet'|'corduroy'|'knit'|'rib'|'fleece'|'denim'|'twill'|'canvas'|'lace'|'jacquard'|'felt'|'leather'|'coated'|'neoprene'|'crepe'|'terry'
export type Source = { label:string; url:string }
export interface Fabric {
  id:string; name:string; aliases:string[]; kind:FabricKind; category:string; texture:Texture; color:string;
  description:string; composition:string; origin:string; properties:{elasticity:Level; thickness:Level; breathability:Level; drape:Level; durability:Level; difficulty:Level};
  features:string[]; uses:string[]; garments:string[]; needles:string[]; threads:string[]; machines:string[]; stitches:string[];
  tips:string[]; mistakes:string[]; care:string[]; sources:Source[];
}
export interface Needle {
  id:string; name:string; aliases:string[]; point:string; description:string; features:string[]; gauges:string; system:string;
  recommended:string[]; avoid:string[]; machines:string[]; threads:string[]; uses:string[]; mistakes:string[]; installation:string[]; wear:string[]; replacement:string; difficulty:Level; sources:Source[];
}
export interface Machine {
  id:string; name:string; aliases:string[]; description:string; operation:string; parts:string[]; uses:string[]; stitches:string[]; fabrics:string[]; needles:string[]; advantages:string[]; limitations:string[]; difficulty:Level; examples:string[]; maintenance:string[]; differences:string; sources:Source[];
}
export interface Project {
  id:string; name:string; aliases:string[]; difficulty:Level; description:string; fabrics:string[]; needles:string[]; threads:string[]; machines:string[]; stitches:string[]; tips:string[]; sources:Source[];
}
export interface Lesson {
  id:string; title:string; level:'Principiante'|'Intermedio'|'Avanzado'; duration:number; summary:string;
  sections:{title:string; body:string}[]; practice:string; questions:{question:string; options:string[]; correct:number; explanation:string}[]; sources:Source[];
}
export interface Concept {
  id:string; name:string; aliases:string[]; description:string; detail:string; sources:Source[];
}
