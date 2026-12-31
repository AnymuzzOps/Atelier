// Photographs reproduced under the licenses on their Wikimedia Commons pages.
// Cropped/resized to make the parts visible; no implication of Nagoya compatibility.
type Photo={file:string;author:string;license:string;licenseUrl:string;note?:string}
const cc0='https://creativecommons.org/publicdomain/zero/1.0/'
const cc4='https://creativecommons.org/licenses/by-sa/4.0/'
const nab=(file:string):Photo=>({file,author:'Naberacka',license:'CC0 1.0',licenseUrl:cc0})
export const footPhotos:Record<string,Photo>={
 universal:nab('Zigzag foot.jpg'),
 recta:{file:'Naaimachinevoetje-02.jpg',author:'Algont',license:'CC BY-SA 4.0',licenseUrl:cc4,note:'Pie de recta de una máquina Brother antigua.'},
 cierre:nab('Zipper foot.jpg'),
 sobrehilado:{file:'Overcast foot.jpg',author:'Lyndadelz',license:'CC BY-SA 4.0',licenseUrl:cc4},
 'basta-invisible':{file:'Naaimachinevoetje-07A.jpg',author:'Algont',license:'CC BY-SA 4.0',licenseUrl:cc4,note:'Guía antigua de basta invisible Singer; se usa junto al pie normal.'},
 ojal:nab('Buttonhole foot.jpg'),
 boton:nab('Button foot.jpg'),
 'dobladillo-enrollado':nab('Hemmer foot.jpg'),
 'doble-arrastre':{file:'Sewing machine foot seam measurements.jpg',author:'epicxero',license:'CC BY-SA 2.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/2.0/',note:'Ejemplo montado; no corresponde al accesorio original de la SM698.'},
}
export const manufacturerFootPhoto:Record<string,string>={
 'antiadherente':'https://www.janome.com/product/ultra-glide-foot/',
 'cierre-invisible':'https://www.janome.com/product/concealed-zipper-foot/',
 'basta-invisible':'https://www.janome.com/product/blind-hem-foot/',
 'doble-arrastre':'https://www.janome.com/product/even-feed-foot/',
}
export const photoSource=(p:Photo)=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(p.file.replaceAll(' ','_'))
