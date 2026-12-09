const DEFAULT_REMOTE_IMAGES_BASE_URL = 'https://www.alamkin.com.sa/project-images'
const isLocalDev = typeof window !== 'undefined' && ['localhost','127.0.0.1'].includes(window.location.hostname)
const EXTERNAL_IMAGES_BASE_URL = (import.meta.env.VITE_PROJECTS_IMAGES_BASE_URL || (isLocalDev ? DEFAULT_REMOTE_IMAGES_BASE_URL : '/project-images')).replace(/\/+$/,'')
const folderCache = new Map()

const EMBEDDED_INDEXES = {
  emaar: ["emaar (1).jpg","emaar (1).png","emaar (10).png","emaar (2).png","emaar (3).png","emaar (4).png","emaar (5).png","emaar (6).png","emaar (7).png","emaar (8).png","emaar (9).png"],
  masn3: ["masn3 (1).jpg","masn3 (10).jpg","masn3 (11).jpg","masn3 (12).jpg","masn3 (13).jpg","masn3 (14).jpg","masn3 (15).jpg","masn3 (16).jpg","masn3 (17).jpg","masn3 (18).jpg","masn3 (19).jpg","masn3 (2).jpg","masn3 (20).jpg","masn3 (21).jpg","masn3 (22).jpg","masn3 (23).jpg","masn3 (24).jpg","masn3 (25).jpg","masn3 (26).jpg","masn3 (27).jpg","masn3 (28).jpg","masn3 (29).jpg","masn3 (3).jpg","masn3 (30).jpg","masn3 (31).jpg","masn3 (32).jpg","masn3 (33).jpg","masn3 (34).jpg","masn3 (35).jpg","masn3 (36).jpg","masn3 (37).jpg","masn3 (38).jpg","masn3 (39).jpg","masn3 (4).jpg","masn3 (40).jpg","masn3 (41).jpg","masn3 (42).jpg","masn3 (43).jpg","masn3 (5).jpg","masn3 (6).jpg","masn3 (7).jpg","masn3 (8).jpg","masn3 (9).jpg"],
  rabegh: ["rabegh  (1).jpg","rabegh  (10).jpg","rabegh  (11).jpg","rabegh  (12).jpg","rabegh  (13).jpg","rabegh  (14).jpg","rabegh  (15).jpg","rabegh  (16).jpg","rabegh  (17).jpg","rabegh  (18).jpg","rabegh  (19).jpg","rabegh  (2).jpg","rabegh  (2).png","rabegh  (20).jpg","rabegh  (21).jpg","rabegh  (22).jpg","rabegh  (23).jpg","rabegh  (24).jpg","rabegh  (25).jpg","rabegh  (26).jpg","rabegh  (27).jpg","rabegh  (28).jpg","rabegh  (29).jpg","rabegh  (3).jpg","rabegh  (3).png","rabegh  (30).jpg","rabegh  (4).jpg","rabegh  (4).png","rabegh  (5).jpg","rabegh  (6).jpg","rabegh  (7).jpg","rabegh  (8).jpg","rabegh  (9).jpg",...Array.from({length:16},(_,i)=>`rabegh  (${i+31}).jpeg`)],
  salihia: ["salihaia (1).jpg",...Array.from({length:32},(_,i)=>`salihaia (${i+2}).png`)],
  'el na3em': ["el na3em (1).jpg",...Array.from({length:27},(_,i)=>`el na3em (${i+2}).png`)],
  // GMOM: exact filenames from W:\\project-images\\gmom\\index.json.
  gmom: ["al gomoum 1.webp","al jamoum (1).jpeg","al jamoum (2).jpeg","al jamoum (3).jpeg","al jamoum (4).jpeg","al jamoum (5).jpeg","al jamoum (6).jpeg","al jamoum (7).jpeg","al jamoum (8).jpeg","al jamoum (9).jpeg","al jamoum (10).jpeg","al jamoum (11).jpeg","al jamoum (12).jpeg","al jamoum (13).jpeg","al jamoum (14).jpeg","al jamoum (15).jpeg","al jamoum (16).jpeg","al jamoum (17).jpeg","al jamoum (18).jpeg","al jamoum (19).jpeg","al jamoum (20).jpeg","gmom (1).jpg","gmom (10).jpg","gmom (11).jpg","gmom (12).jpg","gmom (13).jpg","gmom (14).jpg","gmom (15).jpg","gmom (16).jpg","gmom (17).jpg","gmom (18).jpg","gmom (19).jpg","gmom (2).jpg","gmom (20).jpg","gmom (21).jpg","gmom (22).jpg","gmom (23).jpg","gmom (24).jpg","gmom (25).jpg","gmom (3).jpg","gmom (4).jpg","gmom (5).jpg","gmom (6).jpg","gmom (7).jpg","gmom (8).jpg","gmom (9).jpg"],
  // Riyadh: retained exact JPG-only production fallback; HEIC files are intentionally excluded.
  riyadh: ["Riyadh - (1).jpg","Riyadh - (2).jpg","Riyadh - (3).jpg","Riyadh - (4).jpg","Riyadh - (5).jpg","Riyadh - (6).jpg","Riyadh - (7).jpg","Riyadh - (8).jpg","Riyadh - (9).jpg","Riyadh - (10).jpg","Riyadh - (11).jpg","Riyadh (1).jpg"]
}


// Any real project images already kept under src/assets/projects are picked up automatically.
// This does NOT move or duplicate the VM gallery; it is only a local/build fallback.
const LOCAL_PROJECT_ASSETS = import.meta.glob('../assets/projects/**/*.{png,jpg,jpeg,webp,avif}', { eager:true, import:'default' })

const norm = v => String(v||'').trim().toLowerCase().replace(/\\/g,'/').replace(/\s+/g,' ')
const slug = v => norm(v).replace(/[^a-z0-9\u0600-\u06ff]+/g,'')

function localImagesForFolder(folderName){
  const target=slug(folderName)
  return Object.entries(LOCAL_PROJECT_ASSETS)
    .filter(([path])=>{
      const p=norm(path)
      const parts=p.split('/')
      const file=parts.pop()||''
      const parent=parts.pop()||''
      if(parent==='covers') return false
      return slug(parent)===target || slug(p).includes(`/projects/${target}/`)
    })
    .map(([,url])=>url)
}

function normalizeImageEntry(entry){if(typeof entry==='string')return entry.trim();if(entry&&typeof entry==='object')return String(entry.fileName||entry.file||entry.url||entry.name||'').trim();return ''}
function encodePathPreservingSlashes(path){return String(path).split('/').filter(Boolean).map(encodeURIComponent).join('/')}
function joinImageUrl(baseUrl,folderName,imagePath){if(!imagePath)return'';if(/^https?:\/\//i.test(imagePath))return imagePath;return `${baseUrl}/${encodeURIComponent(folderName)}/${encodePathPreservingSlashes(String(imagePath).replace(/^\/+/,''))}`}
function parseJsonLoose(text){const raw=String(text||'').replace(/^\uFEFF/,'').trim();if(!raw)return[];try{return JSON.parse(raw)}catch{return JSON.parse(raw.replace(/,\s*([}\]])/g,'$1'))}}
function naturalSortFiles(files){return [...files].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true,sensitivity:'base'}))}

async function loadFromIndex(baseUrl,folderName){
  for(const indexName of ['index.json','Index.json']){
    try{
      const response=await fetch(`${baseUrl}/${encodeURIComponent(folderName)}/${indexName}?v=${Date.now()}`,{cache:'no-store',headers:{Accept:'application/json,text/plain,*/*'}})
      if(!response.ok)continue
      const payload=parseJsonLoose(await response.text())
      const raw=Array.isArray(payload)?payload:(payload?.files||payload?.images||payload?.items||[])
      if(!Array.isArray(raw))continue
      const files=naturalSortFiles([...new Set(raw.map(normalizeImageEntry).filter(Boolean).filter(x=>!(/\.heic$/i.test(x))))])
      if(files.length)return files.map(file=>joinImageUrl(baseUrl,folderName,file))
    }catch{}
  }
  return []
}

export async function loadImagesFromFolder(folderName,options={}){
  if(!folderName)return[]
  const normalized=norm(folderName)
  if(!options.forceRefresh&&folderCache.has(normalized))return folderCache.get(normalized)

  const local=localImagesForFolder(normalized)
  const bases=[EXTERNAL_IMAGES_BASE_URL]
  if(isLocalDev) bases.push('/project-images',DEFAULT_REMOTE_IMAGES_BASE_URL)
  else bases.push(DEFAULT_REMOTE_IMAGES_BASE_URL)

  let remote=[]
  const uniqueBases=[...new Set(bases.map(x=>x.replace(/\/+$/,'')))]

  // For the projects whose exact indexes are bundled below, never fetch index.json in the
  // browser. This avoids localhost CORS/404 noise while the actual image files still come
  // from the VM/public /project-images path.
  if(EMBEDDED_INDEXES[normalized]){
    const base=isLocalDev ? DEFAULT_REMOTE_IMAGES_BASE_URL : '/project-images'
    remote=naturalSortFiles(EMBEDDED_INDEXES[normalized]).map(file=>joinImageUrl(base,normalized,file))
  } else if(!isLocalDev){
    // On the deployed site use same-origin index.json only.
    remote=await loadFromIndex('/project-images',normalized)
  }
  const images=[...new Set([...local,...remote])]
  folderCache.set(normalized,images)
  return images
}
export function clearImagesFolderCache(folderName){if(!folderName){folderCache.clear();return}folderCache.delete(norm(folderName))}
export { EXTERNAL_IMAGES_BASE_URL }
