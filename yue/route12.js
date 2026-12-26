/* ENG Studio 第十二程教材「走出去」：第 67–72 站、估字第 67–72 招、閱讀 30 篇、字庫 24 組、查字典 6 課、接線 6 課、拼段落 6 課
   格式同 route.js 一樣（句型 71–76 喺 data.js）。人名、公司、地方都係虛構；真資料寫之前對過兩個來源（飛機餐、米芝蓮、鮮味、瑞典轉右、安全帶、南森護照、小玉站長、熊貓、牛津字典香港字、韋伯斯特、Isabella Bird）
   第 72 站嘅書頁係公版書節錄，一字不差（Isabella Bird 1880、Mark Twain 1869），唔好改英文
   文件多咗六款：menu 餐牌（heads 三區、price 每行價錢、最後一段係細字）、road 路牌（signs 每段一塊牌 [顏色, 圖]）、visa 簽證信（cells 欄位、seal 印、fa 相）、
     fridge 雪櫃門（mags 每段一粒磁石）、dict 字典頁（head 字、ipa 音、pos 詞性、heads 三段）、trip 遊記手帳（pics 兩張相、cap 相下面嘅字、tk 票根）
   一站一個 S(站號, {…})：st、tr、tx、wd 同之前一樣；
     lk 查字典 { t, tip, s [[字, 音標, '英文 {字} …', 中文, [[詞性 n v a d, 指路字, 英文解釋, 中文]×3–4], 啱嗰個係第幾, 解釋]×6] }
     wi 接線 { t, head, from, pic, tip, b 八句，六個 {字} 要接線, s [[[啱嗰截, 錯, 錯], 解釋]×6] }；候選嗰截要喺文入面一字不差
     bu 拼段落 { t, head, from, pic, tip, b 七句（第一句俾咗）, x 唔屬於呢段嘅句, s [['線索字', 解釋, [錯選, 錯選]]×6] }；錯選：正數＝第幾句（由 0 數起），-1 -2 -3 ＝ x 入面第幾句
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序；改咗英文要補錄音 */
(R => {
  R.looks = {}; R.wires = {}; R.pastes = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.looks[n] = m.lk; R.wires[n] = m.wi; R.pastes[n] = m.bu; };

  /* ═════ 第 67 站 餐桌 ═════ */
  S(67, {
    st: { n: '餐桌', can: '睇得明英文餐牌、食譜同食評：點樣煮、配乜嘢、要多俾幾多錢。', st: [71], art: 's67',
      more: ['一個字幾個意思，查字典揀對嗰一個', '見到 it、they、that，知道指住乜嘢', '六張散開嘅紙條，砌返一段文字'] },
    tr: { n: '煮法同口感', idea: '餐牌上嘅生字，多數淨係講兩件事：點樣煮（字尾 -ed：grilled），食起嚟點樣（字尾 -y：crispy）。睇吓用乜嘢煮、咬下去點樣，就估得到。',
      ex: ['The potatoes are *mashed* until there are no lumps left.', 'mashed 有 -ed，講點樣煮。壓到一粒粒都唔見咗：薯仔蓉。', 'until there are no lumps left'],
      l: [
        { n: '點樣煮：-ed', s: [
          ['The fish is *steamed*: cooked over hot water, with no oil.', '魚係蒸嘅：放喺熱水上面煮，唔使油。', ['蒸嘅', '炸嘅', '生嘅'], 'over hot water|no oil', '下面有熱水，冇油：蒸。'],
          ['The chicken is *roasted* in the oven for an hour.', '嗰隻雞喺焗爐入面焗一個鐘。', ['焗焗嘅', '凍收埋嘅', '煮成湯嘅'], 'in the oven', '放入焗爐一個鐘，就係焗。'],
          ['I like my steak *grilled*, with black lines from the fire.', '我鍾意牛排用火燒，有一條條黑色嘅紋。', ['用火燒嘅', '用水煮嘅', '切碎嘅'], 'black lines from the fire', '有火，仲有黑色嘅紋：放喺鐵架上燒。'],
          ['The onions are *chopped* so small that you can hardly see them.', '洋蔥切得好碎，差唔多睇唔到。', ['切碎嘅', '原個嘅', '醃過嘅'], 'so small', '細得睇唔到，就係切碎咗。'],
          ['The beef is *marinated* overnight in soy sauce and sugar.', '牛肉用豉油同糖醃一晚。', ['醃過嘅', '曬乾嘅', '燒焦嘅'], 'overnight in soy sauce', '喺豉油入面過一晚：醃。'],
          ['Our chips are *double-fried*: into the oil once, then again.', '我哋嘅薯條炸兩次：放入油入面一次，再嚟一次。', ['炸兩次嘅', '雙份嘅', '半生熟嘅'], 'into the oil once, then again', 'double 係兩次，冒號後面已經解釋喇。']] },
        { n: '食起嚟點樣：-y', s: [
          ['The duck skin is so *crispy* that you can hear every bite.', '鴨皮好脆，每一口都聽得見。', ['好脆嘅', '好軟嘅', '好凍嘅'], 'hear every bite', '咬下去有聲：脆。'],
          ['This bread is *chewy*; my teeth are still working on it.', '呢個麵包好有嚼勁，我仲咬緊。', ['有嚼勁嘅', '一碰就碎嘅', '好甜嘅'], 'my teeth are still working', '啲牙仲做緊嘢：要嚼好耐。'],
          ['The orange was so *juicy* that my shirt got wet.', '嗰個橙好多汁，整濕咗我嘅恤衫。', ['多汁嘅', '好乾嘅', '好細嘅'], 'my shirt got wet', '連衫都濕咗：好多汁。'],
          ['The soup is thick and *creamy*, almost like yoghurt.', '湯又濃又滑，差唔多好似乳酪。', ['濃而滑嘅', '好似清水嘅', '好辣嘅'], 'thick|like yoghurt', 'cream 係忌廉，加 -y：好似忌廉咁滑。'],
          ['The cake was dry and *crumbly*; half of it fell on the floor.', '蛋糕又乾又散，一半跌咗喺地下。', ['容易碎嘅', '黏手嘅', '多汁嘅'], 'dry|fell on the floor', '好乾，又跌咗一半：一碰就碎。'],
          ['The rice was *soggy* because he used too much water.', '飯又濕又軟，因為佢放太多水。', ['太濕太軟嘅', '太硬嘅', '好香嘅'], 'too much water', '水太多，飯會點樣？']] }] },
    tx: [
      { k: 'menu', t: '午市餐牌', from: 'THE COPPER PAN', head: 'Lunch', heads: ['Starters', 'Main courses', 'Desserts'], price: ['9', '6', '21', '17', '14', '7', '?'], tag: ['', '', '', '', 'VG', 'V', ''], b: `
S Crispy squid|M with garlic and lemon=蒜香檸檬脆魷魚
S Soup of the day,|D served with warm bread=是日餐湯，配熱麵包

S Slow-roasted lamb,|D so *tender* you will not need a knife=慢火焗羊肉，嫩得唔使刀
S Grilled fish|M with chips, or rice instead=燒魚配薯條，可以轉飯
S Vegetable curry,|C vegan and very hot=蔬菜咖喱，純素，好辣

S Apple pie,|D baked this morning=蘋果批，今朝新鮮焗好
S The cook's surprise|- (just ask!)=廚師驚喜（開口問就知！）

S A 10% *service charge*|V will be added|M to your bill.=單會另加一成服務費。
V Please tell|I us|O about any allergies|M before you order.=點菜之前，請話俾我哋知你對乜嘢食物敏感。
S Bread and water|V are|C *on the house*:|S you|V pay|O nothing.=麵包同水由我哋請，你唔使俾錢。`,
        w: [['tender', 67, ['好嫩嘅', '好貴嘅', '好溫柔嘅'], 'will not need a knife', '唔使刀都切得開：肉好嫩。'], ['service charge', 69, ['服務費', '上菜時間', '退款'], '10%|added to your bill', '加喺單上嘅一成，係錢：charge 係收費。'], ['on the house', 17, ['店家請客', '放喺屋頂', '喺屋企食'], 'nothing', '冒號後面解釋咗：你乜嘢都唔使俾。']],
        q: [['邊一道主菜冇肉都冇奶？', '蔬菜咖喱', '慢火焗羊肉', '脆魷魚', 4], ['結帳時會多俾乜嘢？', '一成服務費', '麵包同水嘅錢', '乜嘢都唔使', 7], ['對花生敏感，應該點樣做？', '點菜前話俾職員', '食完先講', '自己帶水', 8]] },
      { k: 'talk', t: '牛排要幾成熟？', av: 'f1', pic: 'steak question', vo: 'fm', b: `
A>V Are|S you|C ready to order?=點得菜未？
B>- Nearly.|O What|V is|S the soup of the day?=差唔多喇。今日係乜嘢湯？
A>- Onion.|S It|V comes|M with bread on top,|C so *crunchy* you can hear it.=洋蔥湯，上面有麵包，脆得聽得見。
B>- Lovely.|S I|V 'll have|O that|- and|O the steak.=好呀。我要呢個湯同牛排。
A>M How|V would|S you|V like|O your steak|C cooked?=牛排要幾成熟？
B>- *Medium rare*, please:|C pink in the middle.=半生熟，中間要粉紅色。
A>S It|V comes|M with chips or salad.=可以配薯條或者沙律。
B>V Could|S I|V have|O half of each?=可唔可以兩樣各要一半？
A>S I|V 'll ask|O the cook.|- Any allergies?=我問問廚師。有冇食物敏感？
B>- Only|A to the *bill*.=我淨係對張單敏感。
A>S Everyone|V gets|O that one|M in the end.=嗰樣嘢，人人最後都有份。`,
        w: [['crunchy', 67, ['咬下去有聲嘅', '又濕又軟嘅', '好甜嘅'], 'you can hear it', '聽得見嘅麵包：好脆。'], ['Medium rare', 5, ['半生熟', '完全熟透', '好少見'], 'pink in the middle', '冒號後面就係解釋：中間都係粉紅色。'], ['bill', 8, ['單', '雀嘅口', '法案'], 'Everyone gets|in the end', '食完之後，人人都會收到嘅嘢。']],
        q: [['客人點咗乜嘢湯？', '洋蔥湯', '番茄湯', '冇點湯', 2], ['牛排最後配乜嘢？', '薯條、沙律各一半', '得薯條', '得沙律', 7], ['客人最後嗰句話係乜嘢意思？', '開玩笑，話自己驚俾錢', '真係對食物敏感', '想退返牛排', 9]] },
      { k: 'step', t: '懶人燉牛肉', from: 'ONE-POT KITCHEN', head: 'Lazy Sunday Stew', cells: [['TIME', '2 HOURS'], ['FOR', '4 PEOPLE']], pic: 'pot fire', b: `
S You|V need|O 500 g of beef, two onions, four potatoes and a *clove* of garlic.=你需要五百克牛肉、兩個洋蔥、四個薯仔同一瓣大蒜。

V Chop|O the onions|- and|V cook|O them|M slowly|M until golden.=洋蔥切碎，慢慢煮到金黃色。
V Add|O the beef|- and|V fry|O it|M until brown on all sides.=加入牛肉，煎到每一面都變成啡色。
V Pour in|O enough water|N to cover the meat.=倒水，要蓋過肉。
V Turn down|O the heat|- and|V let|O it|V *simmer*|M for 90 minutes:|O small bubbles, never big ones.=調低火力，慢火煮九十分鐘：得細氣泡，唔好大氣泡。
V Add|O the potatoes|M half an hour before the end.=煮好之前半個鐘，加入薯仔。

S It|V is|C ready|M when the beef *falls apart*.=牛肉一碰就散開，就得喇。
S Leftovers|V taste|C even better|M the next day.=淨返嘅，第二日更好食。`,
        w: [['clove', 26, ['一瓣', '一把刀', '一個櫃'], 'of garlic', '佢同 garlic（大蒜）做朋友：一瓣大蒜。'], ['simmer', 67, ['慢火煮', '大火炒', '放入雪櫃'], 'Turn down the heat|small bubbles', '火要細，氣泡要細：慢火煮。'], ['falls apart', 25, ['散開', '跌低', '分手'], 'It is ready when', 'apart 係「分開」：肉軟到自己散開。']],
        q: [['火應該點樣調？', '調細，得細氣泡', '一直開大火', '閂火', 4], ['薯仔幾時放？', '最後半個鐘', '一開始', '第二日', 5], ['食唔晒點算？', '留到聽日更好食', '一定要倒掉', '加水再煮兩個鐘', 7]] },
      { k: 'news', t: '飛機餐點解冇味', head: 'Why Plane Food Tastes of Nothing', pic: 'plane plate', b: `
V Don't blame|O the cook.=唔好怪廚師。
M High in the air,|S our tongues|V change|O their minds.=喺高空，我哋嘅舌頭會改變主意。
S Dry cabin air|V makes|O it|C harder to smell,|- and|S smell|V is|C a big part of taste.=機艙空氣好乾，比較難聞到氣味，而氣味佔咗味嘅一大部分。

- Then|S there|V is|O the noise.=仲有噪音。
M In 2015,|S scientists at Cornell University|V asked|O people|N to taste drinks|M while they listened to the *roar* of a plane.=2015 年，康奈爾大學嘅科學家請人一邊聽飛機嘅隆隆聲，一邊試飲飲料。
M With the noise on,|S sweet drinks|V seemed|C less sweet.=有噪音嗰陣，甜嘅飲料好似冇咁甜。
S *Savoury* drinks, like tomato juice,|V seemed|C stronger.=鹹鮮嘅飲料，例如番茄汁，味反而更加濃。

S That|V may explain|O why so many passengers ask for tomato juice.=呢樣可能解釋到，點解咁多搭客要番茄汁。
S Some of them|V never touch|O it|M on the ground.=佢哋有啲人喺地面從來唔飲。
- So|M next time,|V skip|O the cake|- and|V *go for*|O the tomato soup.=所以下一次，唔好蛋糕，揀番茄湯啦。`,
        w: [['roar', 66, ['隆隆嘅巨響', '獅子嘅照片', '機場嘅燈'], 'Then there is the noise', '前面講緊噪音；讀出嚟都好似好大嘅聲。'], ['Savoury', 27, ['鹹鮮嘅', '甜嘅', '凍凍嘅'], 'sweet drinks|like tomato juice', '同甜嘅相反，例子係番茄汁：鹹鮮。'], ['go for', 25, ['揀', '走去', '攻擊'], 'skip the cake', '唔好咁樣，揀嗰樣：go for。']],
        q: [['機艙空氣乾，有乜嘢影響？', '較難聞到氣味', '較容易肚餓', '飲料會變凍', 2], ['有噪音嗰陣，邊種味變弱？', '甜味', '鮮味', '全部一樣', 5], ['作者建議喺飛機上食乜嘢？', '番茄湯', '蛋糕', '乜嘢都唔食', 9]] },
      { k: 'feat', t: '過關：車呔公司派嘅星星', from: 'FOOD AND ROADS', head: 'Stars from a Tyre Company', sub: 'How a free little book came to rule the kitchen', by: 'Leo Marsh', pic: 'tyreguide', pull: 'It was never meant to be about food.', b: `
M In 1900,|S there|V were|O fewer than three thousand cars|A in all of France.=1900 年，全法國得不足三千架車。
S The Michelin brothers, who made tyres,|V had|O an idea:|S the more people drove,|S the more tyres they would *wear out*.=整車呔嘅米芝蓮兄弟諗到一個主意：大家揸車越多，車呔就磨壞得越多。
- So|S they|V gave away|O a little book|D full of maps, petrol stations and places to eat.=於是佢哋免費派一本細書，入面有地圖、油站同食飯嘅地方。

M For twenty years|S the book|V was|C free.=嗰本書免費咗二十年。
M Then|S one of the brothers|V walked|A into a garage|- and|V saw|O his guides|V *propping up*|O a workbench.=後來兄弟其中一個行入車房，見到自己嘅指南攞嚟墊工作枱。
S He|V decided|O that people only respect what they pay for.=佢覺得，人只會尊重要俾錢嘅嘢。

S The first stars for good cooking|V *appeared*|M in 1926.=1926 年，第一批代表好廚藝嘅星星出現咗。
M Five years later,|S a restaurant|V could have|O one, two or three.=五年之後，一間餐廳可以有一顆、兩粒或者三粒星。
M Today|S one star|V can fill|O a dining room|M for months,|- and|S losing one|V can break|O a cook's heart.=今日，一粒星可以令餐廳幾個月都坐滿人，失去一顆，可以令廚師心碎。`,
        w: [['wear out', 25, ['用到破爛', '着喺出面', '送俾人哋'], 'the more people drove', '車開得越多，車呔會點樣？out 有「用到完」嘅意思。'], ['propping up', 25, ['墊住', '介紹', '執屋'], 'a workbench', '書喺枱下面，up 係向上：將佢墊高。'], ['appeared', 23, ['出現', '消失', '賣光'], 'The first stars', '第一批，喺 1926 年：開始出現。']],
        q: [['兩兄弟點解免費派書？', '想人多揸車、多買車呔', '想開餐廳', '想學畫地圖', 1], ['後來點解要收錢？', '見到書俾攞嚟墊枱', '印刷太貴', '冇人想要', 4], ['邊一年開始有一至三粒星？', '1931 年', '1900 年', '1926 年', 7]] }
    ],
    lk: { t: '餐廳入面嘅多義字', tip: ['先睇大楷指路字，再睇解釋', '一個字有幾個意思，字典會逐個寫。唔好一見到第一個就揀：睇吓句子講緊乜嘢，再搵夾得上嘅嗰一格。'], s: [
      ['course', 'kɔːs', 'We were already full after the first {course}.', '食完第一道菜，我哋已經飽喇。', [['n', 'LESSONS', 'a set of lessons', '課程'], ['n', 'FOOD', 'one part of a meal', '一道菜'], ['n', 'DIRECTION', 'the way a ship or plane goes', '航線']], 1, '句子講 full（飽）：食緊飯，所以係「一道菜」。'],
      ['dish', 'dɪʃ', 'Fish pie is our most popular {dish}.', '魚批係我哋最受歡迎嘅菜式。', [['n', 'PLATE', 'a wide plate or bowl', '碟'], ['n', 'TV', 'a round thing that gets signals', '碟形天線'], ['n', 'FOOD', 'food cooked in one way', '菜式']], 2, '最受歡迎嘅係 fish pie，一種食物。'],
      ['rare', 'reə', 'He wants his steak {rare}, with red in the middle.', '佢嘅牛排要生少少，中間係紅色嘅。', [['a', 'NOT COMMON', 'not seen often', '罕見嘅'], ['a', 'MEAT', 'cooked for a very short time', '生少少嘅'], ['a', 'AIR', 'thin, with little oxygen', '稀薄嘅']], 1, '隔籬有 steak 同 red：講牛排煮幾耐。'],
      ['order', 'ˈɔːdə', 'The waiter came back to take our {order}.', '侍應返嚟替我哋點菜。', [['n', 'FOOD', 'what you ask for in a restaurant', '點嘅菜'], ['n', 'ARRANGEMENT', 'what comes first, second, third', '次序'], ['n', 'COMMAND', 'something you must do', '命令'], ['v', 'BUY', 'to ask a shop to send you something', '訂購']], 0, '侍應寫低嚟嘅：你想食乜嘢。'],
      ['tip', 'tɪp', 'Shall we leave a {tip} for the waiter?', '我哋要唔要俾侍應留點貼士？', [['n', 'END', 'the thin end of something', '尖端'], ['n', 'ADVICE', 'a small piece of useful advice', '細提示'], ['n', 'MONEY', 'extra money for good service', '貼士'], ['v', 'FALL', 'to fall to one side', '翻倒']], 2, '留俾侍應嘅嘢：錢。'],
      ['rich', 'rɪtʃ', 'The sauce was too {rich}; I felt ill all night.', '醬汁太濃膩喇，我成晚唔舒服。', [['a', 'MONEY', 'having a lot of money', '富有嘅'], ['a', 'COLOUR', 'deep and strong', '濃豔嘅'], ['a', 'FOOD', 'full of butter, cream or eggs', '濃膩嘅']], 2, '講嘅係 sauce（醬汁），唔係人，都唔係顏色。']] },
    wi: { t: '一張枱、一隻湯匙', head: 'One Table, One Spoon', from: 'FOOD DIARY', pic: 'pot people', tip: ['先問：係人定係嘢？', 'she、he 搵一個人，they 搵多過一個，it 搵一樣嘢。that 可以指啱啱講過嘅成件事。'], b: `
My aunt runs a tiny cafe with only one table.=我嘅姨媽開咗一間細咖啡店，得一張枱。
{It} is round, so strangers have to face each other.=佢係圓嘅，陌生人要面對面坐。
{They} hardly talk at first.=佢哋初初好少講嘢。

Then {she} puts down a big pot of soup and a single spoon.=跟住佢放低一大鍋湯同一隻湯匙。
Somebody has to serve the others, and {that} changes everything.=總要有人幫其他人裝湯，呢件事改變咗一切。

Last week a nurse sat next to a man from her old street.=上星期，一位護士坐喺一個舊街坊隔籬。
{He} still had a card she had written to him in 1998.=佢仲留住佢 1998 年寫俾佢嘅卡。
My aunt says the soup is nothing special, but the spoon {is}.=姨媽話啲湯冇乜特別，但嗰隻湯匙好特別。`,
      s: [[['one table', 'My aunt', 'a tiny cafe'], '圓嘅、大家圍住坐：係嗰張枱。'], [['strangers', 'one table', 'a tiny cafe'], 'they 係多過一個；識講嘢嘅係人：陌生人。'], [['My aunt', 'strangers', 'one table'], 'she 係一個女人，前面得姨媽。'], [['serve the others', 'a single spoon', 'face each other'], 'that 指成件事：有人幫其他人裝湯。'], [['a man from her old street', 'a nurse', 'Somebody'], 'he 係男人，上一句嘅 a man。'], [['special', 'the soup', 'a card'], '句尾淨返 is，係省咗字：the spoon is special。']] },
    bu: { t: '第五種味', head: 'The Fifth Taste', from: 'FOOD SCIENCE', pic: 'bowl lens', tip: ['睇細字，搵上一句', 'the soup、this seaweed、these crystals：見到 the、this、these，前面一定先提過。So、Then、After 講出次序。'], b: `
One evening in Tokyo, a chemist called Kikunae Ikeda stopped in the middle of his soup.=東京一個夜晚，化學家池田菊苗飲湯飲到一半，停咗落嚟。
It had a taste that was not sweet, sour, salty or bitter.=佢有一種味，唔甜、唔酸、唔鹹，都唔苦。
This strange taste, he learned, came from seaweed.=佢知道，呢種奇怪嘅味嚟自海帶。
So he took twelve kilos of the seaweed to his laboratory.=於是佢將十二公斤海帶帶到實驗室。
After a lot of boiling and drying, about thirty grams of crystals were left.=煮完又曬乾，淨返大約三十克晶體。
He put a few of these crystals on his tongue, and there it was again.=佢將幾粒晶體放喺舌頭上，嗰種味又嚟喇。
In 1908 he gave the new taste a name: umami.=1908 年，佢幫呢種新味改咗個名：umami（鮮味）。`,
      x: ['Tokyo has thousands of good restaurants.=東京有數以千計嘅好餐廳。', 'Salt is cheaper today than it was then.=今日嘅鹽比當時平。', 'My children never finish their soup.=我嘅細路從來都飲唔晒啲湯。'],
      s: [['It', 'It 就係上一句嘅 soup。', [3, -1]], ['This strange taste', 'This 跟住上一句啱啱講嘅嗰種味。', [5, -3]], ['So he took', 'So：知係海帶，所以攞去研究。', [5, -2]], ['After a lot of boiling', '攞到實驗室之後，先至煮同曬。', [5, -1]], ['these crystals', 'these 指上一句淨返嘅晶體。', [-2, -3]], ['the new taste', '試過、確定咗，最後先改名。', [-1, -3]]] },
    wd: [
      { n: '餐牌嘅部分', w: ['starter|O|前菜|We shared one starter.|我哋分享一客前菜。', 'main course|O|主菜|The main course was fish.|主菜係魚。', 'side dish|O|配菜|Choose one side dish.|揀一款配菜。', 'dessert|O|甜品|Is there room for dessert?|仲食唔食得落甜品？', 'portion|O|一份嘅份量|The portions here are huge.|呢度嘅份量好大。', 'cuisine|S|菜系|Thai cuisine is hot and sour.|泰國菜又辣又酸。', 'beverage|S|飲料|Hot beverages are free.|熱飲免費。', 'leftovers|S|淨菜|The leftovers are in the fridge.|淨菜喺雪櫃入面。'] },
      { n: '廚房嘅動作', w: ['simmer|V|慢火煮|Let the soup simmer.|等啲湯慢火煮。', 'chop|V|切碎|Chop the onions first.|先將洋蔥切碎。', 'slice|V|切片|Slice the bread for me.|替我將麵包切片。', 'marinate|V|醃|Marinate the beef overnight.|牛肉要醃一晚。', 'roast|V|焗焗|Roast the potatoes for an hour.|薯仔要焗一個鐘。', 'steam|V|蒸|Steam the fish for ten minutes.|魚蒸十分鐘。', 'grill|V|用火燒|We grill corn on the beach.|我哋喺沙灘燒粟米。', 'sprinkle|V|撒上|Sprinkle some salt on top.|喺上面撒點鹽。'] },
      { n: '入口嘅感覺', w: ['crispy|C|脆嘅|The chips are hot and crispy.|薯條又熱又脆。', 'crunchy|C|咬下去有聲嘅|I like crunchy apples.|我鍾意爽脆嘅蘋果。', 'chewy|C|有嚼勁嘅|The noodles are nice and chewy.|麵條好有嚼勁。', 'tender|C|嫩嘅|The lamb was very tender.|羊肉好嫩。', 'creamy|C|濃而滑嘅|Stir until it is creamy.|攪拌到濃滑。', 'juicy|C|多汁嘅|What a juicy peach!|呢個桃真係好多汁！', 'greasy|C|油膩嘅|The pizza was too greasy.|薄餅太油膩喇。', 'mouth-watering|C|令人流口水嘅|There was a mouth-watering smell.|有一陣令人流口水嘅香味。'] },
      { n: '喺餐廳', w: ['reservation|O|訂位|I have a reservation for two.|我訂咗兩個位。', 'service charge|O|服務費|They added a service charge.|佢哋加咗服務費。', 'on the house|M|店家請客|The coffee is on the house.|杯咖啡係店家請嘅。', 'cutlery|O|餐具|We need more cutlery.|我哋要多啲餐具。', 'gluten|O|麩質|This bread has no gluten.|呢款麵包唔含麩質。', 'dairy|O|奶類食品|She does not eat dairy.|佢唔食奶類食品。', 'vegan|C|純素嘅|Is the curry vegan?|咖喱係咪純素？', 'medium rare|C|半生熟嘅|I ordered it medium rare.|我點嘅係半生熟。'] }
    ]
  });

  /* ═════ 第 68 站 開車 ═════ */
  S(68, {
    st: { n: '揸車', can: '睇得明英文路牌、租車合約同罰款信，去外國揸車都唔驚。', st: [72], art: 's68',
      more: ['一個字幾個意思，查字典揀對嗰一個', '見到 it、they、this，知道指住乜嘢', '六張散開嘅紙條，砌返一段文字'] },
    tr: { n: '會做事嘅零件', idea: '字尾 -er、-or 唔一定係人，都可以係一件會做事嘅嘢：wiper 係抹水嘅，opener 係打開嘢嘅。攞走尾，睇佢負責做乜嘢。',
      ex: ['Turn on the *heater*; my hands are freezing.', 'heat（令佢熱）＋ er：令車入面變暖嘅嘢。', 'my hands are freezing'],
      l: [
        { n: '車上嘅零件', s: [
          ['It is raining hard. Where is the switch for the *wipers*?', '雨好大，雨刷嘅開關掣喺邊度？', ['抹雨水嘅雨刷', '清潔工人', '車入面嘅音響'], 'raining hard', 'wipe 係抹：落雨時負責抹玻璃。'],
          ['Use your *indicator* before you turn left.', '左轉之前，要先打燈。', ['轉彎嘅燈號', '左邊嘅鏡', '後座嘅人'], 'before you turn left', 'indicate 係「指出」：話俾人知你要轉邊邊。'],
          ['The front *bumper* took the hit, so the engine is fine.', '車頭嘅防撞桿擋住咗，所以引擎冇事。', ['防撞桿', '司機', '車匙'], 'took the hit', 'bump 係碰撞：專門捱撞嘅零件。'],
          ['Press the *starter* and listen for the engine.', '撳啟動掣，聽聽引擎有冇聲。', ['啟動掣', '第一名嘅車手', '前菜'], 'listen for the engine', 'start 係開始：令引擎開始嘅嘢。'],
          ['I never get lost now. The *navigator* on my screen tells me every turn.', '我而家唔會迷路，屏幕上嘅導航會講出每個彎。', ['導航', '海軍', '收音機'], 'never get lost|every turn', 'navigate 係帶路：帶路嘅嘢。'],
          ['The *cooler* in the back kept our drinks cold all day.', '後面嘅雪櫃令飲料成日都係凍嘅。', ['保凍箱', '一件外套', '好酷嘅人'], 'kept our drinks cold', 'cool 係涼：令嘢涼嘅箱。']] },
        { n: '路上同屋企嘅工具', s: [
          ['A yellow *digger* was making a big hole in the road.', '一架黃色掘土機喺路上掘咗一個大洞。', ['掘土機', '交通燈', '斑馬線'], 'making a big hole', 'dig 係掘：掘嘢嘅機器。'],
          ['Every coin goes through a *counter* that shows the total.', '每個硬幣都經過一部點算機，上面顯示總數。', ['點算嘅機器', '櫃枱', '伯爵'], 'shows the total', 'count 係數：負責數嘅嘢。'],
          ['The *sprinkler* came on and all the flowers got wet.', '灑水器開咗，花全部濕咗。', ['灑水器', '園丁', '吹風機'], 'all the flowers got wet', 'sprinkle 係撒、灑：灑水嘅嘢。'],
          ['The boat is on a *trailer* behind the car.', '嗰艘船放喺車後面嘅拖架上。', ['拖喺後面嘅架', '電影預告', '跟蹤嘅人'], 'behind the car', 'trail 係跟喺後面：拖喺車後面嘅架。'],
          ['Put the bottles in the *crusher* and they come out flat.', '將樽放入壓碎機，出嚟就係扁嘅。', ['壓扁嘢嘅機器', '洗樽嘅水', '收樽嘅人'], 'come out flat', 'crush 係壓碎：入去係樽，出嚟係扁嘅。'],
          ['The smoke *detector* started to scream when I burned the toast.', '我將多士焗焦咗，煙霧探測器就大叫起嚟。', ['探測器', '偵探', '消防員'], 'smoke|when I burned the toast', 'detect 係發現：發現有煙就響。']] }] },
    tx: [
      { k: 'road', t: '山路上嘅六塊牌', from: 'HIGHWAY 6', head: 'Signs on the Road', signs: [['g', 'arrow'], ['y', 'bend'], ['r', 'stop'], ['b', 'cam'], ['o', 'digger'], ['n', 'coffee']], b: `
S The next petrol|V is|A in 80 km.=下一個油站喺八十公里外。
V Fill up|M now.=而家就加滿油。

- Sharp bend ahead.|V Slow down,|- or|S you|V will meet|O our tow truck.=前面急彎。慢駛，否則你會見到我哋嘅拖車。

V *Give way*|I to cars on the bridge.|S Only one|V can cross|M at a time.=俾橋上嘅車先走。每次得一架可以過。

S Speed cameras|V are working|M day and night.=測速攝影機日夜運作。

- *Road works*.|- One lane closed|M for the next 5 km.=道路工程。之後五公里封咗一條行車線。
V Expect|O *delays*.=預計會有延誤。

- Tired?|V Pull over|- and|V take|O a break.|S Coffee|V is|C better than a crash.=攰咗未？靠邊泊車，休息一下。飲咖啡好過撞車。`,
        w: [['Give way', 7, ['俾路', '送禮物', '放棄'], 'Only one can cross at a time', '每次得一架可以過，所以要讓。'], ['Road works', 7, ['道路工程', '馬路好好用', '交通燈'], 'One lane closed', 'works 唔係「返工」，係工程：封咗一條線。'], ['delays', 22, ['延誤', '優惠', '急彎'], 'One lane closed', '少咗一條線，車會點樣？']],
        q: [['見到第一塊牌，應該點樣做？', '即刻加油', '等八十公里再加', '唔使理會', 1], ['橋上有車，你要點樣？', '停低俾佢先過', '快啲衝過去', '撳響號', 3], ['最後一塊牌想你做乜嘢？', '攰咗就泊車休息', '開快少少返屋企', '買一部咖啡機', 7]] },
      { k: 'talk', t: '喺租車櫃枱', av: 'staff', pic: 'car key', vo: 'mf', b: `
A>S That|V 's|C a small red car|M for five days.|V May|S I|V see|O your licence?=細型紅色車，租五日。可唔可以睇吓你嘅駕駛執照？
B>- Here.|V Is|S insurance|C included?=俾你。包唔包保險？
A>S It|V is.|- But|S there|V 's|O an *excess* of $900.=包。但係有九百元嘅墊底費。
B>O What|V does|S that|V mean?=嗰個係乜嘢意思？
A>M If you hit something,|S you|V pay|O the first $900.|S We|V pay|O the rest.=如果撞到嘢，首九百元由你俾，其餘嘅由我哋俾。
B>- And|M if I pay for the extra cover?=咁，如果我買額外嘅保障呢？
A>M Then|S you|V pay|O nothing,|M apart from the tyres and the windscreen.=咁你乜都唔使俾，除咗車呔同擋風玻璃。
B>- So|O the two things|D most likely to break.=即係最容易壞嘅嗰兩樣。
A>- You|V 'd be surprised.|S Most people|V go for|O the doors.=你實估唔到。大部分人撞嘅係車門。
B>V Is|S the *mileage*|C *unlimited*?=里數冇上限？
A>- Yes.|V Drive|M as far as you like.|V Just bring|O it|A back|C full.=對。想揸幾遠都得，還車嗰陣加滿油就得喇。`,
        w: [['excess', 22, ['自己要先俾嘅錢', '多出嚟嘅行李', '超速罰款'], 'you pay the first $900', '下面有解釋：出事時你先俾嘅嗰一筆。'], ['mileage', 14, ['行車里數', '一英里嘅路', '車嘅年份'], 'Drive as far as you like', 'mile（英里）＋ age：總共走咗幾多里。'], ['unlimited', 27, ['冇上限嘅', '好有限嘅', '自動嘅'], 'as far as you like', 'un（冇）＋ limit（上限）：想揸幾遠都得。']],
        q: [['撞壞車門要俾幾多？（冇買額外保障）', '最多九百元', '唔使俾', '全部自己俾', 4], ['買咗額外保障，仲有乜嘢唔包？', '車呔同擋風玻璃', '車門', '全部都包', 6], ['還車嗰陣要點樣？', '加滿油', '洗乾淨車', '換車呔', 10]] },
      { k: 'gov', t: '超速罰款信', from: 'COUNTY TRAFFIC OFFICE', head: 'Notice of a Speeding Fine', pic: 'cam car', b: `
- Dear Driver,=司機：
S Your car|V was photographed|A on Mill Road|M at 07.42 on 6 May.=你嘅車喺五月六日朝早七時四十二分，喺 Mill Road 俾影低。
S It|V was travelling|M at 61 km/h|A in a 40 km/h *zone*.=當時車速六十一公里，而該區限速四十公里。

S You|V must pay|O a fine of $180|M within 28 days.=你一定要喺二十八日內繳交罰款一百八十元。
M If you pay within 14 days,|S the amount|V is *halved*.=十四日內繳交，金額減半。
M If you were not the driver,|V tell|I us|O who was.=如果當時唔係你駕駛，請話俾我哋知係邊個。

V Do not ignore|O this letter.=唔好唔理呢封信。
M The moment the 28 days are over,|S the fine|V goes up|M to $270.=二十八日一過，罰款就會增加到二百七十元。
M Under no circumstances|V should|S you|V send|O cash|M by post.=無論任何情況，都唔應該郵寄現金。
S You|V have|O the right|N to *challenge* the fine in court.=你有權喺法庭上質疑呢筆罰款。`,
        w: [['zone', 5, ['區域', '時間', '車款'], 'on Mill Road|in a 40 km/h', '前面有 in a：喺一個限速四十嘅地方。'], ['halved', 35, ['減半', '加倍', '取消'], 'If you pay within 14 days', 'half（一半）變成動作：變成一半。'], ['challenge', 8, ['提出反對', '參加比賽', '支付'], 'in court', '喺法庭上做嘅：講罰款唔啱。']],
        q: [['十日之內俾，要俾幾多？', '九十元', '一百八十元', '二百七十元', 4], ['當時唔係你揸車，點樣做？', '話俾佢哋知係邊個', '唔使理會', '寄現金', 5], ['過咗二十八日會點樣？', '罰款增加', '罰款取消', '即刻坐牢', 7]] },
      { k: 'bio', t: '安全帶工程師', from: 'PEOPLE WHO SAVED US', head: 'Nils Bohlin', sub: '1920–2002 · Engineer', pic: 'beltman', cells: [['1920', 'born in Sweden'], ['1958', 'joins Volvo'], ['1959', 'the three-point belt'], ['2002', 'a million lives later']], b: `
M Before he worked on cars,|S Nils Bohlin|V designed|O seats|D that threw pilots out of planes.=研究車之前，Nils Bohlin 設計戰機嘅彈射座椅。
M In the 1950s,|S most car belts|V crossed|O only the stomach.=五十年代，大部分車嘅安全帶只橫過肚。
M In a crash,|S they|V could *do more harm than good*.=撞車嗰陣，佢哋可能弊多過利。

S Bohlin|V wanted|O something|D that a driver could *fasten* with one hand.=Bohlin 佢想要一條司機用一隻手就扣得到嘅帶。
S His answer|V was|C a belt|D across the chest and the hips.=佢嘅答案，係一條橫過胸口同腰部嘅帶。
S It|V held|O the strong parts of the body,|D not the soft ones.=佢固定身體強壯嘅部位，唔係柔軟嘅部位。

S His company, Volvo,|V could have kept|O the idea|M for itself.=佢嘅公司富豪本來可以獨佔呢個設計。
M Instead,|S it|V let|O every car maker|V use|O it|M for free.=佢就俾所有車廠免費使用。
S That small click|V is said to have *saved*|O at least a million lives.=聽講嗰一聲細細嘅「噠」，救咗最少一百萬人。`,
        w: [['do more harm than good', 24, ['弊多過利', '做好事', '好有用'], 'In a crash|only the stomach', 'harm 係傷害，good 係好處：傷害比好處多。'], ['fasten', 59, ['扣緊', '加快', '剪斷'], 'with one hand', 'fast 都有「實淨」嘅意思，加 -en：令佢實淨。'], ['saved', 8, ['拯救咗', '儲蓄咗', '保留咗'], 'lives', '後面係 lives（生命）：拯救。']],
        q: [['舊式安全帶有乜嘢問題？', '只橫過肚', '太長', '要兩個人扣', 1], ['新安全帶固定身體邊度？', '胸口同腰', '頸同手', '肚', 4], ['富豪點樣處理呢個設計？', '俾所有車廠免費用', '高價出售', '一直保密', 7]] },
      { k: 'news', t: '過關：全國一齊轉右', head: 'The Morning Sweden Changed Sides', pic: 'dagenh', b: `
M For more than two hundred years,|S Swedes|V drove|A on the left.=二百多年嚟，瑞典人一直靠左行車。
S Their neighbours|V drove|A on the right,|- and|S so many crashes|V happened|A near the borders.=鄰國靠右，所以邊境附近成日發生意外。
M In 1955|S the people|V were asked,|- and|S 83 per cent|V voted|N to *stay as they were*.=1955 年舉行投票，八成三人投票維持唔變。
S The government|V *went ahead* anyway.=政府都係照樣去做。

S The change|V came|M on Sunday, 3 September 1967.=轉變喺 1967 年 9 月 3 日星期日嚟到。
M At 4.50 in the morning,|S every car on the road|V had to stop.=朝早四時五十分，路上每一架車都要停低。
S Drivers|V moved|M slowly|A across to the other side,|- and|V waited.=司機慢慢駛到對面，跟住等。
M At five o'clock|S they|V set off|M again.=五時正，佢哋再次出發。

M On the Monday,|S there|V were|O fewer accidents|M than on a normal Monday.=星期一，意外比平常嘅星期一仲要少。
S Everybody|V was|C *terrified*,|- so|S everybody|V was|C careful.=人人都好驚，所以人人都好小心。
M Within a few years,|S the numbers|V had crept|M back up.=幾年之內，數字又慢慢升返上去。`,
        w: [['stay as they were', 18, ['維持唔變', '留喺屋企', '轉去右邊'], 'The government went ahead anyway', '政府「照樣」去做，即係投票結果係唔想變。'], ['went ahead', 25, ['照樣去做', '行喺前面', '放棄咗'], 'anyway', 'ahead 係向前：唔理反對，繼續做。'], ['terrified', 44, ['非常驚', '非常開心', '非常攰'], 'so everybody was careful', '人人都小心，因為人人都驚。']],
        q: [['點解要由左轉右？', '鄰國靠右，邊境多意外', '人人投票贊成', '新車太貴', 1], ['星期日朝早五時發生乜嘢事？', '車喺另一邊重新開出', '開始投票', '所有車停低', 7], ['星期一嘅意外點解少咗？', '人人都好小心', '冇人揸車', '路變闊咗', 9]] }
    ],
    lk: { t: '路上嘅多義字', tip: ['睇後面跟住乜嘢字', '同一個字，放喺 a car、a light、money 隔籬，意思都唔同。先睇左右兩個字，再翻字典。'], s: [
      ['park', 'pɑːk', 'You cannot {park} here after six.', '六點之後，呢度唔准泊車。', [['n', 'GARDEN', 'an open place with grass and trees', '公園'], ['v', 'CAR', 'to stop a car and leave it', '泊車'], ['n', 'BUSINESS', 'an area with many offices', '商業園區']], 1, 'cannot 後面要一個動作，唔係地方。'],
      ['fine', 'faɪn', 'He got a {fine} for driving too fast.', '佢因為超速俾罰款。', [['a', 'WELL', 'healthy and happy', '好好嘅'], ['a', 'THIN', 'very thin', '幼細嘅'], ['n', 'MONEY', 'money you pay for breaking a rule', '罰款'], ['a', 'WEATHER', 'sunny, not raining', '晴朗嘅']], 2, 'got a 後面要一樣嘢；揸車太快，就要俾錢。'],
      ['light', 'laɪt', 'Wait until the {light} turns green.', '等到轉綠燈。', [['n', 'LAMP', 'a thing that shines', '燈'], ['a', 'NOT HEAVY', 'easy to lift', '輕嘅'], ['a', 'COLOUR', 'not dark', '淺色嘅'], ['v', 'FIRE', 'to make something start to burn', '點火']], 0, '會變綠色嘅：交通燈。'],
      ['exit', 'ˈeksɪt', 'Take the second {exit} at the roundabout.', '喺迴旋處，走第二個出口。', [['n', 'DOOR', 'the door out of a building', '大門出口'], ['v', 'COMPUTER', 'to close a program', '退出程式'], ['n', 'ROAD', 'a road that leaves a bigger one', '分支路口']], 2, '喺迴旋處，唔係喺大廈入面：係一條路。'],
      ['tank', 'tæŋk', 'The {tank} is almost empty; we need petrol.', '油箱差唔多空咗，我哋要加油。', [['n', 'ARMY', 'a heavy army vehicle with a gun', '坦克'], ['n', 'FISH', 'a glass box for fish', '魚缸'], ['n', 'FUEL', 'the part that holds petrol', '油箱']], 2, '後面講 petrol（汽油）：裝油嘅嗰個。'],
      ['turn', 'tɜːn', 'We missed our {turn} and drove into the sea road.', '我哋錯過咗轉彎嘅路口，駛入咗海邊嘅路。', [['v', 'GO ROUND', 'to move in a circle', '轉動'], ['n', 'GAME', 'the time when you can play', '輪到你'], ['v', 'CHANGE', 'to become something else', '變成'], ['n', 'ROAD', 'a place where you leave a road', '轉彎嘅路口']], 3, 'missed our 後面要一樣嘢；喺揸車，就係路口。']] },
    wi: { t: '租嚟嘅車', head: 'The Car That Was Not Ours', from: 'ROAD TRIP BLOG', pic: 'car question', tip: ['每個細字都要有主人', '見到 it、them、this，即刻回頭搵。one、so 都係代替：one 代替一樣嘢，so 代替一件事。'], b: `
We rented a small white car from a man called Ivo.=我哋向一個叫 Ivo 嘅人租咗一架白色車仔。
{He} gave us two keys and a map with coffee on it.=佢俾咗兩條車匙我哋同一張沾咗咖啡嘅地圖。

At lunch we left the car outside a bakery.=午飯時，我哋將車停喺麵包舖頭出面。
When we came out, three white cars were standing there, and {they} all looked the same.=出嚟嗰陣，嗰度有三架白色嘅車，睇嚟全部一樣。
My wife tried the key, and the first {one} opened.=太太試吓條車匙，第一架開到。

We drove for an hour before I found a baby's shoe under my seat.=開咗一個鐘，我先喺座位下面搵到一隻BB鞋。
{It} was pink, and we have no children.=佢係粉紅色嘅，而我哋冇細路。
We turned round, and {this} was the best decision of the day.=我哋掉頭返去，呢個係當日最好嘅決定。
A young mother was waiting with Ivo and a cake. "Keep driving safely," she said. We did {so}.=一個後生媽媽同 Ivo 攞住蛋糕等緊。「繼續小心揸車。」佢話。我哋照做喇。`,
      s: [[['a man called Ivo', 'a small white car', 'We'], 'he 係一個男人：Ivo。'], [['three white cars', 'two keys', 'a bakery'], '睇嚟都一樣、停喺出面嘅：三架車。'], [['white cars', 'the key', 'My wife'], 'one 代替「一架車」：the first white car。'], [["a baby's shoe", 'my seat', 'an hour'], '粉紅色，而且係細路嘅：嗰隻鞋。'], [['We turned round', 'we have no children', 'We drove for an hour'], 'this 指啱啱做嘅成件事：掉頭返去。'], [['Keep driving safely', 'waiting with Ivo', 'the best decision'], 'did so ＝照做咗，做頭先嗰句講嘅事。']] },
    bu: { t: '車呔爆咗', head: 'How to Change a Tyre', from: 'ROAD CARE', pic: 'car mpfix', tip: ['步驟有先後', 'First、Next、Once、Finally 講出先後。見到 the spare wheel，就要搵佢第一次出現嘅嗰句。'], b: `
You hear a bang, and the car starts to shake.=你聽到「砰」一聲，車開始震。
First, slow down and pull over to a safe, flat place.=首先，慢落嚟，靠邊停喺安全平坦嘅地方。
Once you have stopped, turn on your warning lights.=停好之後，開死火燈。
Now look in the boot, where you will find a spare wheel and a jack.=而家打開車尾箱，入面有後備車呔同千斤頂。
Use the jack to lift the car until the old wheel is off the ground.=用千斤頂升起車，直到舊車呔離地。
Take that wheel off and put the spare one on.=拆下嗰個車呔，裝上後備嘅。
Finally, lower the car and drive slowly to the nearest garage.=最後，放低車，慢慢駛去最近嘅車房。`,
      x: ['Red cars are more expensive to insure.=紅色車嘅保險比較貴。', 'My uncle has driven a taxi for thirty years.=我舅父開咗三十年的士。', 'Petrol went up again last week.=油價上星期又升咗。'],
      s: [['First', 'First 係第一步：架車仲行緊，要停咗先。', [4, -1]], ['Once you have stopped', '「停好之後」：上一句先啱啱叫你停。', [5, -2]], ['Now', '安全咗，先去攞工具。', [5, -3]], ['the jack', 'the jack 係上一句啱啱搵到嘅千斤頂。', [6, -1]], ['that wheel', 'that wheel 係啱啱離地嘅舊車呔。', [-2, -3]], ['Finally', 'Finally 係最後一步。', [-1, -2]]] },
    wd: [
      { n: '車嘅零件', w: ['steering wheel|O|方向盤|Keep both hands on the steering wheel.|雙手要放喺方向盤上。', 'windscreen|O|擋風玻璃|A stone hit the windscreen.|一嚿石頭打中擋風玻璃。', 'bonnet|O|車頭蓋|Smoke came out of the bonnet.|車頭蓋冒煙。', 'indicator|O|轉彎嘅燈號|Your left indicator is broken.|你左邊嘅燈號壞咗。', 'dashboard|O|儀表板|A red light came on the dashboard.|儀表板亮起紅燈。', 'headlight|S|車頭燈|One headlight is not working.|有一盞車頭燈壞咗。', 'number plate|O|車牌|Write down the number plate.|記低車牌號碼。', 'bumper|O|防撞桿|He scratched the back bumper.|佢刮花咗車尾嘅防撞桿。'] },
      { n: '路上見到嘅', w: ['roundabout|O|迴旋處|Go straight at the roundabout.|喺迴旋處直去。', 'junction|O|路口|Turn left at the next junction.|下一個路口左轉。', 'toll|O|過路費|The bridge has a toll.|過呢條橋要俾費。', 'pedestrian|S|行人|Pedestrians have the right to cross first.|行人可以先過馬路。', 'detour|O|繞路|We took a long detour.|我哋繞咗好遠嘅路。', 'speed limit|O|車速限制|The speed limit is 50 here.|呢度限速五十。', 'kerb|O|行人路嘅邊緣|The wheel hit the kerb.|車輪撞到行人路邊緣。', 'dead end|O|死路|This street is a dead end.|呢條街係死路。'] },
      { n: '揸車嘅動作', w: ['accelerate|V|加速|Do not accelerate on a bend.|轉彎時唔好加速。', 'reverse|V|倒車|I hate to reverse into a small space.|我好驚倒車入窄嘅車位。', 'give way|V|俾路|Give way to buses.|俾巴士先走。', 'overtake|V|超車|Never overtake on a bridge.|橋上唔可以超車。', 'swerve|V|急轉避開|I had to swerve to miss a dog.|我要急轉避開一隻狗。', 'pull over|V|靠邊泊車|The police told him to pull over.|警察叫佢靠邊泊車。', 'skid|V|打滑|Cars skid on ice.|車喺冰上會打滑。', 'honk|V|撳響號|Why did he honk at us?|佢點解向我哋撳響號？'] },
      { n: '租車同出事', w: ['rental|O|租用|The rental is $40 a day.|租金每日四十元。', 'mileage|O|行車里數|What is the mileage of this car?|呢架車走咗幾多里？', 'flat tyre|O|爆胎|We had a flat tyre in the desert.|我哋喺沙漠爆胎。', 'dent|O|凹痕|There is a dent in the door.|車門有一處凹痕。', 'collision|S|碰撞|The collision closed the road.|嗰次碰撞令道路封閉。', 'tow truck|O|拖車|We waited an hour for a tow truck.|我哋等拖車等咗一個鐘。', 'rush hour|M|繁忙時間|Avoid the tunnel in rush hour.|繁忙時間唔好走隧道。', 'jump-start|V|搭線啟動|Can you jump-start my car?|可唔可以幫我搭線開車？'] }
    ]
  });

  /* ═════ 第 69 站 移居 ═════ */
  S(69, {
    st: { n: '移居', can: '睇得明簽證信、入境表格同政府通知，知道要交乜嘢、邊日之前要走。', st: [73], art: 's69',
      more: ['一個字幾個意思，查字典揀對嗰一個', '見到 they、such、so，知道指住乜嘢', '六張散開嘅紙條，砌返一段文字'] },
    tr: { n: '一串名詞', idea: '官方文件鍾意將幾個名詞排成一串，最後一個先係主角，前面嘅都係形容佢。visa application fee：係一筆 fee（費用），乜嘢費用？申請簽證嘅。',
      ex: ['Please bring your *bank account details* so that we can pay you.', '最後係 details（資料）。乜嘢資料？銀行戶口嘅。', 'so that we can pay you'],
      l: [
        { n: '櫃枱同告示', s: [
          ['The *passport control queue* is long tonight; it may take an hour to get through.', '今晚檢查護照嘅人龍好長，可能要一個鐘先過得到。', ['檢查護照嘅人龍', '護照嘅照片', '控制人龍嘅職員'], 'is long tonight', '最後係 queue：係一條人龍。'],
          ['Stand behind the line until an *immigration officer* calls you.', '企喺線後面，等入境處職員叫你。', ['入境處職員', '入境處大樓', '移民嘅朋友'], 'calls you', '最後係 officer：係一個人，會叫你。'],
          ['Put your bag on the belt at the *security check area*.', '喺安檢區，將袋放上輸送帶。', ['安檢嘅地方', '保安嘅支票', '安全帶'], 'at the', '最後係 area：係一個地方。'],
          ['The *lost property office* found my umbrella in a day.', '失物認領處一日就搵到我嘅遮。', ['失物認領處', '唔見咗嘅辦公室', '賣樓嘅公司'], 'found my umbrella', '最後係 office；property 係財物。'],
          ['You pay for the bus at the *ticket machine*, not to the driver.', '車費喺售票機俾，唔係俾司機。', ['售票嘅機器', '機器嘅票', '驗票嘅人'], 'not to the driver', '最後係 machine：係一部機器。'],
          ['Follow the signs to the *baggage collection hall* and wait for your case.', '跟住指示牌去提取行李大堂，等你嘅行李箱。', ['攞行李嘅大堂', '一套行李箱', '收集大堂'], 'wait for your case', '最後係 hall：去嗰度攞行李。']] },
        { n: '表格同信件', s: [
          ['The *visa application fee* is $150, and it is not refundable.', '簽證申請費係一百五十元，唔可以退款。', ['申請簽證嘅費用', '免費嘅簽證', '申請表'], 'is $150', '最後係 fee：係一筆錢。'],
          ['Write the *passport expiry date*: day, month, year.', '寫上護照到期日：日、月、年。', ['護照嘅到期日', '攞護照嘅日子', '過期嘅護照'], 'day, month, year', '最後係 date：係一個日期。'],
          ['Fill in this *address change form* if you move house.', '如果搬屋，請填呢張更改地址嘅表格。', ['更改地址嘅表格', '搬屋嘅費用', '新嘅地址'], 'Fill in|if you move house', '最後係 form：要填嘅表格。'],
          ['We need a *criminal record check* to show that you have never broken the law.', '我哋需要無犯罪紀錄證明，證明你從來冇犯法。', ['查犯罪紀錄', '罪犯嘅唱片', '警察嘅支票'], 'never broken the law', '最後係 check：查一查有冇犯過法。'],
          ['Your *residence permit card* has your photo on the front.', '你嘅居留證正面有你嘅照片。', ['居留許可證', '酒店嘅房卡', '生日卡'], 'has your photo on the front', '最後係 card：准許你居住嘅卡。'],
          ['Keep the *payment confirmation email*; you may need to print it.', '留住俾錢確認電郵，可能要印出嚟。', ['確認俾錢嘅電郵', '用電郵俾錢', '欠款通知'], 'print it', '最後係 email：確認你已經俾錢。']] }] },
    tx: [
      { k: 'visa', t: '簽證批咗', from: 'BORDER AND VISA SERVICE', head: 'Notice of Visa Grant', seal: 'GRANTED', fa: 'f1', cells: [['Name', 'LAM, Siu Wai'], ['Visa type', 'Work, 2 years'], ['Entries', 'Multiple'], ['Must arrive by', '30 June 2027']], b: `
- Dear Ms Lam,=林女士：
S Your application for a work visa|V has been *granted*.=你嘅工作簽證申請已經批咗。
S You|V do not need|O a label|A in your passport.=你嘅護照上唔需要貼簽證。
S Your details|V are kept|A in our system.=你嘅資料保存喺我哋嘅系統入面。

S You|V may enter and leave|O the country|M *as often as you like*|M until the visa ends.=簽證到期之前，你可以自由出入境，次數唔限。
S You|V may not work|M for any other *employer*|M without telling us first.=未通知我哋之前，你唔可以替其他僱主工作。
S You|V must have|O your address|C updated|M within 14 days of moving.=搬屋之後十四日內，一定要更新地址。

V Please carry|O a copy of this letter|M when you travel,|- so as not to|V be delayed|A at the airport.=旅行時請帶備呢封信嘅副本，以免喺機場受阻。`,
        w: [['granted', 46, ['得到批准', '俾拒絕', '已經遺失'], 'You may enter', '下面講可以入境，所以係「批准咗」。'], ['as often as you like', 28, ['次數唔限', '只限一次', '每星期一次'], 'until the visa ends', 'often 係成日：你想幾多次都可以。'], ['employer', 48, ['僱主', '員工', '遊客'], 'work', 'employ（僱用）＋ er：請你工作嘅人。']],
        q: [['護照上會唔會有簽證貼紙？', '冇，資料喺系統入面', '有，要自己貼', '到機場先貼', 2], ['想替另一間公司工作，要點樣？', '先通知佢哋', '隨時可以', '重新拍照', 5], ['搬屋之後要做乜嘢？', '十四日內更新地址', '即刻離境', '乜嘢都唔使做', 6]] },
      { k: 'talk', t: '喺入境櫃枱', av: 'guard', pic: 'pport stamp', vo: 'mf', b: `
A>- Next, please.|S What|V 's|C the purpose of your visit?=下一位。你嚟呢度嘅目的係乜嘢？
B>- Holiday.|- And|S my sister's wedding.=度假，仲有我姐姐嘅婚禮。
A>M How long|V are|S you|V staying?=你會留幾耐？
B>- Twelve days.|S I|V fly|C home|M on the 20th.=十二天，二十號飛返屋企。
A>O Where|V will|S you|V be staying?=你會住喺邊度？
B>A With my sister.|S Here|V is|O her address.=住喺姐姐屋企。呢個係佢嘅地址。
A>V Do|S you|V have|O anything to *declare*?|- Meat, fruit, plants?=有冇嘢要申報？肉類、水果、植物？
B>- Only|O a *homemade* cake.=得一個自家製蛋糕。
A>V Is|S there|O any meat|A in it?=入面有冇肉？
B>- It|V 's|C a wedding cake.|- I hope not!=嗰個係結婚蛋糕，希望冇啦！
A>V Look|A at the camera,|- please.|- And|O your right hand|A on the glass.=請望住鏡頭。右手放喺玻璃上。
A>- All done.|V *Enjoy your stay*.=好喇，祝你旅途愉快。`,
        w: [['declare', 46, ['申報', '宣戰', '購買'], 'Meat, fruit, plants', '過關嗰陣問你有冇帶呢啲：要主動講出嚟。'], ['homemade', 7, ['自己屋企做嘅', '蓋屋嘅', '工廠做嘅'], 'cake', 'home（屋企）＋ made（做）。'], ['Enjoy your stay', 10, ['祝你玩得開心', '你唔准逗留', '你要留低嚟'], 'All done', '辦完咗，講一句客氣話。']],
        q: [['呢個人嚟做乜嘢？', '度假同參加婚禮', '工作', '讀書', 1], ['會住喺邊度？', '姐姐屋企', '酒店', '機場', 5], ['蛋糕有乜嘢問題要查？', '入面有冇肉', '有冇寫名字', '夠唔夠大', 8]] },
      { k: 'mail', t: '俾新同事嘅安頓清單', from: 'Priya, People Team', sub: 'Your first two weeks here', b: `
- Dear Wai,=阿慧：
S We|V are|C so glad|D that you are joining us.|V Here is|O a short list|M for your first days.=好開心你加入我哋。呢個係你頭幾日嘅清單。

M On day one,|V get|O a local phone number.|S You|V can't open|O a bank account|M without one.=第一日，辦一個本地電話號碼。冇佢，就開唔到銀行戶口。
M In the first week,|V have|O your *fingerprints*|C taken|A at the City Office.=第一個星期，去市政廳打指模。
V Take|O your passport and two photos.|S They|V open|M at 9;|S the queue|V starts|M at 7.=帶護照同兩張照片。佢哋九點開門，人龍七點就開始。

S Your flat|V is|C *furnished*,|- so|S you|V only need|O sheets and a *kettle*.=你嘅屋有傢俬，所以你只需要牀單同熱水壺。
M As far as schools are concerned,|S our colleague Tom|V knows|O everything.=講到學校，同事 Tom 乜嘢都知。

S The third week|V is|C often the hardest.|M If you feel homesick,|S that|V is|C normal.=第三個星期通常最唔開心。如果掛住屋企，好正常。
V Knock|A on my door.|S I|V have|O tea.=嚟敲我嘅門，我有茶。
- Priya=Priya`,
        w: [['fingerprints', 32, ['指模', '手套', '指甲油'], 'have your|taken at the City Office', 'finger 係手指，print 係印：手指印。'], ['furnished', 24, ['有傢俬嘅', '吉嘅', '燒過嘅'], 'you only need sheets', '只差牀單同水壺，即係傢俬都齊咗。'], ['kettle', 32, ['熱水壺', '貓仔', '瞓牀'], 'I have tea', '想飲茶，要有呢樣先。']],
        q: [['點解要先辦電話號碼？', '冇就開唔到戶口', '方便叫外賣', '公司規定', 2], ['最好幾點去市政廳？', '七點左右就去排隊', '中午', '閂門前', 4], ['第三個星期覺得唔開心點算？', '搵 Priya 飲茶', '即刻返鄉下', '唔好話俾人知', 8]] },
      { k: 'wiki', t: '冇國家嘅人嘅護照', from: 'OPEN PAGES', head: 'Nansen Passport', sub: 'A paper for people without a country', pic: 'nansen', box: [['First used', '1922'], ['Named after', 'Fridtjof Nansen'], ['Given to', 'about 450,000 people'], ['Ended', '1938']], heads: ['Why it was needed', 'What it did', 'Who carried one'], b: `
M After the First World War,|S hundreds of thousands of people|V had lost|O not only their homes but their *nationality*.=第一次世界大戰之後，數十萬人唔止失去家園，都失去國籍。
S They|V were|C *stateless*:|S no country|V would give|O them|O a passport.=佢哋冇國籍：冇國家願意發護照俾佢哋。
M Without papers,|S they|V could not cross|O a border|N to find work.=冇文件，佢哋唔可以越過邊境搵工作。

S Fridtjof Nansen, a Norwegian explorer,|V asked|O governments|N to accept a new paper.=挪威探險家南森，請各國政府承認一種新文件。
S It|V did not give|O anyone|O a country,|- but|S it|V *let*|O them|V travel.=佢唔會俾人一個國家，但可以俾佢哋旅行。
S More than fifty governments|V agreed|N to accept it.=超過五十個政府同意承認佢。

S The painter Marc Chagall|V had|O one,|- and so did|S the composer Igor Stravinsky.=畫家夏加爾有一本，作曲家史特拉汶斯基都有。
S Most of the others|V were|C farmers, cooks, drivers and children.=其餘大部分係農夫、廚師、司機同細路。`,
        w: [['nationality', 57, ['國籍', '全國', '天然'], 'no country would give them a passport', 'nation 係國家：屬於邊一個國家。'], ['stateless', 14, ['冇國籍嘅', '冇屋嘅', '冇錢嘅'], 'no country would give them a passport', 'state（國家）＋ less（冇）。'], ['let', 26, ['俾', '出租', '阻止'], 'them travel', 'let ＋人＋動作：俾佢哋旅行。']],
        q: [['佢哋點解攞唔到護照？', '冇國家承認佢哋', '冇錢', '唔會寫字', 1], ['呢種文件可以做乜嘢？', '出國旅行、搵工作', '得到新國籍', '免費搭船', 4], ['下面邊個人有呢種護照？', '夏加爾', '南森嘅太太', '五十個總理', 6]] },
      { k: 'gov', t: '過關：仲欠三份文件', from: 'BORDER AND VISA SERVICE', head: 'We Need More Information', pic: 'pport question', b: `
- Dear Applicant,=申請人：
S We|V cannot make|O a decision on your family visa|M yet.=我哋暫時未可以決定批唔批出你嘅家庭簽證。
S The following papers|V are|C missing or not clear.=以下文件欠缺或者唔清楚。

- 1.|S Your child's *birth certificate*.|S The copy|V you sent|V is cut off|A at the bottom.=一、你細路嘅出世證明。你寄嚟嘅副本，底部俾人切咗。
- 2.|O Proof|D that you have lived at the same address for a year,|- such as|O bills or a rental contract.=二、證明你喺同一地址住滿一年嘅文件，例如單或者租約。
- 3.|O A *translation*|D of any paper that is not in English,|C signed by the translator.=三、非英文文件嘅翻譯本，要有譯者簽名。

V Please have|O them|C ready|- and|V upload|O them|M by 5 p.m. on 12 March.=請準備好，喺三月十二日下晝五時之前上載。
M If we do not hear from you,|S your application|V will be refused,|- and|S the fee|V will not be returned.=如果收唔到你嘅回覆，申請會俾拒絕，費用都唔會退返。
V Do not book|O flights|M until you have our *final* decision.=收到我哋嘅最後決定之前，唔好訂機票。`,
        w: [['birth certificate', 69, ['出世證明', '生日蛋糕', '畢業證書'], "Your child's", '最後係 certificate（證明）：乜嘢證明？出世。'], ['translation', 14, ['翻譯本', '交通工具', '簽名'], 'not in English', '唔係英文嘅文件，就要有呢樣嘢。'], ['final', 27, ['最後嘅', '第一個', '免費嘅'], 'yet', '前面講「暫時未決定」（yet），等到最後嗰個決定。']],
        q: [['出世證明有乜嘢問題？', '副本底部俾人切咗', '冇簽名', '寫錯名字', 3], ['三月十二日之前冇回覆會點樣？', '申請俾拒，都唔退錢', '可以遲一個月', '會打電話提醒', 7], ['而家應唔應該訂機票？', '唔應該，等最後決定', '應該，快啲訂', '訂咗再話俾佢哋知', 8]] }
    ],
    lk: { t: '表格上嘅多義字', tip: ['指路字下面仲有解釋', '指路字只係門牌，最後都係要讀嗰句英文解釋，再放返句子入面試一次：通順，就係佢。'], s: [
      ['state', 'steɪt', 'Please {state} the reason for your visit.', '請說明你嚟訪嘅原因。', [['n', 'CONDITION', 'how good or bad something is', '狀況'], ['n', 'COUNTRY', 'a country and its government', '國家'], ['v', 'SAY', 'to say or write clearly', '清楚說明']], 2, 'Please 後面要一個動作：說明原因。'],
      ['issue', 'ˈɪʃuː', 'The office will {issue} your card in ten days.', '辦事處會喺十日內發出你嘅卡。', [['n', 'PROBLEM', 'something people worry about', '問題'], ['v', 'GIVE', 'to give someone an official paper', '發出'], ['n', 'MAGAZINE', 'one number of a magazine', '一期雜誌']], 1, 'will 後面要動作；對象係一張卡。'],
      ['subject', 'ˈsʌbdʒɪkt', 'Write your case number in the {subject} of the email.', '喺電郵標題寫上檔案編號。', [['n', 'SCHOOL', 'something you study', '學科'], ['n', 'EMAIL', 'the line that says what it is about', '標題'], ['n', 'GRAMMAR', 'the doer in a sentence', '主語']], 1, 'of the email：電郵嘅嗰一行。'],
      ['stamp', 'stæmp', 'The officer put a {stamp} in my passport.', '職員喺我嘅護照上蓋咗印。', [['n', 'POST', 'a small paper you stick on a letter', '郵票'], ['v', 'FOOT', 'to put your foot down hard', '踩腳'], ['n', 'MARK', 'an official mark made with ink', '印章']], 2, '職員蓋喺護照上嘅：一個印。'],
      ['minor', 'ˈmaɪnə', 'A {minor} cannot travel without a letter from a parent.', '未成年嘅人，冇家長信唔可以出行。', [['a', 'SMALL', 'not very important', '輕微嘅'], ['n', 'PERSON', 'someone under 18', '未成年人'], ['a', 'MUSIC', 'a scale that often sounds sad', '細調嘅']], 1, 'A 後面係一個會旅行、有家長嘅人。'],
      ['table', 'ˈteɪbl', 'See the {table} on page 2 for the fees.', '費用請睇第二頁嘅列表。', [['n', 'FURNITURE', 'a flat top with legs', '枱'], ['v', 'MEETING', 'to ask a meeting to discuss something', '提出議案'], ['n', 'LIST', 'facts in rows and columns', '列表']], 2, '喺第二頁、寫住費用：一個表。']] },
    wi: { t: '搬屋嘅箱', head: 'Eleven Boxes', from: 'NEW IN TOWN', pic: 'box home', tip: ['such、so、the same 都要有主人', 'such 係「呢類」，do so 係「咁樣做」，the latter 係「後面嗰個」，the former 係「前面嗰個」。'], b: `
When we moved, we were allowed only eleven boxes.=我哋移居嗰陣，只准帶十一個箱。
My husband packed books, and I packed plates.=老公收拾書，我收拾碟。
The former arrived safely; {the latter} did not.=前者安全到達，後者冇。

Nine of the boxes came in May.=九個箱喺五月到咗。
The other {two} are still somewhere at sea.=另外兩個仲喺海上某處。
The company told us to fill in a claim form, and we {did so} three times.=公司叫我哋填索償表，我哋填咗三次。

In June a neighbour rang our bell with six old plates.=六月，一位鄰居帶住六隻舊碟嚟撳門鈴。
{She} had heard about our boxes from the postman.=佢由郵差嗰度聽講咗我哋嘅箱。
"I was new here once," she said. "People told me I would stop feeling lost. {They} were right."=「我都曾經係新嚟嘅，」佢話，「人哋話俾我知，慢慢就唔會覺得迷失。佢哋話得對。」
The plates do not match, but I would not change {them} for new ones.=嗰啲碟唔成一套，但係俾新嘅我都唔換。`,
      s: [[['plates', 'books', 'boxes'], 'the latter 係「後面嗰個」：書喺前，碟喺後。'], [['boxes', 'plates', 'books'], 'two 係省咗字：the other two boxes。'], [['fill in a claim form', 'came in May', 'told us'], 'did so：照做咗，做嘅係「填表」。'], [['a neighbour', 'The company', 'My husband'], 'she 係一個女人：撳門鈴嘅鄰居。'], [['People', 'our boxes', 'six old plates'], 'they 係話俾佢知嗰句話嘅人。'], [['The plates', 'our boxes', 'People'], '唔肯換走嘅嘢：嗰啲碟。']] },
    bu: { t: '第一個冬天', head: 'My First Winter', from: 'LETTERS FROM AWAY', pic: 'snow home', tip: ['however 轉彎，such 搵例子', 'However 前面同後面相反。such a mistake：上一句一定啱啱講咗一個錯。'], b: `
I moved from Hong Kong to a small town in the north in October.=十月，我由香港搬去北部一個小鎮。
Everyone there told me to buy proper boots.=嗰度人人都叫我買對似樣嘅靴。
However, I thought my old running shoes were good enough.=不過，我覺得舊跑鞋已經夠好。
Such mistakes are only made once.=呢種錯，一世只會犯一次。
On the first icy morning, I fell three times before the bus stop.=第一個結冰嘅朝早，仲未行到巴士站，我已經跌咗三次。
The third time, the bus driver got out and helped me up.=第三次，巴士司機落車扶我起嚟。
The next day a pair of boots was waiting on his front seat, in my size.=第二日，佢嘅前排座位放咗一對靴，啱啱好係我嘅尺碼。`,
      x: ['Running shoes come in many colours.=跑鞋有好多顏色。', 'The north also has very good cheese.=北部嘅芝士都好好食。', 'Buses are free for people over seventy.=七十歲以上嘅人搭巴士免費。'],
      s: [['there', 'there 就係上一句嘅小鎮。', [3, -1]], ['However', '人人都咁樣講，但係我唔聽：however 轉彎。', [5, -2]], ['Such mistakes', 'such mistakes：上一句正係一個錯。', [6, -3]], ['On the first icy morning', '講完「犯錯」，就話出件事經過。', [6, -1]], ['The third time', '上一句講跌咗三次。', [6, -3]], ['his front seat', 'his 係巴士司機；第二日，所以喺最後。', [-1, -2]]] },
    wd: [
      { n: '過關', w: ['immigration|O|入境處；移民|Immigration was quick today.|今日過入境處好快。', 'customs|O|海關|Customs opened my bag.|海關打開咗我嘅袋。', 'arrival card|O|入境卡|Fill in the arrival card on the plane.|喺飛機上填好入境卡。', 'fingerprint|O|指模|They took my fingerprints.|佢哋替我打指模。', 'itinerary|O|行程表|Print your itinerary.|將行程表列印出嚟。', 'no entry|M|唔准入去|The sign says no entry.|牌上寫住唔准入去。', 'transit|M|轉機；過境|We spent six hours in transit.|我哋轉機等咗六個鐘。', 'checkpoint|A|檢查站|Stop at the next checkpoint.|喺下一個檢查站停低。'] },
      { n: '申請簽證', w: ['applicant|S|申請人|Each applicant needs two photos.|每位申請人要交兩張照片。', 'consulate|S|領事館|The consulate is closed on Friday.|領事館星期五休息。', 'nationality|O|國籍|What is your nationality?|你係乜嘢國籍？', 'birth certificate|O|出世證明|I lost my birth certificate.|我遺失咗出世證明。', 'expiry date|O|到期日|Check the expiry date.|查一查到期日。', 'overstay|V|逾期居留|Do not overstay your visa.|唔好逾期居留。', 'dependant|S|受養人|She came as my dependant.|佢以我受養人嘅身份嚟。', 'grant|V|批出|They may grant you a visa.|佢哋可能會批出簽證俾你。'] },
      { n: '安頓落嚟', w: ['homesick|C|掛住屋企嘅|I felt homesick at New Year.|新年嗰陣我好掛住屋企。', 'culture shock|O|文化衝擊|Culture shock is normal.|文化衝擊好正常。', 'newcomer|S|新嚟嘅人|The club welcomes newcomers.|個城市歡迎新嚟嘅人。', 'relocate|V|搬遷|The company will relocate us.|公司會安排我哋搬遷。', 'furnished|C|有傢俬嘅|We rented a furnished flat.|我哋租咗一個有傢俬嘅單位。', 'kettle|O|熱水壺|Put the kettle on.|煲壺水啦。', 'settler|S|移居者|The first settlers built this road.|最早嘅移居者建咗呢條路。', 'adjust|V|適應|It takes time to adjust.|適應要時間。'] },
      { n: '文件上嘅動作', w: ['certify|V|證明屬實|A lawyer must certify the copy.|副本要由律師證明屬實。', 'enclose|V|隨信附上|I enclose two photos.|隨信附上兩張照片。', 'deport|V|驅逐出境|They can deport you for this.|佢哋可以因為咁遞解你出境。', 'waive|V|豁免|They agreed to waive the fee.|佢哋同意豁免費用。', 'reapply|V|重新申請|You can reapply after six months.|六個月後可以重新申請。', 'resubmit|V|再次提交|Please resubmit the form.|請再次提交表格。', 'notify|V|通知|Notify us if you move.|搬屋請通知我哋。', 'comply|V|遵守|You must comply with the rules.|你一定要遵守規則。'] }
    ]
  });

  /* ═════ 第 70 站 照顧 ═════ */
  S(70, {
    st: { n: '照顧', can: '睇得明保母字條、獸醫單張同育兒文章：點樣照顧細路同寵物。', st: [74], art: 's70',
      more: ['一個字幾個意思，查字典揀對嗰一個', '見到 it、one、both，知道指住乜嘢', '六張散開嘅紙條，砌返一段文字'] },
    tr: { n: '細細嘅尾', idea: '有啲字尾係講「細細」：-let 同 -ling（piglet 細豬、duckling 細鴨）。對細路講嘢，又鍾意加 -y、-ie：tummy 係肚，doggy 係狗狗。',
      ex: ['The farm has a pig with nine pink *piglets*.', 'pig ＋ let：細細嘅豬，就係豬寶寶。', 'a pig with nine'],
      l: [
        { n: '-let 同 -ling', s: [
          ['Five yellow *ducklings* swam in a line behind their mother.', '五隻黃色細鴨排成一行，跟住媽媽游水。', ['細鴨', '大白鵝', '釣魚嘅人'], 'behind their mother', 'duck ＋ ling：細鴨。'],
          ['The hospital gave us a *booklet*, only eight pages long.', '醫院俾我哋一本細冊子，得八頁。', ['細冊子', '百科全書', '書櫃'], 'only eight pages', 'book ＋ let：薄薄嘅細書。'],
          ['Tiny *droplets* of milk were still on her chin.', '佢嘅下巴仲有少少細奶滴。', ['細水滴', '奶樽', '傷口'], 'Tiny', 'drop（滴）＋ let：好細嘅一滴。'],
          ['An *owlet* fell from the nest, so we called the bird centre.', '一隻貓仔頭鷹由巢入面跌落嚟，我哋打電話俾雀仔中心。', ['貓仔頭鷹', '老鷹蛋', '一根羽毛'], 'fell from the nest', 'owl ＋ let：貓頭鷹寶寶。'],
          ['We planted a *seedling* no taller than my finger.', '我哋種咗一棵細苗，唔比我嘅手指高。', ['細苗', '大樹', '花樽'], 'no taller than my finger', 'seed（種子）＋ ling：啱啱長出嚟嘅細苗。'],
          ['A *streamlet* ran through the garden, thin enough to step over.', '一條細溪流過花園，窄得一步就跨過。', ['細溪', '大河', '火車路'], 'thin enough to step over', 'stream（溪）＋ let：好窄嘅溪。']] },
        { n: '對細路講嘢：-y、-ie', s: [
          ['My *tummy* hurts. I ate too much cake.', '我肚肚痛，食咗太多蛋糕。', ['肚', '牙', '玩具'], 'I ate too much cake', '食太多，痛嘅係邊度？'],
          ['He will not sleep without his old blue *blankie*.', '冇嗰張藍色舊毛毯，佢唔肯瞓。', ['細毛毯', '哥哥', '空白嘅紙'], 'will not sleep without', 'blanket 剪短，加 -ie：細毛毯。'],
          ['Look, a *doggy*! Can I touch it?', '睇，狗狗！我可唔可以摸佢？', ['狗狗', '洋娃娃', '雪糕'], 'Can I touch it', 'dog 加 -y，係細路嘅叫法。'],
          ['Say "*nighty-night*" to Grandma and close your eyes.', '跟婆婆講晚安，閉上眼。', ['晚安', '早安', '多謝'], 'close your eyes', 'night 加 -y，講兩次：哄細路瞓覺。'],
          ['She has learned to use the *potty*, so no more nappies!', '佢學識用便盆咗，以後唔使尿布！', ['細路嘅便盆', '花盆', '湯匙'], 'no more nappies', 'pot ＋ y：唔使尿布，就用佢。'],
          ['Hold the *horsey* tight. It goes up and down!', '捉實馬馬，佢會上上落落！', ['馬馬', '𨋢', '氣球'], 'Hold|tight|up and down', 'horse 加 -y：細路騎嘅木馬。']] }] },
    tx: [
      { k: 'fridge', t: '雪櫃門上嘅字條', head: 'For Nina, our babysitter', mags: ['star', 'cat', 'heart'], b: `
- Hi Nina!=Nina，你好！
S Leo|V eats|M at six.|S He|V will say|O he is not hungry.|S He|V is.=Leo 六點食飯。佢會話唔餓，其實佢餓。
V Keep|O him|A *away from*|O the biscuits.=唔好俾佢接近餅乾。

S Bedtime|V is|C half past seven:|O bath, one story, light off.=七點半瞓覺：沖涼、一個故事、熄燈。
S One story|V means|O one.|S He|V *is good at*|O asking for four.=講一個就係一個，佢好會討到四個。
M If he wakes up,|V don't pick|O him|M up;|V just sing.=如果佢醒咗，唔好抱起佢，唱歌就可以。

S The cat|V has eaten.|S She|V will tell|O you|O she hasn't.=貓已經食過咗，佢會話俾你知仲未食。
S Our numbers|V are|A on the wall.|S We|V 'll be|C back|M by eleven.=我哋嘅電話喺牆上，十一點之前返嚟。
S There|V is|O cake|A behind the milk.|S That one|V is|C *for you*.=牛奶後面有蛋糕，嗰個係俾你嘅。`,
        w: [['away from', 25, ['遠離', '放喺隔籬', '塞滿'], 'the biscuits', 'away 係「行開」：唔俾佢接近餅乾。'], ['is good at', 26, ['好擅長', '對人好好', '唔鍾意'], 'asking for four', '講好一個，佢會討到四個：好有本事。'], ['for you', 9, ['留俾你嘅', '留俾貓嘅', '留俾 Leo 嘅'], 'Our numbers', '字條係寫俾 Nina 嘅，you 就係佢。']],
        q: [['Leo 講唔餓，應該點樣？', '照樣俾佢食飯', '俾佢餅乾', '俾佢去瞓', 1], ['細路半夜醒咗點算？', '唱歌，唔好抱起', '即刻抱起佢', '再講四個故事', 5], ['隻貓使唔使再餵？', '唔使，已經食過', '要，佢好餓', '餵佢蛋糕', 6]] },
      { k: 'talk', t: '睇獸醫', av: 'doc', pic: 'dog plus', vo: 'fm', b: `
A>- So|S this|V is|C Biscuit.|S What|V 's|C the matter|D with him?=呢個就係餅乾仔。佢點咗？
B>S He|V won't eat|O his breakfast,|- *let alone*|V go|A for a walk.=佢連早餐都唔肯食，散步就更加唔使講。
A>M How long|V has|S this|V been going on?=咁樣幾耐咗？
B>M Since Sunday.|S We|V had|O a children's party.=由星期日開始。我哋辦咗一個兒童派對。
A>V Could|S he|V have eaten|O something?=佢會唔會食咗乜嘢？
B>- Well,|S we|V are missing|O three balloons.=嗯，我哋少咗三個氣球。
A>S I|V see.|V Let|O me|V feel|O his *tummy*.|S It|V 's|C very *swollen*.=明白咗。俾我摸摸佢嘅肚。脹到好犀利。
B>V Is|S he|V going to be|C all right?=佢會唔會有事？
A>S We|V 'll take|O a picture of his inside.|S There|V 's|O no point|N in guessing.=我哋照一照佢入面。估都冇用。
B>V Will|S it|V hurt|O him?=會唔會整痛佢？
A>S It|V hurts|O you|M more than him:|S it|V 's|C two hundred dollars.=你會痛過佢：要二百蚊。`,
        w: [['let alone', 34, ['更加唔使講', '俾佢獨處', '除咗'], "won't eat his breakfast", '早餐都唔食，散步就更加冇可能。'], ['tummy', 70, ['肚', '舌頭', '尾'], 'have eaten something', '懷疑食錯嘢，醫生要摸邊度？'], ['swollen', 24, ['脹起嚟', '好瘦', '好凍'], 'missing three balloons', '吞咗氣球，肚會點樣？']],
        q: [['狗由邊日開始唔舒服？', '星期日', '今朝', '上個月', 3], ['佢可能食咗乜嘢？', '氣球', '生日蛋糕', '餅乾', 5], ['醫生最後嗰句係乜嘢意思？', '費用唔平', '主人受傷咗', '狗會好痛', 10]] },
      { k: 'op', t: '超市入面嘅兩歲細路', from: 'FAMILY PAGES', who: 'Martin Oakes', fa: 'staff', head: 'The Banana War', pic: 'kid cart', b: `
S My daughter|V is|C two.|M Last week|S she|V lay down|A on the supermarket floor|- and|V screamed.=我嘅女兩歲。上星期，佢瞓喺超級市場嘅地下大叫。
S The reason|V was|C a banana.|S I|V had opened|O it.=原因係一隻香蕉。我幫佢剝咗皮。

S I|V tried|O everything.=我乜嘢方法都試過。
S It|V was|C *no use* explaining.|S It|V was|C no use closing|O the banana.=解釋冇用，將香蕉合返埋都冇用。
S People|V stared.|S An old man|V whispered,|O "Good *lungs*."=人人望實我哋。一位老伯細細聲講：「肺真好。」

M Then|S I|V remembered|O what my own mother used to do.=跟住我諗起自己嘅媽媽以前點樣做。
S I|V lay down|A next to her|- and|V said|M quietly,|O "It was a very good banana."=我瞓喺佢隔籬，輕輕講：「嗰個係一隻好好嘅香蕉。」
S She|V stopped.|S She|V looked|A at the ceiling.|O "Yes,"|S she|V said.=佢停咗，望住天花板。「係。」佢話。

S A *tantrum*|V is|C not a fight|N to be won.=發脾氣，唔係一場要打贏嘅仗。
S It|V is|C a small person|D with a very big feeling.=嗰個係一個細細嘅人，有一個好大嘅感受。`,
        w: [['no use', 26, ['冇用', '唔准用', '唔使俾錢'], 'I tried everything', '乜嘢都試過，都係唔得：no use ＋ -ing。'], ['lungs', 51, ['肺', '口唇', '長腳'], 'screamed', '叫得咁大聲，係身體邊個部分好？'], ['tantrum', 24, ['發脾氣', '瞓午覺', '玩遊戲'], 'lay down on the supermarket floor|screamed', '前面成段都係形容：瞓喺地下大叫。']],
        q: [['女點解大叫？', '爸爸剝咗隻香蕉', '佢肚餓', '佢跌低咗', 1], ['最後乜嘢有效？', '瞓喺佢隔籬，講一句話', '買一隻新香蕉', '大聲罵佢', 6], ['作者點樣睇細路發脾氣？', '感受太大，唔係打仗', '一定要打贏', '要快啲走', 9]] },
      { k: 'bio', t: '貓站長細玉', from: 'WORKING ANIMALS', head: 'Tama', sub: '1999–2015 · Stationmaster', pic: 'tama', cells: [['1999', 'born near the station'], ['2007', 'gets the job'], ['2009', 'her own train'], ['2015', 'dies, aged 16']], b: `
M In 2006|S a small railway line in Wakayama, Japan,|V was losing|O so much money|M that its stations had no staff left.=2006 年，日本和歌山一條細鐵路線虧蝕嚴重，車站連職員都冇。
S A cat called Tama|V lived|A next to Kishi, the last stop.=一隻叫細玉嘅貓，住喺終點貴志站隔籬。
S The people of the shop|D who fed her|V asked|O the company|N to let her stay.=餵佢嘅舖頭請求公司俾佢留低。

M In January 2007|S the president|V made|O her|C stationmaster.=2007 年 1 月，社長任命佢做站長。
S Her pay|V was|C cat food.|S Her *duties*|V were|C to sit by the gate|- and|V wear|O a small hat.=佢嘅薪水係貓糧，職責係坐喺閘口、戴一頂細帽。
S Visitors|V *poured in*|A from all over the world.=遊客由世界各地湧嚟。
M In a single year|S she|V is said to have brought|O about ten million dollars|A to the area.=聽講佢一年就為當地帶嚟大約一千萬美元。

M When she died in 2015,|S around three thousand people|V came|A to her *funeral*.=2015 年佢離世，大約三千人嚟到佢嘅葬禮。
S The next stationmaster|V was|C a cat, too.=下一任站長，都係一隻貓。`,
        w: [['duties', 14, ['職責', '薪水', '玩具'], 'sit by the gate|wear a small hat', '後面講佢要做乜嘢：工作上嘅責任。'], ['poured in', 28, ['湧入嚟', '倒水入去', '下大雨'], 'from all over the world', '人像水一樣倒入嚟：好多人嚟。'], ['funeral', 5, ['葬禮', '生日會', '開幕禮'], 'When she died', '離世之後，大家去嘅儀式。']],
        q: [['鐵路公司當時有乜嘢問題？', '虧蝕，冇錢請職員', '貓太多', '火車太舊', 0], ['細玉嘅工作係乜嘢？', '戴帽，坐喺閘口', '開火車', '賣票', 4], ['下一任站長係邊個？', '另一隻貓', '店主', '社長', 8]] },
      { k: 'news', t: '過關：好似一條牛油嘅熊貓', head: 'Born Pink, Blind and the Size of a Stick of Butter', pic: 'pandab', b: `
S A mother giant panda|V weighs|O about a hundred kilos.=一隻大熊貓媽媽重約一百公斤。
S Her newborn|V weighs|O about a hundred *grams*,|D the same as a stick of butter.=佢啱啱出世嘅寶寶只重約一百克，跟一條牛油差唔多。
S A human baby|V is|C about a twentieth of its mother's weight.|S A panda|V is|C about a nine-hundredth.=人類 BB嘅體重大約係媽媽嘅二十分之一，熊貓得大約九百分之一。

S The *cub*|V is|C pink and almost hairless.|S It|V cannot see,|- let alone|V walk.=熊貓寶寶係粉紅色嘅，差唔多冇毛。佢睇唔到，更加唔使講行路。
S The black patches|V appear|M after about a week,|- and|S the eyes|V open|M at about six weeks.=大約一星期後，黑色嘅毛斑出現；大約六星期後，眼張開。

M For the first days,|S the mother|V *hardly* puts|O it|M down.=頭幾日，媽媽差唔多唔肯放低佢。
S She|V holds|O it|A against her chest|M with one huge paw,|- and|V does not leave|N even to eat or drink.=佢用一隻大手掌將佢抱喺心口，連食嘢飲水都唔行開。
M A year later,|S that stick of butter|V can weigh|O more than thirty kilos.=一年之後，嗰條「牛油」可以重過三十公斤。`,
        w: [['grams', 21, ['克', '公斤', '祖母'], 'a stick of butter', '好似一條牛油咁重：係好細嘅單位。'], ['cub', 24, ['熊嘅寶寶', '杯', '飼養員'], 'cannot see', '前面講啱啱出世嘅寶寶，呢度換一個叫法。'], ['hardly', 8, ['差唔多唔', '好用力', '成日'], 'does not leave', 'hardly 唔係 hard：係「差唔多冇」。']],
        q: [['熊貓寶寶出世時多重？', '約一百克', '約一公斤', '約一百公斤', 1], ['眼幾時張開？', '約六星期後', '出世嗰日', '一年後', 5], ['頭幾日媽媽點樣做？', '一直攬住，唔食唔飲', '出去搵食物', '將寶寶放喺草上', 7]] }
    ],
    lk: { t: '細嗰個', tip: ['先睇詞性，刪走一半', '空位前面有 a、the，就搵名詞；前面有 to、will，就搵動詞。詞性唔啱嘅先刪走，淨返嘅再讀解釋。'], s: [
      ['pet', 'pet', 'You can {pet} the cat, but not on the stomach.', '你可以摸嗰隻貓，但唔好摸肚。', [['n', 'ANIMAL', 'an animal you keep at home', '寵物'], ['v', 'TOUCH', 'to touch an animal gently', '輕輕摸'], ['a', 'FAVOURITE', 'that you like most', '最鍾意嘅']], 1, 'can 後面要動作：輕輕摸。'],
      ['change', 'tʃeɪndʒ', 'Can you {change} the baby? She is wet.', '可唔可以幫BB換尿布？佢濕咗。', [['v', 'DIFFERENT', 'to become different', '改變'], ['n', 'COINS', 'small money you get back', '搵返嘅零錢'], ['v', 'BABY', 'to put a clean nappy on', '換尿布'], ['v', 'BUS', 'to get off one and onto another', '轉車']], 2, '後面係 baby，而且濕咗：換尿布。'],
      ['cold', 'kəʊld', 'The twins both have a {cold}, so nobody slept.', '兩個細路都傷風咗，冇人瞓得着。', [['a', 'WEATHER', 'not warm', '凍嘅'], ['a', 'PERSON', 'not friendly', '冷淡嘅'], ['n', 'ILLNESS', 'an illness of the nose and throat', '傷風']], 2, 'have a 後面要一樣嘢：傷風。'],
      ['rock', 'rɒk', 'If you {rock} the cradle gently, he will sleep.', '輕輕搖搖籃，佢就會瞓。', [['n', 'STONE', 'a big stone', '石頭'], ['v', 'MOVE', 'to move slowly from side to side', '輕輕搖'], ['n', 'MUSIC', 'loud music with a strong beat', '搖滾樂']], 1, 'you 後面要動作；gently 係輕輕地。'],
      ['train', 'treɪn', 'It took two months to {train} our puppy.', '我哋用咗兩個月訓練狗仔。', [['n', 'RAILWAY', 'a line of carriages on rails', '火車'], ['v', 'TEACH', 'to teach someone how to do something', '訓練'], ['n', 'DRESS', 'the long back part of a wedding dress', '裙尾']], 1, 'to 後面要動作；對象係狗仔。'],
      ['shot', 'ʃɒt', 'The kitten needs one more {shot} at twelve weeks.', '貓仔十二星期大時，要再打一針。', [['n', 'GUN', 'the sound or act of firing a gun', '槍擊'], ['n', 'PHOTO', 'a photograph', '照片'], ['n', 'SPORT', 'a kick or throw to score', '射球'], ['n', 'MEDICINE', 'medicine put in with a needle', '打針']], 3, '貓仔幾星期大時要嘅：防疫針。']] },
    wi: { t: '老狗同貓仔', head: 'The Old Dog and the Kitten', from: 'PET STORIES', pic: 'dog cat', tip: ['動物都可以係 he 或者 she', '話自己嘅寵物，英文常用 he、she。both 係「兩個都」，one… the other 係「一個…另一個」。'], b: `
Max is fourteen and sleeps most of the day.=Max 十四歲，大半日都瞓緊覺。
In March we brought home a kitten the size of a shoe.=三月，我哋帶咗一隻好似鞋咁大嘅貓仔返屋企。
{She} walked straight to his bed and lay down on his tail.=佢直接走去佢嘅牀，瞓喺佢嘅尾上。

Max looked at me as if to ask who had allowed {this}.=Max 望住我，好似問緊：邊個准嘅？
For a week he moved to another corner, and she followed {him} every time.=成個星期，佢搬去其他角落，佢次次都跟住。
Then one night there was a storm, and Max hates {them}.=有一晚雷電交加，而 Max 最驚呢個。

We found the two of them under the table.=我哋喺枱下面搵到佢哋兩個。
One was shaking; {the other} was washing his ear.=一個震緊，另一個舔緊佢嘅耳仔。
Now they share the bed, and {both} think the other is the guest.=而家佢哋同瞓一張牀，兩個都覺得對方先係客人。`,
      s: [[['a kitten', 'Max', 'a shoe'], '啱啱帶返屋企嘅嗰隻；his bed 係 Max 嘅牀。'], [['lay down on his tail', 'sleeps most of the day', 'the size of a shoe'], 'this 指上一句嘅事：瞓喺佢尾上。'], [['Max', 'a kitten', 'another corner'], 'she 係貓仔，him 就係 Max。'], [['a storm', 'corner', 'Max'], 'them 指 storms：佢驚嘅係呢類事。'], [['a kitten', 'Max', 'the table'], 'Max 驚打雷，震緊；另一個就係貓仔。'], [['the two of them', 'the bed', 'the table'], 'both 係「兩個都」：老狗同貓仔。']] },
    bu: { t: '教狗仔坐低', head: 'Teach Your Puppy to Sit', from: 'PET SCHOOL', pic: 'dog star', tip: ['睇 a 變成 the', '第一次出現用 a，第二次用 the：a small piece of food 之後，先會講 the food。'], b: `
You can teach a puppy to sit in a few days.=幾日就可以教會狗仔坐低。
Start with a small piece of food in your hand.=開始時，手入面攞一細嚿食物。
Hold the food just above the puppy's nose.=將食物放喺狗仔鼻上方。
As its nose goes up, its bottom will go down.=佢嘅鼻向上，屎忽就會向下。
The moment that happens, say "Sit" and give it the food.=佢一坐低，就話「坐」，將食物俾佢。
Do this five times, then have a rest.=咁樣做五次，跟住休息。
After a week or so, try the word without any food.=大約一星期後，試吓唔使食物，淨係講嗰個字。`,
      x: ['Some dogs do not like the rain.=有啲狗唔鍾意落雨。', 'Puppies are cheaper in the winter.=冬天狗仔比較平。', 'A cat sleeps about fifteen hours a day.=貓每日大約瞓十五個鐘。'],
      s: [['Start with', 'Start 係開始；a piece of food 第一次出現。', [4, -3]], ['the food', 'the food：上一句啱啱攞喺手入面嘅。', [5, -1]], ['As its nose goes up', '食物喺鼻上方，鼻就會跟住向上。', [6, -2]], ['The moment that happens', 'that 指坐低嗰一刻。', [6, -3]], ['Do this', 'this 係成套動作，做完一次先講再做。', [-1, -2]], ['After a week or so', '一星期之後，係最後一步。', [-2, -3]]] },
    wd: [
      { n: 'BB嘅嘢', w: ['cradle|O|搖籃|The baby is asleep in the cradle.|寶寶喺搖籃入面瞓着咗。', 'nappy|O|尿布|He needs a clean nappy.|佢要換一嚿乾淨尿布。', 'pram|O|BB車|She pushed the pram up the hill.|佢推住BB車上山坡。', 'lullaby|O|催眠曲|Grandma sang a lullaby.|婆婆唱咗一首催眠曲。', 'bib|O|口水肩|Put a bib on before lunch.|食晏之前戴返口水肩。', 'toddler|S|學行嘅細路|A toddler falls many times a day.|學行嘅細路一日跌好多次。', 'crawl|V|爬行|She can crawl very fast.|佢爬得好快。', 'burp|V|打嗝|Pat his back until he burps.|拍佢嘅背，直到佢打嗝。'] },
      { n: '帶細路', w: ['babysitter|S|臨時保母|The babysitter comes at six.|保母六點嚟。', 'tantrum|O|發脾氣|He had a tantrum in the shop.|佢喺舖頭入面發脾氣。', 'bedtime|O|瞓覺時間|Bedtime is at eight.|八點係瞓覺時間。', 'sibling|S|兄弟姊妹|I have two siblings.|我有兩個兄弟姊妹。', 'twin|S|雙胞胎之一|My twin lives in Canada.|我嘅雙胞胎弟弟住喺加拿大。', 'nursery|A|幼兒中心|The nursery closes at five.|幼兒中心五點閂門。', 'naughty|C|頑皮嘅|The cat has been naughty.|嗰隻貓好頑皮。', 'spoil|V|寵壞|Grandparents love to spoil children.|祖父母最鍾意縱壞細路。'] },
      { n: '寵物', w: ['puppy|S|狗仔|The puppy ate my shoe.|狗仔食咗我嘅鞋。', 'kitten|S|貓仔|A kitten followed me home.|一隻貓仔跟我返屋企。', 'leash|O|拖狗繩|Keep your dog on a leash.|請用繩拖住你嘅狗。', 'litter|O|貓砂|We are out of cat litter.|貓砂用完咗。', 'paw|O|爪子|He gave me his paw.|佢伸隻爪俾我。', 'fur|O|毛|There is fur on my black coat.|我嘅黑外套上有毛。', 'whiskers|O|貓鬚|Never cut a cat\'s whiskers.|千萬唔好剪貓鬚。', 'microchip|O|晶片|Every dog must have a microchip.|每隻狗都要植入晶片。'] },
      { n: '照顧嘅動作', w: ['soothe|V|安撫|Music can soothe a baby.|音樂可以安撫寶寶。', 'cuddle|V|抱抱|She likes to cuddle her bear.|佢鍾意攬住細熊。', 'adopt|V|領養|We want to adopt a cat.|我哋想領養一隻貓。', 'vaccinate|V|打疫苗|Vaccinate your puppy early.|要早啲替狗仔打疫苗。', 'groom|V|梳理毛髮|I groom the dog every Sunday.|我逢星期日替狗梳毛。', 'bark|V|吠|Does your dog bark at night?|你隻狗夜晚會唔會吠？', 'scratch|V|抓|Do not scratch the sofa!|唔好抓沙發！', 'tuck in|V|蓋好被|Can you tuck in the kids?|可唔可以幫細路冚好被？'] }
    ]
  });

  /* ═════ 第 71 站 各地英語 ═════ */
  S(71, {
    st: { n: '各地英語', can: '英國、美國、澳洲、新加坡、香港嘅英文都睇得明，知道同一個字邊度唔同。', st: [75], art: 's71',
      more: ['一個字幾個意思，查字典揀對嗰一個', '見到 the former、so，知道指住乜嘢', '六張散開嘅紙條，砌返一段文字'] },
    tr: { n: '去到當地變咗', idea: '同一種英文，去到唔同地方會變。澳洲人鍾意將字剪短，再加 -o、-ie；英國同美國又會用同一個字講兩樣嘢。先睇係邊個講、喺邊度講。',
      ex: ['We had *brekkie* on the beach: eggs, toast and coffee.', 'breakfast 剪短，加 -ie：澳洲人嘅早餐。', 'eggs, toast and coffee'],
      l: [
        { n: '澳洲人剪短嘅字', s: [
          ["See you this *arvo*, around three o'clock.", '今日下晝見，大約三點。', ['下晝', '清早', '明年'], "around three o'clock", 'afternoon 剪短，加 -o。'],
          ['Put some fish on the *barbie* and open the drinks.', '放啲魚上燒烤爐，再開飲品。', ['燒烤爐', '洋娃娃', '桌布'], 'Put some fish on', 'barbecue 剪短，加 -ie。'],
          ['The *postie* left a parcel under the mat.', '郵差將包裹放喺地氈下面。', ['郵差', '明信片', '海報'], 'left a parcel', 'post（郵件）＋ ie：送信嘅人。'],
          ['We need petrol. Is there a *servo* near here?', '我哋要加油，附近有冇油站？', ['油站', '服務員', '餐廳'], 'We need petrol', 'service station 剪短，加 -o。'],
          ['The light is so strong today that I need my *sunnies*.', '今日陽光好猛，我要戴太陽眼鏡。', ['太陽眼鏡', '太陽蛋', '暖水袋'], 'The light is so strong', 'sunglasses 剪短，加 -ies。'],
          ['The *mozzies* bit me all night by the river.', '喺河邊，蚊咬咗我成晚。', ['蚊', '芝士', '狗仔'], 'bit me all night', 'mosquito 剪短，加 -ie。']] },
        { n: '同一個字，兩地兩個意思', s: [
          ['In London, *chips* are hot, thick and good with fish.', '喺倫敦，chips 係熱嘅、粗嘅，配魚好好食。', ['薯條', '薯片', '電腦晶片'], 'hot, thick and good with fish', '英國嘅 chips，美國叫 fries。'],
          ['My American cousin put our bags in the *trunk* of his car.', '我嘅美國表哥將行李放入車尾箱。', ['車尾箱', '大象嘅鼻', '樹幹'], 'of his car', '車放行李嘅地方，英國叫 boot。'],
          ['In Britain, the *first floor* is one floor above the street.', '喺英國，first floor 係街面上一層。', ['街面再上一層', '街面嗰一層', '最高嗰一層'], 'one floor above the street', '美國嘅 first floor 就係街面嗰層。小心走錯！'],
          ['"I like your *pants*" made all of Manchester laugh: there it means underwear.', '「我鍾意你嘅 pants」令全曼徹斯特都笑咗：喺嗰度係指內褲。', ['內褲', '長褲', '外套'], 'it means underwear', '美國嘅 pants 係長褲，英國嘅係內褲。'],
          ['The *football* players in Texas wear helmets and use their hands.', '德州嘅 football 球員戴頭盔、用手。', ['美式足球', '足球', '乒乓球'], 'wear helmets|use their hands', '用手、戴頭盔：喺美國，足球叫 soccer。'],
          ['The New York tailor sold him a *vest* to wear over his shirt.', '紐約嘅裁縫賣咗一件背心俾佢，着喺恤衫出面。', ['西裝背心', '內衣', '長褲'], 'wear over his shirt', '美國嘅 vest 着喺出面，英國嘅着喺入面。']] }] },
    tx: [
      { k: 'dict', t: '字典頁：shampoo', from: 'A TRAVELLER\'S DICTIONARY', head: 'shampoo', ipa: 'ʃæmˈpuː', pos: ['n', 'v'], heads: ['Meaning', 'Origin', 'Usage'], b: `
S A liquid soap|D for washing your hair or a carpet.=洗頭或者洗地氈嘅液體肥皂。
- Also a verb:|O "How often|V do|S you|V shampoo|O your dog?"=都可以做動詞：「你幾耐幫隻狗沖一次涼？」

A From Hindi|O "champo",|D meaning "press!" or "*massage*!"=嚟自印地語 champo，意思係「撳！」或者「按摩！」
S English travellers|V brought|O the word|A home from India|M in the 1700s.=十八世紀，英國旅人由印度帶咗呢個字返屋企。
M At first,|S to shampoo someone|V was|C to rub their body, not to wash their hair.=初初，shampoo 一個人係替佢撳身體，唔係洗頭。
S The hair meaning|V *took over*|M in the 1800s.=到咗十九世紀，洗頭嘅意思先取代咗佢。

M In everyday English,|V say|O "some shampoo" or "a bottle of shampoo".=日常英文會講 some shampoo，或者 a bottle of shampoo。
V Do not mix|O it|M up|M with *conditioner*,|D which goes on after it.=唔好同 conditioner 混淆，嗰樣係洗完頭用嘅。`,
        w: [['massage', 5, ['按摩', '訊息', '洗頭'], 'press|rub their body', '前後都話用手撳身體。'], ['took over', 25, ['取代咗', '攞走咗', '完咗'], 'At first', '初初一個意思，後來另一個意思變成主角。'], ['conditioner', 23, ['護髮素', '冷氣機', '肥皂'], 'goes on after it', '洗完頭先用嘅嗰一樽。']],
        q: [['shampoo 初初係乜嘢意思？', '按摩', '洗頭', '肥皂', 4], ['呢個字由邊度嚟？', '印度', '法國', '中國', 3], ['日常英文點樣講？', 'some shampoo', 'a shampoo', 'two shampoo', 6]] },
      { k: 'chat', t: '燒烤，定係燒洋娃娃？', from: 'Saturday crew', who: ['Bruce', 'Siew Ling', 'Emma', 'You'], me: 'D', heads: ['Friday 16:05'], b: `
A>S I|V 'm having|O a *barbie*|M tomorrow arvo.|S Everyone|V 's|C welcome.=我聽日下晝燒烤，歡迎大家嚟。
B>S You|V 're burning|O a doll?=你要燒洋娃娃？
A>- No!|- Sausages, on the fire.=唔係！係香腸，放喺火上燒。
B>- Then|S I|V come,|- lah.|V Don't start|M without me.=咁我嚟啦。唔好唔等我就開始。
C>V Shall|S I|V bring|O chips?=要唔要我帶 chips？
A>- Yes!|O Two bags.=好！兩包。
C>- Bags?|S Mine|V are|C hot, with vinegar.=包？我嘅係熱嘅，加咗醋。
D>S I|V think|O Bruce means *crisps*.=我想 Bruce 係講薯片。
C>- Ah.|- Then|S he|V can have|O a *wee* bag,|O the smallest I can find.=呀。咁就俾佢一細包，我搵得到最細嘅嗰包。
D>S I|V 'll bring|O a dictionary.=我帶字典嚟。`,
        w: [['barbie', 71, ['燒焗', '洋娃娃', '理髮'], 'Sausages, on the fire', 'barbecue 剪短。香腸放喺火上燒。'], ['crisps', 42, ['薯片', '薯條', '香蕉'], 'Two bags', '一包包嘅、唔係熱嘅：英國叫 crisps，美國同澳洲叫 chips。'], ['wee', 28, ['好細嘅', '非常大嘅', '熱辣辣嘅'], 'the smallest I can find', '蘇格蘭人嘅 small。']],
        q: [['Bruce 請大家做乜嘢？', '燒焗', '睇娃娃', '剪頭髮', 0], ['Emma 講嘅 chips 係乜嘢？', '熱薯條', '薯片', '香腸', 6], ['點解要帶字典？', '同一個字，各人意思唔同', '有人考試', '要讀故事', 9]] },
      { k: 'op', t: '我稱讚老細嘅褲', from: 'NEW IN TOWN', who: 'Nadia Frost', fa: 'f2', head: 'I Love Your Pants', pic: 'trousers', b: `
S I|V had been|A in my new job in Manchester|M for one hour|M when I said it.=我喺曼徹斯特返工先一個鐘，就講咗嗰句話。
O "I love your pants,"|S I|V told|I my boss.=「我好鍾意你嘅 pants。」我對老細講。
S He|V turned|C the colour of a tomato.=佢塊面變成番茄色。

A In Chicago, where I grew up,|S pants|V are|C trousers.=喺我長大嘅芝加哥，pants 係長褲。
A In Britain,|S they|V are|C what you wear *underneath*.=喺英國，嗰個係着喺入面嘅。
S We|V had learned|O the same language,|- but|S somebody|V had *swapped*|O the labels.=我哋學嘅係同一種語言，只係有人將標籤調換咗。

S There|V were|O more surprises.=仲有更多意外。
S "Quite good"|V meant|C not very good.|S "With respect"|V meant|C with none.=「Quite good」即係唔太好；「With respect」即係冇尊重。
S "You must come for dinner"|V meant|O *nothing at all*.=「你一定要嚟食晚飯」，乜嘢意思都冇。

S I|V bought|O a small notebook,|- and|M by Christmas|S it|V was|C full.=我買咗一本細筆記簿，到聖誕節已經寫滿。
M At the office party,|S my boss|V gave|I me|O a present.|S It|V was|C a pair of trousers.=喺公司派對上，老細送我一份禮物，係一條長褲。`,
        w: [['underneath', 3, ['喺入面', '喺頭上', '喺門外'], 'what you wear', 'under 係下面：着喺褲入面。'], ['swapped', 23, ['調換咗', '洗乾淨咗', '撕走咗'], 'the same language', '同一種語言，標籤就貼錯咗：互相調換。'], ['nothing at all', 17, ['完全冇意思', '全部都要', '乜嘢都可以'], 'You must come for dinner', '客氣話，唔係真係請你食飯。']],
        q: [['老細點解面紅？', '以為佢話佢嘅內褲', '番茄食太多', '佢遲到咗', 4], ['英國人話「Quite good」，其實係？', '唔太好', '非常好', '要食晚飯', 7], ['老細最後送佢乜嘢？', '一條長褲', '一本字典', '一個番茄', 10]] },
      { k: 'news', t: '「飲茶」入咗牛津字典', head: 'Yum Cha? Look It Up', pic: 'yumcha', b: `
M In 2016,|S the Oxford English Dictionary|V *let in*|O thirteen words from Hong Kong.=2016 年，《牛津英語詞典》收錄咗十三個嚟自香港嘅字。
S Some of them|V were|C food:|O milk tea, char siu, yum cha.=有啲係食物：奶茶、叉燒、飲茶。
S Others|V were|C places.|S A "sitting-out area"|V is|C a tiny park|D with a few *benches*.=有啲係地方。「休憩處」係得幾張長椅嘅細公園。

S Nobody|V votes|A on these words.=冇人投票揀呢啲字。
S The editors|V look for|O *evidence*|D that people really use them,|M year after year,|A in newspapers, books and websites.=編輯要搵證據，證明年復一年，報紙、書本同網站真係有人用呢啲字。
M As far as they are concerned,|S it|V does not matter|O how strange a word sounds.=對佢哋嚟講，一個字聽嚟有多奇怪，並唔重要。

V Is|S it|M still|C "real" English?=呢啲算唔算「真正」嘅英文？
S More people|V speak|O English|M as a second language|M than as a first.=以英語為第二語言嘅人，比以佢為母語嘅人更多。
S Those thirteen words|V are|C not mistakes.|S They|V are|C passports.=嗰十三個字唔係錯字，係護照。`,
        w: [['let in', 25, ['收咗入去', '趕咗出嚟', '刪走咗'], 'thirteen words from Hong Kong', 'in 係入：俾佢哋入門。'], ['benches', 24, ['長椅', '高樓', '海灘'], 'sitting-out|a tiny park', '坐嘅地方、細公園：入面有乜嘢？'], ['evidence', 18, ['證據', '錯字', '讀者'], 'that people really use them', '搵「真係有人用」嘅嘢：證據。']],
        q: [['一個字點樣先會入字典？', '長期真係有人用', '大家投票', '政府批准', 4], ['「sitting-out area」係乜嘢？', '細公園', '餐廳', '酒店大堂', 2], ['作者覺得呢啲香港字點樣？', '係真正嘅英文', '係寫錯咗', '太奇怪', 8]] },
      { k: 'feat', t: '過關：刪走 u 嘅人', from: 'WORDS AND PEOPLE', head: 'The Man Who Took the U out of Colour', sub: 'One teacher, one dictionary, seventy thousand words', by: 'Owen Hart', pic: 'webster', pull: 'He won some words and lost others.', b: `
S Noah Webster|V was|C a schoolteacher|D who did not like his schoolbooks.=韋伯斯特係一個唔鍾意課本嘅教師。
S They|V came|A from England,|- and|S America|V had just fought|O a war|N to be free of it.=啲書嚟自英國，而美國先啱啱打完仗，脫離英國。
S A new country,|S he|V thought,|V *deserved*|O its own spelling.=佢覺得，新嘅國家應該有自己嘅串法。

S He|V wanted|O words|N to look the way they sound.=佢想字嘅樣跟讀音一致。
- So|S "colour"|V became|C "color",|- and|S "centre"|V became|C "center".=於是 colour 變成 color，centre 變成 center。
S Not every idea|V *caught on*.|S Nobody|V wanted|O "tung" for tongue, or "wimmen" for women.=唔係每個主意都流行起嚟。冇人想將 tongue 寫成 tung，或者將 women 寫成 wimmen。

S His great dictionary|V took|O more than twenty years.=佢嘅巨著用咗二十多年。
S He|V studied|O many languages|N to *trace* where words came from.=佢研究過好多種語言，追查每個字嘅來源。
S It|V came out|M in 1828,|M when he was seventy,|- and|V sold|M badly.=字典喺 1828 年出版，佢已經七十歲，銷量好差。

M Every time an American writes "color" today,|S an old teacher|V wins|O one more point.=今日每有一個美國人寫 color，呢位老教師就多贏一分。`,
        w: [['deserved', 26, ['應該得到', '拒絕咗', '唔記得咗'], 'its own spelling', '新嘅國家，應該有自己嘅一套：值得擁有。'], ['caught on', 25, ['流行起嚟', '俾捉住', '着火'], 'Nobody wanted', '下一句講冇人想要：即係唔流行。'], ['trace', 62, ['追查', '搽掉', '比賽'], 'where words came from', '由今日倒返去，搵佢由邊度嚟。']],
        q: [['佢點解唔鍾意嗰啲課本？', '全部嚟自英國', '太重', '印錯字', 1], ['邊一個新串法冇人用？', 'tung', 'color', 'center', 5], ['字典出版後點樣？', '銷量好差', '即刻賣光', '俾禁止', 8]] }
    ],
    lk: { t: '講語言嘅多義字', tip: ['熟悉嘅字，最容易睇錯', '越簡單嘅字，意思越多。你認識嘅嗰個意思講唔通，就係時候打開字典，由頭睇到尾。'], s: [
      ['tongue', 'tʌŋ', 'Welsh is her mother {tongue}, but she dreams in English.', '佢嘅母語係威爾斯語，但做夢時講英語。', [['n', 'MOUTH', 'the soft part you taste with', '舌頭'], ['n', 'LANGUAGE', 'a language', '語言'], ['n', 'FOOD', 'meat from a cow', '牛舌'], ['n', 'SHOE', 'the part under the laces', '鞋舌']], 1, '同 Welsh、English 放喺一齊：語言。'],
      ['root', 'ruːt', '"Vision" and "video" share the same Latin {root}.', 'vision 同 video 有同一個拉丁字根。', [['n', 'PLANT', 'the part of a plant under the ground', '樹根'], ['n', 'WORD', 'the part of a word that holds its meaning', '字根'], ['n', 'PROBLEM', 'the real cause', '根源']], 1, '講嘅係兩個英文字，唔係植物。'],
      ['character', 'ˈkærəktə', 'This {character} means "water" and has four strokes.', '呢個字解作「水」，有四畫。', [['n', 'STORY', 'a person in a book or film', '角色'], ['n', 'PERSON', 'what someone is like', '性格'], ['n', 'WRITING', 'a written sign, as in Chinese', '（中文）字']], 2, 'strokes 係筆畫：寫出嚟嘅字。'],
      ['stress', 'stres', 'In "photo", the {stress} is on the first part.', 'photo 嘅重音喺前面嗰截。', [['n', 'WORRY', 'a worried, tired feeling', '壓力'], ['n', 'SOUND', 'saying one part more strongly', '重音'], ['v', 'IMPORTANT', 'to say that something matters', '強調']], 1, '喺字嘅「第一截」：讀得重啲。'],
      ['period', 'ˈpɪəriəd', 'Americans call the dot at the end of a sentence a {period}.', '美國人將句尾嗰一點叫做 period。', [['n', 'TIME', 'a length of time', '一段時間'], ['n', 'SCHOOL', 'one lesson in the day', '一節課'], ['n', 'WRITING', 'the mark that ends a sentence', '句號']], 2, 'the dot at the end：句號。'],
      ['tense', 'tens', 'Which {tense} is "had gone": present or past?', 'had gone 係邊個時態：而家定係過去？', [['a', 'WORRIED', 'nervous, not relaxed', '緊張嘅'], ['a', 'BODY', 'tight and hard', '繃緊嘅'], ['n', 'GRAMMAR', 'the form of a verb that shows time', '時態']], 2, 'Which 後面要一樣嘢；present、past 係時間。']] },
    wi: { t: '同一間屋，兩種英文', head: 'Two Englishes in One Kitchen', from: 'HOUSE SHARE', pic: 'speech home', tip: ['the former、the latter 要數次序', 'the former 係前面嗰個，the latter 係後面嗰個。so、that 仲可以代替成句話。'], b: `
My flatmates are Fiona from Scotland and Dan from Texas.=我嘅室友係嚟自蘇格蘭嘅 Fiona，同嚟自德州嘅 Dan。
{She} says "trousers", and he says "pants".=佢話 trousers，佢話 pants。
In Scotland {the latter} means underwear, so nobody says it at work.=喺蘇格蘭，後者係指內褲，所以冇人喺公司講。

Last night Dan baked biscuits.=尋晚 Dan 焗咗 biscuits。
{They} were soft and salty, like little loaves of bread.=佢哋又軟又鹹，好似細麵包。
"We eat biscuits with chicken," he said.=「我哋用 biscuits 配雞食。」佢話。
"Nobody in Scotland would do {that}," said Fiona, and put jam on hers.=「蘇格蘭冇人會咁樣做。」Fiona 講，跟住喺佢嗰個搽上果醬。

I tried one with chicken and {another} with jam.=我試咗一個配雞，另一個配果醬。
Dan was right about the chicken, but I did not say {so}.=配雞嗰個，Dan 講得對，不過我冇講出嚟。`,
      s: [[['Fiona', 'Dan', 'Texas'], 'she 係女嘅；下一截嘅 he 先係 Dan。'], [['"pants"', '"trousers"', 'Scotland'], '先 trousers，後 pants：the latter 係後者。'], [['biscuits', 'flatmates', 'trousers'], '又軟又鹹、啱啱焗好嘅：biscuits。'], [['eat biscuits with chicken', 'baked biscuits', 'says "trousers"'], 'do that ＝做佢啱啱講嘅嗰件事。'], [['biscuits', 'chicken', 'jam'], 'another 係省咗字：another biscuit。'], [['Dan was right', 'I tried one', 'We eat biscuits'], 'say so ＝講出頭先嗰句話：Dan 講得對。']] },
    bu: { t: '將軍變大亨', head: 'From Shogun to Tycoon', from: 'WORD HISTORY', pic: 'speech crown', tip: ['時間字排次序', '1850s、then、after the war、today：先將時間字搵出嚟，次序就出現咗。再用 the word、the joke 核對。'], b: `
In the 1850s, American ships arrived in Japan to talk about trade.=1850 年代，美國嘅船嚟到日本傾貿易。
There the visitors heard a grand title for the shogun: taikun, or "great lord".=喺嗰度，訪客聽到將軍嘅一個尊稱：taikun（大君）。
They took this title home and spelled it "tycoon".=佢哋將呢個稱號帶返屋企，串成 tycoon。
A few years later, two young men in the White House gave the word to their boss, President Lincoln.=幾年後，白宮兩個後生仔用呢個字嚟叫老細，老細就係林肯總統。
It was only a joke between them, but the word stayed alive.=嗰個只係佢哋之間嘅玩笑，但呢個字活咗落嚟。
Then, after the First World War, newspapers needed a short name for very rich businessmen.=後來，第一次世界大戰之後，報紙需要一個短字嚟稱呼巨富商人。
They chose "tycoon", and today few people remember the shogun.=佢哋揀咗 tycoon，今日已經好少人記得將軍。`,
      x: ['Japan has more than six thousand islands.=日本有六千多個島。', 'Lincoln was the tallest American president.=林肯係最高嘅美國總統。', 'Newspapers were cheaper in those days.=嗰陣嘅報紙比較平。'],
      s: [['There', 'There 就係上一句嘅 Japan。', [4, -2]], ['this title', 'this title 係啱啱聽到嘅嗰個稱號。', [6, -3]], ['A few years later', '帶返屋企之後，過咗幾年。', [6, -1]], ['a joke between them', 'them 係上一句嘅兩個後生仔。', [6, -2]], ['Then, after the First World War', '玩笑之後，時間跳到戰後。', [-3, -1]], ['They chose', '報紙「需要一個字」，所以「揀咗」佢。', [-2, -1]]] },
    wd: [
      { n: '美國人咁樣講', w: ['pants|O|長褲（美）|These pants are too long.|呢條長褲太長。', 'garbage|O|垃圾（美）|Take out the garbage.|將垃圾攞出去。', 'fries|O|薯條（美）|I will have fries with that.|我要配薯條。', 'soccer|O|足球（美）|Soccer is played with your feet.|足球係用腳踢嘅。', 'faucet|O|水龍頭（美）|Turn off the faucet.|閂上水龍頭。', 'diaper|O|尿布（美）|He needs a new diaper.|佢要換新尿布。', 'gasoline|O|汽油（美）|Gasoline is expensive here.|呢度嘅汽油好貴。', 'drugstore|A|藥房（美）|Is there a drugstore nearby?|附近有冇藥房？'] },
      { n: '聽當地人話', w: ['arvo|M|下晝（澳洲）|See you this arvo.|下晝見。', 'barbie|O|燒焗（澳洲）|Come to our barbie on Sunday.|星期日嚟我哋嘅燒烤啦。', 'brekkie|O|早餐（澳洲）|What is for brekkie?|早餐食乜嘢？', 'reckon|V|覺得；估計|I reckon it will rain.|我覺得會落雨。', 'heaps|O|好多（澳洲）|We have heaps of time.|我哋有好多時間。', 'wee|C|細細嘅（蘇格蘭）|Have a wee cup of tea.|飲一細杯茶啦。', 'lah|-|啦（新加坡）|Don\'t worry, lah.|唔使擔心。', 'mate|S|老友（英、澳）|How are you, mate?|老友，你好嘛？'] },
      { n: '講語言嘅字', w: ['slang|O|俚語|Teenagers use a lot of slang.|青少年用好多俚語。', 'native speaker|S|母語使用者|Even native speakers make mistakes.|母語使用者都會講錯。', 'idiom|O|慣用語|That idiom is about food.|嗰句慣用語同食物有關。', 'proverb|O|諺語|My father has a proverb for everything.|爸爸乜嘢事都有一句諺語。', 'literally|M|照字面；真嘅|Do not take it literally.|唔好照字面解釋。', 'translation|O|翻譯|This translation is better.|呢個翻譯比較好。', 'loanword|O|外嚟字|"Karaoke" is a loanword.|karaoke 係外嚟字。', 'bilingual|C|識講兩種語言嘅|Their children are bilingual.|佢哋嘅細路識講兩種語言。'] },
      { n: '其他語言行入嚟', w: ['bungalow|O|平房|They live in a small bungalow.|佢哋住喺一間細平房。', 'ketchup|O|茄汁|He puts ketchup on everything.|佢食乜都加茄汁。', 'shampoo|O|洗髮水|We are out of shampoo.|洗髮水用完咗。', 'tycoon|S|大亨|The tycoon owns six hotels.|嗰個大亨擁有六間酒店。', 'typhoon|S|颱風|A typhoon is coming tonight.|今晚有颱風。', 'pyjamas|O|瞓衣|He went to work in his pyjamas.|佢着住瞓衣返工。', 'tsunami|S|海嘯|The tsunami destroyed the harbour.|海嘯摧毀咗海港。', 'kindergarten|A|幼稚園|She starts kindergarten in May.|佢五月開始上幼稚園。'] }
    ]
  });

  /* ═════ 第 72 站 遊記 ═════ */
  S(72, {
    st: { n: '遊記', can: '讀得明遊記同旅人嘅信，連一百多年前寫嘅都讀得下去；跟住自己上路。', st: [76], art: 's72',
      more: ['一個字幾個意思，查字典揀對嗰一個', '見到 there、hers，知道指住乜嘢', '六張散開嘅紙條，砌返一段文字'] },
    tr: { n: '喺腦中畫出嚟', idea: '寫風景嘅文章，生字多數係講地方嘅樣。先唔好查，喺腦中畫：高定係低、闊定係窄、光定係暗。畫得出，就讀得下去。',
      ex: ['We looked down into the *gorge*; the river was a thin line far below.', '向下望、河喺好遠嘅下面：又深又窄嘅峽谷。', 'looked down|far below'],
      l: [
        { n: '地方嘅樣', s: [
          ['The bus climbed a *winding* road: left, right, left, right, for an hour.', '巴士沿住彎彎曲曲嘅路上山：左、右、左、右，走咗一個鐘。', ['彎彎曲曲嘅', '又直又闊嘅', '啱啱鋪好嘅'], 'left, right, left, right', '一時左一時右：好多彎。'],
          ['Behind the beach rose a *cliff*, straight up like a wall.', '沙灘後面有一座懸崖，好似牆咁直。', ['懸崖', '草地', '細船'], 'straight up like a wall', '好似牆一樣直：懸崖。'],
          ['We slept in a *cove*, a little beach with rocks on both sides.', '我哋瞓喺一個細海灣，兩邊都係石頭。', ['細海灣', '山頂', '地牢'], 'a little beach with rocks', '逗號後面已經畫咗俾你睇。'],
          ['The land was *barren*: no trees, no grass, only stones.', '嗰片土地光禿禿嘅：冇樹，冇草，得石。', ['光禿禿嘅', '綠油油嘅', '好熱鬧嘅'], 'no trees, no grass', '乜嘢都唔長：光禿禿。'],
          ['From the *ridge* we could see both valleys, one on each side.', '喺山脊上，左右兩個山谷都睇到。', ['山脊', '河邊', '地下室'], 'one on each side', '兩邊都係谷，中間高起嚟嘅一條線。'],
          ['We crossed the stream on *stepping stones*, jumping from one to the next.', '我哋踩住踏腳石過溪，由一嚿跳去下一嚿。', ['踏腳石', '石橋', '樓梯'], 'jumping from one to the next', '一嚿一嚿跳過去嘅石。']] },
        { n: '光、天氣同腳步', s: [
          ['The heat was *scorching*; even the lizards stayed in the shade.', '熱得好似火燒，連蜥蜴都匿埋喺陰影入面。', ['酷熱嘅', '清涼嘅', '潮濕嘅'], 'even the lizards stayed in the shade', '連蜥蜴都驚熱。'],
          ['The *dim* light of one candle was not enough to read by.', '一枝蠟燭嘅光好暗，睇唔到書。', ['昏暗嘅', '刺眼嘅', '彩色嘅'], 'not enough to read by', '唔夠光睇書：暗。'],
          ['Fog *crept* over the hill, slowly and without a sound.', '霧慢慢爬過山頭，少少聲都冇。', ['慢慢地爬', '突然散開', '大聲地跑'], 'slowly and without a sound', '又慢又靜：好似貓一樣爬過嚟。'],
          ['We *trekked* for nine days with everything on our backs.', '我哋背住所有嘢，行咗九日。', ['長途步行', '搭火車', '瞓覺'], 'with everything on our backs', '嘢都背喺身上，行咗好多日。'],
          ['The village was *deserted*: every door open, not one voice.', '嗰條村空無一人：每道門都開住，少少人聲都冇。', ['空無一人嘅', '滿晒甜品嘅', '好擠嘅'], 'not one voice', '冇人聲：人都走咗。'],
          ['The snow *glistened* like glass as the sun came up.', '太陽出嚟，雪好似玻璃咁閃閃發光。', ['閃閃發光', '變成泥水', '越下越大'], 'like glass|as the sun came up', 'gl- 開頭多數同光有關。']] }] },
    tx: [
      { k: 'trip', t: '坐錯巴士嗰日', from: 'Somewhere near the lake', head: 'Day 9: The Wrong Bus', pics: ['tlake', 'tsoup'], cap: ['8 p.m., the lake', 'soup from a stranger'], tk: ['BUS 40', 'one way', '2.50'], b: `
S I|V got on|O bus 40.|S I|V wanted|O bus 14.=我上咗 40 號巴士，我想坐嘅係 14 號。
M By the time I noticed,|S we|V were|A halfway up a mountain.=發現嗰陣，我哋已經行到半山。
S The road|V was|C so narrow|M that the trees *brushed* the windows.=路好窄，樹枝抹住車窗。

A At the last stop,|S there|V was|O *nothing but* a lake, three goats and a woman with a pot.=終點站得一個湖、三隻羊，同一個攞住鍋嘅女人。
S She|V looked|A at my ticket,|V laughed,|- and|V gave|I me|O a spoon.=佢睇吓我嘅車票，笑咗，俾我一隻湯匙。
S There|V was|O no bus|M until morning.=朝早之前都冇巴士。

M As *dusk* fell,|S the water|V turned|C from silver to black.=黃昏嚟到，湖水由銀色變成黑色。
S It|V was|C the first time|D I had ever been glad to be lost.=呢個係我第一次因為迷路而開心。`,
        w: [['brushed', 35, ['輕輕抹過', '刷牙', '撞碎'], 'so narrow', '路好窄，樹枝好似刷子一樣掃過窗。'], ['nothing but', 15, ['得', '乜嘢都冇', '除咗…都有'], 'a lake, three goats and a woman', 'but 喺呢度係「除咗」：除咗呢啲，乜嘢都冇。'], ['dusk', 72, ['黃昏', '灰塵', '大雨'], 'from silver to black', '水由銀色變黑：太陽落山喇。']],
        q: [['作者點樣會去到湖邊？', '坐錯巴士', '有朋友帶路', '搭船', 0], ['嗰個女人俾作者乜嘢？', '一隻湯匙，請佢飲湯', '一張車票', '一隻羊', 4], ['作者最後覺得點樣？', '迷路都好開心', '非常驚', '想投訴巴士公司', 7]] },
      { k: 'talk', t: '喺市集講價', av: 'man', pic: 'bulb money', vo: 'mf', b: `
A>S You|V like|O this lamp?|S It|V is|C *handmade*.|- Sixty.=鍾唔鍾意呢盞燈？係人手做嘅。六十元。
B>- Sixty?|S I|V could get|O two|M for that.=六十？呢個價錢買到兩盞喇。
A>- Two|D like this?|- Never.|- For you,|- fifty.=買到兩盞咁樣嘅？冇可能。俾你算五十。
B>- Thirty.|S There|V 's|O a crack|A in the glass.=三十。玻璃有裂痕。
A>S That|V is|C not a crack.|S That|V is|C where the light comes out.=嗰啲唔係裂痕，係光出嚟嘅地方。
B>- Thirty-five.=三十五。
A>S My children|V will go to bed|C hungry.=我嘅細路要餓住肚瞓覺喇。
B>S You|V told|I the last customer|O you had no children.=你頭先對上一個客人講，你冇細路。
A>S You|V have|O good ears.|- Forty,|- and|O a glass of tea.=你嘅耳仔真靈。四十，再加一杯茶。
B>- *Deal*.|- No sugar.=成交。唔好糖。
A>S You|V *drive a hard bargain*.=你真係識講價。
B>S I|V had|O a good teacher.|S I|V come|A here|M every Friday!=我有個好老師。我逢星期五都嚟！`,
        w: [['handmade', 7, ['人手做嘅', '二手嘅', '工廠做嘅'], 'like this', 'hand（手）＋ made（做）：獨一無二。'], ['Deal', 8, ['成交', '處理', '派牌'], 'Forty', '兩個人都同意四十：成交。'], ['drive a hard bargain', 17, ['好會講價', '揸車好快', '買咗貴嘢'], 'I had a good teacher', '由六十講到四十，仲有茶飲。']],
        q: [['最後幾多錢成交？', '四十，仲有茶', '五十', '三十五', 8], ['點解唔相信佢嘅細路肚餓？', '佢講過自己冇細路', '細路就喺隔籬', '佢好胖', 7], ['呢個客人係邊個？', '每星期都嚟嘅熟客', '第一次嚟嘅遊客', '賣燈嘅人', 11]] },
      { k: 'page', t: '一百多年前嘅日本', from: 'Unbeaten Tracks in Japan', by: 'Isabella Bird, 1880', head: 'A House on the Road', pic: 'pbird', b: `
M On asking the charge|S they|V refused to make|O any,|- and|V would not receive|O anything.=我問要幾多錢，佢哋唔肯收，乜都唔要。
S They|V had not seen|O a foreigner|M before,|S they|V said,|S they|V would *despise*|O themselves|M for taking anything,|S they|V had|O my "honourable name"|A in their book.=佢哋話，從來冇見過外國人，如果收錢，會睇唔起自己；佢哋嘅簿上已經有我嘅「尊姓大名」。

M Not only that,|- but|S they|V put up|O a parcel of *sweetmeats*,|- and|S the man|V wrote|O his name|A on a fan|- and|V *insisted on*|O my accepting it.=唔止咁樣，佢哋仲包咗一包甜點，嗰個男人喺扇子上寫上自己嘅名字，一定要我收下。
S I|V was|C grieved|N to have nothing to give them but some English pins,|- but|S they|V had never seen|O such|M before,|- and|M soon|V circulated|O them|A among the crowd.=我好唔開心，得幾枚英國別針可以送俾佢哋，但佢哋從來冇見過，好快就喺人群中傳嚟傳去。

S I|V told|O them|M truly|O that I should remember them as long as I remember Japan,|- and|V went on,|C much touched by their kindness.=我真心話俾佢哋知，只要我記得日本，就會記得佢哋。我繼續上路，俾佢哋嘅好意深深感動。`,
        w: [['despise', 29, ['睇唔起', '感謝', '保護'], 'themselves for taking anything', '收咗錢，就會覺得自己唔好：睇唔起自己。'], ['sweetmeats', 7, ['甜點', '甜嘅肉', '水果刀'], 'a parcel of', '一百多年前嘅字：meat 以前係「食物」，甜嘅食物。'], ['insisted on', 26, ['一定要', '拒絕', '唔記得咗'], 'wrote his name on a fan', '寫咗名字，非要佢收下唔可以。']],
        q: [['佢哋點解唔肯收錢？', '收咗會睇唔起自己', '佢俾得太少', '嗰個係酒店', 1], ['嗰個男人送佢乜嘢？', '寫咗名字嘅扇子', '英國別針', '一本書', 2], ['佢送咗乜嘢俾佢哋？', '幾枚別針', '扇子', '甜點', 3]] },
      { k: 'forum', t: '四十五歲，一個人去旅行', from: 'TripTalk', head: 'Travelling alone at 45. Am I mad?', heads: [['Rosa', '5 h', 64], ['Derek', '4 h', -7], ['Aiko', '2 h', 118]], pic: 'pack question', b: `
S I|V have never been|A anywhere|M without my family.=我從來未試過唔跟屋企人去旅行。
S I|V 've found|O a cheap flight to Lisbon,|- and|S I|V can't stop looking|A at it.=我搵到一張去里斯本嘅平機票，一直望住。
S What|V would|S you|V do?=換咗係你，會點樣做？

S I|V would stay|A home.|S My cousin|V was *robbed*|A on a train there.=我會留喺屋企。我表弟喺嗰邊嘅火車上俾人搶過嘢。
S You|V nearly always regret|O these things.=呢件事，你差唔多一定會後悔。

S I|V went|A alone|M at 61,|M after my husband died.=老公死後，我六十一歲，一個人去咗。
S The first dinner|V was|C the hardest.|S I|V *hid*|A behind a book.=第一餐晚飯最難，我匿喺本書後面。
M On the third night,|S I|V forgot to bring|O the book.=第三晚，我唔記得咗帶書。
S I|V have now been|A to eleven countries.=而家我已經去過十一個國家。
V Learn|O "thank you"|M before you land.|S It|V *opens doors*.=降落之前，先學識講「多謝」。呢兩個字會替你開門。`,
        w: [['robbed', 5, ['俾人搶', '俾人邀請', '俾人拍照'], 'I would stay home', '佢叫你唔好去，表弟一定遇到壞事。'], ['hid', 54, ['匿埋', '打人', '大聲讀'], 'behind a book', '一個人食飯好尷尬，用書遮住自己。'], ['opens doors', 17, ['帶嚟機會', '開門做生意', '整壞門鎖'], 'thank you', '唔係真係門：人人會對你友善。']],
        q: [['邊個反對佢去？', 'Derek', 'Aiko', '冇人', 3], ['「唔記得咗帶書」話明乜嘢？', '佢已經唔驚喇', '佢記性好差', '佢唔鍾意睇書', 7], ['Aiko 建議先學乜嘢？', '講多謝', '睇地圖', '游水', 9]] },
      { k: 'letter', t: '過關：路嘅盡頭寄嚟嘅信', from: 'Bea, who drew your map', sub: 'From the end of the road', pic: 'stamp road', b: `
- Dear traveller,=親愛嘅旅人：
S You|V have crossed|O a whole country of words|M on foot.=你徒步行過咗成個字嘅國家。
A At the first stop,|S you|V could read|O "See you at six".|M Now|S you|V are reading|O me.=喺第一站，你睇得明「六點見」。而家，你讀緊我。

S You|V may think|O you still don't know enough.|- *Nor*|V do|S I.=你可能覺得自己明嘅仲唔夠。我都係。
M Last week|S I|V looked up|O "cove".|M The week before,|S it|V was|C "barren".=上星期我查咗 cove，再上一個星期係 barren。
S The difference between a beginner and a reader|V is|C not the number of words.=初學者同讀者嘅分別，唔喺認識幾多字。
S It|V is|C what they do|M when they *get stuck*.=係卡住嗰陣點做。
S A beginner|V stops.|S A reader|V looks around.=初學者停低，讀者會望吓四周。

S Mark Twain|V wrote|O that travel is "fatal to prejudice, bigotry and narrow-mindedness".=馬克吐溫寫過，旅行會殺死偏見、硬頸同小氣。
S Reading|V is|C the cheapest ticket|D I know.=閱讀係我知道最平嘅車票。
- So|V pack|M *lightly*:|O one good question, and a pencil.=所以行李要輕：一個好問題，同一枝鉛筆。
S I|V will leave|O the light|C on|A at the next stop.=我會喺下一站，為你留一盞燈。`,
        w: [['Nor', 47, ['我都唔', '但係我會', '不如'], "you still don't know enough", '前面有 don\'t，Nor do I 就係「我都唔係」。'], ['get stuck', 24, ['卡住', '貼上', '贏咗'], 'stops', '遇到唔明嘅字，行唔下去。'], ['lightly', 14, ['輕輕鬆鬆', '光亮地', '是但地'], 'one good question, and a pencil', '只帶兩樣嘢：好輕。']],
        q: [['寫信嘅人仲會唔會查字典？', '會，上星期先查過', '唔會，佢全部都明', '佢冇字典', 4], ['讀者遇到生字會點樣？', '睇吓四周嘅線索', '即刻停低', '跳到最後一頁', 7], ['佢話最平嘅車票係乜嘢？', '閱讀', '巴士票', '鉛筆', 9]] }
    ],
    lk: { t: '遊記入面嘅多義字', tip: ['畫唔出嚟，就係揀錯咗', '將揀到嘅意思放返句子，喺腦中畫一次。河邊有一間銀行？畫面怪怪嘅，就返去再睇下一格。'], s: [
      ['bank', 'bæŋk', 'We camped on the south {bank} and listened to the water.', '我哋喺南岸紮營，聽住水聲。', [['n', 'MONEY', 'a place that keeps your money', '銀行'], ['n', 'RIVER', 'the land along the side of a river', '河岸'], ['n', 'STORE', 'a place that keeps things for later', '儲存庫']], 1, '聽到水聲、可以紮營：河岸。'],
      ['spring', 'sprɪŋ', 'The water comes from a {spring} under the rocks.', '水嚟自石頭下面嘅泉。', [['n', 'SEASON', 'the time between winter and summer', '春天'], ['n', 'METAL', 'a curly piece of metal', '彈簧'], ['v', 'JUMP', 'to jump suddenly', '跳起'], ['n', 'WATER', 'a place where water comes out of the ground', '泉水']], 3, '水由石頭下面出嚟：泉。'],
      ['pass', 'pɑːs', 'Snow closes the {pass} from November to May.', '由十一月到五月，雪會封咗山口。', [['v', 'GO BY', 'to go past something', '經過'], ['v', 'EXAM', 'to do well enough in a test', '合格'], ['n', 'MOUNTAIN', 'a road between two mountains', '山口'], ['n', 'TICKET', 'a card that lets you in', '通行證']], 2, 'the 後面係一樣嘢，會俾雪封住：山路。'],
      ['current', 'ˈkʌrənt', 'The {current} was so strong that our boat turned round.', '水流好急，我哋嘅船打轉咗。', [['a', 'NOW', 'happening now', '目前嘅'], ['n', 'WATER', 'water moving in one direction', '水流'], ['n', 'ELECTRICITY', 'the flow of electricity', '電流']], 1, '會令船打轉：水流。'],
      ['draw', 'drɔː', 'Every morning the women {draw} water from the well.', '每日朝早，婦女由井入面打水。', [['v', 'PICTURE', 'to make a picture with a pencil', '畫畫'], ['n', 'GAME', 'a game that nobody wins', '打同'], ['v', 'PULL', 'to pull or take something out', '拉出、打（水）']], 2, '對象係 water，嚟自井：將水拉上嚟。'],
      ['rough', 'rʌf', 'The sea was {rough}, and half of us were sick.', '海浪好大，一半人都暈船。', [['a', 'SURFACE', 'not smooth', '粗糙嘅'], ['a', 'SEA', 'with big waves', '風浪大嘅'], ['a', 'NOT EXACT', 'quick and not exact', '大約嘅']], 1, '海令人暈船：風浪大。']] },
    wi: { t: '酒店喺四十公里外', head: 'The Last Bus', from: 'TRAVEL DIARY', pic: 'bus moon', tip: ['地方、動作，都有代替字', 'there 代替一個地方，did the same 代替一個動作，hers 係「佢嘅嗰個」。'], b: `
I got on the last bus in a town with a name I could not read.=喺一個我讀唔出名字嘅小鎮，我上咗尾班巴士。
{It} was full of farmers, chickens and one sleeping child.=車上坐滿農夫、雞，仲有一個瞓着嘅細路。
An old woman moved her basket and pointed at the empty place.=一位老婆婆移開籃子，指住空出嚟嘅位置。
I took {it} and thanked her.=我坐低，向佢道謝。

After an hour the road ended at a lake.=一個鐘後，路喺湖邊盡咗。
{There} the farmers climbed down and walked towards a small fire.=喺嗰度，農夫落車，向一堆細火走去。
Not knowing what else to do, I {did the same}.=我唔知仲可以點樣，就照做。

The old woman looked at my map and turned {it} the right way up.=老婆婆睇吓我嘅地圖，將佢轉返正確嘅方向。
My hotel was forty kilometres behind us.=我嘅酒店喺我哋後面四十公里。
"Tomorrow the bus goes back," she said. "Tonight, soup."=「聽日巴士會返去，」佢話，「今晚，飲湯。」
I have forgotten the name of the hotel, but not {hers}.=酒店嘅名字我唔記得咗，佢嘅名字我冇唔記得。`,
      s: [[['the last bus', 'a town', 'a name'], '坐滿人同雞嘅：巴士。'], [['the empty place', 'her basket', 'the last bus'], '佢指住嘅位置；坐低就係 took it。'], [['a lake', 'a town', 'the last bus'], 'there 代替地方：路盡頭嘅湖。'], [['walked towards a small fire', 'moved her basket', 'thanked her'], 'did the same：跟農夫一樣，走向火堆。'], [['my map', 'a small fire', 'her basket'], '可以轉嚟轉去、分上下嘅：地圖。'], [['the name', 'the hotel', 'soup'], 'hers ＝ her name：佢嘅名字。']] },
    bu: { t: '停唔到嘅女人', head: 'The Woman Who Kept Moving', from: 'TRAVEL HISTORY', pic: 'boat plus', tip: ['先搵「開始」同「結果」', '病、醫生、藥、好喇、再出發：將故事想一次，再用 It worked、So、There 核對每個接口。'], b: `
As a young woman in England, Isabella Bird was always ill.=Isabella Bird 佢後生嗰陣喺英國，成日病。
Her doctor gave her an unusual medicine: a long trip by sea.=醫生開咗一種特別嘅別嘅藥：長途航海。
It worked, because she always felt better when she was far from home.=呢種藥有效，因為佢離屋企越遠，身體越好。
So she kept going, to Australia, to Hawaii, and over the Rocky Mountains on a horse.=於是佢一直走：澳洲、夏威夷，仲騎馬越過洛磯山脈。
In 1878, aged forty-six, she reached Japan.=1878 年，四十六歲嘅佢嚟到日本。
There she hired an eighteen-year-old guide called Ito and rode north.=喺嗰度，佢請咗十八歲嘅嚮導 Ito，騎馬向北走。
The book about that journey is still in print today.=寫嗰次旅程嘅書，今日仲買得到。`,
      x: ['Medicine was expensive in those days.=嗰陣嘅藥好貴。', 'Horses sleep standing up.=馬係企喺度瞓嘅。', 'Hawaii has very good coffee.=夏威夷嘅咖啡好好飲。'],
      s: [['Her doctor', '病，所以有醫生。', [5, -3]], ['It worked', 'It 係上一句嗰種「藥」。', [5, -2]], ['So she kept going', '有效，所以繼續去。', [5, -1]], ['In 1878', '去過好多地方之後，時間嚟到 1878 年。', [6, -3]], ['There she hired', 'There 就係上一句嘅日本。', [-1, -2]], ['that journey', 'that journey 係啱啱講嘅嗰次旅程。', [-1, -3]]] },
    wd: [
      { n: '路上嘅風景', w: ['trail|O|山徑|Stay on the trail.|唔好離開山徑。', 'scenery|O|風景|The scenery never stops changing.|風景不停變化。', 'jungle|A|熱帶叢林|We walked through the jungle.|我哋穿過熱帶叢林。', 'dune|O|沙丘|We ran down the dune.|我哋跑下沙丘。', 'ruins|O|遺跡|The ruins are two thousand years old.|嗰啲遺跡有二千年歷史。', 'waterfall|O|瀑布|You can swim under the waterfall.|你可以喺瀑布下游水。', 'canyon|A|大峽谷|His voice came back from the canyon.|佢嘅聲由峽谷傳返嚟。', 'wilderness|A|荒野|There is no signal in the wilderness.|荒野入面冇訊號。'] },
      { n: '路上遇到嘅', w: ['companion|S|同伴|My dog is my travel companion.|我嘅狗係我嘅旅伴。', 'pilgrim|S|朝聖者|Pilgrims walk here every spring.|每年春天，朝聖者都步行嚟呢度。', 'hostel|O|青年旅舍|The hostel has six beds in a room.|旅舍一間房有六張牀。', 'souvenir|O|紀念品|I bought one small souvenir.|我買咗一件細紀念品。', 'guidebook|O|旅遊指南|Throw away your guidebook.|掉咗你嘅旅遊指南。', 'hitchhike|V|搭順風車|We had to hitchhike home.|我哋唯有搭順風車返屋企。', 'haggle|V|講價|You can haggle at the market.|喺市集可以講價。', 'rucksack|O|背囊|Everything I own is in my rucksack.|我所有嘢都喺背囊入面。'] },
      { n: '天同光', w: ['sunrise|O|日出|We got up at four for the sunrise.|我哋四點起身睇日出。', 'dusk|O|黃昏|The birds come back at dusk.|雀仔喺黃昏返嚟。', 'breeze|S|微風|A cool breeze came from the sea.|海上吹嚟一陣涼風。', 'drizzle|O|毛毛雨|It is only a drizzle.|只係毛毛雨。', 'monsoon|O|雨季|Do not travel in the monsoon.|雨季唔好去旅行。', 'mist|O|薄霧|The bridge disappeared in the mist.|橋消失喺薄霧中。', 'twilight|O|暮色|Everything looks blue in the twilight.|暮色入面，一切都係藍色嘅。', 'starry|C|滿天星星嘅|We slept under a starry sky.|我哋瞓喺滿天星星下。'] },
      { n: '旅人嘅心情', w: ['adventure|O|冒險|Getting lost is part of the adventure.|迷路都係冒險嘅一部分。', 'remote|C|偏遠嘅|They live on a remote island.|佢哋住喺偏遠嘅細島。', 'jet-lagged|C|有時差嘅|I am still jet-lagged.|我仲有時差。', 'unforgettable|C|難忘嘅|It was an unforgettable night.|嗰個係難忘嘅一晚。', 'awe|O|讚歎；敬畏|We looked up in awe.|我哋擔高頭讚嘆。', 'carefree|C|無憂無慮嘅|Those were carefree days.|嗰啲日子無憂無慮。', 'sunburnt|C|曬傷嘅|My nose is sunburnt.|我嘅鼻曬傷咗。', 'off the beaten track|M|遠離遊客區|We like places off the beaten track.|我哋鍾意遠離遊客區嘅地方。'] }
    ]
  });
})(window.ENG_ROUTE);
