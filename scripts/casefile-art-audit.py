"""Check cutout mattes, tiles and the lightest/darkest ink-on-stock pixels."""
from pathlib import Path
import numpy as np
from PIL import Image

ART = Path(__file__).resolve().parents[1]/'docs/ui/casefile/art'
def luminance(rgb):
    srgb = rgb.astype(float)/255
    linear = np.where(srgb<=.04045,srgb/12.92,((srgb+.055)/1.055)**2.4)
    return linear @ np.array([.2126,.7152,.0722])
def color(value):
    return np.array(list(bytes.fromhex(value)))
def contrast(bg,fg,opacity=1):
    bg = np.asarray(bg).astype(float)
    foreground = fg*opacity + bg*(1-opacity)
    a,b = luminance(bg),luminance(foreground)
    return float(((np.maximum(a,b)+.05)/(np.minimum(a,b)+.05)).min())
def audit():
    textures={}
    for name in ('manila','bond','carbon','buff','tape','board'):
        data=np.asarray(Image.open(ART/(name+'.webp')).convert('RGB'))
        textures[name]=data
        # Mirror-joined borders survive lossy encoding within a small tone tolerance.
        for a,b in [(data[0],data[-1]),(data[:,0],data[:,-1])]:
            assert np.abs(a.astype(int)-b).mean()<3,(name,'tile seam')
    for name in ('clip','staple','flag','drawer'):
        rgba=np.asarray(Image.open(ART/(name+'.webp')).convert('RGBA'))
        alpha=rgba[:,:,3]
        assert alpha.min()==0 and alpha.max()==255
        assert not any(np.any(edge) for edge in (alpha[0],alpha[-1],alpha[:,0],alpha[:,-1]))
        opaque=rgba[alpha>0].astype(int)
        assert not np.any(np.minimum(opaque[:,0],opaque[:,2])-opaque[:,1]>12),(name,'key colour')
    assert np.asarray(Image.open(ART/'feed.webp'))[32,32,3]==0
    inks={'type':'221f1b','carbon':'21344b','red':'601c16','graphite':'3b3a36','divider':'2d261f'}
    mask_min = Image.open(ART/'ink.webp').getchannel('A').getextrema()[0]/255
    ratios=[]
    for stock in ['manila','bond','carbon','buff','tape']:
        for ink,hexvalue in inks.items():
            ratios.append((contrast(textures[stock],color(hexvalue),mask_min if ink=='red' else 1),stock,ink))
    ratios.append((contrast(textures['board'],color('f6ecd5')),'board','letterhead'))
    for bg,fg in [('622c23','fff8e8'),('33362e','fcf6e6'),('3a352b','fff9ec'),
                  ('813224','fff8e5'),('313d33','fff8e5'),('f5edd8','221f1b')]:
        ratios.append((contrast(color(bg),color(fg)),bg,fg))
    lowest=min(ratios)
    assert lowest[0]>=4.5,lowest
    print(f'{len(ratios)} ink/stock pairs; minimum {lowest[0]:.2f}:1 ({lowest[2]} on {lowest[1]}).')
    print('Six seamless plates, four clean alpha mattes, open tape perforation and ink mask checked.')
if __name__=='__main__':
    audit()
