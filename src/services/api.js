const API=(import.meta.env.VITE_API_URL||'http://localhost:5000').replace(/\/$/,'');
export async function api(path,options={}){const token=localStorage.getItem('sahil_admin_token');const res=await fetch(`${API}${path}`,{...options,headers:{...(options.body?{'Content-Type':'application/json'}:{}),...(token?{Authorization:`Bearer ${token}`} :{}),...(options.headers||{})}});const data=await res.json().catch(()=>({message:'Unexpected server response'}));if(!res.ok)throw new Error(data.message||`Request failed (${res.status})`);return data;}
export {API};
