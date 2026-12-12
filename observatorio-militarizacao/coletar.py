#!/usr/bin/env python3
"""Refresh public global annual indicators. No credentials, no operational military data."""
import json, math, datetime, pathlib, urllib.request, time
ROOT=pathlib.Path(__file__).resolve().parent
OUT=ROOT/'dados.json'
SPECS=[
('poverty','Pobreza extrema','SI.POV.DDAY','%'),
('water','Acesso a água potável básica','SH.H2O.BASW.ZS','%'),
('slums','Moradia em assentamentos precários (% da população urbana)','EN.POP.SLUM.UR.ZS','%'),
('sanitation','Acesso a saneamento básico','SH.STA.BASS.ZS','%'),
('nutrition','Prevalência de subalimentação','SN.ITK.DEFC.ZS','%'),
('aid','Assistência oficial ao desenvolvimento líquida recebida','DT.ODA.ODAT.CD','USD'),
('mil_wb','Despesa militar (% do PIB mundial)','MS.MIL.XPND.GD.ZS','%'),
('health','Despesa corrente em saúde (% do PIB mundial)','SH.XPD.CHEX.GD.ZS','%'),
('education','Despesa governamental em educação (% do PIB)','SE.XPD.TOTL.GD.ZS','%'),
]
def utc(): return datetime.datetime.now(datetime.timezone.utc).isoformat()
def request(code):
    url='https://api.worldbank.org/v2/country/WLD/indicator/'+code+'?format=json&per_page=80'
    for retry in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'PGE-Atlas-Solidario/1.0','Accept':'application/json'}),timeout=35) as f:
                data=json.loads(f.read(3_000_000))
            if not isinstance(data,list) or len(data)<2 or not isinstance(data[1],list): raise ValueError('invalid response')
            values=[]
            for v in data[1]:
                val=v.get('value'); year=v.get('date')
                if isinstance(val,(int,float)) and not isinstance(val,bool) and math.isfinite(val) and val>=0 and str(year).isdigit():
                    values.append({'year':int(year),'value':val})
            if not values: raise ValueError('no observations')
            return sorted(values,key=lambda x:x['year'],reverse=True)
        except Exception:
            if retry==2: raise
            time.sleep(2**retry)
def main():
    try: old=json.loads(OUT.read_text(encoding='utf-8'))
    except FileNotFoundError: old={'metrics':[],'series':[],'updates':[]}
    metrics={x['id']:x for x in old.get('metrics',[])}
    series={x['id']:x for x in old.get('series',[])}
    updates=list(old.get('updates',[])); errors=[]; now=utc()
    for id,label,code,unit in SPECS:
        url='https://data.worldbank.org/indicator/'+code+'?locations=1W'
        try:
            values=request(code)
            latest=values[0]
            if unit=='%' and any(x['value']>100 for x in values): raise ValueError('unexpected percent')
            if id in series and series[id].get('values')==values:
                continue
            series[id]={'id':id,'label':label,'unit':unit,'url':url,'values':values,'collected_at':now}
            metrics[id]={'id':id,'label':label,'value':latest['value'],'unit':unit,'period':str(latest['year']),'source':'Banco Mundial (WLD)','url':url}
            updates.insert(0,{'date':now[:10],'title':label,'summary':'Série publicada ou revisada. Último período disponível: '+str(latest['year'])+'.','url':url})
        except Exception as e:
            errors.append({'id':id,'reason':type(e).__name__})
    state={'schema':1,'checked_at':now,'status':'parcial' if errors else 'ok','metrics':list(metrics.values()),'series':list(series.values()),'updates':updates[:200],'errors':errors}
    temp=OUT.with_suffix('.tmp'); temp.write_text(json.dumps(state,ensure_ascii=False,indent=2)+'\n',encoding='utf-8'); temp.replace(OUT)
    print('sources:',len(SPECS),'errors:',len(errors),'observations:',sum(len(x['values']) for x in series.values()))
    if len(errors)==len(SPECS): print('All providers failed; previous valid observations retained.')
if __name__=='__main__': main()
