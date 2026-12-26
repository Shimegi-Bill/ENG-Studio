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
    st: { n: '餐桌', can: '看得懂英文餐牌、食譜和食評：怎樣煮、配什麼、要多付多少錢。', st: [71], art: 's67',
      more: ['一個字幾個意思，查字典選對那一個', '看見 it、they、that，知道指着什麼', '六張散開的紙條，砌回一段文字'] },
    tr: { n: '煮法和口感', idea: '餐牌上的生字，多數只說兩件事：怎樣煮（字尾 -ed：grilled），吃起來怎樣（字尾 -y：crispy）。看看用什麼煮、咬下去怎樣，就猜得到。',
      ex: ['The potatoes are *mashed* until there are no lumps left.', 'mashed 有 -ed，說怎樣煮。壓到一粒粒都不見了：馬鈴薯蓉。', 'until there are no lumps left'],
      l: [
        { n: '怎樣煮：-ed', s: [
          ['The fish is *steamed*: cooked over hot water, with no oil.', '魚是蒸的：放在熱水上面煮，不用油。', ['蒸的', '炸的', '生的'], 'over hot water|no oil', '下面有熱水，沒有油：蒸。'],
          ['The chicken is *roasted* in the oven for an hour.', '那隻雞在焗爐裏烤一小時。', ['焗烤的', '冷藏的', '煮成湯的'], 'in the oven', '放進焗爐一小時，就是焗烤。'],
          ['I like my steak *grilled*, with black lines from the fire.', '我喜歡牛排用火烤，有一條條黑色的紋。', ['用火烤的', '用水煮的', '切碎的'], 'black lines from the fire', '有火，還有黑色的紋：放在鐵架上烤。'],
          ['The onions are *chopped* so small that you can hardly see them.', '洋蔥切得很碎，幾乎看不見。', ['切碎的', '原個的', '醃過的'], 'so small', '小得看不見，就是切碎了。'],
          ['The beef is *marinated* overnight in soy sauce and sugar.', '牛肉用豉油和糖醃一晚。', ['醃過的', '曬乾的', '燒焦的'], 'overnight in soy sauce', '在豉油裏過一晚：醃。'],
          ['Our chips are *double-fried*: into the oil once, then again.', '我們的薯條炸兩次：放進油裏一次，再來一次。', ['炸兩次的', '雙份的', '半生熟的'], 'into the oil once, then again', 'double 是兩次，冒號後面已經解釋了。']] },
        { n: '吃起來怎樣：-y', s: [
          ['The duck skin is so *crispy* that you can hear every bite.', '鴨皮很脆，每一口都聽得見。', ['很脆的', '很軟的', '很冷的'], 'hear every bite', '咬下去有聲：脆。'],
          ['This bread is *chewy*; my teeth are still working on it.', '這個麵包很有嚼勁，我還在咬。', ['有嚼勁的', '一碰就碎的', '很甜的'], 'my teeth are still working', '牙齒還在工作：要嚼很久。'],
          ['The orange was so *juicy* that my shirt got wet.', '那個橙很多汁，弄濕了我的襯衫。', ['多汁的', '很乾的', '很小的'], 'my shirt got wet', '連衣服也濕了：很多汁。'],
          ['The soup is thick and *creamy*, almost like yoghurt.', '湯又濃又滑，差不多像乳酪。', ['濃而滑的', '像清水的', '很辣的'], 'thick|like yoghurt', 'cream 是忌廉，加 -y：像忌廉那樣滑。'],
          ['The cake was dry and *crumbly*; half of it fell on the floor.', '蛋糕又乾又散，一半掉在地上。', ['容易碎的', '黏手的', '多汁的'], 'dry|fell on the floor', '很乾，又掉了一半：一碰就碎。'],
          ['The rice was *soggy* because he used too much water.', '飯又濕又軟，因為他放太多水。', ['太濕太軟的', '太硬的', '很香的'], 'too much water', '水太多，飯會怎樣？']] }] },
    tx: [
      { k: 'menu', t: '午市餐牌', from: 'THE COPPER PAN', head: 'Lunch', heads: ['Starters', 'Main courses', 'Desserts'], price: ['9', '6', '21', '17', '14', '7', '?'], tag: ['', '', '', '', 'VG', 'V', ''], b: `
S Crispy squid|M with garlic and lemon=蒜香檸檬脆魷魚
S Soup of the day,|D served with warm bread=是日餐湯，配熱麵包

S Slow-roasted lamb,|D so *tender* you will not need a knife=慢火焗羊肉，嫩得不用刀
S Grilled fish|M with chips, or rice instead=烤魚配薯條，也可以換飯
S Vegetable curry,|C vegan and very hot=蔬菜咖喱，純素，很辣

S Apple pie,|D baked this morning=蘋果批，今早新鮮焗好
S The cook's surprise|- (just ask!)=廚師驚喜（開口問就知道！）

S A 10% *service charge*|V will be added|M to your bill.=帳單會另加一成服務費。
V Please tell|I us|O about any allergies|M before you order.=點菜之前，請告訴我們你對什麼敏感。
S Bread and water|V are|C *on the house*:|S you|V pay|O nothing.=麵包和水由本店請客，你不用付錢。`,
        w: [['tender', 67, ['很嫩的', '很貴的', '很溫柔的'], 'will not need a knife', '不用刀也切得開：肉很嫩。'], ['service charge', 69, ['服務費', '上菜時間', '退款'], '10%|added to your bill', '加在帳單上的一成，是錢：charge 是收費。'], ['on the house', 17, ['店家請客', '放在屋頂', '在家裏吃'], 'nothing', '冒號後面解釋了：你什麼都不用付。']],
        q: [['哪一道主菜沒有肉也沒有奶？', '蔬菜咖喱', '慢火焗羊肉', '脆魷魚', 4], ['結帳時會多付什麼？', '一成服務費', '麵包和水的錢', '什麼都不用', 7], ['對花生敏感，應該怎樣做？', '點菜前告訴職員', '吃完才說', '自己帶水', 8]] },
      { k: 'talk', t: '牛排要幾成熟？', av: 'f1', pic: 'steak question', vo: 'fm', b: `
A>V Are|S you|C ready to order?=可以點菜了嗎？
B>- Nearly.|O What|V is|S the soup of the day?=差不多了。今天是什麼湯？
A>- Onion.|S It|V comes|M with bread on top,|C so *crunchy* you can hear it.=洋蔥湯，上面有麵包，脆得聽得見。
B>- Lovely.|S I|V 'll have|O that|- and|O the steak.=好極了。我要這個湯和牛排。
A>M How|V would|S you|V like|O your steak|C cooked?=牛排要幾成熟？
B>- *Medium rare*, please:|C pink in the middle.=半生熟，中間要粉紅色。
A>S It|V comes|M with chips or salad.=可以配薯條或者沙律。
B>V Could|S I|V have|O half of each?=可以兩樣各要一半嗎？
A>S I|V 'll ask|O the cook.|- Any allergies?=我問問廚師。有沒有食物敏感？
B>- Only|A to the *bill*.=我只對帳單敏感。
A>S Everyone|V gets|O that one|M in the end.=那一樣，人人最後都有份。`,
        w: [['crunchy', 67, ['咬下去有聲的', '又濕又軟的', '很甜的'], 'you can hear it', '聽得見的麵包：很脆。'], ['Medium rare', 5, ['半生熟', '完全熟透', '很少見'], 'pink in the middle', '冒號後面就是解釋：中間還是粉紅色。'], ['bill', 8, ['帳單', '鳥的嘴', '法案'], 'Everyone gets|in the end', '吃完之後，人人都會收到的東西。']],
        q: [['客人點了什麼湯？', '洋蔥湯', '番茄湯', '沒有點湯', 2], ['牛排最後配什麼？', '薯條、沙律各一半', '只有薯條', '只有沙律', 7], ['客人最後那句話是什麼意思？', '開玩笑，說怕付錢', '真的對食物敏感', '想退掉牛排', 9]] },
      { k: 'step', t: '懶人燉牛肉', from: 'ONE-POT KITCHEN', head: 'Lazy Sunday Stew', cells: [['TIME', '2 HOURS'], ['FOR', '4 PEOPLE']], pic: 'pot fire', b: `
S You|V need|O 500 g of beef, two onions, four potatoes and a *clove* of garlic.=你需要五百克牛肉、兩個洋蔥、四個馬鈴薯和一瓣大蒜。

V Chop|O the onions|- and|V cook|O them|M slowly|M until golden.=洋蔥切碎，慢慢煮到金黃色。
V Add|O the beef|- and|V fry|O it|M until brown on all sides.=加入牛肉，煎到每一面都變成啡色。
V Pour in|O enough water|N to cover the meat.=倒水，要蓋過肉。
V Turn down|O the heat|- and|V let|O it|V *simmer*|M for 90 minutes:|O small bubbles, never big ones.=調低火力，慢火煮九十分鐘：只有小氣泡，不要大氣泡。
V Add|O the potatoes|M half an hour before the end.=煮好之前半小時，加入馬鈴薯。

S It|V is|C ready|M when the beef *falls apart*.=牛肉一碰就散開，就是好了。
S Leftovers|V taste|C even better|M the next day.=剩下的，第二天更好吃。`,
        w: [['clove', 26, ['一瓣', '一把刀', '一個櫃'], 'of garlic', '它和 garlic（大蒜）做朋友：一瓣大蒜。'], ['simmer', 67, ['慢火煮', '大火炒', '放進冰箱'], 'Turn down the heat|small bubbles', '火要細，氣泡要小：慢火煮。'], ['falls apart', 25, ['散開', '跌倒', '分手'], 'It is ready when', 'apart 是「分開」：肉軟到自己散開。']],
        q: [['火應該怎樣調？', '調細，只有小氣泡', '一直開大火', '關火', 4], ['馬鈴薯什麼時候放？', '最後半小時', '一開始', '第二天', 5], ['吃不完怎麼辦？', '留到明天更好吃', '一定要倒掉', '加水再煮兩小時', 7]] },
      { k: 'news', t: '飛機餐為什麼沒味道', head: 'Why Plane Food Tastes of Nothing', pic: 'plane plate', b: `
V Don't blame|O the cook.=不要怪廚師。
M High in the air,|S our tongues|V change|O their minds.=在高空，我們的舌頭會改變主意。
S Dry cabin air|V makes|O it|C harder to smell,|- and|S smell|V is|C a big part of taste.=機艙空氣很乾，比較難聞到氣味，而氣味佔了味道的一大部分。

- Then|S there|V is|O the noise.=還有噪音。
M In 2015,|S scientists at Cornell University|V asked|O people|N to taste drinks|M while they listened to the *roar* of a plane.=2015 年，康奈爾大學的科學家請人一邊聽飛機的隆隆聲，一邊試喝飲料。
M With the noise on,|S sweet drinks|V seemed|C less sweet.=有噪音的時候，甜的飲料好像沒那麼甜。
S *Savoury* drinks, like tomato juice,|V seemed|C stronger.=鹹鮮的飲料，例如番茄汁，味道反而更濃。

S That|V may explain|O why so many passengers ask for tomato juice.=這可能解釋了，為什麼那麼多乘客要番茄汁。
S Some of them|V never touch|O it|M on the ground.=他們有些人在地面從來不喝。
- So|M next time,|V skip|O the cake|- and|V *go for*|O the tomato soup.=所以下一次，不要蛋糕，選番茄湯吧。`,
        w: [['roar', 66, ['隆隆的巨響', '獅子的照片', '機場的燈'], 'Then there is the noise', '前面在說噪音；讀出來也像很大的聲音。'], ['Savoury', 27, ['鹹鮮的', '甜的', '冷凍的'], 'sweet drinks|like tomato juice', '和甜的相反，例子是番茄汁：鹹鮮。'], ['go for', 25, ['選', '走去', '攻擊'], 'skip the cake', '不要這樣，選那樣：go for。']],
        q: [['機艙空氣乾，有什麼影響？', '較難聞到氣味', '較容易肚子餓', '飲料會變冷', 2], ['有噪音的時候，哪種味道變弱？', '甜味', '鮮味', '全部一樣', 5], ['作者建議在飛機上吃什麼？', '番茄湯', '蛋糕', '什麼都不吃', 9]] },
      { k: 'feat', t: '過關：輪胎公司派的星星', from: 'FOOD AND ROADS', head: 'Stars from a Tyre Company', sub: 'How a free little book came to rule the kitchen', by: 'Leo Marsh', pic: 'tyreguide', pull: 'It was never meant to be about food.', b: `
M In 1900,|S there|V were|O fewer than three thousand cars|A in all of France.=1900 年，全法國只有不足三千輛汽車。
S The Michelin brothers, who made tyres,|V had|O an idea:|S the more people drove,|S the more tyres they would *wear out*.=造輪胎的米芝蓮兄弟想到一個主意：大家開車越多，輪胎就磨壞得越多。
- So|S they|V gave away|O a little book|D full of maps, petrol stations and places to eat.=於是他們免費派一本小書，裏面有地圖、油站和吃飯的地方。

M For twenty years|S the book|V was|C free.=那本書免費了二十年。
M Then|S one of the brothers|V walked|A into a garage|- and|V saw|O his guides|V *propping up*|O a workbench.=後來兄弟其中一個走進車房，看見自己的指南用來墊工作桌。
S He|V decided|O that people only respect what they pay for.=他認為，人只會尊重要付錢的東西。

S The first stars for good cooking|V *appeared*|M in 1926.=1926 年，第一批代表好廚藝的星星出現了。
M Five years later,|S a restaurant|V could have|O one, two or three.=五年之後，一家餐廳可以有一顆、兩顆或者三顆星。
M Today|S one star|V can fill|O a dining room|M for months,|- and|S losing one|V can break|O a cook's heart.=今天，一顆星可以令餐廳幾個月都坐滿人，失去一顆，可以令廚師心碎。`,
        w: [['wear out', 25, ['用到破爛', '穿在外面', '送給別人'], 'the more people drove', '車開得越多，輪胎會怎樣？out 有「用到完」的意思。'], ['propping up', 25, ['墊着', '介紹', '打掃'], 'a workbench', '書在桌子下面，up 是向上：把它墊高。'], ['appeared', 23, ['出現', '消失', '賣光'], 'The first stars', '第一批，在 1926 年：開始出現。']],
        q: [['兩兄弟為什麼免費派書？', '想人多開車、多買輪胎', '想開餐廳', '想學畫地圖', 1], ['後來為什麼要收錢？', '看見書被用來墊桌', '印刷太貴', '沒有人想要', 4], ['哪一年開始有一至三顆星？', '1931 年', '1900 年', '1926 年', 7]] }
    ],
    lk: { t: '餐廳裏的多義字', tip: ['先看大楷指路字，再看解釋', '一個字有幾個意思，字典會逐個寫。不要一見到第一個就選：看看句子在說什麼，再找夾得上的那一格。'], s: [
      ['course', 'kɔːs', 'We were already full after the first {course}.', '吃完第一道菜，我們已經飽了。', [['n', 'LESSONS', 'a set of lessons', '課程'], ['n', 'FOOD', 'one part of a meal', '一道菜'], ['n', 'DIRECTION', 'the way a ship or plane goes', '航線']], 1, '句子說 full（飽）：在吃飯，所以是「一道菜」。'],
      ['dish', 'dɪʃ', 'Fish pie is our most popular {dish}.', '魚批是我們最受歡迎的菜式。', [['n', 'PLATE', 'a wide plate or bowl', '碟'], ['n', 'TV', 'a round thing that gets signals', '碟形天線'], ['n', 'FOOD', 'food cooked in one way', '菜式']], 2, '最受歡迎的是 fish pie，一種食物。'],
      ['rare', 'reə', 'He wants his steak {rare}, with red in the middle.', '他的牛排要生一點，中間是紅色的。', [['a', 'NOT COMMON', 'not seen often', '罕見的'], ['a', 'MEAT', 'cooked for a very short time', '生一點的'], ['a', 'AIR', 'thin, with little oxygen', '稀薄的']], 1, '旁邊有 steak 和 red：說牛排煮多久。'],
      ['order', 'ˈɔːdə', 'The waiter came back to take our {order}.', '侍應回來替我們點菜。', [['n', 'FOOD', 'what you ask for in a restaurant', '點的菜'], ['n', 'ARRANGEMENT', 'what comes first, second, third', '次序'], ['n', 'COMMAND', 'something you must do', '命令'], ['v', 'BUY', 'to ask a shop to send you something', '訂購']], 0, '侍應寫下來的：你想吃什麼。'],
      ['tip', 'tɪp', 'Shall we leave a {tip} for the waiter?', '我們要不要給侍應留點小費？', [['n', 'END', 'the thin end of something', '尖端'], ['n', 'ADVICE', 'a small piece of useful advice', '小提示'], ['n', 'MONEY', 'extra money for good service', '小費'], ['v', 'FALL', 'to fall to one side', '翻倒']], 2, '留給侍應的東西：錢。'],
      ['rich', 'rɪtʃ', 'The sauce was too {rich}; I felt ill all night.', '醬汁太濃膩了，我整晚不舒服。', [['a', 'MONEY', 'having a lot of money', '富有的'], ['a', 'COLOUR', 'deep and strong', '濃豔的'], ['a', 'FOOD', 'full of butter, cream or eggs', '濃膩的']], 2, '說的是 sauce（醬汁），不是人，也不是顏色。']] },
    wi: { t: '一張桌子、一隻湯匙', head: 'One Table, One Spoon', from: 'FOOD DIARY', pic: 'pot people', tip: ['先問：是人還是東西？', 'she、he 找一個人，they 找多過一個，it 找一樣東西。that 可以指剛剛說過的整件事。'], b: `
My aunt runs a tiny cafe with only one table.=我的姨媽開了一家小咖啡店，只有一張桌子。
{It} is round, so strangers have to face each other.=它是圓的，陌生人要面對面坐。
{They} hardly talk at first.=他們起初很少說話。

Then {she} puts down a big pot of soup and a single spoon.=然後她放下一大鍋湯和一隻湯匙。
Somebody has to serve the others, and {that} changes everything.=總要有人替其他人盛湯，這件事改變了一切。

Last week a nurse sat next to a man from her old street.=上星期，一位護士坐在一個舊街坊旁邊。
{He} still had a card she had written to him in 1998.=他還保留着她 1998 年寫給他的卡。
My aunt says the soup is nothing special, but the spoon {is}.=姨媽說湯沒有什麼特別，但那隻湯匙很特別。`,
      s: [[['one table', 'My aunt', 'a tiny cafe'], '圓的、大家圍着坐：是那張桌子。'], [['strangers', 'one table', 'a tiny cafe'], 'they 是多過一個；會說話的是人：陌生人。'], [['My aunt', 'strangers', 'one table'], 'she 是一個女人，前面只有姨媽。'], [['serve the others', 'a single spoon', 'face each other'], 'that 指整件事：有人替別人盛湯。'], [['a man from her old street', 'a nurse', 'Somebody'], 'he 是男人，上一句的 a man。'], [['special', 'the soup', 'a card'], '句尾只剩 is，是省了字：the spoon is special。']] },
    bu: { t: '第五種味道', head: 'The Fifth Taste', from: 'FOOD SCIENCE', pic: 'bowl lens', tip: ['看小字，找上一句', 'the soup、this seaweed、these crystals：看見 the、this、these，前面一定先提過。So、Then、After 說出次序。'], b: `
One evening in Tokyo, a chemist called Kikunae Ikeda stopped in the middle of his soup.=東京一個晚上，化學家池田菊苗喝湯喝到一半，停了下來。
It had a taste that was not sweet, sour, salty or bitter.=它有一種味道，不甜、不酸、不鹹，也不苦。
This strange taste, he learned, came from seaweed.=他得知，這種奇怪的味道來自海帶。
So he took twelve kilos of the seaweed to his laboratory.=於是他把十二公斤海帶帶到實驗室。
After a lot of boiling and drying, about thirty grams of crystals were left.=煮完又曬乾，剩下大約三十克晶體。
He put a few of these crystals on his tongue, and there it was again.=他把幾粒晶體放在舌頭上，那種味道又來了。
In 1908 he gave the new taste a name: umami.=1908 年，他給這種新味道起了名字：umami（鮮味）。`,
      x: ['Tokyo has thousands of good restaurants.=東京有數以千計的好餐廳。', 'Salt is cheaper today than it was then.=今天的鹽比當時便宜。', 'My children never finish their soup.=我的孩子從來喝不完湯。'],
      s: [['It', 'It 就是上一句的 soup。', [3, -1]], ['This strange taste', 'This 接着上一句剛說的那種味道。', [5, -3]], ['So he took', 'So：知道是海帶，所以拿去研究。', [5, -2]], ['After a lot of boiling', '拿到實驗室之後，才會煮和曬。', [5, -1]], ['these crystals', 'these 指上一句剩下的晶體。', [-2, -3]], ['the new taste', '試過、確定了，最後才起名字。', [-1, -3]]] },
    wd: [
      { n: '餐牌的部分', w: ['starter|O|前菜|We shared one starter.|我們分享一客前菜。', 'main course|O|主菜|The main course was fish.|主菜是魚。', 'side dish|O|配菜|Choose one side dish.|選一款配菜。', 'dessert|O|甜品|Is there room for dessert?|還吃得下甜品嗎？', 'portion|O|一份的份量|The portions here are huge.|這裏的份量很大。', 'cuisine|S|菜系|Thai cuisine is hot and sour.|泰國菜又辣又酸。', 'beverage|S|飲料|Hot beverages are free.|熱飲免費。', 'leftovers|S|剩菜|The leftovers are in the fridge.|剩菜在冰箱裏。'] },
      { n: '廚房的動作', w: ['simmer|V|慢火煮|Let the soup simmer.|讓湯慢火煮。', 'chop|V|切碎|Chop the onions first.|先把洋蔥切碎。', 'slice|V|切片|Slice the bread for me.|替我把麵包切片。', 'marinate|V|醃|Marinate the beef overnight.|牛肉要醃一晚。', 'roast|V|焗烤|Roast the potatoes for an hour.|馬鈴薯要焗一小時。', 'steam|V|蒸|Steam the fish for ten minutes.|魚蒸十分鐘。', 'grill|V|用火烤|We grill corn on the beach.|我們在沙灘烤粟米。', 'sprinkle|V|撒上|Sprinkle some salt on top.|在上面撒點鹽。'] },
      { n: '入口的感覺', w: ['crispy|C|脆的|The chips are hot and crispy.|薯條又熱又脆。', 'crunchy|C|咬下去有聲的|I like crunchy apples.|我喜歡爽脆的蘋果。', 'chewy|C|有嚼勁的|The noodles are nice and chewy.|麵條很有嚼勁。', 'tender|C|嫩的|The lamb was very tender.|羊肉很嫩。', 'creamy|C|濃而滑的|Stir until it is creamy.|攪拌到濃滑。', 'juicy|C|多汁的|What a juicy peach!|這個桃真多汁！', 'greasy|C|油膩的|The pizza was too greasy.|薄餅太油膩了。', 'mouth-watering|C|令人流口水的|There was a mouth-watering smell.|有一陣令人流口水的香味。'] },
      { n: '在餐廳', w: ['reservation|O|訂位|I have a reservation for two.|我訂了兩個位。', 'service charge|O|服務費|They added a service charge.|他們加了服務費。', 'on the house|M|店家請客|The coffee is on the house.|咖啡由店家請客。', 'cutlery|O|餐具|We need more cutlery.|我們要多些餐具。', 'gluten|O|麩質|This bread has no gluten.|這款麵包不含麩質。', 'dairy|O|奶類食品|She does not eat dairy.|她不吃奶類食品。', 'vegan|C|純素的|Is the curry vegan?|咖喱是純素的嗎？', 'medium rare|C|半生熟的|I ordered it medium rare.|我點的是半生熟。'] }
    ]
  });

  /* ═════ 第 68 站 開車 ═════ */
  S(68, {
    st: { n: '開車', can: '看得懂英文路牌、租車合約和罰款信，去外國開車也不怕。', st: [72], art: 's68',
      more: ['一個字幾個意思，查字典選對那一個', '看見 it、they、this，知道指着什麼', '六張散開的紙條，砌回一段文字'] },
    tr: { n: '會做事的零件', idea: '字尾 -er、-or 不一定是人，也可以是一件會做事的東西：wiper 是抹水的，opener 是打開東西的。拿走尾巴，看它負責做什麼。',
      ex: ['Turn on the *heater*; my hands are freezing.', 'heat（令它熱）＋ er：令車裏變暖的東西。', 'my hands are freezing'],
      l: [
        { n: '車上的零件', s: [
          ['It is raining hard. Where is the switch for the *wipers*?', '雨很大，雨刷的開關在哪裏？', ['抹雨水的雨刷', '清潔工人', '車裏的音響'], 'raining hard', 'wipe 是抹：下雨時負責抹玻璃。'],
          ['Use your *indicator* before you turn left.', '左轉之前，要先打燈。', ['轉彎的燈號', '左邊的鏡', '後座的人'], 'before you turn left', 'indicate 是「指出」：告訴別人你要轉哪邊。'],
          ['The front *bumper* took the hit, so the engine is fine.', '車頭的防撞桿擋住了，所以引擎沒事。', ['防撞桿', '司機', '車匙'], 'took the hit', 'bump 是碰撞：專門捱撞的零件。'],
          ['Press the *starter* and listen for the engine.', '按啟動掣，聽聽引擎有沒有聲。', ['啟動掣', '第一名的車手', '前菜'], 'listen for the engine', 'start 是開始：令引擎開始的東西。'],
          ['I never get lost now. The *navigator* on my screen tells me every turn.', '我現在不會迷路，屏幕上的導航會說每個彎。', ['導航', '海軍', '收音機'], 'never get lost|every turn', 'navigate 是帶路：帶路的東西。'],
          ['The *cooler* in the back kept our drinks cold all day.', '後面的冰箱令飲料整天都是凍的。', ['保冷箱', '一件外套', '很酷的人'], 'kept our drinks cold', 'cool 是涼：令東西涼的箱子。']] },
        { n: '路上和家裏的工具', s: [
          ['A yellow *digger* was making a big hole in the road.', '一輛黃色挖土機在路上挖了一個大洞。', ['挖土機', '交通燈', '斑馬線'], 'making a big hole', 'dig 是挖：挖東西的機器。'],
          ['Every coin goes through a *counter* that shows the total.', '每個硬幣都經過一部點算機，上面顯示總數。', ['點算的機器', '櫃枱', '伯爵'], 'shows the total', 'count 是數：負責數的東西。'],
          ['The *sprinkler* came on and all the flowers got wet.', '灑水器開了，花全部濕了。', ['灑水器', '園丁', '吹風機'], 'all the flowers got wet', 'sprinkle 是撒、灑：灑水的東西。'],
          ['The boat is on a *trailer* behind the car.', '那艘船放在車後面的拖架上。', ['拖在後面的架', '電影預告', '跟蹤的人'], 'behind the car', 'trail 是跟在後面：拖在車後面的架。'],
          ['Put the bottles in the *crusher* and they come out flat.', '把瓶放進壓碎機，出來就是扁的。', ['壓扁東西的機器', '洗瓶的水', '收瓶的人'], 'come out flat', 'crush 是壓碎：進去是瓶，出來是扁的。'],
          ['The smoke *detector* started to scream when I burned the toast.', '我把多士烤焦了，煙霧探測器就大叫起來。', ['探測器', '偵探', '消防員'], 'smoke|when I burned the toast', 'detect 是發現：發現有煙就響。']] }] },
    tx: [
      { k: 'road', t: '山路上的六塊牌', from: 'HIGHWAY 6', head: 'Signs on the Road', signs: [['g', 'arrow'], ['y', 'bend'], ['r', 'stop'], ['b', 'cam'], ['o', 'digger'], ['n', 'coffee']], b: `
S The next petrol|V is|A in 80 km.=下一個油站在八十公里外。
V Fill up|M now.=現在就加滿油。

- Sharp bend ahead.|V Slow down,|- or|S you|V will meet|O our tow truck.=前面急彎。慢駛，否則你會見到我們的拖車。

V *Give way*|I to cars on the bridge.|S Only one|V can cross|M at a time.=讓橋上的車先走。每次只有一輛可以過。

S Speed cameras|V are working|M day and night.=測速攝影機日夜運作。

- *Road works*.|- One lane closed|M for the next 5 km.=道路工程。之後五公里封了一條行車線。
V Expect|O *delays*.=預計會有延誤。

- Tired?|V Pull over|- and|V take|O a break.|S Coffee|V is|C better than a crash.=累了嗎？靠邊停車，休息一下。喝咖啡好過撞車。`,
        w: [['Give way', 7, ['讓路', '送禮物', '放棄'], 'Only one can cross at a time', '每次只有一輛可以過，所以要讓。'], ['Road works', 7, ['道路工程', '馬路很好用', '交通燈'], 'One lane closed', 'works 不是「上班」，是工程：封了一條線。'], ['delays', 22, ['延誤', '優惠', '急彎'], 'One lane closed', '少了一條線，車會怎樣？']],
        q: [['看見第一塊牌，應該怎樣做？', '立刻加油', '等八十公里再加', '不用理會', 1], ['橋上有車，你要怎樣？', '停下來讓它先過', '快點衝過去', '按響號', 3], ['最後一塊牌想你做什麼？', '累了就停車休息', '開快一點回家', '買一部咖啡機', 7]] },
      { k: 'talk', t: '在租車櫃枱', av: 'staff', pic: 'car key', vo: 'mf', b: `
A>S That|V 's|C a small red car|M for five days.|V May|S I|V see|O your licence?=小型紅色車，租五天。可以看看你的駕駛執照嗎？
B>- Here.|V Is|S insurance|C included?=給你。包保險嗎？
A>S It|V is.|- But|S there|V 's|O an *excess* of $900.=包。但是有九百元的墊底費。
B>O What|V does|S that|V mean?=那是什麼意思？
A>M If you hit something,|S you|V pay|O the first $900.|S We|V pay|O the rest.=如果撞到東西，首九百元由你付，其餘的由我們付。
B>- And|M if I pay for the extra cover?=那麼，如果我買額外的保障呢？
A>M Then|S you|V pay|O nothing,|M apart from the tyres and the windscreen.=那你什麼都不用付，除了輪胎和擋風玻璃。
B>- So|O the two things|D most likely to break.=即是最容易壞的那兩樣。
A>- You|V 'd be surprised.|S Most people|V go for|O the doors.=你想不到的。大部分人撞的是車門。
B>V Is|S the *mileage*|C *unlimited*?=里數沒有上限嗎？
A>- Yes.|V Drive|M as far as you like.|V Just bring|O it|A back|C full.=對。想開多遠都可以，還車時加滿油就行了。`,
        w: [['excess', 22, ['自己要先付的錢', '多出來的行李', '超速罰款'], 'you pay the first $900', '下面有解釋：出事時你先付的那一筆。'], ['mileage', 14, ['行車里數', '一英里的路', '車的年份'], 'Drive as far as you like', 'mile（英里）＋ age：總共走了多少里。'], ['unlimited', 27, ['沒有上限的', '很有限的', '自動的'], 'as far as you like', 'un（沒有）＋ limit（上限）：想開多遠都可以。']],
        q: [['撞壞車門要付多少？（沒買額外保障）', '最多九百元', '不用付', '全部自己付', 4], ['買了額外保障，還有什麼不包？', '輪胎和擋風玻璃', '車門', '全部都包', 6], ['還車時要怎樣？', '加滿油', '洗乾淨車', '換輪胎', 10]] },
      { k: 'gov', t: '超速罰款信', from: 'COUNTY TRAFFIC OFFICE', head: 'Notice of a Speeding Fine', pic: 'cam car', b: `
- Dear Driver,=司機：
S Your car|V was photographed|A on Mill Road|M at 07.42 on 6 May.=你的車在五月六日早上七時四十二分，在 Mill Road 被拍下。
S It|V was travelling|M at 61 km/h|A in a 40 km/h *zone*.=當時車速六十一公里，而該區限速四十公里。

S You|V must pay|O a fine of $180|M within 28 days.=你必須在二十八天內繳交罰款一百八十元。
M If you pay within 14 days,|S the amount|V is *halved*.=十四天內繳交，金額減半。
M If you were not the driver,|V tell|I us|O who was.=如果當時不是你駕駛，請告訴我們是誰。

V Do not ignore|O this letter.=不要不理會這封信。
M The moment the 28 days are over,|S the fine|V goes up|M to $270.=二十八天一過，罰款就會增加到二百七十元。
M Under no circumstances|V should|S you|V send|O cash|M by post.=無論任何情況，都不應該郵寄現金。
S You|V have|O the right|N to *challenge* the fine in court.=你有權在法庭上質疑這筆罰款。`,
        w: [['zone', 5, ['區域', '時間', '車款'], 'on Mill Road|in a 40 km/h', '前面有 in a：在一個限速四十的地方。'], ['halved', 35, ['減半', '加倍', '取消'], 'If you pay within 14 days', 'half（一半）變成動作：變成一半。'], ['challenge', 8, ['提出反對', '參加比賽', '支付'], 'in court', '在法庭上做的：說罰款不對。']],
        q: [['十天之內付，要付多少？', '九十元', '一百八十元', '二百七十元', 4], ['當時不是你開車，怎樣做？', '告訴他們是誰', '不用理會', '寄現金', 5], ['過了二十八天會怎樣？', '罰款增加', '罰款取消', '立刻坐牢', 7]] },
      { k: 'bio', t: '安全帶工程師', from: 'PEOPLE WHO SAVED US', head: 'Nils Bohlin', sub: '1920–2002 · Engineer', pic: 'beltman', cells: [['1920', 'born in Sweden'], ['1958', 'joins Volvo'], ['1959', 'the three-point belt'], ['2002', 'a million lives later']], b: `
M Before he worked on cars,|S Nils Bohlin|V designed|O seats|D that threw pilots out of planes.=研究汽車之前，Nils Bohlin 設計戰機的彈射座椅。
M In the 1950s,|S most car belts|V crossed|O only the stomach.=五十年代，大部分車的安全帶只橫過肚子。
M In a crash,|S they|V could *do more harm than good*.=撞車的時候，它們可能弊多於利。

S Bohlin|V wanted|O something|D that a driver could *fasten* with one hand.=Bohlin 想要一條司機用一隻手就扣得到的帶。
S His answer|V was|C a belt|D across the chest and the hips.=他的答案，是一條橫過胸口和腰部的帶。
S It|V held|O the strong parts of the body,|D not the soft ones.=它固定身體強壯的部位，不是柔軟的部位。

S His company, Volvo,|V could have kept|O the idea|M for itself.=他的公司富豪本來可以獨佔這個設計。
M Instead,|S it|V let|O every car maker|V use|O it|M for free.=它卻讓所有車廠免費使用。
S That small click|V is said to have *saved*|O at least a million lives.=據說那小小一聲「噠」，救了最少一百萬人。`,
        w: [['do more harm than good', 24, ['弊多於利', '做好事', '很有用'], 'In a crash|only the stomach', 'harm 是傷害，good 是好處：傷害比好處多。'], ['fasten', 59, ['扣緊', '加快', '剪斷'], 'with one hand', 'fast 也有「牢固」的意思，加 -en：令它牢固。'], ['saved', 8, ['拯救了', '儲蓄了', '保留了'], 'lives', '後面是 lives（生命）：拯救。']],
        q: [['舊式安全帶有什麼問題？', '只橫過肚子', '太長', '要兩個人扣', 1], ['新安全帶固定身體哪裏？', '胸口和腰', '頸和手', '肚子', 4], ['富豪怎樣處理這個設計？', '讓所有車廠免費用', '高價出售', '一直保密', 7]] },
      { k: 'news', t: '過關：全國一起轉右', head: 'The Morning Sweden Changed Sides', pic: 'dagenh', b: `
M For more than two hundred years,|S Swedes|V drove|A on the left.=二百多年來，瑞典人一直靠左行車。
S Their neighbours|V drove|A on the right,|- and|S so many crashes|V happened|A near the borders.=鄰國靠右，所以邊境附近常常發生意外。
M In 1955|S the people|V were asked,|- and|S 83 per cent|V voted|N to *stay as they were*.=1955 年舉行投票，八成三人投票維持不變。
S The government|V *went ahead* anyway.=政府還是照樣去做。

S The change|V came|M on Sunday, 3 September 1967.=轉變在 1967 年 9 月 3 日星期日來臨。
M At 4.50 in the morning,|S every car on the road|V had to stop.=早上四時五十分，路上每一輛車都要停下。
S Drivers|V moved|M slowly|A across to the other side,|- and|V waited.=司機慢慢駛到對面，然後等。
M At five o'clock|S they|V set off|M again.=五時正，他們再次出發。

M On the Monday,|S there|V were|O fewer accidents|M than on a normal Monday.=星期一，意外比平常的星期一還要少。
S Everybody|V was|C *terrified*,|- so|S everybody|V was|C careful.=人人都很害怕，所以人人都很小心。
M Within a few years,|S the numbers|V had crept|M back up.=幾年之內，數字又慢慢升回來了。`,
        w: [['stay as they were', 18, ['維持不變', '留在家裏', '轉去右邊'], 'The government went ahead anyway', '政府「照樣」去做，即是投票結果是不想變。'], ['went ahead', 25, ['照樣去做', '走在前面', '放棄了'], 'anyway', 'ahead 是向前：不理反對，繼續做。'], ['terrified', 44, ['非常害怕', '非常開心', '非常疲倦'], 'so everybody was careful', '人人都小心，因為人人都怕。']],
        q: [['為什麼要由左轉右？', '鄰國靠右，邊境多意外', '人人投票贊成', '新車太貴', 1], ['星期日早上五時發生什麼事？', '車在另一邊重新開出', '開始投票', '所有車停下', 7], ['星期一的意外為什麼少了？', '人人都很小心', '沒有人開車', '路變闊了', 9]] }
    ],
    lk: { t: '路上的多義字', tip: ['看後面跟着什麼字', '同一個字，放在 a car、a light、money 旁邊，意思都不同。先看左右兩個字，再翻字典。'], s: [
      ['park', 'pɑːk', 'You cannot {park} here after six.', '六點之後，這裏不准停車。', [['n', 'GARDEN', 'an open place with grass and trees', '公園'], ['v', 'CAR', 'to stop a car and leave it', '停車'], ['n', 'BUSINESS', 'an area with many offices', '商業園區']], 1, 'cannot 後面要一個動作，不是地方。'],
      ['fine', 'faɪn', 'He got a {fine} for driving too fast.', '他因為超速被罰款。', [['a', 'WELL', 'healthy and happy', '很好的'], ['a', 'THIN', 'very thin', '幼細的'], ['n', 'MONEY', 'money you pay for breaking a rule', '罰款'], ['a', 'WEATHER', 'sunny, not raining', '晴朗的']], 2, 'got a 後面要一樣東西；開車太快，就要付錢。'],
      ['light', 'laɪt', 'Wait until the {light} turns green.', '等到轉綠燈。', [['n', 'LAMP', 'a thing that shines', '燈'], ['a', 'NOT HEAVY', 'easy to lift', '輕的'], ['a', 'COLOUR', 'not dark', '淺色的'], ['v', 'FIRE', 'to make something start to burn', '點火']], 0, '會變綠色的：交通燈。'],
      ['exit', 'ˈeksɪt', 'Take the second {exit} at the roundabout.', '在迴旋處，走第二個出口。', [['n', 'DOOR', 'the door out of a building', '大門出口'], ['v', 'COMPUTER', 'to close a program', '退出程式'], ['n', 'ROAD', 'a road that leaves a bigger one', '分支路口']], 2, '在迴旋處，不是在大廈裏：是一條路。'],
      ['tank', 'tæŋk', 'The {tank} is almost empty; we need petrol.', '油箱差不多空了，我們要加油。', [['n', 'ARMY', 'a heavy army vehicle with a gun', '坦克'], ['n', 'FISH', 'a glass box for fish', '魚缸'], ['n', 'FUEL', 'the part that holds petrol', '油箱']], 2, '後面說 petrol（汽油）：裝油的那個。'],
      ['turn', 'tɜːn', 'We missed our {turn} and drove into the sea road.', '我們錯過了轉彎的路口，駛進了海邊的路。', [['v', 'GO ROUND', 'to move in a circle', '轉動'], ['n', 'GAME', 'the time when you can play', '輪到你'], ['v', 'CHANGE', 'to become something else', '變成'], ['n', 'ROAD', 'a place where you leave a road', '轉彎的路口']], 3, 'missed our 後面要一樣東西；在開車，就是路口。']] },
    wi: { t: '租來的車', head: 'The Car That Was Not Ours', from: 'ROAD TRIP BLOG', pic: 'car question', tip: ['每個小字都要有主人', '看見 it、them、this，立刻回頭找。one、so 也是代替：one 代替一樣東西，so 代替一件事。'], b: `
We rented a small white car from a man called Ivo.=我們向一個叫 Ivo 的人租了一輛白色小車。
{He} gave us two keys and a map with coffee on it.=他給我們兩條車匙和一張沾了咖啡的地圖。

At lunch we left the car outside a bakery.=午飯時，我們把車停在麵包店外面。
When we came out, three white cars were standing there, and {they} all looked the same.=出來的時候，那裏有三輛白色的車，看來全部一樣。
My wife tried the key, and the first {one} opened.=太太試一試車匙，第一輛開了。

We drove for an hour before I found a baby's shoe under my seat.=開了一小時，我才在座位下面找到一隻嬰兒鞋。
{It} was pink, and we have no children.=它是粉紅色的，而我們沒有孩子。
We turned round, and {this} was the best decision of the day.=我們掉頭回去，這是當天最好的決定。
A young mother was waiting with Ivo and a cake. "Keep driving safely," she said. We did {so}.=一位年輕媽媽和 Ivo 拿着蛋糕在等。「繼續小心開車。」她說。我們照做了。`,
      s: [[['a man called Ivo', 'a small white car', 'We'], 'he 是一個男人：Ivo。'], [['three white cars', 'two keys', 'a bakery'], '看來都一樣、停在外面的：三輛車。'], [['white cars', 'the key', 'My wife'], 'one 代替「一輛車」：the first white car。'], [["a baby's shoe", 'my seat', 'an hour'], '粉紅色，而且是小孩的：那隻鞋。'], [['We turned round', 'we have no children', 'We drove for an hour'], 'this 指剛做的整件事：掉頭回去。'], [['Keep driving safely', 'waiting with Ivo', 'the best decision'], 'did so ＝照做了，做剛才那句說的事。']] },
    bu: { t: '輪胎爆了', head: 'How to Change a Tyre', from: 'ROAD CARE', pic: 'car mpfix', tip: ['步驟有先後', 'First、Next、Once、Finally 說出先後。看見 the spare wheel，就要找它第一次出現的那句。'], b: `
You hear a bang, and the car starts to shake.=你聽到「砰」一聲，車開始震。
First, slow down and pull over to a safe, flat place.=首先，慢下來，靠邊停在安全平坦的地方。
Once you have stopped, turn on your warning lights.=停好之後，開警告燈。
Now look in the boot, where you will find a spare wheel and a jack.=現在打開車尾箱，裏面有後備輪胎和千斤頂。
Use the jack to lift the car until the old wheel is off the ground.=用千斤頂升起車，直到舊輪胎離地。
Take that wheel off and put the spare one on.=拆下那個輪胎，裝上後備的。
Finally, lower the car and drive slowly to the nearest garage.=最後，放下車，慢慢駛去最近的車房。`,
      x: ['Red cars are more expensive to insure.=紅色車的保險比較貴。', 'My uncle has driven a taxi for thirty years.=我舅父開了三十年的士。', 'Petrol went up again last week.=油價上星期又升了。'],
      s: [['First', 'First 是第一步：車在動，要先停。', [4, -1]], ['Once you have stopped', '「停好之後」：上一句才剛叫你停。', [5, -2]], ['Now', '安全了，才去拿工具。', [5, -3]], ['the jack', 'the jack 是上一句剛找到的千斤頂。', [6, -1]], ['that wheel', 'that wheel 是剛離地的舊輪胎。', [-2, -3]], ['Finally', 'Finally 是最後一步。', [-1, -2]]] },
    wd: [
      { n: '車的零件', w: ['steering wheel|O|方向盤|Keep both hands on the steering wheel.|雙手要放在方向盤上。', 'windscreen|O|擋風玻璃|A stone hit the windscreen.|一塊石頭打中擋風玻璃。', 'bonnet|O|車頭蓋|Smoke came out of the bonnet.|車頭蓋冒煙。', 'indicator|O|轉彎的燈號|Your left indicator is broken.|你左邊的燈號壞了。', 'dashboard|O|儀表板|A red light came on the dashboard.|儀表板亮起紅燈。', 'headlight|S|車頭燈|One headlight is not working.|有一盞車頭燈壞了。', 'number plate|O|車牌|Write down the number plate.|記下車牌號碼。', 'bumper|O|防撞桿|He scratched the back bumper.|他刮花了車尾的防撞桿。'] },
      { n: '路上看見的', w: ['roundabout|O|迴旋處|Go straight at the roundabout.|在迴旋處直去。', 'junction|O|路口|Turn left at the next junction.|下一個路口左轉。', 'toll|O|過路費|The bridge has a toll.|過這條橋要付費。', 'pedestrian|S|行人|Pedestrians have the right to cross first.|行人可以先過馬路。', 'detour|O|繞路|We took a long detour.|我們繞了很遠的路。', 'speed limit|O|車速限制|The speed limit is 50 here.|這裏限速五十。', 'kerb|O|行人路的邊緣|The wheel hit the kerb.|車輪撞到行人路邊緣。', 'dead end|O|死路|This street is a dead end.|這條街是死路。'] },
      { n: '開車的動作', w: ['accelerate|V|加速|Do not accelerate on a bend.|轉彎時不要加速。', 'reverse|V|倒車|I hate to reverse into a small space.|我很怕倒車入狹窄的車位。', 'give way|V|讓路|Give way to buses.|讓巴士先走。', 'overtake|V|超車|Never overtake on a bridge.|橋上不可以超車。', 'swerve|V|急轉避開|I had to swerve to miss a dog.|我要急轉避開一隻狗。', 'pull over|V|靠邊停車|The police told him to pull over.|警察叫他靠邊停車。', 'skid|V|打滑|Cars skid on ice.|車在冰上會打滑。', 'honk|V|按響號|Why did he honk at us?|他為什麼向我們按響號？'] },
      { n: '租車和出事', w: ['rental|O|租用|The rental is $40 a day.|租金每天四十元。', 'mileage|O|行車里數|What is the mileage of this car?|這輛車走了多少里？', 'flat tyre|O|爆胎|We had a flat tyre in the desert.|我們在沙漠爆胎。', 'dent|O|凹痕|There is a dent in the door.|車門有一處凹痕。', 'collision|S|碰撞|The collision closed the road.|那次碰撞令道路封閉。', 'tow truck|O|拖車|We waited an hour for a tow truck.|我們等拖車等了一小時。', 'rush hour|M|繁忙時間|Avoid the tunnel in rush hour.|繁忙時間不要走隧道。', 'jump-start|V|搭線啟動|Can you jump-start my car?|可以幫我搭線啟動車嗎？'] }
    ]
  });

  /* ═════ 第 69 站 移居 ═════ */
  S(69, {
    st: { n: '移居', can: '看得懂簽證信、入境表格和政府通知，知道要交什麼、哪一天前要走。', st: [73], art: 's69',
      more: ['一個字幾個意思，查字典選對那一個', '看見 they、such、so，知道指着什麼', '六張散開的紙條，砌回一段文字'] },
    tr: { n: '一串名詞', idea: '官方文件愛把幾個名詞排成一串，最後一個才是主角，前面的都在形容它。visa application fee：是一筆 fee（費用），什麼費用？申請簽證的。',
      ex: ['Please bring your *bank account details* so that we can pay you.', '最後是 details（資料）。什麼資料？銀行戶口的。', 'so that we can pay you'],
      l: [
        { n: '櫃枱和告示', s: [
          ['The *passport control queue* is long tonight; it may take an hour to get through.', '今晚檢查護照的人龍很長，可能要一小時才過得到。', ['檢查護照的人龍', '護照的照片', '控制人龍的職員'], 'is long tonight', '最後是 queue：是一條人龍。'],
          ['Stand behind the line until an *immigration officer* calls you.', '站在線後面，等入境處職員叫你。', ['入境處職員', '入境處大樓', '移民的朋友'], 'calls you', '最後是 officer：是一個人，會叫你。'],
          ['Put your bag on the belt at the *security check area*.', '在安檢區，把袋放上輸送帶。', ['安檢的地方', '保安的支票', '安全帶'], 'at the', '最後是 area：是一個地方。'],
          ['The *lost property office* found my umbrella in a day.', '失物認領處一天就找到我的傘。', ['失物認領處', '不見了的辦公室', '賣樓的公司'], 'found my umbrella', '最後是 office；property 是財物。'],
          ['You pay for the bus at the *ticket machine*, not to the driver.', '車費在售票機付，不是付給司機。', ['售票的機器', '機器的票', '驗票的人'], 'not to the driver', '最後是 machine：是一部機器。'],
          ['Follow the signs to the *baggage collection hall* and wait for your case.', '跟着指示牌去提取行李大堂，等你的行李箱。', ['拿行李的大堂', '一套行李箱', '收集大堂'], 'wait for your case', '最後是 hall：去那裏拿行李。']] },
        { n: '表格和信件', s: [
          ['The *visa application fee* is $150, and it is not refundable.', '簽證申請費是一百五十元，不能退款。', ['申請簽證的費用', '免費的簽證', '申請表'], 'is $150', '最後是 fee：是一筆錢。'],
          ['Write the *passport expiry date*: day, month, year.', '寫上護照到期日：日、月、年。', ['護照的到期日', '拿護照的日子', '過期的護照'], 'day, month, year', '最後是 date：是一個日期。'],
          ['Fill in this *address change form* if you move house.', '如果搬家，請填這張更改地址的表格。', ['更改地址的表格', '搬家的費用', '新的地址'], 'Fill in|if you move house', '最後是 form：要填的表格。'],
          ['We need a *criminal record check* to show that you have never broken the law.', '我們需要無犯罪紀錄證明，證明你從沒犯法。', ['查犯罪紀錄', '罪犯的唱片', '警察的支票'], 'never broken the law', '最後是 check：查一查有沒有犯過法。'],
          ['Your *residence permit card* has your photo on the front.', '你的居留證正面有你的照片。', ['居留許可證', '酒店的房卡', '生日卡'], 'has your photo on the front', '最後是 card：准許你居住的卡。'],
          ['Keep the *payment confirmation email*; you may need to print it.', '保留付款確認電郵，可能要列印出來。', ['確認付款的電郵', '用電郵付款', '欠款通知'], 'print it', '最後是 email：確認你已付款。']] }] },
    tx: [
      { k: 'visa', t: '簽證批了', from: 'BORDER AND VISA SERVICE', head: 'Notice of Visa Grant', seal: 'GRANTED', fa: 'f1', cells: [['Name', 'LAM, Siu Wai'], ['Visa type', 'Work, 2 years'], ['Entries', 'Multiple'], ['Must arrive by', '30 June 2027']], b: `
- Dear Ms Lam,=林女士：
S Your application for a work visa|V has been *granted*.=你的工作簽證申請已經獲批。
S You|V do not need|O a label|A in your passport.=你的護照上不需要貼簽證。
S Your details|V are kept|A in our system.=你的資料保存在我們的系統裏。

S You|V may enter and leave|O the country|M *as often as you like*|M until the visa ends.=簽證到期之前，你可以自由出入境，次數不限。
S You|V may not work|M for any other *employer*|M without telling us first.=未通知我們之前，你不可以替其他僱主工作。
S You|V must have|O your address|C updated|M within 14 days of moving.=搬家之後十四天內，必須更新地址。

V Please carry|O a copy of this letter|M when you travel,|- so as not to|V be delayed|A at the airport.=旅行時請帶備這封信的副本，以免在機場受阻。`,
        w: [['granted', 46, ['獲批准', '被拒絕', '已遺失'], 'You may enter', '下面說可以入境，所以是「批准了」。'], ['as often as you like', 28, ['次數不限', '只限一次', '每星期一次'], 'until the visa ends', 'often 是經常：你想幾多次都可以。'], ['employer', 48, ['僱主', '員工', '遊客'], 'work', 'employ（僱用）＋ er：請你工作的人。']],
        q: [['護照上會有簽證貼紙嗎？', '沒有，資料在系統裏', '有，要自己貼', '到機場才貼', 2], ['想替另一家公司工作，要怎樣？', '先通知他們', '隨時可以', '重新拍照', 5], ['搬家之後要做什麼？', '十四天內更新地址', '立刻離境', '什麼都不用做', 6]] },
      { k: 'talk', t: '在入境櫃枱', av: 'guard', pic: 'pport stamp', vo: 'mf', b: `
A>- Next, please.|S What|V 's|C the purpose of your visit?=下一位。你來這裏的目的是什麼？
B>- Holiday.|- And|S my sister's wedding.=度假，還有我姐姐的婚禮。
A>M How long|V are|S you|V staying?=你會逗留多久？
B>- Twelve days.|S I|V fly|C home|M on the 20th.=十二天，二十號飛回家。
A>O Where|V will|S you|V be staying?=你會住在哪裏？
B>A With my sister.|S Here|V is|O her address.=住在姐姐家裏。這是她的地址。
A>V Do|S you|V have|O anything to *declare*?|- Meat, fruit, plants?=有沒有東西要申報？肉類、水果、植物？
B>- Only|O a *homemade* cake.=只有一個自家製蛋糕。
A>V Is|S there|O any meat|A in it?=裏面有肉嗎？
B>- It|V 's|C a wedding cake.|- I hope not!=那是結婚蛋糕，希望沒有吧！
A>V Look|A at the camera,|- please.|- And|O your right hand|A on the glass.=請望着鏡頭。右手放在玻璃上。
A>- All done.|V *Enjoy your stay*.=好了，祝你旅途愉快。`,
        w: [['declare', 46, ['申報', '宣戰', '購買'], 'Meat, fruit, plants', '過關時問你有沒有帶這些：要主動說出來。'], ['homemade', 7, ['自己家裏做的', '蓋房子的', '工廠做的'], 'cake', 'home（家）＋ made（做）。'], ['Enjoy your stay', 10, ['祝你玩得開心', '你不准逗留', '你要留下來'], 'All done', '辦完了，說一句客氣話。']],
        q: [['這個人來做什麼？', '度假和參加婚禮', '工作', '讀書', 1], ['會住在哪裏？', '姐姐家', '酒店', '機場', 5], ['蛋糕有什麼問題要查？', '裏面有沒有肉', '有沒有寫名字', '夠不夠大', 8]] },
      { k: 'mail', t: '給新同事的安頓清單', from: 'Priya, People Team', sub: 'Your first two weeks here', b: `
- Dear Wai,=阿慧：
S We|V are|C so glad|D that you are joining us.|V Here is|O a short list|M for your first days.=很高興你加入我們。這是你頭幾天的清單。

M On day one,|V get|O a local phone number.|S You|V can't open|O a bank account|M without one.=第一天，辦一個本地電話號碼。沒有它，開不了銀行戶口。
M In the first week,|V have|O your *fingerprints*|C taken|A at the City Office.=第一個星期，去市政廳打指模。
V Take|O your passport and two photos.|S They|V open|M at 9;|S the queue|V starts|M at 7.=帶護照和兩張照片。他們九點開門，人龍七點就開始。

S Your flat|V is|C *furnished*,|- so|S you|V only need|O sheets and a *kettle*.=你的房子有家具，所以你只需要牀單和熱水壺。
M As far as schools are concerned,|S our colleague Tom|V knows|O everything.=說到學校，同事 Tom 什麼都知道。

S The third week|V is|C often the hardest.|M If you feel homesick,|S that|V is|C normal.=第三個星期通常最難過。如果想家，那很正常。
V Knock|A on my door.|S I|V have|O tea.=來敲我的門，我有茶。
- Priya=Priya`,
        w: [['fingerprints', 32, ['指模', '手套', '指甲油'], 'have your|taken at the City Office', 'finger 是手指，print 是印：手指印。'], ['furnished', 24, ['有家具的', '空的', '燒過的'], 'you only need sheets', '只差牀單和水壺，即是家具都齊了。'], ['kettle', 32, ['熱水壺', '小貓', '睡牀'], 'I have tea', '想喝茶，要先有它。']],
        q: [['為什麼要先辦電話號碼？', '沒有就開不了戶口', '方便叫外賣', '公司規定', 2], ['最好幾點去市政廳？', '七點左右就去排隊', '中午', '關門前', 4], ['第三個星期覺得難過怎麼辦？', '找 Priya 喝茶', '立刻回家鄉', '不要告訴別人', 8]] },
      { k: 'wiki', t: '沒有國家的人的護照', from: 'OPEN PAGES', head: 'Nansen Passport', sub: 'A paper for people without a country', pic: 'nansen', box: [['First used', '1922'], ['Named after', 'Fridtjof Nansen'], ['Given to', 'about 450,000 people'], ['Ended', '1938']], heads: ['Why it was needed', 'What it did', 'Who carried one'], b: `
M After the First World War,|S hundreds of thousands of people|V had lost|O not only their homes but their *nationality*.=第一次世界大戰之後，數十萬人不但失去家園，也失去國籍。
S They|V were|C *stateless*:|S no country|V would give|O them|O a passport.=他們沒有國籍：沒有國家願意發護照給他們。
M Without papers,|S they|V could not cross|O a border|N to find work.=沒有文件，他們不能越過邊境找工作。

S Fridtjof Nansen, a Norwegian explorer,|V asked|O governments|N to accept a new paper.=挪威探險家南森，請各國政府承認一種新文件。
S It|V did not give|O anyone|O a country,|- but|S it|V *let*|O them|V travel.=它不會給人一個國家，但是讓他們可以旅行。
S More than fifty governments|V agreed|N to accept it.=超過五十個政府同意承認它。

S The painter Marc Chagall|V had|O one,|- and so did|S the composer Igor Stravinsky.=畫家夏加爾有一本，作曲家史特拉汶斯基也有。
S Most of the others|V were|C farmers, cooks, drivers and children.=其餘大部分是農夫、廚師、司機和孩子。`,
        w: [['nationality', 57, ['國籍', '全國', '天然'], 'no country would give them a passport', 'nation 是國家：屬於哪一個國家。'], ['stateless', 14, ['沒有國籍的', '沒有房子的', '沒有錢的'], 'no country would give them a passport', 'state（國家）＋ less（沒有）。'], ['let', 26, ['讓', '出租', '阻止'], 'them travel', 'let ＋人＋動作：讓他們旅行。']],
        q: [['他們為什麼拿不到護照？', '沒有國家承認他們', '沒有錢', '不會寫字', 1], ['這種文件可以做什麼？', '出國旅行、找工作', '得到新國籍', '免費乘船', 4], ['下面哪個人有這種護照？', '夏加爾', '南森的太太', '五十個總理', 6]] },
      { k: 'gov', t: '過關：還欠三份文件', from: 'BORDER AND VISA SERVICE', head: 'We Need More Information', pic: 'pport question', b: `
- Dear Applicant,=申請人：
S We|V cannot make|O a decision on your family visa|M yet.=我們暫時未能決定是否批出你的家庭簽證。
S The following papers|V are|C missing or not clear.=以下文件欠缺或者不清楚。

- 1.|S Your child's *birth certificate*.|S The copy|V you sent|V is cut off|A at the bottom.=一、你孩子的出生證明。你寄來的副本，底部被切掉了。
- 2.|O Proof|D that you have lived at the same address for a year,|- such as|O bills or a rental contract.=二、證明你在同一地址住滿一年的文件，例如帳單或者租約。
- 3.|O A *translation*|D of any paper that is not in English,|C signed by the translator.=三、非英文文件的翻譯本，要有譯者簽名。

V Please have|O them|C ready|- and|V upload|O them|M by 5 p.m. on 12 March.=請準備好，在三月十二日下午五時之前上載。
M If we do not hear from you,|S your application|V will be refused,|- and|S the fee|V will not be returned.=如果收不到你的回覆，申請會被拒絕，費用也不會退回。
V Do not book|O flights|M until you have our *final* decision.=收到我們的最後決定之前，不要訂機票。`,
        w: [['birth certificate', 69, ['出生證明', '生日蛋糕', '畢業證書'], "Your child's", '最後是 certificate（證明）：什麼證明？出生。'], ['translation', 14, ['翻譯本', '交通工具', '簽名'], 'not in English', '不是英文的文件，就要有這樣東西。'], ['final', 27, ['最後的', '第一個', '免費的'], 'yet', '前面說「暫時未決定」（yet），等到最後那個決定。']],
        q: [['出生證明有什麼問題？', '副本底部被切掉', '沒有簽名', '寫錯名字', 3], ['三月十二日之前沒有回覆會怎樣？', '申請被拒，也不退錢', '可以遲一個月', '會打電話提醒', 7], ['現在應該訂機票嗎？', '不應該，等最後決定', '應該，快點訂', '訂了再告訴他們', 8]] }
    ],
    lk: { t: '表格上的多義字', tip: ['指路字下面還有解釋', '指路字只是門牌，最後還是要讀那句英文解釋，再放回句子裏試一次：通順，就是它。'], s: [
      ['state', 'steɪt', 'Please {state} the reason for your visit.', '請說明你來訪的原因。', [['n', 'CONDITION', 'how good or bad something is', '狀況'], ['n', 'COUNTRY', 'a country and its government', '國家'], ['v', 'SAY', 'to say or write clearly', '清楚說明']], 2, 'Please 後面要一個動作：說明原因。'],
      ['issue', 'ˈɪʃuː', 'The office will {issue} your card in ten days.', '辦事處會在十天內發出你的卡。', [['n', 'PROBLEM', 'something people worry about', '問題'], ['v', 'GIVE', 'to give someone an official paper', '發出'], ['n', 'MAGAZINE', 'one number of a magazine', '一期雜誌']], 1, 'will 後面要動作；對象是一張卡。'],
      ['subject', 'ˈsʌbdʒɪkt', 'Write your case number in the {subject} of the email.', '在電郵標題寫上檔案編號。', [['n', 'SCHOOL', 'something you study', '學科'], ['n', 'EMAIL', 'the line that says what it is about', '標題'], ['n', 'GRAMMAR', 'the doer in a sentence', '主語']], 1, 'of the email：電郵的那一行。'],
      ['stamp', 'stæmp', 'The officer put a {stamp} in my passport.', '職員在我的護照上蓋了印。', [['n', 'POST', 'a small paper you stick on a letter', '郵票'], ['v', 'FOOT', 'to put your foot down hard', '踩腳'], ['n', 'MARK', 'an official mark made with ink', '印章']], 2, '職員蓋在護照上的：一個印。'],
      ['minor', 'ˈmaɪnə', 'A {minor} cannot travel without a letter from a parent.', '未成年的人，沒有家長信不可以出行。', [['a', 'SMALL', 'not very important', '輕微的'], ['n', 'PERSON', 'someone under 18', '未成年人'], ['a', 'MUSIC', 'a scale that often sounds sad', '小調的']], 1, 'A 後面是一個會旅行、有家長的人。'],
      ['table', 'ˈteɪbl', 'See the {table} on page 2 for the fees.', '費用請看第二頁的列表。', [['n', 'FURNITURE', 'a flat top with legs', '桌子'], ['v', 'MEETING', 'to ask a meeting to discuss something', '提出議案'], ['n', 'LIST', 'facts in rows and columns', '列表']], 2, '在第二頁、寫着費用：一個表。']] },
    wi: { t: '搬家的箱子', head: 'Eleven Boxes', from: 'NEW IN TOWN', pic: 'box home', tip: ['such、so、the same 都要有主人', 'such 是「這一類」，do so 是「這樣做」，the latter 是「後面那個」，the former 是「前面那個」。'], b: `
When we moved, we were allowed only eleven boxes.=我們移居的時候，只准帶十一個箱子。
My husband packed books, and I packed plates.=丈夫收拾書，我收拾碟子。
The former arrived safely; {the latter} did not.=前者安全到達，後者沒有。

Nine of the boxes came in May.=九個箱子在五月到了。
The other {two} are still somewhere at sea.=另外兩個還在海上某處。
The company told us to fill in a claim form, and we {did so} three times.=公司叫我們填索償表，我們填了三次。

In June a neighbour rang our bell with six old plates.=六月，一位鄰居帶着六隻舊碟子來按門鈴。
{She} had heard about our boxes from the postman.=她從郵差那裏聽說了我們的箱子。
"I was new here once," she said. "People told me I would stop feeling lost. {They} were right."=「我也曾經是新來的，」她說，「別人告訴我，慢慢就不會覺得迷失。他們說得對。」
The plates do not match, but I would not change {them} for new ones.=那些碟子不成一套，但是給我新的也不換。`,
      s: [[['plates', 'books', 'boxes'], 'the latter 是「後面那個」：書在前，碟在後。'], [['boxes', 'plates', 'books'], 'two 是省了字：the other two boxes。'], [['fill in a claim form', 'came in May', 'told us'], 'did so：照做了，做的是「填表」。'], [['a neighbour', 'The company', 'My husband'], 'she 是一個女人：按門鈴的鄰居。'], [['People', 'our boxes', 'six old plates'], 'they 是告訴她那句話的人。'], [['The plates', 'our boxes', 'People'], '不肯換走的東西：那些碟子。']] },
    bu: { t: '第一個冬天', head: 'My First Winter', from: 'LETTERS FROM AWAY', pic: 'snow home', tip: ['however 轉彎，such 找例子', 'However 前面和後面相反。such a mistake：上一句一定剛說了一個錯。'], b: `
I moved from Hong Kong to a small town in the north in October.=十月，我由香港搬到北部一個小鎮。
Everyone there told me to buy proper boots.=那裏人人都叫我買一對像樣的靴。
However, I thought my old running shoes were good enough.=不過，我覺得舊跑鞋已經夠好。
Such mistakes are only made once.=這種錯，一生只會犯一次。
On the first icy morning, I fell three times before the bus stop.=第一個結冰的早上，還未走到巴士站，我已經跌了三次。
The third time, the bus driver got out and helped me up.=第三次，巴士司機下車扶我起來。
The next day a pair of boots was waiting on his front seat, in my size.=第二天，他的前排座位放了一對靴，剛好是我的尺碼。`,
      x: ['Running shoes come in many colours.=跑鞋有很多顏色。', 'The north also has very good cheese.=北部的芝士也很好吃。', 'Buses are free for people over seventy.=七十歲以上的人坐巴士免費。'],
      s: [['there', 'there 就是上一句的小鎮。', [3, -1]], ['However', '人人都這樣說，但是我不聽：however 轉彎。', [5, -2]], ['Such mistakes', 'such mistakes：上一句正是一個錯。', [6, -3]], ['On the first icy morning', '說完「犯錯」，就說出事情經過。', [6, -1]], ['The third time', '上一句說跌了三次。', [6, -3]], ['his front seat', 'his 是巴士司機；第二天，所以在最後。', [-1, -2]]] },
    wd: [
      { n: '過關', w: ['immigration|O|入境處；移民|Immigration was quick today.|今天過入境處很快。', 'customs|O|海關|Customs opened my bag.|海關打開了我的袋。', 'arrival card|O|入境卡|Fill in the arrival card on the plane.|在飛機上填好入境卡。', 'fingerprint|O|指模|They took my fingerprints.|他們替我打指模。', 'itinerary|O|行程表|Print your itinerary.|把行程表列印出來。', 'no entry|M|不准進入|The sign says no entry.|牌上寫着不准進入。', 'transit|M|轉機；過境|We spent six hours in transit.|我們轉機等了六小時。', 'checkpoint|A|檢查站|Stop at the next checkpoint.|在下一個檢查站停下。'] },
      { n: '申請簽證', w: ['applicant|S|申請人|Each applicant needs two photos.|每位申請人要交兩張照片。', 'consulate|S|領事館|The consulate is closed on Friday.|領事館星期五休息。', 'nationality|O|國籍|What is your nationality?|你是什麼國籍？', 'birth certificate|O|出生證明|I lost my birth certificate.|我遺失了出生證明。', 'expiry date|O|到期日|Check the expiry date.|查一查到期日。', 'overstay|V|逾期居留|Do not overstay your visa.|不要逾期居留。', 'dependant|S|受養人|She came as my dependant.|她以我受養人的身份來。', 'grant|V|批出|They may grant you a visa.|他們可能會批出簽證給你。'] },
      { n: '安頓下來', w: ['homesick|C|想家的|I felt homesick at New Year.|新年時我很想家。', 'culture shock|O|文化衝擊|Culture shock is normal.|文化衝擊很正常。', 'newcomer|S|新來的人|The club welcomes newcomers.|那個會歡迎新來的人。', 'relocate|V|搬遷|The company will relocate us.|公司會安排我們搬遷。', 'furnished|C|有家具的|We rented a furnished flat.|我們租了一個有家具的單位。', 'kettle|O|熱水壺|Put the kettle on.|燒一壺水吧。', 'settler|S|移居者|The first settlers built this road.|最早的移居者建了這條路。', 'adjust|V|適應|It takes time to adjust.|適應需要時間。'] },
      { n: '文件上的動作', w: ['certify|V|證明屬實|A lawyer must certify the copy.|副本要由律師證明屬實。', 'enclose|V|隨信附上|I enclose two photos.|隨信附上兩張照片。', 'deport|V|驅逐出境|They can deport you for this.|他們可以因此驅逐你出境。', 'waive|V|豁免|They agreed to waive the fee.|他們同意豁免費用。', 'reapply|V|重新申請|You can reapply after six months.|六個月後可以重新申請。', 'resubmit|V|再次提交|Please resubmit the form.|請再次提交表格。', 'notify|V|通知|Notify us if you move.|搬家請通知我們。', 'comply|V|遵守|You must comply with the rules.|你必須遵守規則。'] }
    ]
  });

  /* ═════ 第 70 站 照顧 ═════ */
  S(70, {
    st: { n: '照顧', can: '看得懂保母字條、獸醫單張和育兒文章：怎樣照顧小孩和寵物。', st: [74], art: 's70',
      more: ['一個字幾個意思，查字典選對那一個', '看見 it、one、both，知道指着什麼', '六張散開的紙條，砌回一段文字'] },
    tr: { n: '小小的尾巴', idea: '有些字尾是說「細小」：-let 和 -ling（piglet 小豬、duckling 小鴨）。對小孩說話，又愛加 -y、-ie：tummy 是肚子，doggy 是狗狗。',
      ex: ['The farm has a pig with nine pink *piglets*.', 'pig ＋ let：細小的豬，就是豬寶寶。', 'a pig with nine'],
      l: [
        { n: '-let 和 -ling', s: [
          ['Five yellow *ducklings* swam in a line behind their mother.', '五隻黃色小鴨排成一行，跟着媽媽游水。', ['小鴨', '大白鵝', '釣魚的人'], 'behind their mother', 'duck ＋ ling：小鴨。'],
          ['The hospital gave us a *booklet*, only eight pages long.', '醫院給我們一本小冊子，只有八頁。', ['小冊子', '百科全書', '書櫃'], 'only eight pages', 'book ＋ let：薄薄的小書。'],
          ['Tiny *droplets* of milk were still on her chin.', '她的下巴還有一點點小奶滴。', ['小水滴', '奶瓶', '傷口'], 'Tiny', 'drop（滴）＋ let：很小的一滴。'],
          ['An *owlet* fell from the nest, so we called the bird centre.', '一隻小貓頭鷹從巢裏掉下來，我們打電話給雀鳥中心。', ['小貓頭鷹', '老鷹蛋', '一根羽毛'], 'fell from the nest', 'owl ＋ let：貓頭鷹寶寶。'],
          ['We planted a *seedling* no taller than my finger.', '我們種了一棵小苗，不比我的手指高。', ['小苗', '大樹', '花瓶'], 'no taller than my finger', 'seed（種子）＋ ling：剛長出來的小苗。'],
          ['A *streamlet* ran through the garden, thin enough to step over.', '一條小溪流過花園，窄得一步就跨過。', ['小溪', '大河', '火車路'], 'thin enough to step over', 'stream（溪）＋ let：很窄的溪。']] },
        { n: '對小孩說話：-y、-ie', s: [
          ['My *tummy* hurts. I ate too much cake.', '我肚肚痛，吃了太多蛋糕。', ['肚子', '牙齒', '玩具'], 'I ate too much cake', '吃太多，痛的是哪裏？'],
          ['He will not sleep without his old blue *blankie*.', '沒有那張藍色舊毛毯，他不肯睡。', ['小毛毯', '哥哥', '空白的紙'], 'will not sleep without', 'blanket 剪短，加 -ie：小毛毯。'],
          ['Look, a *doggy*! Can I touch it?', '看，狗狗！我可以摸牠嗎？', ['狗狗', '洋娃娃', '雪糕'], 'Can I touch it', 'dog 加 -y，是小孩的叫法。'],
          ['Say "*nighty-night*" to Grandma and close your eyes.', '跟婆婆說晚安，閉上眼睛。', ['晚安', '早安', '多謝'], 'close your eyes', 'night 加 -y，說兩次：哄小孩睡覺。'],
          ['She has learned to use the *potty*, so no more nappies!', '她學會用便盆了，以後不用尿布！', ['小孩的便盆', '花盆', '湯匙'], 'no more nappies', 'pot ＋ y：不用尿布，就用它。'],
          ['Hold the *horsey* tight. It goes up and down!', '抓緊馬馬，牠會上上落落！', ['馬馬', '升降機', '氣球'], 'Hold|tight|up and down', 'horse 加 -y：小孩騎的木馬。']] }] },
    tx: [
      { k: 'fridge', t: '冰箱門上的字條', head: 'For Nina, our babysitter', mags: ['star', 'cat', 'heart'], b: `
- Hi Nina!=Nina，你好！
S Leo|V eats|M at six.|S He|V will say|O he is not hungry.|S He|V is.=Leo 六點吃飯。他會說不餓，其實他餓。
V Keep|O him|A *away from*|O the biscuits.=不要讓他接近餅乾。

S Bedtime|V is|C half past seven:|O bath, one story, light off.=七點半睡覺：洗澡、一個故事、關燈。
S One story|V means|O one.|S He|V *is good at*|O asking for four.=說一個就是一個，他很會討到四個。
M If he wakes up,|V don't pick|O him|M up;|V just sing.=如果他醒了，不要抱起他，唱歌就可以。

S The cat|V has eaten.|S She|V will tell|O you|O she hasn't.=貓已經吃過了，牠會告訴你還沒有。
S Our numbers|V are|A on the wall.|S We|V 'll be|C back|M by eleven.=我們的電話在牆上，十一點之前回來。
S There|V is|O cake|A behind the milk.|S That one|V is|C *for you*.=牛奶後面有蛋糕，那是給你的。`,
        w: [['away from', 25, ['遠離', '放在旁邊', '塞滿'], 'the biscuits', 'away 是「走開」：不讓他接近餅乾。'], ['is good at', 26, ['很擅長', '對人很好', '不喜歡'], 'asking for four', '說好一個，他會討到四個：很有本事。'], ['for you', 9, ['留給你的', '留給貓的', '留給 Leo 的'], 'Our numbers', '字條是寫給 Nina 的，you 就是她。']],
        q: [['Leo 說不餓，應該怎樣？', '照樣給他吃飯', '給他餅乾', '讓他去睡', 1], ['孩子半夜醒了怎麼辦？', '唱歌，不要抱起', '立刻抱起他', '再說四個故事', 5], ['貓要再餵嗎？', '不用，已經吃過', '要，牠很餓', '餵牠蛋糕', 6]] },
      { k: 'talk', t: '看獸醫', av: 'doc', pic: 'dog plus', vo: 'fm', b: `
A>- So|S this|V is|C Biscuit.|S What|V 's|C the matter|D with him?=這就是餅乾仔。牠怎麼了？
B>S He|V won't eat|O his breakfast,|- *let alone*|V go|A for a walk.=牠連早餐也不肯吃，更不用說散步。
A>M How long|V has|S this|V been going on?=這樣多久了？
B>M Since Sunday.|S We|V had|O a children's party.=由星期日開始。我們辦了一個兒童派對。
A>V Could|S he|V have eaten|O something?=牠會不會吃了什麼東西？
B>- Well,|S we|V are missing|O three balloons.=嗯，我們少了三個氣球。
A>S I|V see.|V Let|O me|V feel|O his *tummy*.|S It|V 's|C very *swollen*.=明白了。讓我摸摸牠的肚子。脹得很厲害。
B>V Is|S he|V going to be|C all right?=牠會沒事嗎？
A>S We|V 'll take|O a picture of his inside.|S There|V 's|O no point|N in guessing.=我們照一照牠裏面。猜也沒有用。
B>V Will|S it|V hurt|O him?=會弄痛牠嗎？
A>S It|V hurts|O you|M more than him:|S it|V 's|C two hundred dollars.=你比牠更痛：要二百元。`,
        w: [['let alone', 34, ['更不用說', '讓牠獨處', '除了'], "won't eat his breakfast", '早餐也不吃，散步就更加不可能。'], ['tummy', 70, ['肚子', '舌頭', '尾巴'], 'have eaten something', '懷疑吃錯東西，醫生要摸哪裏？'], ['swollen', 24, ['脹起來', '很瘦', '很冷'], 'missing three balloons', '吞了氣球，肚子會怎樣？']],
        q: [['狗由哪天開始不舒服？', '星期日', '今天早上', '上個月', 3], ['牠可能吃了什麼？', '氣球', '生日蛋糕', '餅乾', 5], ['醫生最後那句是什麼意思？', '費用不便宜', '主人受傷了', '狗會很痛', 10]] },
      { k: 'op', t: '超市裏的兩歲小孩', from: 'FAMILY PAGES', who: 'Martin Oakes', fa: 'staff', head: 'The Banana War', pic: 'kid cart', b: `
S My daughter|V is|C two.|M Last week|S she|V lay down|A on the supermarket floor|- and|V screamed.=我的女兒兩歲。上星期，她躺在超級市場的地上大叫。
S The reason|V was|C a banana.|S I|V had opened|O it.=原因是一隻香蕉。我把它剝開了。

S I|V tried|O everything.=我什麼方法都試過。
S It|V was|C *no use* explaining.|S It|V was|C no use closing|O the banana.=解釋沒有用，把香蕉合起來也沒有用。
S People|V stared.|S An old man|V whispered,|O "Good *lungs*."=人人盯着我們。一位老伯低聲說：「肺真好。」

M Then|S I|V remembered|O what my own mother used to do.=然後我想起自己的媽媽以前怎樣做。
S I|V lay down|A next to her|- and|V said|M quietly,|O "It was a very good banana."=我躺在她旁邊，輕輕說：「那是一隻很好的香蕉。」
S She|V stopped.|S She|V looked|A at the ceiling.|O "Yes,"|S she|V said.=她停了，看着天花板。「是的。」她說。

S A *tantrum*|V is|C not a fight|N to be won.=發脾氣，不是一場要打贏的仗。
S It|V is|C a small person|D with a very big feeling.=那是一個小小的人，有一個很大的感受。`,
        w: [['no use', 26, ['沒有用', '不准用', '不用付錢'], 'I tried everything', '什麼都試過，還是不行：no use ＋ -ing。'], ['lungs', 51, ['肺', '嘴唇', '長腿'], 'screamed', '叫得這麼大聲，是身體哪個部分好？'], ['tantrum', 24, ['發脾氣', '睡午覺', '玩遊戲'], 'lay down on the supermarket floor|screamed', '前面整段都在形容：躺在地上大叫。']],
        q: [['女兒為什麼大叫？', '爸爸剝開了香蕉', '她肚子餓', '她跌倒了', 1], ['最後什麼有效？', '躺在她旁邊，說一句話', '買一隻新香蕉', '大聲罵她', 6], ['作者怎樣看小孩發脾氣？', '感受太大，不是打仗', '一定要打贏', '要趕快離開', 9]] },
      { k: 'bio', t: '貓站長小玉', from: 'WORKING ANIMALS', head: 'Tama', sub: '1999–2015 · Stationmaster', pic: 'tama', cells: [['1999', 'born near the station'], ['2007', 'gets the job'], ['2009', 'her own train'], ['2015', 'dies, aged 16']], b: `
M In 2006|S a small railway line in Wakayama, Japan,|V was losing|O so much money|M that its stations had no staff left.=2006 年，日本和歌山一條小鐵路線虧蝕嚴重，車站連職員也沒有。
S A cat called Tama|V lived|A next to Kishi, the last stop.=一隻叫小玉的貓，住在終點貴志站旁邊。
S The people of the shop|D who fed her|V asked|O the company|N to let her stay.=餵牠的店家請求公司讓牠留下。

M In January 2007|S the president|V made|O her|C stationmaster.=2007 年 1 月，社長任命牠做站長。
S Her pay|V was|C cat food.|S Her *duties*|V were|C to sit by the gate|- and|V wear|O a small hat.=牠的薪水是貓糧，職責是坐在閘口、戴一頂小帽子。
S Visitors|V *poured in*|A from all over the world.=遊客由世界各地湧來。
M In a single year|S she|V is said to have brought|O about ten million dollars|A to the area.=據說她一年就為當地帶來約一千萬美元。

M When she died in 2015,|S around three thousand people|V came|A to her *funeral*.=2015 年牠離世，大約三千人來到牠的葬禮。
S The next stationmaster|V was|C a cat, too.=下一任站長，也是一隻貓。`,
        w: [['duties', 14, ['職責', '薪水', '玩具'], 'sit by the gate|wear a small hat', '後面說牠要做什麼：工作上的責任。'], ['poured in', 28, ['湧進來', '倒水進去', '下大雨'], 'from all over the world', '人像水一樣倒進來：很多人來。'], ['funeral', 5, ['葬禮', '生日會', '開幕禮'], 'When she died', '離世之後，人們去的儀式。']],
        q: [['鐵路公司當時有什麼問題？', '虧蝕，沒錢請職員', '貓太多', '火車太舊', 0], ['小玉的工作是什麼？', '戴帽子，坐在閘口', '開火車', '賣票', 4], ['下一任站長是誰？', '另一隻貓', '店主', '社長', 8]] },
      { k: 'news', t: '過關：像一條牛油的熊貓', head: 'Born Pink, Blind and the Size of a Stick of Butter', pic: 'pandab', b: `
S A mother giant panda|V weighs|O about a hundred kilos.=一隻大熊貓媽媽重約一百公斤。
S Her newborn|V weighs|O about a hundred *grams*,|D the same as a stick of butter.=她剛出生的寶寶只重約一百克，跟一條牛油差不多。
S A human baby|V is|C about a twentieth of its mother's weight.|S A panda|V is|C about a nine-hundredth.=人類嬰兒的體重大約是媽媽的二十分之一，熊貓只有大約九百分之一。

S The *cub*|V is|C pink and almost hairless.|S It|V cannot see,|- let alone|V walk.=熊貓寶寶是粉紅色的，差不多沒有毛。牠看不見，更不用說走路。
S The black patches|V appear|M after about a week,|- and|S the eyes|V open|M at about six weeks.=大約一星期後，黑色的毛斑出現；大約六星期後，眼睛張開。

M For the first days,|S the mother|V *hardly* puts|O it|M down.=頭幾天，媽媽幾乎不肯放下牠。
S She|V holds|O it|A against her chest|M with one huge paw,|- and|V does not leave|N even to eat or drink.=她用一隻大手掌把牠抱在胸前，連吃喝也不離開。
M A year later,|S that stick of butter|V can weigh|O more than thirty kilos.=一年之後，那條「牛油」可以重過三十公斤。`,
        w: [['grams', 21, ['克', '公斤', '祖母'], 'a stick of butter', '像一條牛油那麼重：是很小的單位。'], ['cub', 24, ['熊的寶寶', '杯子', '飼養員'], 'cannot see', '前面說剛出生的寶寶，這裏換一個叫法。'], ['hardly', 8, ['幾乎不', '很用力', '經常'], 'does not leave', 'hardly 不是 hard：是「差不多沒有」。']],
        q: [['熊貓寶寶出生時多重？', '約一百克', '約一公斤', '約一百公斤', 1], ['眼睛什麼時候張開？', '約六星期後', '出生那天', '一年後', 5], ['頭幾天媽媽怎樣做？', '一直抱着，不吃不喝', '出去找食物', '把寶寶放在草上', 7]] }
    ],
    lk: { t: '小的那個', tip: ['先看詞性，刪走一半', '空位前面有 a、the，就找名詞；前面有 to、will，就找動詞。詞性不對的先刪走，剩下的再讀解釋。'], s: [
      ['pet', 'pet', 'You can {pet} the cat, but not on the stomach.', '你可以摸那隻貓，但不要摸肚子。', [['n', 'ANIMAL', 'an animal you keep at home', '寵物'], ['v', 'TOUCH', 'to touch an animal gently', '輕輕摸'], ['a', 'FAVOURITE', 'that you like most', '最喜歡的']], 1, 'can 後面要動作：輕輕摸。'],
      ['change', 'tʃeɪndʒ', 'Can you {change} the baby? She is wet.', '你可以替寶寶換尿布嗎？她濕了。', [['v', 'DIFFERENT', 'to become different', '改變'], ['n', 'COINS', 'small money you get back', '找回的零錢'], ['v', 'BABY', 'to put a clean nappy on', '換尿布'], ['v', 'BUS', 'to get off one and onto another', '轉車']], 2, '後面是 baby，而且濕了：換尿布。'],
      ['cold', 'kəʊld', 'The twins both have a {cold}, so nobody slept.', '兩個孩子都傷風了，沒有人睡得着。', [['a', 'WEATHER', 'not warm', '寒冷的'], ['a', 'PERSON', 'not friendly', '冷淡的'], ['n', 'ILLNESS', 'an illness of the nose and throat', '傷風']], 2, 'have a 後面要一樣東西：傷風。'],
      ['rock', 'rɒk', 'If you {rock} the cradle gently, he will sleep.', '輕輕搖搖籃，他就會睡。', [['n', 'STONE', 'a big stone', '石頭'], ['v', 'MOVE', 'to move slowly from side to side', '輕輕搖'], ['n', 'MUSIC', 'loud music with a strong beat', '搖滾樂']], 1, 'you 後面要動作；gently 是輕輕地。'],
      ['train', 'treɪn', 'It took two months to {train} our puppy.', '我們花了兩個月訓練小狗。', [['n', 'RAILWAY', 'a line of carriages on rails', '火車'], ['v', 'TEACH', 'to teach someone how to do something', '訓練'], ['n', 'DRESS', 'the long back part of a wedding dress', '裙尾']], 1, 'to 後面要動作；對象是小狗。'],
      ['shot', 'ʃɒt', 'The kitten needs one more {shot} at twelve weeks.', '小貓十二星期大時，要再打一針。', [['n', 'GUN', 'the sound or act of firing a gun', '槍擊'], ['n', 'PHOTO', 'a photograph', '照片'], ['n', 'SPORT', 'a kick or throw to score', '射球'], ['n', 'MEDICINE', 'medicine put in with a needle', '打針']], 3, '小貓幾星期大時要的：防疫針。']] },
    wi: { t: '老狗和小貓', head: 'The Old Dog and the Kitten', from: 'PET STORIES', pic: 'dog cat', tip: ['動物也可以是 he 或 she', '說自己的寵物，英文常用 he、she。both 是「兩個都」，one… the other 是「一個…另一個」。'], b: `
Max is fourteen and sleeps most of the day.=Max 十四歲，大半天都在睡覺。
In March we brought home a kitten the size of a shoe.=三月，我們帶了一隻像鞋那麼大的小貓回家。
{She} walked straight to his bed and lay down on his tail.=她直接走去他的牀，躺在他的尾巴上。

Max looked at me as if to ask who had allowed {this}.=Max 看着我，好像在問：是誰准許的？
For a week he moved to another corner, and she followed {him} every time.=整個星期，他搬到別的角落，她每次都跟着他。
Then one night there was a storm, and Max hates {them}.=有一晚雷電交加，而 Max 最怕這個。

We found the two of them under the table.=我們在桌子下面找到他們兩個。
One was shaking; {the other} was washing his ear.=一個在發抖，另一個在舔他的耳朵。
Now they share the bed, and {both} think the other is the guest.=現在他們同睡一張牀，兩個都覺得對方才是客人。`,
      s: [[['a kitten', 'Max', 'a shoe'], '剛帶回家的那隻；his bed 是 Max 的牀。'], [['lay down on his tail', 'sleeps most of the day', 'the size of a shoe'], 'this 指上一句的事：躺在他尾巴上。'], [['Max', 'a kitten', 'another corner'], 'she 是小貓，him 就是 Max。'], [['a storm', 'corner', 'Max'], 'them 指 storms：他怕的是這一類事。'], [['a kitten', 'Max', 'the table'], 'Max 怕打雷，在發抖；另一個就是小貓。'], [['the two of them', 'the bed', 'the table'], 'both 是「兩個都」：老狗和小貓。']] },
    bu: { t: '教小狗坐下', head: 'Teach Your Puppy to Sit', from: 'PET SCHOOL', pic: 'dog star', tip: ['看 a 變成 the', '第一次出現用 a，第二次用 the：a small piece of food 之後，才會說 the food。'], b: `
You can teach a puppy to sit in a few days.=幾天就可以教會小狗坐下。
Start with a small piece of food in your hand.=開始時，手裏拿一小塊食物。
Hold the food just above the puppy's nose.=把食物放在小狗鼻子上方。
As its nose goes up, its bottom will go down.=牠的鼻子向上，屁股就會向下。
The moment that happens, say "Sit" and give it the food.=一坐下，就說「坐」，把食物給牠。
Do this five times, then have a rest.=這樣做五次，然後休息。
After a week or so, try the word without any food.=大約一星期後，試試不用食物，只說那個字。`,
      x: ['Some dogs do not like the rain.=有些狗不喜歡下雨。', 'Puppies are cheaper in the winter.=冬天小狗比較便宜。', 'A cat sleeps about fifteen hours a day.=貓每天大約睡十五小時。'],
      s: [['Start with', 'Start 是開始；a piece of food 第一次出現。', [4, -3]], ['the food', 'the food：上一句剛拿在手裏的。', [5, -1]], ['As its nose goes up', '食物在鼻子上方，鼻子就會跟着向上。', [6, -2]], ['The moment that happens', 'that 指坐下那一刻。', [6, -3]], ['Do this', 'this 是整套動作，做完一次才說再做。', [-1, -2]], ['After a week or so', '一星期之後，是最後一步。', [-2, -3]]] },
    wd: [
      { n: '嬰兒的東西', w: ['cradle|O|搖籃|The baby is asleep in the cradle.|寶寶在搖籃裏睡着了。', 'nappy|O|尿布|He needs a clean nappy.|他要換一塊乾淨尿布。', 'pram|O|嬰兒車|She pushed the pram up the hill.|她推着嬰兒車上山坡。', 'lullaby|O|催眠曲|Grandma sang a lullaby.|婆婆唱了一首催眠曲。', 'bib|O|口水肩|Put a bib on before lunch.|吃午飯前戴上口水肩。', 'toddler|S|學行的小孩|A toddler falls many times a day.|學行的小孩一天跌很多次。', 'crawl|V|爬行|She can crawl very fast.|她爬得很快。', 'burp|V|打嗝|Pat his back until he burps.|拍他的背，直到他打嗝。'] },
      { n: '帶孩子', w: ['babysitter|S|臨時保母|The babysitter comes at six.|保母六點來。', 'tantrum|O|發脾氣|He had a tantrum in the shop.|他在店裏發脾氣。', 'bedtime|O|睡覺時間|Bedtime is at eight.|八點是睡覺時間。', 'sibling|S|兄弟姊妹|I have two siblings.|我有兩個兄弟姊妹。', 'twin|S|雙胞胎之一|My twin lives in Canada.|我的雙胞胎弟弟住在加拿大。', 'nursery|A|幼兒中心|The nursery closes at five.|幼兒中心五點關門。', 'naughty|C|頑皮的|The cat has been naughty.|那隻貓很頑皮。', 'spoil|V|寵壞|Grandparents love to spoil children.|祖父母最愛寵壞孩子。'] },
      { n: '寵物', w: ['puppy|S|小狗|The puppy ate my shoe.|小狗吃了我的鞋。', 'kitten|S|小貓|A kitten followed me home.|一隻小貓跟我回家。', 'leash|O|拖狗繩|Keep your dog on a leash.|請用繩拖着你的狗。', 'litter|O|貓砂|We are out of cat litter.|貓砂用完了。', 'paw|O|爪子|He gave me his paw.|牠把爪子伸給我。', 'fur|O|毛|There is fur on my black coat.|我的黑外套上有毛。', 'whiskers|O|貓鬚|Never cut a cat\'s whiskers.|千萬不要剪貓鬚。', 'microchip|O|晶片|Every dog must have a microchip.|每隻狗都要植入晶片。'] },
      { n: '照顧的動作', w: ['soothe|V|安撫|Music can soothe a baby.|音樂可以安撫寶寶。', 'cuddle|V|抱抱|She likes to cuddle her bear.|她喜歡抱着小熊。', 'adopt|V|領養|We want to adopt a cat.|我們想領養一隻貓。', 'vaccinate|V|打疫苗|Vaccinate your puppy early.|要早點替小狗打疫苗。', 'groom|V|梳理毛髮|I groom the dog every Sunday.|我逢星期日替狗梳毛。', 'bark|V|吠|Does your dog bark at night?|你的狗晚上會吠嗎？', 'scratch|V|抓|Do not scratch the sofa!|不要抓沙發！', 'tuck in|V|蓋好被子|Can you tuck in the kids?|你可以替孩子蓋好被子嗎？'] }
    ]
  });

  /* ═════ 第 71 站 各地英語 ═════ */
  S(71, {
    st: { n: '各地英語', can: '英國、美國、澳洲、新加坡、香港的英文都看得懂，知道同一個字哪裏不同。', st: [75], art: 's71',
      more: ['一個字幾個意思，查字典選對那一個', '看見 the former、so，知道指着什麼', '六張散開的紙條，砌回一段文字'] },
    tr: { n: '去到當地變了', idea: '同一種英文，去到不同地方會變。澳洲人愛把字剪短，再加 -o、-ie；英國和美國又會用同一個字說兩樣東西。先看是誰在說、在哪裏說。',
      ex: ['We had *brekkie* on the beach: eggs, toast and coffee.', 'breakfast 剪短，加 -ie：澳洲人的早餐。', 'eggs, toast and coffee'],
      l: [
        { n: '澳洲人剪短的字', s: [
          ["See you this *arvo*, around three o'clock.", '今天下午見，大約三點。', ['下午', '清早', '明年'], "around three o'clock", 'afternoon 剪短，加 -o。'],
          ['Put some fish on the *barbie* and open the drinks.', '放些魚上燒烤爐，再開飲料。', ['燒烤爐', '洋娃娃', '桌布'], 'Put some fish on', 'barbecue 剪短，加 -ie。'],
          ['The *postie* left a parcel under the mat.', '郵差把包裹放在地氈下面。', ['郵差', '明信片', '海報'], 'left a parcel', 'post（郵件）＋ ie：送信的人。'],
          ['We need petrol. Is there a *servo* near here?', '我們要加油，附近有油站嗎？', ['油站', '服務員', '餐廳'], 'We need petrol', 'service station 剪短，加 -o。'],
          ['The light is so strong today that I need my *sunnies*.', '今天陽光很猛，我要戴太陽眼鏡。', ['太陽眼鏡', '太陽蛋', '暖水袋'], 'The light is so strong', 'sunglasses 剪短，加 -ies。'],
          ['The *mozzies* bit me all night by the river.', '在河邊，蚊子咬了我一整晚。', ['蚊子', '芝士', '小狗'], 'bit me all night', 'mosquito 剪短，加 -ie。']] },
        { n: '同一個字，兩地兩個意思', s: [
          ['In London, *chips* are hot, thick and good with fish.', '在倫敦，chips 是熱的、粗的，配魚很好吃。', ['薯條', '薯片', '電腦晶片'], 'hot, thick and good with fish', '英國的 chips，美國叫 fries。'],
          ['My American cousin put our bags in the *trunk* of his car.', '我的美國表哥把行李放進車尾箱。', ['車尾箱', '大象的鼻', '樹幹'], 'of his car', '車放行李的地方，英國叫 boot。'],
          ['In Britain, the *first floor* is one floor above the street.', '在英國，first floor 是街面上一層。', ['街面再上一層', '街面那一層', '最高那一層'], 'one floor above the street', '美國的 first floor 就是街面那層。小心走錯！'],
          ['"I like your *pants*" made all of Manchester laugh: there it means underwear.', '「我喜歡你的 pants」令全曼徹斯特都笑了：在那裏是指內褲。', ['內褲', '長褲', '外套'], 'it means underwear', '美國的 pants 是長褲，英國的是內褲。'],
          ['The *football* players in Texas wear helmets and use their hands.', '德州的 football 球員戴頭盔、用手。', ['美式足球', '足球', '乒乓球'], 'wear helmets|use their hands', '用手、戴頭盔：在美國，足球叫 soccer。'],
          ['The New York tailor sold him a *vest* to wear over his shirt.', '紐約的裁縫賣了一件背心給他，穿在襯衫外面。', ['西裝背心', '內衣', '長褲'], 'wear over his shirt', '美國的 vest 穿在外面，英國的穿在裏面。']] }] },
    tx: [
      { k: 'dict', t: '字典頁：shampoo', from: 'A TRAVELLER\'S DICTIONARY', head: 'shampoo', ipa: 'ʃæmˈpuː', pos: ['n', 'v'], heads: ['Meaning', 'Origin', 'Usage'], b: `
S A liquid soap|D for washing your hair or a carpet.=洗頭髮或者洗地氈的液體肥皂。
- Also a verb:|O "How often|V do|S you|V shampoo|O your dog?"=也可以做動詞：「你多久替狗洗一次澡？」

A From Hindi|O "champo",|D meaning "press!" or "*massage*!"=來自印地語 champo，意思是「按！」或者「按摩！」
S English travellers|V brought|O the word|A home from India|M in the 1700s.=十八世紀，英國旅人由印度帶了這個字回家。
M At first,|S to shampoo someone|V was|C to rub their body, not to wash their hair.=起初，shampoo 一個人是替他按身體，不是洗頭。
S The hair meaning|V *took over*|M in the 1800s.=到了十九世紀，洗頭的意思才取代了它。

M In everyday English,|V say|O "some shampoo" or "a bottle of shampoo".=日常英文會說 some shampoo，或者 a bottle of shampoo。
V Do not mix|O it|M up|M with *conditioner*,|D which goes on after it.=不要和 conditioner 混淆，那是洗頭之後用的。`,
        w: [['massage', 5, ['按摩', '訊息', '洗頭'], 'press|rub their body', '前後都說用手按身體。'], ['took over', 25, ['取代了', '拿走了', '結束了'], 'At first', '起初一個意思，後來另一個意思成為主角。'], ['conditioner', 23, ['護髮素', '冷氣機', '肥皂'], 'goes on after it', '洗完頭才用的那一瓶。']],
        q: [['shampoo 起初是什麼意思？', '按摩', '洗頭', '肥皂', 4], ['這個字由哪裏來？', '印度', '法國', '中國', 3], ['日常英文怎樣說？', 'some shampoo', 'a shampoo', 'two shampoo', 6]] },
      { k: 'chat', t: '燒烤，還是燒洋娃娃？', from: 'Saturday crew', who: ['Bruce', 'Siew Ling', 'Emma', 'You'], me: 'D', heads: ['Friday 16:05'], b: `
A>S I|V 'm having|O a *barbie*|M tomorrow arvo.|S Everyone|V 's|C welcome.=我明天下午燒烤，歡迎大家來。
B>S You|V 're burning|O a doll?=你要燒洋娃娃？
A>- No!|- Sausages, on the fire.=不是！是香腸，放在火上烤。
B>- Then|S I|V come,|- lah.|V Don't start|M without me.=那我來啦。不要沒等我就開始。
C>V Shall|S I|V bring|O chips?=要不要我帶 chips？
A>- Yes!|O Two bags.=好！兩包。
C>- Bags?|S Mine|V are|C hot, with vinegar.=包？我的是熱的，加了醋。
D>S I|V think|O Bruce means *crisps*.=我想 Bruce 是說薯片。
C>- Ah.|- Then|S he|V can have|O a *wee* bag,|O the smallest I can find.=啊。那就給他一小包，我找得到最小的那包。
D>S I|V 'll bring|O a dictionary.=我帶字典來。`,
        w: [['barbie', 71, ['燒烤', '洋娃娃', '理髮'], 'Sausages, on the fire', 'barbecue 剪短。香腸放在火上烤。'], ['crisps', 42, ['薯片', '薯條', '香蕉'], 'Two bags', '一包包的、不是熱的：英國叫 crisps，美國和澳洲叫 chips。'], ['wee', 28, ['很小的', '非常大的', '熱辣辣的'], 'the smallest I can find', '蘇格蘭人的 small。']],
        q: [['Bruce 請大家做什麼？', '燒烤', '看娃娃', '剪頭髮', 0], ['Emma 說的 chips 是什麼？', '熱薯條', '薯片', '香腸', 6], ['為什麼要帶字典？', '同一個字，各人意思不同', '有人考試', '要讀故事', 9]] },
      { k: 'op', t: '我稱讚老闆的褲子', from: 'NEW IN TOWN', who: 'Nadia Frost', fa: 'f2', head: 'I Love Your Pants', pic: 'trousers', b: `
S I|V had been|A in my new job in Manchester|M for one hour|M when I said it.=我在曼徹斯特上任才一小時，就說了那句話。
O "I love your pants,"|S I|V told|I my boss.=「我很喜歡你的 pants。」我對老闆說。
S He|V turned|C the colour of a tomato.=他的臉變成番茄色。

A In Chicago, where I grew up,|S pants|V are|C trousers.=在我長大的芝加哥，pants 是長褲。
A In Britain,|S they|V are|C what you wear *underneath*.=在英國，那是穿在裏面的。
S We|V had learned|O the same language,|- but|S somebody|V had *swapped*|O the labels.=我們學的是同一種語言，只是有人把標籤調換了。

S There|V were|O more surprises.=還有更多意外。
S "Quite good"|V meant|C not very good.|S "With respect"|V meant|C with none.=「Quite good」即是不太好；「With respect」即是沒有尊重。
S "You must come for dinner"|V meant|O *nothing at all*.=「你一定要來吃晚飯」，什麼意思都沒有。

S I|V bought|O a small notebook,|- and|M by Christmas|S it|V was|C full.=我買了一本小筆記簿，到聖誕節已經寫滿。
M At the office party,|S my boss|V gave|I me|O a present.|S It|V was|C a pair of trousers.=在公司派對上，老闆送我一份禮物，是一條長褲。`,
        w: [['underneath', 3, ['在裏面', '在頭上', '在門外'], 'what you wear', 'under 是下面：穿在褲子裏面。'], ['swapped', 23, ['調換了', '洗乾淨了', '撕走了'], 'the same language', '同一種語言，標籤卻貼錯了：互相調換。'], ['nothing at all', 17, ['完全沒有意思', '全部都要', '什麼都可以'], 'You must come for dinner', '客氣話，不是真的請你吃飯。']],
        q: [['老闆為什麼臉紅？', '以為她說他的內褲', '番茄吃太多', '她遲到了', 4], ['英國人說「Quite good」，其實是？', '不太好', '非常好', '要吃晚飯', 7], ['老闆最後送她什麼？', '一條長褲', '一本字典', '一個番茄', 10]] },
      { k: 'news', t: '「飲茶」入了牛津字典', head: 'Yum Cha? Look It Up', pic: 'yumcha', b: `
M In 2016,|S the Oxford English Dictionary|V *let in*|O thirteen words from Hong Kong.=2016 年，《牛津英語詞典》收錄了十三個來自香港的字。
S Some of them|V were|C food:|O milk tea, char siu, yum cha.=有些是食物：奶茶、叉燒、飲茶。
S Others|V were|C places.|S A "sitting-out area"|V is|C a tiny park|D with a few *benches*.=有些是地方。「休憩處」是只有幾張長椅的小公園。

S Nobody|V votes|A on these words.=沒有人投票選這些字。
S The editors|V look for|O *evidence*|D that people really use them,|M year after year,|A in newspapers, books and websites.=編輯要找證據，證明年復一年，報紙、書本和網站真的有人用這些字。
M As far as they are concerned,|S it|V does not matter|O how strange a word sounds.=對他們來說，一個字聽來有多奇怪，並不重要。

V Is|S it|M still|C "real" English?=這還算是「真正」的英文嗎？
S More people|V speak|O English|M as a second language|M than as a first.=以英語為第二語言的人，比以它為母語的人更多。
S Those thirteen words|V are|C not mistakes.|S They|V are|C passports.=那十三個字不是錯字，是護照。`,
        w: [['let in', 25, ['收了進去', '趕了出來', '刪走了'], 'thirteen words from Hong Kong', 'in 是入：讓它們進門。'], ['benches', 24, ['長椅', '高樓', '海灘'], 'sitting-out|a tiny park', '坐的地方、小公園：裏面有什麼？'], ['evidence', 18, ['證據', '錯字', '讀者'], 'that people really use them', '找「真的有人用」的東西：證據。']],
        q: [['一個字怎樣才會入字典？', '長期真的有人用', '大家投票', '政府批准', 4], ['「sitting-out area」是什麼？', '小公園', '餐廳', '酒店大堂', 2], ['作者覺得這些香港字怎樣？', '是真正的英文', '是寫錯了', '太奇怪', 8]] },
      { k: 'feat', t: '過關：刪走 u 的人', from: 'WORDS AND PEOPLE', head: 'The Man Who Took the U out of Colour', sub: 'One teacher, one dictionary, seventy thousand words', by: 'Owen Hart', pic: 'webster', pull: 'He won some words and lost others.', b: `
S Noah Webster|V was|C a schoolteacher|D who did not like his schoolbooks.=韋伯斯特是一個不喜歡課本的教師。
S They|V came|A from England,|- and|S America|V had just fought|O a war|N to be free of it.=那些書來自英國，而美國才剛打完仗，脫離英國。
S A new country,|S he|V thought,|V *deserved*|O its own spelling.=他認為，新的國家應該有自己的串法。

S He|V wanted|O words|N to look the way they sound.=他想字的樣子跟讀音一致。
- So|S "colour"|V became|C "color",|- and|S "centre"|V became|C "center".=於是 colour 變成 color，centre 變成 center。
S Not every idea|V *caught on*.|S Nobody|V wanted|O "tung" for tongue, or "wimmen" for women.=不是每個主意都流行起來。沒有人想把 tongue 寫成 tung，或者把 women 寫成 wimmen。

S His great dictionary|V took|O more than twenty years.=他的巨著花了二十多年。
S He|V studied|O many languages|N to *trace* where words came from.=他研究過很多種語言，追查每個字的來源。
S It|V came out|M in 1828,|M when he was seventy,|- and|V sold|M badly.=字典在 1828 年出版，他已經七十歲，銷量很差。

M Every time an American writes "color" today,|S an old teacher|V wins|O one more point.=今天每有一個美國人寫 color，這位老教師就多贏一分。`,
        w: [['deserved', 26, ['應該得到', '拒絕了', '忘記了'], 'its own spelling', '新的國家，應該有自己的一套：值得擁有。'], ['caught on', 25, ['流行起來', '被捉住', '着火'], 'Nobody wanted', '下一句說沒有人想要：即是不流行。'], ['trace', 62, ['追查', '塗掉', '比賽'], 'where words came from', '由今天倒回去，找它從哪裏來。']],
        q: [['他為什麼不喜歡那些課本？', '全部來自英國', '太重', '印錯字', 1], ['哪一個新串法沒有人用？', 'tung', 'color', 'center', 5], ['字典出版後怎樣？', '銷量很差', '立刻賣光', '被禁止', 8]] }
    ],
    lk: { t: '說語言的多義字', tip: ['熟悉的字，最容易看錯', '越簡單的字，意思越多。你認識的那個意思說不通，就是時候打開字典，由頭看到尾。'], s: [
      ['tongue', 'tʌŋ', 'Welsh is her mother {tongue}, but she dreams in English.', '她的母語是威爾斯語，但做夢時說英語。', [['n', 'MOUTH', 'the soft part you taste with', '舌頭'], ['n', 'LANGUAGE', 'a language', '語言'], ['n', 'FOOD', 'meat from a cow', '牛舌'], ['n', 'SHOE', 'the part under the laces', '鞋舌']], 1, '和 Welsh、English 放在一起：語言。'],
      ['root', 'ruːt', '"Vision" and "video" share the same Latin {root}.', 'vision 和 video 有同一個拉丁字根。', [['n', 'PLANT', 'the part of a plant under the ground', '樹根'], ['n', 'WORD', 'the part of a word that holds its meaning', '字根'], ['n', 'PROBLEM', 'the real cause', '根源']], 1, '說的是兩個英文字，不是植物。'],
      ['character', 'ˈkærəktə', 'This {character} means "water" and has four strokes.', '這個字解作「水」，有四畫。', [['n', 'STORY', 'a person in a book or film', '角色'], ['n', 'PERSON', 'what someone is like', '性格'], ['n', 'WRITING', 'a written sign, as in Chinese', '（中文）字']], 2, 'strokes 是筆畫：寫出來的字。'],
      ['stress', 'stres', 'In "photo", the {stress} is on the first part.', 'photo 的重音在前面那截。', [['n', 'WORRY', 'a worried, tired feeling', '壓力'], ['n', 'SOUND', 'saying one part more strongly', '重音'], ['v', 'IMPORTANT', 'to say that something matters', '強調']], 1, '在字的「第一截」：讀得重一點。'],
      ['period', 'ˈpɪəriəd', 'Americans call the dot at the end of a sentence a {period}.', '美國人把句尾那一點叫做 period。', [['n', 'TIME', 'a length of time', '一段時間'], ['n', 'SCHOOL', 'one lesson in the day', '一節課'], ['n', 'WRITING', 'the mark that ends a sentence', '句號']], 2, 'the dot at the end：句號。'],
      ['tense', 'tens', 'Which {tense} is "had gone": present or past?', 'had gone 是哪個時態：現在還是過去？', [['a', 'WORRIED', 'nervous, not relaxed', '緊張的'], ['a', 'BODY', 'tight and hard', '繃緊的'], ['n', 'GRAMMAR', 'the form of a verb that shows time', '時態']], 2, 'Which 後面要一樣東西；present、past 是時間。']] },
    wi: { t: '同一間屋，兩種英文', head: 'Two Englishes in One Kitchen', from: 'HOUSE SHARE', pic: 'speech home', tip: ['the former、the latter 要數次序', 'the former 是前面那個，the latter 是後面那個。so、that 還可以代替整句話。'], b: `
My flatmates are Fiona from Scotland and Dan from Texas.=我的室友是來自蘇格蘭的 Fiona，和來自德州的 Dan。
{She} says "trousers", and he says "pants".=她說 trousers，他說 pants。
In Scotland {the latter} means underwear, so nobody says it at work.=在蘇格蘭，後者是指內褲，所以沒有人在公司說。

Last night Dan baked biscuits.=昨晚 Dan 焗了 biscuits。
{They} were soft and salty, like little loaves of bread.=它們又軟又鹹，好像小麵包。
"We eat biscuits with chicken," he said.=「我們用 biscuits 配雞吃。」他說。
"Nobody in Scotland would do {that}," said Fiona, and put jam on hers.=「蘇格蘭沒有人會這樣做。」Fiona 說，然後在她那個塗上果醬。

I tried one with chicken and {another} with jam.=我試了一個配雞，另一個配果醬。
Dan was right about the chicken, but I did not say {so}.=配雞那個，Dan 說得對，不過我沒有說出來。`,
      s: [[['Fiona', 'Dan', 'Texas'], 'she 是女的；下一截的 he 才是 Dan。'], [['"pants"', '"trousers"', 'Scotland'], '先 trousers，後 pants：the latter 是後者。'], [['biscuits', 'flatmates', 'trousers'], '又軟又鹹、剛焗好的：biscuits。'], [['eat biscuits with chicken', 'baked biscuits', 'says "trousers"'], 'do that ＝做他剛說的那件事。'], [['biscuits', 'chicken', 'jam'], 'another 是省了字：another biscuit。'], [['Dan was right', 'I tried one', 'We eat biscuits'], 'say so ＝說出剛才那句話：Dan 說得對。']] },
    bu: { t: '將軍變大亨', head: 'From Shogun to Tycoon', from: 'WORD HISTORY', pic: 'speech crown', tip: ['時間字排次序', '1850s、then、after the war、today：先把時間字找出來，次序就出現了。再用 the word、the joke 核對。'], b: `
In the 1850s, American ships arrived in Japan to talk about trade.=1850 年代，美國的船來到日本談貿易。
There the visitors heard a grand title for the shogun: taikun, or "great lord".=在那裏，訪客聽到將軍的一個尊稱：taikun（大君）。
They took this title home and spelled it "tycoon".=他們把這個稱號帶回家，串成 tycoon。
A few years later, two young men in the White House gave the word to their boss, President Lincoln.=幾年後，白宮兩個年輕人用這個字來叫老闆，即是林肯總統。
It was only a joke between them, but the word stayed alive.=那只是他們之間的玩笑，但這個字活了下來。
Then, after the First World War, newspapers needed a short name for very rich businessmen.=後來，第一次世界大戰之後，報紙需要一個短字來稱呼巨富商人。
They chose "tycoon", and today few people remember the shogun.=他們選了 tycoon，今天已經很少人記得將軍。`,
      x: ['Japan has more than six thousand islands.=日本有六千多個島。', 'Lincoln was the tallest American president.=林肯是最高的美國總統。', 'Newspapers were cheaper in those days.=那時的報紙比較便宜。'],
      s: [['There', 'There 就是上一句的 Japan。', [4, -2]], ['this title', 'this title 是剛聽到的那個稱號。', [6, -3]], ['A few years later', '帶回家之後，過了幾年。', [6, -1]], ['a joke between them', 'them 是上一句的兩個年輕人。', [6, -2]], ['Then, after the First World War', '玩笑之後，時間跳到戰後。', [-3, -1]], ['They chose', '報紙「需要一個字」，所以「選了」它。', [-2, -1]]] },
    wd: [
      { n: '美國人這樣說', w: ['pants|O|長褲（美）|These pants are too long.|這條長褲太長。', 'garbage|O|垃圾（美）|Take out the garbage.|把垃圾拿出去。', 'fries|O|薯條（美）|I will have fries with that.|我要配薯條。', 'soccer|O|足球（美）|Soccer is played with your feet.|足球是用腳踢的。', 'faucet|O|水龍頭（美）|Turn off the faucet.|關上水龍頭。', 'diaper|O|尿布（美）|He needs a new diaper.|他要換新尿布。', 'gasoline|O|汽油（美）|Gasoline is expensive here.|這裏的汽油很貴。', 'drugstore|A|藥房（美）|Is there a drugstore nearby?|附近有藥房嗎？'] },
      { n: '聽當地人說', w: ['arvo|M|下午（澳洲）|See you this arvo.|下午見。', 'barbie|O|燒烤（澳洲）|Come to our barbie on Sunday.|星期日來我們的燒烤吧。', 'brekkie|O|早餐（澳洲）|What is for brekkie?|早餐吃什麼？', 'reckon|V|覺得；估計|I reckon it will rain.|我覺得會下雨。', 'heaps|O|很多（澳洲）|We have heaps of time.|我們有很多時間。', 'wee|C|細小的（蘇格蘭）|Have a wee cup of tea.|喝一小杯茶吧。', 'lah|-|啦（新加坡）|Don\'t worry, lah.|不用擔心啦。', 'mate|S|老友（英、澳）|How are you, mate?|老友，你好嗎？'] },
      { n: '說語言的字', w: ['slang|O|俚語|Teenagers use a lot of slang.|青少年用很多俚語。', 'native speaker|S|母語使用者|Even native speakers make mistakes.|母語使用者也會說錯。', 'idiom|O|慣用語|That idiom is about food.|那句慣用語和食物有關。', 'proverb|O|諺語|My father has a proverb for everything.|爸爸什麼事都有一句諺語。', 'literally|M|照字面；真的|Do not take it literally.|不要照字面解釋。', 'translation|O|翻譯|This translation is better.|這個翻譯比較好。', 'loanword|O|外來字|"Karaoke" is a loanword.|karaoke 是外來字。', 'bilingual|C|會說兩種語言的|Their children are bilingual.|他們的孩子會說兩種語言。'] },
      { n: '別的語言走進來', w: ['bungalow|O|平房|They live in a small bungalow.|他們住在一間小平房。', 'ketchup|O|番茄醬|He puts ketchup on everything.|他吃什麼都加番茄醬。', 'shampoo|O|洗髮水|We are out of shampoo.|洗髮水用完了。', 'tycoon|S|大亨|The tycoon owns six hotels.|那個大亨擁有六家酒店。', 'typhoon|S|颱風|A typhoon is coming tonight.|今晚有颱風。', 'pyjamas|O|睡衣|He went to work in his pyjamas.|他穿着睡衣上班。', 'tsunami|S|海嘯|The tsunami destroyed the harbour.|海嘯摧毀了海港。', 'kindergarten|A|幼稚園|She starts kindergarten in May.|她五月開始上幼稚園。'] }
    ]
  });

  /* ═════ 第 72 站 遊記 ═════ */
  S(72, {
    st: { n: '遊記', can: '讀得懂遊記和旅人的信，連一百多年前寫的也讀得下去；然後自己上路。', st: [76], art: 's72',
      more: ['一個字幾個意思，查字典選對那一個', '看見 there、hers，知道指着什麼', '六張散開的紙條，砌回一段文字'] },
    tr: { n: '在腦中畫出來', idea: '寫風景的文章，生字多數在說地方的樣子。先不要查，在腦中畫：高還是低、闊還是窄、光還是暗。畫得出，就讀得下去。',
      ex: ['We looked down into the *gorge*; the river was a thin line far below.', '向下望、河在很遠的下面：又深又窄的峽谷。', 'looked down|far below'],
      l: [
        { n: '地方的樣子', s: [
          ['The bus climbed a *winding* road: left, right, left, right, for an hour.', '巴士沿着彎彎曲曲的路上山：左、右、左、右，走了一小時。', ['彎彎曲曲的', '又直又闊的', '剛鋪好的'], 'left, right, left, right', '一時左一時右：很多彎。'],
          ['Behind the beach rose a *cliff*, straight up like a wall.', '沙灘後面有一座懸崖，像牆那樣直立。', ['懸崖', '草地', '小船'], 'straight up like a wall', '像牆一樣直：懸崖。'],
          ['We slept in a *cove*, a little beach with rocks on both sides.', '我們睡在一個小海灣，兩邊都是石頭。', ['小海灣', '山頂', '地牢'], 'a little beach with rocks', '逗號後面已經畫了給你看。'],
          ['The land was *barren*: no trees, no grass, only stones.', '那片土地光禿禿的：沒有樹，沒有草，只有石。', ['光禿禿的', '綠油油的', '很熱鬧的'], 'no trees, no grass', '什麼都不長：光禿禿。'],
          ['From the *ridge* we could see both valleys, one on each side.', '在山脊上，左右兩個山谷都看得見。', ['山脊', '河邊', '地下室'], 'one on each side', '兩邊都是谷，中間高起來的一條線。'],
          ['We crossed the stream on *stepping stones*, jumping from one to the next.', '我們踩着踏腳石過溪，一塊跳去下一塊。', ['踏腳石', '石橋', '樓梯'], 'jumping from one to the next', '一塊一塊跳過去的石。']] },
        { n: '光、天氣和腳步', s: [
          ['The heat was *scorching*; even the lizards stayed in the shade.', '熱得像火燒，連蜥蜴也躲在陰影裏。', ['酷熱的', '清涼的', '潮濕的'], 'even the lizards stayed in the shade', '連蜥蜴都怕熱。'],
          ['The *dim* light of one candle was not enough to read by.', '一枝蠟燭的光很暗，看不到書。', ['昏暗的', '刺眼的', '彩色的'], 'not enough to read by', '不夠光看書：暗。'],
          ['Fog *crept* over the hill, slowly and without a sound.', '霧慢慢爬過山頭，一點聲音也沒有。', ['慢慢地爬', '突然散開', '大聲地跑'], 'slowly and without a sound', '又慢又靜：像貓一樣爬過來。'],
          ['We *trekked* for nine days with everything on our backs.', '我們背着所有東西，走了九天。', ['長途步行', '坐火車', '睡覺'], 'with everything on our backs', '東西都背在身上，走了很多天。'],
          ['The village was *deserted*: every door open, not one voice.', '那條村空無一人：每道門都開着，一點人聲也沒有。', ['空無一人的', '滿是甜品的', '很擠的'], 'not one voice', '沒有人聲：人都走了。'],
          ['The snow *glistened* like glass as the sun came up.', '太陽出來，雪像玻璃那樣閃閃發光。', ['閃閃發光', '變成泥水', '越下越大'], 'like glass|as the sun came up', 'gl- 開頭常常和光有關。']] }] },
    tx: [
      { k: 'trip', t: '坐錯巴士那天', from: 'Somewhere near the lake', head: 'Day 9: The Wrong Bus', pics: ['tlake', 'tsoup'], cap: ['8 p.m., the lake', 'soup from a stranger'], tk: ['BUS 40', 'one way', '2.50'], b: `
S I|V got on|O bus 40.|S I|V wanted|O bus 14.=我上了 40 號巴士，我想坐的是 14 號。
M By the time I noticed,|S we|V were|A halfway up a mountain.=發現的時候，我們已經走到半山。
S The road|V was|C so narrow|M that the trees *brushed* the windows.=路很窄，樹枝擦着車窗。

A At the last stop,|S there|V was|O *nothing but* a lake, three goats and a woman with a pot.=終點站只有一個湖、三隻羊，和一個拿着鍋的女人。
S She|V looked|A at my ticket,|V laughed,|- and|V gave|I me|O a spoon.=她看看我的車票，笑了，給我一隻湯匙。
S There|V was|O no bus|M until morning.=早上之前都沒有巴士。

M As *dusk* fell,|S the water|V turned|C from silver to black.=黃昏來臨，湖水由銀色變成黑色。
S It|V was|C the first time|D I had ever been glad to be lost.=這是我第一次因為迷路而高興。`,
        w: [['brushed', 35, ['輕輕擦過', '刷牙', '撞碎'], 'so narrow', '路很窄，樹枝像刷子一樣掃過窗。'], ['nothing but', 15, ['只有', '什麼都沒有', '除了…都有'], 'a lake, three goats and a woman', 'but 在這裏是「除了」：除了這些，什麼都沒有。'], ['dusk', 72, ['黃昏', '灰塵', '大雨'], 'from silver to black', '水由銀色變黑：太陽下山了。']],
        q: [['作者怎樣會去到湖邊？', '坐錯巴士', '有朋友帶路', '坐船', 0], ['那個女人給作者什麼？', '一隻湯匙，請他喝湯', '一張車票', '一隻羊', 4], ['作者最後覺得怎樣？', '迷路也很高興', '非常害怕', '想投訴巴士公司', 7]] },
      { k: 'talk', t: '在市集講價', av: 'man', pic: 'bulb money', vo: 'mf', b: `
A>S You|V like|O this lamp?|S It|V is|C *handmade*.|- Sixty.=喜歡這盞燈嗎？是人手做的。六十元。
B>- Sixty?|S I|V could get|O two|M for that.=六十？這個價錢可以買兩盞了。
A>- Two|D like this?|- Never.|- For you,|- fifty.=買到兩盞這樣的？不可能。給你算五十。
B>- Thirty.|S There|V 's|O a crack|A in the glass.=三十。玻璃有裂痕。
A>S That|V is|C not a crack.|S That|V is|C where the light comes out.=那不是裂痕，那是光出來的地方。
B>- Thirty-five.=三十五。
A>S My children|V will go to bed|C hungry.=我的孩子要餓着肚子睡覺了。
B>S You|V told|I the last customer|O you had no children.=你剛才對上一位客人說，你沒有孩子。
A>S You|V have|O good ears.|- Forty,|- and|O a glass of tea.=你的耳朵真靈。四十，再加一杯茶。
B>- *Deal*.|- No sugar.=成交。不要糖。
A>S You|V *drive a hard bargain*.=你真會講價。
B>S I|V had|O a good teacher.|S I|V come|A here|M every Friday!=我有個好老師。我逢星期五都來！`,
        w: [['handmade', 7, ['人手做的', '二手的', '工廠做的'], 'like this', 'hand（手）＋ made（做）：獨一無二。'], ['Deal', 8, ['成交', '處理', '派牌'], 'Forty', '兩個人都同意四十：成交。'], ['drive a hard bargain', 17, ['很會講價', '開車很快', '買了貴東西'], 'I had a good teacher', '由六十講到四十，還有茶喝。']],
        q: [['最後多少錢成交？', '四十，還有茶', '五十', '三十五', 8], ['為什麼不相信他的孩子肚子餓？', '他說過自己沒有孩子', '孩子就在旁邊', '他很胖', 7], ['這個客人是誰？', '每星期都來的熟客', '第一次來的遊客', '賣燈的人', 11]] },
      { k: 'page', t: '一百多年前的日本', from: 'Unbeaten Tracks in Japan', by: 'Isabella Bird, 1880', head: 'A House on the Road', pic: 'pbird', b: `
M On asking the charge|S they|V refused to make|O any,|- and|V would not receive|O anything.=我問要多少錢，他們不肯收，什麼都不要。
S They|V had not seen|O a foreigner|M before,|S they|V said,|S they|V would *despise*|O themselves|M for taking anything,|S they|V had|O my "honourable name"|A in their book.=他們說，從沒見過外國人，如果收錢，會看不起自己；他們的簿上已經有我的「尊姓大名」。

M Not only that,|- but|S they|V put up|O a parcel of *sweetmeats*,|- and|S the man|V wrote|O his name|A on a fan|- and|V *insisted on*|O my accepting it.=不只這樣，他們還包了一包甜點，那個男人在扇子上寫上自己的名字，一定要我收下。
S I|V was|C grieved|N to have nothing to give them but some English pins,|- but|S they|V had never seen|O such|M before,|- and|M soon|V circulated|O them|A among the crowd.=我很難過，只有幾枚英國別針可以送給他們，但他們從沒見過，很快就在人群中傳來傳去。

S I|V told|O them|M truly|O that I should remember them as long as I remember Japan,|- and|V went on,|C much touched by their kindness.=我真心告訴他們，只要我記得日本，就會記得他們。我繼續上路，被他們的好意深深感動。`,
        w: [['despise', 29, ['看不起', '感謝', '保護'], 'themselves for taking anything', '收了錢，就會覺得自己不好：看不起自己。'], ['sweetmeats', 7, ['甜點', '甜的肉', '水果刀'], 'a parcel of', '一百多年前的字：meat 以前是「食物」，甜的食物。'], ['insisted on', 26, ['一定要', '拒絕', '忘記了'], 'wrote his name on a fan', '寫了名字，非要她收下不可。']],
        q: [['他們為什麼不肯收錢？', '收了會看不起自己', '她給得太少', '那是酒店', 1], ['那個男人送她什麼？', '寫了名字的扇子', '英國別針', '一本書', 2], ['她送了什麼給他們？', '幾枚別針', '扇子', '甜點', 3]] },
      { k: 'forum', t: '四十五歲，一個人去旅行', from: 'TripTalk', head: 'Travelling alone at 45. Am I mad?', heads: [['Rosa', '5 h', 64], ['Derek', '4 h', -7], ['Aiko', '2 h', 118]], pic: 'pack question', b: `
S I|V have never been|A anywhere|M without my family.=我從沒試過不跟家人去旅行。
S I|V 've found|O a cheap flight to Lisbon,|- and|S I|V can't stop looking|A at it.=我找到一張去里斯本的便宜機票，一直在看。
S What|V would|S you|V do?=換作是你，會怎樣做？

S I|V would stay|A home.|S My cousin|V was *robbed*|A on a train there.=我會留在家裏。我表弟在那邊的火車上被人搶過東西。
S You|V nearly always regret|O these things.=這種事，你幾乎一定會後悔。

S I|V went|A alone|M at 61,|M after my husband died.=丈夫死後，我六十一歲，一個人去了。
S The first dinner|V was|C the hardest.|S I|V *hid*|A behind a book.=第一頓晚飯最難，我躲在書後面。
M On the third night,|S I|V forgot to bring|O the book.=第三晚，我忘了帶書。
S I|V have now been|A to eleven countries.=現在我已經去過十一個國家。
V Learn|O "thank you"|M before you land.|S It|V *opens doors*.=降落之前，先學會說「多謝」。這兩個字會替你開門。`,
        w: [['robbed', 5, ['被人搶', '被人邀請', '被人拍照'], 'I would stay home', '他叫你不要去，表弟一定遇到壞事。'], ['hid', 54, ['躲起來', '打人', '大聲讀'], 'behind a book', '一個人吃飯很尷尬，用書遮住自己。'], ['opens doors', 17, ['帶來機會', '開門做生意', '弄壞門鎖'], 'thank you', '不是真的門：人人會對你友善。']],
        q: [['誰反對她去？', 'Derek', 'Aiko', '沒有人', 3], ['「忘了帶書」說明什麼？', '她已經不害怕了', '她記性很差', '她不喜歡看書', 7], ['Aiko 建議先學什麼？', '說多謝', '看地圖', '游泳', 9]] },
      { k: 'letter', t: '過關：路的盡頭寄來的信', from: 'Bea, who drew your map', sub: 'From the end of the road', pic: 'stamp road', b: `
- Dear traveller,=親愛的旅人：
S You|V have crossed|O a whole country of words|M on foot.=你徒步走過了一整個字的國家。
A At the first stop,|S you|V could read|O "See you at six".|M Now|S you|V are reading|O me.=在第一站，你看得懂「六點見」。現在，你在讀我。

S You|V may think|O you still don't know enough.|- *Nor*|V do|S I.=你可能覺得自己懂的還不夠。我也是。
M Last week|S I|V looked up|O "cove".|M The week before,|S it|V was|C "barren".=上星期我查了 cove，再上一個星期是 barren。
S The difference between a beginner and a reader|V is|C not the number of words.=初學者和讀者的分別，不在於認識多少字。
S It|V is|C what they do|M when they *get stuck*.=在於卡住的時候怎樣做。
S A beginner|V stops.|S A reader|V looks around.=初學者停下來，讀者向四周看看。

S Mark Twain|V wrote|O that travel is "fatal to prejudice, bigotry and narrow-mindedness".=馬克吐溫寫過，旅行會殺死偏見、頑固和狹窄的心胸。
S Reading|V is|C the cheapest ticket|D I know.=閱讀是我知道最便宜的車票。
- So|V pack|M *lightly*:|O one good question, and a pencil.=所以行李要輕：一個好問題，和一枝鉛筆。
S I|V will leave|O the light|C on|A at the next stop.=我會在下一站，為你留一盞燈。`,
        w: [['Nor', 47, ['我也不', '但是我會', '不如'], "you still don't know enough", '前面有 don\'t，Nor do I 就是「我也不」。'], ['get stuck', 24, ['卡住', '貼上', '贏了'], 'stops', '遇到不懂的字，走不下去。'], ['lightly', 14, ['輕便地', '光亮地', '隨便地'], 'one good question, and a pencil', '只帶兩樣東西：很輕。']],
        q: [['寫信的人還會查字典嗎？', '會，上星期才查過', '不會，她全都懂', '她沒有字典', 4], ['讀者遇到生字會怎樣？', '看看四周的線索', '立刻停下', '跳到最後一頁', 7], ['她說最便宜的車票是什麼？', '閱讀', '巴士票', '鉛筆', 9]] }
    ],
    lk: { t: '遊記裏的多義字', tip: ['畫不出來，就是選錯了', '把選到的意思放回句子，在腦中畫一次。河邊有一家銀行？畫面怪怪的，就回去再看下一格。'], s: [
      ['bank', 'bæŋk', 'We camped on the south {bank} and listened to the water.', '我們在南岸紮營，聽着水聲。', [['n', 'MONEY', 'a place that keeps your money', '銀行'], ['n', 'RIVER', 'the land along the side of a river', '河岸'], ['n', 'STORE', 'a place that keeps things for later', '儲存庫']], 1, '聽到水聲、可以紮營：河岸。'],
      ['spring', 'sprɪŋ', 'The water comes from a {spring} under the rocks.', '水來自石頭下面的泉。', [['n', 'SEASON', 'the time between winter and summer', '春天'], ['n', 'METAL', 'a curly piece of metal', '彈簧'], ['v', 'JUMP', 'to jump suddenly', '跳起'], ['n', 'WATER', 'a place where water comes out of the ground', '泉水']], 3, '水由石頭下面出來：泉。'],
      ['pass', 'pɑːs', 'Snow closes the {pass} from November to May.', '由十一月到五月，雪會封了山口。', [['v', 'GO BY', 'to go past something', '經過'], ['v', 'EXAM', 'to do well enough in a test', '合格'], ['n', 'MOUNTAIN', 'a road between two mountains', '山口'], ['n', 'TICKET', 'a card that lets you in', '通行證']], 2, 'the 後面是一樣東西，會被雪封住：山路。'],
      ['current', 'ˈkʌrənt', 'The {current} was so strong that our boat turned round.', '水流很急，我們的船打轉了。', [['a', 'NOW', 'happening now', '目前的'], ['n', 'WATER', 'water moving in one direction', '水流'], ['n', 'ELECTRICITY', 'the flow of electricity', '電流']], 1, '會令船打轉：水流。'],
      ['draw', 'drɔː', 'Every morning the women {draw} water from the well.', '每天早上，婦女從井裏打水。', [['v', 'PICTURE', 'to make a picture with a pencil', '畫畫'], ['n', 'GAME', 'a game that nobody wins', '打和'], ['v', 'PULL', 'to pull or take something out', '拉出、打（水）']], 2, '對象是 water，來自井：把水拉上來。'],
      ['rough', 'rʌf', 'The sea was {rough}, and half of us were sick.', '海浪很大，一半人都暈船。', [['a', 'SURFACE', 'not smooth', '粗糙的'], ['a', 'SEA', 'with big waves', '風浪大的'], ['a', 'NOT EXACT', 'quick and not exact', '大約的']], 1, '海令人暈船：風浪大。']] },
    wi: { t: '酒店在四十公里外', head: 'The Last Bus', from: 'TRAVEL DIARY', pic: 'bus moon', tip: ['地方、動作，都有代替字', 'there 代替一個地方，did the same 代替一個動作，hers 是「她的那個」。'], b: `
I got on the last bus in a town with a name I could not read.=在一個我讀不出名字的小鎮，我上了尾班巴士。
{It} was full of farmers, chickens and one sleeping child.=車上滿是農夫、雞，還有一個睡着的孩子。
An old woman moved her basket and pointed at the empty place.=一位老婆婆移開籃子，指着空出來的位置。
I took {it} and thanked her.=我坐下，向她道謝。

After an hour the road ended at a lake.=一小時後，路在湖邊盡了。
{There} the farmers climbed down and walked towards a small fire.=在那裏，農夫下車，向一堆小火走去。
Not knowing what else to do, I {did the same}.=我不知道還可以怎樣，就照樣做。

The old woman looked at my map and turned {it} the right way up.=老婆婆看看我的地圖，把它轉回正確的方向。
My hotel was forty kilometres behind us.=我的酒店在我們後面四十公里。
"Tomorrow the bus goes back," she said. "Tonight, soup."=「明天巴士會回去，」她說，「今晚，喝湯。」
I have forgotten the name of the hotel, but not {hers}.=酒店的名字我忘了，她的名字我沒有忘。`,
      s: [[['the last bus', 'a town', 'a name'], '坐滿人和雞的：巴士。'], [['the empty place', 'her basket', 'the last bus'], '她指着的位置；坐下就是 took it。'], [['a lake', 'a town', 'the last bus'], 'there 代替地方：路盡頭的湖。'], [['walked towards a small fire', 'moved her basket', 'thanked her'], 'did the same：跟農夫一樣，走向火堆。'], [['my map', 'a small fire', 'her basket'], '可以轉來轉去、分上下的：地圖。'], [['the name', 'the hotel', 'soup'], 'hers ＝ her name：她的名字。']] },
    bu: { t: '停不下來的女人', head: 'The Woman Who Kept Moving', from: 'TRAVEL HISTORY', pic: 'boat plus', tip: ['先找「開始」和「結果」', '病、醫生、藥、好了、再出發：把故事想一次，再用 It worked、So、There 核對每個接口。'], b: `
As a young woman in England, Isabella Bird was always ill.=Isabella Bird 年輕時在英國，經常生病。
Her doctor gave her an unusual medicine: a long trip by sea.=醫生開了一種特別的藥：長途航海。
It worked, because she always felt better when she was far from home.=這種藥有效，因為她離家越遠，身體越好。
So she kept going, to Australia, to Hawaii, and over the Rocky Mountains on a horse.=於是她一直走：澳洲、夏威夷，還騎馬越過洛磯山脈。
In 1878, aged forty-six, she reached Japan.=1878 年，四十六歲的她來到日本。
There she hired an eighteen-year-old guide called Ito and rode north.=在那裏，她請了十八歲的嚮導 Ito，騎馬向北走。
The book about that journey is still in print today.=寫那次旅程的書，今天還買得到。`,
      x: ['Medicine was expensive in those days.=那時的藥很貴。', 'Horses sleep standing up.=馬是站着睡的。', 'Hawaii has very good coffee.=夏威夷的咖啡很好喝。'],
      s: [['Her doctor', '生病，所以有醫生。', [5, -3]], ['It worked', 'It 是上一句那種「藥」。', [5, -2]], ['So she kept going', '有效，所以繼續去。', [5, -1]], ['In 1878', '去過很多地方之後，時間來到 1878 年。', [6, -3]], ['There she hired', 'There 就是上一句的日本。', [-1, -2]], ['that journey', 'that journey 是剛說的那次旅程。', [-1, -3]]] },
    wd: [
      { n: '路上的風景', w: ['trail|O|山徑|Stay on the trail.|不要離開山徑。', 'scenery|O|風景|The scenery never stops changing.|風景不停變化。', 'jungle|A|熱帶叢林|We walked through the jungle.|我們穿過熱帶叢林。', 'dune|O|沙丘|We ran down the dune.|我們跑下沙丘。', 'ruins|O|遺跡|The ruins are two thousand years old.|那些遺跡有二千年歷史。', 'waterfall|O|瀑布|You can swim under the waterfall.|你可以在瀑布下游水。', 'canyon|A|大峽谷|His voice came back from the canyon.|他的聲音由峽谷傳回來。', 'wilderness|A|荒野|There is no signal in the wilderness.|荒野裏沒有訊號。'] },
      { n: '路上遇到的', w: ['companion|S|同伴|My dog is my travel companion.|我的狗是我的旅伴。', 'pilgrim|S|朝聖者|Pilgrims walk here every spring.|每年春天，朝聖者都步行來這裏。', 'hostel|O|青年旅舍|The hostel has six beds in a room.|旅舍一間房有六張牀。', 'souvenir|O|紀念品|I bought one small souvenir.|我買了一件小紀念品。', 'guidebook|O|旅遊指南|Throw away your guidebook.|扔掉你的旅遊指南。', 'hitchhike|V|搭順風車|We had to hitchhike home.|我們只好搭順風車回家。', 'haggle|V|講價|You can haggle at the market.|在市集可以講價。', 'rucksack|O|背囊|Everything I own is in my rucksack.|我所有東西都在背囊裏。'] },
      { n: '天和光', w: ['sunrise|O|日出|We got up at four for the sunrise.|我們四點起牀看日出。', 'dusk|O|黃昏|The birds come back at dusk.|雀鳥在黃昏回來。', 'breeze|S|微風|A cool breeze came from the sea.|海上吹來一陣涼風。', 'drizzle|O|毛毛雨|It is only a drizzle.|只是毛毛雨。', 'monsoon|O|雨季|Do not travel in the monsoon.|雨季不要去旅行。', 'mist|O|薄霧|The bridge disappeared in the mist.|橋消失在薄霧中。', 'twilight|O|暮色|Everything looks blue in the twilight.|暮色裏，一切都是藍色的。', 'starry|C|滿天星星的|We slept under a starry sky.|我們睡在滿天星星下。'] },
      { n: '旅人的心情', w: ['adventure|O|冒險|Getting lost is part of the adventure.|迷路也是冒險的一部分。', 'remote|C|偏遠的|They live on a remote island.|他們住在偏遠的小島。', 'jet-lagged|C|有時差的|I am still jet-lagged.|我還有時差。', 'unforgettable|C|難忘的|It was an unforgettable night.|那是難忘的一晚。', 'awe|O|讚歎；敬畏|We looked up in awe.|我們抬頭讚歎。', 'carefree|C|無憂無慮的|Those were carefree days.|那些日子無憂無慮。', 'sunburnt|C|曬傷的|My nose is sunburnt.|我的鼻子曬傷了。', 'off the beaten track|M|遠離遊客區|We like places off the beaten track.|我們喜歡遠離遊客區的地方。'] }
    ]
  });
})(window.ENG_ROUTE);
