"""Prepare the specimen plates from the two unlettered master scans."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageOps, ImageDraw, ImageEnhance

ROOT = Path(__file__).resolve().parents[1] / 'docs/ui/casefile/art'
stocks = Image.open(ROOT / 'source/stock-atlas.png').convert('RGB')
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

objects = Image.open(ROOT / 'source/objects-atlas.png').convert('RGB')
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
ink = np.asarray(stocks.crop((20,20,220,180)).convert('L'))
alpha = np.where(ink < np.percentile(ink, 3), 240, 255).astype('uint8')
mask = Image.new('RGBA',(200,160),'black')
mask.putalpha(Image.fromarray(alpha)); mask.save(ROOT/'ink.webp',lossless=True)
