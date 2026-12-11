"""Cut the round-3 Epidemic Sound downloads for EP002 into video/public/es/ (gitignored).

usage (from video/): python3 scripts/prep_es_round3.py <music_dir> <sfx_dir>
<music_dir> holds the full tracks saved as m_tyrants, m_return, m_killprot, m_annihil, m_glory,
m_machina, m_witness (.wav); <sfx_dir> the SFX saved under the names in X below.
IDs and titles: episodes/ep002-fallen-flame/LICENSING.md.
"""
import subprocess, os, sys
R=sys.argv[1].rstrip('/')+'/'; S=sys.argv[2].rstrip('/')+'/'
O=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'public/es')+'/'
def run(a): subprocess.run(['ffmpeg','-v','error','-y']+a,check=True)
# music: name, file, offset(s), scene seconds
M=[('m_s1','m_tyrants',12.0,177/30),('m_s2','m_return',8.0,239/30),('m_s3','m_killprot',18.0,206/30),
   ('m_s4','m_annihil',2.0,156/30),('m_s5','m_glory',40.0,180/30),('m_s6','m_machina',8.0,300/30),('m_s7','m_witness',25.0,184/30)]
PRE,POST=0.5,0.6
for n,f,off,ln in M:
    st=max(0,off-PRE); d=ln+PRE+POST
    run(['-ss',str(st),'-t',str(d),'-i',R+f+'.wav','-af',f'afade=t=in:d=0.25,afade=t=out:st={d-0.4}:d=0.4,loudnorm=I=-18:TP=-2:LRA=11','-ar','48000','-ac','2','-c:a','pcm_s16le',O+n+'.wav'])
# sfx: out name, src, start, dur (None=all), silence-trim start?
X=[('step_forest','step_forest',2.0,3.2),('katana','katana',0,None),('boom_low','boom_low',0,None),('boom_deep','boom_deep',0,None),
   ('riser','riser',6.2,None),('strings','strings_swell',0,None),('sizzle','sizzle',1.0,4.0),('dawn','dawn',20.0,14.0),
   ('bones','bones',0,1.6),('whispers','whispers',2.0,6.0),('debris_stone','debris_stone',0,3.2),('whoosh_air','whoosh_air',0,None),
   ('whoosh_zoom','whoosh_zoom',0,None),('bodyfall','bodyfall',0,1.8),('wind_grass','wind_grass',10.0,14.0),('fireball3','fireball3',0,None),
   ('fireball1','fireball1',0,None),('slash_hit','slash_hit',0,None),('slash_air','slash_air',0,1.4),('growl','growl',0,None),
   ('heart_evil','heart_evil',0,6.0),('stinger','stinger',0,None)]
TMP=os.path.join(O,'_tmp.wav')
for n,f,st,d in X:
    af='silenceremove=start_periods=1:start_threshold=-50dB'
    args=['-ss',str(st)]+(['-t',str(d+0.5)] if d else [])+['-i',S+f+'.wav']
    flt=af+(f',atrim=0:{d},afade=t=out:st={d-0.3}:d=0.3' if d else '')
    if n in('dawn','wind_grass','whispers'): flt=f'atrim=0:{d},afade=t=in:d=0.6,afade=t=out:st={d-0.8}:d=0.8'
    run(args+['-af',flt,'-ar','48000','-ac','2','-c:a','pcm_s16le',TMP])
    # peak normalise to -3 dBFS
    out=subprocess.run(['ffmpeg','-v','info','-i',TMP,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    mx=float([l for l in out.splitlines() if 'max_volume' in l][0].split(':')[1].split()[0])
    run(['-i',TMP,'-af',f'volume={-3-mx}dB','-c:a','pcm_s16le',O+'es2_'+n+'.wav'])
print('ok')
os.remove(TMP)
