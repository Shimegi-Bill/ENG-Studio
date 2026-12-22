/* ENG Studio 書架：24 本讀物（全部原創）。多睇、睇得順，先至識得多。
   一本：{ id, lv 程度 1–3, en 書名, zh 中文名, c 布面顏色, em 燙金圖, ch 第幾回（連載先有）, sr 邊套連載（第二套開始要寫）, p: [每頁一段字，一行一句 英文=中文], q: [[問題, 啱, 錯, 錯]×3] }
   入面每個英文字都要喺 dict.js 查到（tools/check.js 會檢查）。
   ⚠ 進度用 id 儲存：唔好改 id */
window.ENG_BOOKS = [
  /* ───── 淺：短句、常用字 ───── */
  { id: 'b1', lv: 1, en: 'The Lost Cat', zh: '唔見咗隻貓', c: 'red', em: 'cat', p: [`
My cat is called Rice.=我隻貓叫飯飯。
She is white and very fat.=佢係白色，仲好肥。
Last Monday, she did not come home.=上星期一，佢冇返屋企。`, `
I looked under the bed.=我睇過床底。
I looked in the kitchen.=我睇過廚房。
I asked the man at the shop downstairs.=我問過樓下舖頭個男人。
Nobody knew where she was.=冇人知佢喺邊。`, `
I put a photo of her on the wall by the lift.=我喺𨋢旁邊幅牆貼咗佢張相。
"Please help me find my cat," I wrote.=我寫：「請幫我搵返隻貓。」
I could not sleep that night.=嗰晚我瞓唔著。`, `
The next day, the woman in flat 6B called me.=第二日，6B 個女人打俾我。
"Your cat is on my sofa," she said.=「你隻貓喺我張梳化上面，」佢話。
"But her name is not Rice. We call her Noodle."=「但係佢唔係叫飯飯喎。我哋叫佢做麵麵。」`, `
Now I know why Rice is so fat.=而家我知點解飯飯咁肥。
She has two homes, two names and two dinners every day!=佢有兩個屋企、兩個名，仲日日食兩餐晚飯！`],
    q: [['隻貓最後喺邊？', '6B 張梳化上面', '床底', '樓下舖頭'], ['主角點樣搵隻貓？', '喺𨋢旁邊貼相', '報警', '出街叫佢'], ['隻貓點解咁肥？', '兩個屋企都有飯食', '成日瞓覺', '有咗 BB']] },

  { id: 'b2', lv: 1, en: 'The Red Tram', zh: '紅色電車', c: 'green', em: 'tram', p: [`
In Hong Kong, there is a very old and very slow way to travel.=喺香港，有一種好舊、好慢嘅交通工具。
It is the tram.=就係電車。
It started in 1904.=佢由 1904 年開始行。`, `
The tram has two floors.=電車有兩層。
The best seat is upstairs, at the front.=最好嘅位喺上層最前面。
You can see the shops, the people and the street below.=你可以睇到舖頭、行人同下面條街。`, `
Get on at the back.=喺車尾上車。
Pay at the front when you get off.=落車嗰陣喺車頭俾錢。
The price is the same for a short trip or a long one.=坐短途定長途，都係一樣價錢。`, `
The tram makes a sound: ding ding!=電車會發出聲：叮叮！
So people in Hong Kong call it the "ding ding".=所以香港人叫佢做「叮叮」。`, `
A bus is faster. A train is much faster.=巴士快啲，火車快好多。
But on a hot summer night, open the window and feel the wind.=但係喺炎熱嘅夏夜，打開個窗，吹住風。
You will not want to be fast.=你就唔會想快。`],
    q: [['電車幾時俾錢？', '落車嗰陣', '上車嗰陣', '坐低之後'], ['最好嘅位喺邊？', '上層最前面', '下層門口', '上層最後面'], ['點解叫「叮叮」？', '因為佢嘅聲', '因為司機個名', '因為車身紅色']] },

  { id: 'b3', lv: 1, en: 'Tea, Coffee or Both?', zh: '茶、咖啡，定係兩樣？', c: 'ochre', em: 'cup', p: [`
In the morning, some people need tea.=朝早，有啲人要飲茶。
Some people need coffee.=有啲人要飲咖啡。
In Hong Kong, you can have both in one cup!=喺香港，你可以一杯飲晒兩樣！`, `
This drink is called yuenyeung.=呢款飲品叫鴛鴦。
It is milk tea and coffee together.=就係奶茶加咖啡。
You can drink it hot or cold.=可以熱飲或者凍飲。`, `
My father has a small cafe.=我爸爸有間細細嘅茶餐廳。
He makes milk tea every day at five in the morning.=佢日日朝早五點沖奶茶。
"Good tea needs time," he says.=「好茶要時間，」佢話。`, `
One day, a woman from another country came in.=有一日，有個外國女人入嚟。
She read the menu for a long time.=佢睇咗張餐牌好耐。
"I can't choose," she said. "Tea or coffee?"=「我揀唔到，」佢話：「茶定咖啡好？」`, `
My father does not speak much English.=我爸爸唔係好識英文。
He smiled and said one word: "Yes."=佢笑咗笑，淨係講咗一個字：「Yes。」
He gave her a cup of yuenyeung.=佢俾咗杯鴛鴦佢。
She came back every day for a week!=之後一個星期，佢日日都返嚟飲！`],
    q: [['鴛鴦係乜？', '奶茶加咖啡', '兩杯茶', '凍咖啡'], ['個女人點解揀唔到？', '唔知飲茶定咖啡', '睇唔明餐牌', '冇帶錢'], ['爸爸答「Yes」係乜意思？', '兩樣都要', '佢聽唔明', '叫佢走']] },

  { id: 'b4', lv: 1, en: 'The Wrong Soup', zh: '叫錯湯', c: 'blue', em: 'bowl', p: [`
Ken is on holiday in Italy.=Ken 喺意大利度假。
He is hungry, so he goes into a restaurant.=佢肚餓，所以入咗間餐廳。
The menu has no photos.=張餐牌冇相。`, `
Ken does not want to look silly.=Ken 唔想似個傻仔。
He points at the first line and says, "This, please."=佢指住第一行話：「唔該要呢個。」
The waiter looks at him. "Are you sure?"=侍應望住佢：「你肯定？」
"Yes," says Ken. "A big one!"=「係，」Ken 話：「要大嘅！」`, `
The waiter goes into the kitchen.=侍應入咗廚房。
Ken hears people laughing.=Ken 聽到有人笑。
Then a very old man comes out.=跟住，有個好老嘅伯伯行出嚟。`, `
"Hello," says the old man. "I am Marco."=「你好，」伯伯話：「我係 Marco。」
"You asked for me?"=「你叫我？」
Ken looks at the menu again.=Ken 再望一望張餐牌。
The first line says: Marco, owner since 1970.=第一行寫住：Marco，1970 年起嘅老闆。`, `
Everyone laughs, and Ken laughs too.=個個都笑，Ken 都笑埋。
Marco sits down and helps him with the menu.=Marco 坐低，教佢睇張餐牌。
The soup is very good, and it is free!=碗湯好好味，仲唔使錢！`],
    q: [['Ken 指住嗰行其實係乜？', '老闆個名', '一款湯', '電話號碼'], ['點解廚房有人笑？', 'Ken 叫咗個老闆', '啲湯跌咗', 'Ken 冇錢'], ['最後點？', '老闆幫佢睇餐牌', 'Ken 走咗', '老闆好嬲']] },

  /* ───── 中：連載《夜更》四回 ───── */
  { id: 'n1', lv: 2, ch: 1, en: 'The First Note', zh: '夜更 一：第一張字條', c: 'navy', em: 'note', p: [`
Mr Fong works at night.=方伯返夜更。
He sits at the front desk of a tall office building from ten at night until six in the morning.=由夜晚十點到朝早六點，佢坐喺一座高樓嘅大堂枱。
Nothing ever happens.=從來都冇事發生。`, `
He has a radio, a cup of tea and a small lamp.=佢有部收音機、一杯茶同一盞細燈。
Most nights, he sees only three or four people.=大多數夜晚，佢淨係見到三四個人。
They walk past him very fast. Nobody stops to talk.=佢哋行得好快。冇人停低傾偈。`, `
One Monday, there was a yellow note on his desk.=有個星期一，佢張枱有張黃色字條。
It was in English.=係英文嚟。
Mr Fong left school when he was twelve. His English was very poor.=方伯十二歲就冇讀書，英文好差。`, `
He could read only four words: please, light, floor and twelve.=佢淨係識四個字：請、燈、樓、十二。
He looked at the lift. He looked at the note again.=佢望一望部𨋢，再望一望張字條。
"Maybe somebody left a light on," he thought.=「可能有人冇熄燈，」佢諗。`, `
He took the lift to the twelfth floor.=佢搭𨋢上十二樓。
The office was dark, but one small lamp was still on.=寫字樓好黑，但係有盞細燈仲著住。
He turned it off and smiled.=佢熄咗盞燈，笑咗。
It was the first English letter he had ever answered.=呢封係佢人生第一次「回覆」嘅英文信。`],
    q: [['方伯做邊份工？', '夜更看更', '清潔', '司機'], ['佢識張字條幾多個字？', '四個', '全部', '一個都唔識'], ['佢點樣估到張字條講乜？', '用識嘅字砌出意思', '問同事', '用電話翻譯']] },

  { id: 'n2', lv: 2, ch: 2, en: 'The Yellow Book', zh: '夜更 二：黃色簿仔', c: 'navy', em: 'book', p: [`
The next night, there was another note.=第二晚，又有張字條。
"Thank you for the light! You are very kind. From A."=「多謝你幫我熄燈！你真係好人。A 上。」
Mr Fong read it ten times.=方伯讀咗十次。`, `
He wanted to write back, but he was afraid of making mistakes.=佢想回信，但係驚寫錯。
In the end, he wrote only one word: "Welcome."=最後，佢淨係寫咗一個字：「Welcome。」
Then he put the note in the lift.=跟住，佢將張字條放喺𨋢入面。`, `
After that, a note came almost every night.=自此之後，差唔多晚晚都有字條。
Some were about work. "The window on floor 12 does not close."=有啲講工作：「十二樓隻窗閂唔到。」
Some were not. "Look at the moon tonight!"=有啲唔係：「今晚睇吓個月亮！」`, `
Mr Fong bought a small yellow book.=方伯買咗本黃色簿仔。
When he found a new word, he did not look it up at once.=見到新字，佢唔會即刻查。
First, he read the words around it and made a guess.=佢會先睇隔籬啲字，估一估。
Then he wrote it down and checked it in the morning.=之後抄低，朝早先對答案。`, `
Sometimes he was wrong.=有時佢估錯。
Once, he thought "heater" was a person who ate a lot!=有一次，佢以為「heater」係一個食好多嘢嘅人！
But every week, the book had more words, and the notes were easier to read.=但係每個星期，本簿嘅字越嚟越多，啲字條越嚟越易睇。`],
    q: [['方伯見到新字，第一步做乜？', '睇隔籬啲字，估一估', '即刻查字典', '唔理佢'], ['佢第一次回信寫咗乜？', '一個字', '一封長信', '佢個電話'], ['佢以為 heater 係乜？', '食好多嘢嘅人', '暖爐', '熱茶']] },

  { id: 'n3', lv: 2, ch: 3, en: 'The Storm', zh: '夜更 三：風暴', c: 'navy', em: 'storm', p: [`
In September, a big storm came.=九月，有個大風暴。
The trains stopped, and everyone went home early.=火車停晒，個個都早走。
Mr Fong stayed. It was his job.=方伯留低。呢份係佢嘅工作。`, `
At two in the morning, all the lights went out.=凌晨兩點，全部燈都熄晒。
The building was black and very quiet.=成座樓黑晒，好靜。
Then the phone on his desk rang.=跟住，佢枱面個電話響。`, `
"Hello?" said a woman. "I am in the lift. It stopped between two floors."=「喂？」有個女人講英文：「我喺𨋢入面。佢停咗喺兩層之間。」
She spoke fast, and she sounded afraid.=佢講得好快，聽落好驚。
Mr Fong's hands were shaking, but he listened carefully.=方伯隻手震緊，但係佢好留心聽。`, `
He knew "lift". He knew "stopped". He knew "between".=佢識 lift，識 stopped，識 between。
"Please sit down," he said slowly. "I will call for help. I will not go away."=「請坐低，」佢慢慢講：「我會搵人幫手。我唔會走開。」
It was the longest thing he had ever said in English.=呢段係佢一世人講過最長嘅英文。`, `
He called the lift company.=佢打咗俾𨋢公司。
Then he talked to her for forty minutes, until the workers came.=之後，佢同佢傾咗四十分鐘，直到工人嚟到。
They talked about the moon, and windows, and tea.=佢哋傾月亮、傾窗，仲傾茶。
Slowly, Mr Fong began to understand who she was.=慢慢地，方伯開始明白佢係邊個。`],
    q: [['個女人發生咩事？', '困咗喺𨋢', '蕩失路', '病咗'], ['方伯點做？', '打俾𨋢公司，再陪佢傾偈', '走上十二樓', '等天光'], ['個女人其實係邊個？', '寫字條嗰個 A', '𨋢公司職員', '方伯個女']] },

  { id: 'n4', lv: 2, ch: 4, en: 'Morning', zh: '夜更 四：天光', c: 'navy', em: 'sun', p: [`
The lift door opened at last.=𨋢門終於打開。
A small old woman with white hair walked out.=一個白頭髮、細細粒嘅婆婆行出嚟。
"I am Anna," she said. "I clean the twelfth floor."=「我係 Anna，」佢話：「我負責打掃十二樓。」`, `
Mr Fong was surprised.=方伯好意外。
"I thought you were a boss," he said.=「我以為你係老細，」佢話。
Anna laughed. "And I thought you were an English teacher!"=Anna 笑咗：「我仲以為你係英文老師添！」`, `
Anna came from the Philippines thirty years ago.=Anna 三十年前由菲律賓嚟。
She worked at night too, and she had nobody to talk to.=佢都係返夜更，冇人同佢傾偈。
"Your notes made me happy," she said.=「你啲字條令我好開心，」佢話。`, `
Then she took a small blue book out of her bag.=跟住，佢喺個袋攞咗本藍色簿仔出嚟。
It was full of Chinese words.=入面寫滿中文字。
"I am learning too," she said. "Every night, one new word."=「我都學緊，」佢話：「每晚學一個新字。」`, `
The rain stopped, and the sky turned pink.=雨停咗，天變咗粉紅色。
Mr Fong made two cups of tea.=方伯沖咗兩杯茶。
He put the yellow book next to the blue one.=佢將黃色簿仔放喺藍色嗰本隔籬。
For the first time in years, he did not want the night to end.=好多年嚟第一次，佢唔想個夜晚完。`],
    q: [['Anna 做乜工作？', '打掃十二樓', '英文老師', '老細'], ['藍色簿仔入面有乜？', '中文字', '英文字', '電話號碼'], ['點解方伯唔想個夜晚完？', '搵到個朋友', '仲未收工', '落緊雨']] },

  /* ───── 深：長啲嘅文章同故事 ───── */
  { id: 'd1', lv: 3, en: 'Why We Forget', zh: '點解我哋會唔記得', c: 'plum', em: 'brain', p: [`
You learn ten new words on Monday.=你星期一學咗十個新字。
On Tuesday, you remember only four of them.=到星期二，你淨係記得四個。
You think, "I am too old. My memory is bad."=你諗：「我太老喇，記性唔好。」
But that is not true. Forgetting is normal.=但係唔係咁。唔記得係正常嘅。`, `
In 1885, a German man called Ebbinghaus tested himself.=1885 年，有個德國人叫 Ebbinghaus，佢攞自己嚟做測試。
He learned lists of words that had no meaning.=佢背啲冇意思嘅字表。
Then he waited, and checked how many he still knew.=跟住等一段時間，再睇仲記得幾多。
He forgot most of them within a day.=一日之內，佢已經唔記得大部分。`, `
But he also found some good news.=不過，佢都發現咗好消息。
When he learned the same list again, it took less time.=再學同一張表，就用少啲時間。
Each time he came back to it, he forgot more slowly.=每次溫返，佢都忘記得慢啲。`, `
So what should you do?=咁你應該點做？
First, don't study for three hours on one day. Study for ten minutes every day.=第一，唔好一日溫三個鐘，要日日溫十分鐘。
Second, don't just read the word again. Cover the answer and test yourself.=第二，唔好淨係再睇多次個字。遮住答案，測吓自己。
It feels harder, but it works better.=感覺會難啲，但係有效啲。`, `
Third, meet the word in many places: in a sign, in an email, in a story.=第三，喺唔同地方見到嗰個字：路牌、email、故事。
Each time, your brain says, "I know you!"=每一次，你個腦都會話：「我識你！」
One day, you will not have to remember it. You will just know it.=有一日，你唔使再記，你自然就識。`],
    q: [['Ebbinghaus 發現咗乜？', '一日之內會唔記得大部分', '老人家先會唔記得', '背十次就唔會忘記'], ['邊種溫習方法好啲？', '日日十分鐘，遮住答案測自己', '一日溫三個鐘', '淨係再睇多幾次'], ['篇文想講乜？', '唔記得好正常，溫啱方法就得', '記性差就唔好學', '背字表最好']] },

  { id: 'd2', lv: 3, en: 'Is This Message Real?', zh: '呢個短訊係咪真？', c: 'wine', em: 'hook', p: [`
"Your parcel is waiting. Pay $12 now, or we will send it back."=「你有件包裹等緊。即刻俾 $12，唔係就退返轉頭。」
Many people get messages like this every day.=好多人日日都收到呢類短訊。
Most of them are not real. They are scams.=大部分都唔係真，係騙案。`, `
How can you tell? Look for three signs.=點樣分得出？睇三個記號。
First, the message wants you to hurry.=第一，佢想你快。
"Now", "today", "last chance": these words stop you from thinking.=「而家」「今日」「最後機會」：呢啲字令你冇時間諗。`, `
Second, it asks for something a real company would never ask for.=第二，佢問你攞啲真公司絕對唔會問嘅嘢。
Your bank already knows your card number.=你間銀行一早知你張卡嘅號碼。
It will never ask for your password in a message.=佢唔會喺短訊問你攞密碼。`, `
Third, look at the link, letter by letter.=第三，逐個字母睇清楚條連結。
Is it the real name of the company, or almost the real name?=係間公司真正嘅名，定係「差唔多」？
One wrong letter is enough.=錯一個字母已經夠。`, `
If you are not sure, don't click and don't answer.=如果唔肯定，唔好撳，亦唔好覆。
Find the company's phone number yourself, and call them.=自己搵間公司嘅電話，打去問。
Real companies are happy to wait. Only thieves are in a hurry.=真公司等得你。得賊人先會趕住。`],
    q: [['三個記號係乜？', '催你、問密碼、連結有古怪', '好長、有相、有名', '夜晚先傳嚟'], ['唔肯定嘅時候，點做？', '自己搵電話打去問', '撳入去睇吓', '覆佢問清楚'], ['點解騙徒要你快？', '等你冇時間諗', '佢哋好忙', '件包裹會壞']] },

  { id: 'd3', lv: 3, en: 'Small Flat, Big Ideas', zh: '細屋仔，大諗頭', c: 'teal', em: 'home', p: [`
When Joyce and her husband moved into their new flat, they had a problem.=Joyce 同老公搬入新屋嗰陣，有個難題。
The flat was only 25 square metres.=間屋得 25 平方米。
That is about the size of two car parking spaces.=差唔多等於兩個車位。`, `
At first, they had boxes everywhere.=初初，周圍都係箱。
"We couldn't open the bathroom door," says Joyce.=「我哋連廁所門都開唔到，」Joyce 話。
So they made one rule: if something new comes in, something old must go out.=所以佢哋定咗一條規則：有新嘢入嚟，就要有舊嘢出去。`, `
Next, they looked up.=跟住，佢哋望向上面。
Most people use the floor, but they forget the walls.=大部分人淨係用地面，唔記得幅牆。
Now their bikes, books and pans all hang on the wall.=而家佢哋嘅單車、書同鑊，全部掛喺牆。`, `
They also bought furniture that does two jobs.=佢哋仲買咗啲一物兩用嘅傢俬。
The bed has drawers under it. The table folds down to become a shelf.=張床下面有櫃桶。張枱摺埋就變層架。
"Even our stairs are boxes!" Joyce laughs.=「連我哋啲樓梯都係箱！」Joyce 笑住話。`, `
Is there anything they miss?=佢哋有冇乜嘢懷念？
"A big sofa," says her husband.=「一張大梳化，」老公話。
Joyce thinks for a moment. "But in a small flat, nobody can hide after a fight."=Joyce 諗咗一陣：「但係屋細，嗌完交冇人匿得埋。」
"So we always say sorry quickly."=「所以我哋好快就會講對唔住。」`],
    q: [['佢哋定咗咩規則？', '有新嘢入，就要有舊嘢出', '唔准買嘢', '每星期執屋'], ['佢哋點樣用幅牆？', '掛單車、書同鑊', '貼相', '油紅色'], ['細屋有乜好處？', '嗌完交好快和好', '唔使打掃', '梳化大啲']] },

  { id: 'd4', lv: 3, en: 'The Letter That Came Late', zh: '遲到嘅信', c: 'forest', em: 'post', p: [`
Last spring, workers were fixing the old post office on Bridge Street.=上年春天，工人喺 Bridge Street 維修間舊郵局。
Behind a wall, they found a letter.=喺一幅牆後面，佢哋搵到一封信。
The stamp on it was from 1974.=上面嘅郵票係 1974 年嘅。`, `
The letter was for a Miss Lily Cheung.=封信係寄俾一位張莉莉小姐。
Nobody at the post office knew her.=郵局冇人識佢。
But a young worker called Jack did not want to throw it away.=但係有個後生職員叫 Jack，唔捨得掉咗佢。
"Somebody waited for an answer," he said.=「有人等緊回覆㗎，」佢話。`, `
Jack looked for Lily for three months.=Jack 搵咗莉莉三個月。
He called every Cheung in the phone book.=佢打俾電話簿入面每一個姓張嘅人。
At last, he found her. She was 71, and she lived only two streets away.=終於俾佢搵到。佢 71 歲，就住喺兩條街之外。`, `
Lily opened the letter with shaking hands.=莉莉用震緊嘅手打開封信。
It was from a boy called Peter.=係一個叫 Peter 嘅男仔寫嘅。
"I am leaving on Sunday," it said. "If you want me to stay, meet me at the ferry."=信入面寫：「我星期日走。如果你想我留低，就嚟碼頭見我。」`, `
For a long time, Lily did not say anything.=好耐，莉莉都冇出聲。
Then she started to laugh, and called into the kitchen.=跟住佢笑咗出嚟，對住廚房叫。
"Peter! Your letter is here. It is only fifty years late!"=「Peter！你封信到喇。遲咗五十年咋！」
"I told you I wrote one!" an old man answered.=「我都話我有寫啦！」一個伯伯應佢。
He had missed the ferry that Sunday, because he went back to ask her himself.=嗰個星期日佢冇搭到船，因為佢返轉頭，親口問佢。`],
    q: [['封信喺邊度搵到？', '郵局幅牆後面', '莉莉屋企', '碼頭'], ['點解 Peter 冇走？', '佢返轉頭親口問莉莉', '間船公司停咗', '佢收到回信'], ['廚房嗰個伯伯係邊個？', 'Peter，佢哋一直喺埋一齊', 'Jack', '莉莉個仔']] },

  /* ───── 第三程加嘅書：淺 ───── */
  { id: 'b5', lv: 1, en: 'My Umbrella', zh: '我把遮', c: 'navy', em: 'umbrella', p: [`
I have one blue umbrella.=我有把藍色遮。
It is old, but it is strong.=佢好舊，但係好實淨。
It was my father's umbrella.=佢以前係我爸爸把遮。`, `
On Tuesday, I left it on the bus.=星期二，我漏咗佢喺巴士。
I ran after the bus, but the bus was faster.=我追住架巴士，但係巴士快過我。
I walked home in the rain.=我冒住雨行返屋企。`, `
On Wednesday, I bought a new one.=星期三，我買咗把新嘅。
It was black and very cheap.=佢係黑色，好平。
On Thursday, the wind broke it.=星期四，陣風吹爛咗佢。`, `
On Friday, I got on the same bus.=星期五，我上咗同一架巴士。
A boy was sitting in my seat.=有個男仔坐咗我個位。
He was holding a blue umbrella.=佢揸住把藍色遮。
"Is this yours?" he asked. "I waited for you for three days."=「係咪你㗎？」佢問：「我等咗你三日。」`, `
I said thank you, and gave him a cake.=我講咗多謝，送咗件蛋糕俾佢。
Then it started to rain.=跟住開始落雨。
He had no umbrella.=佢冇遮。
So we walked to his school together, under my father's umbrella.=於是我哋一齊行去佢學校，擔住我爸爸把遮。`],
    q: [['把藍色遮原本係邊個嘅？', '爸爸', '個男仔', '巴士司機'], ['新遮出咗咩事？', '俾風吹爛', '漏咗喺巴士', '俾人偷咗'], ['個男仔做咗乜？', '等咗三日還遮', '買咗把新遮', '追巴士']] },

  { id: 'b6', lv: 1, en: 'Ten Minutes of Quiet', zh: '十分鐘安靜', c: 'forest', em: 'bench', p: [`
Turn off your phone.=熄咗你部電話。
Sit down near a window.=坐喺窗邊。
Put your hands on your knees.=將對手放喺膝頭。
You don't need anything else.=其他乜都唔使。`, `
Now listen.=而家聽吓。
What can you hear?=你聽到乜？
A bus. A bird. Someone cooking next door.=一架巴士。一隻雀。隔籬有人煮飯。
Don't think about the sounds. Just let them come and go.=唔好諗住啲聲，由得佢哋嚟，由得佢哋走。`, `
Feel the air go in and out.=感受啲空氣入同出。
In: one, two, three, four.=吸氣：一、二、三、四。
Out: one, two, three, four, five, six.=呼氣：一、二、三、四、五、六。
Do this ten times.=做十次。`, `
You will start to think about work, or dinner, or money.=你會開始諗起工作、晚飯、錢。
That is normal. Everybody does.=好正常，個個都係咁。
Say "not now", and go back to your ten.=講句「遲啲先」，再返去數你嗰十次。`, `
Open your eyes.=打開眼。
The work is still there, and the dinner is still not cooked.=啲工作仲喺度，晚飯仲未煮。
But you are a little lighter than before.=不過，你比之前輕咗少少。
Same time tomorrow?=聽日同一時間？`],
    q: [['開始之前要做乜？', '熄電話', '煮飯', '買張櫈'], ['諗起工作點算？', '正常，返去數氣', '即刻去做', '由頭嚟過'], ['做完之後會點？', '心情輕咗少少', '啲工作做完晒', '好眼瞓']] },

  { id: 'b7', lv: 1, en: 'The Night Market', zh: '夜市', c: 'plum', em: 'lantern', p: [`
At six o'clock, the street is empty.=六點，條街冇人。
At seven, the lights come on.=七點，啲燈著晒。
At eight, you cannot see the ground!=八點，你見唔到地下！`, `
You can buy anything here.=喺度乜都買到。
Shoes, watches, fish, old phones, even a chair.=鞋、錶、魚、舊電話，連櫈都有。
Nothing has a price on it.=冇一樣嘢有價錢牌。
You have to ask.=你要問。`, `
"How much is this lamp?" I asked.=「呢盞燈幾錢？」我問。
"For you, three hundred," said the woman.=「你買，三百，」個女人話。
"That is too much. One hundred."=「太貴喇。一百。」
"One hundred? My children need to eat!"=「一百？我啲仔女要食飯㗎！」`, `
I started to walk away.=我開始行開。
I counted: one, two, three.=我數：一、二、三。
"Wait!" she called. "One hundred and fifty!"=「等等！」佢叫：「一百五！」
I smiled and turned around.=我笑住擰返轉頭。`, `
At home, I put the lamp on my desk.=返到屋企，我將盞燈放喺書枱。
It is beautiful, but it does not work.=佢好靚，但係唔著。
Tomorrow night I will go back.=聽晚我會返去。
I will buy a light bulb, and count to three again.=我會買個燈膽，再數多次一二三。`],
    q: [['點解要問價錢？', '冇價錢牌', '啲字太細', '佢睇唔明'], ['最後用幾錢買盞燈？', '$150', '$300', '$100'], ['佢點解行開數三聲？', '等人減價', '佢冇錢', '佢見到朋友']] },

  { id: 'b8', lv: 1, en: 'Grandma\'s Phone', zh: '婆婆部電話', c: 'wine', em: 'phone', p: [`
We gave Grandma a new phone.=我哋送咗部新電話俾婆婆。
She is eighty-one.=佢八十一歲。
She put it in a drawer.=佢將佢放咗入櫃桶。
"It is too beautiful to use," she said.=「靚到唔捨得用，」佢話。`, `
Every weekend, I taught her one thing.=每個週末，我教佢一樣嘢。
First, how to turn it on.=首先，點樣開機。
Then, how to call me.=跟住，點樣打俾我。
Then, how to take a photo.=再跟住，點樣影相。`, `
She was slow, and I was not always kind.=佢好慢，而我又唔係次次都好聲好氣。
"I already told you!" I said one day.=「我咪講過囉！」有日我話。
She closed the phone and made me some soup.=佢閂咗部電話，煲咗碗湯俾我。`, `
That night, she sent me her first photo.=嗰晚，佢傳咗第一張相俾我。
It was an old picture of me.=係我一張舊相。
I was two years old, and she was teaching me to hold a spoon.=我兩歲，佢教緊我揸匙羹。
Under it, she wrote: "You were slow too."=佢喺下面寫：「你當年都好慢。」`, `
Now she sends me ten photos every day.=而家佢日日傳十張相俾我。
Her lunch, her shoes, the neighbour's cat.=佢嘅午餐、佢對鞋、鄰居隻貓。
Half of them show only her thumb.=有一半淨係影到佢隻手指公。
I keep every one.=我全部都留住。`],
    q: [['婆婆點解將電話放入櫃桶？', '太靚，唔捨得用', '壞咗', '唔識開'], ['「你當年都好慢」係講乜？', '佢以前教我用匙羹', '我遲咗返屋企', '我跑步好慢'], ['啲相點？', '一半淨係影到手指', '全部好靚', '全部係貓']] },

  /* ───── 第三程加嘅書：中（連載《失物房》四回） ───── */
  { id: 'm1', lv: 2, sr: 'lost', ch: 1, en: 'Room Nine', zh: '失物房 一：九號房', c: 'ochre', em: 'case', p: [`
Under the main station, there is a small room with no windows.=總站地底有間冇窗嘅細房。
The sign on the door says "Lost Things, Room 9".=門牌寫住「失物，九號房」。
Mei started to work there last winter.=阿美舊年冬天開始喺度返工。`, `
People lose everything on trains.=人喺火車上面乜都會漏低。
Every day, Mei writes a list: twelve umbrellas, five phones, one left shoe.=阿美日日寫張清單：十二把遮、五部電話、一隻左腳鞋。
Once, someone lost a wedding cake.=有一次，有人漏咗個結婚蛋糕。`, `
The rule is simple.=規則好簡單。
Room 9 keeps each thing for ninety days.=九號房每樣嘢都會留九十日。
If nobody comes, it is sold or given away.=如果冇人嚟，就會賣咗或者送咗。`, `
One evening, a cleaner brought down a small red suitcase.=有一晚，有個清潔工人攞咗個細細嘅紅色行李箱落嚟。
There was no name on it.=上面冇寫名。
"It was on the last train from the coast," he said.=「喺海邊開出嘅尾班車搵到，」佢話。`, `
Mei opened it to look for an address.=阿美打開佢，想搵個地址。
There were no clothes inside.=入面冇衫。
There were only postcards, hundreds of them.=淨係有明信片，成幾百張。
Every card had a stamp, but not one had been posted.=每張都貼咗郵票，但係冇一張寄出過。`],
    q: [['九號房會留啲嘢幾耐？', '九十日', '九日', '一年'], ['個紅色行李箱喺邊度搵到？', '海邊開出嘅尾班車', '總站門口', '一間酒店'], ['啲明信片有乜古怪？', '貼咗郵票但冇寄出', '全部係空白', '全部寄俾阿美']] },

  { id: 'm2', lv: 2, sr: 'lost', ch: 2, en: 'Dear Little Bird', zh: '失物房 二：親愛嘅小鳥', c: 'ochre', em: 'postcard', p: [`
The postcards were all written by the same hand.=啲明信片全部係同一個人寫嘅。
They all started the same way: "Dear Little Bird".=開頭全部一樣：「親愛嘅小鳥」。
There was no family name and no address.=冇姓，又冇地址。`, `
Mei was not supposed to read them.=阿美本來唔應該睇。
But how could she find the owner if she did not?=但係唔睇，又點搵到物主？
She made some tea, and picked up the first card.=佢沖咗杯茶，拎起第一張。`, `
"Dear Little Bird, today I saw snow for the first time. I wish I could send you some. May 1986."=「親愛嘅小鳥，今日我第一次見到雪。真係想寄少少俾你。1986 年 5 月。」
"Snow in May?" Mei thought. "Where was that?"=「五月落雪？」阿美諗：「即係邊度？」`, `
She read until midnight.=佢睇到半夜。
The writer had worked on ships and had been everywhere.=寫嘅人喺船上做嘢，去過好多地方。
There was a card from every city, and one for every month of twenty years.=每個城市都有一張，二十年來每個月都有一張。`, `
The last card was different.=最後嗰張唔同。
"Dear Little Bird, I am too old for the sea now. I am coming home. If you still want to see me, I will be under the station clock."=「親愛嘅小鳥，我而家太老，行唔到船喇。我返緊嚟。如果你仲想見我，我會喺車站個大鐘下面。」
There was a date. It was only two weeks ago.=上面有個日期，得兩個星期之前。`],
    q: [['寫明信片嗰個人做乜工作？', '喺船上做', '喺郵局做', '做老師'], ['點解阿美要睇啲明信片？', '想搵返物主', '佢好得閒', '老細叫佢睇'], ['最後一張講乜？', '佢返嚟，約喺大鐘下面等', '佢唔會返嚟', '佢買咗張船票']] },

  { id: 'm3', lv: 2, sr: 'lost', ch: 3, en: 'Under the Clock', zh: '失物房 三：大鐘下面', c: 'ochre', em: 'clock', p: [`
Mei asked everyone who worked at the station.=阿美問晒喺車站返工嘅人。
"An old sailor? Under the clock?"=「一個老水手？喺大鐘下面？」
The man in the coffee shop nodded.=咖啡舖個男人點點頭。`, `
"He came every day for a week," he said.=「佢嚟咗成個星期，日日都嚟，」佢話。
"He always bought two cups, and drank only one."=「佢次次買兩杯，淨係飲一杯。」
"Then one evening he fell down, and they took him to hospital."=「跟住有一晚佢跌低咗，俾人送咗去醫院。」`, `
Now Mei understood.=阿美而家明喇。
He had not lost the suitcase on the train.=佢唔係喺火車唔見個行李箱。
He was going back to the coast, because nobody had come.=係因為冇人嚟，佢正準備返海邊。
But what about Little Bird?=但係小鳥呢？`, `
She looked at the first card again, very carefully.=佢再好小心咁睇第一張明信片。
In the corner was a small drawing: a bird on a clock.=個角有幅細細嘅畫：一隻雀企喺個鐘上面。
Under it were three words: "Bird's Clock Shop".=下面有幾個字：「小鳥鐘錶舖」。`, `
Mei knew that shop.=阿美知道呢間舖。
It was two streets away, and it was closing down.=就喺兩條街之外，佢就嚟執笠。
She put on her coat and ran.=佢著返件褸，跑咗出去。`],
    q: [['水手點解買兩杯咖啡？', '一杯留俾小鳥', '佢好口渴', '一杯俾阿美'], ['水手而家喺邊？', '醫院', '船上', '咖啡舖'], ['邊樣嘢令阿美搵到小鳥？', '明信片角落嗰幅畫', '咖啡舖個男人', '火車票']] },

  { id: 'm4', lv: 2, sr: 'lost', ch: 4, en: 'Ninety Days', zh: '失物房 四：九十日', c: 'ochre', em: 'bird', p: [`
The shop was full of boxes.=舖頭入面全部都係箱。
A woman with grey hair was taking a clock off the wall.=有個灰白頭髮嘅女人除緊牆上面個鐘。
"I'm sorry, we are closed," she said.=「對唔住，我哋閂咗門，」佢話。`, `
Mei put one postcard on the table.=阿美將一張明信片放喺枱面。
The woman read it, and sat down slowly.=個女人睇完，慢慢坐低。
"My brother," she said. "He left after a fight with our father."=「係我阿哥，」佢話：「佢同爸爸嗌完交就走咗。」
"Only he called me Little Bird."=「得佢一個叫我小鳥。」`, `
"He never wrote," she said. "I thought he had forgotten me."=「佢從來冇寫過信，」佢話：「我以為佢唔記得咗我。」
"He wrote every month," said Mei. "He was just too ashamed to post them."=「佢個個月都有寫，」阿美話：「佢只係覺得冇面，唔敢寄。」`, `
That evening, they went to the hospital together.=嗰晚，佢哋一齊去醫院。
The old man was looking out of the window.=個伯伯望住窗外面。
The woman did not say hello.=個女人冇講你好。
She said, "It never snows here in May, you know."=佢話：「呢度五月係唔會落雪㗎。」`, `
On the ninetieth day, Mei took the red suitcase off her list.=第九十日，阿美喺張清單刪走咗個紅色行李箱。
Next to it, she wrote one word: "Found".=喺隔籬，佢寫咗一個字：「搵返」。
The clock shop is still open.=間鐘錶舖仲開緊。
There are two cups on the table now, and both are empty by noon.=而家枱面有兩隻杯，去到中午，兩杯都飲晒。`],
    q: [['小鳥係水手嘅乜人？', '阿妹', '太太', '個女'], ['點解佢冇寄啲明信片？', '覺得冇面', '冇錢買郵票', '唔知地址'], ['「兩杯都飲晒」即係點？', '兩兄妹而家喺埋一齊', '間舖好多客', '阿美日日去飲茶']] },

  /* ───── 第三程加嘅書：深 ───── */
  { id: 'd5', lv: 3, en: 'The Colour of Prices', zh: '價錢有顏色', c: 'red', em: 'tag', p: [`
Walk into any supermarket and look for the colour red.=行入任何一間超級市場，搵吓紅色。
You will find it on the price signs.=你會喺價錢牌度搵到。
Most of us see red and think "cheap".=我哋大多數人見到紅色就諗起「平」。
But is it really cheaper? Look again.=但係真係平咗咩？睇多次。`, `
Shops know many small tricks.=舖頭識好多小把戲。
$99 feels much less than $100, although it is only one dollar less.=$99 感覺平過 $100 好多，雖然其實只係差一蚊。
Your brain reads the first number, and does not wait for the rest.=你個腦讀咗第一個數字，就唔等埋後面。`, `
Here is another one.=再講多樣。
A cafe sells a small coffee for $30 and a large one for $45.=有間 cafe，細杯咖啡 $30，大杯 $45。
Not many people buy the large one.=冇乜人買大杯。
So the cafe adds a medium coffee for $42.=於是 cafe 加咗個中杯，$42。
Now the large one looks like a good idea!=而家大杯就睇落好抵！`, `
Nobody is supposed to buy the medium cup.=本來就冇預你買中杯。
It is only there to change how you see the other two.=佢放喺度，淨係為咗改變你點睇其他兩杯。
And it works, even on people who know about it.=而且真係有用，連知道呢招嘅人都中招。`, `
What can you do?=你可以點做？
Before you go shopping, write a list and a number.=去買嘢之前，寫張清單同一個數目。
In the shop, ask yourself one question: "Would I buy this if the sign were white?"=喺舖頭，問自己一條問題：「如果個牌係白色，我會唔會買？」
If the answer is no, keep walking.=如果答案係唔會，就繼續行。`],
    q: [['點解 $99 感覺平好多？', '個腦淨係讀第一個數字', '真係平好多', '因為紅色字'], ['間 cafe 點解加個中杯？', '令大杯睇落抵', '好多人想要', '細杯賣晒'], ['作者教你問自己乜？', '個牌係白色仲會唔會買', '屋企有冇位', '下星期會唔會再平']] },

  { id: 'd6', lv: 3, en: 'A City Under the City', zh: '城市下面嘅城市', c: 'blue', em: 'metro', p: [`
Every morning, millions of people go down a staircase and disappear.=每朝，幾百萬人行落樓梯，然後消失。
Ten minutes later, they come up in another part of the city.=十分鐘之後，佢哋喺城市另一處行返上嚟。
Few of them think about the world between those two doors.=好少人會諗起，嗰兩道門之間仲有個世界。`, `
The first underground railway opened in London in 1863.=第一條地下鐵路 1863 年喺倫敦開通。
The trains were pulled by steam engines.=啲列車用蒸汽火車頭拉。
Imagine a tunnel full of smoke!=諗吓成條隧道都係煙！
People complained, but they came back the next day.=啲人有投訴，但係第二日又再嚟搭。`, `
Building under a busy city is difficult.=喺一個繁忙嘅城市下面起嘢好難。
There are pipes, cables and the feet of tall buildings.=有水管、電線，仲有高樓嘅地基。
Workers must dig without shaking the shops above their heads.=工人掘地嗰陣，唔可以震到頭頂啲舖頭。`, `
At night, when the last train has gone, a second city wakes up.=夜晚尾班車走咗，第二個城市就醒。
Workers walk along the tracks with lamps.=工人攞住燈，沿住路軌行。
They have only about three hours to check, clean and repair.=佢哋得大約三個鐘檢查、清潔同維修。
Then the first train comes, and everything must be perfect.=跟住頭班車就到，一切都要妥妥當當。`, `
So the next time you are waiting, look into the dark tunnel.=所以下次你等車嗰陣，望吓條黑漆漆嘅隧道。
While you were asleep, somebody was there with a lamp.=你瞓緊覺嗰陣，有人攞住盞燈喺嗰度。
Your train is on time because they were.=你班車準時，係因為佢哋準時。`],
    q: [['1863 年嗰條地下鐵有乜問題？', '成條隧道都係煙', '冇人肯搭', '行得太快'], ['夜晚工人有幾多時間？', '大約三個鐘', '成晚', '一個鐘'], ['最後一句想講乜？', '有人夜晚開工，你先有車搭', '啲車成日遲到', '你應該早啲瞓']] },

  { id: 'd7', lv: 3, en: 'How to Say No', zh: '點樣講「唔得」', c: 'teal', em: 'hand', p: [`
Some words are short but very heavy. "No" is one of them.=有啲字好短，但係好重。「No」就係其中一個。
We say yes to extra work, to dinners we do not want, to people who never say thank you.=我哋應承額外嘅工作、唔想去嘅飯局、從來唔講多謝嘅人。
Then we go home tired and angry with ourselves.=跟住返到屋企，又攰又嬲自己。`, `
Why is it so hard?=點解咁難？
Because we think "no" means "I don't like you".=因為我哋以為「唔得」即係「我唔鍾意你」。
In fact, it only means "I can't do this now".=其實佢只係話「我而家做唔到」。`, `
There is a polite way, and it has three parts.=有個客氣嘅方法，分三部分。
First, show that you understand.=第一，表示你明白。
"I know this project is important to you."=「我知呢個計劃對你好重要。」
Second, say no clearly.=第二，清楚講唔得。
"I'm afraid I can't work this weekend."=「不好意思，我今個週末返唔到工。」
Third, if you can, offer something small.=第三，如果可以，提出少少幫忙。
"I could look at it on Monday morning."=「我星期一朝早可以睇吓。」`, `
Do not say sorry five times.=唔好講五次對唔住。
Do not make up a long story about your sick cat.=唔好作個長篇故事，話你隻貓病咗。
A good reason is one sentence, and "I need to rest" is a good reason.=好嘅理由一句就夠，「我要休息」就係好理由。`, `
The first time will feel terrible.=第一次會覺得好難受。
The second time, a little better.=第二次好少少。
One day you will notice something strange.=有一日你會發覺一件怪事。
People still like you. And when you say yes, they know that you mean it.=啲人仍然鍾意你。而當你講「得」，佢哋就知你係真心。`],
    q: [['作者話「唔得」真正意思係乜？', '我而家做唔到', '我唔鍾意你', '你太煩'], ['客氣講「唔得」第一步係乜？', '表示你明白', '講五次對唔住', '作個故事'], ['學識講「唔得」之後會點？', '你講「得」人哋更加信', '冇人再搵你', '你會冇咗份工']] },

  { id: 'd8', lv: 3, en: 'The Last Repair', zh: '最後一件維修', c: 'green', em: 'watch', p: [`
Old Mr Tam had repaired watches for fifty-two years.=老譚師傅整錶整咗五十二年。
His shop was two metres wide.=佢間舖得兩米闊。
On the last Saturday of the year, he would lock the door for good.=今年最後一個星期六，佢就會永遠鎖上道門。
There was one watch left on his table.=佢枱面仲剩返一隻錶。`, `
A young man had brought it in that morning.=今朝有個後生仔攞嚟嘅。
"It was my grandfather's," he said. "Five shops told me it is dead."=「係我爺爺嘅，」佢話：「有五間舖話我知佢冇得救。」
"Watches do not die," said Mr Tam. "They stop. That is different."=「錶唔會死，」譚師傅話：「佢哋只係停咗。呢樣唔同㗎。」`, `
He opened the back, and stood very still.=佢打開錶背，成個人定住咗。
Inside, in letters too small to see without a glass, was a name and a date.=入面有個名同日期，啲字細到冇放大鏡睇唔到。
Every repairer leaves a mark like that.=每個師傅都會咁樣留個記號。
It said: Tam, 1974.=上面寫住：譚，1974。`, `
It was the first watch he had ever repaired by himself.=係佢第一隻自己一個人整好嘅錶。
He remembered the customer, a bus driver who was going to be married the next day.=佢記得個客，係個第二日就結婚嘅巴士司機。
"Will it last?" the man had asked.=「佢襟唔襟用？」嗰個人當時問。
"Longer than both of us," young Tam had said.=「耐過我同你，」後生嗰陣嘅阿譚話。`, `
It took him six hours. The missing part was no longer made, so he made it.=佢整咗六個鐘。少咗嗰件零件已經冇人生產，佢就自己造一件。
At five o'clock, the watch began to tick.=五點鐘，隻錶開始滴答滴答行。
He wrote his name again, under the first one, and closed the back.=佢喺第一個名下面再寫多次自己個名，然後閂返錶背。`, `
"How much do I owe you?" asked the young man.=「我要俾幾多錢你？」後生仔問。
"Your grandfather already paid," said Mr Tam. "It is still under warranty."=「你爺爺已經俾咗，」譚師傅話：「仲喺保養期。」
Then he turned off the lamp, and for the first time in fifty-two years, he did not look at the clock.=跟住佢熄咗盞燈，五十二年嚟第一次，冇望個鐘。`],
    q: [['譚師傅點解打開錶背就定住咗？', '見到自己 1974 年嘅記號', '隻錶太貴', '入面空晒'], ['佢點樣處理少咗嘅零件？', '自己造一件', '叫人寄嚟', '用第二隻錶嘅'], ['「仲喺保養期」係乜意思？', '佢唔想收錢，亦守返承諾', '張保養單未過期', '後生仔要補錢']] }
];
