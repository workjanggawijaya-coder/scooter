export const api='/api/profile'
const ig='https://www.instagram.com/scootercoffee_/'
export const initial={name:'scooter coffee',bio:'☕ Scooter coffee vibes\nOpen 08:00–23:45 | Jambi',logo:'/logo.png',bg:'/coffee.webp',follow:'Ikuti',url:ig,links:[
 {type:'Ikon',icon:'',label:'Instagram',href:ig},
 {type:'Tombol',icon:'📍',label:'Scooter Coffee, Jl. H. Hoesin Saad, Bungo Barat, Kec. Ps. Muara Bungo, Kabupaten Bungo, Jambi',href:'https://www.google.com/maps/search/?api=1&query=Scooter+Coffee+Jl.+H.+Hoesin+Saad+Bungo+Barat+Muara+Bungo+Jambi'},
 {type:'Kartu',icon:'',label:'Instagram',href:ig}]}
const str=(s,n)=>typeof s==='string'&&s.length<=n
function url(s){try{return str(s,2048)&&/^https:\/\//i.test(s)&&!!new URL(s).hostname}catch{return false}}
export function image(s){return ['/logo.png','/coffee.webp'].includes(s)||url(s)||(str(s,2600000)&&/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(s))}
export function valid(x){
 return x&&str(x.name,80)&&x.name.trim()&&str(x.bio,500)&&image(x.bg)&&image(x.logo)&&str(x.follow,20)&&(x.url===''||url(x.url))&&Array.isArray(x.links)&&x.links.length<=40&&x.links.every(l=>l&&['Ikon','Tombol','Kartu'].includes(l.type)&&str(l.label,200)&&l.label.trim()&&url(l.href)&&(image(l.icon)||str(l.icon,10)))
}
