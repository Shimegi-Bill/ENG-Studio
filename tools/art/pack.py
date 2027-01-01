# 粉筆畫 PNG → art/s*.webp（大圖）；六站嘅縮圖由上至下砌做一張 → art/r*.webp（路線縮圖，一程一張）
import os
from PIL import Image
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../art/')
def small(i):
    # 有粉筆原圖就用原圖，冇就由大圖縮細
    f=f's{i}-chalk.png'
    return (Image.open(f) if os.path.exists(f) else Image.open(O+f's{i}.webp').resize((1200,900),1)).convert('RGBA').crop((120,40,1080,860)).resize((281,240),1)
for i in range(1,109):
    if os.path.exists(f's{i}-chalk.png'): Image.open(f's{i}-chalk.png').resize((1080,810),1).save(O+f's{i}.webp',quality=62,alpha_quality=60,method=6)
for l in range(18):
    n=range(l*6+1,l*6+7)
    if not any(os.path.exists(f's{i}-chalk.png') for i in n) and os.path.exists(O+f'r{l+1}.webp'): continue
    o=Image.new('RGBA',(281,1440),(0,0,0,0))
    for j,i in enumerate(n): o.paste(small(i),(0,240*j))
    o.save(O+f'r{l+1}.webp',quality=70,alpha_quality=70,method=6)
