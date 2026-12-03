"""Prepare the specimen plates from the unlettered master images."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageOps, ImageDraw, ImageEnhance

REPO = Path(__file__).resolve().parents[1]
ROOT = REPO / 'src/casefile/art'
SOURCE = REPO / 'docs/ui/casefile/art/source'
stocks = Image.open(SOURCE / 'stock-atlas.png').convert('RGB')
width, height = stocks.size
names = ['manila', 'bond', 'carbon', 'buff', 'tape', 'board']
for i, name in enumerate(names):
    x, y = i % 3 * width // 3, i // 3 * height // 2
    # Use an interior sample; mirror at its edges for continuous tiling.
    tile = stocks.crop((x+15, y+18, x+399, y+290))
    if name == 'bond':
        tile = Image.blend(tile, Image.new('RGB', tile.size, '#fffdf5'), .42)
    if name == 'carbon':
        tile = Image.blend(tile, Image.new('RGB', tile.size, '#edf0e9'), .53)
    tile = ImageEnhance.Color(tile).enhance(.78)
    width2, height2 = tile.size
    strip = Image.new('RGB', (width2*2, height2))
    strip.paste(tile); strip.paste(ImageOps.mirror(tile), (width2, 0))
    surface = Image.new('RGB', (strip.width, strip.height*2))
    surface.paste(strip); surface.paste(ImageOps.flip(strip), (0, strip.height))
    # Bound the two darkest/lightest writing surfaces, including stray dark fibres.
    # Work in linear light so the floor/ceiling also bounds WCAG relative luminance.
    if name in ('manila', 'board'):
        rgb = np.asarray(surface).astype(float)/255
        linear = np.where(rgb <= .04045,rgb/12.92,((rgb+.055)/1.055)**2.4)
        luminance = (linear @ np.array([.2126,.7152,.0722]))[:,:,None]
        if name=='manila':
            linear = np.minimum(1,linear*.70 + np.array([.43,.365,.22]))
        else:
            linear *= np.minimum(1,.101/luminance)
        srgb = np.where(linear <= .0031308,linear*12.92,1.055*linear**(1/2.4)-.055)
        surface = Image.fromarray((srgb*255).round().astype('uint8'))
    surface.save(ROOT / (name+'.webp'), quality=85)

objects = Image.open(SOURCE / 'objects-atlas.png').convert('RGB')
w, h = objects.size
for i, name in enumerate(['clip','staple','flag','drawer']):
    x, y = i % 2*w//2, i//2*h//2
    obj = objects.crop((x,y,x+w//2,y+h//2))
    rgb = np.array(obj).astype(float)
    spill = np.minimum(rgb[:,:,0],rgb[:,:,2]) - rgb[:,:,1]
    alpha = np.clip((65-spill)/50,0,1)
    rgb[:,:,2] = np.minimum(rgb[:,:,2],rgb[:,:,1]+4)
    rgba = np.dstack((rgb,255*alpha)).astype('uint8')
    obj = Image.fromarray(rgba)
    obj = obj.crop(obj.getbbox())
    obj.thumbnail((640,330) if name=='drawer' else (130,200))
    # Unpremultiplication during downsampling can reintroduce colour into faint edges.
    pixels = np.array(obj).astype(int)
    pixels[:,:,2] = np.minimum(pixels[:,:,2],pixels[:,:,1]+4)
    obj = Image.fromarray(pixels.astype('uint8'))
    cutout = Image.new('RGBA',(obj.width+4,obj.height+4))
    cutout.paste(obj,(2,2)); cutout.save(ROOT/(name+'.webp'),lossless=True)

# The holes in the tape are alpha, including when it crosses another sheet.
tape = Image.open(ROOT/'tape.webp').convert('RGBA').crop((0,0,64,64))
draw = ImageDraw.Draw(tape)
draw.ellipse((20,20,43,43),fill=(0,0,0,0))
tape.save(ROOT/'feed.webp',lossless=True)
# The front lip is exposed beneath the sixth index card; discard the other three sides.
tray = Image.open(ROOT/'drawer.webp')
tray.crop((25,tray.height-55,tray.width-25,tray.height-2)).save(ROOT/'drawer-lip.webp',quality=90)

# Cut the tab and scored fold from the same folder. Both keep their natural width/height ratio.
master = Image.open(SOURCE/'folder-and-tape.png').convert('RGB')
def unkey(region):
    pixels = np.asarray(region).astype(float)
    magenta = np.minimum(pixels[:,:,0], pixels[:,:,2])-pixels[:,:,1]
    alpha = np.clip((65-magenta)/45,0,1)
    pixels[:,:,2] = np.minimum(pixels[:,:,2],pixels[:,:,1]+3)
    result = Image.fromarray(np.dstack((pixels,alpha*255)).astype('uint8'))
    return result.crop(result.getbbox())

folder = unkey(master.crop((0,0,master.width,850)))
# Retain the dark outside lip, but lift isolated dark fibres in the writable stock.
rgba = np.array(folder)
srgb = rgba[:,:,:3].astype(float)/255
linear = np.where(srgb<=.04045,srgb/12.92,((srgb+.055)/1.055)**2.4)
lum = (linear @ np.array([.2126,.7152,.0722]))[:,:,None]
mix = np.maximum(.075,(.46-lum)/np.maximum(.001,1-lum))
edge = np.minimum(np.arange(folder.width),np.arange(folder.width)[::-1])
mix *= np.clip(edge/30,0,1)[None,:,None]
linear += (1-linear)*mix
rgba[:,:,:3] = np.round(255*np.where(linear<=.0031308,linear*12.92,1.055*linear**(1/2.4)-.055))
folder = Image.fromarray(rgba)
folder.crop((0,0,folder.width,106)).save(ROOT/'folder-tab.webp',quality=90)
folder.crop((0,folder.height-102,folder.width,folder.height)).save(ROOT/'folder-fold.webp',quality=90)
folder.crop((0,320,folder.width,422)).save(ROOT/'folder-face.webp',quality=90)
cable = unkey(master.crop((0,850,master.width,master.height)))
cable.save(ROOT/'cable-strip.webp',quality=91)
# A worn impression contains solid ink interspersed with unprinted pinholes.
fibre = np.asarray(stocks.crop((38,35,422,291)).convert('L'))
mask = Image.new('RGBA',(384,256),'black')
density = np.interp(fibre,[fibre.min(),np.percentile(fibre,46),fibre.max()],[242,247,255])
density[fibre < np.percentile(fibre,4)] = 0
mask.putalpha(Image.fromarray(density.astype('uint8')))
mask.save(ROOT/'ink.webp',lossless=True)

# A graphite loop, with a short retraced segment and paper tooth breaking up the line.
theta = np.linspace(-1.95,4.74,420)
loop_x = 60+49*np.cos(theta)+1.6*np.sin(3*theta)+1.1*np.sin(5*theta)
loop_y = 62+48*np.sin(theta)+1.3*np.cos(3*theta)-.065*(loop_x-60)
line = Image.new('L',(120,124),0)
draw = ImageDraw.Draw(line)
for i in range(len(theta)-1):
    pressure = np.clip(min((i+3)/21,(len(theta)-i)/27),.24,1)
    draw.line((loop_x[i],loop_y[i],loop_x[i+1],loop_y[i+1]),fill=int(240*pressure),
              width=round(3+2*pressure+np.sin(2*theta[i])))
tooth = np.asarray(stocks.crop((60,84,180,208)).convert('L'),dtype=float)
tooth = np.clip((tooth-tooth.mean())/50+.81,.25,1)
graphite = Image.new('RGBA',line.size,'#35342f')
graphite.putalpha(Image.fromarray((np.asarray(line)*tooth).astype('uint8')))
graphite.save(ROOT/'grade-circle.webp',lossless=True)

# An original rubber-stamp impact, enabled by the reader in the specimen settings.
import wave
rng = np.random.default_rng(1951)
rate = 22050
t = np.arange(int(rate*.14))/rate
noise = np.convolve(rng.normal(0,1,len(t)), np.ones(5)/5,mode='same')
impact = (.31*np.sin(2*np.pi*86*t)+.32*noise)*np.exp(-t*55)
impact *= np.minimum(t*1500,1)
with wave.open(str(ROOT/'strike.wav'),'wb') as audio:
    audio.setparams((1,2,rate,0,'NONE','not compressed'))
    audio.writeframes((impact*32767).astype('<i2').tobytes())

# Blank enamel drawer and brass paper holder viewed straight on.
front = unkey(Image.open(SOURCE/'registry-front.png').convert('RGB'))
front.thumbnail((780,325))
front.save(ROOT/'registry-front.webp',quality=91)
