export const LIMIT=1000000;
const cell=v=>v==null?'':String(v).trim();
const key=v=>cell(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
export function csv(text,sep){
  let rows=[],row=[],v='',state=0,line=1,start=1;
  const field=()=>{row.push(v);v='';state=0};
  const end=()=>{field();if(row.some(x=>x.trim()))rows.push({line:start,values:row});row=[]};
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(state===1){if(c==='"'){if(text[i+1]==='"'){v+='"';i++}else state=2}else{v+=c;if(c==='\n'||(c==='\r'&&text[i+1]!=='\n'))line++}continue;}
    if(c===sep){field();continue}
    if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;end();start=++line;continue}
    if(state===2)throw new Error('Caractere após aspas na linha '+line+'.');
    if(c==='"'){if(v!=='')throw new Error('Aspas fora de lugar na linha '+line+'.');state=1;}else v+=c;
  }
  if(state===1)throw new Error('Aspas não fechadas na linha '+start+'.');
  end();return rows;
}
function guess(s){let m={',':0,';':0,'\t':0},quoted=false;for(let i=0;i<s.length;i++){let c=s[i];if(c==='"'){if(quoted&&s[i+1]==='"')i++;else quoted=!quoted}else if(!quoted){if(c==='\n'||c==='\r'){if(i>0&&s.slice(0,i).trim())break;continue} if(c in m)m[c]++}}return Object.keys(m).sort((a,b)=>m[b]-m[a])[0]}
export function bridge(raw,kind='auto',delimiter='auto'){
  if(new TextEncoder().encode(raw).length>LIMIT)throw new Error('A demonstração aceita até 1 MB (1.000.000 bytes).');
  const s=raw.replace(/^\uFEFF/,''); if(!s.trim())throw new Error('Cole ou carregue um arquivo primeiro.');
  const json=kind==='json'||(kind==='auto'&&/^\s*[\[{]/.test(s));
  let source,rows,invalid=[];
  if(json){
    let data;try{data=JSON.parse(s)}catch{throw new Error('JSON inválido. Confira a sintaxe.')}
    if(!Array.isArray(data)||!data.length)throw new Error('Use uma lista não vazia de objetos JSON.');
    if(data.some(x=>x===null||typeof x!=='object'||Array.isArray(x)))throw new Error('Cada item do JSON precisa ser um objeto.');
    source=[...new Set(data.flatMap(Object.keys))];
    if(source.length>256 || data.length*source.length>500000)throw new Error('A tabela é grande demais para a demonstração. Reduza o número de colunas ou linhas.');
    rows=data.map((x,i)=>({line:i+1,values:source.map(k=>Object.hasOwn(x,k)?x[k]:null)}));
  } else {
    const parsed=csv(s,delimiter==='auto'?guess(s):delimiter);
    source=parsed.shift()?.values||[];rows=parsed;
  }
  const headings=source.map(key);
  if(!headings.length||headings.includes(''))throw new Error('Há coluna sem nome válido.');
  if(new Set(headings).size!==headings.length)throw new Error('Há nomes de coluna repetidos após a padronização. Renomeie as colunas de origem.');
  if(!rows.length)throw new Error('Não há linhas de dados depois do cabeçalho.');
  const seen=new Set(),valid=[];let duplicates=0,protectedCells=0;
  for(const r of rows){
    if(r.values.length!==headings.length){invalid.push({line:r.line,reason:'Quantidade de colunas diferente do cabeçalho'});continue}
    if(r.values.some(v=>v!=null&&typeof v==='object')){invalid.push({line:r.line,reason:'Objeto ou lista dentro de uma célula'});continue}
    const values=r.values.map(cell), k=JSON.stringify(values);
    if(seen.has(k)){duplicates++;continue}
    seen.add(k);valid.push(values);
  }
  const quote=v=>{if(/^([=+@]|-(?!\d+(?:[.,]\d+)?$))/.test(v)){protectedCells++;v="'"+v}return '"'+v.replace(/"/g,'""')+'"'};
  const outputCSV=[headings,...valid].map(row=>row.map(quote).join(',')).join('\r\n');
  return {headings,valid,invalid,duplicates,total:rows.length,protectedCells,csv:outputCSV,json:JSON.stringify(valid.map(row=>Object.fromEntries(headings.map((k,i)=>[k,row[i]]))),null,2)};
}
