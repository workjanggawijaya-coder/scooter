import {get,put} from '@vercel/blob'
import {createHash,timingSafeEqual} from 'node:crypto'
import {valid,initial} from '../public/model.js'
const hash=s=>createHash('sha256').update(s).digest()
const file='scooter/profile.json'
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 const reply=(value,status=200)=>res.status(status).json(value)
 try{
 if(!process.env.BLOB_READ_WRITE_TOKEN)return reply('Hubungkan Vercel Blob Private dan deploy ulang.',503)
 if(req.method==='GET'){
 const blob=await get(file,{access:'private',useCache:false}).catch(err=>{if(err.name==='BlobNotFoundError'||err.constructor?.name==='BlobNotFoundError')return null;throw err})
 if(!blob||blob.statusCode===404)return reply(initial)
 if(blob.statusCode!==200)throw Error()
 return reply(await new Response(blob.stream).json())
 }
 if(req.method!=='POST')return reply('Metode tidak tersedia',405)
 const key=process.env.ADMIN_PASSWORD
 if(!key||key.length<16)return reply('Atur ADMIN_PASSWORD minimal 16 karakter di Vercel lalu deploy ulang.',503)
 if(!timingSafeEqual(hash(req.headers.authorization||''),hash('Bearer '+key)))return reply('Kata sandi salah.',401)
 const data=req.body
 if(!valid(data))return reply('Periksa data profil.',400)
 const body=JSON.stringify(data)
 if(Buffer.byteLength(body)>3000000)return reply('Ukuran melebihi 3 MB.',413)
 await put(file,body,{access:'private',allowOverwrite:true,addRandomSuffix:false,contentType:'application/json'})
 return reply('Perubahan sudah terbit.')
 }catch(err){console.error('Profile storage',err.constructor?.name);return reply('Gagal mengakses Blob Private. Periksa log fungsi api/profile di Vercel.',503)}
}
