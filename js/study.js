// Study material: no questions. Word explanations (also used as hints), case tables and example sentences.
// Word line: first Czech form | Czech explanation | English explanation | example (*word* is highlighted) | translation
const STUDY_SRC = `
nebo | Slovo mezi dvěma možnostmi: jedno, nebo druhé. | A word that joins two choices; only one is picked. | Chceš čaj, *nebo* kávu? | Do you want tea or coffee?
zaměstnání | Práce, kterou člověk dělá každý den a dostává za ni peníze. | The work you do regularly for pay; what goes under "job" on a form. | Jaké máte *zaměstnání*? | What is your job?
silný | Člověk, který unese hodně věcí. Opak: slabý. | Having a lot of power in the body; the opposite of weak. | Můj bratr je velmi *silný*. | My brother is very strong.
svalnatý | Má velké svaly, protože hodně cvičí. | Having big, visible muscles. | Ten trenér je *svalnatý*. | That trainer is muscular.
vzadu | Ne vpředu, ale na konci, za ostatními. | In the back part of a place, behind the others. | Sedím *vzadu* v autobuse. | I'm sitting at the back of the bus.
vpředu | Na začátku, před ostatními. Opak: vzadu. | In the front part, ahead of the others. | Učitel stojí *vpředu*. | The teacher stands at the front.
vlevo | Na levé straně. Opak: vpravo. | On the left-hand side; it answers "where?". | Banka je *vlevo*. | The bank is on the left.
vpravo | Na pravé straně. Opak: vlevo. | On the right-hand side; it answers "where?". | Pošta je *vpravo*. | The post office is on the right.
hodný | Člověk, který je milý a pomáhá ostatním. | Describes a person who is kind and well-behaved. | Naše babička je moc *hodná*. | Our grandma is very kind.
čistý | Bez špíny, právě umytý. Opak: špinavý. | With no dirt on it; just washed. | Mám *čistou* košili. | I have a clean shirt.
špinavý | Není umytý, je na něm bláto. Opak: čistý. | Covered in dirt; it needs washing. | Ty boty jsou *špinavé*. | Those shoes are dirty.
světlý | Má hodně světla nebo bledou barvu. Opak: tmavý. | Full of light, or a pale colour. | Máme *světlý* obývák. | We have a bright living room.
tmavý | Má málo světla nebo hlubokou barvu. Opak: světlý. | With little light, or a deep colour. | Mám *tmavé* vlasy. | I have dark hair.
opuštěný | Nikdo tam už nebydlí, všichni odešli. | Left empty; nobody lives or goes there any more. | Za vesnicí je *opuštěný* dům. | There is an abandoned house outside the village.
staromódní | Není moderní, je jako z doby našich babiček. | Not modern; in the style of long ago. | Ten kabát je trochu *staromódní*. | That coat is a bit old-fashioned.
spěchat | Jít nebo dělat něco rychle, protože nemám čas. | To move fast because you are short of time. | Promiň, *spěchám* do práce. | Sorry, I'm hurrying to work.
hledat | Chci najít něco, ale nevím, kde to je. | To try to find something you have lost or need. | *Hledám* klíče. | I'm looking for my keys.
odpovídat | Říkat něco, když se mě někdo ptá. | To say something back when someone asks you. | Student *odpovídá* na otázku. | The student answers the question.
zajímat se o | Něco mě baví a chci o tom vědět víc. | To find something interesting and want to know more. | *Zajímám se o* historii. | I'm interested in history.
poslouchat | Dávat pozor na zvuk nebo na to, co někdo říká. | To pay attention to sound, music or someone speaking. | Rád *poslouchám* hudbu. | I like listening to music.
půjčovat | Dávat věc někomu jen na chvíli, potom ji vrátí. | To give something for a while; it comes back later. | *Půjčuju* sestře knihy. | I lend books to my sister.
jedináček | Dítě, které nemá bratra ani sestru. | A child with no brothers or sisters. | Jsem *jedináček*. | I'm an only child.
rodina | Máma, táta, děti, babička a dědeček dohromady. | Parents, children and other relatives together. | Moje *rodina* bydlí ve Skopje. | My family lives in Skopje.
manžel | Muž, se kterým je žena vdaná. | The man a woman is married to. | Můj *manžel* je lékař. | My husband is a doctor.
dcera | Holka, dítě svých rodičů. | A female child of her parents. | Naše *dcera* chodí do školy. | Our daughter goes to school.
syn | Kluk, dítě svých rodičů. | A male child of his parents. | Mám jednoho *syna*. | I have one son.
teta | Sestra mojí mámy nebo táty. | The sister of your mother or father. | *Teta* bydlí v Brně. | My aunt lives in Brno.
strýc | Bratr mojí mámy nebo táty. | The brother of your mother or father. | Můj *strýc* má velké auto. | My uncle has a big car.
neteř | Dcera mého bratra nebo mojí sestry. | The daughter of your brother or sister. | Moje *neteř* má dnes narozeniny. | My niece has her birthday today.
synovec | Syn mého bratra nebo mojí sestry. | The son of your brother or sister. | *Synovec* hraje fotbal. | My nephew plays football.
vnuk | Syn mého syna nebo mojí dcery. | The son of your son or daughter. | Babička hlídá *vnuka*. | Grandma is looking after her grandson.
vnučka | Dcera mého syna nebo mojí dcery. | The daughter of your son or daughter. | Dědeček čte *vnučce* pohádku. | Grandpa reads his granddaughter a fairy tale.
tchán | Otec mého manžela nebo mojí manželky. | The father of your husband or wife. | Můj *tchán* je v důchodu. | My father-in-law is retired.
tchyně | Matka mého manžela nebo mojí manželky. | The mother of your husband or wife. | *Tchyně* vaří výborně. | My mother-in-law cooks wonderfully.
zeť | Manžel mojí dcery. | The husband of your daughter. | Náš *zeť* je Slovák. | Our son-in-law is Slovak.
snacha | Manželka mého syna. | The wife of your son. | *Snacha* pracuje v bance. | My daughter-in-law works in a bank.
bratranec | Syn mojí tety nebo strýce. | The son of your aunt or uncle. | Můj *bratranec* studuje v Praze. | My cousin studies in Prague.
sestřenice | Dcera mojí tety nebo strýce. | The daughter of your aunt or uncle. | *Sestřenice* přijede na Vánoce. | My cousin is coming for Christmas.
sourozenci | Bratři a sestry dohromady. | Your brothers and sisters together. | Máš *sourozence*? | Do you have any brothers or sisters?
rodiče | Máma a táta. | Your mother and father together. | Moji *rodiče* bydlí na vesnici. | My parents live in a village.
prarodiče | Babička a dědeček. | Your grandmother and grandfather together. | O víkendu jedu k *prarodičům*. | At the weekend I'm going to my grandparents.
důchodce | Starší člověk, který už nepracuje a dostává důchod. | An older person who has stopped working and gets a pension. | Můj táta je *důchodce*. | My dad is a pensioner.
skříň | Velký nábytek se dveřmi, kde máme oblečení. | Tall furniture with doors where you keep clothes. | Košile visí ve *skříni*. | The shirt hangs in the wardrobe.
křeslo | Pohodlné sedadlo pro jednoho člověka. | A soft, comfortable seat for one person, with arms. | Táta sedí v *křesle*. | Dad is sitting in the armchair.
postel | Nábytek, na kterém v noci spíme. | The furniture you sleep on at night. | Večer jdu do *postele*. | In the evening I go to bed.
polštář | Měkká věc pod hlavu, když spím. | A soft thing you rest your head on in bed. | Potřebuju nový *polštář*. | I need a new pillow.
peřina | Teplá deka na posteli. | The warm cover you sleep under. | V zimě mám teplou *peřinu*. | In winter I have a warm duvet.
povlečení | Látka na peřinu a na polštář. | The cloth covers for the duvet and pillow. | V sobotu měním *povlečení*. | On Saturday I change the bed linen.
sušička | Stroj, který suší mokré prádlo. | A machine that dries wet laundry. | Prádlo je v *sušičce*. | The laundry is in the dryer.
stůl | Nábytek, u kterého jíme nebo pracujeme. | Furniture with a flat top where you eat or work. | Kniha leží na *stole*. | The book is lying on the table.
židle | Sedadlo pro jednoho, obvykle u stolu. | A seat for one person, usually at a table. | Sedni si na *židli*. | Sit on the chair.
dveře | Tudy vcházíme do pokoje nebo do domu. | What you open to go into a room or a house. | Zavři *dveře*, prosím. | Close the door, please.
zrcadlo | Sklo, ve kterém vidím sám sebe. | Glass in which you see yourself. | V koupelně je velké *zrcadlo*. | There is a big mirror in the bathroom.
pohovka | Dlouhé měkké sedadlo pro dva nebo tři lidi. | A long soft seat for two or three people. | Večer ležím na *pohovce*. | In the evening I lie on the sofa.
vstávat | Ráno se probudit a jít z postele. | To leave your bed in the morning. | *Vstávám* v sedm hodin. | I get up at seven.
snídat | Jíst ráno, první jídlo dne. | To eat the first meal of the day. | *Snídám* chleba a kávu. | I have bread and coffee for breakfast.
obědvat | Jíst v poledne. | To eat the midday meal. | *Obědvám* v práci. | I have lunch at work.
večeřet | Jíst večer. | To eat the evening meal. | *Večeříme* v sedm. | We have dinner at seven.
uklízet | Dávat věci na místo a dělat byt čistý. | To put things away and make a place clean. | V sobotu *uklízím* byt. | On Saturday I tidy the flat.
sprchovat se | Mýt se pod vodou, která teče shora. | To wash under water falling from above. | Ráno *se sprchuju*. | I shower in the morning.
koupat se | Mýt se ve vaně, nebo plavat v moři či v řece. | To wash in a bathtub, or swim in the sea or a lake. | Děti *se koupou* ve vaně. | The children are having a bath.
oblékat se | Dávat si na sebe oblečení. | To put your clothes on. | Rychle *se oblékám*. | I get dressed quickly.
česat se | Dávat si hřebenem vlasy do pořádku. | To tidy your hair with a comb or brush. | *Češu se* před zrcadlem. | I comb my hair in front of the mirror.
krmit | Dávat jídlo zvířeti nebo malému dítěti. | To give food to an animal or a small child. | Ráno *krmím* kočku. | In the morning I feed the cat.
odpočívat | Nic nedělat, protože jsem unavený. | To do nothing for a while after being tired. | O víkendu *odpočívám*. | At the weekend I rest.
čekat na | Být na místě, dokud něco nebo někdo nepřijde. | To stay somewhere until someone or something comes. | *Čekám na* autobus. | I'm waiting for the bus.
starat se o | Pomáhat někomu a dávat na něj pozor. | To look after someone or something. | *Starám se o* psa. | I take care of the dog.
těšit se na | Mít radost z něčeho, co teprve bude. | To feel happy about something that is coming. | *Těším se na* víkend. | I'm looking forward to the weekend.
půlnoc | Dvanáct hodin v noci. | Twelve o'clock at night. | Chodím spát o *půlnoci*. | I go to sleep at midnight.
odpoledne | Čas po obědě a před večerem. | The time after lunch and before evening. | *Odpoledne* jdu do parku. | In the afternoon I go to the park.
housle | Hudební nástroj se čtyřmi strunami, hraje se na něj smyčcem. | A string instrument played with a bow, held under the chin. | Moje dcera hraje na *housle*. | My daughter plays the violin.
šachy | Hra pro dva hráče na černobílé desce, s králem a královnou. | A board game for two players, with a king and a queen. | S dědou hraju *šachy*. | I play chess with grandpa.
nákupní vozík | Vozík v supermarketu, kam dáváme zboží. | The cart you push round a supermarket. | Vezmu si *nákupní vozík*. | I'll take a shopping trolley.
pokladna | Místo v obchodě, kde platíme. | The place in a shop where you pay. | U *pokladny* je fronta. | There is a queue at the checkout.
zboží | Všechny věci, které obchod prodává. | Everything a shop has for sale. | Toto *zboží* je ve slevě. | These goods are reduced.
seznam | Papír, kde mám věci napsané pod sebou. | A written set of items, one under another. | Mám *seznam* na nákup. | I have a shopping list.
zákazník | Člověk, který v obchodě nakupuje. | A person who buys in a shop. | *Zákazník* platí kartou. | The customer is paying by card.
prodavač | Člověk, který v obchodě prodává. | A person who works in a shop and serves people. | *Prodavač* mi pomohl. | The shop assistant helped me.
košile | Oblečení s knoflíky a límcem, muži ho nosí do práce. | A top with buttons and a collar. | Mám bílou *košili*. | I have a white shirt.
oblek | Sako a kalhoty ze stejné látky. | A jacket and trousers made to match. | Na svatbu si vezmu *oblek*. | I'll wear a suit to the wedding.
kabinka | Malá místnost v obchodě, kde si zkouším oblečení. | A small room in a shop where you try clothes on. | Kde je *kabinka*? | Where is the fitting room?
velikost | Jak velké je oblečení nebo bota: S, M, L. | How big clothes or shoes are: S, M, L. | Jakou máte *velikost*? | What size are you?
sleva | Zboží stojí méně než normálně. | A lower price than usual. | Dnes je *sleva* dvacet procent. | Today there is twenty per cent off.
výprodej | Obchod prodává hodně věcí levněji, často na konci sezóny. | A time when a shop sells lots of things cheaply. | V lednu je *výprodej*. | In January there is a sale.
heslo | Tajné slovo pro účet na internetu. | A secret word for an online account. | Zapomněl jsem *heslo*. | I forgot my password.
účet | Peníze v bance, nebo papír s cenou v restauraci. | Money kept in a bank, or the paper with the price in a restaurant. | *Účet*, prosím! | The bill, please!
peněženka | Malá věc na peníze a karty. | A small holder for money and cards. | Ztratil jsem *peněženku*. | I lost my wallet.
přihlásit se | Napsat jméno a heslo a vstoupit do účtu. | To type your name and password to get into an account. | Musím *se přihlásit*. | I have to log in.
odhlásit se | Odejít z účtu na internetu, když končím. | To leave an online account when you finish. | Nezapomeň *se odhlásit*. | Don't forget to log out.
hračkářství | Obchod, kde se prodávají hračky. | A shop that sells toys. | Jdeme do *hračkářství*. | We're going to the toy shop.
čepice | Věc na hlavu, nosíme ji v zimě. | A soft thing you wear on your head in cold weather. | V zimě nosím *čepici*. | In winter I wear a hat.
oblečení | Všechno, co nosíme na těle: trička, kalhoty, svetry. | Everything you wear on your body. | Kupuju nové *oblečení*. | I'm buying new clothes.
levnější | Stojí méně peněz než něco jiného. | Costing less money than something else. | Tahle bunda je *levnější*. | This jacket is cheaper.
jídelní lístek | Papír v restauraci, kde jsou napsaná jídla a ceny. | The list of dishes and prices in a restaurant. | Můžu dostat *jídelní lístek*? | Can I have the menu?
nápojový lístek | Papír v restauraci, kde jsou napsané nápoje. | The list of drinks in a restaurant or bar. | Na *nápojovém lístku* je pivo i víno. | There's beer and wine on the drinks menu.
lžíce | Tím jíme polévku. | What you eat soup with. | Potřebuju *lžíci* na polévku. | I need a spoon for the soup.
sklenice | Z toho pijeme vodu nebo džus. | A glass container for drinking from. | Dám si *sklenici* vody. | I'll have a glass of water.
láhev | Nádoba s úzkým krkem na víno nebo vodu. | A tall container with a narrow neck for drinks. | Koupil jsem *láhev* vína. | I bought a bottle of wine.
plechovka | Kovová nádoba na pití nebo jídlo, třeba na pivo. | A small metal container for drinks or food. | V lednici je *plechovka* coly. | There's a can of cola in the fridge.
krajíc chleba | Jeden plátek, který ukrojím z chleba. | One piece cut from a loaf. | K polévce si dám *krajíc chleba*. | I'll have a slice of bread with the soup.
kousek | Malá část něčeho. | A small part of something. | Dáš si *kousek* dortu? | Will you have a piece of cake?
sůl | Bílé koření, dělá jídlo slané. | The white seasoning that makes food salty. | Podej mi *sůl*, prosím. | Pass me the salt, please.
vejce | Dává ho slepice, často ho jíme k snídani. | What a hen lays; often eaten for breakfast. | K snídani mám *vejce*. | I have an egg for breakfast.
cibule | Zelenina, při jejímž krájení pláčeme. | A vegetable that makes you cry when you cut it. | Do polévky dám *cibuli*. | I'll put onion in the soup.
okurka | Dlouhá zelená zelenina, dáváme ji do salátu. | A long green vegetable used in salads. | Kupuju *okurku* a rajčata. | I'm buying a cucumber and tomatoes.
tvaroh | Bílý měkký mléčný výrobek, dáváme ho do koláčů. | A soft white dairy product, used in cakes. | Babička peče koláč s *tvarohem*. | Grandma bakes a cake with curd cheese.
hořký | Chuť jako černá káva bez cukru. | The taste of black coffee without sugar. | Ta káva je *hořká*. | This coffee is bitter.
horký | Má vysokou teplotu, může pálit. | Very warm; it can burn you. | Pozor, čaj je *horký*! | Careful, the tea is hot!
slaný | Má v sobě hodně soli. | Tasting of salt. | Ta polévka je moc *slaná*. | The soup is too salty.
sladký | Má v sobě cukr, jako čokoláda. | Tasting of sugar, like chocolate. | Mám rád *sladké* jídlo. | I like sweet food.
hlad | Pocit, když chci jíst. | The feeling that you want to eat. | Mám velký *hlad*. | I'm very hungry.
žízeň | Pocit, když chci pít. | The feeling that you want to drink. | Mám *žízeň*. | I'm thirsty.
ochutnat | Dát si trochu, abych věděl, jakou to má chuť. | To try a little to find out how it tastes. | Můžu *ochutnat* tu polévku? | Can I taste the soup?
řízek | Maso ve strouhance, smažené na pánvi. | Meat in breadcrumbs, fried in a pan. | K obědu je *řízek* s bramborem. | For lunch there's schnitzel with potatoes.
kaše | Měkké jídlo, třeba z brambor nebo z ovesných vloček. | Soft, mashed food, made of potatoes or oats. | Děti jedí *kaši*. | The children are eating porridge.
letiště | Místo, odkud létají letadla. | The place where planes take off and land. | Jedu na *letiště*. | I'm going to the airport.
nemocnice | Budova, kde leží nemocní lidé a pracují lékaři. | A building where sick people are treated. | Babička je v *nemocnici*. | Grandma is in hospital.
divadlo | Budova, kde herci hrají pro diváky. | A building where actors perform plays. | Večer jdeme do *divadla*. | In the evening we're going to the theatre.
zastávka | Místo, kde zastavuje autobus nebo tramvaj. | The place where a bus or tram stops. | Čekám na *zastávce*. | I'm waiting at the stop.
nádraží | Místo, odkud jezdí vlaky. | The place where trains arrive and leave. | Sejdeme se na *nádraží*. | Let's meet at the station.
rovně | Pořád dopředu, ne doleva ani doprava. | Forward, without turning. | Jděte *rovně* a pak doleva. | Go straight on and then left.
daleko | Není to blízko, musím jít dlouho. | At a long distance. | Škola je *daleko*. | The school is far away.
blízko | Není to daleko, je to hned tady. | At a short distance. | Bydlím *blízko* centra. | I live near the centre.
hřiště | Místo venku, kde si děti hrají nebo kde se hraje fotbal. | An outdoor place for games or sport. | Děti jsou na *hřišti*. | The children are at the playground.
posilovna | Místo, kde cvičím a zvedám činky. | A place where you work out with weights. | Chodím do *posilovny*. | I go to the gym.
výtah | Malá kabina, která v domě jezdí nahoru a dolů. | A small cabin that takes you up and down the floors. | *Výtah* nejede, jdeme pěšky. | The lift isn't working, we'll walk.
vystoupit | Odejít z autobusu, vlaku nebo auta. | To leave a bus, train or car. | Na příští zastávce *vystoupím*. | I'll get off at the next stop.
výlet | Krátká cesta pro radost, třeba na jeden den do hor. | A short journey for fun, often for one day. | V neděli jedeme na *výlet*. | On Sunday we're going on a trip.
dopis | Papír s textem, který pošlu v obálce. | A written message sent in an envelope. | Píšu *dopis* babičce. | I'm writing a letter to grandma.
balík | Krabice, kterou pošlu poštou. | A box sent by post. | Na poště mě čeká *balík*. | A parcel is waiting for me at the post office.
doporučený dopis | Dopis, který musí adresát podepsat, když ho dostane. | A letter the receiver must sign for. | Musím poslat *doporučený dopis*. | I have to send a registered letter.
podací lístek | Papír z pošty, který ukazuje, že jsem něco poslal. | The slip from the post office showing you sent something. | Vyplňte *podací lístek*. | Fill in the posting slip.
schránka | Krabice na dopisy u domu nebo na ulici. | A box for letters at a house or in the street. | Dopis je ve *schránce*. | The letter is in the mailbox.
vyzvednout | Přijít někam a vzít si to, co tam pro mě čeká. | To go somewhere and collect what is waiting for you. | Jdu *vyzvednout* balík. | I'm going to pick up a parcel.
poslat | Udělat, aby dopis nebo zpráva šly k někomu jinému. | To make something go to another person. | *Pošlu* ti zprávu. | I'll send you a message.
občanka | Karta s fotkou, jménem a datem narození. | The card with your photo that shows who you are. | Ukažte mi *občanku*, prosím. | Show me your ID card, please.
účtenka | Malý papír z obchodu s cenou toho, co jsem koupil. | The small paper from a shop showing what you paid. | Máte *účtenku*? | Do you have the receipt?
bankomat | Stroj na ulici, ze kterého beru peníze kartou. | A machine where you take out cash with a card. | Kde je nejbližší *bankomat*? | Where is the nearest cash machine?
vybrat peníze | Vzít peníze z účtu nebo z bankomatu. | To take money out of your account. | Musím *vybrat peníze*. | I have to withdraw money.
vložit peníze | Dát peníze na účet v bance. | To put money into your account. | Chci *vložit peníze* na účet. | I want to put money into my account.
půjčka | Peníze od banky, které musím později vrátit. | Money from a bank that you pay back later. | Vzali jsme si *půjčku* na byt. | We took out a loan for the flat.
měsíční splátka | Část peněz, kterou každý měsíc vracím bance. | The part of a loan you pay back every month. | *Měsíční splátka* je pět tisíc. | The monthly payment is five thousand.
úroková sazba | Kolik procent navíc zaplatím bance za půjčku. | The percentage the bank charges on a loan. | *Úroková sazba* je pět procent. | The interest rate is five per cent.
nabídka | Co mi někdo dává nebo prodává, třeba za dobrou cenu. | Something made available to you, often at a good price. | Banka má dobrou *nabídku*. | The bank has a good offer.
záda | Zadní část těla, od krku dolů. | The back part of the body, from the neck down. | Bolí mě *záda*. | My back hurts.
lékař | Člověk, který léčí nemocné. | A person who treats sick people. | Jdu k *lékaři*. | I'm going to the doctor.
zubař | Lékař, který se stará o zuby. | A doctor who looks after teeth. | Zítra jdu k *zubaři*. | Tomorrow I'm going to the dentist.
zdravotní sestra | Žena, která v nemocnici pomáhá lékaři a pacientům. | A person in a hospital who helps the doctor and the patients. | *Zdravotní sestra* mi dala injekci. | The nurse gave me an injection.
léky | Tablety nebo sirup, které beru, když jsem nemocný. | Pills or syrup you take when you are ill. | Beru *léky* třikrát denně. | I take medicine three times a day.
kapky | Lék, který si dávám po troškách do oka, nosu nebo ucha. | Liquid medicine put in the eye, nose or ear a little at a time. | Potřebuju *kapky* do nosu. | I need nose drops.
injekce | Lék, který dostanu jehlou. | Medicine given with a needle. | Dostal jsem *injekci*. | I got an injection.
sádra | Tvrdý bílý obal na zlomenou ruku nebo nohu. | The hard cover on a broken arm or leg. | Mám nohu v *sádře*. | My leg is in a cast.
kapesník | Papír nebo látka na nos, když mám rýmu. | A piece of paper or cloth for blowing your nose. | Máš *kapesník*? | Do you have a tissue?
objednat se | Domluvit si čas u lékaře nebo u kadeřníka. | To arrange a time to see a doctor or a hairdresser. | Chci *se objednat* k lékaři. | I want to make an appointment with the doctor.
potíž | Něco, co není v pořádku; malý problém. | Something that is not right. | Mám *potíže* se spaním. | I have trouble sleeping.
nemoc | Když tělo není zdravé, třeba chřipka. | When the body is not healthy, such as flu. | Chřipka je častá *nemoc*. | Flu is a common illness.
zdraví | Když člověk není nemocný a cítí se dobře. | The state of being well, not ill. | *Zdraví* je nejdůležitější. | Health is the most important thing.
nemocný | Není zdravý, má třeba chřipku. | Not well; having an illness. | Dnes jsem *nemocný*. | I'm ill today.
soustředit se na | Myslet jen na jednu věc a dávat pozor. | To give all your attention to one thing. | Nemůžu *se soustředit na* práci. | I can't concentrate on work.
bát se | Mít strach z něčeho. | To feel fear about something. | *Bojím se* psů. | I'm afraid of dogs.
smát se | Dělat „ha ha ha“, když je něco legrační. | To make happy sounds when something is funny. | Všichni *se smějí*. | Everyone is laughing.
usmívat se | Mít veselý obličej, ale bez zvuku. | To make a happy face without a sound. | Dítě *se usmívá*. | The child is smiling.
zlobit se na | Být naštvaný na někoho. | To feel cross with someone. | Máma *se zlobí na* mě. | Mum is angry with me.
všimnout si | Najednou něco uvidět nebo zjistit. | To see or realise something. | *Všiml jsem si* nového obrazu. | I noticed the new painting.
vážit si | Mít o někom dobré mínění a mít ho rád. | To think highly of someone. | *Vážím si* svých rodičů. | I respect my parents.
omlouvat se | Říkat „promiň“ nebo „promiňte“. | To say sorry. | *Omlouvám se* za zpoždění. | I apologise for being late.
pamatovat si | Mít něco v hlavě a nezapomenout to. | To keep something in your head. | *Pamatuju si* tvoje jméno. | I remember your name.
zúčastnit se | Být u něčeho a dělat to s ostatními. | To join in an event with others. | *Zúčastním se* závodu. | I'll take part in the race.
vrátit se | Přijít znovu tam, kde jsem už byl. | To come back to where you were. | *Vrátím se* v pět. | I'll be back at five.
setkat se | Vidět se s někým, protože jsme se domluvili. | To see someone as arranged. | *Setkáme se* v kavárně. | We'll meet in the café.
potkat | Náhodou někoho uvidět, třeba na ulici. | To see someone without planning it. | Včera jsem *potkal* učitele. | Yesterday I ran into the teacher.
překvapení | Něco, co nečekám. | Something you did not expect. | To je ale *překvapení*! | What a surprise!
vtip | Krátký příběh, kterému se smějeme. | A short funny story. | Řekni mi *vtip*. | Tell me a joke.
okamžik | Velmi krátký čas. | A very short time. | Počkejte *okamžik*. | Wait a moment.
souhlasit | Mít stejný názor jako někdo jiný. | To have the same opinion as someone else. | *Souhlasím* s tebou. | I agree with you.
rozejít se | Skončit vztah s partnerem. | To end a relationship. | Petr a Jana *se rozešli*. | Petr and Jana broke up.
pokuta | Peníze, které platím, když udělám něco špatně, třeba jedu bez jízdenky. | Money you must pay for breaking a rule. | Dostal jsem *pokutu*. | I got a fine.
ubytování | Místo, kde na cestě spím: hotel, penzion. | A place to stay when travelling. | Hledáme *ubytování* v Brně. | We're looking for accommodation in Brno.
ubytovna | Levné bydlení pro dělníky. | A cheap place to stay for workers. | Bydlí na *ubytovně*. | He lives in a workers' hostel.
kolej | Budova, kde bydlí studenti. | A building where students live. | Bydlím na *koleji*. | I live in a dorm.
stan | Domeček z látky, spíme v něm v kempu. | A cloth shelter you sleep in when camping. | Spíme ve *stanu*. | We sleep in a tent.
loď | Jezdí po vodě, po moři nebo po řece. | It carries people across water. | Jedeme *lodí* na ostrov. | We're going to the island by boat.
moře | Velká slaná voda. | A huge area of salt water. | V létě jedu k *moři*. | In summer I'm going to the seaside.
jízdenka | Papír, který potřebuju do vlaku nebo autobusu. | What you need to ride a bus or train. | Kupuju *jízdenku* do Prahy. | I'm buying a ticket to Prague.
cestující | Člověk, který jede vlakem, autobusem nebo letadlem. | A person travelling on a bus, train or plane. | Všichni *cestující* vystupují. | All the passengers are getting off.
pokladní | Člověk, který sedí u pokladny a bere peníze. | A person who takes the money at a till. | *Pokladní* mi vrátila peníze. | The cashier gave me my change.
studentská sleva | Nižší cena pro studenty. | A lower price for students. | Mám *studentskou slevu*. | I have a student discount.
zpátky | Tam, odkud jsem přišel. | To where you came from. | Jedu *zpátky* domů. | I'm going back home.
jednolůžkový pokoj | Pokoj v hotelu s jednou postelí. | A hotel room with one bed. | Chci *jednolůžkový pokoj*. | I'd like a single room.
dvoulůžkový pokoj | Pokoj v hotelu pro dva lidi. | A hotel room for two people. | Máte volný *dvoulůžkový pokoj*? | Do you have a double room free?
placené parkoviště | Místo pro auta, kde se platí. | A car park where you must pay. | Auto stojí na *placeném parkovišti*. | The car is in a paid car park.
jaro | Roční období po zimě, kdy kvetou květiny. | The season after winter, when flowers come out. | Na *jaře* je hezky. | It's nice in spring.
podzim | Roční období po létě, kdy padá listí. | The season after summer, when leaves fall. | Na *podzim* často prší. | It often rains in autumn.
počasí | Jestli je venku slunce, déšť, teplo nebo zima. | Whether it is sunny, rainy, warm or cold outside. | Jaké bude zítra *počasí*? | What will the weather be like tomorrow?
bouřka | Silný déšť s blesky a hromem. | Heavy rain with lightning and thunder. | V noci byla *bouřka*. | There was a storm in the night.
blesk | Světlo na obloze při bouřce. | A flash of light in the sky during a storm. | Viděl jsem *blesk*. | I saw lightning.
hrom | Velký zvuk při bouřce. | The loud noise during a storm. | Pes se bojí *hromu*. | The dog is afraid of thunder.
deštník | Věc, která mě chrání před deštěm. | What you hold over your head in the rain. | Vezmi si *deštník*. | Take an umbrella.
vrtulník | Létá, nemá křídla, ale nahoře má velkou vrtuli. | An aircraft with a big rotor on top instead of wings. | Nad městem letí *vrtulník*. | A helicopter is flying over the town.
slunce | Žlutá hvězda na obloze, dává světlo a teplo. | The star in the sky that gives light and warmth. | Na obloze je *slunce*. | The sun is in the sky.
déšť | Voda, která padá z mraků. | Water falling from the clouds. | Nemám rád *déšť*. | I don't like rain.
sníh | Je bílý a studený, padá v zimě. | White and cold; it falls in winter. | Děti si hrají ve *sněhu*. | The children are playing in the snow.
vítr | Vzduch, který se pohybuje. | Moving air. | Venku je silný *vítr*. | There's a strong wind outside.
mlha | Bílý vzduch, přes který nic nevidím. | Thick white air you cannot see through. | Ráno je *mlha*. | It's foggy in the morning.
jasno | Na obloze nejsou mraky. | There are no clouds in the sky. | Dnes je *jasno*. | It's clear today.
polojasno | Trochu slunce, trochu mraků. | Some sun, some clouds. | Zítra bude *polojasno*. | Tomorrow it'll be partly cloudy.
zataženo | Obloha je celá šedá a plná mraků. | The sky is grey and full of clouds. | Celý den je *zataženo*. | It's overcast all day.
Prší. | Z mraků teď padá voda. | Water is falling from the sky right now. | Vezmi si deštník, *prší*. | Take an umbrella, it's raining.
Sněží. | Z mraků teď padá sníh. | Snow is falling right now. | V horách *sněží*. | It's snowing in the mountains.
Svítí slunce. | Je hezky, světlo a teplo. | It is bright and sunny. | *Svítí slunce*, jdeme ven. | The sun is shining, let's go out.
Fouká vítr. | Venku se hýbe vzduch. | The air outside is moving. | *Fouká vítr*, vezmi si bundu. | It's windy, take a jacket.
Je horko. | Je velmi teplo, třeba třicet stupňů. | The temperature is very high. | V létě *je horko*. | In summer it's hot.
Je zima. | Je studeno, potřebuju bundu. | The temperature is low. | V lednu *je zima*. | In January it's cold.
nástupiště | Místo na nádraží, kde nastupujeme do vlaku. | The place at a station where you get on the train. | Vlak stojí na *nástupišti* tři. | The train is at platform three.
zpoždění | Když vlak nebo autobus přijede později. | When a train or bus comes later than planned. | Vlak má *zpoždění*. | The train is delayed.
přestoupit | Vystoupit z jednoho vlaku a nastoupit do jiného. | To leave one train or tram and take another. | V Brně musím *přestoupit*. | I have to change in Brno.
nastoupit | Vejít do autobusu, vlaku nebo tramvaje. | To get into a bus, train or tram. | *Nastupte*, prosím. | Please get on.
jízdní řád | Tabulka, kdy jezdí vlaky a autobusy. | The table showing when trains and buses go. | Podívej se do *jízdního řádu*. | Look at the timetable.
průvodčí | Člověk ve vlaku, který kontroluje jízdenky. | The person on a train who checks tickets. | *Průvodčí* kontroluje jízdenky. | The conductor is checking tickets.
ubytovat se | Přijet do hotelu a dostat pokoj. | To arrive at a hotel and get your room. | *Ubytujeme se* ve dvě. | We'll check in at two.
rezervace | Když si předem domluvím pokoj nebo stůl. | Arranging a room or a table in advance. | Mám *rezervaci* na jméno Mishov. | I have a booking under the name Mishov.
kufr | Velká taška na kolečkách na cesty. | A big case for clothes when you travel. | Můj *kufr* je těžký. | My suitcase is heavy.
batoh | Taška, kterou nosím na zádech. | A bag you carry on your back. | Mám v *batohu* vodu. | I have water in my backpack.
cizinec | Člověk z jiné země. | A person from another country. | Jsem tady *cizinec*. | I'm a foreigner here.
zavazadlo | Kufr nebo taška, kterou mám na cestě. | A bag or case you take on a journey. | Kde si můžu vyzvednout *zavazadlo*? | Where can I collect my luggage?
oslava | Večírek, když má někdo narozeniny nebo svátek. | A party for a birthday or a special day. | V sobotu je *oslava*. | There's a party on Saturday.
návštěva | Když jdu k někomu domů, nebo když někdo přijde ke mně. | Going to see someone at home, or the guests who come. | Zítra máme *návštěvu*. | Tomorrow we have visitors.
pozvánka | Papír nebo zpráva: „Přijď na oslavu!“ | A message asking you to come to an event. | Dostal jsem *pozvánku* na svatbu. | I got an invitation to a wedding.
host | Člověk, který k nám přijde na návštěvu. | A person who comes to visit. | Dnes máme *hosty*. | We have guests today.
dárek | Věc, kterou dávám k narozeninám nebo na Vánoce. | Something you give for a birthday or Christmas. | Koupil jsem mámě *dárek*. | I bought mum a present.
chlebíček | Malý kousek chleba se salámem, vajíčkem a sýrem. | A small piece of bread with ham, egg and cheese on top. | Na oslavě jsou *chlebíčky*. | There are open sandwiches at the party.
svíčka | Hoří a dává světlo, dáváme ji na dort. | A stick of wax that burns and gives light. | Na dortu je třicet *svíček*. | There are thirty candles on the cake.
děkovat | Říct někomu „děkuju“, protože mi pomohl nebo mi něco dal. | To tell someone you are grateful for their help or a present. | *Děkuju* ti za dárek! | Thank you for the present!
gratulovat | Říct někomu „Všechno nejlepší!“ nebo „Dobrá práce!“. | To say happy birthday or well done. | *Gratuluju* ti k narozeninám! | Happy birthday to you!
Všechno nejlepší! | Říkáme to k narozeninám. | What you say on someone's birthday. | *Všechno nejlepší*, Jano! | Happy birthday, Jana!
Na zdraví! | Říkáme to, když spolu pijeme. | What you say when you raise a glass. | Tak *na zdraví*! | Well, cheers!
pocitová teplota | Teplota, kterou cítím na těle, ne ta na teploměru. | The temperature you feel, which can differ from the thermometer. | Je minus pět, ale *pocitová teplota* je minus dvanáct. | It is minus five, but it feels like minus twelve.
záloha | Část peněz, kterou platím předem. | Part of the price paid in advance. | Zaplatil jsem *zálohu* za pokoj. | I paid a deposit for the room.
doplatit | Zaplatit zbytek ceny. | To pay what is still owed. | Zbytek *doplatím* v hotelu. | I will pay the rest at the hotel.
zarezervovat | Domluvit si předem pokoj, stůl nebo lístek. | To arrange a room, table or ticket in advance. | Chci si *zarezervovat* pokoj na dva dny. | I want to book a room for two days.
plná penze | Hotel dává snídani, oběd i večeři. | The hotel gives breakfast, lunch and dinner. | Máme *plnou penzi*. | We have full board.
výhled | To, co vidím z okna nebo z místa. | What you can see from a place. | Pokoj má *výhled* na moře. | The room has a view of the sea.
výhodný | Dobrý za málo peněz. | Good for the price; worth it. | To je *výhodná* nabídka. | That is a good-value offer.
ušetřit | Nevydat peníze a nechat si je. | To keep money instead of spending it. | Chci *ušetřit* na dovolenou. | I want to save for a holiday.
skandál | Událost, o které všichni mluví, protože je špatná. | A bad event everyone talks about. | Noviny píšou o *skandálu*. | The papers write about a scandal.
aféra | Politický nebo veřejný skandál. | A public scandal, often political. | Ministr měl *aféru*. | The minister had an affair (scandal).
migrant | Člověk, který se stěhuje do jiné země. | A person who moves to another country. | Mluvíme o *migrantech*. | We are talking about migrants.
přicházet | Opakovaně přijít pěšky. | To arrive on foot, again and again. | Každý den *přicházím* do školy v sedm. | I arrive at school at seven every day.
přijíždět | Opakovaně přijet dopravou. | To arrive by vehicle, again and again. | Vlak *přijíždí* v pět. | The train arrives at five.
projít | Jít skrz něco, třeba tunel nebo les. | To walk through something, such as a tunnel. | *Projdeme* parkem. | We will walk through the park.
obejít | Jít kolem překážky, třeba kolem kaluže. | To walk around an obstacle, such as a puddle. | *Obejdu* kaluž. | I will walk around the puddle.
vejít | Jít dovnitř, třeba do domu nebo do dveří. | To walk into a place. | *Vejděte* dovnitř, prosím. | Please come in.
vyjít | Jít ven z místa. Taky jít nahoru. | To walk out of a place. Also to go up. | *Vyšel* z domu v sedm. | He left the house at seven.
dojít | Jít až do cíle. | To walk until you arrive at the goal. | Do školy *dojdu* za deset minut. | I will get to school in ten minutes.
sejít se | Dvě nebo více osob přijdou na stejné místo. | Two or more people come to the same place. | *Sejdeme se* před kinem. | We will meet in front of the cinema.
sjet | Jet dolů, třeba z kopce. | To drive down, for example down a hill. | Auto *sjelo* z kopce. | The car went down the hill.
zahnout | Jít nebo jet doprava nebo doleva, ne rovně. | To go right or left, not straight on. | Na náměstí *zahnu* doprava. | At the square I will turn right.
omylem | Když uděláme něco, co nebyl plán. | When we do something we did not plan to do. | *Omylem* jsem rozbil skleničku. | I broke a glass by mistake.
hranice | Místo, kde končí jeden stát a začíná druhý. | The place where one country ends and another begins. | Vlak přejíždí *hranici*. | The train is crossing the border.
eskalátor | Schody, které jedou nahoru nebo dolů. | Stairs that move up or down. | V metru jedeme po *eskalátoru*. | In the underground we go on the escalator.
sál | Velká místnost, třeba v kině nebo v divadle. | A big room, for example in a cinema or theatre. | Vcházím do *sálu* a hledám svoje místo. | I enter the hall and look for my seat.
`;
const STUDY = {};
for (const l of STUDY_SRC.trim().split('\n')) { const [k, cz, en, ex, exEn] = l.split(' | '); STUDY[k] = { cz, en, ex, exEn }; }

// ---------- how the cases change ----------
// Genders as in class: Mž = masculine alive, Mn = masculine not alive, F = feminine, Neu = neuter
const GENDERS = [['Mž', 'masculine, alive (people, animals)'], ['Mn', 'masculine, not alive (things)'], ['F', 'feminine'], ['Neu', 'neuter']];
const CZ_CASE = ['nominativ', 'genitiv', 'dativ', 'akuzativ', 'vokativ', 'lokál', 'instrumentál'];
// Demonstrative + numbers. Cases 1–7; "—" = not used
const DEM = {
  sg: { Mž: ['ten jeden', 'toho jednoho', 'tomu jednomu', 'toho jednoho', '—', 'tom jednom', 'tím jedním'],
        Mn: ['ten jeden', 'toho jednoho', 'tomu jednomu', 'ten jeden', '—', 'tom jednom', 'tím jedním'],
        F: ['ta jedna', 'té jedné', 'té jedné', 'tu jednu', '—', 'té jedné', 'tou jednou'],
        Neu: ['to jedno', 'toho jednoho', 'tomu jednomu', 'to jedno', '—', 'tom jednom', 'tím jedním'] },
  pl: {}
};
{ const rest = ['těch dvou tří/třech čtyř/čtyřech', 'těm dvěma třem čtyřem', null, '—', 'těch dvou třech čtyřech', 'těmi dvěma třemi čtyřmi'];
  const nom = { Mž: 'ti dva tři čtyři', Mn: 'ty dva tři čtyři', F: 'ty dvě tři čtyři', Neu: 'ta dvě tři čtyři' };
  const acc = { Mž: 'ty dva tři čtyři', Mn: 'ty dva tři čtyři', F: 'ty dvě tři čtyři', Neu: 'ta dvě tři čtyři' };
  for (const g in nom) DEM.pl[g] = [nom[g], rest[0], rest[1], acc[g], rest[3], rest[4], rest[5]]; }
// Possessives: můj tvůj jeho její náš váš jejich, cases 1–7
const POSS_T = { sg: {}, pl: {} };
{ const m = ['můj tvůj jeho její náš váš jejich', 'mého tvého jeho jejího našeho vašeho jejich', 'mému tvému jeho jejímu našemu vašemu jejich', 'mého tvého jeho jejího našeho vašeho jejich', 'můj tvůj jeho její náš váš jejich', 'mém tvém jeho jejím našem vašem jejich', 'mým tvým jeho jejím naším vaším jejich'];
  const n = 'moje/mé tvoje/tvé jeho její naše vaše jejich', fNom = 'moje/má tvoje/tvá jeho její naše vaše jejich', fObl = 'mé/mojí tvé/tvojí jeho její naší vaší jejich';
  POSS_T.sg.Mž = m;
  POSS_T.sg.Mn = m.map((x, i) => i === 3 ? m[0] : x);
  POSS_T.sg.Neu = m.map((x, i) => [0, 3, 4].includes(i) ? n : x);
  POSS_T.sg.F = [fNom, fObl, fObl, 'moji/mou tvoji/tvou jeho její naši vaši jejich', fNom, fObl, 'mou/mojí tvou/tvojí jeho její naší vaší jejich'];
  const gen = 'mých tvých jeho jejích našich vašich jejich', dat = 'mým tvým jeho jejím našim vašim jejich', ins = 'mými tvými jeho jejími našimi vašimi jejich';
  const pNom = { Mž: 'moji/mí tvoji/tví jeho její naši vaši jejich', Mn: n, F: n, Neu: fNom }, pAcc = { Mž: n, Mn: n, F: n, Neu: fNom };
  for (const g in pNom) POSS_T.pl[g] = [pNom[g], gen, dat, pAcc[g], pNom[g], gen, ins]; }
// Adjectives: český (hard) and moderní (soft), built from the endings in cases.js
const ADJ_G = { Mž: 'Ma', Mn: 'Mi', F: 'F', Neu: 'N' };
const adjT = (g, num, i) => [['česk', adjForm('česk', ADJ_G[g], 1, num, i, 'čeští')], ['modern', adjForm('modern', ADJ_G[g], 0, num, i)]];
// Model nouns: [stem for the highlight, singular 1–7, plural 1–7]
const MODEL_NOUNS = {
  Mž: [['student', 'student studenta studentovi/studentu studenta studente studentovi/studentu studentem', 'studenti studentů studentům studenty studenti studentech studenty'],
       ['muž', 'muž muže mužovi/muži muže muži mužovi/muži mužem', 'muži mužů mužům muže muži mužích muži'],
       ['učitel', 'učitel učitele učiteli/učitelovi učitele učiteli učiteli/učitelovi učitelem', 'učitelé učitelů učitelům učitele učitelé učitelích učiteli']],
  Mn: [['sešit', 'sešit sešitu sešitu sešit sešite sešitě/sešitu sešitem', 'sešity sešitů sešitům sešity sešity sešitech sešity'],
       ['sýr', 'sýr sýra sýru sýr sýre sýru sýrem', 'sýry sýrů sýrům sýry sýry sýrech sýry'],
       ['pokoj', 'pokoj pokoje pokoji pokoj pokoji pokoji pokojem', 'pokoje pokojů pokojům pokoje pokoje pokojích pokoji']],
  F: [['žen', 'žena ženy ženě ženu ženo ženě ženou', 'ženy žen ženám ženy ženy ženách ženami'],
      ['židl', 'židle židle židli židli židle židli židlí', 'židle židlí židlím židle židle židlích židlemi'],
      ['skřín', 'skříň skříně skříni skříň skříni skříni skříní', 'skříně skříní skříním skříně skříně skříních skříněmi'],
      ['místnost', 'místnost místnosti místnosti místnost místnosti místnosti místností', 'místnosti místností místnostem místnosti místnosti místnostech místnostmi']],
  Neu: [['měst', 'město města městu město město městě městem', 'města měst městům města města městech městy'],
        ['moř', 'moře moře moři moře moře moři mořem', 'moře moří mořím moře moře mořích moři'],
        ['náměst', 'náměstí náměstí náměstí náměstí náměstí náměstí náměstím', 'náměstí náměstí náměstím náměstí náměstí náměstích náměstími']]
};
// Personal pronouns: rows [label, já, ty, on/ono, ona, my, vy, oni]; "x" = no such form
const PRON_T = {
  1: { rows: [['tvar', 'já', 'ty', 'on / ono', 'ona', 'my', 'vy', 'oni']] },
  2: { rows: [['krátká', 'mě', 'tě', 'ho', 'jí', 'nás', 'vás', 'jich'], ['dlouhá', '(mne)', 'tebe', 'jeho (jej)', 'x', 'x', 'x', 'x'], ['předložka + zájmeno', 'ode* mě (mne)', 'od tebe', 'od něho/něj (Mž, Mn); od něj (Neu)', 'od ní', 'od nás', 'od vás', 'od nich']],
       note: '* od + já → ode mě, bez + já → beze mě' },
  3: { rows: [['krátká', 'mi', 'ti', 'mu', 'jí', 'nám', 'vám', 'jim'], ['dlouhá', 'mně', 'tobě', 'jemu', 'x', 'x', 'x', 'x'], ['předložka + zájmeno', 'ke* mně', 'k tobě', 'k němu', 'k ní', 'k nám', 'k vám', 'k nim']],
       note: '* k + já → ke mně. The long form is for stress: Mně to nechutná, ale tobě ano.' },
  4: { rows: [['krátká', 'mě', 'tě', 'ho', 'ji', 'nás', 'vás', 'je'], ['dlouhá', '(mne)', 'tebe', 'jeho (jej)', 'x', 'x', 'x', 'x'], ['předložka + zájmeno', 'pro mě (mne)', 'pro tebe', 'pro něho/něj (Mž); pro něj (Mn, Neu)', 'pro ni', 'pro nás', 'pro vás', 'pro ně']],
       note: 'přes + já → přese mě. Ji (accusative) and jí (genitive, dative) are different words.' },
  5: { rows: [['oslovení', 'x', 'ty', 'x', 'x', 'x', 'vy', 'x']], note: 'Only ty and vy can be called: Hej, ty! Vy tam!' },
  6: { rows: [['předložka + zájmeno', 'o mně', 'o tobě', 'o něm', 'o ní', 'o nás', 'o vás', 'o nich']], note: 'The locative is always after a preposition, so there is no short or long form.' },
  7: { rows: [['bez předložky', 'mnou', 'tebou', 'jím', 'jí', 'námi', 'vámi', 'jimi'], ['předložka + zájmeno', 'se* mnou', 's tebou', 's ním', 's ní', 's námi', 's vámi', 's nimi']],
       note: '* s + já → se mnou, před + já → přede mnou' },
};
// When to use each case: [heading, [example with *case word*, translation]…]
const CASE_USES = {
1: [['The subject of the sentence. Kdo? Co?', [['*Student* čeká na tramvaj.', 'The student is waiting for the tram.'], ['*Moje sestra* pracuje v bance.', 'My sister works in a bank.'], ['Kdo je to? To je *Tereza*.', 'Who is it? It is Tereza.']]],
  ['After to je and to jsou', [['To je *můj bratr*.', 'This is my brother.'], ['To jsou *moje kamarádky*.', 'These are my friends.']]],
  ['After být, for jobs and descriptions', [['Jsem *doktor*.', 'I am a doctor.'], ['Petr je *učitel*.', 'Petr is a teacher.']]],
  ['Líbí se mi, chutná mi: the thing you like is the subject', [['Líbí se mi *ta modrá košile*.', 'I like that blue shirt.'], ['Chutná mi *česká polévka*.', 'I like Czech soup.']]]],
2: [['Koho? Čeho? The question for the genitive', [['Koho se ptáš? Ptám se *Katky*.', 'Whom are you asking? I am asking Katka.'], ['Blízko čeho bydlíš? Bydlím blízko *parku*.', 'What do you live near? I live near the park.']]],
  ['Verb + genitive: bát se, účastnit se, ptát se, všimnout si', [['Bojím se *zkoušky*.', 'I am afraid of the exam.'], ['Ptají se *Šimona*.', 'They are asking Šimon.'], ['Zúčastním se *závodu*.', 'I will take part in the race.']]],
  ['Mít radost z…, mít strach z…', [['Z čeho máš strach? Mám strach ze *psů*.', 'What are you afraid of? I am afraid of dogs.'], ['Máme radost ze *syna* a *dcery*.', 'We are happy about our son and daughter.']]],
  ['Belonging: the English "of" or \'s', [['To je auto *mého bratra*.', 'This is my brother\'s car.'], ['Kde je klíč od *bytu*?', 'Where is the key to the flat?']]],
  ['Amounts: hodně, málo, kilo, pět and more', [['Mám pět *sester*.', 'I have five sisters.'], ['Koupil jsem kilo *jablek*.', 'I bought a kilo of apples.'], ['Máme málo *času*.', 'We have little time.']]],
  ['do: to, into', [['Jdu do *obchodu*.', 'I am going to the shop.'], ['V neděli večer jdeme do *divadla*.', 'On Sunday evening we are going to the theatre.'], ['A: Kam spěcháte? B: Spěcháme do *školy*.', 'A: Where are you rushing to? B: We are rushing to school.']]],
  ['z / ze: from, out of', [['Ze *supermarketu* jdu do *banky*.', 'From the supermarket I am going to the bank.'], ['A: Odkud jedeš, Matěji? B: Jedu z *bazénu*.', 'A: Where are you coming from, Matěj? B: From the pool.'], ['Jsem z *České republiky*.', 'I am from the Czech Republic.']]],
  ['u: at, near, at someone\'s place', [['Jakub stojí u *domu*.', 'Jakub is standing by the house.'], ['Zastávka je hned u *drogerie*.', 'The stop is right by the chemist\'s.'], ['A: Kde je Tereza? B: Tereza je dnes u *doktora*.', 'A: Where is Tereza? B: Tereza is at the doctor\'s today.']]],
  ['od: from (a person or the outside of a place), since', [['Jdu od *hotelu*.', 'I am walking from the hotel.'], ['Autobus číslo 137 jede od *knihovny*.', 'Bus number 137 goes from the library.'], ['Tereza jde od *doktora*.', 'Tereza is coming from the doctor\'s.']]],
  ['bez, vedle, blízko, kolem, kromě, během', [['Piju kávu bez *cukru*.', 'I drink coffee without sugar.'], ['Sedím vedle *okna*.', 'I am sitting next to the window.'], ['Během *dne* pracuju.', 'During the day I work.']]]],
3: [['Komu? Čemu? The person who receives', [['Dám ten dárek *bratrovi*.', 'I will give the present to my brother.'], ['Píšu *mamince*.', 'I am writing to my mum.']]],
  ['Verb + dative: pomáhat, volat, rozumět, děkovat, věřit', [['Pomáhám *sestře*.', 'I am helping my sister.'], ['Rozumím *učitelce*.', 'I understand the teacher.'], ['Děkuju *vám*.', 'Thank you.']]],
  ['Likes and feelings: líbí se, chutná, je mi…', [['Ten film se líbí *Petrovi*.', 'Petr likes the film.'], ['Je *mi* zima.', 'I am cold.']]],
  ['Age', [['Je *mu* čtrnáct let.', 'He is fourteen.'], ['*Babičce* je osmdesát let.', 'Grandma is eighty.']]],
  ['k / ke: to, towards (often to a person)', [['Jdu k *doktorovi*.', 'I am going to the doctor\'s.'], ['Zítra jedu k *rodičům*.', 'Tomorrow I am going to my parents\'.']]],
  ['kvůli, díky, naproti, proti', [['Nejdu ven kvůli *dešti*.', 'I am not going out because of the rain.'], ['Díky *tobě* to umím.', 'Thanks to you I can do it.'], ['Banka je naproti *nádraží*.', 'The bank is opposite the station.']]]],
4: [['Koho? Co? The direct object', [['Vidím *školu*.', 'I see the school.'], ['Mám *nové auto*.', 'I have a new car.'], ['Znám *tvého bratra*.', 'I know your brother.']]],
  ['na: where to?', [['Jdu na *koncert*.', 'I am going to a concert.'], ['O víkendu jedeme na *hory*.', 'At the weekend we are going to the mountains.']]],
  ['Days with v', [['V *pátek* jdu do kina.', 'On Friday I am going to the cinema.'], ['V *neděli* odpočívám.', 'On Sunday I rest.']]],
  ['Verbs with a preposition: čekat na, dívat se na, starat se o, zajímat se o', [['Čekám na *autobus*.', 'I am waiting for the bus.'], ['Dívám se na *film*.', 'I am watching a film.'], ['Starám se o *psa*.', 'I look after the dog.']]],
  ['pro, přes, za', [['Ten dárek je pro *maminku*.', 'The present is for mum.'], ['Jdu přes *most*.', 'I am walking across the bridge.'], ['Přijdu za *hodinu*.', 'I will come in an hour.']]]],
5: [['Calling or greeting someone', [['Ahoj, *Jano*!', 'Hi, Jana!'], ['*Petře*, pojď sem!', 'Petr, come here!'], ['Dobrý den, *pane doktore*!', 'Good morning, doctor!']]],
  ['The start of a letter or a message', [['Milá *Lucie*, …', 'Dear Lucie, …'], ['Milý *Ivane*, …', 'Dear Ivan, …']]],
  ['More people: the same as the nominative plural', [['*Kolegové*, kdy přijdete?', 'Colleagues, when will you come?'], ['Milí *studenti*!', 'Dear students!']]]],
6: [['v / ve: where? in', [['Jsem ve *škole*.', 'I am at school.'], ['Bydlím v *Praze*.', 'I live in Prague.'], ['Pracuju v *bance*.', 'I work in a bank.']]],
  ['na: where? on, at', [['Čekám na *zastávce*.', 'I am waiting at the stop.'], ['Jsme na *nádraží*.', 'We are at the station.'], ['Byl jsem na *koncertě*.', 'I was at a concert.']]],
  ['o: about', [['Mluvíme o *filmu*.', 'We are talking about the film.'], ['Čtu knihu o *Praze*.', 'I am reading a book about Prague.']]],
  ['Months with v', [['V *lednu* je zima.', 'In January it is cold.'], ['V *červenci* jedu k moři.', 'In July I am going to the seaside.']]],
  ['po, při: after, around, during', [['Po *obědě* jdu na procházku.', 'After lunch I go for a walk.'], ['Chodím po *městě*.', 'I walk around the town.'], ['Při *práci* poslouchám hudbu.', 'I listen to music while I work.']]]],
7: [['Kým? Čím? Transport', [['Jedu *vlakem*.', 'I am going by train.'], ['Do práce jezdím *autobusem*.', 'I go to work by bus.']]],
  ['Tools: by means of', [['Píšu *perem*.', 'I am writing with a pen.'], ['Polévku jím *lžící*.', 'I eat soup with a spoon.']]],
  ['s / se: together with', [['Jdu do kina s *kamarádem*.', 'I am going to the cinema with a friend.'], ['Mluvím se *sestrou*.', 'I am talking to my sister.'], ['Piju kávu s *mlékem*.', 'I drink coffee with milk.']]],
  ['Where? před, za, nad, pod, mezi', [['Auto stojí před *domem*.', 'The car is in front of the house.'], ['Kočka spí pod *stolem*.', 'The cat is sleeping under the table.'], ['Sedím mezi *Petrem* a *Janou*.', 'I am sitting between Petr and Jana.']]],
  ['Jobs after být and stát se', [['Chci být *lékařem*.', 'I want to be a doctor.'], ['Bratr se stal *učitelem*.', 'My brother became a teacher.']]],
  ['před: ago', [['Před *rokem* jsem byl v Brně.', 'A year ago I was in Brno.']]]],
};
