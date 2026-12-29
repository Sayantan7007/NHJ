from PIL import Image, ImageEnhance, ImageFilter
import pathlib, json
CAT=pathlib.Path('src/public/images/catalog')
def grade(im):
    im=im.convert('RGB')
    w,h=im.size
    im=im.crop((int(w*.04),int(h*.04),int(w*.96),int(h*.96))).resize((900,900),Image.LANCZOS)
    r,g,b=im.split()
    im=Image.merge('RGB',(r.point(lambda x:min(255,int(x*1.01))),g.point(lambda x:int(x*0.99)),b.point(lambda x:min(255,int(x*1.07)))))
    im=ImageEnhance.Contrast(im).enhance(1.09)
    im=ImageEnhance.Color(im).enhance(1.12)
    return im.filter(ImageFilter.UnsharpMask(radius=2,percent=85,threshold=2))
def crop(im,box):
    w,h=im.size
    return im.crop((int(w*box[0]),int(h*box[1]),int(w*box[2]),int(h*box[3]))).resize((900,900),Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2,percent=70,threshold=2))
# prefix -> (premium cover, [variant source files])
DATA=json.loads(open('gallery-data.json').read())
made=0
for prefix,(cover,variants) in DATA.items():
    cover_im=Image.open(CAT/cover).convert('RGB')
    outs=[]
    # g1-g5: graded existing variants
    for i,src in enumerate(variants[:5],1):
        outs.append((f"{prefix}-g{i}.webp",grade(Image.open(CAT/src))))
    # g6-g9: premium detail crops of cover
    boxes=[(0.18,0.18,0.82,0.82),(0.05,0.25,0.65,0.85),(0.35,0.15,0.95,0.75),(0.22,0.38,0.78,0.94)]
    for i,box in enumerate(boxes,6):
        outs.append((f"{prefix}-g{i}.webp",crop(cover_im,box)))
    for name,im in outs:
        im.save(CAT/name,'WEBP',quality=88); made+=1
print('made',made)
