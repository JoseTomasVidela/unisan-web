export function cleanRut(value:string){
  return value.toUpperCase().replace(/[^0-9K]/g,"");
}

export function formatRut(value:string){
  const clean=cleanRut(value);
  if(clean.length<2)return clean;
  const body=clean.slice(0,-1);
  const verifier=clean.slice(-1);
  return `${body.replace(/\B(?=(\d{3})+(?!\d))/g,".")}-${verifier}`;
}

export function isValidRut(value:string){
  const clean=cleanRut(value);
  if(clean.length<2)return false;
  const body=clean.slice(0,-1);
  const verifier=clean.slice(-1);
  if(!/^\d+$/.test(body)||!/^[0-9K]$/.test(verifier))return false;
  let sum=0;
  let multiplier=2;
  for(let index=body.length-1;index>=0;index--){
    sum+=Number(body[index])*multiplier;
    multiplier=multiplier===7?2:multiplier+1;
  }
  const result=11-(sum%11);
  const expected=result===11?"0":result===10?"K":String(result);
  return verifier===expected;
}
