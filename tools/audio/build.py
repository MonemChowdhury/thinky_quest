import subprocess,os,re,sys,shutil
repo='/home/claude/thinky_quest';os.chdir(repo)
s=open('source/game-source.html',encoding='utf-8').read()
idx=subprocess.check_output(['git','show','HEAD:index.html']).decode();src0=subprocess.check_output(['git','show','HEAD:source/game-source.html']).decode()
i=src0.index('/*FONTS*/');fonts=idx[i:len(idx)-len(src0[i+9:])]
assert '@font-face' in fonts[:300]
clips=sorted(f[:-4] for f in os.listdir('/tmp/audio_build/clips') if f.endswith('.mp3'))
os.makedirs('audio',exist_ok=True)
for f in os.listdir('audio'):
    if f.endswith('.mp3') and f[:-4] not in clips: os.remove('audio/'+f)
for c in clips:
    d='audio/'+c+'.mp3'
    if not os.path.exists(d): shutil.copy('/tmp/audio_build/clips/'+c+'.mp3',d)
out=s.replace('/*FONTS*/',fonts).replace("'/*CLIPS*/'","'"+' '.join(clips)+"'")
assert "/*CLIPS*/" not in out
open('index.html','w',encoding='utf-8').write(out)
t=out.replace('let LES=false;','let LES=false;window.X=c=>eval(c);',1)
open('/tmp/t/test.html','w',encoding='utf-8').write(t)
if os.path.islink('/tmp/t/audio') or os.path.exists('/tmp/t/audio'):
    pass
else: os.symlink(repo+'/audio','/tmp/t/audio')
print('clips',len(clips))
