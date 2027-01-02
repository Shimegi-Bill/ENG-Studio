/* ENG Studio 書架：164 本讀物。《石頭湯》係民間故事，《兩份禮物》（歐·亨利 1905）同《項鏈》（莫泊桑 1884）係公有領域故事，都係用自己文字重寫，第一頁有講出處；其餘原創。多睇、睇得順，先至識得多。
   一本：{ id, lv 程度 1–3, en 書名, zh 中文名, c 布面顏色, em 燙金圖, ch 第幾回（連載先有）, sr 邊套連載（第二套開始要寫）, p: [每頁一段字，一行一句 英文=中文], q: [[問題, 啱, 錯, 錯]×3] }
   入面每個英文字都要喺 dict.js 查到（tools/check.js 會檢查）。
   ⚠ 進度用 id 儲存：唔好改 id */
window.ENG_BOOKS = [
  /* ───── 淺：短句、常用字 ───── */
  { id: 'b1', lv: 1, en: 'The Lost Cat', zh: '不見了貓', c: 'red', em: 'cat', p: [`
My cat is called Rice.=我的貓叫飯飯。
She is white and very fat.=牠是白色的，而且很胖。
Last Monday, she did not come home.=上星期一，牠沒有回家。`, `
I looked under the bed.=我看過牀底。
I looked in the kitchen.=我看過廚房。
I asked the man at the shop downstairs.=我問過樓下店鋪的男人。
Nobody knew where she was.=沒有人知道牠在哪裏。`, `
I put a photo of her on the wall by the lift.=我在升降機旁邊的牆上貼了牠的照片。
"Please help me find my cat," I wrote.=我寫：「請幫我找回貓。」
I could not sleep that night.=那晚我睡不着。`, `
The next day, the woman in flat 6B called me.=第二天，6B 的女人打電話給我。
"Your cat is on my sofa," she said.=「你的貓在我的沙發上，」她說。
"But her name is not Rice. We call her Noodle."=「但是牠不是叫飯飯啊。我們叫牠麵麵。」`, `
Now I know why Rice is so fat.=現在我知道為什麼飯飯這麼胖。
She has two homes, two names and two dinners every day!=牠有兩個家、兩個名字，還每天吃兩頓晚飯！`],
    q: [['那隻貓最後在哪裏？', '6B 的沙發上', '牀底', '樓下店鋪'], ['主角怎樣找貓？', '在升降機旁邊貼照片', '報警', '去街上叫牠'], ['那隻貓為什麼這麼胖？', '兩個家都有飯吃', '一整天睡覺', '懷孕了']] },

  { id: 'b2', lv: 1, en: 'The Red Tram', zh: '紅色電車', c: 'green', em: 'tram', p: [`
In Hong Kong, there is a very old and very slow way to travel.=在香港，有一種很舊、很慢的交通工具。
It is the tram.=就是電車。
It started in 1904.=它從 1904 年開始行駛。`, `
The tram has two floors.=電車有兩層。
The best seat is upstairs, at the front.=最好的位置在上層最前面。
You can see the shops, the people and the street below.=你可以看到店鋪、行人和下面的街。`, `
Get on at the back.=在車尾上車。
Pay at the front when you get off.=下車的時候在車頭付錢。
The price is the same for a short trip or a long one.=坐短途還是長途，也是一樣價錢。`, `
The tram makes a sound: ding ding!=電車會發出聲音：叮叮！
So people in Hong Kong call it the "ding ding".=所以香港人叫它「叮叮」。`, `
A bus is faster. A train is much faster.=巴士快一點，火車快很多。
But on a hot summer night, open the window and feel the wind.=但是在炎熱的夏夜，打開窗，吹着風。
You will not want to be fast.=你就不會想快。`],
    q: [['電車什麼時候付錢？', '下車的時候', '上車的時候', '坐下之後'], ['最好的位置在哪裏？', '上層最前面', '下層門口', '上層最後面'], ['為什麼叫「叮叮」？', '因為它的聲音', '因為司機的名字', '因為車身紅色']] },

  { id: 'b3', lv: 1, en: 'Tea, Coffee or Both?', zh: '茶、咖啡，還是兩樣？', c: 'ochre', em: 'cup', p: [`
In the morning, some people need tea.=早上，有些人要喝茶。
Some people need coffee.=有些人要喝咖啡。
In Hong Kong, you can have both in one cup!=在香港，你可以一杯喝到兩樣！`, `
This drink is called yuenyeung.=這種飲品叫鴛鴦。
It is milk tea and coffee together.=就是奶茶加咖啡。
You can drink it hot or cold.=可以熱飲或者凍飲。`, `
My father has a small cafe.=我爸爸有一間小小的茶餐廳。
He makes milk tea every day at five in the morning.=他每天早上五點沖奶茶。
"Good tea needs time," he says.=「好茶要時間，」他說。`, `
One day, a woman from another country came in.=有一天，有一個外國女人進來。
She read the menu for a long time.=她看了餐牌很久。
"I can't choose," she said. "Tea or coffee?"=「我選不到，」她說：「茶還是咖啡好？」`, `
My father does not speak much English.=我爸爸不太會英文。
He smiled and said one word: "Yes."=他笑了笑，只說了一個字：「Yes。」
He gave her a cup of yuenyeung.=他給了她鴛鴦。
She came back every day for a week!=之後一個星期，她每天都回來喝！`],
    q: [['鴛鴦是什麼？', '奶茶加咖啡', '兩杯茶', '冷咖啡'], ['女人為什麼選不到？', '不知道喝茶還是咖啡', '看不懂餐牌', '沒有帶錢'], ['爸爸答「Yes」是什麼意思？', '兩樣都要', '他聽不懂', '叫他走']] },

  { id: 'b4', lv: 1, en: 'The Wrong Soup', zh: '點錯湯', c: 'blue', em: 'bowl', p: [`
Ken is on holiday in Italy.=Ken 在意大利度假。
He is hungry, so he goes into a restaurant.=他肚子餓，所以進了一家餐廳。
The menu has no photos.=那張餐牌沒有照片。`, `
Ken does not want to look silly.=Ken 不想看起來像傻瓜。
He points at the first line and says, "This, please."=他指着第一行說：「我要這個，謝謝。」
The waiter looks at him. "Are you sure?"=侍應望着他：「你肯定？」
"Yes," says Ken. "A big one!"=「是，」Ken 說：「要大的！」`, `
The waiter goes into the kitchen.=侍應進了廚房。
Ken hears people laughing.=Ken 聽到有人笑。
Then a very old man comes out.=然後，有一個很老的老伯走出來。`, `
"Hello," says the old man. "I am Marco."=「你好，」老伯說：「我是 Marco。」
"You asked for me?"=「你叫我？」
Ken looks at the menu again.=Ken 再看一看餐牌。
The first line says: Marco, owner since 1970.=第一行寫着：Marco，1970 年起的老闆。`, `
Everyone laughs, and Ken laughs too.=人人都笑，Ken 也跟着笑。
Marco sits down and helps him with the menu.=Marco 坐下，教他看餐牌。
The soup is very good, and it is free!=那碗湯很美味，還免費！`],
    q: [['Ken 指着那行其實是什麼？', '老闆的名字', '一款湯', '電話號碼'], ['為什麼廚房有人笑？', 'Ken 點了老闆', '湯跌了', 'Ken 沒錢'], ['最後怎樣？', '老闆幫他看餐牌', 'Ken 走了', '老闆很生氣']] },

  /* ───── 中：連載《夜更》四回 ───── */
  { id: 'n1', lv: 2, ch: 1, en: 'The First Note', zh: '夜班 一：第一張字條', c: 'navy', em: 'note', p: [`
Mr Fong works at night.=方伯上夜班。
He sits at the front desk of a tall office building from ten at night until six in the morning.=從晚上十點到早上六點，他坐在一座高樓的大堂桌子前。
Nothing ever happens.=從來都沒事發生。`, `
He has a radio, a cup of tea and a small lamp.=他有一部收音機、一杯茶和一盞小燈。
Most nights, he sees only three or four people.=大多數晚上，他只看見三四個人。
They walk past him very fast. Nobody stops to talk.=他們走得很快。沒有人停下聊天。`, `
One Monday, there was a yellow note on his desk.=有一個星期一，他的桌子上有一張黃色字條。
It was in English.=是用英文寫的。
Mr Fong left school when he was twelve. His English was very poor.=方伯十二歲就沒有讀書，英文很差。`, `
He could read only four words: please, light, floor and twelve.=他只認識四個字：請、燈、樓、十二。
He looked at the lift. He looked at the note again.=他看一看升降機，再看一看字條。
"Maybe somebody left a light on," he thought.=「可能有人沒有關燈，」他想。`, `
He took the lift to the twelfth floor.=他坐升降機上十二樓。
The office was dark, but one small lamp was still on.=辦公室很黑，但是有一盞小燈還亮着。
He turned it off and smiled.=他關了燈，笑了。
It was the first English letter he had ever answered.=這是他人生第一次「回覆」英文信。`],
    q: [['方伯做哪份工作？', '夜班管理員', '清潔', '司機'], ['字條上他認識多少個字？', '四個', '全部', '一個都不認識'], ['他怎樣猜到字條說什麼？', '用認識的字拼出意思', '問同事', '用電話翻譯']] },

  { id: 'n2', lv: 2, ch: 2, en: 'The Yellow Book', zh: '夜班 二：黃色簿子', c: 'navy', em: 'book', p: [`
The next night, there was another note.=第二晚，又有一張字條。
"Thank you for the light! You are very kind. From A."=「多謝你幫我關燈！你人真好。A 上。」
Mr Fong read it ten times.=方伯讀了十次。`, `
He wanted to write back, but he was afraid of making mistakes.=他想回信，但是怕寫錯。
In the end, he wrote only one word: "Welcome."=最後，他只寫了一個字：「Welcome。」
Then he put the note in the lift.=然後，他把字條放在升降機裏。`, `
After that, a note came almost every night.=自此之後，幾乎每晚都有字條。
Some were about work. "The window on floor 12 does not close."=有些說工作：「十二樓的窗關不上。」
Some were not. "Look at the moon tonight!"=有些不是：「今晚看看月亮！」`, `
Mr Fong bought a small yellow book.=方伯買了一本黃色簿子。
When he found a new word, he did not look it up at once.=看見新字，他不會立刻查字典。
First, he read the words around it and made a guess.=他會先看旁邊的字，猜一猜。
Then he wrote it down and checked it in the morning.=之後寫下來，早上才對答案。`, `
Sometimes he was wrong.=有時他猜錯。
Once, he thought "heater" was a person who ate a lot!=有一次，他以為「heater」是一個吃很多東西的人！
But every week, the book had more words, and the notes were easier to read.=但是每個星期，那本簿子的字越來越多，那些字條越來越容易看。`],
    q: [['方伯看見新字，第一步做什麼？', '看旁邊的字，猜一猜', '立刻查字典', '不理會它'], ['他第一次回信寫了什麼？', '一個字', '一封長信', '他的電話'], ['他以為 heater 是什麼？', '吃很多東西的人', '暖爐', '熱茶']] },

  { id: 'n3', lv: 2, ch: 3, en: 'The Storm', zh: '夜班 三：風暴', c: 'navy', em: 'storm', p: [`
In September, a big storm came.=九月，有一個大風暴。
The trains stopped, and everyone went home early.=火車全停了，人人都提早離開。
Mr Fong stayed. It was his job.=方伯留下。這是他的工作。`, `
At two in the morning, all the lights went out.=凌晨兩點，所有燈都熄了。
The building was black and very quiet.=整座樓都黑了，很安靜。
Then the phone on his desk rang.=然後，他桌上的電話響了。`, `
"Hello?" said a woman. "I am in the lift. It stopped between two floors."=「喂？」有一個女人說英文：「我在升降機裏面。它停了在兩層之間。」
She spoke fast, and she sounded afraid.=她說得很快，聽起來很害怕。
Mr Fong's hands were shaking, but he listened carefully.=方伯的手在抖，但是他很留心聽。`, `
He knew "lift". He knew "stopped". He knew "between".=他懂 lift，懂 stopped，懂 between。
"Please sit down," he said slowly. "I will call for help. I will not go away."=「請坐下，」他慢慢說：「我會找人幫忙。我不會走開。」
It was the longest thing he had ever said in English.=這是他一生說過最長的英文。`, `
He called the lift company.=他打了電話給升降機公司。
Then he talked to her for forty minutes, until the workers came.=之後，他跟她談了四十分鐘，直到工人來到。
They talked about the moon, and windows, and tea.=他們談月亮、談窗，還談茶。
Slowly, Mr Fong began to understand who she was.=慢慢地，方伯開始明白她是誰。`],
    q: [['女人發生了什麼事？', '困在升降機裏', '迷路', '病了'], ['方伯怎樣做？', '打電話給升降機公司，再陪她聊天', '走上十二樓', '等天亮'], ['女人其實是誰？', '寫字條的那個 A', '升降機公司職員', '方伯的女兒']] },

  { id: 'n4', lv: 2, ch: 4, en: 'Morning', zh: '夜班 四：天亮', c: 'navy', em: 'sun', p: [`
The lift door opened at last.=升降機門終於打開。
A small old woman with white hair walked out.=一個白頭髮、個子小小的婆婆走出來。
"I am Anna," she said. "I clean the twelfth floor."=「我是 Anna，」她說：「我負責打掃十二樓。」`, `
Mr Fong was surprised.=方伯很意外。
"I thought you were a boss," he said.=「我以為你是老闆，」他說。
Anna laughed. "And I thought you were an English teacher!"=Anna 笑了：「我還以為你是英文老師呢！」`, `
Anna came from the Philippines thirty years ago.=Anna 三十年前從菲律賓來。
She worked at night too, and she had nobody to talk to.=她也是上夜班，沒有人跟她聊天。
"Your notes made me happy," she said.=「你的字條令我很開心，」她說。`, `
Then she took a small blue book out of her bag.=然後，她從袋子裏拿出一本藍色簿子。
It was full of Chinese words.=裏面寫滿中文字。
"I am learning too," she said. "Every night, one new word."=「我也在學，」她說：「每晚學一個新字。」`, `
The rain stopped, and the sky turned pink.=雨停了，天空變成粉紅色。
Mr Fong made two cups of tea.=方伯沖了兩杯茶。
He put the yellow book next to the blue one.=他把黃色簿子放在藍色那本旁邊。
For the first time in years, he did not want the night to end.=很多年來第一次，他不想夜晚完結。`],
    q: [['Anna 做什麼工作？', '打掃十二樓', '英文老師', '老闆'], ['藍色簿子裏面有什麼？', '中文字', '英文字', '電話號碼'], ['為什麼方伯不想夜晚完結？', '找到朋友', '還沒下班', '正在下雨']] },

  /* ───── 深：長啲嘅文章同故事 ───── */
  { id: 'd1', lv: 3, en: 'Why We Forget', zh: '為什麼我們會忘記', c: 'plum', em: 'brain', p: [`
You learn ten new words on Monday.=你星期一學了十個新字。
On Tuesday, you remember only four of them.=到星期二，你只記得四個。
You think, "I am too old. My memory is bad."=你想：「我太老了，記性不好。」
But that is not true. Forgetting is normal.=但是不是這樣。忘記是正常的。`, `
In 1885, a German man called Ebbinghaus tested himself.=1885 年，有一個德國人叫 Ebbinghaus，他拿自己來做測試。
He learned lists of words that had no meaning.=他背了一些沒有意思的字表。
Then he waited, and checked how many he still knew.=然後等一段時間，再看還記得多少。
He forgot most of them within a day.=一天之內，他已經忘記大部分。`, `
But he also found some good news.=不過，他也發現了好消息。
When he learned the same list again, it took less time.=再學同一張表，就用少一點時間。
Each time he came back to it, he forgot more slowly.=每次溫習，他都忘記得慢一點。`, `
So what should you do?=那麼你應該怎樣做？
First, don't study for three hours on one day. Study for ten minutes every day.=第一，不要一天溫習三個小時，要每天溫習十分鐘。
Second, don't just read the word again. Cover the answer and test yourself.=第二，不要只再看一次那個字。遮住答案，測試一下自己。
It feels harder, but it works better.=感覺會難一點，但是有效一點。`, `
Third, meet the word in many places: in a sign, in an email, in a story.=第三，在不同地方看見那個字：路牌、email、故事。
Each time, your brain says, "I know you!"=每一次，你的腦袋都會說：「我認識你！」
One day, you will not have to remember it. You will just know it.=有一天，你不用再記，你自然就懂。`],
    q: [['Ebbinghaus 發現了什麼？', '一天之內會忘記大部分', '老人家才會忘記', '背十次就不會忘記'], ['哪種溫習方法好一點？', '每天十分鐘，遮住答案測試自己', '一天溫習三個小時', '只再看多幾次'], ['文章想說什麼？', '忘記很正常，溫習方法對就可以', '記性差就不要學', '背字表最好']] },

  { id: 'd2', lv: 3, en: 'Is This Message Real?', zh: '這個短訊是真的嗎？', c: 'wine', em: 'hook', p: [`
"Your parcel is waiting. Pay $12 now, or we will send it back."=「你有一件包裹在等你。立刻付 $12，否則退回。」
Many people get messages like this every day.=很多人每天都收到這類短訊。
Most of them are not real. They are scams.=大部分都不是真的，是騙案。`, `
How can you tell? Look for three signs.=怎樣分得出？看三個記號。
First, the message wants you to hurry.=第一，它想你快。
"Now", "today", "last chance": these words stop you from thinking.=「現在」「今天」「最後機會」：這些字令你沒時間想。`, `
Second, it asks for something a real company would never ask for.=第二，它問你拿真公司絕對不會問的東西。
Your bank already knows your card number.=你的銀行早就知道你的卡號。
It will never ask for your password in a message.=它不會在短訊裏問你拿密碼。`, `
Third, look at the link, letter by letter.=第三，逐個字母看清楚那條連結。
Is it the real name of the company, or almost the real name?=是公司真正的名稱，還是「差不多」？
One wrong letter is enough.=錯一個字母已經夠。`, `
If you are not sure, don't click and don't answer.=如果不肯定，不要按，也不要回覆。
Find the company's phone number yourself, and call them.=自己找公司的電話，打去問。
Real companies are happy to wait. Only thieves are in a hurry.=真公司可以等。只有賊人才會趕。`],
    q: [['三個記號是什麼？', '催你、問密碼、連結有古怪', '很長、有照片、有名字', '晚上才傳來'], ['不肯定的時候，怎樣做？', '自己找電話打去問', '按進去看看', '回覆他問清楚'], ['為什麼騙徒要你快？', '讓你沒時間想', '他們很忙', '那件包裹會壞']] },

  { id: 'd3', lv: 3, en: 'Small Flat, Big Ideas', zh: '小房子，大想法', c: 'teal', em: 'home', p: [`
When Joyce and her husband moved into their new flat, they had a problem.=Joyce 和丈夫搬進新房子的時候，有一個難題。
The flat was only 25 square metres.=房子只有 25 平方米。
That is about the size of two car parking spaces.=差不多等於兩個車位。`, `
At first, they had boxes everywhere.=起初，四周都是箱子。
"We couldn't open the bathroom door," says Joyce.=「我們連洗手間的門也打不開，」Joyce 說。
So they made one rule: if something new comes in, something old must go out.=所以他們定了一條規則：有新東西進來，就要有舊東西出去。`, `
Next, they looked up.=然後，他們望向上面。
Most people use the floor, but they forget the walls.=大部分人只用地面，忘記了牆。
Now their bikes, books and pans all hang on the wall.=現在他們的單車、書和鍋，全部掛在牆上。`, `
They also bought furniture that does two jobs.=他們還買了一物兩用的傢俬。
The bed has drawers under it. The table folds down to become a shelf.=牀下面有抽屜。桌子摺起來就變層架。
"Even our stairs are boxes!" Joyce laughs.=「連我們的樓梯也是箱子！」Joyce 笑着說。`, `
Is there anything they miss?=他們有什麼懷念的嗎？
"A big sofa," says her husband.=「一張大沙發，」丈夫說。
Joyce thinks for a moment. "But in a small flat, nobody can hide after a fight."=Joyce 想了一會兒：「但是房子小，吵架之後沒有人躲得了。」
"So we always say sorry quickly."=「所以我們很快就會說對不起。」`],
    q: [['他們定了什麼規則？', '有新東西進來，就要有舊東西出去', '不准買東西', '每星期收拾房子'], ['他們怎樣用牆？', '掛單車、書和鍋', '貼照片', '髹成紅色'], ['小房子有什麼好處？', '吵架之後很快和好', '不用打掃', '沙發大一點']] },

  { id: 'd4', lv: 3, en: 'The Letter That Came Late', zh: '遲到的信', c: 'forest', em: 'post', p: [`
Last spring, workers were fixing the old post office on Bridge Street.=去年春天，工人在 Bridge Street 維修舊郵局。
Behind a wall, they found a letter.=在一幅牆後面，他們找到一封信。
The stamp on it was from 1974.=上面的郵票是 1974 年的。`, `
The letter was for a Miss Lily Cheung.=信是寄給一位張莉莉小姐的。
Nobody at the post office knew her.=郵局沒有人認識她。
But a young worker called Jack did not want to throw it away.=但是有一個年輕職員叫 Jack，不捨得扔掉它。
"Somebody waited for an answer," he said.=「有人在等回覆的，」他說。`, `
Jack looked for Lily for three months.=Jack 找了莉莉三個月。
He called every Cheung in the phone book.=他打電話給電話簿裏每一個姓張的人。
At last, he found her. She was 71, and she lived only two streets away.=終於給他找到。她 71 歲，就住在兩條街之外。`, `
Lily opened the letter with shaking hands.=莉莉用發抖的手打開信。
It was from a boy called Peter.=是一個叫 Peter 的男孩寫的。
"I am leaving on Sunday," it said. "If you want me to stay, meet me at the ferry."=信裏寫：「我星期日走。如果你想我留下，就來碼頭見我。」`, `
For a long time, Lily did not say anything.=很久，莉莉都沒有作聲。
Then she started to laugh, and called into the kitchen.=然後她笑了出來，對着廚房叫。
"Peter! Your letter is here. It is only fifty years late!"=「Peter！你的信到了。遲了五十年而已！」
"I told you I wrote one!" an old man answered.=「我就說我有寫吧！」一個老伯回應她。
He had missed the ferry that Sunday, because he went back to ask her himself.=那個星期日他沒有坐船，因為他回頭，親口問她。`],
    q: [['信在哪裏找到？', '郵局的牆後面', '莉莉的家', '碼頭'], ['為什麼 Peter 沒有走？', '他回頭親口問莉莉', '那間船公司停了', '他收到回信'], ['廚房裏的老伯是誰？', 'Peter，他們一直在一起', 'Jack', '莉莉的兒子']] },

  /* ───── 第三程加嘅書：淺 ───── */
  { id: 'b5', lv: 1, en: 'My Umbrella', zh: '我的傘', c: 'navy', em: 'umbrella', p: [`
I have one blue umbrella.=我有一把藍色傘。
It is old, but it is strong.=它很舊，但是很結實。
It was my father's umbrella.=它以前是我爸爸的傘。`, `
On Tuesday, I left it on the bus.=星期二，我把它遺漏在巴士上。
I ran after the bus, but the bus was faster.=我追着巴士，但是巴士比我快。
I walked home in the rain.=我冒着雨走回家。`, `
On Wednesday, I bought a new one.=星期三，我買了一把新的。
It was black and very cheap.=它是黑色的，很便宜。
On Thursday, the wind broke it.=星期四，風吹壞了它。`, `
On Friday, I got on the same bus.=星期五，我上了同一輛巴士。
A boy was sitting in my seat.=有一個男孩坐了我的位置。
He was holding a blue umbrella.=他握着一把藍色傘。
"Is this yours?" he asked. "I waited for you for three days."=「這是你的嗎？」他問：「我等了你三天。」`, `
I said thank you, and gave him a cake.=我說了多謝，送了一件蛋糕給他。
Then it started to rain.=然後開始下雨。
He had no umbrella.=他沒有傘。
So we walked to his school together, under my father's umbrella.=於是我們一起走去他的學校，撐着我爸爸的傘。`],
    q: [['那把藍色傘原本是誰的？', '爸爸', '男孩', '巴士司機'], ['新傘出了什麼事？', '被風吹破', '遺漏在巴士上', '被人偷了'], ['男孩做了什麼？', '等了三天還傘', '買了新傘', '追巴士']] },

  { id: 'b6', lv: 1, en: 'Ten Minutes of Quiet', zh: '十分鐘安靜', c: 'forest', em: 'bench', p: [`
Turn off your phone.=關掉你的電話。
Sit down near a window.=坐在窗邊。
Put your hands on your knees.=把雙手放在膝頭。
You don't need anything else.=其他什麼都不用做。`, `
Now listen.=現在聽一聽。
What can you hear?=你聽到什麼？
A bus. A bird. Someone cooking next door.=一輛巴士。一隻鳥。旁邊有人做飯。
Don't think about the sounds. Just let them come and go.=不要理會那些聲音，任由它們來，任由它們走。`, `
Feel the air go in and out.=感受空氣進和出。
In: one, two, three, four.=吸氣：一、二、三、四。
Out: one, two, three, four, five, six.=呼氣：一、二、三、四、五、六。
Do this ten times.=做十次。`, `
You will start to think about work, or dinner, or money.=你會開始想起工作、晚飯、錢。
That is normal. Everybody does.=很正常，人人都是這樣。
Say "not now", and go back to your ten.=說一句「遲一點再想」，再回去數你的十次。`, `
Open your eyes.=睜開眼。
The work is still there, and the dinner is still not cooked.=工作還在，晚飯還沒煮。
But you are a little lighter than before.=不過，你比之前輕了一點。
Same time tomorrow?=明天同一時間？`],
    q: [['開始之前要做什麼？', '關電話', '做飯', '買一張椅子'], ['想起工作怎麼辦？', '正常，回去數呼吸', '立刻去做', '從頭再來'], ['做完之後會怎樣？', '心情輕了一點', '工作全部做完', '很睏']] },

  { id: 'b7', lv: 1, en: 'The Night Market', zh: '夜市', c: 'plum', em: 'lantern', p: [`
At six o'clock, the street is empty.=六點，街上沒有人。
At seven, the lights come on.=七點，燈全亮了。
At eight, you cannot see the ground!=八點，你看不見地面！`, `
You can buy anything here.=在這裏什麼都買得到。
Shoes, watches, fish, old phones, even a chair.=鞋子、手錶、魚、舊電話，連椅子也有。
Nothing has a price on it.=沒有一樣東西有價錢牌。
You have to ask.=你要問。`, `
"How much is this lamp?" I asked.=「這盞燈多少錢？」我問。
"For you, three hundred," said the woman.=「你買，三百，」那個女人說。
"That is too much. One hundred."=「太貴了。一百。」
"One hundred? My children need to eat!"=「一百？我的子女要吃飯的！」`, `
I started to walk away.=我開始走開。
I counted: one, two, three.=我數：一、二、三。
"Wait!" she called. "One hundred and fifty!"=「等等！」她叫：「一百五！」
I smiled and turned around.=我笑着回頭。`, `
At home, I put the lamp on my desk.=回到家，我把燈放在書桌上。
It is beautiful, but it does not work.=它很漂亮，但是不亮。
Tomorrow night I will go back.=明晚我會回去。
I will buy a light bulb, and count to three again.=我會買一個燈泡，再數一次一二三。`],
    q: [['為什麼要問價錢？', '沒有價錢牌', '字太小', '他看不懂'], ['最後用多少錢買燈？', '$150', '$300', '$100'], ['他為什麼走開數三聲？', '等人減價', '她沒有錢', '他看見朋友']] },

  { id: 'b8', lv: 1, en: 'Grandma\'s Phone', zh: '婆婆的電話', c: 'wine', em: 'phone', p: [`
We gave Grandma a new phone.=我們送了一部新電話給婆婆。
She is eighty-one.=她八十一歲。
She put it in a drawer.=她把它放進抽屜。
"It is too beautiful to use," she said.=「太漂亮，不捨得用，」她說。`, `
Every weekend, I taught her one thing.=每個週末，我教她一樣東西。
First, how to turn it on.=首先，怎樣開機。
Then, how to call me.=然後，怎樣打電話給我。
Then, how to take a photo.=再之後，怎樣拍照。`, `
She was slow, and I was not always kind.=她很慢，而我又不是每次都有耐性。
"I already told you!" I said one day.=「我就說過啊！」有一天我說。
She closed the phone and made me some soup.=她關了電話，煮了湯給我。`, `
That night, she sent me her first photo.=那晚，她傳了第一張照片給我。
It was an old picture of me.=是我的一張舊照片。
I was two years old, and she was teaching me to hold a spoon.=我兩歲，她在教我用湯匙。
Under it, she wrote: "You were slow too."=她在下面寫：「你當年也很慢。」`, `
Now she sends me ten photos every day.=現在她每天傳十張照片給我。
Her lunch, her shoes, the neighbour's cat.=她的午飯、她的鞋子、鄰居的貓。
Half of them show only her thumb.=有一半只拍到她的拇指。
I keep every one.=我全部都留住。`],
    q: [['婆婆為什麼把電話放進抽屜？', '太漂亮，不捨得用', '壞了', '不會開'], ['「你當年也很慢」是說什麼？', '她以前教我用湯匙', '我遲了回家', '我跑步很慢'], ['那些照片怎樣？', '一半只拍到手指', '全部很漂亮', '全部是貓']] },

  /* ───── 第三程加嘅書：中（連載《失物房》四回） ───── */
  { id: 'm1', lv: 2, sr: 'lost', ch: 1, en: 'Room Nine', zh: '失物房 一：九號房', c: 'ochre', em: 'case', p: [`
Under the main station, there is a small room with no windows.=總站地底有一間沒有窗的小房間。
The sign on the door says "Lost Things, Room 9".=門牌寫着「失物，九號房」。
Mei started to work there last winter.=阿美去年冬天開始在這裏工作。`, `
People lose everything on trains.=人在火車上什麼都會遺漏。
Every day, Mei writes a list: twelve umbrellas, five phones, one left shoe.=阿美每天寫一張清單：十二把雨傘、五部電話、一隻左腳的鞋子。
Once, someone lost a wedding cake.=有一次，有人遺漏了一個結婚蛋糕。`, `
The rule is simple.=規則很簡單。
Room 9 keeps each thing for ninety days.=九號房每樣東西都會留九十天。
If nobody comes, it is sold or given away.=如果沒有人來，就會賣掉或者送掉。`, `
One evening, a cleaner brought down a small red suitcase.=有一晚，有一個清潔工人拿了一個小小的紅色行李箱下來。
There was no name on it.=上面沒有寫名字。
"It was on the last train from the coast," he said.=「在海邊開出的尾班車上找到，」他說。`, `
Mei opened it to look for an address.=阿美打開它，想找一個地址。
There were no clothes inside.=裏面沒有衣服。
There were only postcards, hundreds of them.=只有明信片，有幾百張。
Every card had a stamp, but not one had been posted.=每張都貼了郵票，但是沒有一張寄出過。`],
    q: [['九號房會留東西多久？', '九十天', '九天', '一年'], ['那個紅色行李箱在哪裏找到？', '海邊開出的尾班車', '總站門口', '一間酒店'], ['那些明信片有什麼古怪？', '貼了郵票但沒有寄出', '全部是空白', '全部寄給阿美']] },

  { id: 'm2', lv: 2, sr: 'lost', ch: 2, en: 'Dear Little Bird', zh: '失物房 二：親愛的小鳥', c: 'ochre', em: 'postcard', p: [`
The postcards were all written by the same hand.=那些明信片全部是同一個人寫的。
They all started the same way: "Dear Little Bird".=開頭全部一樣：「親愛的小鳥」。
There was no family name and no address.=沒有姓氏，又沒有地址。`, `
Mei was not supposed to read them.=阿美本來不應該看。
But how could she find the owner if she did not?=但是不看，又怎樣找到物主？
She made some tea, and picked up the first card.=她沖了茶，拿起第一張。`, `
"Dear Little Bird, today I saw snow for the first time. I wish I could send you some. May 1986."=「親愛的小鳥，今天我第一次看見雪。真想寄一點點給你。1986 年 5 月。」
"Snow in May?" Mei thought. "Where was that?"=「五月下雪？」阿美想：「即是哪裏？」`, `
She read until midnight.=她看到半夜。
The writer had worked on ships and had been everywhere.=寫的人在船上工作，去過很多地方。
There was a card from every city, and one for every month of twenty years.=每個城市都有一張，二十年來每個月都有一張。`, `
The last card was different.=最後那張不同。
"Dear Little Bird, I am too old for the sea now. I am coming home. If you still want to see me, I will be under the station clock."=「親愛的小鳥，我現在太老，不能再上船了。我正在回來。如果你還想見我，我會在車站的大鐘下面。」
There was a date. It was only two weeks ago.=上面有一個日期，只有兩個星期之前。`],
    q: [['寫明信片的人做什麼工作？', '在船上工作', '在郵局工作', '做老師'], ['為什麼阿美要看那些明信片？', '想找回物主', '她很空閒', '老闆叫她看'], ['最後一張說什麼？', '他回來，約在大鐘下面等', '他不會回來', '他買了船票']] },

  { id: 'm3', lv: 2, sr: 'lost', ch: 3, en: 'Under the Clock', zh: '失物房 三：大鐘下面', c: 'ochre', em: 'clock', p: [`
Mei asked everyone who worked at the station.=阿美問遍所有在車站工作的人。
"An old sailor? Under the clock?"=「一個老水手？在大鐘下面？」
The man in the coffee shop nodded.=咖啡店的男人點點頭。`, `
"He came every day for a week," he said.=「他來了整個星期，每天都來，」他說。
"He always bought two cups, and drank only one."=「他每次買兩杯，只喝一杯。」
"Then one evening he fell down, and they took him to hospital."=「然後有一晚他跌倒了，被人送了去醫院。」`, `
Now Mei understood.=阿美現在明白了。
He had not lost the suitcase on the train.=他不是在火車上丟了行李箱。
He was going back to the coast, because nobody had come.=是因為沒有人來，他正準備回海邊。
But what about Little Bird?=但是小鳥呢？`, `
She looked at the first card again, very carefully.=她再很小心地看第一張明信片。
In the corner was a small drawing: a bird on a clock.=角落有一幅小小的畫：一隻鳥站在時鐘上。
Under it were three words: "Bird's Clock Shop".=下面有幾個字：「小鳥鐘錶店」。`, `
Mei knew that shop.=阿美知道這家店鋪。
It was two streets away, and it was closing down.=就在兩條街之外，它快要倒閉。
She put on her coat and ran.=她穿回外套，跑了出去。`],
    q: [['水手為什麼買兩杯咖啡？', '一杯留給小鳥', '他很口渴', '一杯給阿美'], ['水手現在在哪裏？', '醫院', '船上', '咖啡店'], ['哪樣東西令阿美找到小鳥？', '明信片角落的那幅畫', '咖啡店的男人', '火車票']] },

  { id: 'm4', lv: 2, sr: 'lost', ch: 4, en: 'Ninety Days', zh: '失物房 四：九十天', c: 'ochre', em: 'bird', p: [`
The shop was full of boxes.=店鋪裏全部都是箱子。
A woman with grey hair was taking a clock off the wall.=有一個灰白頭髮的女人正在取下牆上的鐘。
"I'm sorry, we are closed," she said.=「對不起，我們關了門，」她說。`, `
Mei put one postcard on the table.=阿美把一張明信片放在桌上。
The woman read it, and sat down slowly.=女人看完，慢慢坐下。
"My brother," she said. "He left after a fight with our father."=「是我哥哥，」她說：「他和爸爸吵架之後就走了。」
"Only he called me Little Bird."=「只有他一個叫我小鳥。」`, `
"He never wrote," she said. "I thought he had forgotten me."=「他從來沒有寫過信，」她說：「我以為他忘記了我。」
"He wrote every month," said Mei. "He was just too ashamed to post them."=「他每個月都有寫，」阿美說：「他只是覺得丟臉，不敢寄。」`, `
That evening, they went to the hospital together.=那晚，他們一起去醫院。
The old man was looking out of the window.=老伯望着窗外。
The woman did not say hello.=女人沒有說你好。
She said, "It never snows here in May, you know."=她說：「這裏五月是不會下雪的。」`, `
On the ninetieth day, Mei took the red suitcase off her list.=第九十天，阿美在清單上刪掉了紅色行李箱。
Next to it, she wrote one word: "Found".=在旁邊，她寫了一個字：「找回」。
The clock shop is still open.=那家鐘錶店還開着。
There are two cups on the table now, and both are empty by noon.=現在桌上有兩個杯子，到了中午，兩杯都喝光。`],
    q: [['小鳥是水手的什麼人？', '妹妹', '太太', '女兒'], ['為什麼他沒有寄那些明信片？', '覺得丟臉', '沒錢買郵票', '不知道地址'], ['「兩杯都喝光」即是怎樣？', '兩兄妹現在在一起', '店鋪很多客人', '阿美每天去喝茶']] },

  /* ───── 第三程加嘅書：深 ───── */
  { id: 'd5', lv: 3, en: 'The Colour of Prices', zh: '價錢有顏色', c: 'red', em: 'tag', p: [`
Walk into any supermarket and look for the colour red.=走進任何一家超級市場，找一找紅色。
You will find it on the price signs.=你會在價錢牌上找到。
Most of us see red and think "cheap".=我們大多數人看見紅色就想起「便宜」。
But is it really cheaper? Look again.=但是真的便宜了嗎？再看一次。`, `
Shops know many small tricks.=店鋪有很多小把戲。
$99 feels much less than $100, although it is only one dollar less.=$99 感覺比 $100 便宜很多，雖然其實只差一元。
Your brain reads the first number, and does not wait for the rest.=你的腦袋讀了第一個數字，就不等後面。`, `
Here is another one.=再多說一件事。
A cafe sells a small coffee for $30 and a large one for $45.=有一家 cafe，小杯咖啡 $30，大杯 $45。
Not many people buy the large one.=沒什麼人買大杯。
So the cafe adds a medium coffee for $42.=於是 cafe 加了中杯，$42。
Now the large one looks like a good idea!=現在大杯看起來就很划算！`, `
Nobody is supposed to buy the medium cup.=本來就沒有預期有人會買中杯。
It is only there to change how you see the other two.=它放在這裏，只為了改變你怎樣看其他兩杯。
And it works, even on people who know about it.=而且真的有效，連知道這招的人也中招。`, `
What can you do?=你可以怎樣做？
Before you go shopping, write a list and a number.=去買東西之前，寫一張清單和一個金額。
In the shop, ask yourself one question: "Would I buy this if the sign were white?"=在店鋪，問自己一條問題：「如果牌子是白色，我會買嗎？」
If the answer is no, keep walking.=如果答案是不會，就繼續走。`],
    q: [['為什麼 $99 感覺便宜很多？', '腦袋只讀第一個數字', '真的便宜很多', '因為紅色字'], ['cafe 為什麼加中杯？', '令大杯看起來划算', '很多人想要', '小杯賣光'], ['作者教你問自己什麼？', '牌子是白色還會買嗎', '家裏有位置嗎', '下星期會再便宜嗎']] },

  { id: 'd6', lv: 3, en: 'A City Under the City', zh: '城市下面的城市', c: 'blue', em: 'metro', p: [`
Every morning, millions of people go down a staircase and disappear.=每天早上，幾百萬人走下樓梯，然後消失。
Ten minutes later, they come up in another part of the city.=十分鐘之後，他們在城市另一處回到地面。
Few of them think about the world between those two doors.=很少人會想起，那兩道門之間還有一個世界。`, `
The first underground railway opened in London in 1863.=第一條地下鐵路 1863 年在倫敦開通。
The trains were pulled by steam engines.=那些列車用蒸汽火車頭拉。
Imagine a tunnel full of smoke!=想想整條隧道都是煙！
People complained, but they came back the next day.=人們有投訴，但是第二天又再來坐。`, `
Building under a busy city is difficult.=在一個繁忙的城市下面建東西很難。
There are pipes, cables and the feet of tall buildings.=有水管、電線，還有高樓的地基。
Workers must dig without shaking the shops above their heads.=工人掘地的時候，不可以震動到上面的店鋪。`, `
At night, when the last train has gone, a second city wakes up.=晚上尾班車走了，另一個城市就醒來。
Workers walk along the tracks with lamps.=工人拿着燈，沿着路軌走。
They have only about three hours to check, clean and repair.=他們只有大約三個小時檢查、清潔和維修。
Then the first train comes, and everything must be perfect.=然後頭班車就到，一切都要妥妥當當。`, `
So the next time you are waiting, look into the dark tunnel.=所以下次你等車的時候，看一看那條黑漆漆的隧道。
While you were asleep, somebody was there with a lamp.=你睡覺的時候，有人拿着一盞燈在那裏。
Your train is on time because they were.=你的車準時，是因為他們準時。`],
    q: [['1863 年的地下鐵有什麼問題？', '整條隧道都是煙', '沒有人肯坐', '走得太快'], ['晚上工人有多少時間？', '大約三個小時', '整晚', '一個小時'], ['最後一句想說什麼？', '有人晚上開工，你才有車坐', '列車經常遲到', '你應該早點睡']] },

  { id: 'd7', lv: 3, en: 'How to Say No', zh: '怎樣說「不行」', c: 'teal', em: 'hand', p: [`
Some words are short but very heavy. "No" is one of them.=有些字很短，但是很重。「No」就是其中一個。
We say yes to extra work, to dinners we do not want, to people who never say thank you.=我們答應額外的工作、不想去的飯局、從來不說多謝的人。
Then we go home tired and angry with ourselves.=然後回到家，又累又生自己的氣。`, `
Why is it so hard?=為什麼這麼難？
Because we think "no" means "I don't like you".=因為我們以為「不行」即是「我不喜歡你」。
In fact, it only means "I can't do this now".=其實它只是說「我現在做不到」。`, `
There is a polite way, and it has three parts.=有一個客氣的方法，分三部分。
First, show that you understand.=第一，表示你明白。
"I know this project is important to you."=「我知道這個計劃對你很重要。」
Second, say no clearly.=第二，清楚說不行。
"I'm afraid I can't work this weekend."=「不好意思，我這個週末不能上班。」
Third, if you can, offer something small.=第三，如果可以，提出一點幫忙。
"I could look at it on Monday morning."=「我星期一早上可以看看。」`, `
Do not say sorry five times.=不要說五次對不起。
Do not make up a long story about your sick cat.=不要作一個長篇故事，說你的貓病了。
A good reason is one sentence, and "I need to rest" is a good reason.=好的理由一句就夠，「我要休息」就是好理由。`, `
The first time will feel terrible.=第一次會覺得很難受。
The second time, a little better.=第二次好一點點。
One day you will notice something strange.=有一天你會發覺一件怪事。
People still like you. And when you say yes, they know that you mean it.=那些人仍然喜歡你。而當你說「可以」，他們就知道你是真心。`],
    q: [['作者說「不行」真正的意思是什麼？', '我現在做不到', '我不喜歡你', '你太煩'], ['客氣說「不行」第一步是什麼？', '表示你明白', '說五次對不起', '作一個故事'], ['學會說「不行」之後會怎樣？', '你說「可以」別人更相信', '沒有人再找你', '你會丟了工作']] },

  { id: 'd8', lv: 3, en: 'The Last Repair', zh: '最後一件維修', c: 'green', em: 'watch', p: [`
Old Mr Tam had repaired watches for fifty-two years.=譚師傅修手錶修了五十二年。
His shop was two metres wide.=他的店只有兩米闊。
On the last Saturday of the year, he would lock the door for good.=今年最後一個星期六，他就會永遠鎖上門。
There was one watch left on his table.=他桌上還剩下一隻手錶。`, `
A young man had brought it in that morning.=今早有一個年輕人拿來的。
"It was my grandfather's," he said. "Five shops told me it is dead."=「是我爺爺的，」他說：「有五家店鋪告訴我它沒救了。」
"Watches do not die," said Mr Tam. "They stop. That is different."=「手錶不會死，」譚師傅說：「它們只是停了。這是兩回事。」`, `
He opened the back, and stood very still.=他打開錶背，整個人定住了。
Inside, in letters too small to see without a glass, was a name and a date.=裏面有一個名字和日期，字小得沒有放大鏡看不到。
Every repairer leaves a mark like that.=每個師傅都會這樣留下記號。
It said: Tam, 1974.=上面寫着：譚，1974。`, `
It was the first watch he had ever repaired by himself.=是他第一隻獨自修好的手錶。
He remembered the customer, a bus driver who was going to be married the next day.=他記得那個客人，是第二天就結婚的巴士司機。
"Will it last?" the man had asked.=「它耐用嗎？」那個人當時問。
"Longer than both of us," young Tam had said.=「比我和你還要久，」年輕的阿譚說。`, `
It took him six hours. The missing part was no longer made, so he made it.=他做了六個小時。欠的那件零件已經沒有人生產，他就自己造一件。
At five o'clock, the watch began to tick.=五點鐘，手錶開始滴答滴答地走。
He wrote his name again, under the first one, and closed the back.=他在第一個名字下面再寫一次自己的名字，然後關回錶背。`, `
"How much do I owe you?" asked the young man.=「我要付你多少錢？」年輕人問。
"Your grandfather already paid," said Mr Tam. "It is still under warranty."=「你爺爺已經付了，」譚師傅說：「還在保養期。」
Then he turned off the lamp, and for the first time in fifty-two years, he did not look at the clock.=然後他關了燈，五十二年來第一次，沒有看時鐘。`],
    q: [['譚師傅為什麼打開錶背就定住了？', '看見自己 1974 年的記號', '手錶太貴', '裏面是空的'], ['他怎樣處理欠了的零件？', '自己造一件', '叫人寄來', '用另一隻手錶的'], ['「還在保養期」是什麼意思？', '他不想收錢，也守回承諾', '保養單還沒過期', '年輕人要補錢']] },

  /* ───── 第四程加嘅書：淺 ───── */
  { id: 'b9', lv: 1, en: 'The Goal', zh: '入球', c: 'green', em: 'ball', p: [`
Leo is ten years old.=里奧十歲。
He plays football every Saturday.=他逢星期六踢足球。
He is the smallest boy in the team.=他是全隊最矮小的那個。`, `
Most of the time, he sits on the bench.=大部分時間他都坐在後備椅子上。
He watches the ball. He watches the coach.=他望着球，又望着教練。
"Maybe next week," the coach always says.=「可能下星期吧，」教練每次都這樣說。`, `
One rainy Saturday, two players were ill.=有一個下雨的星期六，兩個球員病了。
"Leo," said the coach, "put on your boots."=「里奧，」教練說：「穿運動鞋。」
His hands were shaking.=他雙手發抖。`, `
In the last minute, the ball came to him.=最後一分鐘，那個球去到他腳邊。
He kicked it as hard as he could.=他用盡全力一踢。
It hit a tall boy, then the post, then his own coach's hat.=那個球撞到最高的球員，再撞門柱，再撞到自己教練的帽子。
Then it rolled into the net.=然後就滾進了龍門。`, `
Nobody spoke for a second.=有一秒，沒有人作聲。
Then the whole team ran to him.=然後整隊人衝過去。
"Did you plan that?" asked the coach.=「你是不是計算好的？」教練問。
"Of course," said Leo.=「當然啦，」里奧說。`],
    q: [['里奧平時多數做什麼？', '坐後備', '守龍門', '幫忙撿球'], ['他為什麼可以下場？', '有兩個隊友病了', '他長高了', '教練生日'], ['那個球怎樣入網？', '撞了幾次幸好滾進去', '直射入網', '教練踢進去']] },

  { id: 'b10', lv: 1, en: 'Moon Soup', zh: '月亮湯', c: 'navy', em: 'moon', p: [`
"Grandpa, what is for dinner?" asked Mimi.=「爺爺，今晚吃什麼？」咪咪問。
Grandpa opened the fridge.=爺爺打開冰箱。
There was one egg and half an onion.=裏面只有一隻雞蛋和半個洋蔥。`, `
"Tonight," he said, "we will make moon soup."=「今晚，」他說：「我們做月亮湯。」
"What is moon soup?"=「什麼是月亮湯？」
"Turn off the light," said Grandpa.=「先關燈，」爺爺說。`, `
He put the hot soup by the window.=他把熱湯放在窗邊。
The moon was big and round that night.=那晚月亮又大又圓。
Mimi looked into the bowl.=咪咪看進碗裏。
There was a moon in her soup!=她的湯裏有一個月亮！`, `
"Eat slowly," said Grandpa. "Do not break it."=「慢慢吃，」爺爺說：「不要弄壞它。」
She ate very, very slowly.=她吃得很慢很慢。
When the bowl was empty, the moon was gone.=湯喝光，月亮就不見了。
"I ate the moon!" she said.=「我吃了月亮啊！」她說。`, `
Mimi is thirty now, and she has a good job.=咪咪現在三十歲，有一份好工作。
She can buy any dinner she likes.=想吃什麼晚飯都買得起。
But on some nights, she turns off the light.=但是有些晚上，她會關掉燈。
She cooks one egg and half an onion.=煮一隻雞蛋和半個洋蔥。`],
    q: [['爺爺為什麼做「月亮湯」？', '家裏沒什麼東西吃', '咪咪不舒服', '那天是中秋'], ['為什麼湯裏有月亮？', '月光照進碗裏', '雞蛋是圓的', '爺爺畫上去'], ['咪咪長大了為什麼還會做？', '掛念爺爺和那晚', '沒錢吃飯', '想減肥']] },

  { id: 'b11', lv: 1, en: 'My First Exam at Sixty', zh: '六十歲，第一次考試', c: 'ochre', em: 'cap', p: [`
I left school when I was twelve.=我十二歲就沒有讀書。
I had four little brothers, and we needed money.=我有四個弟弟，家裏要錢。
For forty-eight years, I worked in kitchens.=我在廚房做了四十八年。`, `
Last year I stopped working.=去年我退休了。
"What will you do now?" asked my daughter.=「你現在打算做什麼？」女兒問。
"I will learn English," I said.=「我要學英文，」我說。
She thought it was a joke.=她以為我開玩笑。`, `
Every Tuesday, I took the bus to evening class.=逢星期二，我坐巴士去夜校。
The other students called me Uncle Fai.=其他同學叫我輝叔。
I wrote new words on my hand, on the fridge and on the bathroom wall.=我把生字寫在手上、冰箱上和洗手間的牆上。`, `
In June, I had my first exam.=六月，我第一次考試。
I put two pens in my bag. Then I put in two more.=我放了兩支筆進袋子，然後再多放兩支。
The room was very quiet.=房間很安靜。
I could hear my own heart.=我聽到自己心跳。`, `
The letter came three weeks later.=三個星期後，信來了。
I read it in English, all by myself.=我自己一個人，用英文看完它。
"We are happy to tell you," it said.=上面寫：「我們很高興通知你。」
I did not need to read the rest.=後面的，我不用再看。`],
    q: [['輝叔為什麼十二歲就沒有讀書？', '要賺錢養家', '成績差', '學校關了'], ['他以前做什麼工作？', '廚房', '司機', '老師'], ['為什麼他不用看完那封信？', '看到開頭已經知道合格', '他看不懂', '女兒跟他說了']] },

  { id: 'b12', lv: 1, en: 'The Talking Plant', zh: '會說話的植物', c: 'forest', em: 'plant', p: [`
Mr Ho lives alone on the ninth floor.=何先生一個人住在九樓。
He does not like people very much.=他不太喜歡人。
One day, he found a small plant outside his door.=有一天，他在門口看見一棵小小的植物。`, `
There was a card on it.=上面有一張卡。
"Hello. My name is Bob," it said.=寫着：「你好，我叫 Bob。」
"Please give me water on Mondays."=「請逢星期一給水我喝。」
"Don't be silly," said Mr Ho. But he gave it water.=「傻的，」何先生說。但他還是澆了水。`, `
The next Monday, there was a new card.=下個星期一，又有一張新卡。
"Thank you. I would like some sun, please."=「多謝你。我想曬一下太陽，謝謝。」
Mr Ho moved Bob to the window.=何先生把 Bob 搬到窗邊。
He looked outside for the first time in weeks.=幾個星期來，他第一次望出窗外。`, `
Every Monday, Bob wrote again.=逢星期一，Bob 都有寫東西。
"I like music." "Open the window." "Say good morning to someone."=「我喜歡音樂。」「開窗吧。」「跟人說聲早安吧。」
Mr Ho did all of it, only for Bob.=何先生全部照做，只為了 Bob。`, `
One Monday, he opened the door early.=有一個星期一，他很早就開門。
A little girl stood there with a card and a pen.=門口站着一個小女孩，手裏拿着一張卡和一支筆。
Her face turned red.=她滿臉通紅。
"Good morning," said Mr Ho. "Bob would like to meet you."=「早安，」何先生說：「Bob 想認識你。」`],
    q: [['那些卡是誰寫的？', '小女孩', '那棵植物', '管理員'], ['Bob 要求什麼？', '水、太陽、音樂', '錢', '新花盆'], ['何先生有什麼改變？', '開始跟人接觸', '搬了家', '更加不喜歡人']] },

  /* ───── 第三套連載：山頂郵局 ───── */
  { id: 'p1', lv: 2, sr: 'hill', ch: 1, en: 'One Letter a Day', zh: '山頂郵局 一：一天一封信', c: 'teal', em: 'letter', p: [`
The post office on Windy Hill has one room, one desk and one worker.=大風山上的郵局只有一間房間、一張桌子、一個員工。
Her name is Nora, and she is twenty-six.=她叫樂華，二十六歲。
On her first day, one letter arrived. On the second day, there was one letter again.=第一天來了一封信。第二天，又是只有一封。`, `
"Is it always this quiet?" she asked the driver.=「是不是一直都這麼靜的？」她問司機。
"People here have phones now," he said.=「這裏的人現在有電話了，」他說。
"I give this place six months."=「我看這裏還有半年壽命。」`, `
But the one letter was always for the same person: Mr Silva, at the last house on the hill.=但是那封信每次都寄給同一個人：山上最後一間房子的施先生。
The writing was always the same, too.=連字跡也每次一樣。
There was never a name on the back.=信封後面從來沒有寫名字。`, `
On Friday, it rained, and Nora walked up to the house herself.=星期五下雨，樂華自己走上去那間房子。
An old man opened the door before she could knock.=她還沒敲門，就有一個老人家開門。
"You are late," he said, and he held out his hand.=「你遲了，」他說，然後伸出手。`, `
She gave him the letter. He did not open it.=她給他那封信。他沒有拆。
He put it in a box, on top of hundreds of others.=他把信放進一個盒子，疊在幾百封信上面。
Not one of them was open.=沒有一封是拆過的。`],
    q: [['司機覺得郵局會怎樣？', '半年內關閉', '越做越大', '搬下山'], ['施先生的信有什麼奇怪？', '收了幾百封都沒有拆', '全部是空的', '沒有寫地址'], ['樂華為什麼自己走上去？', '那天下雨，她想送信', '司機病了', '她想吃飯']] },

  { id: 'p2', lv: 2, sr: 'hill', ch: 2, en: 'The Red Box', zh: '山頂郵局 二：紅色信箱', c: 'teal', em: 'pbox', p: [`
"Why don't you open them?" Nora asked.=「為什麼你不拆？」樂華問。
"Because I know who sends them," said Mr Silva.=「因為我知道是誰寄的，」施先生說。
"Who?"=「誰？」
"I do."=「我自己。」`, `
Every evening, he walked down to the red box by the bridge.=每晚他都會走下橋邊的紅色信箱。
He posted one letter with nothing inside it.=寄一封裏面什麼都沒有的信。
Every morning, it came back up the hill.=每天早上信又回到山上。`, `
"This post office needs one letter a day to stay open," he said.=「這間郵局一天要有一封信，才可以開下去，」他說。
"It is an old rule. I wrote it."=「是一條舊規矩，我寫的。」
He showed her a photo of a young man in a post office hat.=他給她看一張照片，有一個年輕人戴着郵局的帽子。`, `
"I worked at your desk for thirty-eight years," he said.=「我在你的桌子做了三十八年，」他說。
"I read bad news to people who could not read.=「我幫不識字的人讀壞消息。
I wrote love letters for men who could not write."=幫不會寫字的男人寫情信。」`, `
Nora walked home in the dark, and thought about it.=樂華摸黑走回家，想着這件事。
The next morning, there were two letters.=第二天早上，有兩封信。
One of them was for her.=其中一封是給她的。
"Please don't tell the city," it said.=上面寫着：「請不要告訴市政府。」`],
    q: [['那些信是誰寄的？', '施先生自己', '她的兒子', '市政府'], ['他為什麼每天寄？', '想郵局不用關閉', '掛念太太', '練習寫字'], ['施先生以前做什麼？', '在那間郵局工作', '做司機', '做老師']] },

  { id: 'p3', lv: 2, sr: 'hill', ch: 3, en: 'The Vote', zh: '山頂郵局 三：投票', c: 'teal', em: 'ballot', p: [`
In October, a letter came from the city council.=十月，市議會寄了信來。
"We know that your letters are empty," it said.=上面寫：「我們知道你們的信是空的。」
"The village will vote on Sunday: keep the post office, or build a car park."=「村子星期日投票：保留郵局，還是建停車場。」`, `
Nora counted the houses. There were ninety-one.=樂華數過房子，一共九十一間。
Then she had an idea.=然後她想到一個方法。
She bought ninety-one cards, and she wrote to every house.=她買了九十一張卡，每間房子寫一張。`, `
She did not ask for votes.=她沒有叫人投她票。
She only asked one question: "What was the best letter you ever got?"=她只問一條問題：「你收過最好的信是哪封？」
For two days, nothing happened.=兩天都沒有動靜。`, `
On Thursday, there were nine letters in the red box.=星期四，紅色信箱有九封信。
On Friday, there were forty.=星期五有四十封。
A farmer wrote about a letter from his son at sea.=有一個農夫寫他兒子在海上寄回來的信。
A grandmother sent a love letter from 1961, and asked for it back.=有一個婆婆寄了一封 1961 年的情信來，還叫她記得歸還。`, `
On Sunday evening, the whole village stood in the rain.=星期日晚上，全村的人站在雨中。
A woman from the council read out the result.=議會來的女人讀出結果。
"For the car park: forty-four," she said.=「停車場：四十四票，」她說。
Then the wind took the paper out of her hand.=然後一陣風把那張紙從她手上吹走了。`],
    q: [['投票是為了決定什麼？', '保留郵局還是建停車場', '誰做村長', '建不建橋'], ['樂華寫信問什麼？', '收過最好的信', '投不投她票', '多大年紀'], ['村民有什麼反應？', '寄了很多信來', '全部不理', '很生氣']] },

  { id: 'p4', lv: 2, sr: 'hill', ch: 4, en: 'Last Post', zh: '山頂郵局 四：最後一封', c: 'teal', em: 'hill', p: [`
A small boy caught the paper before it reached the river.=那張紙還沒飛到河裏，就給小孩捉住了。
"For the post office," he read slowly, "forty-seven."=「郵局，」他慢慢讀：「四十七票。」
Somebody started to clap. Mr Silva sat down on the wet road.=有人開始拍手。施先生坐在濕透的路上。`, `
Winter came, and the hill turned white.=冬天到，那座山變白了。
Now there were thirty or forty letters a day.=現在一天有三四十封信。
People wrote to their neighbours, only because it was nice.=人們寫信給鄰居，只因為這樣很好。`, `
One morning in January, there was no letter for the last house.=一月有一個早上，沒有信寄去最後那間房子。
Nora put on her coat and ran up the hill.=樂華穿了外套，跑上山。
The door was open, and the box was on the table.=門開着，盒子放在桌上。`, `
Mr Silva was asleep in his chair, with a pen in his hand.=施先生在椅子上睡着了，手裏還握着筆。
"You frightened me!" said Nora.=「你嚇死我啊！」樂華說。
He opened one eye. "I was writing a real letter," he said. "It takes longer."=他睜開一隻眼：「我在寫一封真的信，」他說：「真的要久一點。」`, `
It was addressed to the city council.=信是寄給市議會的。
"I am eighty-three, and I would like my old job back," it said. "Mornings only."=上面寫：「我八十三歲，想要回我以前的工作。只上早上。」
There are two desks on Windy Hill now.=現在大風山有兩張桌子。
The driver has stopped counting the months.=司機沒有再數還有多少個月。`],
    q: [['投票結果怎樣？', '郵局贏三票', '停車場贏', '打成平手'], ['那天早上為什麼沒有信寄去最後那間房子？', '施先生在寫一封真的信', '他搬走了', '下大雪封路'], ['最後一句想說什麼？', '郵局不會關閉了', '司機不會數', '司機辭了職']] },

  /* ───── 第四程加嘅書：深 ───── */
  { id: 'd9', lv: 3, en: 'How Long Is a Minute?', zh: '一分鐘有多長？', c: 'plum', em: 'glass', p: [`
Close your eyes, and open them when you think one minute has passed.=閉上眼，你覺得過了一分鐘就睜開。
How close were you? Most people are wrong, and not all in the same way.=你猜得有多準？大部分人都猜錯，而且錯法不同。`, `
In one study, young adults were asked to guess when three minutes had passed.=有一個研究叫年輕人猜什麼時候過了三分鐘。
They were almost perfect.=他們猜得幾乎全中。
People over sixty waited about forty seconds too long.=六十歲以上的人，多等了大約四十秒。
For them, the real clock was running faster than the one inside their heads.=對他們來說，真的鐘走得比他們腦袋裏的快。`, `
Fear does the opposite.=害怕就相反。
In another test, people were dropped backwards from a tower into a net.=另一個測試，把人從塔頂向後掉進網裏。
Afterwards, they said that their own fall had lasted much longer than it really had.=事後，他們說自己跌的時間，比實際長很多。`, `
Why? One idea is that the brain counts memories, not seconds.=為什麼？有一個說法是，腦袋數的是記憶，不是秒數。
When something is new or frightening, the brain writes down every detail.=遇到新鮮或者可怕的東西，腦袋會記下每個細節。
When every day is the same, it writes almost nothing, and the year seems to disappear.=每天都一樣的時候，它幾乎什麼都不記，整年就好像不見了。`, `
That may be why the summers of childhood felt endless.=可能就是這樣，童年的暑假才好像沒有盡頭。
You cannot add hours to your day.=你沒辦法令一天多幾個小時。
However, you can take a different road home, cook a strange vegetable or learn ten words of a new language.=但是你可以走另一條路回家、煮一道奇怪的菜，或者學十個新語言的字。
Your week will not be longer, but it will feel that way.=你的星期不會長了，但你會覺得長了。`],
    q: [['整本書想說什麼？', '時間感覺長短要看你記下多少東西', '時鐘經常不準', '老人家不會看鐘'], ['為什麼每天一樣，一年好像很快？', '腦袋沒什麼東西記下', '工作太忙', '睡得太多'], ['作者建議怎樣做？', '多試新東西', '少睡一點', '買一隻新手錶']] },

  { id: 'd10', lv: 3, en: 'The Man Who Sold Nothing', zh: '賣「沒有東西」的人', c: 'wine', em: 'rock', p: [`
One night in 1975, some friends in California were talking about their pets.=1975 年有一晚，加州有一羣朋友說起他們的寵物。
Dogs had to be walked. Cats destroyed the sofa.=狗要帶去散步，貓會抓破沙發。
Gary Dahl, who wrote advertisements for a living, said that he had no such problems.=寫廣告為生的 Gary Dahl 說他沒有這些煩惱。
"I have a pet rock," he said.=「我養了一塊石頭，」他說。`, `
Everybody laughed. The next day, Dahl was still thinking about it.=人人都笑。第二天，Dahl 還在想這件事。
He began to write a small book about how to look after a stone.=他開始寫一本小書，教人怎樣照顧石頭。
"Sit" and "stay" were easy to teach, it said. "Roll over" needed a little help.=書裏說，「坐下」和「別動」很容易教，「打滾」就要幫一點點忙。`, `
He bought smooth stones from a beach in Mexico, for about one cent each.=他買了墨西哥沙灘的滑石，大約一仙一塊。
He put each one in a box with air holes, so that it could breathe.=每塊放進一個有氣孔的盒子，讓它可以呼吸。
Then he sold them for four dollars.=然後賣四元一盒。`, `
By Christmas, more than a million people had bought one.=到了聖誕，超過一百萬人買了。
Dahl was on television, and he was rich.=Dahl 上了電視，也發了財。
A few months later, nobody wanted a pet rock any more.=幾個月後，沒有人再想要寵物石頭。
The joke was over.=那個笑話完了。`, `
What did people really pay for? It was certainly not the stone.=人們到底付錢買什麼？肯定不是石頭。
They bought a story that they could tell their friends.=他們買的是一個可以說給朋友聽的故事。
Look around your home. How many things did you buy for the same reason?=看一看你的家，有多少東西是為了同一個原因買的？`],
    q: [['Dahl 賣的是什麼？', '一塊附盒子和書的石頭', '一隻狗', '一本食譜'], ['他為什麼賺到這麼多？', '成本便宜，賣得貴很多', '那些石頭很罕有', '他中了獎'], ['作者認為人們其實在買什麼？', '一個說得出口的故事', '一隻真寵物', '一件藝術品']] },

  { id: 'd11', lv: 3, en: 'The Map That Was Wrong', zh: '畫錯的地圖', c: 'blue', em: 'compass', p: [`
For more than a hundred years, there was an island called Sandy Island on maps of the Pacific.=有超過一百年，太平洋的地圖上都有一個島叫「沙島」。
It lay between Australia and New Caledonia.=它在澳洲和新喀里多尼亞之間。
It was as long as a city, and it had a name, a shape and a place.=它有整個城市那麼長，有名稱、有形狀、有位置。
It had everything except land.=它什麼都有，只是沒有陸地。`, `
In 1876, the crew of a ship had reported it.=1876 年，有一艘船的船員說看見它。
Somebody drew it on a chart, and the next mapmaker copied that chart.=有人把它畫上海圖，下一個畫地圖的人就照抄。
In time, the island was copied into computers, too.=日子久了，連電腦也抄了這個島進去。
Very few people checked, because almost every other map had it.=很少人去核實，因為幾乎每張地圖都有。`, `
In November 2012, some Australian scientists were working near the island.=2012 年 11 月，有一羣澳洲科學家在島附近工作。
One map showed land, but another showed deep water.=一張地圖說是陸地，另一張就說是深水。
They decided to sail there and see for themselves.=他們決定駛過去親眼看。`, `
The captain went slowly, in case the ship hit something.=船長慢慢駛，免得艘船撞到東西。
He did not need to worry.=他其實不用擔心。
There was nothing but sea, and the water was more than a thousand metres deep.=那裏什麼都沒有，只有海，水深超過一千米。
They sailed right through the middle of the island.=他們從島的正中間駛了過去。`, `
What did the sailors see in 1876?=1876 年的船員看見的是什麼？
Perhaps it was a huge field of light stones, floating on the water after a volcano.=可能是火山爆發之後，浮在水面的一大片輕石。
Nobody can be sure.=沒有人可以肯定。
But the lesson is clear. A thing is not true because it has been copied a thousand times.=但道理很清楚：一件事不會因為被人抄了一千次，就變成真。`],
    q: [['沙島有什麼問題？', '根本不存在', '太小', '改了名'], ['為什麼錯了這麼久沒有人知道？', '人人照抄，很少人核實', '沒有人去過澳洲', '地圖太舊看不清'], ['作者想我們學到什麼？', '人人都這樣說，不代表是真', '不要坐船', '電腦一定對']] },

  { id: 'd12', lv: 3, en: 'Small Voices', zh: '小小的聲音', c: 'red', em: 'mega', p: [`
Mrs Yu is seventy-two, and she crosses Station Road every morning to buy bread.=余太七十二歲，每天早上都要過車站路買麵包。
Every morning, the green man disappears when she is still in the middle.=每天早上她還在路中心，綠色小人就沒有了。
One day a van missed her by a few centimetres.=有一天，有一輛貨車差幾厘米就撞到她。`, `
She called the government.=她打了電話去政府。
A polite young man told her that the light met all the rules.=有一個很有禮貌的年輕人說，那盞燈完全符合規定。
"Then the rules do not know me," she said.=「那麼規定就不認識我了，」她說。`, `
Mrs Yu had been a bookkeeper for forty years, so she did what bookkeepers do.=余太做了四十年簿記，所以她就做簿記會做的事。
She sat by the road with a notebook, and she counted.=她拿着簿子坐在路邊，慢慢數。
In thirty days, 1,206 people did not reach the other side in time.=三十天裏，有 1,206 個人趕不上過到對面。
She wrote down the date, the hour and the weather for each of them.=每一個，她都寫下日期、時間和天氣。`, `
The council gave her three minutes to speak.=議會給她三分鐘發言。
She did not shout, and she did not cry.=她沒有大叫，也沒有哭。
She put the notebook on the table and said, "Please walk across this room in seven seconds."=她把簿子放在桌上，說：「請你們用七秒走過這間房間。」
Two of the members could not do it.=有兩個議員做不到。`, `
In spring, the light on Station Road was changed from seven seconds to twelve.=春天，車站路的燈由七秒改為十二秒。
Later, forty other crossings were changed as well.=後來，另外四十個過路處也改了。
There is no sign with her name on it.=那裏沒有牌子寫着她的名字。
But if you go there at eight in the morning, you may see an old lady with a loaf of bread, walking slowly on purpose.=但如果你早上八點去，可能會看見一位婆婆拿着一個麵包，特意慢慢走。`],
    q: [['余太怎樣說服議會？', '用數字，再叫他們自己試', '在議會大叫', '找記者幫忙'], ['「規定不認識我」是什麼意思？', '規定沒有想過走得慢的人', '她不會看規定', '那個職員不認識她'], ['最後她為什麼特意慢慢走？', '享受自己爭取回來的時間', '她的腳痛', '在等朋友']] },

  /* ───── 第五程加嘅書：淺 ───── */
  { id: 'b13', lv: 1, en: 'The Last Dumpling', zh: '最後一隻餃子', c: 'red', em: 'dumpling', p: [`
There are five people at the table.=桌子邊坐着五個人。
There is one dumpling on the plate.=碟子上只剩一隻餃子。
Everybody looks at it. Nobody takes it.=人人都望着它，沒有人夾。`, `
"You have it," says my father.=「你吃吧，」爸爸說。
"No, no, you have it," says my uncle.=「不要不要，你吃吧，」叔叔說。
"I am full," says my mother.=「我飽了，」媽媽說。
She is not full. I can see her eyes.=她沒有飽，我看到她的眼睛。`, `
We wait. The dumpling gets cold.=我們等，那隻餃子冷了。
My grandmother puts down her cup.=婆婆放下杯子。
"Close your eyes," she says. "Then the hungry one can take it."=「閉上眼，」她說：「肚子餓的就可以拿。」`, `
We all close our eyes.=我們人人閉上眼。
I hear a small noise. Then I hear another one, and another.=我聽到小小一聲，然後又一聲，又一聲。
We open our eyes.=我們睜開眼。`, `
The dumpling is still there.=那隻餃子還在。
But now there are four more on the plate!=但現在碟子上多了四隻！
Everyone had one in their bowl, and everyone gave it back.=原來人人碗裏都還有一隻，人人都還了回去。`],
    q: [['為什麼沒有人夾最後一隻？', '人人都想讓給人', '那隻餃子壞了', '人人都飽了'], ['婆婆想了什麼辦法？', '叫大家閉上眼', '自己吃了它', '再煮一碟'], ['睜開眼之後，碟子上有多少隻？', '五隻', '一隻', '四隻']] },

  { id: 'b14', lv: 1, en: 'Grandpa Learns to Text', zh: '爺爺學傳訊息', c: 'teal', em: 'textbub', p: [`
Grandpa is seventy-nine. He got his first phone last week.=爺爺七十九歲，上星期才有第一部電話。
I showed him how to send a message.=我教他怎樣傳訊息。
"Easy," he said.=「很容易而已，」他說。`, `
His first message was one letter: K.=他第一個訊息只有一個字母：K。
"Does that mean OK?" I asked.=「是不是即是 OK？」我問。
"No," he wrote ten minutes later. "I was looking for the letter L."=「不是，」他十分鐘後才回覆：「我在找 L 這個字母。」`, `
On Tuesday, he sent me a photo of his finger.=星期二，他傳了自己手指的照片給我。
On Wednesday, he sent me a photo of his ear.=星期三，他傳了自己耳朵的照片。
"Turn the phone around, Grandpa!" I wrote.=「把電話反過來啊，爺爺！」我寫。`, `
On Thursday, he sent nothing.=星期四，他什麼都沒有傳。
On Friday, he sent nothing. I was worried.=星期五也沒有，我很擔心。
I took the train to his flat.=我坐火車去他家。`, `
He opened the door with a big smile. There was hot soup on the table.=他開門，笑得合不攏嘴，桌上有熱湯。
"You see?" he said. "I learned the best message of all."=「你看？」他說：「我學會了最好的那個訊息。」
"What is it?" I asked.=「是什麼？」我問。
"No message," said Grandpa.=「就是沒有訊息，」爺爺說。`],
    q: [['第一個訊息為什麼只有 K？', '他在找 L 這個字母', '他想說 OK', '那部電話壞了'], ['他為什麼拍到自己的耳朵？', '電話拿反了', '他的耳朵痛', '他想開玩笑'], ['為什麼「沒有訊息」是最好的訊息？', '孫兒會擔心，然後來探他', '節省一點錢', '他不喜歡孫兒']] },

  { id: 'b15', lv: 1, en: 'Stone Soup', zh: '石頭湯', c: 'ochre', em: 'pot', p: [`
This is an old story, and people tell it in many countries.=這是老故事，很多國家都有人說。
A tired woman came to a small village. She was hungry.=有一個累極了的女人來到一條小村，她很餓。
"We have no food," said the people, and they closed their doors.=「我們沒有東西吃，」村民說，然後關上門。`, `
The woman sat down in the middle of the village.=女人在村子中間坐下。
She made a fire. She put water and one big stone in a pot.=她生火，把水和一塊大石頭放進鍋裏。
"What are you doing?" asked a boy.=「你在做什麼？」有一個男孩問。
"I am making stone soup," she said.=「我在煮石頭湯，」她說。`, `
Soon, five people were looking at the pot.=很快就有五個人圍着那個鍋。
"It smells good," said the woman. "But it would be better with an onion."=「很香，」女人說：「但是有一個洋蔥就更好。」
"I have an onion," said an old man.=「我有洋蔥，」有一個老伯說。`, `
"A carrot would be nice, too," she said.=「有紅蘿蔔也不錯，」她說。
A girl ran home and came back with three.=有一個女孩跑回家，拿了三條來。
Then came some salt, a little meat and some beans.=然後有鹽、一點點肉和豆子。`, `
That night, the whole village ate together.=那晚，全村的人一起吃。
"Such good soup," they said, "and from only one stone!"=「這麼好喝的湯，」他們說：「只用一塊石頭！」
In the morning, the woman was gone.=到了早上，女人走了。
She left the stone.=她留下了石頭。`],
    q: [['一開始村民怎樣對女人？', '說沒有食物，關上門', '請她吃飯', '給了她石頭'], ['湯為什麼這麼好喝？', '人人都加了東西', '石頭有味道', '她放了很多鹽'], ['那個故事想說什麼？', '每人出一點，就夠人人吃', '石頭可以吃', '不要信陌生人']] },

  { id: 'b16', lv: 1, en: 'The Wrong Lunch', zh: '拿錯飯盒', c: 'blue', em: 'lunch', p: [`
Leo and his boss have the same blue lunch box.=Leo 和他老闆有一個一模一樣的藍色飯盒。
Every day, they put them in the office fridge.=他們每天都放進公司冰箱。
You know what happened next.=你知道接着發生什麼事了。`, `
At one o'clock, Leo opened the box.=一點鐘，Leo 打開飯盒。
There was fish, rice and a small note.=裏面有魚、飯，還有一張小字條。
"Do not worry about today, my dear. You are a good boss," it said.=上面寫：「親愛的，今天不用擔心，你是很好的老闆。」`, `
Leo stopped eating.=Leo 沒有再吃下去。
His boss never smiled. He always looked angry.=他老闆從來不笑，經常好像很生氣。
Was he only worried?=原來他只是擔心？`, `
Leo ran to the boss's room. The boss was holding Leo's lunch.=Leo 跑去老闆的房間，老闆拿着 Leo 的飯盒。
There was a note in that box, too.=那個飯盒裏也有一張字條。
"Be nice to your boss today," said the note from Leo's mum. "He may be tired."=Leo 媽媽寫：「今天對老闆好一點，他可能很累。」`, `
They looked at each other. The boss's face went red.=他們互相看着對方，老闆滿臉通紅。
"Your mum cooks very well," he said.=「你媽媽煮東西很好吃，」他說。
And then, for the first time, he smiled.=然後，他第一次笑了。`],
    q: [['為什麼會拿錯飯盒？', '兩個飯盒一模一樣', '有人惡作劇', '冰箱太黑'], ['老闆平時為什麼黑着臉？', '他其實很擔心', '他肚子餓', '他討厭 Leo'], ['Leo 媽媽的字條寫什麼？', '對老闆好一點', '多吃一點菜', '早點回家']] },

  /* ───── 第五程加嘅連載：深夜電台 ───── */
  { id: 'r1', lv: 2, sr: 'radio', ch: 1, en: 'Ten Seconds', zh: '深夜電台 一：十秒鐘', c: 'plum', em: 'radio', p: [`
Dora's radio show began at midnight and went on until three.=Dora 的電台節目半夜開始，一直到三點。
Hardly anyone listened: taxi drivers, bakers and people who could not sleep.=幾乎沒有人聽，只有的士司機、麵包師傅和睡不着的人。
She liked them all.=她人人都喜歡。`, `
One Monday, at ten past two, the phone lit up.=有一個星期一，兩點十分，電話亮了燈。
"You're on the air," said Dora. "What's your name?"=「你已經接通了，」Dora 說：「怎樣稱呼？」
Nobody answered. She was about to hang up.=沒有人作聲，她正想掛線。`, `
Then she heard a piano.=然後她聽到鋼琴聲。
It was slow and a little out of tune, and it went on for only ten seconds.=琴聲很慢，有一點走音，只有十秒鐘。
Then the line went dead.=然後就斷了線。`, `
"Well," said Dora to the dark city, "that was the best call of the night."=「嗯，」Dora 對着黑漆漆的城市說：「這是今晚最好的電話。」
On Tuesday, at ten past two, the phone lit up again.=星期二，兩點十分，電話又亮了燈。
It was the same piano, but not the same ten seconds.=同一部琴，但不是同一段十秒。`, `
By Friday, Dora had five small pieces of music.=到了星期五，Dora 有了五小段音樂。
She played them one after another.=她一段接一段地播。
All of a sudden, she stood up.=突然之間，她站了起來。
They fitted together. Somebody was sending her a song.=它們接得上。有人在傳一首歌給她。`],
    q: [['Dora 做什麼工作？', '半夜的電台主持', '的士司機', '鋼琴老師'], ['打電話來的人有什麼特別？', '不作聲，只彈十秒琴', '經常罵人', '每次唱同一首歌'], ['Dora 最後發現什麼？', '五段音樂可以接成一首歌', '電話壞了', '有人偷了她的琴']] },

  { id: 'r2', lv: 2, sr: 'radio', ch: 2, en: 'The Listeners', zh: '深夜電台 二：聽眾', c: 'plum', em: 'radio', p: [`
"I need your help," Dora told her listeners the next week.=「我需要你們幫忙，」下個星期 Dora 和聽眾說。
"Somebody out there is sending me a song, ten seconds at a time. Who is it?"=「有人每次十秒，在傳一首歌給我。是誰？」
Suddenly, every light on the phone was on.=一下子，電話上的燈全部亮了。`, `
"Listen to the end of number three," said a baker.=「聽聽第三段的結尾，」有一個麵包師傅說。
"There is a bell. It's the bell of the old church on Garden Road."=「有鐘聲，是花園道舊教堂的鐘。」
"And a tram," said a taxi driver. "It turns left. You can hear the wheels cry."=「還有電車，」的士司機說：「它轉左，聽到車輪在叫。」`, `
Dora looked at her map. Only one street had both.=Dora 望着地圖，只有一條街兩樣都有。
A nurse called after her night shift.=有一個護士下夜班之後打電話來。
"I walk down that street," she said. "There's a light on the third floor. It's always on."=「我每天走過那條街，」她說：「三樓有一盞燈，長期亮着。」`, `
After the show, Dora put on her coat and went out.=下班之後，Dora 穿了外套出門。
The street was empty and wet.=街上沒有人，地面全濕了。
She looked up. There was the light, and behind the window, a piano.=她抬頭看，那盞燈在這裏，窗後面有一部琴。`, `
She rang the bell. Nobody came.=她按鐘，沒有人來應門。
She was on her way back down when something fell at her feet.=她走回樓下的時候，有東西掉到她腳邊。
It was a paper plane. She opened it up.=是一隻紙飛機。她打開來看。
"Please go away," it said. "But please do not stop the show."=上面寫：「請你走吧。但請你不要停了節目。」`],
    q: [['聽眾靠什麼找到那條街？', '鐘聲和電車聲', '照片', '電話號碼'], ['三樓有什麼特別？', '那盞燈長期亮着', '沒有窗', '經常有人吵架'], ['紙飛機上寫什麼？', '叫她走，但不要停節目', '叫她上樓', '叫她報警']] },

  { id: 'r3', lv: 2, sr: 'radio', ch: 3, en: 'The Quiet Man', zh: '深夜電台 三：不作聲的人', c: 'plum', em: 'radio', p: [`
The owner of the radio station had a red face and bad news.=電台老闆滿臉通紅，帶着壞消息。
"Four hundred listeners," he said. "I can't pay for that. Your last show is on Sunday."=「四百個聽眾，」他說：「我付不起這筆錢。星期日是你最後一晚。」
Dora thought of the paper plane.=Dora 想起那隻紙飛機。`, `
She went back to Garden Road with a letter and a box of cakes.=她帶着一封信和一盒蛋糕，回去花園道。
This time, the door opened a little.=這次，門開了一點點。
An old man stood there. He pointed to his throat and shook his head.=有一個老伯站在那裏，他指着自己的喉嚨，搖搖頭。`, `
His name was Mr Pak, and he had taught music for forty years.=他叫白先生，教了四十年音樂。
Three years ago, an illness took away his voice.=三年前，一場病拿走了他的聲音。
He wrote on a small board: "People stop calling when you can't answer."=他在一塊小板上寫：「你答不了別人，別人就不再打電話來。」`, `
"So why did you call me?" asked Dora.=「那麼為什麼你打電話給我？」Dora 問。
He cleaned the board and wrote again.=他抹乾淨小板，再寫。
"You always wait a little before you hang up. Nobody else does that."=「你掛線之前，總會等一等。沒有其他人會這樣做。」`, `
Dora read it twice. Then she told him about Sunday.=Dora 讀了兩次，然後跟他說星期日的事。
Mr Pak looked at the piano for a long time.=白先生望着鋼琴很久。
At last, he picked up his pen.=最後他拿起筆。
"How long is the wire of your microphone?" he wrote.=他寫：「你的麥克風線有多長？」`],
    q: [['為什麼節目要停？', '聽眾太少，老闆付不起錢', 'Dora 病了', '電台搬家'], ['白先生為什麼不作聲？', '病了之後沒有了聲音', '他生 Dora 的氣', '他不會廣東話'], ['他為什麼選擇打電話給 Dora？', '她掛線之前會等一等', '他們是親戚', '電話費便宜']] },

  { id: 'r4', lv: 2, sr: 'radio', ch: 4, en: 'On the Air', zh: '深夜電台 四：直播', c: 'plum', em: 'radio', p: [`
On Sunday at midnight, Dora did not sit in her small room.=星期日半夜，Dora 沒有坐在她的小房間。
She sat on Mr Pak's floor, with forty metres of wire and an old microphone.=她坐在白先生家的地上，有四十米電線和一個舊麥克風。
"Good evening," she said. "Tonight we are at a friend's home."=「晚安，」她說：「今晚我們在一個朋友家。」`, `
Mr Pak played all the pieces, one after another.=白先生把每一段逐一彈完。
This time, he did not stop after ten seconds.=這次他沒有在十秒停下。
He opened the window, and the music went out into the street.=他打開窗，音樂飄了出去。`, `
A taxi stopped outside. Then another one came, and another.=有一輛的士在外面停下，然後又一輛，又一輛。
The baker brought warm bread. The nurse came in her white shoes.=麵包師傅帶了熱麵包來，護士穿着白鞋子來到。
By two o'clock, there were nearly two hundred people under the window.=到了兩點，窗下面差不多有二百人。
Nobody spoke.=沒有人作聲。`, `
At ten past two, the song ended.=兩點十分，那首歌完了。
It was so quiet that everyone on the radio heard a man crying.=靜得收音機前面人人都聽到有一個男人哭。
It was the owner of the station.=是電台老闆。`, `
The show is still on every night. It has forty thousand listeners now.=那個節目現在還是每晚播，有四萬個聽眾。
Sometimes, the phone lights up and nobody speaks.=有時，電話亮了燈，但沒有人作聲。
Dora never hangs up. She waits.=Dora 從來不掛線，她會等。
Usually, someone is only looking for the right words.=通常，對方只是在找對的字。`],
    q: [['最後一晚的節目在哪裏做？', '白先生的家', '電台的小房間', '教堂'], ['誰哭了？', '電台老闆', '的士司機', 'Dora'], ['Dora 為什麼不掛線？', '對方可能只是在找對的字', '她睡着了', '電話壞了']] },

  /* ───── 第五程加嘅書：深 ───── */
  { id: 'd13', lv: 3, en: 'Two Presents', zh: '兩份禮物', c: 'wine', em: 'comb', p: [`
This story was first told by O. Henry in 1905.=這個故事由歐·亨利在 1905 年首次發表。
Della and Jim were young, poor and very much in love.=Della 和 Jim 又年輕又窮，但很相愛。
They owned only two things they were proud of: his gold watch and her long brown hair.=他們只有兩樣東西引以為傲：他的金錶，和她長長的啡色頭髮。`, `
It was the day before Christmas, and Della had one dollar and eighty-seven cents.=聖誕前一天，Della 只有一元八角七分。
She counted it three times. Then she sat down and cried.=她數了三次，然後坐下哭。
All of a sudden, she stopped. She put on her old hat and ran down the stairs.=突然她停了，戴回舊帽子，跑下樓梯。`, `
The shop on the corner bought hair.=街角的店鋪收買頭髮。
"Twenty dollars," said the woman, and it was over in a minute.=「二十元，」女人說，一分鐘就處理好。
With the money, Della bought a fine chain for Jim's watch.=Della 用那些錢買了一條漂亮的鏈，配 Jim 的手錶。
At last, he could be proud to take it out in front of people.=他終於可以在人前自豪地拿手錶出來。`, `
Jim came home at seven. He stood at the door and looked at her as if he could not understand.=Jim 七點回到家，站在門口望着她，好像想不明白。
"My hair will grow again," said Della. "I sold it because I could not live through Christmas without giving you a present."=「頭髮會再長，」Della 說：「我賣了它，因為聖誕沒有禮物送給你，我受不了。」
Slowly, he took a small box out of his coat.=他慢慢從外套裏拿出一個小盒子。`, `
Inside were the beautiful combs she had wanted for years, made for long hair.=裏面是她想要了很多年的那套漂亮梳子，是給長頭髮用的。
"Give me your watch," she said. "I want to see the chain on it."=「給我你的手錶，」她說：「我想看看這條鏈配不配。」
Jim sat down and smiled. "I sold the watch," he said, "to buy your combs."=Jim 坐下笑了：「我賣了手錶，」他說：「來買你的梳子。」
Were they foolish? Perhaps. But nobody has ever given more.=他們是不是很傻？可能是。但沒有人送過更多。`],
    q: [['Della 怎樣有錢買禮物？', '賣了頭髮', '問人借', '賣了手錶'], ['兩份禮物為什麼都用不上？', '大家都賣了要配的東西', '買錯尺寸', '被人偷了'], ['作者最後怎樣看他們？', '傻，但沒有人付出得更多', '應該節省一點', '不夠愛對方']] },

  { id: 'd14', lv: 3, en: 'The Necklace', zh: '項鏈', c: 'green', em: 'necklace', p: [`
This story comes from Guy de Maupassant, who wrote it in 1884.=這個故事出自莫泊桑，1884 年寫成。
Mathilde was pretty, and she thought that she should have been rich.=Mathilde 很漂亮，她覺得自己應該是有錢人。
Instead, she had married a quiet man with a small job in an office.=但她嫁了一個文靜、做小文員的男人。`, `
One evening, he came home with an invitation to a great party.=有一晚，他帶着一張盛大宴會的請柬回來。
She burst into tears. "I have nothing to wear!"=她立刻哭了：「我沒有衣服可穿！」
So he gave her his savings for a dress, and she borrowed a diamond necklace from a rich friend.=於是他把積蓄給了她買裙子，她又向一個有錢朋友借了一條鑽石項鏈。`, `
That night, everyone looked at her. She danced until four in the morning.=那晚人人都望着她，她跳舞跳到凌晨四點。
Back at home, she stood in front of the mirror for one last look, and cried out.=回到家，她站在鏡前看最後一眼，然後大叫一聲。
The necklace was gone.=那條項鏈不見了。`, `
They searched the streets, but it never turned up.=他們找遍每條街，始終找不到。
In the end, they borrowed a huge amount of money, bought one that looked the same and gave it back without a word.=最後他們借了一大筆錢，買了一條一樣的，悄悄歸還。
It took them ten years to pay off the debt.=他們用了十年才還清債。
She washed other people's floors, and her hands grew rough and red.=她幫人洗地，雙手變得又粗又紅。`, `
One Sunday, she came across her old friend in the park and told her everything.=有一個星期日，她在公園遇見那個朋友，把整件事說了出來。
The friend took both her hands. "Oh, my poor Mathilde," she said.=那個朋友捉住她的雙手：「唉，我可憐的 Mathilde，」她說。
"Mine was not real. It was worth five hundred francs at most!"=「我那條是假的，最多值五百法郎！」`],
    q: [['Mathilde 為什麼要借項鏈？', '想在宴會威風一點', '想賣掉它', '丈夫叫她借'], ['他們用了十年做什麼？', '還買項鏈的債', '找項鏈', '開店鋪'], ['結局為什麼這麼諷刺？', '原來那條項鏈是假的', '那個朋友忘記她', '項鏈在家裏']] },

  { id: 'd15', lv: 3, en: 'The Smell of Rain', zh: '雨的味道', c: 'blue', em: 'raindrop', p: [`
You step outside after a long, dry week, and the first drops begin to fall.=乾了整個星期，你走出門口，第一滴雨開始下。
Before you even feel them, you smell something: fresh, warm and a little like earth.=還沒感覺到雨，你已經聞到一陣味道：清新、溫暖，有一點像泥土。
Where does it come from? Water has no smell.=這陣味道從哪裏來？水是沒有味道的啊。`, `
In 1964, two scientists in Australia gave it a name: petrichor.=1964 年，兩位澳洲科學家幫它起了一個名字：petrichor。
Part of the answer is in the plants.=一部分答案在植物那裏。
In dry weather, they give off oils, which sink into the stones and the ground.=天氣乾的時候，植物會放出油，滲進石頭和泥土。`, `
The rest comes from tiny living things in the soil.=其餘就來自泥土裏很小的生物。
They make something that human noses are extremely good at finding.=牠們會做出一種東西，人類的鼻子對它特別敏感。
We can smell just a few drops of it in a swimming pool full of water.=就算泳池那麼多水，裏面只有幾滴，我們也聞得到。`, `
But how does the smell get up to your nose?=但是味道怎樣升到你的鼻子？
Cameras that film very fast have shown us.=拍得很快的攝影機，讓我們看見真相。
When a drop hits the ground, it traps small bubbles of air, which rise and burst, just like in a glass of beer.=雨點撞到地面，會困住小小的氣泡，氣泡升起再爆開，好像一杯啤酒那樣。
Light rain works better than a storm.=微雨的效果比暴雨更好。`, `
Why should we care so much about wet ground?=為什麼我們這麼在意濕了的泥土？
Nobody is sure. Some people think that, long ago, the smell of rain meant that there would be food again.=沒有人肯定。有人認為，很久以前，雨的味道代表又會有東西吃。
So the next time it rains, do not run inside at once.=所以下次下雨，不要立刻跑回屋裏。
Stand still for a moment, and breathe in some very old good news.=站定一會兒，吸一口很古老的好消息。`],
    q: [['雨的味道主要從哪裏來？', '植物的油和泥土裏的生物', '雲', '雨水本身'], ['味道怎樣升上來？', '雨點撞出氣泡，爆開', '被太陽曬乾', '被風吹上天'], ['「very old good news」指什麼？', '以前下雨代表有東西吃', '舊報紙', '一封舊信']] },

  { id: 'd16', lv: 3, en: 'The Phone in the Garden', zh: '花園裏的電話亭', c: 'forest', em: 'phonebox', p: [`
On a hill above the sea in Otsuchi, in the north-east of Japan, there is a white phone box.=日本東北部大槌町，有一座望着大海的小山，上面有一個白色電話亭。
Inside is an old black telephone. Its wire goes nowhere.=裏面有一部黑色舊電話，線路沒有接去任何地方。
And yet, tens of thousands of people have come here to make a call.=但是，已經有幾萬人來過這裏打電話。`, `
The owner of the garden, Itaru Sasaki, set it up in 2010, when his cousin was dying.=花園主人佐佐木格在 2010 年，他表兄病重的時候裝了它。
He wanted to go on talking to him.=他想繼續跟他聊天。
A normal phone line, he explained, could not carry his thoughts, so he wanted the wind to do it.=他解釋過，普通電話線帶不到他心裏的話，所以想讓風帶過去。`, `
A few months later, in March 2011, a giant wave hit the coast.=幾個月後，2011 年三月，巨浪打上這段海岸。
In Otsuchi alone, more than a thousand people died or were never found.=單是大槌町，就有過千人死亡或者失蹤。
Sasaki opened his garden to everyone.=佐佐木把花園開放給所有人。`, `
People began to come up the hill.=開始有人走上這座山。
Some say only a few words. Some tell the news of the day: the new school, the weather, what is for dinner.=有人只說幾句。有人說當天的事：新學校、天氣、今晚吃什麼。
Others pick up the phone, listen, and cannot say anything at all.=也有人拿起電話，聽着，一句都說不出。`, `
Nobody answers, of course. That is not what the phone is for.=當然沒有人會答。那部電話不是為了這個。
Since then, people in other countries have built wind phones of their own.=自此之後，其他國家也有人建了自己的「風之電話」。
We cannot always say goodbye in time.=我們未必趕得上說再見。
But it seems that saying it late still helps.=但遲了說，好像還是有用。`],
    q: [['那部電話有什麼特別？', '沒有接線，用來和不在的人說話', '打去外國免費', '是全日本最舊的'], ['佐佐木最初為什麼裝它？', '想繼續和病重的表兄聊天', '想賺錢', '政府叫他裝'], ['最後兩句想說什麼？', '遲了說再見，也還有用', '要早點打電話', '電話比信好']] },

  /* ═════ 第七版：淺 b17–b20、小島報紙 k1–k4、深 d17–d20 ═════ */
  { id: 'b17', lv: 1, en: 'The Red Kite', zh: '紅色風箏', c: 'blue', em: 'kite', p: [`
Lily made a red kite with her father.=Lily 和爸爸做了紅色風箏。
It was not very good. One side was bigger than the other.=做得不太好，一邊比另一邊大。
"It will never fly," said her brother.=「它一定飛不起的，」哥哥說。`, `
On Sunday, they took it to the hill.=星期日，他們帶它去山坡。
Lily ran. The kite fell. She ran again. It fell again.=Lily 跑，風箏跌；她再跑，又跌。
All the other kites were high in the sky.=其他風箏全都飛得很高。`, `
Then the wind got stronger.=然後風大了。
The beautiful blue kite broke. The big yellow one fell into a tree.=漂亮的藍色風箏壞了，黃色的大風箏掉到樹上。
One by one, they all came down.=一隻接一隻，全部都跌下來。`, `
"Try now," said her father.=「現在試試，」爸爸說。
Lily held the kite up and ran as fast as she could.=Lily 舉高風箏，盡力地跑。
This time, it did not fall. It went up and up.=這次沒有跌，越飛越高。`, `
"How?" asked her brother.=「為什麼？」哥哥問。
Her father smiled. "Some kites need a bad day," he said.=爸爸笑了：「有些風箏，就是要等一個壞天氣，」他說。`],
    q: [['那隻紅色風箏有什麼問題？', '一邊大一邊小', '太重', '沒有線'], ['為什麼最後飛得起？', '風大了', '換了新的', '哥哥幫忙跑'], ['爸爸最後想說什麼？', '有些人遇到難關才看見好處', '壞天氣不要外出', '買的風箏好一點']] },

  { id: 'b18', lv: 1, en: 'The Long Queue', zh: '很長的人龍', c: 'ochre', em: 'queue', p: [`
There was a long queue on my street this morning.=今早我的街上有一條很長的人龍。
I did not know what it was for, but I joined it.=我不知道排什麼，但也去排了。
When many people wait, it must be something good.=這麼多人等，一定是好東西。`, `
"What are we waiting for?" I asked the man in front of me.=「我們在等什麼？」我問前面的男人。
"I do not know," he said. "Maybe free bread."=「不知道啊，」他說：「可能是免費麵包。」
"I heard it was cheap shoes," said a woman.=「我聽說是便宜的鞋子，」一個女人說。`, `
We waited for an hour. We talked about our children, our jobs and our bad knees.=我們等了一個小時，談子女、談工作、談膝蓋痛。
Someone shared an orange. Someone told a joke.=有人分橙給大家吃，有人說笑話。
It was the best morning I had had for weeks.=是我幾個星期以來最開心的早上。`, `
At last, I got to the front.=終於，我到了最前。
There was no shop. There was only an old man on a chair.=沒有店鋪，只有一個老人家坐在一張椅子上。
"Why are you all standing here?" he asked. "I only sat down to tie my shoe."=「你們為什麼全部站在這裏？」他問：「我只是坐下綁鞋帶而已。」`, `
Nobody was angry. We laughed until we could not stand.=沒有人生氣，我們笑得站不穩。
"Same time tomorrow?" said the man in front of me.=「明天同一時間？」前面的男人說。
And do you know what? We all came.=你猜怎樣？我們人人都來了。`],
    q: [['作者為什麼去排隊？', '見這麼多人，猜是好東西', '想買麵包', '要買鞋子'], ['最前面有什麼？', '一個綁鞋帶的老人家', '一家麵包店', '一輛巴士'], ['為什麼明天又來？', '談得很開心', '那天才有免費麵包', '老人家叫他們來']] },

  { id: 'b19', lv: 1, en: 'Two Tickets', zh: '兩張票', c: 'wine', em: 'ticket', p: [`
Mr Ho buys two cinema tickets every Friday.=何先生逢星期五都買兩張電影票。
He always sits in the last row, and he puts his coat on the seat next to him.=他每次坐最後一排，把外套放在旁邊的座位。
Nobody ever comes.=從來都沒有人來。`, `
Amy sells the tickets. She is nineteen, and she wants to ask, but she is too shy.=Amy 負責賣票，十九歲。她想問，但很害羞。
"He is waiting for his wife," says the boy who sells the popcorn.=「他在等太太，」賣爆谷的男孩說。
"She died three years ago."=「她三年前去世了。」`, `
One Friday, it rained hard, and only one person came to the cinema.=有一個星期五下大雨，只有一個人來看電影。
"Two tickets, please," said Mr Ho.=「兩張票，謝謝，」何先生說。
Amy looked at the empty room behind him.=Amy 望着他後面空無一人的戲院。`, `
The film started. After ten minutes, the door opened.=電影開始了。十分鐘之後，門打開了。
Amy came in with two cups of tea.=Amy 拿着兩杯茶進來。
"Is anyone sitting here?" she asked.=「這裏有人坐嗎？」她問。`, `
Mr Ho looked at her for a long time. Then he picked up his coat.=何先生看了她很久，然後拿起外套。
"She always talked during the film," he said.=「她經常在看電影時說話，」他說。
"So do I," said Amy.=「我也是，」Amy 說。`],
    q: [['何先生為什麼買兩張票？', '一張是給去世了的太太', '他想坐寬一點', '買一送一'], ['下雨那晚 Amy 做了什麼？', '拿茶進去陪他看電影', '叫他回家', '不賣票給他'], ['何先生拿起外套即是怎樣？', '請她坐下', '準備走', '覺得冷']] },

  { id: 'b20', lv: 1, en: 'The Lost Glove', zh: '不見了手套', c: 'green', em: 'glove', p: [`
Joe found a small green glove on the bus.=Joe 在巴士上撿到一隻小小的綠色手套。
It was a child's glove, and it had the letter M on it.=是小孩的手套，上面有一個 M 字。
The weather was very cold that week.=那個星期天氣很冷。`, `
He put it on top of the bus stop, so that everyone could see it.=他把它放在巴士站上，讓人人都看見。
The next day, the glove was still there.=第二天，手套還在。
But now there was a blue one next to it.=但旁邊多了一隻藍色的。`, `
On Wednesday, there were five gloves and a hat.=星期三，有五隻手套和一頂帽子。
On Thursday, somebody left a warm coat with a note.=星期四，有人留下一件暖烘烘的外套和一張字條。
"If you are cold, take one," it said.=「如果你冷，就拿一件，」上面寫。`, `
On Friday evening, Joe saw an old man there. He had no home.=星期五晚上，Joe 看見一個沒有家的老人家在那裏。
The man put on the coat and closed his eyes for a moment.=他穿上外套，閉上眼一會兒。
Then he took off his own hat and left it for someone else.=然後他脫下自己的帽子，留給其他人。`, `
Did the child ever find the green glove?=小孩有沒有找到綠色手套？
On Saturday, it was gone. In its place, there was a drawing of a bus and one word: Thanks.=星期六，手套不見了。原本的位置有一幅巴士圖畫，和一個字：Thanks。
The letter under it was M.=下面簽了一個 M 字。`],
    q: [['Joe 把手套放在哪裏？', '巴士站上', '家', '警局'], ['後來人們留下了什麼？', '手套、帽子和外套', '錢', '食物'], ['最後綠色手套怎樣？', '小孩取回了', '被老人家拿走', '還在']] },

  { id: 'k1', lv: 2, sr: 'paper', ch: 1, en: 'The Last Page', zh: '小島報紙 一：最後一頁', c: 'navy', em: 'paper', p: [`
The island had one shop, one school and one newspaper.=那個島只有一家店鋪、一間學校和一份報紙。
The paper came out every Friday, and it had only four pages.=那份報紙逢星期五出，只有四頁。
When Mr Yip, the old editor, hurt his back, Rita Ng came home to take over.=老編輯葉先生弄傷了腰，Rita Ng 就回來接手。`, `
Rita had worked for a big paper in the city.=Rita 之前在城市一份大報紙工作。
"Nothing happens here," she told her mother on the phone.=「這裏什麼事都沒有，」她在電話裏跟媽媽說。
The first story she wrote was about a cow on the road.=她寫的第一篇新聞，是說路上有一隻牛。`, `
On Thursday night, she was checking the last page when she noticed a tiny advert.=星期四晚上，她校對最後一頁的時候，留意到一段很小的廣告。
"Lost: one blue boat. Please bring her home."=「尋找：藍色小船一隻。請帶她回家。」
There was no name and no phone number.=沒有名字，也沒有電話。`, `
She pulled out the paper from the week before. The same advert was there.=她拿上星期的報紙出來，一樣的廣告在這裏。
She opened the big book from last year, and then the one from ten years ago.=她翻開去年那本大簿子，再翻十年前那本。
It was on every last page. It had never missed a week.=每份最後一頁都有，從來沒有漏過一個星期。`, `
"Who pays for this?" she asked the boy who carried the papers.=「這段是誰付錢的？」她問送報紙的男孩。
"Nobody knows," he said. "There is always an envelope under the door."=「沒有人知道，」他說：「每次都是門底有一個信封。」
Rita looked at the date on the first one. It was forty-one years old.=Rita 看一看第一段廣告的日期：四十一年前。`],
    q: [['Rita 為什麼回小島？', '老編輯受傷，她接手報紙', '她想養牛', '她被人解僱了'], ['最後一頁有什麼特別？', '每星期都有同一段找船廣告', '印錯了', '一片空白'], ['廣告的錢怎樣來？', '門底有一個信封', '網上轉帳', '送報男孩付']] },

  { id: 'k2', lv: 2, sr: 'paper', ch: 2, en: 'One Blue Boat', zh: '小島報紙 二：藍色小船', c: 'navy', em: 'boat', p: [`
Rita asked everyone about the blue boat.=Rita 問遍人人藍色小船的事。
The teacher changed the subject. The shopkeeper suddenly had a lot of boxes to move.=老師轉了話題，店鋪老闆突然有很多箱子要搬。
They were not angry. They just looked sad.=他們不是生氣，只是好像很不開心。`, `
At last, an old woman called Helen Au put down her cup.=最後，一位叫 Helen Au 的婆婆放下杯子。
"There was a storm," she said. "Forty-one years ago, two brothers went out to help a ship."=「那年颳大風，」她說：「四十一年前，兩兄弟出海去救一艘船。」
"They saved nine people. Only one brother came back."=「他們救了九個人，但只有一個兄弟回來。」`, `
"And the boat?" asked Rita.=「那艘船呢？」Rita 問。
"They never found it. She was called Silver Star, and she was as blue as the sky."=「一直找不到。它叫『銀星號』，藍得好像天空一樣。」
"Who was the brother who lived?"=「生還的那個兄弟是誰？」`, `
Helen looked out of the window for a while.=Helen 看了窗外一會兒。
"He could not sit still after that," she said. "He needed something to do every single week."=「那次之後他坐不定，」她說：「他每個星期都要有事做。」
"So he started a newspaper."=「於是他辦了一份報紙。」`, `
Rita walked back to the office in the rain.=Rita 冒着雨走回辦公室。
Mr Yip's old coat was still behind the door.=葉先生的舊外套還掛在門後面。
In the pocket, there was a pile of small envelopes.=袋子裏，有一疊小信封。`],
    q: [['人們聽到藍色小船有什麼反應？', '不想說，很不開心', '很生氣', '大笑'], ['那年兩兄弟做了什麼？', '出海救了九個人', '賣了船', '去了另一個國家'], ['廣告是誰登的？', '葉先生自己', 'Helen', '老師']] },

  { id: 'k3', lv: 2, sr: 'paper', ch: 3, en: 'The Headline', zh: '小島報紙 三：頭條', c: 'navy', em: 'paper', p: [`
Rita did not sleep that night. She wrote.=Rita 那晚沒有睡，她在寫稿。
On Friday, the island read a story about a storm, two brothers and nine strangers.=星期五，全島讀到一個故事：一場風暴、兩兄弟和九個陌生人。
At the top, in big letters, it said: PLEASE BRING HER HOME.=最上面用大字寫着：請帶她回家。`, `
Mr Yip did not call. Rita was afraid that she had made a terrible mistake.=葉先生沒有打電話來。Rita 很害怕自己做錯了大事。
But somebody took a photo of the page and shared it.=但有人拍下那頁，放上了網。
By Sunday, people had read it in six countries.=到了星期日，六個國家都有人讀過。`, `
On Monday, the phone would not stop ringing.=星期一，電話響個不停。
One man said, "I was one of the nine. I was four years old."=有一個男人說：「我是那九個人之一。那年我四歲。」
He could hardly speak. "I never knew their names," he said.=他幾乎說不出話：「我一直不知道他們的名字，」他說。`, `
Then, on Wednesday, an email came from a small port two hundred kilometres to the north.=星期三，北面二百公里外一個小港口傳來一封電郵。
"There is an old boat in our school garden," it said. "The children grow flowers in it."=「我們學校花園有一隻舊船，」上面寫：「孩子們在裏面種花。」
"We painted it green, but the paint is coming off."=「我們把它髹成綠色，但油漆開始脫落。」`, `
There was a photo.=還有一張照片。
Under the green, there was a little blue.=綠色下面，露出一點藍色。
And under the blue, you could just read four letters: STAR.=藍色下面，剛好看到四個字母：STAR。`],
    q: [['Rita 那晚做了什麼？', '把整件事寫成頭條', '收拾東西回城市', '去找葉先生'], ['打電話來的男人是誰？', '當年獲救的小孩', '葉先生的兒子', '另一份報紙的記者'], ['那艘船原來在哪裏？', '一間學校的花園', '海底', '博物館']] },

  { id: 'k4', lv: 2, sr: 'paper', ch: 4, en: 'Found', zh: '小島報紙 四：找到了', c: 'navy', em: 'boat', p: [`
The boat came back on a Saturday, on the back of an old truck.=那艘船在一個星期六回來，放在一輛舊貨車後面。
The whole island was at the pier. Nobody had told Mr Yip why.=整個島的人都在碼頭，沒有人和葉先生說為什麼。
He came slowly, with a stick, and he was a little annoyed.=他拿着枴杖慢慢走來，還有一點點不耐煩。`, `
Then he saw it. The children had washed off the green.=然後他看見船，孩子們已經洗掉了綠色。
He put his hand on the wood and did not say a word.=他把手放在木板上，一句話都沒有說。
A tall man stepped out of the crowd. "You pulled me out of the water," he said.=一個高大的男人從人羣走出來：「是你把我從水裏拉上來，」他說。`, `
Mr Yip looked at his face for a long time.=葉先生望着他的臉，看了很久。
"You were very small," he said at last, "and you would not let go of your teddy bear."=「你那時很小，」他終於開口：「怎樣也不肯放開小熊。」
The man began to laugh, and then he was crying, and so was everyone else.=男人笑了出來，然後就哭，人人都一起哭。`, `
On Thursday night, Rita sat down to finish the last page.=星期四晚上，Rita 坐下做最後一頁。
There was an envelope under the door, as usual.=門底有一個信封，和平時一樣。
But this time, the advert was different, and it had only one word.=但這次廣告不同了，只有一個字。`, `
"Found."=「找到了。」
Rita put it in the middle of the page, with a lot of white space around it.=Rita 把它放在頁面中間，四周留了很多空白。
Then she called her mother. "I am going to stay for a while," she said. "Things happen here."=然後她打電話給媽媽：「我會留久一點，」她說：「這裏有很多事發生。」`],
    q: [['葉先生為什麼有一點不耐煩？', '沒有人告訴他為什麼叫他來', '那艘船打破了', '正在下雨'], ['葉先生記得那個男孩什麼？', '不肯放開小熊', '會游泳', '戴藍帽子'], ['Rita 最後怎樣決定？', '留在小島', '回城市', '關閉報紙']] },

  { id: 'd17', lv: 3, en: 'The Golden Crack', zh: '金色裂痕', c: 'ochre', em: 'crack', p: [`
What do you do when your favourite cup breaks? Most of us throw it away and buy another.=你最喜歡的杯子破了會怎樣做？大部分人會扔掉，再買一隻新的。
In Japan, there is an old craft that does the opposite. It is called kintsugi, which means "joining with gold".=日本有一門老手藝，做法剛剛相反，叫 kintsugi（金繼），意思是「用金接回」。`, `
The broken pieces are put back together with a kind of natural glue that comes from a tree.=碎片會用一種從樹上來的天然膠水黏回去。
It cannot be rushed. The glue needs days, sometimes weeks, to become hard, and the best results come when the air is a little wet.=這件事急不來。膠水要幾天、有時幾個星期才乾硬，空氣有一點濕，效果最好。
Only at the end does the maker cover the line with real gold.=到了最後，師傅才在線條上鋪真金。`, `
There is a famous story about how it began, although nobody can prove it.=有一個很有名的故事說它怎樣開始，雖然沒有人能證實。
Around five hundred years ago, a Japanese ruler sent a cracked tea bowl to China to be repaired.=大約五百多年前，一位日本統治者把一隻裂了的茶碗送去中國修理。
It came back held together by ugly pieces of metal, so he asked his own craftsmen to find a more beautiful way.=送回來的時候，是用難看的金屬片夾着，於是他叫自己的工匠想一個漂亮一點的方法。`, `
What makes kintsugi unusual is that it does not hide the damage. It shows it.=金繼不同的地方，是它不藏起裂痕，反而給你看。
No two cups break in the same way, so every repaired bowl is unique.=沒有兩個杯子會破得一樣，所以每隻修好的碗都獨一無二。
Some people even say that it is more beautiful than it was before.=有人甚至說，修完比之前還漂亮。`, `
It is easy to see why this idea has travelled far beyond the kitchen.=不難明白為什麼這個想法可以走到廚房以外這麼遠。
We all have cracks: a job that we lost, a friend who left, a year that we would rather forget.=我們人人都有裂痕：丟了的工作、走了的朋友、想忘記的一年。
The bowl does not tell us that breaking is good. It only says that broken is not the same as finished.=那隻碗不是說破是好事，它只是說：壞了，不等於完了。`],
    q: [['金繼怎樣對待裂痕？', '用金畫出來給人看', '遮到完全看不到', '換另一塊'], ['作者怎樣說起源故事？', '很有名，但沒有人能證實', '百分百真', '是作者自己作的'], ['最後的碗想說什麼？', '壞了不等於完了', '破東西最值錢', '要多買幾隻碗']] },

  { id: 'd18', lv: 3, en: 'The Bet', zh: '賭局', c: 'green', em: 'coins', p: [`
This story is told again in simple English. Anton Chekhov, a Russian writer, first told it in 1889.=這個故事用淺英文重新說一次。原著是俄國作家契訶夫，1889 年寫。
One night, at a party, a rich banker and his guests were arguing. Which is worse: to die, or to spend your whole life in prison?=有一晚在派對，一個有錢的銀行家和客人爭論：死，和坐牢一世，哪樣慘一點？`, `
"Any life is better than none," said a young lawyer. "I would choose the prison."=「有命比沒命好，」一個年輕律師說：「我會選坐牢。」
The banker hit the table. "Two million says you could not stay in one room for five years!"=銀行家拍桌子：「我賭二百萬，你在一間房間留不到五年！」
"I will stay for fifteen," said the lawyer. It was a stupid bet, and they both knew it.=「我留十五年，」律師說。這場賭很笨，兩個人都知道。`, `
So he moved into a small house in the banker's garden. He could have books, wine and music, but he could not see a human face.=於是他搬進銀行家花園的一間小屋。書、酒、音樂都有，但不可以看見人。
In the first year, he was lonely and played the piano day and night.=第一年，他很孤獨，日日夜夜彈琴。
Then the music stopped, and he began to read: languages, history, religion, science, hundreds and hundreds of books.=後來琴聲停了，他開始看書：語言、歷史、宗教、科學，有幾百本。`, `
Fifteen years went by. The banker had lost most of his fortune, and he could no longer afford to pay.=十五年過去，銀行家輸了大半身家，已經付不起。
On the last night, he took a key and went into the little house with a terrible plan.=最後一晚，他拿着鑰匙，帶着一個可怕的計劃走進小屋。
A thin old man was asleep at the table. He was only forty. In front of him, there was a letter.=一個又瘦又老的人伏在桌上睡着了，其實他才四十歲。他面前有一封信。`, `
"Your books have shown me the whole world," it said, "and now I know what your money is worth. I do not want it."=「你的書令我看見整個世界，」信裏面寫：「現在我知道你的錢值多少。我不要。」
"To prove it, I shall leave five hours early and lose."=「為了證明，我會早五個小時離開，輸掉它。」
The banker kissed the sleeping man on the head and went home, crying. In the morning, the room was empty.=銀行家吻了一下睡着的人的頭，哭着回家。第二天早上，房間空了。`],
    q: [['他們賭什麼？', '律師可不可以在一間房間留十五年', '誰比較有錢', '誰會彈琴'], ['銀行家最後一晚為什麼進去？', '他付不起錢，打算害他', '想跟他聊天', '想借一本書'], ['律師為什麼不要錢？', '讀完書，覺得錢不算什麼', '他已經很有錢', '他怕銀行家']] },

  { id: 'd19', lv: 3, en: 'Words That Do Not Travel', zh: '翻譯不到的字', c: 'teal', em: 'words', p: [`
Every language has words that refuse to travel.=每種語言都有一些不肯出門的字。
You can explain them, but you need a whole sentence, and even then something is lost on the way.=你可以解釋，但要整句才說得完，而且中途總會漏了什麼。
They are my favourite souvenirs, because nobody can take them off you at the airport.=它們是我最喜歡的手信，因為在機場沒有人能收走。`, `
Take the Japanese word "komorebi": the light that comes down through the leaves of a tree.=例如日文「木漏れ日」：從樹葉中間漏下來的光。
English speakers have seen it all their lives, but they never gave it a name.=說英文的人一輩子都看見，但從來沒有幫它起過名字。
Once you know the word, you start to notice it everywhere.=你一認識了這個字，就會到處都留意到。`, `
Danish has "hygge", which is not a thing but a feeling: candles, thick socks, old friends and nowhere to go.=丹麥文有「hygge」，不是一樣東西，是一種感覺：蠟燭、厚襪子、老朋友，沒有地方要去。
In a country where winter days are short and dark, it is less a luxury than a way to survive.=在一個冬天又短又黑的國家，這件事與其說是奢侈，不如說是生存方法。`, `
Portuguese speakers talk about "saudade", a deep, sweet sadness for someone or something that is gone.=說葡萄牙文的人會說「saudade」：對已經沒有了的人或者事，一種又深又甜的掛念。
It is not simply missing a person. It is being glad that there was somebody to miss.=不只是掛念一個人，而是慶幸有過一個值得掛念的人。`, `
Does this mean that we can never understand one another? I would argue the opposite.=這樣是不是代表我們永遠不能明白對方？我會說剛剛相反。
I had felt every one of these things before I learned the words.=還沒認識這些字之前，這些感覺我全部都有過。
The words were new, but the feelings were already mine; they had merely been waiting for a name.=那些字是新的，但感覺早就是我的，它們只不過在等一個名字。`],
    q: [['komorebi 是指什麼？', '從樹葉漏下來的光', '一種樹', '夏天的風'], ['hygge 是怎樣的感覺？', '和老朋友暖暖地坐着', '一個人很悶', '趕時間'], ['作者最後想說什麼？', '字不同，但感覺人人都有', '外語很難學', '不要翻譯']] },

  { id: 'd20', lv: 3, en: 'Happy Accidents', zh: '幸好做錯了', c: 'red', em: 'spark', p: [`
In 1968, an American scientist called Spencer Silver was trying to make a very strong glue.=1968 年，美國科學家 Spencer Silver 想做一種很強力的膠水。
What he got was the opposite: a glue so weak that you could pull it off with one finger.=怎知道做了相反的東西：弱得一隻手指就撕得開。
Nobody at his company could think of a use for it, but he did not throw it away.=公司沒有人想到有什麼用，但他沒有扔掉。`, `
Six years later, a colleague, Art Fry, was having trouble in church.=六年後，同事 Art Fry 在教會遇到一個煩惱。
The small pieces of paper in his song book kept falling out.=他夾在歌書裏的紙條經常掉出來。
Then he remembered the weak glue. In 1980, the little yellow notes went on sale all over America.=他記起那種弱膠水。1980 年，黃色便利貼在全美國開售。`, `
Another happy accident had happened in 1945.=1945 年還有另一次幸運的意外。
An engineer called Percy Spencer was standing next to a machine that was made for radar when he noticed that the chocolate in his pocket had melted.=工程師 Percy Spencer 站在一部雷達用的機器旁邊，發現袋子裏的朱古力融化了。
Others might have been annoyed about their trousers. He sent someone out for popcorn.=換作另一個人，可能只會因為褲子弄髒而生氣，他就叫人去買爆谷。`, `
The popcorn jumped all over the room. The next day, he tried an egg, which blew up in somebody's face.=爆谷彈得四周都是。第二天他試雞蛋，爆得人滿臉都是。
That was the beginning of the microwave oven.=微波爐就是這樣開始。
The first ones were as tall as a man, and they weighed more than three hundred kilos.=最早的那些跟人一樣高，重過三百公斤。`, `
Were these men simply lucky? Not entirely.=他們純粹好運？又不完全是。
Plenty of people had stood next to that machine, and plenty of glue had failed.=站過在那部機旁邊的人很多，做失敗的膠水也很多。
The difference is that when something went wrong, they did not only ask "How do I fix this?" They also asked "What is this good for?"=分別在於，出了錯的時候，他們不只問「怎樣修好？」，還會問「這有什麼用？」`],
    q: [['Silver 本來想做什麼？', '很強力的膠水', '黃色紙條', '歌書'], ['Percy Spencer 怎樣發現微波的用途？', '袋子裏的朱古力融化了', '雞蛋爆了', '別人告訴他'], ['作者覺得他們和別人有什麼不同？', '出錯會問「有什麼用」', '特別好運', '讀書多']] },
  /* ───── 第十版：多對話，學完「真聲音」啱睇 ───── */
  { id: 'b21', lv: 1, en: 'Wrong Number', zh: '打錯電話', c: 'teal', em: 'phone', p: [`
The phone rang at seven o'clock.=七點鐘，電話響。
"Hi! Is that Sunny Pizza?" a man asked.=「喂！是不是 Sunny 薄餅？」有一個男人問。
"No, it isn't," said Mrs Lam. "You've got the wrong number."=「不是啊，」林太說：「你打錯了。」`, `
At half past seven, it rang again.=七點半又響。
"Two large pizzas, please!"=「兩個大薄餅，謝謝！」
"I'm not a pizza shop," said Mrs Lam. "I'm an old lady in my kitchen."=「我不是薄餅店，」林太說：「我是一個在廚房裏的老婆婆。」`, `
The next night, nine people called.=第二晚，有九個人打電話來。
The last voice was slow and quiet.=最後的那把聲音又慢又小。
"One small pizza, please. It's my birthday, and I'm on my own."=「一個小薄餅，謝謝。今天我生日，只有我一個人。」`, `
Mrs Lam looked at her oven.=林太望着她的焗爐。
She had never made a pizza in her life.=她一生還沒做過薄餅。
"Give me an hour," she said. "What's your address?"=「給我一個小時，」她說：「你的地址是什麼？」`, `
Old Mr Fong opened his door.=方伯打開門。
The pizza had an egg on it, and some fish, and one candle.=那個薄餅上有一隻雞蛋、一些魚，還有一支蠟燭。
"This isn't from Sunny Pizza, is it?" he asked.=「這個不是 Sunny 薄餅做的，對嗎？」他問。
"No," said Mrs Lam. "It's better. Now, are you going to let me in?"=「不是，」林太說：「這個更好。喂，你讓不讓我先進來？」`],
    q: [['人們為什麼打電話給林太？', '以為她是薄餅店', '想認識她', '她開了店鋪'], ['最後那個人為什麼特別？', '生日，得自己一個人', '叫得最多', '說粗口'], ['那個薄餅是誰做的？', '林太', 'Sunny 薄餅', '方伯自己']] },

  { id: 'b22', lv: 1, en: 'Stuck in the Lift', zh: '困在升降機', c: 'plum', em: 'lift', p: [`
Every day, Leo and Mr Au took the same lift.=Leo 和歐先生每天坐同一部升降機。
"Morning," said Leo.=「早安，」Leo 說。
"Morning," said Mr Au.=「早安，」歐先生說。
They said nothing else for three years.=三年來，他們沒有說過第二句。`, `
One Monday, the lift stopped between two floors.=有一個星期一，那部升降機停在兩層中間。
"Oh no," said Leo.=「糟糕，」Leo 說。
"Don't worry," said Mr Au. "They'll be here in ten minutes."=「不用擔心，」歐先生說：「他們十分鐘就到。」`, `
They weren't there in ten minutes.=十分鐘過了，沒有人來。
Mr Au sat down on the floor and opened his bag.=歐先生坐在地上，打開袋子。
"Want half my sandwich?" he asked.=「要不要半份三文治？」他問。`, `
They talked about food, and then about football.=他們談食物，然後談足球。
"You're a Harbour Rovers fan? No way! Me too!"=「你是 Harbour Rovers 球迷？不會吧！我也是啊！」
"Did you see the match on Saturday?"=「你有沒有看星期六那場？」`, `
An hour later, the door opened.=一個小時之後，門開了。
"Sorry about the wait," said the worker.=「不好意思，要你們等，」工人說。
Leo and Mr Au looked at each other.=Leo 和歐先生對看了一眼。
"Could you give us five more minutes?" they said.=「可以給我們多五分鐘嗎？」他們說。`],
    q: [['頭三年他們每天說什麼？', '只有「早安」', '足球', '天氣'], ['歐先生分了什麼給 Leo？', '半份三文治', '那張報紙', '一瓶水'], ['他們為什麼不想出去？', '談得很開心', '怕黑', '不想上班']] },

  /* ───── 連載：五樓 C 座 ───── */
  { id: 'h1', lv: 2, sr: 'flat', ch: 1, en: 'The Spare Room', zh: '五樓 C 座 一：空房', c: 'forest', em: 'fdoor', p: [`
Ivy had a spare room and not much money, so she put up an advert.=Ivy 有一間空房，又沒什麼錢，於是貼了一張廣告。
The first person brought a drum.=第一個人帶着鼓來。
"I only play at night," he said.=「我只晚上才打，」他說。
"Thanks for coming," said Ivy.=「多謝你來，」Ivy 說。`, `
The second one looked in the fridge before she looked at the room.=另一個人還沒看房間，就先看了冰箱。
"Is this cheese yours or ours?" she asked.=「這塊芝士是你的還是我們的？」她問。
"It's mine," said Ivy, and shut the door.=「是我的，」Ivy 說完就關了門。`, `
Then Max turned up, with one bag and a plant.=然後 Max 來到，只有一個袋子和一盆植物。
"I don't smoke, I don't sing, and I wash my own plates," he said.=「我不吸煙、不唱歌，自己的碗自己洗，」他說。
"That sounds too good to be true," said Ivy. "What's the bad news?"=「好得不像真的，」Ivy 說：「壞消息是什麼？」`, `
Max looked at his shoes.=Max 望着自己的鞋子。
"Well, I sort of talk in my sleep."=「那個……我有一點會說夢話。」
"How bad is it?"=「有多厲害？」
"I've no idea. I'm always asleep."=「我不知道啊，我每次都睡着了。」`, `
He moved in that weekend.=那個週末他搬了進來。
At three in the morning, Ivy heard his voice through the wall.=凌晨三點，Ivy 隔着牆聽到他的聲音。
It was slow and very clear.=很慢，但是很清楚。
"Look behind the fridge," it said.=它說：「看看冰箱後面。」`],
    q: [['Ivy 為什麼出租一間房間？', '沒什麼錢', '怕寂寞', '想搬走'], ['Max 有什麼壞消息？', '會說夢話', '晚上打鼓', '不洗碗'], ['凌晨三點 Max 說了什麼？', '叫人看冰箱後面', '叫救命', '說肚子餓']] },

  { id: 'h2', lv: 2, sr: 'flat', ch: 2, en: 'Behind the Fridge', zh: '五樓 C 座 二：冰箱後面', c: 'forest', em: 'fdoor', p: [`
"I said what?" asked Max at breakfast.=「我說了什麼話？」Max 吃早餐的時候問。
"You told me to look behind the fridge."=「你叫我看看冰箱後面。」
"That's weird. I don't even know what's behind the fridge."=「奇怪啊，我也不知道冰箱後面有什麼。」`, `
"Neither do I," said Ivy. "Shall we?"=「我也不知道，」Ivy 說：「看不看？」
They pulled the fridge out from the wall.=他們把冰箱拉離牆。
There was dust, a spoon and an old blue sock.=有塵、有一隻湯匙，還有一隻藍色的舊襪子。`, `
"Well, that was a waste of time," said Max.=「唉，浪費時間，」Max 說。
"Hang on," said Ivy. "What's that?"=「等等，」Ivy 說：「那是什麼？」
Something small was shining in a hole in the wall.=牆上有一個洞，裏面有一件小東西在閃光。
It was a key.=是一條鑰匙。`, `
It was no longer than a finger, and it had a flower on the end.=它不比手指長，尾端有一朵花。
They tried every door and every box in the flat.=他們試遍家裏每道門、每個盒子。
Nothing opened.=沒有一樣打得開。
"Maybe you can ask yourself tonight," said Ivy.=「不如你今晚問問自己，」Ivy 說。`, `
At three in the morning, she was sitting outside his room with a pen.=凌晨三點，她握着筆坐在他的房門口。
"What's the key for?" she whispered.=「鑰匙做什麼用？」她小聲問。
For a while, there was nothing.=靜了一會兒。
Then the slow voice said, "It isn't for a door."=然後那把慢吞吞的聲音說：「它不是開門用的。」`],
    q: [['冰箱後面找到什麼有用的東西？', '一條小鑰匙', '一隻襪子', '一筆錢'], ['鑰匙打開家裏哪樣東西？', '沒有一樣', '大門', '冰箱'], ['第二晚的聲音說什麼？', '不是開門用', '放下它', '不要再問']] },

  { id: 'h3', lv: 2, sr: 'flat', ch: 3, en: 'The Man Downstairs', zh: '五樓 C 座 三：樓下的老伯', c: 'forest', em: 'fdoor', p: [`
"Not for a door," said Max. "Then what? A car? A bike?"=「不是開門，」Max 說：「那是什麼？車？單車？」
"With a flower on it? I don't think so."=「上面有一朵花？我覺得不是。」
"We could ask Mr Grey in 4C. He's been here for ever."=「可以問問四樓 C 座的 Grey 先生，他住了很久很久。」`, `
Mr Grey opened the door and looked at the key.=Grey 先生開門，望着鑰匙。
He did not say a word.=他一句話都沒有說。
Then he had to sit down.=然後他要坐下。
"Where did you find that?" he asked at last.=「你們在哪裏找到？」他最後問。`, `
"Behind our fridge," said Ivy.=「我們冰箱後面，」Ivy 說。
"My wife used to live in your flat," he said.=「我太太以前住你們那層，」他說。
"That was before she was my wife. I lived here, and she lived up there."=「那時她還不是我太太。我住這裏，她住上面。」`, `
"I made her a clock," said Mr Grey.=「我做了一個鐘給她，」Grey 先生說。
"You have to turn a key in the back, or it stops."=「要用鑰匙在後面上鏈，否則會停。」
He pointed to the wall. The clock said three.=他指着牆。那個鐘停在三點。
"We lost the key when she moved down here. We looked everywhere."=「她搬下來的時候，我們不見了鑰匙。到處都找過。」`, `
"When was that?" asked Max.=「什麼時候的事？」Max 問。
"Forty-one years ago."=「四十一年前。」
"And your wife?"=「那麼你太太呢？」
Mr Grey smiled. "Oh, she's at the shops. She'll be back any minute."=Grey 先生笑了：「哦，她去了買菜，快回來了。」`],
    q: [['Grey 太太以前住在哪裏？', '五樓 C 座', '另一條街', '四樓 C 座'], ['鑰匙做什麼用？', '幫時鐘上鏈', '開大門', '開信箱'], ['Grey 太太現在在哪裏？', '去了買菜', '去世了', '搬走了']] },

  { id: 'h4', lv: 2, sr: 'flat', ch: 4, en: 'Three in the Morning', zh: '五樓 C 座 四：凌晨三點', c: 'forest', em: 'fdoor', p: [`
Mrs Grey came in with two heavy bags.=Grey 太太拿着兩大袋東西進來。
"Who are these young people, and why is my husband crying?"=「這兩個年輕人是誰？我丈夫為什麼在哭？」
Ivy held up the key.=Ivy 舉起那條鑰匙。
Mrs Grey dropped the eggs.=Grey 太太把雞蛋跌了。`, `
She turned the key in the back of the clock herself.=她親手在鐘後面上鏈。
Tick. Tick. Tick.=滴答、滴答、滴答。
"Well, I never," she said. "It still works."=「真的想不到，」她說：「還走得動啊。」`, `
"But how did you know where to look?" asked Mr Grey.=「但你們怎知道去哪裏找？」Grey 先生問。
"Max told me," said Ivy. "He talks in his sleep."=「Max 告訴我，」Ivy 說：「他會說夢話。」
Mrs Grey started to laugh.=Grey 太太笑了出來。`, `
"So does he!" she said, and pointed at her husband.=「他也是啊！」她指着丈夫說。
"Every night, at three o'clock, for forty-one years!"=「四十一年來，每晚三點！」
"His bed is right under yours. You must have heard him through the floor."=「他的牀就在你的牀正下面。你一定是隔着地板聽到他說話。」`, `
Max went red.=Max 滿臉通紅。
"So I just said what he said?"=「即是我只是跟着他說？」
"In other words," said Ivy, "I've got two people talking all night, and only one of them pays rent."=「換句話說，」Ivy 說：「整晚有兩個人在說話，但只有一個有交租。」`],
    q: [['Grey 太太看見鑰匙有什麼反應？', '雞蛋跌了', '很生氣', '說不認識'], ['Max 為什麼會說那些話？', '睡着聽到樓下說', '他看過信', 'Ivy 教他'], ['哪兩個人會說夢話？', 'Max 和 Grey 先生', 'Ivy 和 Max', 'Grey 夫婦']] },

  { id: 'd21', lv: 3, en: 'The Babies Who Found the Words', zh: '會拆字的嬰兒', c: 'blue', em: 'ear', p: [`
When you read, there is a small space between the words.=看書的時候，字和字之間有一個小小的空位。
When you listen, there isn't.=聽的時候就沒有。
People don't stop after every word. They pour out one long line of sound.=人不會說完一個字就停，他們是倒出一條長長的聲音。
So how does anyone know where one word ends and the next one begins?=那麼怎樣知道一個字在哪裏完，下一個字在哪裏開始？`, `
In 1996, three scientists in the United States asked some experts: babies.=1996 年，美國三個科學家找了一羣專家來問：嬰兒。
The babies were only eight months old.=嬰兒只有八個月大。
They could not talk, and nobody could explain the rules to them.=他們還不會說話，也沒有人可以和他們解釋規則。`, `
The babies heard a computer voice for just two minutes.=嬰兒聽了一把電腦聲音，只有兩分鐘。
It said four made-up words again and again, with no stops: "bidakupadotigolabubidaku".=聲音不停重複四個作出來的字，中間完全沒有停：「bidakupadotigolabubidaku」。
It meant nothing at all. It was only sound.=完全沒有意思，只有聲音。`, `
But some sounds always came together.=不過有些聲音永遠一起出現。
After "bi" there was always "da", and after "da" there was always "ku".=「bi」後面一定是「da」，「da」後面一定是「ku」。
After "ku", almost anything could happen.=「ku」後面就幾乎什麼都可以。`, `
Later, the babies heard the "words" again, and some new mixes.=之後，嬰兒再聽那些「字」，和一些新組合的。
They listened longer to the new ones.=他們聽新的聽得久一點。
In other words, the old ones were already boring. The babies knew them.=換句話說，舊的已經悶了，嬰兒認得了。`, `
The good news is that your ears can still do this.=好消息是，你的耳朵還做得到。
You don't need to catch every sound. You need to hear the same pieces many times.=你不用聽到每個音，你要把同一些「碎件」聽很多次。
"I'm gonna", "do you wanna", "a cup of": at first they're noise.=「I'm gonna」「do you wanna」「a cup of」：起初是噪音。
Then, one day, they're words.=然後有一天，它們就變成字。`],
    q: [['聽比看書難，為什麼？', '字和字之間沒空位', '人說得小聲', '字比較深'], ['嬰兒靠什麼拆出那些字？', '哪些聲音永遠一起出現', '有人解釋規則', '看着圖'], ['作者想你怎樣練耳？', '同一些碎件聽很多次', '每個音都要聽到', '背全部規則']] },

  { id: 'd22', lv: 3, en: 'The Story of OK', zh: 'OK 的故事', c: 'ochre', em: 'okb', p: [`
It may be the best-known word in the world.=它可能是全世界最多人認識的字。
You can say it in Tokyo, in Paris or on a small island, and people will understand.=在東京、巴黎或者一個小島說，別人都會明白。
But where does "OK" come from?=但是「OK」從哪裏來？`, `
The answer is a joke, and not a very good one.=答案是一個笑話，還不太好笑。
In the 1830s, young people in Boston liked to spell things wrong for fun.=1830 年代，波士頓的年輕人喜歡故意拼錯字來玩。
"All correct" became "oll korrect", and then just "o.k."=「All correct」變了「oll korrect」，之後只剩「o.k.」。`, `
A newspaper in Boston printed it on 23 March 1839.=1839 年 3 月 23 日，波士頓一份報紙把它印了出來。
Most jokes like this were dead within a year or two.=這類笑話多數一兩年就沒有人說。
OK should have died too.=OK 本來也應該這樣消失。`, `
Then it got lucky.=不過它好運。
In 1840, a man called Martin Van Buren wanted to be president for a second time.=1840 年，有一個叫 Martin Van Buren 的人想再做一任總統。
He came from a town called Kinderhook, so his friends called him "Old Kinderhook": OK for short.=他來自一個叫 Kinderhook 的鎮，所以朋友叫他「Old Kinderhook」，簡稱 OK。
He lost, but the word won.=他輸了，但這個字贏了。`, `
Later, people who sent messages along wires needed a short way to say "I've got it".=之後，用電線傳訊息的人需要一個短的方法說「收到」。
Two letters were perfect.=兩個字母就剛好。
So OK travelled along the railways, from one side of the country to the other.=於是 OK 沿着鐵路，從國家一邊去到另一邊。`, `
Today, OK can mean "yes", "I see", "not bad", or "let's move on".=今天，OK 可以是「好」「明白」「不錯」或者「說下一項」。
It depends on how you say it.=看你怎樣說。
A quick "OK!" is happy. A long, slow "OKaaay" usually isn't.=快快一聲「OK！」是開心；拖長的「OKaaay」通常就不是。
Not bad for a bad joke, is it?=一個爛笑話做到這樣，也算不錯吧，對嗎？`],
    q: [['OK 最初怎樣來？', '故意拼錯字的笑話', '一個人名', '一艘船'], ['Van Buren 怎樣幫到 OK？', '他的花名也是 OK', '他發明這個字', '他贏了選舉'], ['拖長的「OKaaay」通常代表什麼？', '不太開心', '很興奮', '聽不到']] },

  /* ── 第十一版：覆訊息、多謝、投訴、寫信 ── */
  { id: 'b23', lv: 1, en: 'The Wrong Group', zh: '發錯羣組', c: 'teal', em: 'grpb', p: [`
Raymond is on the bus. He takes out his phone.=Raymond 在巴士上，他拿電話出來。
He types a message to his wife.=他傳訊息給太太。
"Hi, my little dumpling. I miss you. Please buy milk."=「喂，我的小餃子。掛念你啊。請買牛奶。」`, `
He presses "send". Then he looks again.=他按了「傳送」，然後再看一看。
Oh no. It is not his wife.=糟糕，不是他太太。
It is the office group. There are forty people in it.=是公司羣組，裏面有四十個人。`, `
His face is red. The phone goes ping, ping, ping.=他滿臉通紅。電話叮、叮、叮地響。
"What kind of milk?" writes Grace.=Grace 寫：「哪種牛奶？」
"I miss you too," writes his boss.=他老闆寫：「我也掛念你。」`, `
Raymond walks into the office. Everyone is quiet.=Raymond 走進公司，人人都很安靜。
There are nine boxes of milk on his desk.=他的桌上有九盒牛奶。
A small card says: "From your dumplings."=有一張小卡寫着：「你的餃子敬上。」`, `
That night, he tells his wife. She laughs for ten minutes.=那晚他告訴太太，她笑了十分鐘。
Then she asks, "So where is the milk?"=然後她問：「那麼牛奶呢？」`],
    q: [['Raymond 做錯了什麼？', '訊息發錯去公司羣組', '忘記買牛奶', '坐錯巴士'], ['同事怎樣和他開玩笑？', '放九盒牛奶在他的桌上', '不跟他說話', '叫他煮餃子'], ['最後他太太問什麼？', '牛奶在哪裏', '誰是 Grace', '幾點回家']] },

  { id: 'b24', lv: 1, en: 'One Card a Day', zh: '一天一張卡', c: 'wine', em: 'tycard', p: [`
Mrs Yuen is seventy. She has a box of old cards.=阮太七十歲，她有一盒舊卡。
The cards say "Thank You". There are thirty of them.=那些卡寫着「多謝」，一共三十張。
"I will write one a day," she says.=她說：「我一天寫一張。」`, `
On the first day, she writes to the bus driver.=第一天，她寫給巴士司機。
"Thank you for waiting when I walk slowly."=「多謝你在我走得慢的時候等我。」
He puts the card in the front window.=他把卡片放在車頭玻璃上。`, `
She writes to the baker, the nurse and the boy next door.=她寫給麵包師傅、護士和旁邊的男孩。
She writes to a teacher from fifty years ago.=她寫給五十年前的老師。
Some people call her. Some people cry.=有些人打電話給她，有些人哭。`, `
On the last day, there is one card left.=最後一天，只剩一張卡。
She does not know who to write to.=她不知道寫給誰好。
Then she hears something fall through the door.=然後她聽到有東西從門口掉進來。`, `
It is a card. It says, "Thank you for your card."=是一張卡，寫着：「多謝你的卡。」
There are twenty-nine names inside.=裏面有二十九個名字。`],
    q: [['阮太每天做什麼？', '寫一張多謝卡', '坐巴士', '買一張卡'], ['她多謝巴士司機什麼？', '她走得慢，司機等她', '司機送卡給她', '車費便宜了'], ['最後誰寫卡給她？', '收過卡的人', '她的兒子', '郵差']] },

  { id: 'j1', lv: 2, sr: 'letters', ch: 1, en: 'The Letter Writer 1: The Table by the Stairs', zh: '寫信檔 一：樓梯口的桌子', c: 'ochre', em: 'quill', p: [`
There is a small table by the stairs of the old market.=舊街市樓梯口有一張小桌子。
On it there is a lamp, a pen and a sign: "Letters written here."=上面有一盞燈、一枝筆和一個牌子：「代寫書信」。
Behind it sits Mr Pang. He is eighty-one.=桌子後面坐着彭先生，他八十一歲。`, `
Nina finds him on a rainy Tuesday. She has lost her job, and she needs a letter to get a new one.=Nina 在一個下雨的星期二找到他。她沒有了工作，需要一封求職信。
"Can you write that I am the best?" she asks.=她問：「你可以寫我是最好的那個嗎？」
"No," says Mr Pang. "Everyone writes that. Tell me one true thing you did."=彭先生說：「不行，人人都這樣寫。說一件你真的做過的事給我聽。」`, `
Nina thinks. "One night the lift broke, and I carried an old man's shopping up nine floors."=Nina 想了想：「有一晚升降機壞了，我幫一個老伯搬東西上九樓。」
Mr Pang smiles and starts to write.=彭先生笑一笑，開始寫。
The letter is only six lines long.=那封信只有六行。`, `
A week later, Nina comes back with oranges.=一個星期後，Nina 帶了橙回來。
"I got the job," she says. "It starts next month. Until then, can I sit here and learn?"=她說：「我找到工作了，下個月才開始。之前，我可以坐在這裏學習嗎？」
Mr Pang moves his chair a little to the left.=彭先生把椅子向左移了一點。`],
    q: [['彭先生做什麼工作？', '幫人寫信', '賣水果', '修理升降機'], ['他為什麼不肯寫「最好」？', '人人都這樣寫，要寫真事', '他不會寫', 'Nina 不夠錢'], ['Nina 回來想做什麼？', '跟他學寫信', '取回錢', '賣橙']] },

  { id: 'j2', lv: 2, sr: 'letters', ch: 2, en: 'The Letter Writer 2: The Angry Letter', zh: '寫信檔 二：怒氣沖沖的信', c: 'ochre', em: 'quill', p: [`
A man runs up to the table. Water is falling from his hat.=一個男人跑到桌子前，帽子上還滴着水。
"My landlord will not fix my roof," he shouts. "Write this: You are a thief and a pig!"=他大叫：「我的業主不肯修理屋頂！你這樣寫：你是賊，是豬！」
Nina picks up the pen. Mr Pang puts his hand on the paper.=Nina 拿起筆。彭先生把手放在那張紙上。`, `
"We can write that," he says. "It will cost ten dollars, and it will feel very good.=他說：「這樣寫也可以，收你十元，你會很痛快。
But what do you want? A good feeling or a dry bed?"=不過你想要什麼？痛快一會兒，還是一張乾的牀？」
The man sits down. "A dry bed," he says quietly.=男人坐下，小聲說：「乾的牀。」`, `
So they write about the date, the rain and the three buckets on the floor.=於是他們寫日期、那場雨，和地上的三個水桶。
They write: "Please send someone before Friday."=他們寫：「請星期五之前派人來。」
There are no pigs in the letter.=信裏面沒有豬。`, `
On Saturday, the man comes past with a big smile and dry shoes.=星期六，男人走過，笑容滿面，鞋子是乾的。
"Now can we write about the pig?" he asks.=他問：「現在可以寫回豬了嗎？」
"Of course," says Mr Pang. "But we will not send it."=彭先生說：「當然可以，不過我們不會寄。」`],
    q: [['男人想要什麼？', '業主修好屋頂', '養豬', '一頂新帽子'], ['信為什麼有用？', '寫清楚事實和日期', '罵得夠狠', '寫得很長'], ['最後彭先生肯寫什麼？', '罵人的那封，但不寄', '多謝信', '求職信']] },

  { id: 'j3', lv: 2, sr: 'letters', ch: 3, en: 'The Letter Writer 3: Two Sisters', zh: '寫信檔 三：兩姊妹', c: 'ochre', em: 'quill', p: [`
Now Nina writes the short letters, and Mr Pang drinks his tea.=現在短信由 Nina 寫，彭先生喝茶。
One morning, an old woman in a green coat sits down.=有一天早上，一個穿綠色外套的婆婆坐下。
"I want to say sorry to my sister," she says. "We have not talked for twenty years."=她說：「我想跟我妹妹說對不起，我們二十年沒有說過話。」`, `
"What happened?" asks Nina.=Nina 問：「發生了什麼事？」
"I sold our mother's ring. I never told her why. I needed to pay the hospital."=「我賣了媽媽的戒指，但從來沒有跟她說為什麼。我要付醫院的錢。」
Nina writes it down, just like that. She does not add any beautiful words.=Nina 照樣寫下，沒有加任何漂亮字眼。`, `
At four o'clock, another old woman comes. Her coat is blue, but her eyes are the same.=四點鐘，另一個婆婆來。她的外套是藍色，但眼睛一樣。
"I want to write to my sister," she says. "I said terrible things about a ring."=她說：「我想寫信給我姐姐，我以前為了戒指說了很難聽的話。」
Nina looks at Mr Pang. Mr Pang looks at his tea.=Nina 望着彭先生，彭先生望着茶。`, `
"We are not allowed to talk about other people's letters," he says slowly.=他慢慢說：「我們不可以說別人的信。」
"But the noodle shop upstairs is very good. A lady in a green coat eats there every day at five."=「不過樓上麵店很好吃，有位穿綠色外套的女士每天五點在吃。」`],
    q: [['綠色外套婆婆想做什麼？', '和妹妹道歉', '買回戒指', '去醫院'], ['為什麼說她們是兩姊妹？', '說的是同一隻戒指，眼睛又一樣', '穿同一件外套', 'Nina 認識她們'], ['彭先生怎樣幫她們？', '暗示她去麵店', '把信給她看', '叫他走']] },

  { id: 'j4', lv: 2, sr: 'letters', ch: 4, en: 'The Letter Writer 4: The Last Letter', zh: '寫信檔 四：最後一封', c: 'ochre', em: 'quill', p: [`
The market is going to close. A new one will open across the road, with lights and lifts.=那個街市快要關閉，對面會開新的，有燈有升降機。
"There is no place for a table by the stairs," says Mr Pang. "They have no stairs."=彭先生說：「樓梯口的桌子沒有位置放了，他們沒有樓梯。」`, `
On the last day, nobody comes. Nina turns off the lamp.=最後一天，沒有人來。Nina 關了燈。
"One more," says Mr Pang. "I want to write a letter, and my hands are tired. Will you do it?"=彭先生說：「還有一封。我想寫一封信，但雙手累了。你幫我寫好嗎？」
Nina turns the lamp on again.=Nina 重新開燈。`, `
"Dear friend," he says. "I sat here for fifty-two years, and I wrote for people who could not find the words.=他說：「親愛的朋友：我在這裏坐了五十二年，幫找不到字眼的人寫信。
Then someone sat next to me, and I could not find mine. So here they are: thank you."=之後有一個人坐在我旁邊，輪到我自己找不到字眼。現在找到了：多謝你。」`, `
"Who is it for?" asks Nina. Her pen has stopped.=Nina 問：「寫給誰？」她的筆停了。
"I don't know her address," says Mr Pang. "You had better keep it."=彭先生說：「我不知道她的地址，你收着它比較好。」`, `
In the new market there is a small table by the lift.=新街市的升降機旁邊，有一張小桌子。
On it there is a lamp, a pen and a sign: "Letters written here, after 6 p.m."=上面有一盞燈、一枝筆和一個牌子：「代寫書信，下午六點後」。`],
    q: [['彭先生最後的信寫給誰？', 'Nina', '他太太', '街市經理'], ['那封信最想說什麼？', '多謝', '對不起', '我要加價'], ['故事最後，誰在寫信？', 'Nina，下班之後', '一部機', '兩姊妹']] },

  { id: 'd23', lv: 3, en: 'Merry Christmas, by Phone', zh: '第一個短訊', c: 'red', em: 'sms1', p: [`
Today, people send billions of messages every day.=今天，人類每天傳幾十億個訊息。
The first text message had only two words.=第一個手機短訊只有兩個英文字。
It was sent on 3 December 1992, and it said "Merry Christmas".=它在 1992 年 12 月 3 日傳出，寫着「聖誕快樂」。`, `
The sender was Neil Papworth, a young engineer in England.=傳訊息的是英國一個年輕工程師 Neil Papworth。
He did not type it on a phone. Phones could not do that yet.=他不是在電話上打，那時的電話還做不到。
He typed it on a computer and sent it to a man at a Christmas party.=他在電腦上打，傳給一個在聖誕派對的人。`, `
The man could read the message, but his phone could not send one.=對方看到訊息，但他的電話不能傳。
If he wanted to say thank you, he had to call.=想說聲多謝，都要打電話。
So the first text message in history got no message back.=所以歷史上第一個短訊，沒有短訊回覆他。`, `
Why were text messages so short? The limit was 160 letters, and it came from a man with a typewriter.=為什麼短訊這麼短？上限是 160 個字母，來自一個有打字機的人。
In the 1980s, a German engineer, Friedhelm Hillebrand, sat at a typewriter and typed questions and sentences.=1980 年代，德國工程師 Friedhelm Hillebrand 坐在打字機前面，打了很多問題和句子。
He counted every letter and space. Almost all of them were shorter than 160.=他數過每個字母和空格，幾乎全部都比 160 短。
That was enough, he thought.=他想：足夠了。`, `
Because messages were short, people invented a new way of writing: "c u l8r", "thx", "pls".=因為訊息短，人們發明了新寫法：「c u l8r」「thx」「pls」。
Some teachers were afraid that English would die.=有些老師怕英文會死。
It did not. It only learned to travel light.=沒有死，它只是學會了輕裝上路。`],
    q: [['第一個短訊寫什麼？', '聖誕快樂', '生日快樂', '你好'], ['為什麼沒有短訊回覆？', '他的電話不能傳訊息', '他沒有看到', '他很生氣'], ['160 個字母的上限怎樣來？', '有人數過，多數句子都夠用', '電話屏幕太小', '老師定的']] },

  { id: 'd24', lv: 3, en: 'The Oldest Complaint in the World', zh: '世界最古老的投訴信', c: 'plum', em: 'clay', p: [`
You buy something. It is not what they promised. You write an angry letter.=你買了東西，跟他們說的不一樣，你寫一封怒氣沖沖的信。
People have been doing this for almost four thousand years.=人類做這件事，做了差不多四千年。`, `
The British Museum has a very old piece of clay.=大英博物館藏有一塊很舊的泥板。
It is small enough to hold in your hand, and it is covered with tiny marks.=它小得可以拿在手上，上面佈滿小小的刻痕。
It is a letter from about 1750 BC, from a city called Ur, in what is now Iraq.=是一封大約公元前 1750 年的信，來自烏爾城，即是今天的伊拉克。`, `
The writer was called Nanni. He was a customer, and he was not happy.=寫信的人叫 Nanni，他是客人，而且很不滿意。
He had sent money to a trader called Ea-nasir for good copper.=他付了錢給一個叫 Ea-nasir 的商人，買優質的銅。
But the copper they showed his man was bad.=但他們給他的手下看的銅很差。`, `
Nanni's letter sounds very modern.=Nanni 的信聽起來很現代。
You promised me good copper, he says. You did not keep your promise.=他說：你答應給我優質的銅，你沒有守諾言。
You were rude to the man I sent. Who do you think I am?=你對我派去的人很沒禮貌。你當我是什麼人？
From now on, I will choose the copper myself, in my own yard.=從現在開始，我會在自己的院子親自選。`, `
Did he get his money back? Nobody knows.=他有沒有取回錢？沒有人知道。
But other angry letters to the same trader were found in the same house.=不過同一間房子，還找到其他人寫給同一個商人的投訴信。
Perhaps he kept them all.=可能他全部都收藏起來。`, `
Empires have fallen since then. Languages have died.=之後，帝國倒了，語言死了。
But one bad seller is still famous, because one customer wrote it down.=但一個壞賣家到今天還出名，因為有一個客人寫下了。`],
    q: [['那封信投訴什麼？', '銅很差', '房子太貴', '泥板壞了'], ['信寫在什麼上面？', '泥板', '紙', '銅'], ['為什麼說 Ea-nasir 不只得罪一個人？', '他的房子還有其他投訴信', '他寫信道歉', '他搬了去倫敦']] },

  /* ───── 第十三版：第九程「細讀」嘅書 ───── */
  { id: 'b25', lv: 1, en: 'The Key Under the Frog', zh: '青蛙下面的鑰匙', c: 'green', em: 'frog', p: [`
Leo is going to feed his neighbour's cat.=Leo 要去餵鄰居的貓。
The neighbour is on holiday for a week.=鄰居去了旅行一星期。
"The key is under the frog," she wrote.=她寫着：「鑰匙在青蛙下面。」`, `
Leo goes into the garden with a bag of cat food.=Leo 拿着一袋貓糧走進花園。
There is a green frog by the door. He lifts it. No key.=門口有一隻綠色的青蛙。他拿起來，沒有鑰匙。
Then he sees another frog. And another. And another.=然後他看見另一隻，又一隻，再一隻。`, `
There are four frogs in the garden, all made of stone.=花園裏有四隻青蛙，全部是石頭做的。
The second frog is very heavy. No key.=第二隻很重，沒有鑰匙。
The third frog is full of rain. No key.=第三隻裝滿了雨水，沒有鑰匙。`, `
Only one frog is left. It sits by the little pond.=只剩下一隻，坐在小水池旁邊。
Leo puts out his hand. The frog looks at him.=Leo 伸出手，那隻青蛙看着他。
It jumps into the water.=牠跳進了水裏。`, `
There, on the wet stone, is the key.=鑰匙就在那塊濕石頭上。
Leo laughs until the cat comes to the window.=Leo 笑個不停，連貓也走到窗邊看。
"Thank you," he says to the pond.=「多謝。」他對水池說。`],
    q: [['Leo 去鄰居家做什麼？', '餵貓', '買青蛙', '種花'], ['花園裏有幾隻石頭青蛙？', '三隻，第四隻是真的', '四隻都是石頭', '一隻'], ['鑰匙在哪裏？', '真青蛙坐着的石頭上', '門口那隻下面', '在貓的牀上']] },

  { id: 'b26', lv: 1, en: "My Father's List", zh: '爸爸的清單', c: 'ochre', em: 'todo', p: [`
My father writes a list every morning.=爸爸每天早上都寫一張清單。
Fix the door. Buy eggs. Call the bank.=修門。買雞蛋。打電話給銀行。
At night he draws a line through each one.=晚上他逐項畫掉。`, `
When he was sixty-eight, he went into hospital.=他六十八歲那年進了醫院。
"Bring me a pen," he said.=「給我一枝筆。」他說。
He wrote a list in bed.=他在牀上寫清單。`, `
Drink water. Walk to the window. Be nice to the nurse.=喝水。走到窗邊。對護士好一點。
Each day the list got a little longer.=每天清單長了一點點。
Walk to the door. Walk to the lift.=走到門口。走到升降機。`, `
Last week he came home.=上星期他回家了。
This morning I found his list on the kitchen table.=今天早上，我在廚房桌上看見他的清單。
There was only one word on it.=上面只有一個字。`, `
"Rest."=「休息。」
He was asleep in his chair, in the sun.=他在陽光裏，坐在椅子上睡着了。
I took the pen and drew a line through it for him.=我拿起筆，替他畫掉了。`],
    q: [['爸爸每天早上做什麼？', '寫清單', '跑步', '打電話給我'], ['在醫院，他的清單有什麼變化？', '每天長一點', '每天短一點', '沒有清單'], ['最後一張清單寫什麼？', '休息', '買雞蛋', '去銀行']] },

  { id: 'u1', lv: 2, ch: 1, sr: 'house', en: 'Number 9', zh: '九號屋', c: 'wine', em: 'hou', p: [`
Clara Reed bought the cheapest house on Ferry Lane.=Clara Reed 買了渡船巷最便宜的房子。
"It has good bones," said the estate agent. He did not say anything about the roof.=「它骨架好。」地產經紀說。他沒有提屋頂。
She was responsible for everything now: the leaks, the loan and the mice.=現在一切都由她負責：漏水、貸款，還有老鼠。`, `
She measured the rooms, because the plan in the contract looked strange.=合約裏的平面圖有點奇怪，所以她量度了每個房間。
Outside, the house was eleven metres long. Inside, it was only nine.=外面看，房子長十一米；裏面只有九米。
Two metres were missing.=不見了兩米。`, `
She knocked on the wall at the back of the bedroom.=她敲了敲睡房後面的牆。
It did not sound like stone. It sounded like a drum.=聲音不像石頭，像一個鼓。
Under the old paint she found the shape of a door.=在舊油漆下面，她找到一道門的形狀。`, `
It took her all afternoon to open it.=她用了整個下午才打開。
The room behind it was small and completely black.=後面的房間很小，完全漆黑。
A red lamp hung from the ceiling. There was a sink, a clock and a line with wooden pegs.=天花板掛着一盞紅燈，有一個洗手盆、一個鐘，還有一條夾着木夾的繩。
On the line, one photograph was still hanging.=繩上還掛着一張照片。`],
    q: [['Clara 怎樣發現有間密室？', '裏面比外面短兩米', '經紀告訴她', '老鼠帶她去'], ['牆的聲音像什麼？', '鼓', '石頭', '鐘'], ['那個黑色的房間以前很可能用來做什麼？', '沖曬照片', '養老鼠', '煮飯']] },

  { id: 'u2', lv: 2, ch: 2, sr: 'house', en: 'The Woman in the Mirror', zh: '鏡子裏的女人', c: 'wine', em: 'hou', p: [`
The photograph showed the ferry in a storm, with twenty frightened faces.=照片裏是暴風雨中的渡輪，還有二十張驚慌的臉。
It was the best picture Clara had ever seen.=那是 Clara 見過最好的照片。
In the corner there was a mirror, and in the mirror, a woman with a camera.=角落有一面鏡子，鏡裏有一個拿着相機的女人。`, `
In a box under the sink there were six hundred more.=洗手盆下面的箱子裏，還有六百張。
Fishermen, weddings, children with no shoes. On the back, always the same two letters: E.V.=漁夫、婚禮、沒有鞋的小孩。背面總是同樣的兩個字母：E.V.。`, `
Clara asked at the library. She asked at the church.=Clara 去問圖書館，又去問教堂。
"Photographs?" said the oldest man in town. "That was Mr Voss. He had a shop."=「照片？」鎮上最老的人說，「那是 Voss 先生，他開過一家店。」
"Did he have a wife?" asked Clara.=「他有太太嗎？」Clara 問。`, `
"A sister," he said. "Edith. She swept the floor."=「有個妹妹，」他說，「叫 Edith，她負責掃地。」
Clara looked at the woman in the mirror again.=Clara 又看了看鏡中的女人。
She was not holding a broom.=她手上拿着的不是掃帚。`],
    q: [['照片裏的鏡子照到什麼？', '拿着相機的女人', '一隻貓', 'Voss 先生'], ['老人說 Edith 做什麼？', '掃地', '拍照', '開渡輪'], ['Clara 為什麼不相信？', '鏡裏的人拿着相機', 'Edith 不會寫字', '老人忘記了名字']] },

  { id: 'u3', lv: 2, ch: 3, sr: 'house', en: 'Who Owns a Picture?', zh: '照片是誰的？', c: 'wine', em: 'hou', p: [`
The local paper printed the picture of the storm.=地區報紙刊登了暴風雨那張照片。
Two days later, a letter came from a lawyer.=兩天後，一封律師信來了。
"The photographs belong to the family of Mr Voss," it said. "Please return them forthwith."=信上說：「照片屬於 Voss 先生的家人，請立刻歸還。」`, `
Clara read her contract again, slowly, with a dictionary.=Clara 拿着字典，慢慢再看一次合約。
"The house and everything therein," it said.=上面寫着：「房子和裏面的一切。」
So the paper was hers. But a picture is more than paper.=所以紙是她的。不過照片不只是一張紙。`, `
"Whoever made them has the right to her name," said Clara.=「拍照的人，有權留下自己的名字。」Clara 說。
"Can you prove who made them?" asked the lawyer.=「你能證明是誰拍的嗎？」律師問。
She could not. Not yet.=她不能，暫時不能。`, `
That night the telephone rang.=那天晚上，電話響了。
"I am a nurse at Hill House," said a voice. "One of our patients saw the newspaper."=「我是山屋醫院的護士，」一個聲音說，「我們有個病人看到報紙。」
"She is ninety-six. She says the horizon is not straight, and it still makes her angry."=「她九十六歲。她說那條地平線拍歪了，到現在還在生氣。」`],
    q: [['律師信要求什麼？', '歸還照片', '買下房子', '道歉'], ['合約說 Clara 買了什麼？', '房子和裏面的一切', '只有房子', '只有照片'], ['電話裏說的病人很可能是誰？', '拍照的人，Edith', '律師的媽媽', '地產經紀']] },

  { id: 'u4', lv: 2, ch: 4, sr: 'house', en: 'Six Lines', zh: '六行字', c: 'wine', em: 'hou', p: [`
Edith Voss was very small, and her eyes were very bright.=Edith Voss 個子很小，眼睛很亮。
"My brother sold them as his own," she said. "People did not buy pictures from girls."=「哥哥當是自己的作品來賣，」她說，「那時沒有人會買女孩拍的照片。」
"So I built a room, and I kept the good ones."=「所以我做了一個房間，好的都留下來。」`, `
Clara gave her the picture of the storm.=Clara 把暴風雨那張照片交給她。
Edith turned it over and signed it, in the same thin letters.=Edith 把照片翻過來簽名，還是那樣幼細的字母。
The lawyer looked at the two signatures for a long time. Then he closed his bag.=律師看着兩個簽名，看了很久，然後合上公文包。`, `
In spring the town opened a small museum at Number 9.=春天，小鎮在九號屋開了一間小博物館。
Edith came in a wheelchair, wearing her best hat.=Edith 坐着輪椅來，戴着她最好的帽子。
She stopped in front of every photograph. "Too dark," she said. "Too dark. That one is not bad."=她在每張照片前面都停下來：「太暗。太暗。這張不錯。」`, `
Today, if you look her up, you will find six lines.=今天，如果你查她的名字，會找到六行字。
"Edith Voss, a photographer from Ferry Lane, is best known for her pictures of the sea."=「Edith Voss，渡船巷的攝影師，以大海照片最出名。」
Clara wrote them herself. She counted every word.=那是 Clara 親自寫的，每個字都數過。`],
    q: [['哥哥做了什麼？', '把妹妹的照片當成自己的來賣', '燒掉照片', '教她拍照'], ['律師為什麼合上公文包？', '簽名一樣，證明是她拍的', '他趕時間', '他不喜歡照片'], ['最後那六行字是什麼？', '百科裏的介紹', '一首詩', '合約']] },

  { id: 'd25', lv: 3, en: 'The Flower That Cost a House', zh: '一朵花，一間屋', c: 'plum', em: 'tulip', p: [`
In the 1630s, the Dutch fell in love with a flower.=1630 年代，荷蘭人愛上了一種花。
The tulip was new in Europe, and no other flower had such strong colours.=鬱金香在歐洲是新事物，沒有其他花的顏色那麼鮮豔。
The most wanted ones had stripes like flames. Nobody knew that a virus painted them.=最多人想要的，花瓣有火焰似的條紋。沒有人知道，那是病毒「畫」出來的。`, `
A tulip grows from a bulb, and for most of the year the bulb is under the ground.=鬱金香由球莖長出來，而球莖一年大部分時間都在泥土裏。
So people began to buy and sell promises: pay now, get your flower in summer.=所以人們開始買賣承諾：現在答應價錢，夏天才拿花。
They met in taverns, and prices rose from week to week.=他們在酒館見面，價錢一星期比一星期高。`, `
By the winter of 1636, some single bulbs cost more than a good house.=到了 1636 年冬天，有些球莖一個就貴過一間好房子。
Then, in February 1637, buyers suddenly stopped coming.=然後在 1637 年 2 月，買家突然不來了。
Within days, the promises were worth almost nothing.=幾天之內，那些承諾幾乎一文不值。`, `
You may have heard the rest: ruined families, and people jumping into canals.=之後的故事你可能聽過：家庭破產，有人跳進運河。
It is a wonderful story. It is also mostly untrue.=故事很精彩，不過大部分不是真的。
The historian Anne Goldgar spent years reading the old papers.=歷史學家 Anne Goldgar 花了多年看舊文件。
She found only thirty-seven people who had paid more than 300 guilders for a bulb.=她只找到三十七個人，曾經用超過三百荷蘭盾買一個球莖。
She could not find one person who went bankrupt because of tulips.=她找不到一個人是因為鬱金香而破產。`, `
Where did the story come from? In part, from jokes and songs that laughed at the buyers.=故事從哪裏來？有一部分來自取笑買家的笑話和歌曲。
Two hundred years later, a popular book repeated them as facts.=二百年後，一本暢銷書把它們當成事實再說一次。
So the tulip teaches us two lessons.=所以鬱金香教我們兩件事。
Do not pay a house for a flower. And do not believe a story only because it is good.=不要用一間屋去買一朵花。也不要因為故事好聽就相信它。`],
    q: [['人們在酒館買賣什麼？', '夏天才拿到花的承諾', '新鮮的花', '房子'], ['歷史學家找到什麼？', '沒有人因鬱金香破產的紀錄', '很多人跳進運河', '一種新的鬱金香'], ['作者想提醒你什麼？', '故事好聽，不等於是真的', '應該買鬱金香', '不要去荷蘭']] },

  { id: 'd26', lv: 3, en: 'Please Wash Your Hands', zh: '請洗手', c: 'teal', em: 'basin', p: [`
In 1846, women in Vienna were afraid of one door.=1846 年，維也納的女人很怕一道門。
The big hospital had two clinics where babies were born.=那家大醫院有兩個產科病房。
In the first, about one mother in ten died of a fever. In the second, far fewer did.=在第一個，大約每十個媽媽就有一個死於發燒；在第二個，少得多。`, `
Everyone in the city knew it. Some women begged on their knees to be sent to the second.=全城都知道。有些女人跪下來，哀求去第二個。
A young doctor, Ignaz Semmelweis, could not sleep.=年輕醫生 Ignaz Semmelweis 睡不着。
The food was the same. The beds were the same. What was different?=食物一樣，牀也一樣，有什麼不同？`, `
In the second clinic there were only midwives. In the first there were doctors and students.=第二個只有助產士；第一個有醫生和學生。
Every morning, the students cut open dead bodies to learn. Then they went to the mothers.=學生每天早上解剖屍體來學習，然後就去看產婦。
In 1847 a friend of his was cut by a student's knife during that work, and died of the same kind of fever.=1847 年，他一個朋友在解剖時被學生的刀割傷，也死於同一類發燒。
Now Semmelweis understood. The doctors were carrying death on their own hands.=Semmelweis 明白了：是醫生自己的雙手帶來死亡。`, `
He put a bowl by the door and gave one order: wash your hands in this.=他在門口放了一個盆，下了一個命令：用這個洗手。
It smelled terrible, and it hurt the skin. But within months, deaths fell to about two in a hundred.=水的氣味很難聞，還傷皮膚。不過幾個月之內，死亡人數跌到大約一百人裏兩個。`, `
You would think that everyone thanked him. They did not.=你會以為人人都感謝他。沒有。
Nobody had heard of germs yet, and he could not explain why it worked.=那時沒有人聽過細菌，他也解釋不到為什麼有效。
Many doctors were insulted. A gentleman's hands, they said, are clean.=很多醫生覺得受辱。他們說，紳士的手是乾淨的。
He lost his job, and he died in 1865, almost forgotten.=他丟了工作，1865 年去世，差不多被人遺忘。`, `
A few years later, science caught up with him.=幾年之後，科學終於追上了他。
Today his order hangs on the wall of every hospital in the world.=今天，他的命令掛在全世界每家醫院的牆上。
It is only four words long.=只有四個英文字。`],
    q: [['第一個病房為什麼多人死？', '醫生的手帶來病菌', '食物不好', '牀太少'], ['Semmelweis 叫醫生做什麼？', '洗手', '回家休息', '買新刀'], ['為什麼很多醫生不聽他的？', '他解釋不到原因，他們又覺得受辱', '沒有水', '他太老了']] },

  /* ───── 第十四版：第十程「各行各業」嘅書 ───── */
  { id: 'b27', lv: 1, en: 'The Night Guard', zh: '夜更保安員', c: 'wine', em: 'sleeper', p: [`
Otto is a night guard at the art museum.=Otto 是藝術館的夜更保安員。
He walks from room to room with a small light.=他拿着小電筒，走過一個又一個房間。
It is a long job, and his feet hurt.=這份工作很長，他的腳很痛。`, `
In Room 7 there is a beautiful old chair.=七號房有一張漂亮的舊椅子。
There is a rope around it. A sign says: Do not sit.=椅子四周有圍繩。牌子寫着：請勿坐下。
Otto looks left. He looks right. Nobody.=Otto 看看左邊，看看右邊。沒有人。`, `
"Only one minute," he says.=「只坐一分鐘。」他說。
The chair is very soft.=椅子很軟。
When he opens his eyes, the sun is up.=他張開眼睛時，太陽已經出來了。`, `
There are twenty people in the room, and they are all looking at him.=房間裏有二十個人，全部望着他。
"Look at the hands!" says a woman. "They look so real."=「看那雙手！」一個女人說，「看來真的一樣。」
Otto does not move. He does not even breathe.=Otto 一動也不動，連呼吸也停了。`, `
At noon the room is empty, and he runs.=到了中午，房間沒有人，他拔腿就跑。
The next day there is a letter from the director.=第二天，館長寄來一封信。
"Everyone loved the sleeping man," it says. "Where did he go?"=信上寫着：「大家都很喜歡那個睡着的男人。他去了哪裏？」`],
    q: [['Otto 為什麼坐下？', '腳很痛', '想畫畫', '等人'], ['早上的客人以為 Otto 是什麼？', '一件藝術品', '館長', '小偷'], ['館長知道那個男人是 Otto 嗎？', '不知道', '知道，很生氣', '知道，還拍了照']] },

  { id: 'b28', lv: 1, en: 'The Smallest Rocket', zh: '最小的火箭', c: 'blue', em: 'brocket', p: [`
Mia made a rocket from an old bottle.=Mia 用一個舊瓶子做了一枚火箭。
She put in water. She pushed in air.=她倒進水，再打進空氣。
"Three, two, one," said Grandpa.=「三、二、一。」公公說。`, `
It went up with a loud noise. It went over the tree.=它呼一聲升上去，飛過了那棵樹。
Then it went the wrong way.=然後它飛錯了方向。
It came down in Mr Hale's garden.=它落在 Hale 先生的花園裏。`, `
Mr Hale never smiled. He never gave back footballs.=Hale 先生從來不笑，也從來不把足球還給人。
"I will make another one," said Mia.=「我再做一個吧。」Mia 說。
But that night she could not sleep.=不過那晚她睡不着。`, `
In the morning there was a box at the door.=早上，門口有一個盒子。
The rocket was inside. It had three new wings.=火箭在裏面，多了三隻新翅膀。
There was a card, too, with a drawing and a lot of numbers.=還有一張卡，上面有一幅圖和很多數字。`, `
"It needs less water," said the card. "I built big ones for thirty years."=卡上寫着：「水要少一點。大的那種，我造了三十年。」
Mia looked over the wall. Mr Hale was looking at the sky.=Mia 望過圍牆。Hale 先生正望着天空。
"Three," he said. "Two."=「三，」他說，「二。」`],
    q: [['火箭落在哪裏？', 'Hale 先生的花園', '樹上', '公公的車上'], ['盒子裏的火箭有什麼不同？', '多了三隻新翅膀', '變成紅色', '沒有了水'], ['Hale 先生以前做什麼？', '造真的火箭', '賣瓶子', '踢足球']] },

  { id: 'g1', lv: 2, ch: 1, sr: 'signal', en: 'Night Shift', zh: '夜更', c: 'navy', em: 'dish', p: [`
Iris Cole worked at the big telescope on Harrow Hill, from ten at night until six.=Iris Cole 在哈羅山的大望遠鏡工作，由晚上十點到早上六點。
It did not take pictures. It listened.=它不是用來拍照，是用來聽的。
In nine years, it had never heard anything that surprised her.=九年來，它從來沒有聽到令她意外的東西。`, `
Stars make noise, but they never repeat themselves.=星星會發出聲音，但是從來不重複。
At 3.12 on a cold Tuesday, a line jumped on her screen.=一個寒冷的星期二，凌晨三點十二分，屏幕上的線跳了一下。
Three long, two short. Three long, two short.=三長，兩短。三長，兩短。`, `
Then it stopped.=然後就停了。
Iris checked the cables. She checked the clock. She checked her coffee.=Iris 檢查電線，檢查時鐘，連咖啡也檢查了。
"It must have been a plane," she said to the empty room.=「一定是飛機。」她對着空房間說。`, `
The next night she sat with a pen in her hand.=第二晚，她手裏拿着筆坐着等。
At 3.12 the line jumped again.=三點十二分，那條線又跳了。
Three long, two short. Three long, two short.=三長，兩短。三長，兩短。`],
    q: [['那個望遠鏡用來做什麼？', '聽太空的聲音', '拍星星的照片', '看天氣'], ['那個訊號為什麼不像星星？', '它會重複', '它太亮', '它很大聲'], ['第二晚發生了什麼事？', '同一時間，訊號又來了', '訊號消失了', '電線壞了']] },

  { id: 'g2', lv: 2, ch: 2, sr: 'signal', en: 'Tell Nobody', zh: '不要說出去', c: 'navy', em: 'dish', p: [`
Dr Finn, the director, read her notes twice.=館長 Finn 博士把她的筆記看了兩次。
"Tell nobody," he said. "Not your mother. Not your cat."=「不要告訴任何人，」他說，「媽媽不行，貓也不行。」
By Friday, eleven people knew.=到了星期五，已經有十一個人知道。`, `
They made a list of everything it could be.=他們把所有可能都列出來。
It was not a plane, because no plane is that regular.=不是飛機，因為沒有飛機那麼準時。
It was not a satellite, because satellites move. It was not the kitchen oven. They checked.=不是衛星，因為衛星會移動。也不是廚房的焗爐，他們查過了。`, `
"So it might really be..." said the youngest one. He pointed at the ceiling.=「那麼說不定真的是……」最年輕的那個說，手指着天花板。
Nobody laughed.=沒有人笑。`, `
On Saturday night, Iris did one simple thing.=星期六晚上，Iris 做了一件簡單的事。
She turned the telescope away, to an empty part of the sky.=她把望遠鏡轉開，對着天空中空無一物的一角。
At 3.12 the signal came again, just as strong.=三點十二分，訊號又來了，一樣強。
It was not coming from the stars. It was coming from the valley.=它不是來自星星，是來自山谷。`],
    q: [['為什麼不是衛星？', '衛星會移動', '衛星太貴', '衛星只在白天出現'], ['Iris 做了什麼來測試？', '把望遠鏡轉開', '關掉電源', '打電話給警察'], ['她發現了什麼？', '訊號來自山谷', '訊號來自月球', '訊號是假的']] },

  { id: 'g3', lv: 2, ch: 3, sr: 'signal', en: 'Two Numbers', zh: '兩個數字', c: 'navy', em: 'dish', p: [`
"Three long, two short," Iris said to the old man in the library. "What does it mean?"=「三長兩短，」Iris 問圖書館的老人，「是什麼意思？」
"In Morse code, that is the number eight," he said.=「在摩斯密碼裏，那是數字八。」他說。
"So somebody is sending eight, eight."=「即是有人在發八、八。」`, `
He took down a thin book from the days of ship radio.=他拿下一本薄薄的書，是船用無線電時代的。
Operators were in a hurry, so they used numbers for things they said often.=發報員趕時間，常說的話就用數字代替。
Seventy-three meant "best wishes".=七十三是「祝好」。`, `
Iris put her finger on the next line.=Iris 的手指落在下一行。
Eighty-eight meant "love and kisses".=八十八是「愛你，吻你」。
She read it three times.=她看了三次。`, `
There was only one house in the valley with a wire on the roof.=山谷裏只有一間屋，屋頂拉着一條電線。
It belonged to a Mr Aldous, who was eighty-four and lived alone.=屋主是 Aldous 先生，八十四歲，一個人住。
His light was on. It was ten past three in the morning.=他的燈亮着。那時是凌晨三點十分。`],
    q: [['三長兩短在摩斯密碼是什麼？', '數字八', '字母 S', '求救'], ['「88」是什麼意思？', '愛你，吻你', '祝好', '快點回家'], ['誰很可能在發訊號？', 'Aldous 先生', '圖書館的老人', 'Finn 博士']] },

  { id: 'g4', lv: 2, ch: 4, sr: 'signal', en: 'The Answer', zh: '回覆', c: 'navy', em: 'dish', p: [`
He was not surprised to see her. He made tea for two.=他見到她並不意外，還泡了兩杯茶。
"My wife worked on the ships," he said. "I worked on the land."=「我太太在船上做發報員，」他說，「我在陸上。」
"Every night, at the end of her shift, I sent her that. She always sent it back."=「每晚她下班時，我就發這個給她。她總是發回給我。」`, `
"When did she stop?" asked Iris.=「她什麼時候停的？」Iris 問。
"In April," he said.=「四月。」他說。
The clock on the wall said 3.12. He put his hand on the key.=牆上的鐘指着三點十二分。他把手放在電鍵上。`, `
There was a rule: no radios near the telescope. Iris had signed it herself.=有一條規定：望遠鏡附近不准用無線電。Iris 親手簽過名。
"You will have to stop," she said. "But I have an idea."=「你一定要停，」她說，「不過我有個主意。」
The big dish could only listen. The small one beside it could speak.=大的那個只能聽，旁邊小的那個可以說話。`, `
On Sunday they let him sit in Dr Finn's chair.=星期日，他們讓他坐在 Finn 博士的椅子上。
Three long, two short. Three long, two short.=三長，兩短。三長，兩短。
"How far will it go?" he asked.=「它會去到多遠？」他問。
"It passed the moon before you finished asking," said Iris. "It will never stop."=「你還未問完，它已經過了月球，」Iris 說，「它永遠不會停。」`],
    q: [['Aldous 先生每晚發訊號給誰？', '太太', '女兒', 'Iris'], ['太太為什麼不再回覆？', '她四月去世了', '她上了船', '電鍵壞了'], ['最後 Iris 怎樣幫他？', '把訊息發到太空', '買新的無線電', '叫他忘記']] },

  { id: 'd27', lv: 3, en: 'The Net', zh: '那張網', c: 'red', em: 'ggb', p: [`
In the 1930s, everybody knew the rule about bridges.=1930 年代，人人都知道造橋的規矩。
For every million dollars you spend, one man will die.=每花一百萬元，就會死一個人。
The Golden Gate Bridge in San Francisco was going to cost thirty-five million.=三藩市的金門大橋，預算是三千五百萬。`, `
The chief engineer, Joseph Strauss, did not like the rule.=總工程師 Joseph Strauss 不喜歡這條規矩。
He made the men wear hard hats, which was new.=他要求工人戴安全帽，這在當時是新事。
Then he bought something most builders had never seen on a bridge: an enormous net.=然後他買了一樣大部分工人都沒有在橋上見過的東西：一張巨大的網。`, `
It hung under the road, from one side to the other, like a net under a circus.=它掛在橋面下，由一端到另一端，像馬戲團的安全網。
It cost about 130,000 dollars. Some people said it was a waste.=它花了大約十三萬元。有些人說是浪費。
Then a man fell. The net caught him.=然後有一個人掉下去，網接住了他。`, `
It caught another, and another. In the end it caught nineteen.=它又接住一個，再接住一個。最後，它接住了十九個人。
The nineteen started a club. They called it the Halfway to Hell Club.=那十九個人組成了一個會，叫「半路下地獄會」。`, `
But the net was not magic.=不過，那張網並不是魔法。
On 17 February 1937, a platform broke loose with twelve men on it. It was far too heavy.=1937 年 2 月 17 日，一個工作平台鬆脫，上面有十二個人。它實在太重了。
It tore through the net. Ten of them died.=它撕破了網，其中十人死去。`, `
Three months later, the bridge opened, and people walked across it all day.=三個月後，大橋通車，人們整天在上面走來走去。
Eleven men had died, not thirty-five.=死了十一個人，不是三十五個。
Today, workers all over the world hang nets, and nobody calls them a waste.=今天，全世界的工地都會掛網，再沒有人說是浪費。
Look up the next time you pass one.=下次經過工地，抬頭看一看。`],
    q: [['「規矩」說的是什麼？', '每花一百萬，就會死一個人', '工人要戴帽', '橋要漆成紅色'], ['網一共救了多少人？', '十九個', '十一個', '三十五個'], ['作者想說什麼？', '保護人命，從來不是浪費', '網沒有用', '橋太貴了']] },

  { id: 'd28', lv: 3, en: 'Seagull', zh: '海鷗', c: 'teal', em: 'gull', p: [`
Valentina Tereshkova worked in a textile factory in Russia.=Valentina Tereshkova 在俄羅斯一家紡織廠工作。
At the weekend she jumped out of planes.=到了週末，她就從飛機跳下來。
It was only a hobby, and she did not tell her family about it.=那只是興趣，她沒有告訴家人。`, `
In 1962, the Soviet space programme was looking for women who could use a parachute.=1962 年，蘇聯的太空計劃正在找懂得跳傘的女性。
Early spacecraft did not land softly. You had to jump out before they hit the ground.=早期的太空船不會輕輕着陸，着地之前，你要自己跳出來。
The factory worker was chosen.=那個工廠女工被選中了。`, `
On 16 June 1963, she sat alone on top of a rocket. She was twenty-six.=1963 年 6 月 16 日，她獨自坐在火箭頂上。她二十六歲。
"Hey, sky! Take off your hat," she is said to have shouted. "I'm coming!"=據說她大喊：「喂，天空！脫帽吧，我來了！」
Her name on the radio was Chaika, which means seagull.=她在無線電上的代號叫 Chaika，意思是「海鷗」。`, `
She was the first woman in space. She soon noticed that something was wrong.=她是第一個上太空的女性。很快，她發現有點不對勁。
The ship was set to climb higher, not to come home.=太空船的程式設定是越升越高，不是回家。
She reported it, and new numbers were sent up.=她報告了，地面送上新的數據。
She was asked to keep it a secret. She kept it for more than thirty years.=他們要求她保密。她守了三十多年。`, `
She flew around the Earth 48 times in almost three days.=她在差不多三天裏，繞了地球四十八圈。
They had packed her toothpaste, but no toothbrush.=他們替她帶了牙膏，卻忘了牙刷。`, `
Then she fell out of the sky under a parachute, and nearly landed in a lake.=然後她掛着降落傘由天上落下，差一點掉進湖裏。
People ran to her from the fields. They invited her to dinner, and she said yes.=田裏的人跑過來，請她吃晚飯，她答應了。
She had a purple nose, and she had just flown farther than anyone in the village could imagine.=她的鼻子撞得發紫，而她剛剛飛過的距離，村裏沒有人想像得到。`],
    q: [['她為什麼被選中？', '她懂得跳傘', '她是機師', '她住在火箭旁邊'], ['太空船有什麼問題？', '會越升越高，回不了家', '沒有食物', '太重'], ['「海鷗」是什麼？', '她在無線電上的代號', '火箭的名字', '她養的鳥']] },

  /* ───── 第十五版：第十一程「看穿」嘅書 ───── */
  { id: 'b29', lv: 1, en: "The Emperor's New Clothes", zh: '國王的新衣', c: 'plum', em: 'robe', p: [`
An emperor loved clothes more than anything.=有一個皇帝，最愛的就是衣服。
One day two men came to his door.=有一天，兩個男人來到他門前。
"We make magic cloth," they said. "Stupid people cannot see it."=「我們會織魔法布，」他們說，「愚蠢的人看不見它。」`, `
They sat at a table with nothing on it.=他們坐在一張空桌子前。
They cut the air. They sewed the air.=他們剪空氣，縫空氣。
The emperor looked. He saw nothing.=皇帝看了看，什麼也看不見。`, `
"Oh no," he thought. "Am I stupid?"=「糟了，」他想，「我是不是很蠢？」
So he smiled and said, "It is beautiful!"=於是他微笑着說：「真漂亮！」
Everyone in the palace said the same thing.=皇宮裏人人都這樣說。`, `
Then he walked down the street in his new clothes.=然後，他穿着新衣走到街上。
Nobody said a word. Nobody wanted to look stupid.=沒有人說話。沒有人想看來很蠢。`, `
A little boy laughed. "But he has nothing on!"=一個小男孩笑了。「但是他什麼都沒有穿！」
One person said it again. Then ten. Then all of them.=一個人跟着說，然後十個人，然後所有人。
The emperor was cold. But he kept walking, with his nose in the air.=皇帝很冷，可是他繼續走，昂着頭走。`],
    q: [['桌子上有什麼？', '什麼都沒有', '魔法布', '新衣服'], ['皇帝為什麼說「真漂亮」？', '怕別人說他蠢', '真的很喜歡', '想買更多'], ['誰說出真相？', '一個小男孩', '皇帝', '那兩個男人']] },

  { id: 'b30', lv: 1, en: "Grandpa's Only Joke", zh: '爺爺唯一的笑話', c: 'ochre', em: 'balloon', p: [`
Grandpa knows one joke.=爺爺只懂一個笑話。
He tells it every Sunday.=他每個星期日都說。
"What goes up and never comes down?" he asks.=「什麼東西只升不跌？」他問。`, `
"Your age," we all say.=「你的年紀。」我們一起答。
He laughs and laughs. We do not.=他笑個不停。我們沒有笑。
"It is still good," he says.=「還是很好笑。」他說。`, `
In March, Grandpa was ill. He was in hospital for two weeks.=三月，爺爺病了，在醫院住了兩星期。
On Sunday the house was very quiet.=星期日，家裏很安靜。
Nobody asked the question.=沒有人問那條問題。`, `
I went to see him. He looked small in the big bed.=我去看他。他在大牀上，看來很小。
"Grandpa," I said, "what goes up and never comes down?"=「爺爺，」我說，「什麼東西只升不跌？」
He opened one eye. "I do not know," he said. "What?"=他張開一隻眼。「我不知道，」他說，「是什麼？」`, `
"Your age!"=「你的年紀！」
The man in the next bed laughed. The nurse laughed, too.=隔壁牀的男人笑了，護士也笑了。
Grandpa smiled at me. "See?" he said. "It is still good."=爺爺對我微笑。「看吧？」他說，「還是很好笑。」`],
    q: [['笑話的答案是什麼？', '你的年紀', '氣球', '飛機'], ['家裏為什麼很安靜？', '爺爺在醫院', '大家都睡了', '電視壞了'], ['爺爺真的不知道答案嗎？', '他知道，是裝作不知道', '他真的忘了', '他沒有聽見']] },

  { id: 'v1', lv: 2, ch: 1, sr: 'stars', en: 'Perfect', zh: '完美', c: 'navy', em: 'fivestar', p: [`
Tess read hotel reviews all day. It was her job to find the fake ones.=Tess 整天讀酒店評語。她的工作，就是找出假的。
Most of them were easy to spot.=大部分都很容易認出來。
Real people complain about pillows.=真的客人會投訴枕頭。`, `
Then she found the Hotel Miramar, 14 Palm Street.=然後她找到棕櫚街十四號的 Miramar 酒店。
It had 312 reviews, and every one had five stars.=它有三百一十二則評語，每一則都是五星。
"Simply wonderful!" said the first. "Simply wonderful!" said the ninth.=「簡直太棒了！」第一則說。「簡直太棒了！」第九則說。`, `
Nobody mentioned the breakfast. Nobody mentioned the stairs.=沒有人提過早餐，沒有人提過樓梯。
No hotel is that perfect.=沒有一家酒店這麼完美。`, `
Tess kept reading until her tea was cold.=Tess 一直讀，讀到茶也涼了。
At the very bottom there was one more review, with only one star.=在最底，還有一則評語，只有一顆星。
It said: "There is no hotel."=上面寫着：「根本沒有酒店。」`],
    q: [['Tess 的工作是什麼？', '找出假評語', '清潔酒店', '訂機票'], ['為什麼她覺得那家酒店可疑？', '每則評語都一樣好', '價錢太貴', '沒有人評過'], ['一星評語說什麼？', '根本沒有酒店', '早餐太冷', '樓梯太多']] },

  { id: 'v2', lv: 2, ch: 2, sr: 'stars', en: '14 Palm Street', zh: '棕櫚街十四號', c: 'navy', em: 'suitcase', p: [`
On Saturday Tess took a bus to Palm Street.=星期六，Tess 坐巴士去棕櫚街。
Number 12 was a shoe shop. Number 16 was a bank.=十二號是鞋店，十六號是銀行。
Number 14 turned out to be a laundry.=十四號原來是一家洗衣店。`, `
Behind the counter stood a tiny old woman with white hair.=櫃枱後面站着一個矮小的白髮老婆婆。
"Let me guess," she said. "You are looking for the hotel."=「讓我猜猜，」她說，「你在找那家酒店。」
"Do many people ask?"=「很多人來問嗎？」`, `
"Two or three a week. They come with suitcases and tired children.=「一星期兩三個。他們拖着行李箱，帶着疲倦的孩子。
They have already paid. I make them soup. What else can I do?"=他們早就付了錢。我給他們煮湯。我還能做什麼？」`, `
She pointed at a photo on Tess's phone, the hotel with the blue sea behind it.=她指着 Tess 電話上的照片，酒店後面是藍色的海。
"We are forty kilometres from the sea," she said.=「我們離海有四十公里。」她說。`],
    q: [['十四號其實是什麼？', '洗衣店', '酒店', '銀行'], ['來找酒店的人有什麼麻煩？', '已經付了錢', '行李不見了', '走錯了城市'], ['照片有什麼不對？', '那裏根本沒有海', '海是綠色的', '酒店太小']] },

  { id: 'v3', lv: 2, ch: 3, sr: 'stars', en: 'Two Dollars Each', zh: '每則兩元', c: 'navy', em: 'laptop', p: [`
All 312 reviews came from the same place: a small internet cafe near the station.=三百一十二則評語都來自同一個地方：車站附近的小網吧。
In the corner sat a boy of about nineteen, typing very fast.=角落裏坐着一個十九歲左右的男孩，打字很快。
On his screen were the words "Simply wonderful!"=他的屏幕上有幾個字：「簡直太棒了！」`, `
"How much do they pay you?" asked Tess.=「他們給你多少錢？」Tess 問。
He went red. "Two dollars each. It's only words."=他臉紅了。「每則兩元。只是幾個字而已。」
"Have you ever seen the hotel?"=「你見過那家酒店嗎？」`, `
"No. A man sends me the names. I have never met him."=「沒有。有個男人把名字傳給我，我從來沒有見過他。」
Tess put her phone on the table. It was a photo of a family in a laundry, eating soup.=Tess 把電話放在桌上。照片裏，一家人在洗衣店裏喝湯。
The youngest child was asleep on a suitcase.=最小的孩子在行李箱上睡着了。`, `
The boy looked at it for a long time.=男孩看了很久。
"What do you need?" he said.=「你需要什麼？」他說。`],
    q: [['男孩的工作是什麼？', '寫假評語', '管理酒店', '修理電腦'], ['照片裏的人是誰？', '被騙的客人', '男孩的家人', '酒店老闆'], ['男孩最後怎樣？', '願意幫忙', '跑走了', '繼續打字']] },

  { id: 'v4', lv: 2, ch: 4, sr: 'stars', en: 'Four Stars', zh: '四顆星', c: 'navy', em: 'soup', p: [`
The boy gave Tess every message the man had ever sent.=男孩把那個人傳過的訊息，全部交給 Tess。
Having read them all, the police knocked on a door in another city.=警察讀完之後，敲響了另一個城市的一道門。
By Friday the Hotel Miramar had disappeared from every website.=到了星期五，Miramar 酒店在所有網站上消失了。`, `
But people had already paid, and they still came.=但是有人早就付了錢，他們還是來了。
So the old woman opened the two rooms above the laundry.=於是老婆婆打開洗衣店樓上的兩個房間。
The boy painted the walls. He would not take any money for it.=男孩替她油牆，一分錢也不肯收。`, `
In June a new hotel appeared on Tess's screen: The Laundry Rooms, 14 Palm Street.=六月，Tess 的屏幕上出現了一家新酒店：棕櫚街十四號，「洗衣店客房」。
It had one review. She could not help smiling.=它有一則評語。她忍不住笑了。`, `
"The bed is hard. The stairs are steep. The soup is wonderful, and so is the owner.=「牀很硬，樓梯很斜。湯很棒，老闆娘也很棒。
Everything in the photos is really there.=照片裏的一切，都真的在那裏。
Four stars."=四顆星。」`],
    q: [['老婆婆做了什麼？', '把樓上變成客房', '關掉洗衣店', '搬到海邊'], ['男孩怎樣補償？', '免費替她油牆', '寫更多評語', '還錢給客人'], ['Tess 為什麼相信這則評語？', '好壞都有寫', '它有五顆星', '是男孩寫的']] },

  { id: 'd29', lv: 3, en: 'Seventy-Two Days', zh: '七十二日', c: 'forest', em: 'globebag', p: [`
In 1873 a French writer sent a man around the world in eighty days, on paper.=1873 年，一位法國作家讓一個男人在八十日內環遊世界，只是在紙上。
Sixteen years later, a New York reporter called Nellie Bly wondered whether it could be done faster.=十六年後，紐約記者 Nellie Bly 想知道，能不能更快。
Her newspaper thought that a man should go. A woman, they said, would need too many bags.=她的報館覺得應該派男人去。他們說，女人要帶太多行李。`, `
On 14 November 1889, she got on a ship with one small bag and the dress she was wearing.=1889 年 11 月 14 日，她帶着一個小袋、穿着一條裙，上了船。
In France she made time for tea with Jules Verne, the writer who had started it all.=在法國，她抽空拜訪了 Jules Verne，一切就由這位作家開始。`, `
She crossed Italy, Egypt and Ceylon by train and by ship.=她坐火車、坐船，經過意大利、埃及和錫蘭。
In Singapore she bought a monkey, which had to travel home with her.=在新加坡，她買了一隻猴子，只好帶着牠一起回家。
Only in Hong Kong did she learn that she was in a race.=到了香港，她才知道自己在比賽。`, `
Another magazine had sent another woman, Elizabeth Bisland, the opposite way round the world.=另一本雜誌派了另一個女人 Elizabeth Bisland，由相反方向環遊世界。
"I would not race," said Bly. And she went on as fast as she could.=「我不會跟人比賽。」Bly 說。然後她繼續走，要多快有多快。`, `
Storms on the Pacific cost her two days.=太平洋的風暴，令她慢了兩日。
In San Francisco a special train was waiting, with nothing but one passenger to carry.=在三藩市，一列專車在等她，全車只載她一個乘客。
Crowds came to the stations just to see it go by.=一羣羣人走到車站，只為看它駛過。`, `
She stepped off in New Jersey on 25 January 1890.=1890 年 1 月 25 日，她在新澤西下車。
Seventy-two days, six hours and eleven minutes. The man on paper had lost.=七十二日六小時十一分鐘。紙上的那個男人輸了。
Bisland came home four and a half days later, and also beat the book.=Bisland 遲了四日半到家，同樣打敗了那本書。`],
    q: [['報館為什麼不想派她去？', '以為女人行李太多', '她不會寫文章', '她怕坐船'], ['她在香港知道了什麼？', '有另一個女人在比賽', '火車壞了', '猴子走失了'], ['「紙上的男人輸了」是什麼意思？', '她比小說主角更快', '作家很生氣', '報紙寫錯了']] },

  { id: 'd30', lv: 3, en: 'The Open Window', zh: '打開的窗', c: 'wine', em: 'frwindow', p: [`
Mr Nuttel had come to the country to rest his nerves.=Nuttel 先生到鄉下，是為了休養神經。
He knew nobody, so his sister had given him letters to some of her neighbours.=他誰也不認識，所以姐姐給他寫了幾封介紹信。
"My aunt will be down soon," said a girl of fifteen. "Until then, you must put up with me."=「我姑媽快下來了，」一個十五歲的女孩說，「在那之前，你要忍耐一下我。」`, `
"Do you know anything about my aunt?" asked the girl.=「你認識我姑媽嗎？」女孩問。
"Only her name," he said.=「只知道她的名字。」他說。
She looked at the tall window. It was wide open, although it was October.=她看着那扇高窗。雖然已經十月，它還是大大打開着。`, `
"Three years ago today, her husband and her two brothers went out through that window to shoot birds.=「三年前的今天，她丈夫和兩個弟弟從那扇窗走出去打鳥。
They never came back. The wet ground took them, and the little brown dog.=他們再也沒有回來。沼澤把他們吞掉，還有那隻啡色小狗。
Poor aunt thinks they will walk in again one day. That is why the window is open."=可憐的姑媽以為他們有一天會再走進來。所以那扇窗一直打開着。」`, `
The aunt came in, smiling.=姑媽微笑着走進來。
"I hope you don't mind the window," she said. "My husband and brothers will be home soon."=「希望你不介意那扇窗，」她說，「我丈夫和弟弟快回來了。」
Mr Nuttel turned cold.=Nuttel 先生全身發冷。`, `
"Here they are at last!" she cried.=「他們終於回來了！」她喊道。
Across the grass came three figures with guns, and a tired brown dog behind them.=三個拿着槍的人影走過草地，後面跟着一隻疲倦的啡色小狗。
Mr Nuttel took his hat and ran. He did not stop at the gate.=Nuttel 先生抓起帽子就跑，到了大門也沒有停。`, `
"What a strange man," said the aunt. "He left without a word."=「真奇怪的人，」姑媽說，「一句話也沒說就走了。」
"I expect it was the dog," said the girl calmly. "He told me he was once chased by wild dogs, and spent a night in a new grave."=「我想是因為那隻狗，」女孩平靜地說，「他說過曾經被野狗追趕，在一個新挖的墓穴裏過了一夜。」
She was very good at stories.=她非常會說故事。`],
    q: [['那三個男人真的死了嗎？', '沒有，是女孩編的', '死了，是鬼魂', '死了三年'], ['Nuttel 先生為什麼逃走？', '以為見到鬼', '怕狗', '趕火車'], ['最後一句想說什麼？', '女孩又在說謊', '女孩想當作家', '女孩說了真話']] },

  /* ───── 第十六版：第十二程「走出去」嘅書 ───── */
  { id: 'b31', lv: 1, en: 'The Red Suitcase', zh: '紅色行李箱', c: 'red', em: 'dressbag', p: [`
I came home from a trip.=我旅行回來。
I opened my red suitcase.=我打開我的紅色行李箱。
There was a wedding dress inside.=裏面有一條婚紗。`, `
I am sixty-two. I drive a bus.=我六十二歲，是巴士司機。
It was not my dress. It was not my suitcase.=那不是我的裙，也不是我的行李箱。`, `
Somewhere, a bride was opening hers.=在某個地方，一個新娘也正在打開她的那個。
She was looking at my socks.=她看着我的襪子。
I called the airport. Nobody answered.=我打電話去機場，沒有人接。`, `
There was a card in the dress.=婚紗裏有一張卡。
It said: "Lily and Sam, today, two o'clock, St Mary's."=上面寫着：「Lily 和 Sam，今天兩點，聖瑪利教堂。」
It was one fifteen. So I took the bus. I took my bus.=那時一點十五分。於是我坐巴士去——開我的巴士去。`, `
Twenty people were on it. Nobody said no.=車上有二十個人，沒有人反對。
We were there at five to two.=一點五十五分，我們到了。
Lily got married in white. She was also wearing one of my socks.=Lily 穿着白色婚紗結婚，還穿着我其中一隻襪子。`],
    q: [['行李箱裏有什麼？', '一條婚紗', '一雙襪子', '一輛巴士'], ['「I」做什麼工作？', '開巴士', '賣婚紗', '在機場工作'], ['為什麼裏面不是自己的東西？', '兩個行李箱拿錯了', '有人偷了', '太太放進去的']] },

  { id: 'b32', lv: 1, en: 'The Dog Who Did Not Listen', zh: '不聽話的狗', c: 'blue', em: 'dogear', p: [`
We took an old dog home. His name was Bruno.=我們帶了一隻老狗回家，牠叫 Bruno。
"He is a good dog," they told us. "He knows everything."=「牠是好狗，」他們說，「牠什麼都懂。」`, `
"Sit," I said. Bruno looked at me.=「坐。」我說。Bruno 看着我。
"Come here," said my son. Bruno looked at the wall.=「過來。」兒子說。Bruno 看着牆。
"He cannot hear," said my husband.=「牠聽不見。」丈夫說。`, `
One morning a woman walked past our gate with bread.=一天早上，一個女人拿着麵包走過我們的閘口。
Bruno ran to her. She was afraid.=Bruno 跑向她。她很害怕。
She shouted one word, and Bruno sat down.=她大叫了一個字，Bruno 就坐下了。`, `
"What did you say?" I asked.=「你說了什麼？」我問。
"I said 'assis'," she said. "It is French for 'sit'."=「我說 assis，」她說，「是法語的『坐下』。」
Bruno was looking at her with love.=Bruno 深情地看着她。`, `
Now there is a list on our fridge. It has ten French words on it.=現在我們的冰箱上有一張清單，寫着十個法文字。
My son can say them all. So can I.=兒子全部會說，我也會。
The old dog did not learn a new language. We did.=老狗沒有學新的語言。是我們學了。`],
    q: [['丈夫以為 Bruno 怎樣？', '聽不見', '很聰明', '肚子餓'], ['Bruno 為什麼不聽話？', '牠只懂法語', '牠太老', '牠不喜歡他們'], ['最後是誰學了新語言？', '這家人', 'Bruno', '賣麵包的人']] },

  { id: 'e1', lv: 2, ch: 1, sr: 'van', en: 'The Van', zh: '那輛貨車', c: 'ochre', em: 'soupvan', p: [`
Nora's uncle left her three things: a yellow van, a big spoon and a letter.=Nora 的叔叔留給她三樣東西：一輛黃色貨車、一隻大湯匙，和一封信。
"Take her to the sea at Carrick," the letter said. "Do not use the motorway. Joe."=「把她開到 Carrick 的海邊，」信上說，「不要走公路。Joe。」`, `
Nora had never driven anything bigger than a small red car.=Nora 只開過小小的紅色車，沒開過更大的。
The van was older than she was.=這輛貨車比她還老。
On its side, in white letters, it said SOUP.=車身有白色的字：SOUP（湯）。`, `
She turned the key. Nothing happened.=她轉動車匙，沒有反應。
She turned it again, and said a word her mother would not like.=她再轉一次，說了一個媽媽不會喜歡的字。
The engine woke up. So did the radio, and it was singing.=引擎醒了，收音機也醒了，還在唱歌。`, `
She had ten days of holiday and no plans.=她有十天假期，沒有計劃。
"Fine," she told the van. "But I choose the music."=「好吧，」她對貨車說，「不過音樂由我選。」
They had gone about a hundred metres when somebody in the back sneezed.=他們才開了大約一百米，後面有人打了個噴嚏。`],
    q: [['信上叫 Nora 怎樣做？', '開車去海邊', '賣掉貨車', '學煮湯'], ['貨車以前用來做什麼？', '賣湯', '搬家', '送信'], ['最後發生什麼事？', '車後面有人打噴嚏', '車壞了', '她撞了車']] },

  { id: 'e2', lv: 2, ch: 2, sr: 'van', en: 'The Third Exit', zh: '第三個出口', c: 'ochre', em: 'soupvan', p: [`
It was a dog. It was large and grey, and it was lying on a sack of onions.=是一隻狗，又大又灰，躺在一袋洋蔥上。
The tag on its neck said: "SALT. If found, feed."=頸上的牌寫着：「SALT。如果找到牠，請餵牠。」`, `
At the first roundabout Nora did not know which way to go.=到了第一個迴旋處，Nora 不知道走哪邊。
She went round once. She went round twice.=她轉了一圈，又轉了兩圈。
Each time they passed the third exit, Salt barked.=每次經過第三個出口，Salt 就吠。`, `
"You are a dog," said Nora. "You cannot read a map."=「你是狗，」Nora 說，「你不會看地圖。」
On the fifth time round, she took the third exit.=轉到第五圈，她走了第三個出口。`, `
The road got smaller and smaller, until there was grass in the middle of it.=路越來越窄，最後路中間長了草。
It ended at a farmhouse. An old man was standing at the gate with an empty bowl.=路的盡頭是一間農舍，一個老人站在閘口，拿着一隻空碗。
"You are late," he said. "Joe always comes on the first Tuesday."=「你遲到了，」他說，「Joe 總是在第一個星期二來。」`],
    q: [['打噴嚏的是誰？', '一隻大灰狗', '一個老人', '叔叔 Joe'], ['Nora 怎樣選路？', '聽狗吠', '看地圖', '問警察'], ['老人在等什麼？', '等 Joe 送湯來', '等巴士', '等狗回家']] },

  { id: 'e3', lv: 2, ch: 3, sr: 'van', en: 'The First Tuesday', zh: '第一個星期二', c: 'ochre', em: 'soupvan', p: [`
There was a list inside the cupboard door of the van.=貨車的櫃門裏面有一張清單。
It had nine names on it, and next to each name, a few words.=上面有九個名字，每個名字旁邊有幾個字。
"Mr Fell: no salt. Mrs Dunn: no onions. Tom: no advice."=「Fell 先生：不要鹽。Dunn 太太：不要洋蔥。Tom：不要勸他。」`, `
For thirty years Joe had driven this road on the first Tuesday of every month.=三十年來，每個月第一個星期二，Joe 都開車走這條路。
Nine people lived alone along it. He brought them soup, and he stayed until the bowl was empty.=沿路有九個獨居的人。他送湯去，等他們喝完才走。`, `
"Joe died in March," Nora told the old man.=「Joe 三月離世了。」Nora 告訴老人。
Mr Fell looked at the van for a long time.=Fell 先生看着貨車，看了很久。
"I can't cook," said Nora. "I am sorry."=「我不會煮湯，」Nora 說，「對不起。」`, `
"I can," said Mr Fell. "He taught me, in case."=「我會，」Fell 先生說，「他教過我，以防萬一。」
He got into the van and picked up the big spoon.=他上了貨車，拿起那隻大湯匙。
"Chop," he said, and gave her an onion.=「切吧。」他說，遞給她一個洋蔥。`],
    q: [['清單上是什麼人？', '九個獨居的人', '九個廚師', '九隻狗'], ['Joe 三十年來做什麼？', '每月送湯給他們', '賣洋蔥', '教人開車'], ['誰會煮湯？', 'Fell 先生', 'Nora', 'Tom']] },

  { id: 'e4', lv: 2, ch: 4, sr: 'van', en: 'Carrick', zh: '海邊', c: 'ochre', em: 'soupvan', p: [`
It took nine days, because nobody wanted to stay behind.=花了九天，因為沒有人想留下。
Mrs Dunn brought chairs. Tom brought a guitar and, of course, advice.=Dunn 太太帶了椅子，Tom 帶了結他，當然還有一大堆意見。
On the last evening the yellow van came over the hill, and there was the sea.=最後一個黃昏，黃色貨車越過山頭，大海就在眼前。`, `
They put one long table on the sand: nine bowls, then two more, then one on the ground for Salt.=他們在沙灘上放了一張長桌：九隻碗，再加兩隻，地上還有一隻給 Salt。
At the bottom of the pot Nora found a small tin box.=Nora 在鍋底找到一個小鐵盒。`, `
"If you are reading this, you took the long way," it said. "Good.=「如果你讀到這封信，你就是繞了遠路，」上面寫着，「很好。
The van is not yours. It is theirs. But somebody has to drive."=貨車不是你的，是他們的。不過，總要有人開車。」`, `
Nora's phone rang. It was the office. Could she come back a day early?=Nora 的電話響起，是公司打來的：可以早一天回來嗎？
She looked at the table. Eleven people were arguing about pepper.=她看看那張桌子，十一個人正在爭論胡椒。
"I am sorry," she said. "I can't do Tuesdays." Salt sneezed.=「對不起，」她說，「星期二我不行。」Salt 打了個噴嚏。`],
    q: [['為什麼要花九天？', '人人都想一起去', '貨車壞了', '他們迷路'], ['Joe 最後想 Nora 做什麼？', '繼續開車送湯', '賣掉貨車', '回去上班'], ['「I can\'t do Tuesdays」是什麼意思？', '星期二她要送湯', '她不喜歡星期二', '她病了']] },

  { id: 'd31', lv: 3, en: 'The Boy With the Notebook', zh: '帶筆記簿的少年', c: 'forest', em: 'notejp', p: [`
In the spring of 1878, a very short young man came to a house in Yokohama to ask for a job.=1878 年春天，一個很矮的年輕人來到橫濱一間屋，想找工作。
He was eighteen. He said that he could cook a little, write English and walk twenty-five miles a day.=他十八歲。他說自己會煮一點菜、會寫英文，一天可以走二十五英里。
His letters of recommendation, he explained, had been burned in a fire.=他解釋說，他的推薦信在火災中燒掉了。`, `
The lady at the table did not like him, and she did not quite believe him.=桌子前的女士不喜歡他，也不太相信他。
But he understood her English, and she understood his. She gave him the job.=但是他聽得懂她的英文，她也聽得懂他的。她請了他。
Her name was Isabella Bird, and she was planning to ride to the far north of Japan. His name was Ito.=她叫 Isabella Bird，正計劃騎馬去日本最北的地方。他叫 Ito（伊藤）。`, `
They travelled through rain, mud and houses full of fleas.=他們穿過雨水、泥濘，和滿是跳蚤的房子。
Every evening, when the day's work was done, Ito took out a notebook.=每天晚上，工作做完，Ito 就拿出一本筆記簿。
In it he had written every word she had used that day that he did not quite understand.=裏面寫着當天她說過、而他不太懂的每一個字。
He asked what each one meant and how to spell it, and wrote the Japanese beside it.=他問每個字的意思和串法，然後在旁邊寫上日文。`, `
He wanted the best words, not just any words.=他要的是最好的字，不是隨便一個。
One day Bird said, "What a beautiful day this is!"=有一天，Bird 說：「今天天氣真美！」
Out came the notebook. Most foreigners, he told her, said "a devilish fine day". Which was better?=筆記簿又拿出來了。他說，大部分外國人會說 a devilish fine day（好得要命的一天）。哪個比較好？
Hers, she said. After that, a great many things were beautiful.=她說的那個比較好。從此以後，很多東西都是 beautiful。`, `
In the north she saw him beating a tired horse, and she lost her temper.=在北方，她看見他打一匹疲倦的馬，大發脾氣。
"You are a bully," she shouted, "and, like all bullies, a coward."=「你是惡霸，」她大喊，「像所有惡霸一樣，是懦夫。」
At the next stop he quietly opened the notebook. What did "bully" mean, please? And "coward"?=到了下一站，他靜靜地打開筆記簿。請問 bully 是什麼意思？coward 呢？
She told him. She never saw him beat a horse again.=她告訴了他。以後她再沒有看見他打馬。`, `
When they said goodbye, she wrote, "I miss him already."=分別的時候，她寫道：「我已經開始想念他了。」
Ito went home with his pay and a full notebook.=Ito 帶着薪水和一本寫滿的筆記簿回家。
Years later he helped to start the first guides' organisation in Japan, and worked as an interpreter for guests of the state.=多年之後，他有份成立日本第一個導遊組織，還替國賓做傳譯。
He had picked up his first English from foreigners in Yokohama. For the rest he had a pencil, a long road, and the courage to ask.=他最初的英文，是在橫濱跟外國人學來的。其餘的，靠一枝鉛筆、一條長路，和開口問的勇氣。`],
    q: [['他每天晚上做什麼？', '寫下新字，逐個問', '去喝酒', '寫信回家'], ['他被罵之後怎樣？', '問那兩個字的意思', '立刻辭職', '罵她'], ['作者覺得他靠什麼學好英文？', '有勇氣開口問', '去好學校', '買貴的字典']] },

  { id: 'd32', lv: 3, en: 'Table for One', zh: '一個人的桌子', c: 'plum', em: 'onetable', p: [`
The waiter holds up one finger. It is a question.=侍應舉起一隻手指。那是一條問題。
You hold up one finger. It is an answer.=你舉起一隻手指。那是一個答案。
That is the whole of your first conversation in a new country.=你在新國家的第一次對話，就是這樣，全部說完。`, `
He brings a menu without pictures.=他拿來一份沒有圖的餐牌。
You know the word for "rice". You know the word for "hot".=你認識「飯」這個字，也認識「辣」這個字。
You point at the longest name on the page, because surely so many words cannot be wrong.=你指着全頁最長的名字，因為這麼多字，總不會錯吧。`, `
While you wait, there is nothing to do with your hands.=等的時候，雙手不知道放哪裏好。
At home you would look at your phone, but here it has no signal.=在家裏，你會看電話，但是這裏沒有訊號。
So you look at the room instead. A couple are not speaking to each other.=於是你看看四周。一對情侶互不說話。
A child is offering a noodle to a plastic dinosaur. The cook is singing, badly, to a fish.=一個孩子把麵條遞給塑膠恐龍。廚師對着一條魚唱歌，唱得很難聽。`, `
Then the dish arrives, and it is not what you had in mind. It still has eyes.=然後菜來了，跟你想的不一樣。它還有眼睛。
You could send it back. You could pay and leave.=你可以退回去，可以付錢離開。
You pick up the spoon.=你拿起湯匙。`, `
Somewhere between the second bite and the third, something changes.=在第二口和第三口之間，有些東西改變了。
You stop asking whether it is as good as the food at home.=你不再問它有沒有家裏的好吃。
You start asking what it is.=你開始問，它是什麼。`, `
A new language is much the same.=新的語言，也差不多。
For years, every word has to be measured against one you already own.=有很多年，每個字都要跟你原有的字比一比。
Then one evening a word arrives on its own, and you do not translate it. You just taste it.=然後有一個晚上，一個字自己走來，你沒有翻譯它。你只是嚐了一口。`, `
The waiter comes back. He looks at the clean plate and holds up one finger: one more?=侍應回來了。他看看乾淨的碟子，舉起一隻手指：再來一份？
"Yes, please," you say, in his language.=「好的，謝謝。」你用他的語言說。
He asks where you learned to say it so well.=他問你在哪裏學得這麼好。
"Here," you say.=「在這裏。」你說。`],
    q: [['「You」為什麼選那道菜？', '名字最長', '圖片很美', '侍應推薦'], ['作者拿吃東西比作什麼？', '學新語言', '交朋友', '旅行花錢'], ['「You just taste it」是說？', '不用翻譯就明白', '把字吃掉', '味道不好']] }
,

  /* ───── 第十七版：第十三程「大家都在說」嘅書 ───── */
  { id: 'b33', lv: 1, en: 'The Last Runner', zh: '最後一個跑手', c: 'green', em: 'bib', p: [`
My town has a race every spring.=我的鎮每年春天都有賽跑。
This year I ran. I am not a runner.=今年我也跑了。我不是跑手。
My number was 212. My shoes were new.=我的號碼是 212，鞋是新的。`, `
After one mile, I was last.=跑了一英里，我排最後。
Behind me there was only a car.=我後面只有一部車。
It was very slow. A man in it was eating a sandwich.=它開得很慢，車裏的男人在吃三文治。`, `
"Do you want to stop?" he asked.=「你想停嗎？」他問。
"No," I said. "Do you?"=「不想，」我說，「你呢？」
"I do this every year," he said. "Nobody talks to me."=「我每年都做這件事，」他說，「從來沒有人跟我說話。」`, `
So we talked. We talked about cheese, his wife and the sea.=於是我們聊天，聊芝士、他太太和大海。
At mile five, he gave me half of his sandwich.=到第五英里，他分了一半三文治給我。`, `
At the end, the people were gone. The clock was off.=到了終點，人都走了，時鐘也關了。
The man got out of his car. He clapped for me.=那個男人下了車，為我拍手。
Next year I want to be last again.=明年，我還想跑最後。`],
    q: [['「I」跑第幾？', '最後', '第一', '第二'], ['車裏的男人做什麼工作？', '跟在最後一個後面', '賣三文治', '做醫生'], ['為什麼明年還想跑最後？', '想再和他聊天', '鞋太新', '不喜歡贏']] },

  { id: 'b34', lv: 1, en: 'The Ring in the Soup', zh: '湯裏的戒指', c: 'wine', em: 'soupring', p: [`
Ben wanted to ask Ida a big question.=Ben 想問 Ida 一條大問題。
He put a ring in her soup.=他把戒指放進她的湯裏。`, `
Ida did not want soup that day.=那天 Ida 不想喝湯。
She gave it to the man at the next table.=她把湯給了鄰桌的男人。
Ben's face went white.=Ben 的臉變得很白。`, `
The man was about seventy. His wife was with him.=那個男人大約七十歲，太太和他一起。
He ate and ate. Then he stopped.=他一直喝，一直喝，然後停了。
He took the ring out of his mouth.=他由嘴裏拿出那隻戒指。`, `
He looked at it. He looked at his wife.=他看看戒指，又看看太太。
"I lost mine at sea in 1990," she said. She began to cry.=「我的戒指，1990 年掉在海裏了。」她說着哭了起來。
He put it on her hand. It was the right size.=他把戒指戴在她手上，剛剛好。`, `
Everybody in the room clapped. Ben clapped too.=全場的人都拍手，Ben 也拍手。
"Was that your ring?" said Ida.=「那是你的戒指嗎？」Ida 說。
"Yes," he said.=「是。」他說。
"Then my answer is yes," she said.=「那麼我的答案是：我願意。」她說。`],
    q: [['Ben 把戒指放在哪裏？', 'Ida 的湯裏', '自己的口袋', '蛋糕裏'], ['老太太為什麼哭？', '以為丈夫送她戒指', '湯太辣', '她不見了錢包'], ['Ida 為什麼說「我願意」？', '看見 Ben 的好心', '戒指很貴', '她很肚餓']] },

  { id: 'c1', lv: 2, ch: 1, sr: 'court', en: 'The Rooster', zh: '公雞', c: 'teal', em: 'cock', p: [`
Court Room 3 is the smallest court in the country. It has one judge, four chairs and a clock that is wrong.=三號法庭是全國最小的法庭，只有一位法官、四張椅子和一個不準的時鐘。
Judge Amina Reed hears small cases there: lost bikes, loud music, broken pots.=法官 Amina Reed 在這裏審小案件：不見了單車、音樂太吵、打破花盆。`, `
On Monday there were two neighbours and a rooster in a box.=星期一來了兩個鄰居，和一隻裝在盒裏的公雞。
"It sings at four in the morning," said Mr Bruno, the baker.=「牠凌晨四點就唱歌。」麵包師 Bruno 先生說。
"It sings when it is light," said Mrs Dow. "That is its job."=「天亮了牠才唱，」Dow 太太說，「那是牠的工作。」`, `
"At four it is dark," said the judge.=「四點天還是黑的。」法官說。
Nobody had an answer. The rooster looked at the clock.=沒有人答得出。公雞看着時鐘。
So the next night, at half past three, Judge Reed stood in the street in her coat.=於是第二晚三點半，Reed 法官穿着大衣站在街上。`, `
At four o'clock, a bright light went on in the bakery window. It fell on Mrs Dow's garden.=四點正，麵包店的窗亮起了燈，照進 Dow 太太的花園。
And the rooster sang.=公雞就唱歌了。`, `
"The court finds the rooster not guilty," said the judge on Wednesday.=「本庭裁定：公雞無罪。」法官星期三說。
"Mr Bruno shall buy a curtain. Mrs Dow shall get one loaf a week."=「Bruno 先生須買一幅窗簾。Dow 太太每星期得到一條麵包。」
"And the rooster?" they asked.=「那公雞呢？」他們問。
"The rooster," she said, "may keep the box."=「公雞嘛，」她說，「可以留着那個盒。」`],
    q: [['Bruno 先生投訴什麼？', '公雞太早唱歌', '麵包不見了', '窗簾太舊'], ['公雞為什麼四點就唱？', '麵包店亮了燈', '牠肚子餓', '時鐘不準'], ['法官怎樣找到答案？', '半夜自己去看', '問別的鄰居', '看書']] },

  { id: 'c2', lv: 2, ch: 2, sr: 'court', en: 'The Fence', zh: '籬笆', c: 'teal', em: 'fencehat', p: [`
"Every year his fence moves," said Mrs Dow. "Ten centimetres into my garden."=「他的籬笆每年都會動，」Dow 太太說，「移進我的花園十厘米。」
"Every year her fence moves," said Mr Bruno. "Ten centimetres into mine."=「她的籬笆每年都會動，」Bruno 先生說，「移進我的花園十厘米。」`, `
Judge Reed asked for a map. The map was from 1911, and a mouse had eaten the border.=Reed 法官要看地圖。地圖是 1911 年的，邊界那一段被老鼠吃掉了。
She measured both gardens. They were the same size, to the centimetre.=她量度兩個花園，大小一樣，一厘米都不差。`, `
"When did you last speak to each other?" she asked.=「你們上一次跟對方說話，是什麼時候？」她問。
"In court," they said together.=「在法庭上。」他們同聲說。
"And before that?"=「再之前呢？」
Nobody could remember.=沒有人記得。`, `
That night, somebody quietly pulled the fence ten centimetres to the left.=那晚，有人靜靜地把籬笆向左拉了十厘米。
An hour later, somebody quietly pulled it back.=一小時後，有人靜靜地把它拉回去。
From the street, a woman in a coat watched them both.=街上有個穿大衣的女人，把兩個人都看在眼裏。`, `
"I have seen the thieves," said the judge the next day. "They work hard. One of them wears slippers."=「我看見那些賊了，」法官第二天說，「他們很勤力，其中一個還穿着拖鞋。」
Mrs Dow looked at her feet.=Dow 太太看看自己的腳。
"The fence stays where it is. You two shall paint it. Together."=「籬笆不准再動。你們兩個要替它上油漆，一起上。」`],
    q: [['兩個人都說對方做了什麼？', '偷偷移動籬笆', '打破地圖', '偷了花'], ['籬笆為什麼每年都「動」？', '兩個人晚上都去拉', '風太大', '老鼠咬斷了'], ['法官為什麼要他們一起油漆？', '想他們多說話', '籬笆太難看', '沒有工人']] },

  { id: 'c3', lv: 2, ch: 3, sr: 'court', en: 'The Petition', zh: '請願書', c: 'teal', em: 'petpaper', p: [`
The letter came on a Thursday. It was from the capital, and it was very short.=信在星期四來到，是首都寄來的，很短。
"In accordance with the new budget, Court Room 3 will close at the end of the month."=「按照新的預算，三號法庭將於月底關閉。」`, `
Judge Reed read it twice. Then she stopped the clock. It had been wrong anyway.=Reed 法官讀了兩次，然後把時鐘停了。反正它一直都不準。
She did not tell anyone. But the baker saw her carry a box to her car, and in this town the baker is the news.=她沒有告訴任何人。但是麵包師看見她搬了一個箱上車，在這個鎮，麵包師就是新聞。`, `
On Monday there was a table outside the bakery.=星期一，麵包店外面擺了一張桌子。
"Sign here," Mrs Dow told everyone. "It is about our judge."=「在這裏簽名，」Dow 太太對每個人說，「是為了我們的法官。」
Three hundred and forty people live in the town. By Friday there were three hundred and forty-one names.=鎮上有三百四十人。到星期五，名單上有三百四十一個名。`, `
"One of these," said the man from the capital, "is a footprint."=「其中一個，」首都來的男人說，「是一個腳印。」
"That is the rooster," said Mr Bruno. "He was here first."=「那是公雞，」Bruno 先生說，「他是第一個案件的主角。」`, `
The man had come to lock the door. He looked at the four chairs. People were standing between them, and out into the street.=那個男人是來鎖門的。他看看那四張椅子，人們站在椅子之間，一直站到街上。
"How many cases did you have last year?" he asked.=「你去年審了多少宗案件？」他問。
"Ninety," said the judge. "Eighty of them are friends now."=「九十宗，」法官說，「其中八十宗，現在是朋友。」
He put the key back in his pocket.=他把鎖匙放回口袋。`],
    q: [['信上說什麼？', '法庭要關閉', '法官升職', '麵包加價'], ['為什麼多了一個名？', '公雞也「簽」了', '有人簽兩次', '數錯了'], ['「八十宗現在是朋友」說明什麼？', '小法庭幫到很多人', '案件太少', '法官不認真']] },

  { id: 'c4', lv: 2, ch: 4, sr: 'court', en: 'The Wedding', zh: '婚禮', c: 'teal', em: 'courtring', p: [`
In June, two people asked for Court Room 3 on a Saturday.=六月，有兩個人想在星期六借用三號法庭。
"What is the case?" asked Judge Reed.=「是什麼案件？」Reed 法官問。
"There is no case," said the young woman. "We would like to get married."=「沒有案件，」那個年輕女子說，「我們想結婚。」`, `
Her name was Rosa Dow. His name was Leo Bruno.=她叫 Rosa Dow，他叫 Leo Bruno。
"How long has this been going on?" said the judge.=「這件事有多久了？」法官說。
"Since the fence," said Leo. "Somebody had to hold the paint."=「由籬笆那時開始，」Leo 說，「總要有人拿着油漆。」`, `
On the day, Mr Bruno brought bread and Mrs Dow brought flowers. They sat side by side, because there were only four chairs.=那天，Bruno 先生帶了麵包，Dow 太太帶了花。他們並排坐，因為只有四張椅子。
"If anyone knows a reason why these two should not marry," said the judge, "speak now."=「如果有人知道這兩個人不應該結婚的理由，」法官說，「請現在說。」
Everybody looked at the box by the door. The rooster said nothing.=人人都看着門邊的盒。公雞一聲不響。`, `
After the party, the two parents walked home. They stopped at the fence. It was very white.=派對之後，兩位家長走路回家，在籬笆前停下來。籬笆很白。
"It is a good fence," said Mr Bruno.=「真是一道好籬笆。」Bruno 先生說。
"It is," said Mrs Dow. "Do we need it?"=「是呀，」Dow 太太說，「我們還需要它嗎？」`, `
In the morning there was one big garden, and a lot of wood for the oven.=第二天早上，只有一個大花園，還有一大堆可以放進烤爐的木。
At four o'clock, a light went on. And the rooster sang.=四點正，燈亮了，公雞就唱歌。
Nobody called the judge.=沒有人找法官。`],
    q: [['結婚的是誰？', '兩個鄰居的孩子', '法官和麵包師', '兩個陌生人'], ['他們怎樣開始？', '一起油漆籬笆', '在婚禮上認識', '在麵包店排隊'], ['籬笆最後怎樣？', '拆了，變成柴', '再油漆一次', '搬去法庭']] },

  { id: 'd33', lv: 3, en: 'The Night the War Stopped', zh: '戰爭停了一晚', c: 'navy', em: 'trenchlight', p: [`
In December 1914, two armies lay in the mud of Belgium and France, sometimes less than a hundred metres apart.=1914 年 12 月，兩支軍隊躺在比利時和法國的泥濘裏，有些地方相距不到一百米。
They could hear each other cough. They could smell each other's breakfast.=他們聽得到對方咳嗽，聞得到對方的早餐。
Everyone had been told that the war would be over by Christmas.=人人都聽說，聖誕節前仗就會打完。`, `
On Christmas Eve, the British saw small lights on the other side.=平安夜，英軍看見對面有小小的光。
They were candles. The Germans had put little trees along the top of their trench.=那是蠟燭。德軍在戰壕頂上放了一排小樹。
Then came a sound that nobody had expected in that place: singing.=接着傳來一種沒有人想過會在那裏聽到的聲音：歌聲。`, `
The British did not know the words, but they knew the tune, so they answered with a song of their own.=英軍不懂歌詞，但是認得旋律，就用自己的歌來回應。
Somebody shouted, "Come over!" Somebody else shouted, "You come here!"=有人大叫：「過來吧！」另一個人大叫：「你們過來！」
In the end, a few men on each side climbed out and walked to the middle.=最後，兩邊各有幾個人爬出戰壕，走到中間。`, `
They shook hands. They showed each other photographs of their children.=他們握手，互相看孩子的照片。
They buried the dead who had been lying between the lines.=他們埋葬了一直躺在兩軍之間的死者。
In some places, according to letters, there was even a football.=據一些信件說，有些地方甚至有足球。`, `
It was not peace, and it was not everywhere. A few miles away, men were still being killed.=那不是和平，也不是到處都這樣。幾英里外，還有人被殺。
The generals were furious, and gave orders that it must never happen again.=將軍們大怒，下令以後不准再發生。`, `
One British captain wrote down how it ended.=一位英軍上尉寫下了它怎樣完結。
At half past eight in the morning, he fired three shots into the air and put up a flag that said "Merry Christmas".=早上八點半，他向天開了三槍，掛起一面寫着「聖誕快樂」的旗。
A German captain put up a sheet that said "Thank you".=一位德軍上尉掛起一塊布，寫着「謝謝」。
The two men bowed to each other and went back down. Then there were two more shots, and the war was on again.=兩個人互相鞠躬，回到戰壕裏。然後再響了兩槍，仗又打起來了。`, `
It would go on for almost four more years.=這場仗還要打差不多四年。
But for one night, the men who were told to hate each other had been left alone.=但是有一個晚上，那些被命令要互相憎恨的人，沒有人管他們。
And that is what they chose to do.=而他們選擇做的，就是這些。`],
    q: [['小小的光是什麼？', '樹上的蠟燭', '槍火', '車燈'], ['將軍們有什麼反應？', '很生氣，不准再發生', '一起唱歌', '宣布和平'], ['最後兩句想說什麼？', '沒有人逼，人會選擇和平', '士兵很聽話', '打仗很好玩']] },

  { id: 'd34', lv: 3, en: 'The Red-Headed League', zh: '紅髮會', c: 'red', em: 'redhair', p: [`
This story is told again in simple English. Arthur Conan Doyle first told it in 1891.=這個故事用淺英文重新說一次。原著是柯南．道爾，1891 年寫。
Mr Wilson had a small shop, a clever new helper and the reddest hair in London.=Wilson 先生有一家小店、一個聰明的新幫手，和全倫敦最紅的頭髮。
"Mr Holmes," he said, "I have lost the best job in the world."=「福爾摩斯先生，」他說，「我失去了世上最好的工作。」`, `
"My helper Vincent showed me an advertisement. The Red-Headed League wanted a man with red hair: four pounds a week."=「我的幫手 Vincent 給我看一個廣告：紅髮會要請一個紅頭髮的男人，每星期四鎊。」
"And the work?" asked Holmes.=「工作是什麼？」福爾摩斯問。
"To sit in an office from ten to two, and copy out the encyclopaedia. I could not leave the room, not even for a minute."=「由十點到兩點坐在辦公室，抄寫百科全書。我不可以離開房間，一分鐘也不行。」`, `
"For eight weeks I wrote about Abbots and Archery and Armour. I had almost finished the letter A."=「八個星期以來，我抄了 Abbots、Archery、Armour。A 字部差不多抄完了。」
"Then this morning there was a card on the door: THE RED-HEADED LEAGUE IS DISSOLVED."=「今天早上，門上貼着一張卡：紅髮會已經解散。」
Holmes laughed until he had to hold his chair. Then he stopped laughing.=福爾摩斯笑到要扶着椅子。然後他不笑了。`, `
"This helper of yours. He works for half pay?"=「你這個幫手，只收一半人工？」
"He says he wants to learn the business. He is always down in the cellar, with his photographs."=「他說想學做生意。他常常在地窖裏弄照片。」
That afternoon Holmes walked past the shop and hit the ground with his stick. He looked at the helper's knees. Then he walked round the corner, and there was a bank.=那天下午，福爾摩斯走過那家店，用手杖敲敲地面。他看看幫手的膝蓋，然後轉過街角，那裏有一家銀行。`, `
"Why would anyone pay a man to copy a book?" he asked me.=「為什麼會有人出錢請人抄書？」他問我。
"To get him out of his own house, four hours a day. And why? Because somebody was digging."=「為了令他每天離開自己的家四小時。為什麼？因為有人在挖地道。」
"His knees were black with earth. The tunnel is finished, so the League is finished too. They will come tonight."=「他的膝蓋滿是泥土。地道挖好了，所以紅髮會也完了。他們今晚就會來。」`, `
We waited in the dark under the bank, among boxes of French gold.=我們在銀行地下的黑暗裏，在一箱箱法國金幣之間等着。
A stone in the floor moved. A light came up, then a white hand, then the clever new helper.=地板上一塊石頭動了。先是一道光，然後是一隻白手，然後是那個聰明的新幫手。
"It is no use," said Holmes kindly. "You have done very well. Your red-headed idea was new, and it was brilliant."=「沒有用了，」福爾摩斯和氣地說，「你做得很好。紅頭髮這個主意很新，也很出色。」`],
    q: [['紅髮會真正的目的是什麼？', '令店主離開自己的店', '出版百科全書', '幫助紅頭髮的人'], ['福爾摩斯為什麼看幫手的膝蓋？', '看有沒有泥土', '他受了傷', '褲子很貴'], ['賊人想偷什麼？', '銀行的金幣', '店裏的照片', '百科全書']] }
,

  /* ───── 第十八版：第十四程「好奇心」嘅書 ───── */
  { id: 'b35', lv: 1, en: 'One Move a Day', zh: '一天一步', c: 'green', em: 'parkchess', p: [`
There is a stone table in the park near my home.=我家附近的公園有一張石桌。
There is a chess game on it. Nobody is playing.=桌上有一盤棋，但沒有人在下。`, `
One morning I moved a white horse.=有一天早上，我走了一步白馬。
The next day, someone had moved a black one.=第二天，有人走了一步黑馬。
I looked around. I saw only birds.=我四處看，只看見小鳥。`, `
So I made one move every morning.=於是我每天早上走一步。
Every evening, someone made one back.=每天傍晚，都有人回我一步。
In the rain, there was a plastic bag over the board.=下雨時，棋盤上蓋着一個膠袋。`, `
In April I was sick for a week.=四月，我病了一星期。
When I came back, the board had not changed.=我回來的時候，棋盤沒有變過。
There was a small note: "Are you all right?"=上面有一張小字條：「你還好嗎？」`, `
Yesterday I lost the game.=昨天，我輸了那盤棋。
Under my king there was another note.=我的國王下面，有另一張字條。
"Again? I am at the next table. I have tea."=「再來一盤？我就在旁邊那張桌子，有茶。」`],
    q: [['「我」怎樣和那個人下棋？', '每天各走一步', '用電話', '每晚見面'], ['為什麼棋盤一星期沒有變？', '對方在等「我」', '棋子不見了', '下大雨'], ['最後那個人想做什麼？', '見面再下一盤', '把棋拿走', '賣茶']] },

  { id: 'b36', lv: 1, en: 'The Golden Touch', zh: '點石成金', c: 'ochre', em: 'goldrose', p: [`
This is an old Greek story.=這是一個古老的希臘故事。
King Midas had a big house, a garden and a little girl.=Midas 王有一間大屋、一個花園，和一個小女兒。
But he wanted more gold.=但他想要更多金子。`, `
One day he helped an old man. The man was a friend of a god.=有一天，他幫了一個老人。老人是神的朋友。
"You can have one wish," said the god.=「你可以許一個願。」神說。
"I want everything I touch to turn to gold!"=「我想我碰到的東西都變成金！」`, `
He touched a chair. Gold! He touched a rose. Gold!=他碰一碰椅子，變金了！碰一碰玫瑰，變金了！
He laughed and ran round the garden.=他笑着在花園裏跑來跑去。
Then he was hungry.=後來他餓了。`, `
He picked up some bread. It was hard and yellow.=他拿起麪包，麪包又硬又黃。
He picked up a cup. He could not drink the water.=他拿起杯，水不能喝。
His little girl ran in and put her arms round him.=小女兒跑進來，抱住了他。
"No!" he cried. It was too late.=「不要！」他大叫。太遲了。`, `
"Please take it back," he told the god. "I was a fool."=「請你收回吧，」他對神說，「我真蠢。」
"Then go and wash in the river."=「那就去河裏洗一洗。」
He washed. He carried water home in his two hands.=他洗了，又用雙手把水捧回家。
He put it on the rose. Then he put it on her.=他把水灑在玫瑰上，然後灑在她身上。
She opened her eyes. "Why are you wet?" she said.=她睜開眼睛。「你為什麼濕了？」她說。`],
    q: [['Midas 許了什麼願？', '碰到的都變成金', '有很多麪包', '永遠不會死'], ['他什麼時候開始後悔？', '想吃東西的時候', '碰玫瑰的時候', '見到神的時候'], ['怎樣令女兒變回來？', '用河水灑在她身上', '再碰她一次', '給神很多金']] },

  { id: 's1', lv: 2, sr: 'bench', ch: 1, en: 'The Radio', zh: '收音機', c: 'blue', em: 'fixradio', p: [`
Nadia lost her job at the factory in January. In February she asked the library for a table.=一月，Nadia 失去了工廠的工作。二月，她向圖書館借一張桌子。
"What for?" asked the librarian, a quiet woman named Eleanor.=「用來做什麼？」圖書館員問。她叫 Eleanor，話不多。
"To fix things. For free. On Saturdays."=「修東西。免費。逢星期六。」
Eleanor looked at her for a long time. "Take the one by the back wall," she said.=Eleanor 看了她很久。「用靠後牆那張吧。」她說。`, `
On the first Saturday, nobody came. Nadia repaired her own glasses.=第一個星期六，沒有人來。Nadia 修好了自己的眼鏡。
On the second Saturday, a boy put an old brown radio in front of her.=第二個星期六，一個男孩把一部棕色舊收音機放在她面前。
"It was my great-grandfather's," he said. "It only whispers."=「是我曾祖父的，」他說，「它只會小聲說話。」`, `
She took out four screws and lifted the back off.=她拆了四粒螺絲，打開後蓋。
It was dusty, but the work inside was beautiful. Every wire was tied with red thread.=裏面有很多灰塵，但手工很漂亮，每條電線都用紅線綁好。
Then she saw why it whispered. Something was stuck behind the speaker.=然後她看見它為什麼小聲：喇叭後面卡着一樣東西。`, `
It was a small iron key, wrapped in paper.=那是一條小鐵鑰匙，用紙包着。
On the paper, in neat blue letters, someone had written: "For E., when you are ready."=紙上有整齊的藍色字：「給 E，等你準備好的時候。」
In the corner there was a drawing of an owl.=角落畫了一隻貓頭鷹。`, `
"Is there an E. in your family?" Nadia asked.=「你家裏有沒有名字是 E 開頭的人？」Nadia 問。
The boy thought. "Only my cat. And he is not ready for anything."=男孩想了想。「只有我的貓。而牠什麼都未準備好。」
She turned the radio on. A trumpet jumped out of it, loud and clear.=她打開收音機，小號聲跳了出來，又響又清楚。
At the desk across the room, Eleanor dropped a whole pile of books.=房間另一邊的櫃枱，Eleanor 把整疊書掉到地上。`],
    q: [['收音機為什麼只會小聲說話？', '喇叭後面卡着東西', '電池快用完', '有一條線斷了'], ['字條上寫了什麼？', '給 E，等你準備好', '小心觸電', '請修好我'], ['最後 Eleanor 為什麼掉了書？', '她好像知道些什麼', '書太重', '她不喜歡音樂']] },

  { id: 's2', lv: 2, sr: 'bench', ch: 2, en: 'Ten Past Four', zh: '四時十分', c: 'blue', em: 'fixclock', p: [`
After the radio, people talked. By March there was a queue.=收音機之後，消息傳開了。到了三月，已經有人排隊。
Nadia fixed a toaster, two lamps and a doll that said "Mama" in a man's voice.=Nadia 修了一部多士爐、兩盞燈，和一個用男人聲音叫「媽媽」的洋娃娃。`, `
Then Mrs Achebe brought a kitchen clock.=後來 Achebe 太太拿來一個廚房時鐘。
"It stops every day at ten past four," she said. "Every day, for thirty years."=「它每天四時十分就停，」她說，「三十年來，天天如此。」
"And you never had it repaired?"=「你從來沒有拿去修？」
"I drink my tea at ten past four. It was very useful."=「我四時十分喝茶，它很有用。」`, `
"So why now?" asked Nadia.=「那為什麼現在要修？」Nadia 問。
"Last week it stopped at five. My whole day was wrong."=「上星期它五點才停，我整天都亂了。」
Nadia opened it. Red thread again. A small owl again, cut into the wood.=Nadia 打開它。又是紅線，木頭上又刻着一隻小貓頭鷹。`, `
Something thin had slipped down between the wheels.=有一片薄薄的東西滑到齒輪中間。
It was half of a drawing: some shelves, a line of numbers and an arrow.=那是半幅圖：幾個書架、一行數字和一個箭嘴。
"Who sold you this clock?" she asked.=「這個鐘是誰賣給你的？」她問。
"Nobody sold it. Mr Brand mended it. He mended everything in this town."=「不是買的，是 Brand 先生修的。鎮上什麼東西都是他修的。」`, `
"Where is his shop?"=「他的店在哪裏？」
Mrs Achebe looked surprised. "You are sitting in it, dear. They built the library over it."=Achebe 太太很驚訝。「親愛的，你正坐在裏面。圖書館就建在上面。」
Nadia looked at the back wall. It was only a wall, with a shelf of maps.=Nadia 看看後牆。只是一面牆，放着一架子地圖。
She fixed the clock. It still stops at ten past four. Mrs Achebe had asked for that.=她修好了時鐘。它仍然在四時十分停。那是 Achebe 太太要求的。`],
    q: [['時鐘每天什麼時候停？', '四時十分', '五點', '中午'], ['Brand 先生的店以前在哪裏？', '就在圖書館這個位置', '在廚房隔壁', '在另一個城市'], ['修好之後，時鐘怎樣？', '照樣在四時十分停', '永遠不會停', '不能再用']] },

  { id: 's3', lv: 2, sr: 'bench', ch: 3, en: 'The Owl', zh: '貓頭鷹', c: 'blue', em: 'fixowl', p: [`
Now Nadia looked for owls.=從此 Nadia 到處找貓頭鷹。
She found one under a sewing machine, and one inside the church bell rope box.=她在一部衣車底下找到一隻，在教堂放鐘繩的箱裏又找到一隻。
A man at the bus station let her look at the ticket machine. There it was, behind the coins.=巴士站的人讓她看看售票機。硬幣後面，果然有一隻。`, `
The other half of the drawing was in a music box.=另一半的圖，藏在一個音樂盒裏。
It belonged to the baker. It played nine notes and then coughed.=音樂盒是麪包師傅的，彈完九個音就會咳嗽。
She put the two halves together on the table. Shelves. Numbers. An arrow.=她把兩半圖在桌上拼好。書架、數字、箭嘴。
Under the arrow there were two words: "Small door."=箭嘴下面有兩個字：「小門」。`, `
"Tell me about Mr Brand," she said to Mrs Achebe.=「給我說說 Brand 先生吧。」她對 Achebe 太太說。
"He had a daughter. She wanted to learn his work. He said it was no job for a girl."=「他有一個女兒，想跟他學手藝。他說那不是女孩做的工作。」
"What happened?"=「後來呢？」
"They shouted. She left. He was sorry the same evening, but she was already on a train."=「他們吵了一場，她走了。他當晚就後悔了，但她已經上了火車。」`, `
"Did he write to her?"=「他有寫信給她嗎？」
"He did not know where. So he put notes inside the things he fixed. He thought: one day she will open one."=「他不知道寄去哪裏。所以他把字條放進修好的東西裏。他想：總有一天，她會打開其中一件。」
Nadia could not speak for a moment.=Nadia 一時說不出話來。
"Did she ever come back?"=「她有沒有回來？」`, `
"Years later, when he was gone. She asked for a job here, and she never told anyone why."=「很多年後才回來，那時他已經不在。她在這裏找了份工作，從來沒有告訴別人原因。」
Mrs Achebe finished her tea.=Achebe 太太喝完了茶。
"You know her," she said. "She gave you this table."=「你認識她的，」她說，「這張桌子就是她給你的。」`],
    q: [['Brand 先生為什麼和女兒吵架？', '他不讓她學修東西', '她弄壞了收音機', '她想賣掉店'], ['他為什麼把字條放進修好的東西裏？', '希望女兒有一天打開', '怕忘記', '想做廣告'], ['他的女兒是誰？', 'Eleanor', 'Achebe 太太', 'Nadia']] },

  { id: 's4', lv: 2, sr: 'bench', ch: 4, en: 'The Small Door', zh: '小門', c: 'blue', em: 'fixdoor', p: [`
Nadia waited until the library closed.=Nadia 等到圖書館關門。
She put the key and the two halves of the drawing on Eleanor's desk. She did not say anything.=她把鑰匙和兩半張圖放在 Eleanor 的桌上，什麼也沒有說。
Eleanor touched the red thread. "I heard that radio," she said, "and I knew."=Eleanor 摸摸那條紅線。「我一聽到那部收音機，」她說，「就知道了。」`, `
"Why did you never look?"=「你為什麼從來沒有找？」
"I opened nothing for thirty years. I was afraid there would be no note."=「三十年來，我什麼也沒有打開過。我怕裏面沒有字條。」
"And if there was?"=「如果有呢？」
"Then I would have to stop being angry."=「那我就不可以再生氣了。」`, `
They moved the shelf of maps. Behind it there was a small door, no higher than a chair.=她們移開放地圖的架子。後面有一道小門，比椅子高不了多少。
The key turned as if someone had oiled it yesterday.=鑰匙一轉就開，好像昨天才有人加過油。
Eleanor had to go in on her knees.=Eleanor 要跪着爬進去。`, `
Inside there was a workbench, a lamp and forty years of dust.=裏面有一張工作枱、一盞燈，和四十年的灰塵。
There were two chairs. One was his. The other was new, and lower, and nobody had ever sat on it.=有兩張椅。一張是他的。另一張是新的，矮一點，從來沒有人坐過。
On it was a box of tools, with a name cut into the lid: ELEANOR.=椅上有一個工具箱，蓋上刻着名字：ELEANOR。`, `
She opened it. Every tool was the right size for a smaller hand.=她打開它。每件工具的大小，都適合比較小的手。
There was no letter. There did not need to be one.=裏面沒有信，也不需要有。
Nadia said quietly, "The baker's music box still coughs. I cannot find out why."=Nadia 輕聲說：「麪包師傅的音樂盒還在咳嗽，我找不到原因。」`, `
Eleanor sat down on the low chair. She turned on the lamp. It worked.=Eleanor 坐上那張矮椅，打開燈。燈亮了。
"Pass me the small screwdriver," she said.=「把小的螺絲批遞給我。」她說。
The sign on the library door is different now: REPAIRS, SATURDAYS AND SUNDAYS. ASK FOR EITHER OF US.=圖書館門上的牌子換了：維修，星期六及星期日，找我們哪一個都可以。`],
    q: [['Eleanor 為什麼一直不去找字條？', '怕裏面什麼也沒有', '她不知道有小門', '她很忙'], ['第二張椅是給誰的？', '給女兒，一起工作', '給客人坐', '給 Nadia'], ['最後圖書館有什麼改變？', '兩個人一起修東西', '關門了', '收音機不見了']] },

  { id: 'd35', lv: 3, en: 'The Film Star and the Torpedo', zh: '女明星和魚雷', c: 'plum', em: 'hedystar', p: [`
In 1941, the most beautiful woman in Hollywood spent her evenings at a drawing table.=1941 年，荷里活最美麗的女人，晚上都坐在繪圖桌前。
Hedy Lamarr was a star. Directors gave her good dresses and very few lines.=Hedy Lamarr 是大明星。導演給她漂亮的裙子，卻很少給她對白。
She was bored. So, when the filming stopped, she invented things.=她覺得很悶。所以，拍完戲之後，她就去發明東西。`, `
She had been born in Vienna. Her first husband sold weapons, and he took her to his business dinners.=她在維也納出生。第一任丈夫賣軍火，常常帶她去生意飯局。
The men talked about ships and guns in front of her. Nobody imagined that she was listening.=男人在她面前談軍艦和槍炮，沒有人想到她在聽。
She was. One day she packed her bags and ran away, and she took what she had heard with her.=她在聽。有一天她收拾行李逃走，把聽到的一切也帶走了。`, `
Now there was a war. A torpedo could be guided by radio, but an enemy could find the radio signal and block it.=後來戰爭爆發。魚雷可以用無線電導航，但敵人找到信號，就可以把它截斷。
Her idea was simple. What if the signal kept jumping from one frequency to another?=她的想法很簡單：如果信號不停由一個頻率跳到另一個呢？
The enemy could not block what he could not find. But the ship and the torpedo had to jump together, at exactly the same moment.=敵人找不到，就截不斷。但軍艦和魚雷一定要在同一刻一起跳。`, `
She told her neighbour at dinner, a composer named George Antheil.=吃晚飯時，她把這件事告訴了鄰座的作曲家 George Antheil。
It was a lucky choice. He had once written music for player pianos, which play by themselves from a roll of paper with holes in it.=她找對了人。他曾經為自動鋼琴寫曲，那種琴靠一卷有洞的紙自己彈奏。
He knew how to make several of them play in time. Two rolls, one in the ship and one in the torpedo, could change the signal in the same way.=他懂得怎樣令幾部琴同步。兩卷紙，一卷在軍艦，一卷在魚雷，就可以用同樣的方式轉換信號。`, `
In August 1942 they received a patent. They offered it to the Navy.=1942 年 8 月，他們取得專利，把它交給海軍。
The Navy said that the machine would be too big to fit in a torpedo, and put the papers away.=海軍說那部機器太大，放不進魚雷，就把文件收起來了。
People told her that a film star could help the war more by selling war bonds. She sold millions of dollars' worth.=有人對她說，明星去賣戰爭債券，幫助更大。她賣出了幾百萬元。`, `
Twenty years later, when the patent had run out, the Navy began to use signals that jumped. She was paid nothing.=二十年後，專利已經過期，海軍才開始用會跳的信號。她一分錢也沒有收到。
Today many wireless machines share crowded air with the help of ideas like hers.=今天，很多無線裝置要在擠迫的空中分享信號，靠的就是這一類想法。
When an award finally came, she was over eighty and living quietly, far from the cameras.=等到終於有獎頒給她，她已經八十多歲，過着平靜的生活，遠離鏡頭。
For most of her life the world had looked at her. It had taken fifty years to listen.=她一生大部分時間，全世界都在看她。要到五十多年後，才有人聽她說話。`],
    q: [['她的主意是什麼？', '令信號不停轉換頻率', '把魚雷做得更小', '用電影騙敵人'], ['作曲家怎樣幫忙？', '用自動鋼琴的紙卷令兩邊同步', '寫了一首軍歌', '認識海軍的人'], ['最後一句想說什麼？', '人人只看外表，很遲才聽她的話', '她的電影太舊', '她說話太小聲']] },

  { id: 'd36', lv: 3, en: 'The Thread', zh: '迷宮裏的線', c: 'navy', em: 'mazethread', p: [`
This is an old Greek story, told again in simple English.=這是一個古老的希臘故事，用淺英文重新說一次。
Under the palace of Crete there was a maze. In the middle of the maze lived the Minotaur, half man, half bull.=克里特王宮下面有一座迷宮。迷宮中間住着 Minotaur，一半是人，一半是牛。
Every nine years, a ship came from Athens with fourteen young people in it. It always went home empty.=每九年，就有一艘船由雅典來，載着十四個年輕人。船總是空着回去。`, `
"This time I will go," said Theseus, the king's son, "and I will kill it."=「今次我去，」國王的兒子 Theseus 說，「我會殺死牠。」
His father could not stop him. "The ship has a black sail," the old man said. "If you live, change it for a white one. Then I will know before you land."=父親阻止不了他。「那艘船用黑帆，」老人說，「如果你活着，就換上白帆。那麼你未上岸，我就會知道。」
Theseus promised.=Theseus 答應了。`, `
In Crete, the king's daughter saw him walk off the ship. Her name was Ariadne.=在克里特，國王的女兒看着他下船。她叫 Ariadne。
"You may be strong enough to kill it," she told him that night. "But nobody has ever found the way out."=「你也許夠強壯，可以殺死牠，」那天晚上她對他說，「但從來沒有人找得到出口。」
She put something small into his hand. It was a ball of thread.=她把一件小東西放在他手裏。那是一個線球。`, `
He tied one end to the door and walked into the dark.=他把一端綁在門上，走進黑暗。
Left, right, left again. The passages looked the same. He let the thread run through his fingers.=左，右，再左。通道看起來都一樣。他讓線由指間滑過。
He smelled the monster before he heard it, and he heard it before he saw it.=他先聞到怪物的氣味，再聽到聲音，最後才看見牠。
It was a short fight. It was a long way back. But the thread was there, all the way to the door.=打鬥很短，回去的路很長。但那條線一直在，直到門口。`, `
They sailed that night, all of them, and Ariadne too.=當晚他們全部上船離開，Ariadne 也一起走。
On the way they stopped at an island. She fell asleep on the beach, and in the morning the ship was gone.=途中他們停在一個小島。她在沙灘上睡着了，到了早上，船已經不見了。
The old writers do not agree about why. Some say a god wanted her. Some say that he simply forgot.=古時的作家說法不一。有人說有一個神想得到她，也有人說，他只是忘了。`, `
He forgot something else as well.=他還忘記了另一件事。
Every day the old king had stood on a high rock, watching the sea.=老國王每天站在高高的岩石上，望着大海。
At last he saw the ship. The sail was black.=終於，他看見了那艘船。帆是黑色的。
He did not wait for it to come closer. The sea under that rock still has his name: the Aegean.=他沒有等船靠近。岩石下的那片海，今天仍然用他的名字：愛琴海。
Theseus had remembered every turn of the maze. It was the easy things that he lost.=迷宮裏每一個彎，Theseus 都記得。他失去的，都是容易記住的東西。`],
    q: [['Ariadne 給了他什麼？', '一個線球', '一把劍', '一幅地圖'], ['國王看見黑帆，以為怎樣？', '兒子死了', '有敵人來', '船要沉了'], ['最後一句是說什麼？', '他勝過最難的，卻忘了簡單的承諾', '迷宮很容易走', '他記性一直很好']] },

  /* ───── 第十九版：第十五程「冒險」嘅書 ───── */
  { id: 'b37', lv: 1, en: 'The Last Tomato', zh: '最後一個番茄', c: 'red', em: 'lasttomato', p: [`
I have a very small garden. It is one pot on the balcony.=我有一個很小的花園，就是露台上的一個花盆。
In May I planted a tomato in it.=五月，我在盆裏種了一棵番茄。
I watered it every day. I talked to it every night.=我每天澆水，每晚跟它說話。`, `
In August there were seven green tomatoes.=八月，結了七個青番茄。
One turned red. The next morning it was gone.=其中一個變紅了。第二天早上，它不見了。
Another one turned red. Gone!=另一個又變紅了。又不見了！`, `
I sat behind the curtain with a cup of tea and waited.=我拿着一杯茶，坐在窗簾後面等。
A thief came at six. He was fat and grey, and he had a long tail.=六點，小偷來了。牠又胖又灰，有一條長尾巴。
He took number six in his two small hands and ate it slowly.=牠用一雙小手拿着第六個，慢慢地吃。
He looked at me. He did not run.=牠看着我，沒有逃走。`, `
Now there was only one tomato left.=現在只剩下一個番茄。
I could pick it tonight, green and hard.=我可以今晚就摘，又青又硬。
Or I could wait one more day.=也可以多等一天。`, `
I waited. In the morning the tomato was still there, big and red.=我等了。早上，番茄仍然在，又大又紅。
Next to it there was a nut.=旁邊放着一粒果仁。
I cut the tomato in two and put half outside.=我把番茄切成兩半，一半放在外面。`],
    q: [['小偷是誰？', '一隻松鼠', '鄰居的小孩', '一隻貓'], ['果仁是誰放的？', '小偷', '「我」', '風吹來的'], ['最後「我」為什麼切開番茄？', '分一半給牠', '怕番茄壞了', '想種多一棵']] },

  { id: 'b38', lv: 1, en: 'Two Seats by the Window', zh: '窗邊的兩個座位', c: 'teal', em: 'twoseats', p: [`
Mr Bell always buys two seats on the plane.=Bell 先生坐飛機，總是買兩個座位。
He sits by the window. The seat next to him is empty.=他坐窗邊，旁邊的座位空着。
On the empty seat he puts a yellow hat.=他在空位上放一頂黃色帽子。`, `
"Sir, can I put this up there for you?" asks the young woman.=「先生，我替你放上去好嗎？」年輕的空姐問。
"No, thank you," he says. "She likes to look out."=「不用了，謝謝，」他說，「她喜歡看窗外。」
The young woman looks at the hat. Then she brings two cups of tea.=她看看帽子，然後拿來兩杯茶。`, `
Behind him there is a boy. It is his first time on a plane.=他後面有個男孩，第一次坐飛機。
His seat has no window. He tries not to cry.=他的座位沒有窗。他忍着不哭。
The plane starts to move. It is very loud.=飛機開始動，聲音很大。`, `
Mr Bell looks at the hat for a long time.=Bell 先生看着那頂帽子，看了很久。
"Would you mind, dear?" he asks it.=「親愛的，你介意嗎？」他問帽子。
Then he turns round. "Young man, there is a free seat here."=然後他轉過身來。「小朋友，這裏有個空位。」`, `
The boy puts the yellow hat on his head and looks out.=男孩戴上黃色帽子，望出窗外。
"I can see the sea! I can see a boat! It is so small!"=「我看見大海！看見一隻船！很小啊！」
Mr Bell closes his eyes. "Tell me everything," he says.=Bell 先生閉上眼睛。「全部告訴我吧。」他說。
"That is just what she used to do."=「她以前就是這樣的。」`],
    q: [['黃色帽子最可能是誰的？', '他去世的太太', '他的女兒', '那個男孩'], ['男孩為什麼想哭？', '他害怕，又沒有窗', '他不見了帽子', '他肚餓'], ['「她以前就是這樣」，是怎樣？', '把看見的都說出來', '戴着帽子睡覺', '常常喝茶']] },

  { id: 't1', lv: 2, sr: 'tin', ch: 1, en: 'The Wall', zh: '牆', c: 'forest', em: 'wallmap', p: [`
Grandma's house had been empty since March. Now it had to be sold.=外婆的房子由三月起就空着。現在要賣掉它。
Iris and her brother Cal had two weeks to paint the walls and mend the roof.=Iris 和哥哥 Cal 有兩個星期時間油牆、修屋頂。
The kitchen was full of dust, so Cal kept the door open with a heavy old tin.=廚房全是灰塵，所以 Cal 用一個很重的舊鐵盒頂住門，讓它開着。`, `
He knocked on the wall beside the oven. "Listen," he said. "It is hollow."=他敲敲焗爐旁邊的牆。「你聽，」他說，「裏面是空的。」
He made a small hole, and then a bigger one.=他開了一個小洞，然後開大一點。
There were no wires behind the wall, and no pipes. There was nothing but an old envelope.=牆後面沒有電線，也沒有水管，只有一個舊信封。`, `
Inside it was a map, drawn by hand in blue ink.=裏面是一張地圖，用藍色墨水手畫的。
They knew the place at once. It was the bay outside the window.=他們一看就認得，是窗外那個海灣。
But Grandma had added four little pictures: a shell, a boot, a star and a flower.=但外婆加了四個小圖畫：一個貝殼、一隻靴、一顆星和一朵花。
Under them she had written one line. "Four places, four numbers. Go when the sea goes out."=下面她寫了一行字：「四個地方，四個數字。退潮時去。」`, `
"Treasure," said Cal. He was forty-one years old, and he was smiling like a boy.=「是寶藏。」Cal 說。他四十一歲了，笑得像個小男孩。
"Grandma sold fish," said Iris. "She had no treasure."=「外婆是賣魚的，」Iris 說，「她沒有寶藏。」
"Then why did she bury a map in a wall?"=「那她為什麼把地圖埋在牆裏？」`, `
Iris looked out at the water. It was coming in, grey and slow.=Iris 看着外面的海水。灰色的水正慢慢漲上來。
On the wall by the window hung this year's calendar. Grandma had bought it at Christmas, when she was already ill.=窗邊牆上掛着今年的月曆。外婆聖誕節買的，那時她已經生病了。
Nearly every page was empty.=差不多每一頁都是空白的。
But beside tomorrow's date, in blue ink, there was a small shell.=但在明天的日期旁邊，有一個用藍色墨水畫的小貝殼。`],
    q: [['他們回來這間房子做什麼？', '整理好，準備賣掉', '找寶藏', '看外婆'], ['Cal 用什麼頂住廚房門？', '一個舊鐵盒', '一張地圖', '一桶油漆'], ['月曆上的貝殼有什麼意思？', '外婆早就計劃好', '明天是生日', '小孩亂畫的']] },

  { id: 't2', lv: 2, sr: 'tin', ch: 2, en: 'The Tide', zh: '潮水', c: 'forest', em: 'tidepath', p: [`
At twenty to six the next morning, the sea was a long way out.=第二天早上五時四十分，海水退得很遠。
A line of black stones led from the beach to Shell Rock, half a mile away. Iris had never seen it before.=一排黑色石頭由沙灘通往半英里外的貝殼石。Iris 從來沒見過這條路。
"How long do we have?" asked Cal.=「我們有多少時間？」Cal 問。
"Fifty minutes. After that, the path goes under."=「五十分鐘。之後，路就會被水蓋住。」`, `
The stones were wet and green. Cal fell twice and kept singing.=石頭又濕又綠。Cal 跌了兩次，還是不停唱歌。
On the rock there was no box and no cross. There was nothing but birds.=岩石上沒有箱子，也沒有交叉記號，只有鳥。
They looked under every stone. Forty minutes had already gone.=他們翻開每一塊石頭。四十分鐘已經過去。`, `
Then Iris stopped looking for treasure and thought about Grandma instead.=然後 Iris 不再找寶藏，改為想想外婆。
Grandma was short. Grandma had bad knees. Wherever she went, she looked for a place to sit.=外婆個子矮，膝蓋不好。無論去到哪裏，她都先找地方坐。
In the middle of the rock there was one flat stone. Iris sat down on it.=岩石中央有一塊平的石頭。Iris 坐了下來。
Between her feet, cut deep into the rock, was the number 7.=在她兩腳之間，深深刻着一個數字：7。`, `
"Cal!" she shouted. He did not answer. He was staring at the beach.=「Cal！」她大叫。他沒有回答，只是呆呆看着沙灘。
The first stones had disappeared.=最前面的石頭已經不見了。
They ran. The water was round their ankles, and then it was round their knees.=他們拔腿就跑。水浸到腳踝，然後浸到膝蓋。
"Take my hand," said Cal. "Whatever you do, do not stop."=「拉着我的手，」Cal 說，「無論怎樣都不要停。」`, `
For a long time they lay on the sand, wet and laughing.=他們躺在沙上很久，全身濕透，不停地笑。
"We have not done that for thirty years," said Iris.=「我們三十年沒有這樣玩過了。」Iris 說。
"One number," said Cal. "Three to go."=「一個數字，」Cal 說，「還有三個。」
Iris took out the map. It was wet, but the ink had not run. Grandma had used a pen for boats.=Iris 拿出地圖。地圖濕了，但墨水沒有化開。外婆用的是寫船身的筆。
The next picture was the boot.=下一幅圖畫，是靴子。`],
    q: [['他們有多少時間？', '五十分鐘', '五小時', '一整天'], ['Iris 怎樣找到數字？', '想起外婆總要坐下', '翻開石頭', '跟着小鳥'], ['為什麼要跑？', '潮水漲回來', '有人追', '下大雨']] },

  { id: 't3', lv: 2, sr: 'tin', ch: 3, en: 'The Old Climber', zh: '老登山家', c: 'forest', em: 'oldboot', p: [`
The boot was drawn beside the last house on the hill.=靴子畫在山上最後一間屋旁邊。
An old man opened the door before they could knock.=他們還未敲門，一個老人就開了門。
"You took your time," he said. "I have been waiting since March."=「你們真慢，」他說，「我由三月等到現在。」`, `
His name was Mr Haddad. His legs were weak now, but his walls were covered in mountains.=他叫 Haddad 先生。他的腿已經沒有力，但牆上掛滿雪山的照片。
In one photo a young woman stood on a summit in big boots, laughing at the sky.=其中一張，一個年輕女人穿着大靴站在山頂，對着天空大笑。
"That is Grandma," said Iris slowly. "But Grandma was afraid of stairs."=「那是外婆，」Iris 慢慢地說，「但外婆連樓梯都怕。」`, `
"She was afraid of nothing," said the old man. "Her knees were bad because of me."=「她什麼都不怕，」老人說，「她的膝蓋不好，是因為我。」
"In 1961 I fell into a hole in the ice. She lay in the snow and held the rope for five hours."=「1961 年，我跌進一個冰洞。她伏在雪地上，拉住繩子五個小時。」
"She never told us that."=「她從沒告訴過我們。」
"I asked her not to. You see, I was the guide."=「是我叫她不要說的。你知道，我才是嚮導。」`, `
He gave them an old boot, as hard as wood. Inside, in blue ink, was the number 2.=他給他們一隻舊靴，硬得像木頭。裏面用藍色墨水寫着數字 2。
"And the star?" asked Cal. "Is it in the sky?"=「那顆星呢？」Cal 問，「在天上嗎？」
Mr Haddad put soup on the table. "It is nearer than that," he said. "Go home and go to bed."=Haddad 先生把湯放在桌上。「比那個近，」他說，「回家睡覺吧。」`, `
So they lay down in their old room, in two beds that were much too short, and turned off the light.=於是他們躺在以前的睡房，睡在兩張太短的牀上，關了燈。
On the ceiling, the plastic stars of their childhood were still shining, green and weak.=天花板上，小時候貼的塑膠星星仍然發着微弱的綠光。
"Cal," said Iris after a while. "Who put those up?"=「Cal，」過了一會兒，Iris 說，「那些是誰貼的？」
"Grandma did. When we were small."=「外婆啊，我們小時候貼的。」
"Look at the big ones. Only the big ones."=「你看那些大的。只看大的。」
There were nine of them, and they made a 4.=一共九顆，排成一個 4 字。`],
    q: [['外婆的膝蓋為什麼不好？', '以前救過 Haddad 先生', '賣魚太辛苦', '跌下樓梯'], ['她為什麼從沒說過？', 'Haddad 先生叫她不要說', '她忘記了', '沒有人相信'], ['「星」在哪裏？', '睡房的天花板', '夜空', '靴子裏']] },

  { id: 't4', lv: 2, sr: 'tin', ch: 4, en: 'The Tin', zh: '鐵盒', c: 'forest', em: 'seedtin', p: [`
Now only the flower was left. On the map it stood beside Grandma's own front door.=現在只剩下那朵花。地圖上，它就在外婆家的大門旁邊。
But there were no flowers there, only grass. She had stopped planting when her knees got worse.=但那裏沒有花，只有草。她膝蓋變差之後，就不再種花了。
They dug for two days. They found a spoon, a toy car and a great many stones.=他們挖了兩天，找到一隻匙羹、一架玩具車，還有很多石頭。`, `
On Friday a young woman came to look at the house. She had a baby on her back.=星期五，一個年輕女人來看房子。她背着一個嬰兒。
"What a pity," she said at the door. "The blue flowers have gone."=「真可惜，」她站在門口說，「藍色的花沒有了。」
"What blue flowers?" asked Iris.=「什麼藍色的花？」Iris 問。
"There is an old photo in the library. They grew all round the number."=「圖書館有張舊照片，花開滿門牌的四周。」`, `
Iris pulled away the dead leaves beside the door. Under them was a small white plate with the number of the house: 9.=Iris 撥開門邊的枯葉，下面有一塊白色小牌，寫着門牌號碼：9。
In forty years nobody had needed it. The postman knew everyone.=四十年來，沒有人需要看它。郵差認識所有人。
"Seven, two, four, nine," said Cal. "Wonderful. But four numbers for what?"=「7、2、4、9，」Cal 說，「太好了。但四個數字用來做什麼？」
Then he stopped. He was looking at the kitchen door.=然後他停住了。他正看着廚房門。
For twelve days, a heavy old tin had kept it open. On its lid there was a lock.=十二天以來，一個很重的舊鐵盒一直頂着那道門。盒蓋上，有一把鎖。`, `
It opened with a click. There was no gold. There were forty small envelopes of seeds, and a letter.=「咔」一聲，鎖開了。裏面沒有黃金，只有四十小包種子，和一封信。
"My dears," it said. "If I had left you money, you would have shared it and gone home."=「親愛的，」信上寫道，「如果我留錢給你們，你們分完就會各自回家。」
"This way you got wet together, you met my oldest friend, and you slept in your old beds."=「這樣，你們就一起弄濕了身，見過我最老的朋友，還睡過以前的牀。」
"That was the treasure. The seeds are only for the garden."=「那就是寶藏。種子不過是給花園的。」`, `
Iris read it twice. Cal went outside to look at the sky for a while.=Iris 讀了兩次。Cal 走出去，看了一會兒天空。
The young woman was still at the gate with her baby. "So," she said, "when could we move in?"=年輕女人仍然抱着嬰兒站在閘門口。「那麼，」她說，「我們什麼時候可以搬進來？」
Iris looked at the grass, and at the sea, which was going out again.=Iris 看着草地，又看着大海。海水又在退了。
"I am so sorry," she said. "It is not for sale."=「真的很對不起，」她說，「這間屋不賣了。」
Then she held out one small envelope. "But please take some blue ones."=然後她遞上一小包種子。「不過，請拿一點藍色的花回去。」`],
    q: [['第四個數字在哪裏？', '門牌上', '花園的泥土裏', '鐵盒裏'], ['鐵盒一直在哪裏？', '頂住廚房門', '埋在草地下', '圖書館'], ['外婆說的「寶藏」是什麼？', '兄妹一起過的日子', '四十包種子', '這間房子']] },

  { id: 'd37', lv: 3, en: 'Miss Unsinkable', zh: '永不沉沒的女人', c: 'navy', em: 'threeships', p: [`
When Violet Jessop was a child in Argentina, she became very ill. The doctors said that she would soon die.=Violet Jessop 小時候住在阿根廷，生了一場大病。醫生說她很快就會死。
She did not. It was the first time that people were wrong about her.=她沒有死。這是人們第一次看錯她。
At twenty-one she went to work at sea. She made beds, carried tea and looked after passengers who were seasick.=二十一歲，她開始在船上工作：鋪牀、端茶、照顧暈船的乘客。`, `
In 1911 she was on the Olympic, the largest passenger ship in the world, when a warship hit it. The Olympic had two large holes in its side, but it got home.=1911 年，她在當時世界最大的客輪奧林匹克號上，一艘軍艦撞了上來。船身穿了兩個大洞，但仍然回得到港。
Seven months later she joined its sister ship. People said that this one could not sink.=七個月後，她轉到它的姊妹船工作。人們說，這艘船不會沉。
It was called the Titanic.=它叫鐵達尼號。`, `
On the night of the fourteenth of April 1912, she was almost asleep when she heard a long, tearing noise.=1912 年 4 月 14 日晚上，她快要睡着時，聽見一陣長長的撕裂聲。
She was told to stand on deck and show frightened passengers how to stay calm.=她奉命站在甲板上，讓受驚的乘客看看怎樣保持冷靜。
As her lifeboat went down, an officer put something in her arms. It was a baby.=她的救生艇放下去時，一個船員把一樣東西塞進她懷裏。是一個嬰兒。
She held it against her all night, in the dark, on a sea as flat as glass.=她整夜在黑暗中緊抱着他，海面平得像玻璃。
In the morning, on the ship that saved them, a woman ran up, took the baby and ran away, crying. She did not say a word.=早上，在救起他們的船上，一個女人跑過來，搶過嬰兒，哭着跑開，一句話也沒有說。`, `
There was a third sister. During the First World War the Britannic was a hospital ship, and Violet was on it as a nurse.=還有第三艘姊妹船。第一次世界大戰時，不列顛號是一艘醫院船，Violet 在船上當護士。
On a bright morning in November 1916, near Greece, there was a loud bang. In less than an hour the ship was gone.=1916 年 11 月一個晴朗的早上，在希臘附近，船上傳來一聲巨響。不到一小時，船就沉了。
Her lifeboat was being pulled towards the turning propellers, so she jumped.=她的救生艇正被拉向轉動的螺旋槳，於是她跳了下去。
Something hit her head, hard. Years later, a doctor looked at an X-ray and asked when she had broken her skull.=有東西重重撞到她的頭。多年之後，醫生看着 X 光片，問她什麼時候撞裂過頭骨。`, `
She did not lose everything that day. After the Titanic, a friend had joked that before the next disaster she should find her toothbrush first.=那天她並沒有失去一切。鐵達尼號之後，朋友開玩笑說，下次遇上災難之前，記得先拿牙刷。
So, before she left her room on the Britannic, she did.=所以，在不列顛號上，離開房間之前，她真的拿了。`, `
You might think that she never went near a ship again. She was back at work in 1920, and she stayed at sea for another thirty years.=你可能以為她從此不再上船。1920 年，她又回到船上工作，一做又是三十年。
When she finally stopped, she bought a small house in the English countryside, a long way from the water, and kept chickens.=最後退休時，她在英國鄉下買了一間小屋，離海很遠，養了一羣雞。
She died in 1971, at the age of eighty-three. In the end it was her heart that stopped her, and not the sea.=1971 年，她去世了，享年八十三歲。最後令她停下來的，是她的心臟，不是大海。`],
    q: [['她在三艘姊妹船上遇到什麼？', '一次相撞，兩次沉船', '三次沉船', '三次火災'], ['她為什麼跳下救生艇？', '船被拉向螺旋槳', '她想救嬰兒', '艇上太多人'], ['最後一句想說什麼？', '大海始終沒有打敗她', '她死在船上', '她很怕水']] },

  { id: 'd38', lv: 3, en: 'The Gold Bug', zh: '金甲蟲', c: 'plum', em: 'goldbug', p: [`
Edgar Allan Poe wrote this story in 1843. It is told here in a shorter way, and a few things have been changed.=這個故事由愛倫坡寫於 1843 年。這裏縮短了，也改動了幾個地方。
My friend Legrand lived alone in a hut on an island near Charleston. He read a great deal and collected insects.=我的朋友 Legrand 獨自住在查爾斯頓附近一個島上的小屋裏。他看很多書，又收集昆蟲。
One cold evening I found him beside the fire, very excited. "I have caught a bug," he said, "and I believe it is made of gold."=一個寒冷的晚上，我去找他。他坐在火邊，非常興奮。「我捉到一隻甲蟲，」他說，「我相信牠是金做的。」`, `
He had lent it to a neighbour, so he drew it for me on an old piece of paper from his pocket.=他把甲蟲借了給鄰居，所以從口袋拿出一張舊紙，畫給我看。
I held it near the fire to see it better. "This is not a bug," I said. "It is a skull."=我把紙拿近火爐，想看清楚。「這不是甲蟲，」我說，「是一個骷髏頭。」
Legrand took it back, turned white and locked it in a drawer. He hardly spoke to me again that night.=Legrand 拿回那張紙，臉色發白，把它鎖進抽屜。那一晚，他幾乎沒有再跟我說話。`, `
A month later he came to my door with a spade and a rope, and with eyes that had not slept.=一個月後，他來到我家門口，帶着鏟和繩，眼睛像很久沒有睡過。
We walked for two hours to an enormous tree. "Climb," he said. "Go out along the seventh branch."=我們走了兩小時，來到一棵巨大的樹下。「爬上去，」他說，「沿着第七條樹枝走出去。」
At the end of it a human skull was fixed to the wood. I nearly fell.=樹枝盡頭釘着一個人的頭骨。我差點跌下來。
"Drop the bug through the left eye!" he shouted. I did, and he marked the spot below and measured fifty feet from the tree.=「讓甲蟲穿過左眼掉下來！」他大叫。我照做了。他在下面做了記號，再由大樹量出五十呎。`, `
We dug until midnight, and found nothing but earth.=我們一直挖到半夜，除了泥土，什麼都沒有。
Legrand sat down with his head in his hands. Then, slowly, he looked up. "Which eye did you use?"=Legrand 坐下來，雙手抱着頭。然後他慢慢抬起頭。「你用了哪一隻眼？」
"The left," I said, and pointed. I was pointing at the one on my left. The skull had been facing me.=「左眼。」我說着，用手一指。我指的是在我左邊那一隻。但骷髏頭是面對着我的。
He laughed out loud. We moved the mark a few inches, measured again and dug again.=他放聲大笑。我們把記號移開幾吋，再量一次，再挖一次。
At two in the morning the spade hit wood. Under the lid our lamp lit up a fire of gold and jewels.=凌晨兩點，鏟子碰到木頭。蓋子下面，我們的燈照出一片金光和珠寶。`, `
"But how did you know?" I asked, when we had carried the last bag home.=「你怎會知道的？」把最後一袋搬回家後，我問他。
"You told me," he said. "I drew a bug, and you saw a skull. The skull was on the other side, and it was not there before you sat by the fire."=「是你告訴我的，」他說，「我畫的是甲蟲，你看見的卻是骷髏頭。它在紙的另一面，在你坐近火爐之前，根本沒有。」
"It was drawn in secret ink, which only heat can show. So I warmed the whole page, and line after line of numbers and signs came up."=「那是用隱形墨水畫的，只有熱力才會令它出現。於是我把整張紙烘熱，一行行數字和符號就浮了出來。」`, `
"And how did you read them?"=「那你怎樣讀得懂？」
"I counted. In English, no letter is used as often as e. In the message, the most common sign was 8. So 8 was e."=「我數。英文裏，沒有一個字母比 e 用得更多。那段密碼裏，最常見的記號是 8。所以 8 就是 e。」
"Then I looked for the most common word, the. I saw the same three signs again and again, and the last one was always 8."=「然後我找最常見的字：the。我看見同樣三個記號不停出現，而最後一個總是 8。」
"Now I had t and h as well. Every letter I found gave me the next one. It is like a wall, you see. You only have to move the first stone."=「這樣我就有了 t 和 h。每找到一個字母，就帶出下一個。就像一道牆，你只需要搬開第一塊石。」
I have often thought of that since, whenever I meet a page that I cannot read.=從此以後，每次遇到讀不懂的一頁，我都會想起這番話。`],
    q: [['骷髏頭為什麼會出現？', '火的熱力令墨水現形', '有人偷偷畫上去', '甲蟲弄髒了紙'], ['第一次為什麼挖不到？', '「我」弄錯了左右', '有人先來過', '繩子太短'], ['他怎樣破解密碼？', '先找最常見的記號', '問海盜', '在圖書館查']] },

  /* ───── 第二十版：第十六程「大人的世界」嘅書 ───── */
  { id: 'b39', lv: 1, en: 'Please', zh: '請', c: 'ochre', em: 'pleasebox', p: [`
Grandma has a small round machine in her kitchen. It can talk.=婆婆的廚房裏，有一部圓圓的小機器，它會說話。
"Please tell me the weather," she says every morning.=她每天早上都說：「請告訴我今天的天氣。」
"It is sunny," says the machine. "Thank you, dear," says Grandma.=「今天天晴。」機器說。「多謝你，親愛的。」婆婆說。`, `
Her grandson Ben laughs. "It is only a machine! You do not have to say please."=她的孫兒 Ben 笑了。「它只是一部機器！不用說請。」
"I know," says Grandma. She says good night to it, too.=「我知道。」婆婆說。她還會跟它說晚安。`, `
One cold night in January, Grandma falls in the kitchen.=一月一個寒冷的晚上，婆婆在廚房跌倒了。
Her leg hurts. Her phone is in the bedroom. The house is dark.=她的腿很痛，電話在睡房，屋裏很黑。
"Please," she says in a very small voice. "Please call Ben."=「請……」她用很小的聲音說，「請打給 Ben。」`, `
"Calling Ben," says the machine.=「正在打給 Ben。」機器說。
Ben comes in his pyjamas and one shoe. Then the ambulance comes.=Ben 穿着睡衣和一隻鞋就趕來，然後救護車也來了。
"Good night," says Grandma to the machine as they carry her out. "And thank you."=他們把婆婆抬出去時，她對機器說：「晚安，多謝你。」`, `
In spring she is home again, with a new stick and a new red coat.=春天，她又回家了，有新的手杖和新的紅色大衣。
"Grandma," says Ben softly, "you know it does not understand thank you."=「婆婆，」Ben 輕聲說，「你知道它不明白什麼是多謝。」
"Of course not. It is a machine," she says.=「當然不明白，它是機器。」她說。
She pours his tea. "But I am not."=她替他倒茶。「但我不是。」`],
    q: [['Ben 起初為什麼笑？', '婆婆對機器說「請」', '機器說錯天氣', '婆婆跌倒了'], ['婆婆怎樣求救？', '叫機器打給 Ben', '自己走去拿電話', '大聲叫鄰居'], ['最後一句是什麼意思？', '人就應該有禮貌', '機器比人好', '她想要新機器']] },

  { id: 'b40', lv: 1, en: 'Nine Thousand Kilometres', zh: '九千公里', c: 'blue', em: 'gymbike', p: [`
Every evening at seven, a man comes to our gym. His name is Sami.=每天晚上七點，有個男人來我們的健身室。他叫 Sami。
He does not lift anything. He sits on the last bike and rides for two hours.=他什麼都不舉，只坐在最後那部單車上，踩兩小時。
There is a map on his phone. A small blue dot moves across it.=他的電話上有一張地圖，一個小藍點在上面移動。`, `
"Where are you going?" I ask him one day.=「你要去哪裏？」有一天我問他。
"Home," he says. "It is nine thousand kilometres."=「回家，」他說，「有九千公里。」
There is a war in his country. No planes fly there. So he rides.=他的國家正在打仗，沒有飛機飛去，所以他踩單車去。`, `
"Where are you tonight?" people begin to ask.=大家開始問他：「今晚你去到哪裏？」
"In the mountains. It is snowing," he says, and we all look at the rain outside.=「在山裏，正在下雪。」他說。我們全都望着外面的雨。
Somebody brings him soup. Somebody puts a small flag on the bike.=有人給他帶湯，有人在單車上插了一枝小旗。`, `
In March he is ill for two weeks. The bike is not empty.=三月，他病了兩個星期。那部單車沒有空着。
I ride for an hour. Then the teacher rides. Then the old lady from the pool.=我踩一小時，然後老師踩，然後是泳池那位老太太。
When he comes back, the blue dot is six hundred kilometres nearer.=他回來時，藍點近了六百公里。`, `
On the last night the gym is full, and nobody is training.=最後一晚，健身室裏擠滿人，沒有人在做運動。
"Ten metres," says Sami. "Five. There is the blue door. There is the lemon tree."=「還有十米，」Sami 說，「五米。那是藍色的門，那是檸檬樹。」
He stops. He takes his phone and calls a number.=他停下來，拿起電話，撥了一個號碼。
"Mother," he says, "I am outside."=「媽媽，」他說，「我在門外。」`],
    q: [['Sami 為什麼踩單車？', '回不了家，就這樣「回家」', '想參加比賽', '醫生叫他減肥'], ['他生病時，藍點為什麼還會動？', '其他人替他踩', '電話壞了', '他在家裏踩'], ['最後他真的在家門外嗎？', '不是，他仍在健身室', '是，他坐飛機回去了', '是，他踩了九千公里']] },

  { id: 'w1', lv: 2, sr: 'nine', ch: 1, en: 'Division Nine', zh: '第九部', c: 'wine', em: 'ninefloor', p: [`
The letter said: "Welcome to the Harlow Group. You will join Division Nine."=信上寫着：「歡迎加入 Harlow 集團。你會加入第九部。」
On her first day, Lin asked the woman at the front desk what Division Nine did.=上班第一天，Lin 問接待處的女士，第九部是做什麼的。
The woman looked in a thick book. "Ninth floor," she said. "It does not say anything else."=那位女士翻了翻一本厚厚的書。「九樓，」她說，「上面沒有寫別的。」`, `
Nine people worked there, behind nine old desks. It was the quietest office Lin had ever seen.=那裏有九個人，坐在九張舊書桌後面。Lin 從未見過這麼安靜的辦公室。
"You report to me," said Mr Pell, a thin man in a grey suit. "The work is simple, but it must be done properly."=「你向我匯報。」Pell 先生說。他很瘦，穿着灰色西裝。「工作很簡單，但一定要做得好。」
He gave her a chair, a lamp and a rubber stamp.=他給她一張椅、一盞燈和一個橡皮圖章。`, `
Every morning at ten, a young man brought a pile of papers from Division Four.=每天早上十點，一個年輕人會從第四部送來一疊文件。
Everyone took one, looked at the bottom of the page, stamped it and put it in a tray.=每人拿一張，看看頁底，蓋個印，再放進盤子。
At four the young man came back and carried the tray down to Division Six.=四點，年輕人再來，把盤子送去第六部。`, `
"What are they about?" Lin asked on Wednesday.=「這些文件是說什麼的？」星期三，Lin 問。
Eight people stopped stamping. "We are not paid to read them," said the woman beside her, quite kindly.=八個人都停了手。「我們的工資不包括看內容。」旁邊的女士說，語氣很和善。
So on Thursday, when nobody was looking, Lin read one.=於是星期四，趁沒有人看見，Lin 看了一張。`, `
It was yellow and soft, like an old banknote. There were hundreds of stamps on it, one on top of another.=那張紙又黃又軟，好像一張舊鈔票。上面有幾百個蓋印，一個疊着一個。
At the top there was a date. It was thirty years ago.=最上面有個日期，是三十年前。
Under the date there was only one line: "Do we still need Division Nine? Please advise."=日期下面只有一行字：「我們還需要第九部嗎？請回覆。」`],
    q: [['第九部的人每天做什麼？', '在文件上蓋印', '寫報告', '接電話'], ['為什麼沒有人知道文件的內容？', '沒有人會去看', '文件是外文', '文件鎖起來了'], ['Lin 看的那張紙寫了什麼？', '問還需不需要第九部', '叫她離職', '第九部要搬走']] },

  { id: 'w2', lv: 2, sr: 'nine', ch: 2, en: 'The Circle', zh: '一個圈', c: 'wine', em: 'paperring', p: [`
Lin put a tiny red dot in the corner of the yellow page and stamped it.=Lin 在那張黃紙的角落點了一個小紅點，然後蓋上印。
At four o'clock it went down to Division Six. Lin went down too, with an empty cup, as if she were looking for coffee.=四點，它被送到第六部。Lin 也跟着下去，拿着空杯子，好像在找咖啡。
Division Six stamped it and sent it to Division Two.=第六部蓋了印，送去第二部。`, `
Division Two kept it for three days and sent it to headquarters.=第二部放了三天，送去總部。
Headquarters stamped it "Important" and sent it to Division Four.=總部蓋上「重要」，送去第四部。
On the eleventh day, at ten in the morning, the young man brought it back to the ninth floor. The red dot was still there.=第十一天早上十點，年輕人把它送回九樓。紅點仍然在。`, `
Lin sat and did the sum on the back of an envelope.=Lin 坐下來，在信封背面算了一算。
Thirty years, eleven days for each circle. The question had been round the building almost a thousand times.=三十年，每圈十一天。這個問題，已經在大樓裏轉了接近一千圈。
Everybody had passed it on. Nobody had answered it, because nobody thought it was their job.=人人都把它傳下去，沒有人回答，因為沒有人覺得是自己的工作。`, `
She waited until the others had gone home, and then she put the page on Mr Pell's desk.=她等其他人都下班了，才把那張紙放在 Pell 先生的桌上。
He did not pick it up. "I know," he said. "I read it on my fourth day. That was twenty-six years ago."=他沒有拿起來。「我知道，」他說，「我上班第四天就看過了，那是二十六年前。」
"And you said nothing?"=「你一直沒有說？」
"Nine people work here, Lin. Nine families. If somebody answers that question, we all go home."=「這裏有九個人，Lin，九個家庭。只要有人回答這個問題，我們全都要回家。」`, `
Lin looked at the nine desks, and at the photos and plants on them.=Lin 望着那九張書桌，望着桌上的照片和植物。
Then the telephone rang. It had not rung since she started.=這時電話響了。自她上班以來，它從未響過。
Mr Pell listened for a long time and put it down very carefully.=Pell 先生聽了很久，非常小心地放下電話。
"There is a new chief executive," he said. "She is visiting every division. She will be here at nine tomorrow."=「來了一位新的行政總裁，」他說，「她會巡視每個部門。明早九點，她會來這裏。」`],
    q: [['Lin 為什麼點一個紅點？', '想跟着那張紙去看看', '想弄髒它', '老闆叫她做'], ['為什麼三十年都沒有人回答？', '人人都以為不是自己的事', '沒有人看得懂', '紙不見了'], ['Pell 先生為什麼不說？', '怕九個人失去工作', '他不識字', '他忘了']] },

  { id: 'w3', lv: 2, sr: 'nine', ch: 3, en: 'The Visit', zh: '巡視', c: 'wine', em: 'chairpile', p: [`
Nobody went home that night. Mr Pell called the others back, one by one, and told them everything.=那一晚沒有人回家。Pell 先生逐個把其他人叫回來，把一切都告訴他們。
"So what do we actually do?" asked the youngest. Nobody could think of an answer.=「那我們實際上是做什麼的？」最年輕的一個問。沒有人想得出答案。
Then Lin looked at the pile of papers on the table. "We could read them," she said.=這時，Lin 望着桌上那疊文件。「我們可以看看內容。」她說。`, `
They took off their jackets and began.=他們脫下外套，開始看。
"Division Two is buying two hundred chairs," said someone.=「第二部正要買二百張椅子。」有人說。
"That's funny," said someone else. "Division Six is throwing away two hundred chairs."=「真有趣，」另一個人說，「第六部正要扔掉二百張椅子。」
There was a short silence. Then everybody started to talk at once.=大家靜了一會，然後全部人同時說起話來。`, `
They found an empty building in Leeds. The company had been paying rent for it since 1998.=他們發現列斯有一座空置的大樓，公司由 1998 年起一直替它交租。
They found two teams who were writing the same report, one floor apart.=他們發現有兩個小組在寫同一份報告，只隔一層樓。
By five in the morning the list was four pages long. The woman beside Lin had flushed cheeks and ink on her nose.=到了早上五點，清單已經有四頁長。Lin 旁邊的女士雙頰通紅，鼻上沾了墨水。`, `
At nine the lift opened. The new chief executive was small, with a large bag and very sharp eyes.=九點，電梯門打開。新行政總裁個子很小，拿着大袋，眼神非常銳利。
"I have seen eight divisions," she said. "They all gave me coffee and a speech. What do you do here?"=「我看過八個部門了，」她說，「每個都給我咖啡和一篇演講。你們這裏是做什麼的？」
Mr Pell opened his mouth, and shut it. He looked at Lin. Then he stood up straight.=Pell 先生張開口，又合上。他看看 Lin，然後站直了身。
"We read," he said. "Nobody else does."=「我們看文件，」他說，「其他人都不看。」`, `
She read all four pages standing up. It took twenty minutes. Once, she laughed.=她站着把四頁全部看完，花了二十分鐘。中途笑了一次。
Then she took the yellow page from the top of the pile. "And what is this?"=然後，她從那疊文件上拿起那張黃紙。「那這是什麼？」
Nobody breathed. She read the line, and then the date, and then all the stamps.=沒有人敢呼吸。她看了那行字，再看日期，再看所有的印。
She wrote something on it, too small for them to see, and folded it. "You will have my answer in eleven days," she said.=她在上面寫了些東西，字小得他們看不見，然後把紙摺好。「十一天後，你們會收到我的答覆。」她說。`],
    q: [['他們整晚做了什麼？', '把文件讀一遍', '搬走椅子', '寫辭職信'], ['第二部和第六部有什麼問題？', '一個買椅子，一個扔椅子', '兩個都沒有椅子', '兩個都在寫報告'], ['Pell 先生說「其他人都不看」，是說什麼？', '沒有人看文件內容', '沒有人看他', '沒有人看書']] },

  { id: 'w4', lv: 2, sr: 'nine', ch: 4, en: 'The Answer', zh: '答案', c: 'wine', em: 'yespage', p: [`
On the eleventh day nobody could work. They watered the plants twice.=第十一天，沒有人能專心工作。他們替植物澆了兩次水。
At nine there was nothing. At ten the young man from Division Four came in with the usual pile.=九點，什麼都沒有。十點，第四部的年輕人像平日一樣，拿着一疊文件進來。
"She sent it the normal way," said Mr Pell, and he almost smiled. "It has been round the building one more time."=「她用平常的方法寄來，」Pell 先生說，差點笑出來，「它又在大樓裏多轉了一圈。」`, `
It was the third page from the top. His hands were shaking, so he gave it to Lin.=它在上面數下來第三張。他雙手發抖，於是把它交給 Lin。
Under the old question there was one new word, in blue ink.=舊問題下面，多了一個字，是用藍色墨水寫的。
"Yes," Lin read out.=「是。」Lin 讀出來。`, `
There was a second line below it, much smaller.=下面還有第二行，字小得多。
"From Monday, Division Nine will report to me. Please go on reading. And please, somebody, open the windows."=「由星期一起，第九部直接向我匯報。請繼續看下去。還有，請哪位打開窗吧。」
Somebody laughed, and then somebody cried, and the youngest opened all six windows at once.=有人笑了，然後有人哭了，最年輕的那個一口氣打開了六扇窗。
Thirty years of dust flew out over the city.=三十年的灰塵，飛到城市上空。`, `
Mr Pell retired in the spring. They gave him a watch, a cake and two hundred chairs, but only the first two were real.=Pell 先生在春天退休。他們送他一隻錶、一個蛋糕和二百張椅子，不過只有頭兩樣是真的。
"I should have answered it myself," he told Lin at the door. "Twenty-six years ago I had a pen, too."=「我當時就應該自己回答，」他在門口對 Lin 說，「二十六年前，我手裏也有筆。」`, `
Lin was appointed head of Division Nine. She was the youngest in the company.=Lin 被委任為第九部主管，是全公司最年輕的一位。
On her first morning the young man brought a pile from Division Four, and she took the page on top.=上任第一個早上，年輕人從第四部送來一疊文件，她拿起最上面的一張。
It was very old. It said, "Who is responsible for the clock in the hall? It has stopped."=那張紙非常舊，上面寫着：「大堂的鐘由誰負責？它停了。」
Lin looked at the rubber stamp on her desk. Then she put it in a drawer, picked up a pen, and wrote: "I am."=Lin 望着桌上的橡皮圖章，把它放進抽屜，拿起筆，寫下：「我負責。」`],
    q: [['新行政總裁的答案是什麼？', '需要第九部', '關閉第九部', '下星期再說'], ['Pell 先生後悔什麼？', '沒有自己回答', '沒有拿走椅子', '太早退休'], ['Lin 最後為什麼收起圖章？', '她要自己回答問題', '圖章壞了', '她不想工作']] },

  { id: 'd39', lv: 3, en: 'The Three Questions', zh: '三個問題', c: 'green', em: 'spadecrown', p: [`
Leo Tolstoy wrote this story in 1903. It is told here in a shorter way.=這個故事由托爾斯泰寫於 1903 年，這裏縮短了來說。
Once there was a king who believed he would never fail if he always knew three things.=從前有個國王，他相信只要知道三件事，就永遠不會失敗。
What is the right time to begin? Who are the right people to listen to? And what is the most important thing to do?=什麼時候開始才對？應該聽誰的話？還有，最重要的事是什麼？
He promised a great reward for the answers. Scholars came from every city, and no two of them agreed.=他懸賞重金徵求答案。學者從各個城市趕來，但沒有兩個人意見相同。`, `
In a wood nearby lived an old man who was known to be wise. He received only simple people.=附近的樹林裏，住着一位以智慧聞名的老人。他只肯見普通人。
So the king put on plain clothes, left his guards behind, and went in on foot.=於是國王換上樸素的衣服，留下護衛，自己走路進去。
The old man was digging the ground in front of his hut. He was thin, and he breathed heavily.=老人正在小屋前面掘地。他很瘦，喘着大氣。
The king asked his three questions. The old man listened, spat on his hands and went on digging.=國王問了三個問題。老人聽了，往手心吐了口水，繼續掘。
"You are tired," said the king. "Give me the spade."=「你累了，」國王說，「把鏟子給我。」`, `
He dug for two hours, and asked again. There was no reply. The sun began to go down behind the trees.=他掘了兩小時，再問一次。沒有回答。太陽開始落到樹後面。
"I came to you for an answer," said the king at last. "If you have none, tell me, and I will go home."=「我來是為了答案，」國王終於說，「如果你沒有，就告訴我，我會回家。」
"Somebody is running," said the old man. "Let us see who it is."=「有人跑過來了，」老人說，「看看是誰。」
A man with a beard came out of the wood, with his hands pressed to his stomach. Blood ran between his fingers, and he fell at the king's feet.=一個留着鬍子的男人從樹林裏跑出來，雙手按着肚子，血從指縫間流出來。他倒在國王腳前。`, `
The king washed the wound and tied it with his own handkerchief. He changed the cloth again and again until the blood stopped.=國王替他洗傷口，用自己的手帕包紮。他換了一次又一次布，直到血止住。
He brought fresh water, and carried the man inside. Then he sat down by the door and fell asleep.=他打來清水，把那個人抱進屋裏，然後坐在門邊睡着了。
In the morning the stranger was looking at him with shining eyes. "Forgive me," he said.=早上，那個陌生人用發亮的眼睛望着他。「原諒我。」他說。
"I do not know you. I have nothing to forgive," said the king.=「我不認識你，沒有什麼要原諒。」國王說。`, `
"You do not know me, but I know you. You took my brother's land, and I swore to kill you.=「你不認識我，但我認識你。你奪去我兄弟的土地，我發誓要殺你。
I waited on the path all day, but you did not come back. So I left my hiding place, and your guards saw me.=我整天在路上等你，但你沒有回來。於是我離開藏身的地方，你的護衛看見了我。
I came to take your life, and you have saved mine."=我是來取你性命的，你卻救了我的命。」
The king was glad to make peace with an enemy so easily. He gave the land back, and sent for his own doctor.=國王很高興這麼容易就跟敵人和好。他歸還了土地，又派自己的醫生來。`, `
Before he left, he asked his questions for the last time. The old man was on his knees, planting seeds in the ground they had dug.=離開之前，他最後一次問那三個問題。老人跪在昨天掘好的地上播種。
"But you have been answered," said the old man. "If you had not dug for me yesterday, that man would have caught you on the path.=「你已經得到答案了，」老人說，「如果昨天你沒有替我掘地，那個人就會在路上捉到你。
So the right time was when you were digging. I was the right person, and helping me was the right thing.=所以，對的時候就是你掘地的時候，對的人就是我，對的事就是幫我。
Later, the right time was when you were washing his wound. He was the right person, and you did what he needed.=之後，對的時候就是你替他洗傷口的時候，對的人就是他，你做了他需要的事。
Remember, then: there is only one time that matters, and it is now. The most important person is the one you are with. And the most important thing is to do that person good."=所以要記住：只有一個時刻是重要的，就是現在。最重要的人，就是你身邊的人。最重要的事，就是對那個人好。」`],
    q: [['國王為什麼避過一劫？', '他留下來替老人掘地', '護衛跟着他', '他換了衣服'], ['受傷的人本來想做什麼？', '殺死國王', '偷鏟子', '找老人看病'], ['老人說最重要的時刻是什麼時候？', '現在', '將來', '年輕的時候']] },

  { id: 'd40', lv: 3, en: 'The Night the Computer Was Wrong', zh: '電腦出錯的那一晚', c: 'navy', em: 'redalarm', p: [`
It was just after midnight on 26 September 1983, in a secret building south of Moscow.=1983 年 9 月 26 日剛過午夜，莫斯科以南一座祕密建築裏。
Stanislav Petrov had not expected to be there. Another officer was ill, and he had agreed to take the night.=Stanislav Petrov 本來不用在那裏。另一位軍官病了，他答應代夜班。
His job was to watch a computer. The computer watched the sky.=他的工作是看着一部電腦，而那部電腦看着天空。
If America ever fired a missile, satellites would see it, and he would be the first to know.=如果美國發射導彈，衛星會看見，而他會是第一個知道的人。`, `
Those were dangerous months. Three weeks earlier, a Soviet fighter had shot down a passenger plane, and 269 people had died.=那幾個月非常危險。三個星期前，一架蘇聯戰機擊落了一架客機，269 人死亡。
Both sides had thousands of nuclear weapons, and both sides were afraid.=雙方都有幾千件核武器，雙方都很害怕。
Suddenly a siren screamed. On the big screen, in red letters, was one word: LAUNCH.=突然警報大響。大屏幕上，用紅字寫着一個詞：「發射」。
The computer said that a missile was on its way. It said that it was very sure.=電腦說有一枚導彈正在飛來，還說它非常肯定。`, `
For some seconds nobody in the room moved. Then they all turned round and looked at Petrov.=有幾秒鐘，房間裏沒有人動。然後，所有人都轉過身來望着 Petrov。
The rules were simple. He had to pick up the phone and tell his commanders that an attack had begun.=規矩很簡單：他要拿起電話，告訴上級攻擊已經開始。
They would tell the leaders of the country, and the leaders would have only minutes to decide.=他們會告訴國家領導人，而領導人只有幾分鐘作決定。
Then the siren screamed again. A second missile. A third. A fourth. A fifth.=這時警報再響。第二枚導彈。第三枚。第四枚。第五枚。`, `
Petrov had helped to write the instructions for this system. Perhaps that was why he did not believe it.=這個系統的指引，Petrov 有份編寫。也許正因如此，他不相信它。
Five missiles, he thought. Who starts a war with only five? If America attacked, it would send hundreds at once.=他想：五枚導彈。誰會只用五枚來開戰？如果美國進攻，會一次過發射幾百枚。
The radar on the ground, which could see only what was close, showed nothing yet.=地面的雷達只看得見近處的東西，它暫時什麼都沒有顯示。
And the system was new. It had been put into service in a hurry, and he knew it was not perfect.=而且系統很新，是匆忙啟用的，他知道它並不完美。`, `
He had no proof. He had a feeling, some logic, and a phone in his hand.=他沒有證據，只有一種感覺、一點邏輯，和手上的電話。
"It is a false alarm," he told his commanders. He tried to sound calm. He was only half sure.=「這是誤報。」他對上級說。他盡量裝得鎮定，其實只有一半把握。
Then there was nothing to do but wait. If he was wrong, the first missile would land in a few minutes.=之後，除了等，沒有事可以做。如果他錯了，幾分鐘後第一枚導彈就會落下。
The minutes passed, and nothing happened. He was still alive. So was everyone else.=時間一分一分過去，什麼事都沒有發生。他還活着，所有人也是。`, `
Later they found the reason. Sunlight had touched the tops of some high clouds at a rare angle, and the satellites had taken it for fire.=後來他們找到原因：陽光以罕見的角度照在高雲的頂部，衛星把它當成了火光。
Petrov was not given a medal. He was told off, because he had not filled in his notebook that night.=Petrov 沒有得到獎章。他反而被責備，因為那一晚他沒有填寫工作日誌。
The story stayed secret for years. When it finally came out, people called him the man who saved the world.=這件事保密了很多年。最後公開時，人們稱他為「拯救世界的人」。
He did not like the name. He lived quietly in a small flat, and died in 2017.=他不喜歡這個稱號。他在一個小單位裏平靜地生活，2017 年去世。
A machine can tell you what it sees. Somebody still has to ask whether it makes sense.=機器可以告訴你它看見什麼，但仍然要有人問一句：這合理嗎？`],
    q: [['Petrov 為什麼覺得是誤報？', '真正進攻不會只有五枚', '他睡着了', '美國打來解釋'], ['衛星看見的其實是什麼？', '照在雲頂的陽光', '一架客機', '真的導彈'], ['最後一句想說什麼？', '機器的答案也要有人判斷', '機器永遠不會錯', '人不應該用電腦']] },

  /* ───── 第二十一版：第十七程「幕後的世界」嘅書 ───── */
  { id: 'b41', lv: 1, en: 'Number 214', zh: '二一四號', c: 'green', em: 'cowtag', p: [`
There were three hundred cows on the farm. They had numbers, not names.=農場有三百隻牛。牠們有編號，沒有名字。
Mia was seven. On Saturdays she helped her father.=Mia 七歲。星期六她會幫爸爸做事。
One cow always stood at the back. Her number was 214.=有一隻牛總是站在最後面，她的編號是 214。`, `
"What is her name?" asked Mia.=「她叫什麼名字？」Mia 問。
"Two-one-four," said her father. "She is old. She gives very little milk."=「二一四。」爸爸說，「她老了，奶很少。」
"That is not a name," said Mia. "She looks like a Susan."=「那不是名字。」Mia 說，「她看起來像 Susan。」`, `
So every Saturday Mia stood on a box and said good morning to Susan.=於是每個星期六，Mia 站在箱子上，跟 Susan 說早安。
She told her about school, and about a girl who was not kind.=她跟她說學校的事，還有一個對她不好的女孩。
Susan listened. Cows are good at that.=Susan 靜靜地聽。牛最會聽人說話。`, `
In spring a man came with a truck. He had a list of old cows.=春天，有個男人開貨車來，手上有一張老牛的名單。
Her father read the numbers out loud. "Two-one-two. Two-one-three."=爸爸把號碼讀出來：「二一二。二一三。」
Then he stopped. He looked at the list for a long time.=然後他停下來，看着那張名單很久。`, `
"Is there a problem?" asked the man.=「有問題嗎？」那個男人問。
"Yes," said her father. "This one is a mistake. That is Susan."=「有。」爸爸說，「這一隻弄錯了。她是 Susan。」
The truck went away. Mia's father stood beside the old cow.=貨車開走了。Mia 的爸爸站在老牛旁邊。
"Good morning, Susan," he said. It was the first time.=「早安，Susan。」他說。這是第一次。`],
    q: [['農場的牛本來有什麼？', '只有編號', '有名字', '什麼也沒有'], ['Mia 每星期六做什麼？', '跟 Susan 說話', '替 Susan 洗澡', '騎牛'], ['爸爸為什麼說名單弄錯了？', '有了名字，他捨不得', '號碼印錯了', 'Susan 是別人的牛']] },

  { id: 'b42', lv: 1, en: 'One Line', zh: '一句對白', c: 'red', em: 'yellowtaxi', p: [`
Leo wanted to be an actor. For ten years he was a waiter.=Leo 想做演員。十年來，他一直做侍應。
One day the phone rang. "We have a part for you," said a woman.=有一天，電話響了。「我們有個角色給你。」一個女人說。
"It is one line. You say: Your taxi is here."=「只有一句對白。你說：你的的士到了。」`, `
Leo said it in the shower. He said it to his cat.=Leo 洗澡時說，也跟他的貓說。
"Your taxi is here." "Your taxi is here."=「你的的士到了。」「你的的士到了。」
He said it to a man at the bus stop. The man looked for the taxi.=他對巴士站的一個男人說。那個男人四處找的士。`, `
On the big day there were sixty people in the room, and a famous actress.=大日子那天，房間裏有六十人，還有一位著名女演員。
She was sitting on a suitcase. Her film husband was dead. She was leaving home.=她坐在行李箱上。戲中她丈夫死了，她要離開家。
"Quiet!" said the director. "And... action!"=「安靜！」導演說，「好……開始！」`, `
Leo opened the door. His mouth was dry. He looked at her sad face.=Leo 打開門。他的嘴很乾。他望着她傷心的臉。
"Your taxi," he said. Then nothing came. The room was very quiet.=「你的的士。」他說。然後什麼也說不出來。房間靜極了。
"Your taxi... can wait," said Leo.=「你的的士……可以等。」Leo 說。`, `
The actress looked up. Slowly she began to cry. Real tears.=女演員抬起頭，慢慢哭了起來，是真的眼淚。
"Cut!" said the director. Leo closed his eyes. "I am so sorry," he said.=「停！」導演說。Leo 閉上眼睛。「真對不起。」他說。
"Sorry?" said the director. "That is the best line in the film."=「對不起？」導演說，「那是整套戲最好的一句。」`],
    q: [['Leo 的對白本來是什麼？', '你的的士到了', '你的的士可以等', '安靜，開始'], ['巴士站那個男人為什麼找的士？', '以為 Leo 說真的', '他趕時間', '他也是演員'], ['導演覺得他說錯了那一句怎樣？', '比原來更好', '要重拍', '要換人']] },

  { id: 'f1', lv: 2, sr: 'hat', ch: 1, en: 'Three Seconds', zh: '三秒鐘', c: 'blue', em: 'bluehat', p: [`
Nina repaired old films. Her job was to clean them, one picture at a time.=Nina 修復舊電影。她的工作是把畫面一格一格弄乾淨。
Most of them were not good films. This one was called Harbour Street, and nobody remembered it.=大部分都不是好電影。這一套叫《Harbour Street》，沒有人記得它。
It was a wet Tuesday in November. She was thinking about lunch.=那是十一月一個下雨的星期二，她正在想午飯吃什麼。`, `
In the film, two men were shouting at each other outside a fish market.=戲裏，兩個男人在魚市場外面互相大罵。
Behind them, people walked past with bags and baskets. They were extras, paid by the day.=他們身後，有人拿着袋和籃子走過。那些是臨時演員，按日計工資。
A woman in a blue hat stopped, looked at the fish and laughed.=一個戴藍帽的女人停下來，看看那些魚，笑了。`, `
Nina's hand stopped moving.=Nina 的手停住了。
She went back and played it again. Three seconds. The hat, the fish, the laugh.=她倒回去再播一次。三秒鐘。帽子、魚、笑容。
She had seen that face every day of her life, in a silver frame beside her bed.=那張臉，她一生每天都看見，就在牀邊的銀色相架裏。`, `
Her mother had died when Nina was two. There were four photographs, and in all of them she was serious.=Nina 兩歲時，媽媽去世了。她只留下四張照片，每一張都很嚴肅。
"She never liked cameras," her father always said.=「她從來不喜歡鏡頭。」爸爸總是這樣說。
Nobody had ever told Nina that her mother had been in a film. Nobody had told her that she laughed like that.=從來沒有人告訴 Nina，媽媽拍過戲。也沒有人告訴她，媽媽是這樣笑的。`, `
She called her father. He was quiet for so long that she thought the line was dead.=她打電話給爸爸。他沉默了很久，她還以為斷了線。
"What colour was the hat?" he asked at last.=「帽子是什麼顏色？」他終於問。
"Blue," said Nina.=「藍色。」Nina 說。
"Then it is not her," he said, too quickly. "She never had a blue hat." And he put down the phone.=「那就不是她。」他答得太快，「她從來沒有藍色的帽。」然後掛了電話。`],
    q: [['Nina 在舊電影裏見到什麼？', '媽媽的臉', '爸爸在賣魚', '自己小時候'], ['媽媽留下的照片是怎樣的？', '每一張都很嚴肅', '每一張都在笑', '全部戴着藍帽'], ['爸爸最後一句話，哪裏奇怪？', '答得太快，好像在隱瞞', '他不記得媽媽', '他沒有看過電影']] },

  { id: 'f2', lv: 2, sr: 'hat', ch: 2, en: 'The Man in Every Crowd', zh: '每羣人裏都有他', c: 'blue', em: 'crowdman', p: [`
Films have lists of names at the end. Extras are never on them.=電影最後有一張長長的名單，臨時演員從來不在上面。
Nina wrote to the film company. It had closed thirty years ago.=Nina 寫信給電影公司。它三十年前已經結束了。
So she watched other old films from the same studio, looking for a blue hat.=於是她看同一間片場的其他舊電影，尋找一頂藍帽。`, `
She did not find the hat. But she began to notice a man.=她沒有找到那頂帽，卻開始留意到一個男人。
He was a soldier in one film and a priest in the next. He was a dead body in a river.=他在一套戲裏是士兵，下一套是神父，還做過河裏的屍體。
He had large ears and a kind face, and he was in every crowd.=他耳朵很大，樣子和善，每一羣人裏都有他。`, `
"That is Walter," said an old cameraman, when she showed him a picture.=她把照片給一位老攝影師看。「那是 Walter。」他說。
"Fifty-one years in films, and he never said a word. He lives above the bakery in Tanner Street."=「拍了五十一年戲，一句對白也沒有。他住在 Tanner 街的麪包店樓上。」`, `
Walter was ninety-one. His ears were even larger now.=Walter 九十一歲了，耳朵比以前更大。
He made tea and did not ask her why she had come. He was used to waiting.=他泡了茶，沒有問她為什麼來。他習慣了等待。
"Everybody looks at the stars," he said. "I looked at the others. Somebody had to write them down."=「人人都看主角，」他說，「我看其他人。總要有人把他們記下來。」`, `
He opened a cupboard. Inside were forty-four notebooks, all the same shade of green.=他打開一個櫃。裏面有四十四本筆記簿，全部是同一種綠色。
"Every film, every day, every extra," said Walter. "Name, clothes, and what we had for lunch."=「每套戲、每一天、每個臨時演員，」Walter 說，「名字、衣服，還有我們午飯吃了什麼。」
Nina could hardly speak. "Harbour Street," she said. "A blue hat."=Nina 幾乎說不出話來。「《Harbour Street》，」她說，「一頂藍帽。」`],
    q: [['為什麼很難找到臨時演員的名字？', '片尾名單不會寫他們', '他們全都改了名', '名單燒掉了'], ['Nina 怎樣認出 Walter？', '每套戲的人羣裏都有他', '他是著名主角', '他寫信給她'], ['Walter 的筆記簿記了什麼？', '每個臨時演員的資料', '主角的祕密', '麪包的做法']] },

  { id: 'f3', lv: 2, sr: 'hat', ch: 3, en: 'Notebook Nineteen', zh: '第十九本', c: 'blue', em: 'greennotes', p: [`
Walter did not need his glasses. His finger went down the page and stopped.=Walter 不用戴眼鏡。他的手指沿着頁面向下移，停住了。
"Harbour Street. Day six. Rain. Fish market. Cheese sandwiches."=「《Harbour Street》。第六天。下雨。魚市場。芝士三明治。」
Then he read: "Woman with basket. Blue hat, from the costume box. Clara Dunn. First day."=然後他讀道：「提籃子的女人。藍帽，由戲服箱借來。Clara Dunn。第一天。」`, `
Clara was her mother's name.=Clara 就是她媽媽的名字。
"The hat was not hers," said Nina slowly. "So my father told the truth."=「帽子不是她的，」Nina 慢慢地說，「那麼爸爸沒有說謊。」
"Fathers often do," said Walter. "But never all of it."=「爸爸多數都說真話，」Walter 說，「但從來不會全部說完。」`, `
Below the name there was one more line, in smaller writing.=名字下面還有一行，字寫得更小。
"Laughed at the wrong time. Director angry, then not angry. Gave her a line for Friday."=「在不該笑的時候笑了。導演很生氣，後來又不氣。給她一句對白，星期五拍。」
"A line?" said Nina. "She had a line?"=「一句對白？」Nina 說，「她有對白？」`, `
"She had a scene," said Walter. "Forty seconds. I stood behind her with a barrel of fish."=「她有一場戲，」Walter 說，「四十秒。我捧着一桶魚，站在她後面。」
"It was good. Everybody stopped eating. But the film was too long, and they cut it out."=「演得很好，人人都停下來不吃了。但戲太長，他們把它剪走了。」
He closed the notebook. "She never came back after that. I always wondered why."=他合上筆記簿。「之後她再也沒有來。我一直想知道為什麼。」`, `
Nina counted on her fingers. The film was made in March. Her own birthday was in October.=Nina 屈指一算。那套戲在三月拍，她的生日在十月。
"I think," she said, "that I am the reason."=「我想，」她說，「原因就是我。」
Walter looked at her for a moment. Then he wrote something in notebook forty-four.=Walter 看了她一會，然後在第四十四本筆記簿上寫了些東西。
"What did you write?" she asked. "Clara's daughter," he said. "Same laugh."=「你寫了什麼？」她問。「Clara 的女兒，」他說，「一樣的笑聲。」`],
    q: [['藍帽由哪裏來？', '戲服箱借來的', '爸爸買的', 'Walter 送的'], ['媽媽那場戲怎樣了？', '拍得好，但被剪走', '拍壞了', '從來沒有拍'], ['媽媽為什麼沒有再去片場？', '懷了 Nina', '導演罵她', '她不喜歡吃三明治']] },

  { id: 'f4', lv: 2, sr: 'hat', ch: 4, en: 'Forty Seconds', zh: '四十秒', c: 'blue', em: 'filmcan', p: [`
What was cut from a film was usually burned. Nina knew that better than anyone.=剪走的片段，通常都會燒掉。Nina 比任何人都清楚。
Still, she went down to the cellar of the archive, where the unwanted boxes were.=但她還是走到資料館的地窖，那裏放着沒有人要的箱子。
It took her nine evenings. On the ninth, she found a rusty can with two words on it: "Harbour. Bits."=她找了九個晚上。第九晚，她找到一個生鏽的鐵罐，上面有兩個字：「Harbour，碎片」。`, `
She did not watch it alone. She invited Walter, and she invited her father.=她沒有自己一個人看。她請了 Walter，也請了爸爸。
Her father came in his best coat. He sat down in the dark and held his hat on his knees.=爸爸穿上最好的大衣來。他在黑暗中坐下，把帽子放在膝上。
"I asked her to stop," he said. "I was afraid she would become famous and leave. She never said that she was sorry. I should have told you."=「是我叫她不要再拍的，」他說，「我怕她出了名就會離開。她從沒說過可惜。我早就應該告訴你。」`, `
The light came on. There was the market, and the rain, and a much younger Walter with a barrel.=光亮了起來。那個市場，那場雨，還有一個年輕得多、捧着木桶的 Walter。
And there was Clara in the blue hat, holding a fish by the tail.=還有戴着藍帽的 Clara，拿着魚尾巴，把魚提起。
Nina had four photographs of her mother. She had never once heard her voice.=Nina 有四張媽媽的照片，卻從來沒有聽過她的聲音。`, `
"You can keep your money," said Clara, to a man in a big coat. "I am not for sale, and today neither is the fish."=「錢你留着吧，」Clara 對一個穿大衣的男人說，「我不賣，今天這條魚也不賣。」
Her voice was low and a little rough, and there was a laugh hiding in it.=她的聲音低低的，有點沙啞，裏面藏着笑意。
Then she looked past the man, straight into the camera, as if she could see who was there.=然後她望過那個男人，直直看着鏡頭，好像看得見誰在那裏。`, `
Forty seconds. The screen went white.=四十秒。銀幕變成一片白。
Nobody moved. Her father was crying without any noise.=沒有人動。爸爸在流淚，一點聲音也沒有。
"Again?" asked Walter.=「再看一次？」Walter 問。
"Again," said Nina. And in the dark, at the wrong time, she laughed.=「再看一次。」Nina 說。在黑暗中，在不該笑的時候，她笑了。`],
    q: [['爸爸隱瞞了什麼？', '是他叫媽媽不要再拍戲', '他自己也是演員', '媽媽還在世'], ['Nina 第一次得到什麼？', '聽到媽媽的聲音', '見到媽媽的照片', '一頂藍帽'], ['最後一句為什麼動人？', '她跟媽媽一樣，在不該笑時笑了', '她覺得戲很好笑', '她不愛媽媽']] },

  { id: 'd41', lv: 3, en: 'The Monkey\'s Paw', zh: '猴掌', c: 'plum', em: 'driedpaw', p: [`
W. W. Jacobs wrote this story in 1902. It is told here in a shorter way.=這個故事由 W. W. Jacobs 寫於 1902 年，這裏縮短了來說。
Outside, the night was cold and wet. Inside, a fire burned, and an old man was playing chess with his son, Herbert.=外面的夜又冷又濕。屋裏生了火，一個老人正在和兒子 Herbert 下棋。
Mr White played badly that evening. His wife sat by the fire and smiled at them both.=那晚 White 先生下得很差。太太坐在火旁，對着他們微笑。
Then there was a knock. It was an old friend, a soldier who had spent twenty-one years in India.=然後有人敲門。是一位老朋友，在印度當了二十一年兵。`, `
After his third glass, the soldier took something small and dry out of his pocket. It was the paw of a monkey.=喝到第三杯，士兵由口袋拿出一件又小又乾的東西，是一隻猴子的掌。
"A holy man put a spell on it," he said. "He wanted to show that people who try to change their fate only bring themselves sorrow."=「有位聖人對它施了咒，」他說，「他想讓人明白，想改變命運的人，只會為自己帶來悲傷。」
"Three men may each have three wishes from it."=「可以有三個人，每人向它許三個願。」
"Did the first man get his wishes?" asked Herbert. "He did," said the soldier. "I do not know what the first two were. The third was for death."=「第一個人的願望實現了嗎？」Herbert 問。「實現了，」士兵說，「頭兩個我不知道是什麼，第三個是求死。」`, `
He threw the paw into the fire. Mr White pulled it out.=他把猴掌丟進火裏。White 先生把它拉了出來。
"What shall I ask for?" he said, when the guest had gone. "I have everything I want."=「我該求什麼好？」客人走後他說，「我想要的都有了。」
"Two hundred pounds," said Herbert, laughing. "Then the house would be paid for."=「二百鎊。」Herbert 笑着說，「那房子的錢就還清了。」
The old man held it up. "I wish for two hundred pounds." Then he cried out and dropped it. "It moved," he said. "It twisted in my hand like a snake."=老人把它舉起來：「我想要二百鎊。」然後他大叫一聲，把它掉在地上。「它動了，」他說，「像蛇那樣在我手裏扭動。」`, `
In the morning the sun shone, and they laughed at themselves. Herbert went off to his work at the factory.=早上陽光很好，他們都笑自己傻。Herbert 上工廠去了。
In the afternoon a man in a black suit stood at the gate. Three times he walked away. The fourth time, he came in.=下午，一個穿黑色西裝的男人站在閘前。他三次走開，第四次才進來。
"I come from the factory," he said, and he looked at the floor. "Your son was caught in the machinery."=「我是工廠派來的，」他望着地板說，「你們的兒子給捲進了機器裏。」
"The company says it is not to blame. But it would like to give you some money." Mr White stood up. His lips were dry. "How much?"=「公司說責任不在他們，但想給你們一點錢。」White 先生站起來，嘴脣乾了：「多少？」
"Two hundred pounds."=「二百鎊。」`, `
They buried him two miles away and came back to a silent house. A week passed.=他們把他葬在兩英里外，回到靜悄悄的家。一星期過去了。
Then one night the old woman sat up in bed. "The paw!" she cried. "We have only used one wish. Get it, quickly. Wish our boy alive again!"=有一晚，老太太在牀上坐起來。「猴掌！」她大叫，「我們只用了一個願。快去拿，叫我們的孩子活過來！」
"He has been dead ten days," said her husband, "and I only knew him by his clothes." But she would not listen, and he raised his hand and wished.=「他死了十天，」丈夫說，「我只能憑衣服認出他。」但她不肯聽，他就舉起手，許了願。
Nothing happened. The candle burned down. They lay in the dark and listened to the clock.=什麼也沒有發生。蠟燭燒完了。他們躺在黑暗中，聽着時鐘。
Then there came a knock at the front door, so quiet that he hoped he had not heard it. Then another. Then a loud one, all through the house.=然後，前門響起敲門聲，輕得他希望自己聽錯了。又一聲。接着一聲大的，整間屋都聽得見。`, `
"It is Herbert!" she screamed. "I forgot it was two miles. Let me go! I am coming, my boy!"=「是 Herbert！」她尖叫，「我忘了那裏有兩英里。放開我！我來了，孩子！」
"For God's sake, do not let it in," said the old man, and he got down on his hands and knees to look for the paw.=「看在上帝份上，不要讓它進來。」老人說。他跪在地上，用手摸着找那隻猴掌。
He heard her pull a chair to the door. He heard the bolt move slowly back. And at that moment he found the paw, and he breathed his third and last wish.=他聽見她把椅子拉到門前，聽見門閂慢慢拉開。就在那一刻，他找到猴掌，輕輕說出第三個，也是最後一個願望。
The knocking stopped. A cold wind ran up the stairs, and his wife gave a long, sad cry.=敲門聲停了。一陣冷風沿樓梯吹上來，太太發出一聲又長又傷心的哭聲。
He ran down to her side, and then out to the gate. The street lamp was shining on a quiet and empty road.=他跑下去，到了她身邊，再跑到閘外。街燈照着一條寂靜無人的路。`],
    q: [['二百鎊由哪裏來？', '兒子死在工廠，公司賠的錢', '士兵送的', '老人下棋贏的'], ['老人為什麼不想開門？', '他怕看見兒子變成怎樣', '他以為是賊', '外面下大雨'], ['第三個願望多數是什麼？', '叫門外的東西回去', '要更多錢', '想兒子進來']] },

  { id: 'd42', lv: 3, en: 'The Ship That Sailed for Twenty Minutes', zh: '只航行了二十分鐘的船', c: 'navy', em: 'vasaship', p: [`
On 10 August 1628, half of Stockholm came down to the water to see the king's new ship.=1628 年 8 月 10 日，半個斯德哥爾摩的人都來到水邊，看國王的新船。
She was called Vasa. She was painted red and gold and covered with hundreds of carved lions, angels and kings.=她叫 Vasa，漆上紅色和金色，滿身都是木雕，有幾百隻獅子、天使和國王。
She carried sixty-four guns. She was meant to frighten the enemy, and she frightened everybody.=船上有六十四門炮。她本來要嚇怕敵人，結果人人都給她嚇怕。
The wind was light. Women and children were on board as guests, for the first part of the journey.=風很小。女人和孩子也在船上做客，坐第一段路。`, `
A few people on the shore were not smiling. They knew something.=岸上有幾個人沒有笑。他們知道一件事。
Before she sailed, there had been a test. Thirty men ran from one side of the deck to the other, and back again.=開船之前，做過一次測試。三十個人由甲板一邊跑到另一邊，再跑回來。
A ship should move a little and then stand straight. Vasa rolled further every time.=船應該晃一晃，然後站直。Vasa 卻一次比一次晃得厲害。
After the third run an admiral stopped the test. If they went on, he was afraid she would turn over right there, beside the palace.=跑到第三次，一位海軍上將叫停了測試。他怕再跑下去，船就會在王宮旁邊翻轉。`, `
"I wish the king were at home," the admiral is said to have remarked.=據說那位上將說過一句：「要是國王在國內就好了。」
But the king was away at war, and his letters all said the same thing: hurry.=但國王在外打仗，每封信都說同一件事：快點。
So nobody wrote to tell him that his beautiful ship was too heavy at the top. Everyone waited for somebody else to say it.=於是沒有人寫信告訴他，他美麗的船頭重腳輕。人人都在等別人開口。`, `
Now she let down four of her ten sails and fired her guns to say goodbye. The crowd cheered.=這時，十張帆放下了四張，炮聲響起，向大家道別。羣眾歡呼。
A small wind came. She leaned over, and slowly came back. People laughed with relief.=一陣小風吹來，她傾側了，又慢慢站直。大家鬆一口氣，笑了。
Then a stronger one came. On land, it would have dried a shirt.=接着來了一陣強一點的風。在岸上，那只夠吹乾一件襯衫。
She leaned over again. The lower gun doors were open, and the sea walked in.=她又傾側。下層的炮門是開着的，海水就這樣走了進來。`, `
She had sailed about thirteen hundred metres. It had taken twenty minutes.=她航行了大約一千三百米，用了二十分鐘。
She went straight to the bottom with her flags still flying. Around thirty people died, within sight of their own homes.=她直沉海底，旗幟還在飄揚。大約三十人死去，離自己的家不過一眼之遙。
There was an inquiry. The captain said the guns were tied. The builders said they had followed the king's plan.=事後有調查。船長說大炮綁好了。造船的人說，他們照足國王批准的圖則做。
"Then whose fault is it?" asked one of the judges. "Only God knows," was the answer. Nobody was ever punished.=「那麼是誰的錯？」一位審判官問。「只有上帝知道。」對方回答。從來沒有人受罰。`, `
For 333 years she lay in the cold, dark water, and slowly the city forgot her.=她在又冷又黑的水裏躺了 333 年，城市慢慢把她忘記了。
In 1956 a man in a small boat found a piece of black wood, and in 1961 she came up into the light, almost whole.=1956 年，一個坐小船的人找到一塊黑色的木頭。1961 年，她重見天日，幾乎完整無缺。
Today she stands in her own museum in Stockholm. The lions are still smiling.=今天，她站在斯德哥爾摩自己的博物館裏。那些獅子還在笑。
Millions of people have come to look at her. Most ships are remembered for where they went. Vasa is remembered for what nobody said.=幾百萬人來看過她。大部分船，因為去過的地方而被記住。Vasa 被記住，是因為那句沒有人說出口的話。`],
    q: [['出發之前，有人已經知道什麼？', '船不穩，會翻', '有敵人來', '國王不喜歡它'], ['為什麼沒有人告訴國王？', '人人都等別人開口', '信寄失了', '國王不識字'], ['「The sea walked in」是什麼意思？', '海水由炮門湧進來', '有人由海裏走上船', '船駛進海裏']] },

  /* ───── 第二十二版：第十八程「文法的祕密」嘅書 ───── */
  { id: 'b43', lv: 1, en: 'Who Ate the Biscuits?', zh: '誰吃了餅乾？', c: 'ochre', em: 'footbisc', p: [`
Every morning there were fewer biscuits in the tin.=每天早上，罐裏的餅乾都少了一些。
On Monday there had been twelve. By Thursday there were only a few.=星期一有十二塊。到了星期四，只剩幾塊。
Grandpa put on his old hat. "I will find the thief," he said.=爺爺戴上舊帽子。「我會找出小偷。」他說。`, `
He had three suspects: the boy, the dog and the boy's father.=他有三個疑犯：男孩、狗，還有男孩的爸爸。
"I was asleep," said the boy. "So was I," said his father.=「我在睡覺。」男孩說。「我也是。」爸爸說。
The dog said little. He looked at the floor.=狗沒有說什麼，只是望着地板。`, `
That night Grandpa put flour on the kitchen floor.=那天晚上，爺爺在廚房地上撒了麵粉。
"Nobody can cross it without leaving footprints," he told the boy.=「走過的人，一定會留下腳印。」他告訴男孩。
Then he went to bed, feeling very clever.=然後他上牀睡覺，覺得自己很聰明。`, `
In the morning there were footprints. They were big, with no shoes.=早上，地上有腳印。腳印很大，沒有穿鞋。
They were not those of the boy. They were not those of the dog.=不是男孩的，也不是狗的。
They went to the tin, and then back along the hall.=腳印走到餅乾罐，再沿着走廊回去。`, `
The boy followed them to the last door. It was Grandpa's room.=男孩跟着腳印，走到最後一道門。那是爺爺的房間。
Grandpa looked at his feet. They were white.=爺爺看看自己的腳。腳是白色的。
"I was asleep!" he said. "I know," said the boy. "You were walking, too."=「我在睡覺啊！」他說。「我知道。」男孩說，「你也在走路。」
There was a biscuit in his hat.=他的帽子裏有一塊餅乾。`],
    q: [['爺爺怎樣捉小偷？', '在地上撒麵粉', '整晚不睡', '問鄰居'], ['腳印去了哪裏？', '爺爺的房間', '花園', '男孩的房間'], ['小偷是誰？', '爺爺，他睡着時走路', '狗', '爸爸']] },

  { id: 'b44', lv: 1, en: 'Two Bidders', zh: '兩個買家', c: 'plum', em: 'paddle41', p: [`
Lot 41 was a small painting of a yellow kitchen.=第 41 號拍賣品，是一幅小小的畫，畫着一個黃色的廚房。
Few people looked at it. Mr Moss looked at nothing else.=很少人看它。Moss 先生的眼裏就只有它。
It was his kitchen. His wife had painted it, and they had sold it in a hard year.=那是他的廚房。太太畫了它，有一年他們太窮，把它賣掉了。`, `
"Who will give me twenty?" He raised his hand.=「誰出二十元？」他舉起手。
"Thirty, on the telephone." Somebody else wanted it.=「電話那邊三十元。」還有別人想要。
He raised his hand again. He had two hundred pounds in his coat, and no more.=他再舉手。他外套裏有二百鎊，一分也不多。`, `
"One hundred." "One fifty, on the telephone." "Two hundred!" said Mr Moss.=「一百。」「電話一百五十。」「二百！」Moss 先生說。
The room was quiet. He closed his eyes.=房間很靜。他閉上眼睛。
"Two hundred and ten, on the telephone. Sold."=「電話二百一十。成交。」`, `
He sat there for a while, his hat on his knees.=他坐在那裏好一會，帽子放在膝上。
If he had walked instead of taking the bus, he would have had ten pounds more.=如果他走路來，不搭巴士，就會多十鎊。
Then he put on his coat and went home.=然後他穿上外套，回家了。`, `
On Sunday his daughter came. She was carrying something flat.=星期天，女兒來了。她拿着一件扁平的東西。
"Happy birthday, Dad. I nearly lost it. Some idiot kept bidding against me."=「爸爸，生日快樂。我差點買不到，有個傻瓜不停跟我搶。」
Mr Moss hung it in the kitchen. "He must have loved it very much," he said.=Moss 先生把它掛在廚房。「那個人一定非常喜歡它。」他說。`],
    q: [['那幅畫是誰畫的？', 'Moss 先生的太太', '他的女兒', '一位名家'], ['他為什麼買不到？', '少了十鎊', '遲到', '睡着了'], ['電話那邊是誰？', '他的女兒', '一間博物館', '他的太太']] },

  { id: 'y1', lv: 2, en: 'The Clock on the Hill', zh: '山上的鐘', c: 'teal', em: 'slowclock', sr: 'clock', ch: 1, p: [`
The town of Tolland had one big clock, and it was wrong.=Tolland 鎮有一個大鐘，而它是錯的。
It stood in a white tower on the hill, and it was seven minutes slow.=它在山上一座白色的塔裏，慢了七分鐘。
It had been seven minutes slow for more than forty years.=它已經慢了四十多年。`, `
Ines Duarte repaired clocks. She was twenty-six, and she could not stand a clock that lied.=Ines Duarte 是修鐘的。她二十六歲，最受不了說謊的鐘。
The new mayor had written to her. "Please make it right," said the letter. "I hate being late."=新鎮長寫信給她。「請把它校準。」信上說，「我最討厭遲到。」
So on a Monday morning Ines climbed the hill with her bag of tools.=於是一個星期一早上，Ines 帶着工具袋走上山。`, `
She had expected rust, or a broken wheel. She found neither.=她以為會看到生鏽，或者壞了的齒輪。兩樣都沒有。
The machine was clean. Somebody had been looking after it, and with love.=機器很乾淨。有人一直在照顧它，而且很用心。
There was even a cushion on the chair.=椅子上甚至有個坐墊。`, `
At noon she moved the hands forward seven minutes. The bell rang, and down in the street people looked up.=中午，她把針撥快七分鐘。鐘聲響起，街上的人都抬頭看。
Nobody clapped. One or two of them shook their heads.=沒有人拍手。有一兩個人搖搖頭。`, `
The next morning she looked out of her hotel window, a cup of coffee in her hand.=第二天早上，她拿着一杯咖啡，望出酒店的窗。
Her watch said eight o'clock. The clock on the hill said seven minutes to eight.=她的手錶是八點。山上的鐘，是七點五十三分。
Clocks do not go back by themselves.=鐘不會自己走回去。`],
    q: [['鎮長為什麼要修鐘？', '討厭遲到', '鐘太吵', '塔快要倒'], ['機器的情況怎樣？', '有人一直在照顧', '生了鏽', '輪子壞了'], ['第二天早上發生什麼事？', '鐘又慢了七分鐘', '鐘停了', '鐘不見了']] },

  { id: 'y2', lv: 2, en: 'Somebody Has a Key', zh: '有人有鑰匙', c: 'teal', em: 'towerkey', sr: 'clock', ch: 2, p: [`
Ines set the clock right again on Tuesday. On Wednesday it was slow again.=星期二，Ines 再校準了鐘。星期三，它又慢了。
On Thursday she began to ask questions.=星期四，她開始到處問人。
"Who else has a key to the tower?" The woman in the bakery went on cutting bread.=「塔的鑰匙，還有誰有？」麵包店的女人繼續切麵包。`, `
"My mother used to open the shop by that clock," she said. "So do I. You are the only one who minds."=「我媽媽以前就看那個鐘開店。」她說，「我也是。只有你一個人介意。」
"But it is wrong," said Ines.=「但它是錯的。」Ines 說。
"It is ours," said the woman. "Would you like a bun?"=「它是我們的。」女人說，「要不要一個小麵包？」`, `
That night Ines did not go back to the hotel. She sat in the tower in the dark, a blanket round her shoulders.=那晚 Ines 沒有回酒店。她披着毯子，坐在黑暗的塔裏。
She was going to stay awake. She was going to catch him, whoever he was.=她打算不睡。她打算捉住他，不管他是誰。
By two o'clock she was fast asleep.=到兩點，她已經睡得很熟。`, `
She woke to the sound of feet on the stairs. They were slow, and they stopped on every step.=她被樓梯上的腳步聲弄醒。腳步很慢，每一級都停一停。
A small light came up, and behind it an old man in a good coat, breathing hard, his hands shaking.=一點燈光升上來，後面是一個穿着整齊大衣的老人，氣喘吁吁，雙手在抖。`, `
He did not look surprised. He looked at the chair in which she was sitting.=他沒有吃驚。他望着她坐着的那張椅子。
"That's my cushion," he said.=「那是我的坐墊。」他說。
Then he looked up at the clock, and then at her. "You're early."=然後他抬頭看看鐘，再看看她。「你早到了。」`],
    q: [['麵包店的女人覺得那個鐘怎樣？', '錯也沒關係，是我們的', '應該拆掉', '太大聲'], ['Ines 為什麼留在塔裏？', '想捉住那個人', '沒有錢住酒店', '怕下雨'], ['來的是什麼人？', '一個老人', '鎮長', '麵包店的女人']] },

  { id: 'y3', lv: 2, en: 'The Last Boat', zh: '尾班船', c: 'teal', em: 'lastboat', sr: 'clock', ch: 3, p: [`
His name was Abel Crane. He was eighty-eight, and he had looked after the clock for most of his life.=他叫 Abel Crane，八十八歲，大半生都在照顧這個鐘。
"Sit," he said. "I have climbed a hundred and twelve steps. I am going to tell it slowly."=「坐吧。」他說，「我爬了一百一十二級樓梯。我會慢慢說。」`, `
"In those days there was no bridge. The last boat left at nine, by this clock.=「那時候還沒有橋。尾班船九點開，就看這個鐘。
One night in 1983 I was up here with the window open. The bell rang nine, and the boat moved off.=1983 年一個晚上，我在這裏，窗開着。鐘敲了九下，船開了。
Then I saw a girl running. She had on a blue coat, and she was shouting."=然後我看到一個女孩在跑。她穿着藍色大衣，一邊跑一邊喊。」`, `
"She was half a minute late. No more than that.=「她遲了半分鐘，就只有半分鐘。
Her mother was in the hospital on the other side. They had sent for her that evening.=她媽媽在對岸的醫院。那天傍晚，醫院叫她快點來。
Had I been slower with the bell, she would have been on that boat."=如果我敲鐘慢一點，她就上得到那班船。」`, `
The old man looked at his hands.=老人看着自己的手。
"She sat on the pier all night, her feet over the water. I could see her from here.=「她整晚坐在碼頭上，雙腳懸在水面。我在這裏看得見她。
I never learned her name. I never learned if she got there in time."=我一直不知道她的名字，也不知道她最後趕不趕得及。」`, `
"The next day I made the clock slow. Seven minutes, for anyone who was running.=「第二天，我把鐘校慢了。七分鐘，留給所有在跑的人。
The boat went by the clock, so nobody was late any more.=船跟着鐘開，所以再沒有人遲到。
Few people noticed. Those who did brought me cakes."=很少人發現。發現了的人，就送蛋糕給我。」`],
    q: [['那個女孩為什麼要趕船？', '媽媽在對岸的醫院', '她要上班', '她跟朋友吵架'], ['她遲了多久？', '半分鐘', '七分鐘', '一小時'], ['Abel 為什麼把鐘校慢？', '讓趕路的人趕得上船', '他喜歡睡覺', '鐘壞了']] },

  { id: 'y4', lv: 2, en: 'Seven Past Nine', zh: '九點零七分', c: 'teal', em: 'bluecoat', sr: 'clock', ch: 4, p: [`
"Well?" said the mayor on Friday. "Is it right at last?"=「怎樣？」星期五，鎮長說，「終於準了嗎？」
Her office was very tidy. There were three clocks on the wall, all of which agreed.=她的辦公室非常整齊。牆上有三個鐘，三個都一樣準。
"It is not broken," said Ines. "It never was." And she told her why.=「它沒有壞。」Ines 說，「從來沒有壞過。」然後她把原因告訴了鎮長。`, `
She told her about the boat, and the bell, and the girl on the pier.=她說了那班船、那鐘聲，還有碼頭上的女孩。
The mayor did not say a word. She had turned to the window.=鎮長一句話也沒有說。她已經轉過身，望着窗外。
"It was green," she said at last. "The coat. It only looked blue at night."=「是綠色的。」她終於說，「那件大衣。只是晚上看來像藍色。」`, `
"A fishing boat took me across at six in the morning," she said. "I was not in time.=「早上六點，有條漁船載我過去。」她說，「我趕不及。
I have hated being late ever since. I did not know that anyone had seen me.=由那時起，我就最討厭遲到。我不知道有人看見過我。
All these years I have been looking at that clock, and being angry with it."=這麼多年來，我一直看着那個鐘，一直生它的氣。」`, `
That evening she climbed the hundred and twelve steps, carrying a cake.=那天傍晚，她拿着一個蛋糕，爬上那一百一十二級樓梯。
Ines did not go up with them. Some things are not repaired with tools.=Ines 沒有跟上去。有些東西，不是用工具修理的。`, `
There is a small sign under the clock now. It says: "Seven minutes slow. Please run anyway."=現在鐘下面有一塊小牌，寫着：「慢七分鐘。還是請你快跑。」
On Sunday Ines took the evening boat home. The bell rang nine. Her watch said seven past.=星期天，Ines 坐傍晚的船回家。鐘敲了九下。她的手錶是九點零七分。
Just then a boy came running down the hill, his bag open, his shoes in his hand.=就在那時，一個男孩從山上跑下來，袋子打開着，鞋拿在手裏。
Not once had she been so glad to see a clock that was wrong.=她從未試過，看到一個不準的鐘會這樣高興。
He caught it.=他趕上了。`],
    q: [['那個女孩原來是誰？', '鎮長', 'Ines 的媽媽', '麵包店的女人'], ['她當年趕得及見媽媽嗎？', '趕不及', '趕得及', '故事沒有說'], ['最後那個鐘怎樣了？', '繼續慢七分鐘', '校準了', '拆掉了']] },

  { id: 'd43', lv: 3, en: 'The Lady, or the Tiger?', zh: '美女還是老虎', c: 'wine', em: 'twodoors', p: [`
Frank Stockton wrote this story in 1882. It is told here in a shorter way.=這個故事由 Frank Stockton 寫於 1882 年，這裏縮短了來說。
Long ago there was a king who had a strange idea of what was fair.=很久以前，有位國王對公平有個奇怪的想法。
When a man was accused of a crime, he was not taken to a judge. He was taken to a great arena, with the whole city watching.=有人被控告犯罪，不會帶去見法官，而是帶到一個大競技場，全城的人都在看。
In the wall there were two doors, side by side, and exactly the same.=牆上有兩道門，並排着，一模一樣。`, `
Behind one of them was a tiger, the hungriest that could be found.=其中一道門後面是老虎，是找得到的最餓的一隻。
Behind the other was a lady, chosen to suit him. If he opened her door, he was married to her at once, with music and flowers.=另一道後面是一位美女，專門挑來配他。如果他打開的是她那道門，就立刻跟她結婚，有音樂，有鮮花。
It did not matter if he already had a wife.=他有沒有太太，都沒有關係。
The man could open either door. Nobody could say it was not fair: he chose for himself.=那個人可以打開任何一道門。沒有人能說不公平：是他自己選的。`, `
The king had a daughter whom he loved more than anything. She was as proud as he was, and her heart was as hot.=國王有個女兒，他愛她勝過一切。她跟他一樣驕傲，一樣容易激動。
She loved a young man who worked at the court. He was brave and handsome, and he had no money at all.=她愛上了宮裏一個年輕人。他勇敢英俊，卻一點錢也沒有。
For many months they were happy. Then the king found out.=他們快樂了很多個月。後來國王發現了。
The young man was sent to the arena.=年輕人被送去競技場。`, `
The day came. The seats were full. The king sat in his place, his daughter beside him.=那天到了，座位坐滿了人。國王坐在他的位置，女兒在他身旁。
Had she been less her father's child, she would have stayed at home.=如果她不是那麼像父親，她就會留在家裏。
But there was something she had to know, and she had found it out. With gold, and with patience, she had learned which door hid the tiger.=但有件事她一定要知道，而她已經查出來了。她用黃金，也用耐性，查到老虎在哪道門後面。
She had also learned who the lady was. It was one of the prettiest girls at the court, and the princess hated her.=她也查到那位美女是誰。那是宮裏最漂亮的女孩之一，公主恨她。
More than once she had seen that girl look at the young man. Once or twice, she thought, he had looked back.=她不止一次看見那女孩望着年輕人。有一兩次，她覺得他也望了回去。`, `
The young man walked out and bowed to the king. But he was not looking at the king.=年輕人走出來，向國王鞠躬。但他望的不是國王。
He saw the princess, her face white, and he understood at once that she knew.=他看見公主臉色發白，立刻明白：她知道答案。
His eyes asked her: "Which?" It was as clear as if he had shouted it.=他用眼神問她：「哪一道？」清楚得就像大聲喊出來。
Her hand was resting on the wall in front of her. She moved it a little, quickly, to the right.=她的手放在前面的矮牆上。她飛快地，把手向右輕輕一動。
No one but he saw it. He turned, walked straight to the door on the right, and opened it.=除了他，沒有人看到。他轉身，直接走到右邊那道門，把它打開。`, `
Now, which came out: the lady, or the tiger?=那麼，走出來的是美女，還是老虎？
Think of her nights. How often had she woken with a cry, seeing the tiger's teeth!=想想她那些夜晚。她多少次驚叫着醒來，眼前是老虎的牙齒！
But how much more often had she seen the other door: his glad face, the flowers, the two of them walking away together!=但她更常看見另一道門：他高興的臉，那些鮮花，兩個人一起走遠！
Would it not be better for him to die at once, and wait for her in another world? And yet, that terrible tiger, that blood!=讓他立刻死去，在另一個世界等她，不是更好嗎？可是，那可怕的老虎，那些血！
She had known he would ask her. She had decided what she would answer, and without waiting a moment she had moved her hand to the right.=她早知道他會問。她早已決定怎樣答，所以毫不猶豫，把手向右一動。
I cannot tell you what she chose. So I leave it with you.=我說不出她選了什麼。所以，留給你來想。`],
    q: [['國王的方法為什麼「公平」？', '由犯人自己選門', '由法官決定', '大家投票'], ['公主怎樣知道老虎在哪裏？', '用錢和耐性查到', '國王告訴她', '她聽到聲音'], ['故事最後說年輕人怎樣了？', '沒有說，由讀者自己想', '被老虎吃掉', '跟那女孩結婚']] },

  { id: 'd44', lv: 3, en: 'The Man from Porlock', zh: '從波洛克來的人', c: 'navy', em: 'quillmoon', p: [`
One autumn, more than two hundred years ago, a young poet was staying at a lonely farm in the west of England.=二百多年前一個秋天，一位年輕詩人住在英格蘭西部一間偏僻的農舍。
His name was Samuel Taylor Coleridge, and he was not feeling well. He had taken some medicine, in which there was opium.=他叫 Samuel Taylor Coleridge，身體不太舒服。他吃了一點藥，裏面有鴉片。
He sat down in a chair with a book about far-off countries. He had just reached a line about a palace built by Kubla Khan when he fell asleep.=他坐在椅上，看一本說遠方國家的書。剛看到忽必烈汗建造宮殿那一行，他就睡着了。`, `
He slept for about three hours. And in his sleep, he said later, he wrote a poem.=他睡了大約三小時。後來他說，他在睡夢中寫了一首詩。
He did not work at it. The pictures rose up in front of him like things, and the words came with them.=他不用費力。畫面像真的東西一樣在眼前升起，字句也跟着來了。
There were two or three hundred lines, and every one of them was ready.=有二三百行，每一行都是現成的。`, `
Waking, he remembered it all. He took his pen, ink and paper, and began to write it down as fast as he could.=醒來時，他全部記得。他拿了筆、墨水和紙，用最快的速度寫下來。
It began: "In Xanadu did Kubla Khan a stately pleasure-dome decree."=開頭是：「忽必烈汗在上都，下令建一座宏偉的逍遙宮。」
Line after line, it was all there. And then somebody knocked on the door.=一行接一行，全都在。就在那時，有人敲門。`, `
It was a man from Porlock, the next village. He had come on business.=是個從鄰村波洛克來的人，來談生意。
What business? We do not know. Coleridge never said. He said only that the man kept him for more than an hour.=什麼生意？我們不知道。Coleridge 從來沒有說，只說那個人留住他一個多小時。
When he was finally alone, he ran back to his room and picked up his pen.=終於剩下他一個人，他跑回房間，拿起筆。`, `
The poem had gone. He still had eight or ten lines, and a weak feeling of something large.=詩已經不見了。他還記得八至十行，還有一種模糊的感覺，好像有過很大的東西。
"All the rest had passed away," he wrote, like pictures on a river into which a stone has been thrown.=他寫道，「其餘的都消失了」，好像河面上的倒影，被人扔進了一塊石頭。
He tried for years to finish it. Not one more line came.=他試了很多年，想把它寫完。一行也沒有再來。`, `
For a long time he told few people. It was Lord Byron, another poet, who heard it and said that it must be printed.=很長一段時間，他很少跟人說。是另一位詩人拜倫聽到之後，說一定要把它印出來。
It came out in 1816, and it has only fifty-four lines. Few poems in English are better known.=它在 1816 年出版，只有五十四行。英文詩之中，沒有多少首比它更有名。
And the man from Porlock? Some people think that he was never there. The dream had simply stopped, and Coleridge needed someone to blame.=那麼，波洛克來的人呢？有人認為他根本沒有來過。夢自己斷了，Coleridge 只是需要怪一個人。
Writers still use his name today, whenever the phone rings at the wrong moment.=直到今天，每當電話在錯的時候響起，作家仍然會提起他的名字。
Had nobody knocked, we might have had three hundred lines. But would we have loved them so much?=如果沒有人敲門，我們也許會有三百行。但我們還會這樣愛它嗎？`],
    q: [['那首詩是怎樣來的？', '睡夢中出現', '抄自一本書', '朋友寫的'], ['敲門的人令他怎樣？', '忘了大部分的詩', '寫得更好', '離開農舍'], ['有人懷疑什麼？', '敲門的人可能不存在', '詩是拜倫寫的', '他沒有睡着']] },

  /* ───── 第二十三版：第十九程「作家的工具」嘅書 ───── */
  { id: 'b51', lv: 1, en: 'The Thing in the Pond', zh: '池塘裏的東西', c: 'forest', em: 'pondhat', p: [`
Something is said to live in the pond behind the school.=據說學校後面的池塘裏住着一樣東西。
It is said to have eaten a shoe, two sandwiches and Mr Bell's hat.=據說它吃掉了一隻鞋、兩份三文治，還有 Bell 先生的帽子。
Nobody has seen it. Everybody has heard it.=沒有人見過它，人人都聽見過它。`, `
Lottie was nine, and she did not believe in monsters.=Lottie 九歲，她不相信有怪獸。
"Somebody has to look," she said. So one warm night she sat behind a tree with a torch.=「總要有人去看一看。」她說。於是一個暖和的晚上，她拿着電筒坐在樹後面。
While waiting, she ate her own sandwich. It seemed safer.=等的時候，她把自己的三文治吃掉。這樣好像安全些。`, `
At ten o'clock the water moved.=十點，水動了。
Something large and white came up, and blew like a horse.=一樣又大又白的東西冒出來，像馬一樣噴氣。
It was wearing a hat.=它戴着一頂帽子。`, `
Lottie turned on the torch. "Mr Bell?"=Lottie 開了電筒。「Bell 先生？」
"Oh dear," said the monster. "I only started to learn in April. I did not want anyone to laugh."=「糟了。」怪獸說，「我四月才開始學游泳，不想讓人笑我。」
He was sixty-one, and he could nearly swim.=他六十一歲，差不多會游泳了。`, `
Lottie thought about it all the way home.=Lottie 一路想着這件事回家。
In the morning there was a new sign by the pond.=第二天早上，池塘旁邊多了一塊牌。
It said: "DANGER. Real monster. Please stay away after nine."=上面寫着：「危險。真的有怪獸。九點之後請勿走近。」
Under it, in smaller letters: "He is getting better."=下面還有一行小字：「他有進步了。」`],
    q: [['Lottie 為什麼去池塘？', '想看看是什麼東西', '想學游泳', '找鞋子'], ['那隻怪獸其實是誰？', 'Bell 先生', '一匹馬', '老師'], ['她為什麼要寫那塊牌？', '讓他靜靜地練習', '嚇同學', '怕人掉進水裏']] },

  { id: 'b52', lv: 1, en: 'The Best Chair in the Palace', zh: '皇宮裏最好的椅子', c: 'red', em: 'twochairs', p: [`
There are two chairs in the Red Room. One is gold, and it is four hundred years old.=紅廳裏有兩張椅子。一張是金色的，有四百年歷史。
The other is brown, and it is Otto's.=另一張是棕色的，是 Otto 的。
The rules are clear. They demand that nobody sit on the gold one.=規矩很清楚：誰也不可以坐那張金椅子。`, `
For thirty years Otto has looked after it. He has stopped children, dogs and one prime minister.=Otto 看守了它三十年。他攔過小孩、狗，還有一位首相。
He has never sat on it himself.=他自己從來沒有坐過。
Not once. Not even at night.=一次也沒有，連晚上也沒有。`, `
On his last day the Queen came in alone, with her shoes in her hand.=他最後一天上班，女王一個人走進來，手裏拿着鞋子。
"Is it comfortable, your chair?" she asked.=「你那張椅子舒服嗎？」她問。
"It is only a chair, madam," said Otto.=「只是一張椅子，女王陛下。」Otto 說。`, `
"Mine is terrible," said the Queen. "It is like sitting on a fish. May I?"=「我那張糟透了。」女王說，「好像坐在一條魚上。可以讓我坐坐嗎？」
She sat down on the brown chair, and she closed her eyes as if she were at home.=她坐在棕色椅子上，閉上眼睛，好像在自己家裏一樣。
In two minutes she was asleep.=兩分鐘後，她睡着了。`, `
Otto did not know what to do, so he did his job.=Otto 不知道怎樣做，就做他的工作。
He stood in front of her for an hour, and he let nobody in.=他在她面前站了一小時，不讓任何人進來。
There are two ropes in the Red Room now.=現在紅廳裏有兩條圍繩。
The sign on the brown chair says: "Please do not sit here. The Queen did."=棕色椅子的牌子寫着：「請勿坐下。女王坐過。」`],
    q: [['Otto 有沒有坐過那張金椅子？', '從來沒有', '每天晚上', '只有一次'], ['女王覺得金椅子怎樣？', '很不舒服', '很漂亮', '太矮'], ['為什麼棕色椅子也圍起來？', '女王在那裏睡過', '它壞了', '它是金造的']] },

  { id: 'z1', lv: 2, en: 'Winter Bread', zh: '冬天的麵包', c: 'navy', em: 'manuslamp', sr: 'winter', ch: 1, p: [`
Petra Lind translated books. She had done sixty of them, and she had never been late.=Petra Lind 是翻譯書的。她譯過六十本，從來沒有遲交。
Number sixty-one was a small, old novel called "Winter Bread".=第六十一本是一部又薄又舊的小說，叫《冬天的麵包》。
It was written in Velish. Not many people could read it. Petra could, because of her grandmother.=它用 Velish 文寫成。懂得看的人不多，Petra 懂，因為她的祖母。`, `
It was a quiet story. A fisherman goes out one autumn and does not come back.=故事很平靜。一個漁夫在秋天出海，沒有回來。
Every night his wife puts a plate on the table for him, and every morning she gives his bread to the birds.=每天晚上，太太都在桌上替他放一隻碟子；每天早上，她把他的麵包餵給雀鳥。
While translating it, Petra had cried twice, and she was not a woman who cried.=翻譯的時候，Petra 哭了兩次，而她不是個愛哭的人。`, `
Now she was on the last page. Snow is falling. The wife is cutting the bread. The dog lifts its head.=現在到了最後一頁。下着雪，太太在切麵包，狗抬起頭。
And then the last line, only three words long: "Man opened door."=然後是最後一行，只有三個字：「Man opened door.」`, `
Petra wrote: "The man opened the door."=Petra 寫下：「那個男人打開了門。」
She stopped. She took out one word, and looked at it again. "A man opened the door."=她停下來，刪去一個字，再看一次。「一個男人打開了門。」
Her tea went cold.=她的茶涼了。`, `
The man: then it was her husband. He was alive, and the winter was over.=「那個男人」，就是她的丈夫。他還活着，冬天過去了。
A man: then it was a stranger, with his hat in his hands and something terrible to say.=「一個男人」，就是個陌生人，手裏拿着帽子，帶來可怕的消息。
There was no "a" in Velish. There was no "the", either. Nobody reading it had ever had to choose.=Velish 文沒有 a，也沒有 the。讀原文的人，從來不用選。
English would make her choose. She had until Friday.=英文卻逼她選。她只有時間到星期五。`],
    q: [['Petra 為什麼看得懂 Velish 文？', '因為她的祖母', '她去過那裏旅行', '她自學的'], ['最後一行難在哪裏？', '不知道是 a 還是 the', '有個字看不清', '太長了'], ['如果是 a man，結局是什麼意思？', '來的是陌生人，帶來壞消息', '丈夫回來了', '狗開了門']] },

  { id: 'z2', lv: 2, en: 'Everyone Is Sure', zh: '人人都很肯定', c: 'navy', em: 'threephones', sr: 'winter', ch: 2, p: [`
The writer, Ilse Marr, was said to have died in 2001. So Petra asked the living.=據說作者 Ilse Marr 在 2001 年去世了。於是 Petra 去問還在生的人。
First she rang a professor. "It is a man," he said. "It must be. It is a serious book."=她先打電話給一位教授。「是一個男人。」他說，「一定是。這是一本嚴肅的書。」
He insisted that she write it down while he waited.=他堅持要她立刻寫下來，他在電話那邊等着。`, `
Then she rang the publisher. "The man, of course," said Mr Hale. "People have bought a ticket. They want him home."=然後她打給出版社。「當然是那個男人。」Hale 先生說，「讀者買了票，想他回家。」
"It is a novel," said Petra, "not a train."=「這是小說，」Petra 說，「不是火車。」
"Friday," said Mr Hale.=「星期五。」Hale 先生說。`, `
She asked her neighbour, who had not read the book. He was sure as well.=她又問鄰居，他沒有看過那本書，但同樣肯定。
She asked her sister. "Does he have snow on his boots?" said her sister. "Then it's him."=她問妹妹。「他靴子上有沒有雪？」妹妹說，「有，就是他。」
Everybody has snow on their boots, thought Petra. That is how snow works.=Petra 心想：人人靴子上都有雪。雪就是這樣的。`, `
On Wednesday she could not sleep. She turned on the lamp and read the first page again.=星期三她睡不着。她開了燈，再讀一次第一頁。
There was a name in small letters that she had not noticed before. "For Dagny, who was also there."=那裏有個小字印的名字，她以前沒有留意：「給 Dagny，她當時也在場。」
Also there? It was a novel. How could anyone have been there?=也在場？這是小說。怎麼會有人在場？`, `
She looked at a map. She looked at the clock. It was ten past four.=她看看地圖，又看看鐘。四點十分。
The village in the book was real. There was a boat at seven.=書裏那條村是真的。七點有一班船。
If Dagny had been a child then, she would be very old now. Or she would be nobody at all.=如果 Dagny 當時是個孩子，現在就很老了。又或者，已經不在了。
Petra put the book in her bag, and a loaf of bread, and went to find out.=Petra 把書和一條麵包放進袋子，出門去找答案。`],
    q: [['教授和出版社的看法怎樣？', '剛好相反，又都很肯定', '一樣', '都說不知道'], ['她在第一頁發現什麼？', '一個名字和「也在場」', '一張地圖', '最後一行的答案'], ['她星期四打算做什麼？', '坐船去那條村', '交稿', '去找教授']] },

  { id: 'z3', lv: 2, en: 'Dagny', zh: 'Dagny', c: 'navy', em: 'extraplate', sr: 'winter', ch: 3, p: [`
The village had one street, a church and a great many birds.=那條村只有一條街、一間教堂，還有很多雀鳥。
When asked about Dagny, the boy at the harbour pointed without speaking. Blue door, last house.=問起 Dagny，碼頭上的男孩沒有說話，只用手指一指。最後一間屋，藍色的門。
Petra knocked. What was she going to say? It sounded mad, even to her.=Petra 敲門。她要說什麼呢？連她自己也覺得很瘋狂。`, `
The woman who opened it was ninety-one and not much taller than the handle.=開門的女人九十一歲，比門把手高不了多少。
"You have come about the last line," she said.=「你是為了最後一行來的。」她說。
"How did you know?"=「你怎麼知道？」
"Nobody comes about the first one. Take off your boots."=「從來沒有人為第一行來。脫靴子吧。」`, `
Ilse was her sister. It was their father who went out in the boat, and their mother who cut the bread.=Ilse 是她姐姐。坐船出海的是她們的爸爸，切麵包的是她們的媽媽。
"I was six," said Dagny. "Ilse was eleven. We were both at the table when the door opened."=「我六歲，」Dagny 說，「Ilse 十一歲。門打開的時候，我們都坐在桌邊。」
Petra could hardly breathe. "And who was it?"=Petra 差點忘了呼吸。「那是誰？」`, `
The old woman put a bowl of soup in front of her, and then a spoon.=老婦人把一碗湯放在她面前，再放下一隻匙。
"Ilse saw one thing," she said, "and I saw another. We never agreed, not in sixty years.=「Ilse 看見的是一回事，」她說，「我看見的是另一回事。六十年來，我們從來沒有同意過。
He had been gone for five months. He had a beard. He was so thin, and he did not know our names."=他走了五個月。他留了鬍子，瘦得厲害，也不記得我們的名字。」`, `
It was very quiet. Outside, the birds were waiting for something.=屋裏很靜。外面，雀鳥在等着什麼。
"So he came back," said Petra.=「那麼，他回來了。」Petra 說。
"A man came back," said Dagny. "Eat your soup."=「一個男人回來了。」Dagny 說，「喝湯吧。」
On the table there were three plates.=桌上有三隻碟子。`],
    q: [['Dagny 是誰？', '作者的妹妹', '漁夫的太太', '出版社的人'], ['兩姐妹為什麼不同意？', '爸爸回來時像變了另一個人', '一個沒有看見', '書寫錯了'], ['「A man came back」是什麼意思？', '他回來了，但像個陌生人', '來的是郵差', '沒有人回來']] },

  { id: 'z4', lv: 2, en: 'The Last Line', zh: '最後一行', c: 'navy', em: 'birdbread', sr: 'winter', ch: 4, p: [`
On the boat home Petra opened her notebook, and the wind turned the pages for her.=回程的船上，Petra 打開筆記本，風替她翻頁。
The man. A man. Neither of them was wrong, and neither was right.=那個男人。一個男人。兩個都不算錯，兩個都不對。
Ilse had known exactly what she was doing. She had written a door that opened both ways.=Ilse 完全知道自己在做什麼。她寫了一道可以向兩邊打開的門。`, `
Could English do that? It was a language that wanted to know everything. Which one? How many? When?=英文做得到嗎？這種語言什麼都想知道：哪一個？多少個？什麼時候？
She wrote nine lines, and crossed out nine.=她寫了九行，又刪掉九行。
"Somebody opened the door." No. Somebody was nobody.=「有人打開了門。」不行。「有人」就等於沒有人。`, `
It was nearly dark when she saw the lights of the town. People were standing on the pier, looking for a face.=看見城裏的燈光時，天差不多黑了。碼頭上站着人，都在找一張臉。
She thought of the mother. She had put out a plate for five months. Who had she put it out for, in the end?=她想起那位媽媽。她擺了五個月碟子。到最後，那隻碟子是為誰擺的？
And then Petra knew.=然後 Petra 知道了。`, `
She sent the book on Friday, at one minute to midnight.=星期五，差一分鐘到半夜，她把稿交了出去。
Mr Hale rang on Monday. He had found it hard to speak, he said. He had gone home early, to have dinner with his father.=星期一，Hale 先生打電話來。他說他幾乎說不出話，那天早早回家，跟爸爸吃晚飯。
He did not ask her to change a word.=他沒有要她改一個字。`, `
In spring a small parcel came from the village. There was a loaf of bread in it, and a card.=春天，村裏寄來一個小包裹。裏面有一條麵包，還有一張卡。
"My granddaughter read me your last line," it said. "Ilse would have laughed. I had to sit down.=「孫女把你的最後一行讀給我聽。」卡上寫着，「Ilse 聽到一定會笑。我要坐下來。
You are both right."=你們兩個都對。」
Petra cut the bread. Then she opened the window, and she gave the first piece to the birds.=Petra 切開麵包，然後打開窗，把第一片給了雀鳥。
The line was this: "The door opened, and a man came home."=那一行是這樣的：「門打開了，一個男人回到家。」`],
    q: [['她為什麼不寫「Somebody」？', '等於什麼都沒有說', '太長', '出版社不喜歡'], ['她最後怎樣寫？', 'a man，但用 came home', 'the man', '刪掉最後一行'], ['「You are both right」說的是哪兩個？', 'Petra 和 Ilse', '教授和出版社', '媽媽和爸爸']] },

  { id: 'd51', lv: 3, en: 'The Canterville Ghost', zh: '坎特維爾的鬼', c: 'plum', em: 'ghostoil', p: [`
Oscar Wilde wrote this story in 1887. It is told here in a shorter way.=這個故事由 Oscar Wilde 寫於 1887 年，這裏縮短了來說。
When Mr Otis, an American, bought Canterville Chase, everyone told him he was being foolish.=美國人 Otis 先生買下坎特維爾莊園的時候，人人都說他傻。
The house was said to have a ghost. It had been seen for three hundred years, and it had frightened one old lady so badly that she never recovered.=據說那間屋有鬼。三百年來不斷有人見過，還把一位老太太嚇得一直沒有好過來。
"I will take the ghost with the furniture," said Mr Otis. "If there were such a thing, we would have one in a museum at home."=「鬼就跟家具一起算給我吧。」Otis 先生說，「如果真的有鬼，我們國家早就放一隻在博物館了。」`, `
The family arrived on a lovely evening in July: Mr and Mrs Otis, their son Washington, Virginia, who was fifteen, and the terrible twins.=七月一個美好的傍晚，一家人到了：Otis 夫婦、兒子 Washington、十五歲的 Virginia，還有那對可怕的雙胞胎。
On the library floor Mrs Otis noticed a dark red mark. "Something has been spilled there," she said.=在書房地上，Otis 太太留意到一塊暗紅色的痕跡。「有東西打翻了。」她說。
"It is blood," whispered the old housekeeper. "Sir Simon killed his wife on that spot in 1575. It can never be cleaned."=「那是血。」老管家小聲說，「1575 年，Simon 爵士就在那裏殺了他太太。永遠洗不掉的。」
"Nonsense," said Washington, and he cleaned it in a minute with a stick of something from his pocket.=「胡說。」Washington 說着，從口袋拿出一枝清潔膏，一分鐘就擦掉了。
In the morning the mark was back. They cleaned it again. The next day it was back again, and on Friday it was green.=第二天早上，痕跡又出現了。他們再擦。隔天又出現，到了星期五，變成了綠色。`, `
That night Mr Otis was woken by a noise like metal. In the hall stood an old man with burning eyes and heavy chains on his hands and feet.=那天晚上，Otis 先生被金屬聲吵醒。走廊站着一個老人，雙眼像火，手腳都鎖着沉重的鐵鏈。
"My dear sir," said Mr Otis, "I must ask that you oil those chains. I have brought you a small bottle." He put it on the table and went back to bed.=「親愛的先生，」Otis 先生說，「請你替這些鐵鏈上點油。我帶了一小瓶給你。」他把油放在桌上，回去睡覺。
For a moment the ghost did not move. Never, in three hundred years, had he been so insulted.=鬼一時動也不動。三百年來，他從未受過這樣的侮辱。
He ran away down the hall, and a large pillow flew past his head. The twins were awake.=他沿着走廊逃走，一個大枕頭從他頭邊飛過。雙胞胎醒着。`, `
He tried everything. He tried his most terrible laugh, and Mrs Otis offered him medicine for his stomach.=他什麼都試過。他發出最可怕的笑聲，Otis 太太就給他胃藥。
He tried wearing armour, and it fell on him. He met another ghost in the dark, and screamed, and hid under his blanket; it was a broom and a sheet, and the twins had made it.=他試着穿上盔甲，結果盔甲倒在他身上。他在黑暗中遇到另一隻鬼，尖叫着躲進毯子；原來那是掃帚和牀單，是雙胞胎造的。
By autumn he was tired and ill. He oiled his chains. He took off his boots and walked close to the wall.=到了秋天，他又累又病。他替鐵鏈上了油，脫了靴子，貼着牆走。
He even gave up the blood in the library. If they did not want it, they did not deserve it.=他連書房的血跡也放棄了。他們不想要，那就是他們不配。`, `
One afternoon Virginia found him sitting alone by a window, his head in his hands. He looked so sad that she forgot to be afraid.=一天下午，Virginia 看見他獨自坐在窗邊，雙手抱着頭。他看來那麼傷心，她忘記了害怕。
"You have been very wicked," she said. "You killed your wife, and you took all the red from my paints."=「你做過很壞的事，」她說，「你殺了太太，還拿光了我顏料裏的紅色。」
"Well, what was I to do?" said the ghost. "It is very hard to get real blood nowadays. And her brothers let me die of hunger, here, in chains."=「那我可以怎樣？」鬼說，「現在很難找到真的血。而且她的兄弟把我鎖在這裏，讓我活活餓死。」
"Poor ghost! Are you hungry? I have a sandwich."=「可憐的鬼！你餓嗎？我有一份三文治。」
"No, thank you. I never eat now. But I have not slept for three hundred years, and I am so tired."=「不用了，謝謝。我現在不吃東西。但我三百年沒有睡過，我很累。」`, `
Far away, he told her, there was a little garden where the grass grew deep and a bird sang all night. There one could lie in the soft earth, and have no yesterday and no tomorrow, and be at peace.=他告訴她，很遠的地方有個小花園，草長得很高，有雀鳥整夜唱歌。人可以躺在柔軟的泥土裏，沒有昨天，也沒有明天，得到安寧。
"You mean the garden of death," said Virginia.=「你說的是死亡的花園。」Virginia 說。
"You can open the door for me, if you will cry for me. I have no tears left."=「如果你肯為我流淚，就可以替我開門。我已經沒有眼淚了。」
She was very pale, but she took his hand, and the wall opened, and they were gone.=她臉色很白，但還是握住他的手。牆打開了，他們不見了。`, `
They looked for her until midnight. Then, as the clock struck twelve, a door opened at the top of the stairs, and there she stood with a small box in her hand.=大家一直找她到半夜。鐘敲十二下的時候，樓梯頂有道門開了，她站在那裏，手裏拿着一個小盒。
"I have been with the ghost," she said. "He is dead now. He was very sorry for what he had done."=「我剛才跟鬼在一起。」她說，「他已經死了。他對自己做過的事非常後悔。」
She took them to a little room with no window. A skeleton lay there, chained to the wall, its fingers reaching for a plate that was just too far away.=她帶他們到一個沒有窗的小房間。一具骨頭躺在那裏，鎖在牆上，手指伸向一隻剛好拿不到的碟子。
Outside, an old tree that had been dead for years was covered in white flowers.=外面，一棵死了多年的老樹開滿了白花。`, `
Four nights later they buried him, with lamps and white flowers, and a bird began to sing.=四天後的晚上，他們提着燈，帶着白花，把他安葬了。一隻雀鳥開始唱歌。
Years went by, and Virginia married. Her husband once asked what had happened behind the wall.=很多年後，Virginia 結婚了。丈夫有一次問她，在牆後面發生過什麼事。
"Please do not ask me," she said. "I cannot tell you. But I owe him a great deal.=「請不要問，」她說，「我不能告訴你。但我欠他很多。
He made me see what life is, and what death means, and why love is stronger than both."=他令我明白什麼是生命，死亡是什麼意思，還有為什麼愛比兩者都強大。」
Not everyone can say that they have been taught so much by a ghost.=不是每個人都可以說，自己從一隻鬼身上學到這麼多。`],
    q: [['血跡為什麼會變成綠色？', '鬼用了 Virginia 的顏料，紅色用光了', '太陽曬的', '雙胞胎塗的'], ['Otis 先生見到鬼之後做了什麼？', '給他一瓶油', '逃走', '報警'], ['鬼最想要什麼？', '安靜地死去', '把人趕走', '找回太太']] },

  { id: 'd52', lv: 3, en: 'Three Men on a Rock', zh: '岩石上的三個人', c: 'blue', em: 'threecoats', p: [`
Here is the story as it is usually told.=故事通常是這樣說的。
One winter night in 1900, the light on a small Scottish island went out. A boat was sent.=1900 年一個冬夜，蘇格蘭一個小島上的燈塔熄了。有人派了一艘船去看。
Inside the lighthouse there was a meal on the table, and nobody had finished it. One chair was lying on its side.=燈塔裏，桌上有一頓沒有吃完的飯。有一張椅子倒在地上。
In the log book, one of the keepers had written that strong men were crying. All three of them had disappeared.=燈塔日誌上，有個燈塔員寫着：強壯的男人都在哭。三個人全部不見了。`, `
It is a wonderful story. Much of it is not true.=這是個精彩的故事。當中有很多不是真的。
The light did go out, and the three men really did disappear. They were James Ducat, Thomas Marshall and Donald McArthur, and they were never found.=燈真的熄了，三個人也真的不見了。他們是 James Ducat、Thomas Marshall 和 Donald McArthur，從來沒有人找到他們。
But the meal and the chair come from a poem written in 1912 by a man who was not there.=但那頓飯和那張椅子，出自 1912 年的一首詩，寫詩的人根本不在場。
And the men who cried in the log book seem to have been added later still, by somebody who wanted a better ending.=至於日誌裏哭泣的男人，似乎是更遲的時候，由一個想要更好結局的人加上去的。`, `
So what do we know? We know what Joseph Moore saw, because he was asked.=那麼我們知道什麼？我們知道 Joseph Moore 看見什麼，因為有人問過他。
He landed on 26 December. The ship had blown its whistle and sent up a light, and no one had answered.=他在 12 月 26 日上岸。船已經鳴笛，又放了信號，都沒有人回應。
The gate was closed. The door was closed. The beds had not been made, and the clock had stopped.=閘門關着，大門關着，牀沒有收拾，鐘停了。
The kitchen was very clean. Somebody had washed up after dinner. The lamp had been cleaned and filled, ready for a night that nobody was there to see.=廚房非常乾淨，有人吃完飯洗了碗。燈已經擦好、加滿了油，準備好迎接一個沒有人看見的晚上。`, `
Then they went down to the west side of the island, and there the story was written in the rock.=然後他們走到島的西邊，真正的故事就寫在岩石上。
A box had been kept in a hole thirty-three metres above the sea. It was broken, and the things in it had been thrown about.=離海面三十三米高的一個石洞裏放着一個箱子。箱子破了，裏面的東西散落一地。
Iron rails were bent. A stone that weighed more than a ton had been moved.=鐵欄杆彎了。一塊重過一噸的大石移了位。
On top of the cliff, at sixty metres, the grass itself had been torn away.=在六十米高的懸崖頂上，連草地也給撕走了。
No man does that. Only the sea does.=沒有人做得到這些事，只有大海可以。`, `
There was one more thing. Two of the men had gone out in their heavy coats. The third coat was still hanging in its place.=還有一件事。其中兩個人穿了厚外套出去，第三件外套還掛在原來的地方。
The man who wrote the report thought that two of them had gone down to save the box, and that an extra large wave had come up and taken them.=寫報告的人認為，有兩個人下去想保住那個箱子，然後一個特別大的浪湧上來，把他們捲走了。
And the third? Perhaps he saw the wave coming, and ran out to warn them. Perhaps he ran out to help.=第三個呢？也許他看見大浪來了，跑出去警告他們。也許他是跑出去幫忙。
It was raining hard, and he had not stopped to put on his coat.=當時下着大雨，他沒有停下來穿外套。`, `
Nobody can be sure. That is the honest ending, and it is not a very satisfying one.=沒有人能肯定。這是誠實的結局，卻不太令人滿足。
So people went on adding things: a chair, a meal, a few tears, and once, a sea monster.=所以人們不斷加東西：一張椅子、一頓飯、幾滴眼淚，有一次還加了海怪。
It isn't that the true story is smaller. You only have to look at it a little longer.=並不是真的故事比較小，只是你要看久一點。
There is a clean kitchen, and a lamp that was ready, and one coat on a wall.=有一個乾淨的廚房、一盞準備好的燈，還有牆上的一件外套。`],
    q: [['倒下的椅子和沒有吃完的飯，從哪裏來？', '後來的一首詩', 'Moore 的報告', '日誌'], ['什麼說明浪真的很大？', '重過一噸的石頭移了位', '廚房很乾淨', '鐘停了'], ['第三個人為什麼沒有穿外套？', '多半是急着跑出去', '天氣很暖', '外套破了']] }
];
