export const hashEnv = process.env.NEXT_PUBLIC_ADMIN_EMAIL_HASHES || "";
export const emailEnv =
  process.env.NEXT_PUBLIC_ADMIN_EMAILS ||
  process.env.NEXT_PUBLIC_ADMIN_EMAIL ||
  process.env.ADMIN_EMAILS ||
  process.env.ADMIN_EMAIL ||
  "";

export const allowedEmailHashes = new Set(
  hashEnv
    .split(/[,\s]+/)
    .map((v) => v.trim().toLowerCase())
    .filter(Boolean)
);

export const allowedEmails = new Set(
  emailEnv
    .split(/[,\s]+/)
    .map((v) => v.trim().toLowerCase())
    .filter(Boolean)
);

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function rightRotate(n: number, x: number) { return (x >>> n) | (x << (32 - n)); }

export function hashEmail(email: string) {
  const msg = normalizeEmail(email);
  const bytes: number[] = [];
  for (let i = 0; i < msg.length; i++) {
    const c = msg.charCodeAt(i);
    if (c < 0x80) bytes.push(c);
    else if (c < 0x800) { bytes.push(192 | (c >> 6), 128 | (c & 63)); }
    else { bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63)); }
  }
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i--) bytes.push((bitLen / Math.pow(2, i * 8)) & 0xff);
  let h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
  const k=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  for (let i=0;i<bytes.length;i+=64){
    const w=new Array(64).fill(0);
    for(let j=0;j<16;j++) w[j]=(bytes[i+j*4]<<24)|(bytes[i+j*4+1]<<16)|(bytes[i+j*4+2]<<8)|bytes[i+j*4+3];
    for(let j=16;j<64;j++){const s0=(rightRotate(7,w[j-15])^rightRotate(18,w[j-15])^(w[j-15]>>>3))>>>0; const s1=(rightRotate(17,w[j-2])^rightRotate(19,w[j-2])^(w[j-2]>>>10))>>>0; w[j]=(w[j-16]+s0+w[j-7]+s1)>>>0;}
    let a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
    for(let j=0;j<64;j++){const S1=(rightRotate(6,e)^rightRotate(11,e)^rightRotate(25,e))>>>0; const ch=((e&f)^(~e&g))>>>0; const t1=(h+S1+ch+k[j]+w[j])>>>0; const S0=(rightRotate(2,a)^rightRotate(13,a)^rightRotate(22,a))>>>0; const maj=((a&b)^(a&c)^(b&c))>>>0; const t2=(S0+maj)>>>0; h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;}
    h0=(h0+a)>>>0;h1=(h1+b)>>>0;h2=(h2+c)>>>0;h3=(h3+d)>>>0;h4=(h4+e)>>>0;h5=(h5+f)>>>0;h6=(h6+g)>>>0;h7=(h7+h)>>>0;
  }
  return [h0,h1,h2,h3,h4,h5,h6,h7].map(n=>n.toString(16).padStart(8,'0')).join('');
}

export function isAdminEmail(email?: string | null) {
  if (!email) return false;
  const normalized = normalizeEmail(email);
  if (allowedEmails.has(normalized)) return true;
  return allowedEmailHashes.has(hashEmail(normalized));
}
