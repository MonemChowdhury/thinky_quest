import json,re,sys,os,time,unicodedata,subprocess,hashlib
import numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('/tmp/kok/kokoro-v1.0.onnx','/tmp/kok/voices-v1.0.bin')
VOICE=os.environ.get('VOICE','af_heart');SPEED=float(os.environ.get('SPEED','0.92'))
VOC=k.tokenizer.vocab
SOUND={'a':'ˈæː','e':'ˈɛː','i':'ˈɪː','o':'ˈɑː','u':'ˈʌː','b':'bə','c':'kə','k':'kə','d':'də','g':'ɡə','p':'pə','t':'tə','j':'ʤə','h':'hə','w':'wə','y':'jə','q':'kwə',
 'm':'mː','n':'nː','s':'sː','f':'fː','l':'lː','r':'ɹː','v':'vː','z':'zː','x':'ks'}
EMO={'🟡':'yellow','🟣':'purple','🟢':'green','🔵':'blue','🔴':'red','🟠':'orange','🟨':'yellow square','🟥':'red square','🟦':'blue square','🟩':'green square','🟪':'purple square','🟧':'orange square',
 '☀':'sun','☁':'cloud','⭐':'star','🌙':'moon','🍎':'apple','🐱':'cat','🐶':'dog','🐰':'bunny','🐭':'mouse','🚗':'car','🍃':'leaf','⛵':'boat','🚲':'bike','🚌':'bus','🌷':'tulip','🌻':'sunflower','🍄':'mushroom'}
def emo_words(t):
    out=[];prev_emo=False
    for ch in t:
        if ch in EMO: out.append(EMO[ch]);prev_emo=True;continue
        cat=unicodedata.category(ch)
        if ch=='️' or ch=='‍': continue
        if cat=='So':
            try:n=unicodedata.name(ch).lower()
            except: n=''
            n=re.sub(r'\b(face|large|white|black|medium|small|with rays|emoji)\b','',n).strip();n=re.sub(r'\s+',' ',n)
            out.append(n or '');prev_emo=True;continue
        out.append(ch)
    t=''.join(out)
    # "yellow yellow red" -> commas between emoji words after "repeats:"
    return re.sub(r'\s+',' ',t).strip()
def phon(text):
    text=emo_words(text).replace('’',"'")
    parts=re.split(r'(\{\w\})',text);res=''
    for p in parts:
        if not p:continue
        if p[0]=='{':res+=(' ' if res and not res.endswith(' ') else '')+SOUND[p[1].lower()];continue
        ph=k.tokenizer.phonemize(p,'en-us')
        if p[0] in ',.!?…;:': res+=ph
        else: res+=(' ' if res else '')+ph
    res=''.join(c for c in res if c in VOC or c==' ')
    return re.sub(r'\s+',' ',res).strip()
def synth(text,path):
    ph=phon(text)
    a,sr=k.create(ph,voice=VOICE,speed=SPEED,is_phonemes=True)
    a=np.concatenate([np.zeros(int(sr*0.04),dtype=a.dtype),a,np.zeros(int(sr*0.08),dtype=a.dtype)])
    tmp=path+'.wav';sf.write(tmp,a,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-ac','1','-ar','24000','-b:a','40k',path],check=True);os.remove(tmp)
    return len(a)/sr,ph
if __name__=='__main__':
    lines=json.load(open(sys.argv[1]));outdir=sys.argv[2];os.makedirs(outdir,exist_ok=True)
    def h(t):
        x=0x811c9dc5
        for ch in t:
            x^=ord(ch);x=(x*0x01000193)&0xffffffff
        return '%08x'%x
    t0=time.time();tot=0;n=0
    for line in lines:
        f=os.path.join(outdir,h(line)+'.mp3')
        if os.path.exists(f):continue
        try:d,ph=synth(line,f);tot+=d;n+=1
        except Exception as e:print('FAIL',line,e,flush=True)
        if n%100==0 and n:print(n,round(time.time()-t0),'s',round(tot),'s audio',flush=True)
    print('done',n,round(time.time()-t0),'s',round(tot),'s audio')
