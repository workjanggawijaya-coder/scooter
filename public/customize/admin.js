import {api,valid,initial,image} from '/model.js'
const $=s=>document.querySelector(s),form=$('form'),frame=$('iframe'),out=$('output')
let data,busy=0
function make(p,t,text=''){const e=document.createElement(t);e.textContent=text;p.append(e);return e}
function action(p,text,f){const b=make(p,'button',text);b.type='button';b.onclick=f;return b}
function preview(){
 if(!data)return
 const x=structuredClone(data)
 if(!image(x.bg))x.bg=initial.bg
 if(!image(x.logo))x.logo=initial.logo
 for(const l of x.links)if(!image(l.icon)&&l.icon.length>10)l.icon=''
 try{frame.contentWindow.renderPreview?.(x)}catch{out.textContent="Pratinjau belum tersedia."}
 $('#size').textContent='Ukuran konten '+(new Blob([JSON.stringify(data)]).size/1e6).toFixed(2)+' dari 3 MB'
 $('#add').disabled=data.links.length>=40
}
frame.onload=preview
function field(p,obj,k,title,max,kind='text'){
 const label=make(p,'label',title)
 const e=make(label,kind==='bio'?'textarea':kind==='select'?'select':'input')
 if(kind==='select')for(const v of ['Ikon','Tombol','Kartu'])make(e,'option',v)
 else if(kind==='bio')e.rows=3
 else e.type=kind
 if(max)e.maxLength=max
 e.value=obj[k]
 e.required=['name','href','label'].includes(k)
 e.oninput=()=>{obj[k]=e.value;out.textContent='';preview()}
 return e
}
function media(p,obj,k,title){
 const e=field(p,obj,k,title,2048)
 function display(){if(obj[k].startsWith('data:')){e.value='';e.placeholder='Gambar terunggah. Ketik untuk mengganti.'}}
 display()
 const f=make(p,'input');f.type='file';f.accept='image/png,image/jpeg,image/webp';f.setAttribute('aria-label','Unggah '+title)
 f.onchange=async()=>{
 const file=f.files[0];if(!file)return
 busy++;e.disabled=true
 try{
 if(file.size>15000000||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error()
 const img=await createImageBitmap(file)
 const c=document.createElement('canvas'),scale=Math.min(1,(k==='bg'?1920:720)/Math.max(img.width,img.height))
 c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale))
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close()
 obj[k]=c.toDataURL('image/webp',.82);display();preview();out.textContent=''
 }catch{alert('Pilih gambar PNG, JPG atau WebP hingga 15 MB.')}
 finally{busy--;e.disabled=false;f.value=''}
 }
 action(p,k==='icon'?'Kosongkan ikon':'Pulihkan gambar awal',()=>{obj[k]=initial[k]||'';e.value=obj[k];e.placeholder='';preview()})
}
function links(){
 const list=$('#links');list.replaceChildren()
 const a=data.links
 a.forEach((l,i)=>{
 const p=make(list,'section'),r=make(p,'div');r.className='row';make(r,'strong','Tautan '+(i+1))
 for(const d of [-1,1])action(r,d<0?'↑ Naik':'↓ Turun',()=>{a.splice(i,1);a.splice(i+d,0,l);links()}).disabled=!a[i+d]
 action(r,'Hapus',()=>{if(confirm('Hapus tautan ini dari draf?')){a.splice(i,1);links()}})
 field(p,l,'type','Tampilan',0,'select')
 field(p,l,'label','Nama atau teks',200)
 field(p,l,'href','Tujuan (https://...)',2048,'url')
 media(p,l,'icon','Ikon atau gambar (emoji, URL HTTPS, atau unggah)')
 make(p,'small','Jika kosong, ikon memakai simbol Instagram dan kartu memakai logo profil.')
 })
 preview()
}
$('#add').onclick=()=>{data.links.push({type:'Tombol',label:'',href:'',icon:'🔗'});links();$('#links section:last-child input').focus()}
form.onsubmit=async e=>{
 e.preventDefault()
 if(!ready)return
 if(busy||!valid(data)){out.textContent='Tunggu unggahan selesai. Periksa nama, URL HTTPS dan ikon (maksimal 10 karakter atau gambar).';return}
 const body=JSON.stringify(data)
 if(new Blob([body]).size>3000000){out.textContent='Konten melebihi 3 MB. Gunakan gambar lebih kecil atau URL HTTPS.';return}
 const pass=$('#pass');$('.primary').disabled=true;out.textContent='Menerbitkan…'
 try{
 const res=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+pass.value},body})
 out.textContent=await res.json()
 if(res.ok)pass.value=''
 }catch{out.textContent='Status belum diketahui. Periksa situs dan koneksi.'}
 finally{$('.primary').disabled=false}
}
let ready=false
async function readProfile(){
 const res=await fetch(api,{cache:'no-store',signal:AbortSignal.timeout(12000)})
 const x=await res.json().catch(()=>null)
 if(!res.ok||!valid(x))throw Error('API '+res.status+' · '+(typeof x==='string'?x:res.status===404?'Pastikan api/profile.js berada di root proyek.':'Periksa respons /api/profile dan log fungsi Vercel.'))
 return x
}
const notice=$('#notice')
try{data=await readProfile();ready=true}
catch(err){
 data=structuredClone(initial)
 notice.textContent=err.message+' Mode draf. Profil bawaan ditampilkan. Publikasi dikunci sampai profil berhasil dibaca. '
 action(notice,'Coba lagi',async()=>{
 try{
 const live=await readProfile()
 if(JSON.stringify(live)!==JSON.stringify(initial)){
 if(confirm('Ada profil di server. Buang draf lokal dan muat profil tersebut?'))location.reload()
 return
 }
 ready=true;$('.primary').disabled=false;notice.textContent='Tersambung. Draf dapat diterbitkan.'
 }catch(e){alert(e.message)}
 })
}
$('.primary').disabled=!ready
const p=$('#profile')
field(p,data,'name','Nama',80);field(p,data,'bio','Bio dan jam buka',500,'bio')
media(p,data,'bg','Foto latar');media(p,data,'logo','Logo')
field(p,data,'follow','Teks tombol atas',20)
field(p,data,'url','Tujuan tombol atas (kosongkan untuk menyembunyikan)',2048,'url')
form.hidden=false;out.textContent='';links()
