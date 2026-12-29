# dev/textes/*.txt -> liste des phrases à enregistrer : [clé, voix, texte] ; dans l'ordre de priorité
import json
D='/home/claude/petites-pattes/dev/textes/'; L=lambda f:[x.rstrip() for x in open(D+f) if x.strip()]
def tout():
    T=[list(x) for x in json.load(open(D+'presente.json'))]
    T+=[['ui.histoires','n',"Choisis une belle histoire."],['ui.hisdebut','n',"Installe-toi bien. L'histoire commence."],['ui.hisfin','n',"C'est la fin de l'histoire."],['ui.hisnuit','n',"Bonne nuit, et fais de beaux rêves."],['ui.devinettes','n',"Écoute bien la devinette."],['ui.livre.suite','n',"Fais glisser la page pour lire la suite."],['ui.livre.lis','n',"À toi de lire ! Touche une phrase si tu veux l'entendre."],['ui.livre.etoile','n',"Bravo, tu as lu tout le livre ! Voilà une étoile."]]
    p='n';a='ok';c={}
    for x in L('bravos.txt'):
        if x[0]=='#': y=[z.strip() for z in x[2:].split('|')]; p=y[0]; a=y[1] if len(y)>1 else None; continue
        k,t=(a,x) if a else [z.strip() for z in x.split('|')]; i=c.get((k,p),0); c[(k,p)]=i+1; T.append([f'{k}b.{p}.{i}',p,t])
    for x in L('fetes.txt'):
        if x[0]=='#': o=x[2:].split('|')[0].strip(); continue
        y=[z.strip() for z in x.split('|')]; T.append([f'sf.{y[1] if o=="autres" else o}.{y[0]}',y[0],y[-1]])
    for x in L('devinettes.txt'):
        if x[0]!='#': p,r,t=[z.strip() for z in x.split('|')]; T.append(['dv.'+r,p,t])
    F=[]
    for x in L('histoires.txt'):
        if x[0]=='#': h,ti,_=[z.strip() for z in x[2:].split('|')]; n=0; T.append([f'his.{h}.t','n',ti+'.'])
        elif x[0]=='?': y=[z.strip() for z in x[2:].split('|')]; T.append([f'his.{h}.q','n',y[0].replace('« ','').replace(' »','')]); F+=[[f'his.{h}.r{i}','n',r[0].upper()+r[1:]+'.'] for i,r in enumerate(y[1:])]
        else: p,t=x.split(': ',1); T.append([f'his.{h}.{n}',p,t]); n+=1
    T+=F; assert len({x[0] for x in T})==len(T); return T
if __name__=='__main__': T=tout(); n=sum(len(t) for _,_,t in T); print(len(T),n,round(n*.4))
