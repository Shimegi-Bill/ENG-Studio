# 粉筆畫 PNG → art/s*.webp（大圖）同 art/t*.webp（路線縮圖）
import os
from PIL import Image
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../art/')
for i in range(1,31):
    if not os.path.exists(f's{i}-chalk.png'): continue
    m=Image.open(f's{i}-chalk.png');m.resize((1080,810),1).save(O+f's{i}.webp',quality=62,alpha_quality=60,method=6);m.crop((120,40,1080,860)).resize((281,240),1).save(O+f't{i}.webp',quality=66,alpha_quality=60,method=6)
