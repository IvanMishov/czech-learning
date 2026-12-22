// Practice that goes beyond the class doc, based on Lucie's homework. The weekend test does not use the words and grammar here.
for (const l of `
# Weather @ homework 7. 12.
slunce = sun
déšť = rain
sníh = snow
vítr = wind
mlha = fog
jasno = clear | Je jasno.
polojasno = partly cloudy
zataženo = overcast / cloudy
Prší. = it is raining / it's raining
Sněží. = it is snowing / it's snowing
Svítí slunce. = the sun is shining / it is sunny
Fouká vítr. = the wind is blowing / it is windy
Je horko. = it is hot / it's hot
Je zima. = it is cold / it's cold
# Travelling @ homework 7.–9. 12.
nástupiště = platform
zpoždění = delay
přestoupit = to change / transfer | trains or trams
nastoupit = to get on / board
vystoupit = to get off
jízdní řád = timetable / schedule
průvodčí = conductor / train conductor
ubytovat se = to check in / get accommodation
rezervace = reservation / booking
stan = tent
kufr = suitcase
batoh = backpack / rucksack
cizinec = foreigner
zavazadlo = piece of luggage / luggage
# Parties and visits @ homework 6. 12.
oslava = celebration / party
návštěva = visit
pozvánka = invitation
host = guest
dárek = present / gift
chlebíček = open sandwich
svíčka = candle
gratulovat = to congratulate | + dative
děkovat = to thank | + dative: děkuju vám, děkuju za dárek.
Všechno nejlepší! = happy birthday / all the best
Na zdraví! = cheers
`.split('\n')) {
  if (l.startsWith('# ')) { const [name, dates] = l.slice(2).split(' @ '); WORD_TOPICS.push({ name, dates }); }
  else if (l.includes(' = ')) {
    const [m, note] = l.split(' | '), [cz, en] = m.split(' = ');
    if (!WORDS.some(w => w.cz.includes(cz))) WORDS.push({ cz: [cz, ...(cz.endsWith('.') || cz.endsWith('!') ? [cz.slice(0, -1)] : [])], en: en.split(' / '), note: note || '', topic: WORD_TOPICS.at(-1).name, extra: true });
  }
}
// Same shape as GRAMMAR
const GRAMMAR_EXTRA = [
['Plural people','To jsou moji {studenti}.','student','The usual plural for men is -i: studenti.',['studenty','studentové','studentů'],1],
['Plural people','{Učitelé} mají v prosinci hodně práce.','učitel','People in -tel take -é: učitelé.',null,1],
['Plural people','Naši {kluci} hrají fotbal.','kluk','K softens before -i: kluk, kluci.',['kluki','kluky','kluků'],1],
['Plural people','{Češi} mají rádi pivo.','Čech','Ch softens before -i: Čech, Češi.',null,1],
['Plural people','V hotelu bydlí {cizinci}.','cizinec','The e drops out: cizinec, cizinci.',null,1],
['Plural people','Moji {bratři} bydlí v zahraničí.','bratr','R softens before -i: bratr, bratři.',['bratry','bratri','bratrové'],1],
['Plural people','Moji {synové} chodí do školy.','syn','Short family words often take -ové: synové.',null,1],
['Plural people','{Američané|Američani} často cestují.','Američan','Nationalities in -an take -é, or -i in everyday speech.',null,1],
['Plural people','Naši {přátelé} přijdou v sobotu.','přítel','Irregular: přítel becomes přátelé.',['přítelé','příteli','přátele'],1],
['Plural people','To jsou {dobří} lékaři.','dobrý','Adjectives with men take -í, and r softens: dobří.',['dobré','dobrý','dobrí'],1],
['Plural people','{Ti} novináři mluví česky.','ten','With men in the plural, ten becomes ti.',['Ty','Ta','Ten'],1],
['Plural people','V kanceláři jsou tři {úředníci}.','úředník','K softens before -i: úředník, úředníci.',null,1],
['Quantities','Na parkovišti {je} pět aut.','být, present','From five up, the verb is singular: je pět aut.',['jsou','jsme','jste']],
['Quantities','Na parkovišti {jsou} tři auta.','být, present','With two, three and four the verb is plural: jsou tři auta.',['je','bylo','jste']],
['Quantities','Ve třídě včera {bylo} dvacet studentů.','být, past','From five up, the past takes -lo: bylo.',['byli','byla','byl']],
['Quantities','Ve třídě včera {byli} dva studenti.','být, past','Two men: plural, byli.',null],
['Quantities','Na stole {leželo} několik knih.','ležet, past','After několik, hodně and málo the verb is neuter singular: -lo.',null],
['Quantities','V parku {běhalo} hodně psů.','běhat, past','After hodně the verb is neuter singular: -lo.',null],
['Quantities','Na poště {čeká} málo lidí.','čekat, present','After málo the verb is singular.',['čekají','čekáme','čekat']],
['Quantities','Mám hodně {přátel}.','přítel','After hodně comes the genitive plural. Přítel is irregular: přátel.',null,2],
['Genitive plural','Koupil jsem pět {jablek}.','jablko','Neuter -o drops off and an e slips in: jablek.',['jablka','jablků','jablk'],2],
['Genitive plural','Znám hodně dobrých {restaurací}.','restaurace','Feminine -ce becomes -cí.',null,2],
['Genitive plural','Mám málo {kamarádů}.','kamarád','Masculine nouns take -ů.',null,2],
['Genitive plural','Vážím si našich {učitelek}.','učitelka','The -a drops off and an e slips in: učitelek.',['učitelky','učitelkách','učitelkám'],2],
['Genitive plural','V Praze je mnoho {krásných} mostů.','krásný','Adjectives in the genitive plural end in -ých.',['krásné','krásným','krásní'],2],
['Genitive plural','Je tady šest {hotelů}.','hotel','Masculine nouns take -ů.',null,2],
['Dative pronouns','Zavolám {ti} zítra.','ty','The short dative of ty is ti.',['tě','tebe','tebou'],3],
['Dative pronouns','Jdu k {němu}.','on','After a preposition: němu.',['mu','jemu','něho'],3],
['Dative pronouns','Pomáhám {jí} s úkolem.','ona','The dative of ona is jí.',null,3],
['Dative pronouns','Ta kniha se {mi} líbí.','já','Líbit se takes the dative: mi.',['mě','mně se','mnou'],3],
['Dative pronouns','Děkujeme {vám} za pozvání.','vy','Děkovat takes the dative: vám.',null,3],
['Dative pronouns','Napíšu {jim} e-mail.','oni','The dative of oni is jim.',['nim','je','jich'],3],
['Dative pronouns','V létě pojedeme k {nim} na chalupu.','oni','After a preposition: nim.',null,3],
['Instrumental pronouns','Pojď se {mnou} do kina.','já','The instrumental of já is mnou.',['mě','mně','mi'],7],
['Instrumental pronouns','Chci s {tebou} mluvit.','ty','The instrumental of ty is tebou.',null,7],
['Instrumental pronouns','To je Alena. Dneska s {ní} jdu na tenis.','ona','After a preposition: s ní.',['jí','ji','ni'],7],
['Instrumental pronouns','Znáš Petra? Včera jsem s {ním} pracoval.','on','After a preposition: s ním.',null,7],
['Instrumental pronouns','Stojíme za {vámi}.','vy','The instrumental of vy is vámi.',['vám','vás','vy'],7],
['Instrumental pronouns','Naši sousedi jsou fajn. Často s {nimi} večeříme.','oni','After a preposition: s nimi.',null,7],
['Instrumental pronouns','Pojedete s {námi}?','my','The instrumental of my is námi.',null,7],
['Verb prefixes','Vlak do Brna {odjede} v 10:15 z nástupiště dvě.','odjet, on','Od- means leaving. One departure: odjede.',['přijede','dojede','přejede']],
['Verb prefixes','Babička {přijede} v sobotu k nám.','přijet, ona','Při- means arriving: přijede.',['odjede','přejede','odešla']],
['Verb prefixes','Musíte {přejít} přes most.','jít + across','Pře- means across: přejít.',['odejít','přijít','dojít']],
['Verb prefixes','Letadlo už {odletělo}, nejsme v něm!','odletět, past','Od- means leaving; letadlo is neuter, so -lo.'],
['Verb prefixes','Petr včera {odešel} z práce v pět.','odejít, past','Leaving on foot: odejít, past odešel.'],
['Verb prefixes','Včera jsem {přišel} pozdě domů.','přijít, past, a man','Arriving on foot: přijít, past přišel.'],
['Adjective or adverb','Dneska je mi {smutno}.','smutný / smutno','After "je mi" use the adverb in -o.',['smutný','smutná','smutné']],
['Adjective or adverb','Mluvíš česky moc {dobře}.','dobrý / dobře','How do you speak? A verb takes an adverb: dobře.',['dobrý','dobrá','dobré']],
['Adjective or adverb','To je {rychlé} auto.','rychlý / rychle','Describing a noun takes an adjective: neuter rychlé.',['rychle','rychlý','rychlá']],
['Adjective or adverb','Venku je dnes {ošklivo}.','ošklivý / ošklivo','Weather with "je" takes the adverb: ošklivo.'],
['Adjective or adverb','Cítím se {špatně}.','špatný / špatně','Feeling is a verb, so use the adverb špatně.'],
['Adjective or adverb','Ta polévka je {horká}.','horký / horko','The soup is hot: an adjective, feminine horká.'],
['First, then, finally','{Nejdříve|Nejdřív} zavolám do firmy, potom pojedu na letiště.','first','Nejdříve starts the story; potom continues it.',['Nakonec','Pak','Potom']],
['First, then, finally','Nejdříve nastoupím, pak koupím jízdenku a {nakonec} vystoupím.','finally','Nakonec ends the sequence.'],
];
const ALL_GRAMMAR = GRAMMAR.concat(GRAMMAR_EXTRA);

// More reading and listening, on topics from class
TEXTS.push(
{id:'r-weather',kind:'read',title:'A weather forecast',lines:[['','Dnes ráno bude zataženo a na horách bude sněžit. Odpoledne bude polojasno, teploty budou od dvou do pěti stupňů. Večer bude foukat silný vítr. Zítra přijde bouřka, tak si vezměte deštník. O víkendu už bude hezky: celý den bude svítit slunce, ale v noci bude velká zima.']],q:[['easy','Kde bude dnes ráno sněžit?',['Na horách','V Praze','U moře','Všude'],'"Na horách bude sněžit."'],['easy','Co přijde zítra?',['Bouřka','Sníh','Slunce','Mlha'],'"Zítra přijde bouřka."'],['hard','Kdy bude foukat vítr? Write one word.',{a:['večer','dnes večer']},'"Večer bude foukat silný vítr."'],['hard','Jaké bude počasí v sobotu odpoledne?',['Slunečné','Deštivé','Zataženo','Bude sněžit'],'At the weekend "celý den bude svítit slunce".']]},
{id:'r-party',kind:'read',title:'A birthday invitation',lines:[['','Ahoj Martine, v pátek mi bude třicet let a dělám oslavu. Začínáme v sedm hodin večer u mě doma. Bydlím na Nové ulici 12, naproti poště. Nemusíš nosit jídlo, moje sestra připraví chlebíčky a maminka upeče dort. Můžeš ale přinést něco k pití. Auto nech doma, u domu se nedá parkovat. Nejlepší je tramvaj číslo 5. Napiš mi, jestli přijdeš. Těším se, Eva']],q:[['easy','Proč dělá Eva oslavu?',['Má narozeniny','Má novou práci','Má nový byt','Jsou Vánoce'],'"V pátek mi bude třicet let."'],['easy','Co má Martin přinést?',['Pití','Dort','Chlebíčky','Nic'],'"Můžeš ale přinést něco k pití."'],['hard','Naproti čemu Eva bydlí? Write one word.',{a:['poště','naproti poště']},'Naproti takes the dative: pošta becomes poště.'],['hard','Proč nemá Martin jet autem?',['Není tam místo na parkování','Bude pít pivo','Je to blízko','Tramvaj je zdarma'],'"U domu se nedá parkovat."']]},
{id:'r-mikulas',kind:'read',title:'Saint Nicholas Day',lines:[['','Pátého prosince večer chodí po Česku Mikuláš, anděl a čert. Mikuláš má dlouhé bílé vousy a anděl je celý v bílém. Děti se bojí čerta, protože je černý a má řetěz. Mikuláš se ptá dětí, jestli byly hodné. Hodné děti řeknou básničku a dostanou čokoládu, ovoce nebo ořechy. Zlé děti dostanou brambory nebo uhlí.']],q:[['easy','Kdy chodí Mikuláš?',['5. prosince','24. prosince','6. ledna','15. prosince'],'"Pátého prosince večer."'],['easy','Koho se děti bojí?',['Čerta','Anděla','Mikuláše','Nikoho'],'"Děti se bojí čerta."'],['hard','Co dělají hodné děti, než dostanou čokoládu?',['Řeknou básničku','Zpívají','Jedí brambory','Spí'],'"Hodné děti řeknou básničku."'],['hard','Jaké vousy má Mikuláš? Write one or two words.',{a:['dlouhé bílé','bílé','dlouhé','bílé a dlouhé','dlouhé a bílé']},'"Dlouhé bílé vousy."']]},
{id:'r-flat',kind:'read',title:'A flat for rent',lines:[['','Pronajmu byt 2+1 v Olomouci, 10 minut pěšky od univerzity. Byt je ve třetím patře, výtah není. V kuchyni je nová lednička a sporák. Ložnice je malá, ale obývací pokoj je velký a světlý. Pračka je v koupelně. Nájem je 14 000 Kč za měsíc, voda a elektřina 3 000 Kč. Byt je volný od prvního ledna. Hledáme klidné studenty, kteří nekouří. Volejte po šesté hodině večer.']],q:[['easy','Kde je byt?',['V Olomouci','V Brně','V Praze','V Ostravě'],'"Byt 2+1 v Olomouci."'],['easy','Co v domě není?',['Výtah','Pračka','Lednička','Kuchyně'],'"Výtah není."'],['hard','Kolik stojí všechno dohromady za měsíc?',['17 000 Kč','14 000 Kč','3 000 Kč','11 000 Kč'],'14 000 + 3 000 = 17 000 Kč.'],['hard','Kdy můžete volat?',['V 19:00','V 9:00','V 17:00','Ve 12:00'],'"Volejte po šesté hodině večer", so after 18:00.']]},
{id:'r-recipe',kind:'read',title:'A recipe for potato pancakes',lines:[['','Bramborák je typické české jídlo. Potřebujete půl kila brambor, jedno vejce, trochu mouky, česnek, sůl a pepř. Nejdříve oloupejte brambory a nastrouhejte je. Potom přidejte vejce, mouku, česnek, sůl a pepř a všechno dobře promíchejte. Nakonec smažte malé placky na oleji, pět minut z každé strany. Bramboráky jsou nejlepší, když jsou horké.']],q:[['easy','Kolik brambor potřebujete?',['Půl kila','Kilo','Dvě kila','Pět kil'],'"Půl kila brambor."'],['easy','Co děláte nejdříve?',['Oloupete brambory','Přidáte vejce','Smažíte placky','Přidáte mouku'],'"Nejdříve oloupejte brambory."'],['hard','Na čem bramboráky smažíte? Write one or two words.',{a:['na oleji','oleji']},'Na answering "on what?" takes the locative: olej becomes oleji.'],['hard','Jak dlouho se smaží jeden bramborák?',['10 minut','5 minut','15 minut','2 minuty'],'Five minutes on each of two sides makes ten.']]},
{id:'r-school',kind:'read',title:'A notice from school',lines:[['','Vážení studenti, zítra ve středu bohužel nebude výuka, protože je paní učitelka nemocná. Lekci nahradíme v pátek od 13 hodin v místnosti 204. Domácí úkol pošlete e-mailem do čtvrtka. Kontrolní test bude až příští týden. Kdo v pátek nemůže přijít, ať zavolá na studijní oddělení. Děkujeme, studijní oddělení']],q:[['easy','Proč nebude ve středu výuka?',['Učitelka je nemocná','Je svátek','Je test','Není místnost'],'"Je paní učitelka nemocná."'],['easy','Kdy bude náhradní lekce?',['V pátek','Ve čtvrtek','V pondělí','Ve středu'],'"Lekci nahradíme v pátek."'],['hard','Do kdy musí studenti poslat úkol? Write 1 or 2 words.',{a:['do čtvrtka','čtvrtka','do čtvrtku']},'Do takes the genitive: čtvrtek becomes čtvrtka.'],['hard','Co má udělat student, který v pátek nemá čas?',['Zavolat','Napsat učitelce','Přijít ve středu','Psát test'],'"…ať zavolá na studijní oddělení."']]},
{id:'l-hotel',kind:'listen',title:'At the hotel reception',lines:[['A','Dobrý den, jak vám můžu pomoct?'],['B','Dobrý den, mám u vás rezervaci na jméno Horák.'],['A','Moment, prosím. Ano, jednolůžkový pokoj na tři noci.'],['B','Promiňte, ale já jsem si objednal dvoulůžkový pokoj. Zítra přijede manželka.'],['A','Omlouvám se. Dvoulůžkový pokoj máme volný ve čtvrtém patře. Stojí o dvě stě korun víc.'],['B','To nevadí. Je v ceně snídaně?'],['A','Ano, snídaně je od sedmi do deseti. Tady je vaše karta, funguje jako klíč.'],['B','Děkuju.']],q:[['easy','Na kolik nocí má pan Horák rezervaci?',['Na tři','Na dvě','Na čtyři','Na jednu'],'"Na tři noci."'],['easy','V kterém patře je nový pokoj?',['Ve čtvrtém','Ve druhém','V sedmém','V desátém'],'"Ve čtvrtém patře."'],['hard','Proč chce pan Horák dvoulůžkový pokoj?',['Přijede jeho manželka','Je levnější','Má velký kufr','Chce snídani'],'"Zítra přijede manželka."'],['hard','Do kolika hodin je snídaně? Write a number.',{a:['do deseti','10','do 10','deset','desíti','deseti','do desíti']},'"Od sedmi do deseti."']]},
{id:'l-post',kind:'listen',title:'At the post office',lines:[['A','Další, prosím.'],['B','Dobrý den, chci poslat tenhle balík do Itálie.'],['A','Obyčejně, nebo doporučeně?'],['B','Doporučeně. Je to dárek pro kamarádku.'],['A','Dobře. Musíte vyplnit tenhle formulář. Tady napište adresu a tady svůj podpis.'],['B','Jak dlouho to bude trvat?'],['A','Asi pět dní. Stojí to šest set korun.'],['B','Můžu platit kartou?'],['A','Ano, samozřejmě.']],q:[['easy','Kam posílá zákaznice balík?',['Do Itálie','Do Francie','Do Anglie','Do Polska'],'"…poslat tenhle balík do Itálie."'],['easy','Co musí vyplnit?',['Formulář','Dopis','Pohled','Nic'],'"Musíte vyplnit tenhle formulář."'],['hard','Pro koho je dárek?',['Pro kamarádku','Pro maminku','Pro sestru','Pro učitelku'],'"Je to dárek pro kamarádku."'],['hard','Kolik to stojí? Write a number.',{a:['600','600 kč','600 korun','šest set','šest set korun']},'"Šest set korun" is 600 Kč.']]},
{id:'l-plans',kind:'listen',title:'Plans for the evening',lines:[['A','Ahoj Tomáši, co děláš dneska večer?'],['B','Ahoj. Ještě nevím. Proč se ptáš?'],['A','Jdu s Janou do kina na nový český film. Nechceš jít s námi?'],['B','Rád bych, ale musím dělat domácí úkol. Zítra máme češtinu.'],['A','Tak ho udělej teď. Film začíná až v osm.'],['B','Dobře, tak jo. Kde se sejdeme?'],['A','V půl osmé před kinem.'],['B','Fajn. Těším se!']],q:[['easy','Kam jdou dneska večer?',['Do kina','Do divadla','Do restaurace','Do školy'],'"Jdu s Janou do kina."'],['easy','Co musí Tomáš udělat?',['Domácí úkol','Večeři','Nákup','Test'],'"Musím dělat domácí úkol."'],['hard','V kolik hodin se sejdou?',['V 19:30','Ve 20:00','V 18:30','Ve 20:30'],'"V půl osmé" is 7:30 in the evening, so 19:30.'],['hard','Kde se sejdou? Write 2 words.',{a:['před kinem']},'Před answering "where?" takes the instrumental: kinem.']]},
{id:'l-station',kind:'listen',title:'Announcements at the station',lines:[['A','Vážení cestující, vlak do Ostravy odjede z druhého nástupiště ve čtrnáct dvacet.'],['','Vlak z Plzně bude mít třicet minut zpoždění. Omlouváme se.'],['A','Cestující do Liberce, pozor! Vlak dnes nejede. Před nádražím čeká autobus.']],q:[['easy','Z kterého nástupiště jede vlak do Ostravy?',['Z druhého','Z prvního','Z třetího','Ze čtvrtého'],'"Z druhého nástupiště."'],['easy','Který vlak má zpoždění?',['Z Plzně','Do Ostravy','Do Liberce','Z Brna'],'"Vlak z Plzně bude mít třicet minut zpoždění."'],['hard','Jak se dnes dostanete do Liberce?',['Autobusem','Vlakem','Letadlem','Taxíkem'],'The train is cancelled, and "před nádražím čeká autobus".'],['hard','V kolik hodin odjede vlak do Ostravy? Write the time.',{a:['14:20','14.20','ve 14:20','čtrnáct dvacet','ve čtrnáct dvacet']},'"Ve čtrnáct dvacet" is 14:20.']]},
{id:'l-party',kind:'listen',title:'After the party',lines:[['A','Jaká byla oslava u Evy?'],['B','Super! Bylo tam asi patnáct lidí. Tancovali jsme až do rána.'],['A','A co jste jedli?'],['B','Její sestra udělala chlebíčky a byl tam i skvělý dort.'],['A','Co jsi Evě koupil?'],['B','Nejdřív jsem chtěl koupit knihu, ale nakonec jsem jí dal květiny.'],['A','Já jsem bohužel nemohla přijít. Měla jsem horečku.'],['B','Já vím, Eva říkala. Už je ti líp?'],['A','Ano, děkuju.']],q:[['easy','Kolik lidí bylo na oslavě?',['Asi 15','Asi 5','Asi 50','Asi 12'],'"Asi patnáct lidí."'],['easy','Kdo udělal chlebíčky?',['Evina sestra','Eva','Maminka','Nikdo'],'"Její sestra udělala chlebíčky."'],['hard','Co Eva dostala?',['Květiny','Knihu','Dort','Víno'],'"Nakonec jsem jí dal květiny."'],['hard','Proč ta žena nepřišla?',['Byla nemocná','Pracovala','Nemá ráda Evu','Byla na dovolené'],'"Měla jsem horečku."']]},
{id:'l-weekend',kind:'listen',title:'What did you do at the weekend?',lines:[['A','Co jsi dělala o víkendu?'],['B','V sobotu jsem jela s rodiči na hory. Celý den svítilo slunce, ale byla zima.'],['A','Lyžovali jste?'],['B','Táta ano, ale my s mámou jsme seděly v kavárně a pily horkou čokoládu.'],['A','A v neděli?'],['B','V neděli jsem se celý den učila na zkoušku z angličtiny. A co ty?'],['A','Já jsem byl jenom doma a spal jsem.']],q:[['easy','Kde byla v sobotu?',['Na horách','U moře','Doma','V práci'],'"V sobotu jsem jela s rodiči na hory."'],['easy','Jaké bylo počasí?',['Slunečné a studené','Teplé','Pršelo','Sněžilo'],'"Svítilo slunce, ale byla zima."'],['hard','Kdo lyžoval?',['Táta','Máma','Celá rodina','Nikdo'],'"Táta ano, ale my s mámou jsme seděly v kavárně."'],['hard','Z čeho bude mít zkoušku? Write 1 or 2 words.',{a:['z angličtiny','angličtiny']},'Z takes the genitive: angličtina becomes angličtiny.']]},
);

// Pictures to talk about
const person = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-78" r="17" fill="#f0c9a4"/><path d="M-20 -56h40v62h-40z" fill="${c}"/><path d="M-18 6h15v44h-15zM3 6h15v44H3z" fill="#1a1d33"/></g>`;
const SCENES = {
  park: `<rect width="640" height="360" fill="#bfe0f2"/><circle cx="560" cy="66" r="36" fill="#f3b61f"/><rect y="250" width="640" height="110" fill="#6fae6a"/><path d="M0 310h640v30H0z" fill="#e6d5b0"/><rect x="92" y="170" width="20" height="90" fill="#7a4a2b"/><circle cx="102" cy="140" r="58" fill="#178060"/><rect x="452" y="180" width="18" height="76" fill="#7a4a2b"/><circle cx="461" cy="156" r="46" fill="#178060"/><path d="M190 232h130v12H190zM190 204h130v12H190zM200 244h10v36h-10zM300 244h10v36h-10z" fill="#7a4a2b"/>${person(235, 232, '#cf2f27', .9)}<path d="M248 182h34v24h-34z" fill="#fff" stroke="#1a1d33" stroke-width="3"/>${person(400, 280, '#1769b5')}<path d="M418 250 L486 300" stroke="#1a1d33" stroke-width="3"/><path d="M482 290h54v22h-54zM486 312h8v20h-8zM524 312h8v20h-8zM530 272h26v24h-26z" fill="#7a4a2b"/>${person(580, 262, '#f3b61f', .65)}<circle cx="616" cy="290" r="11" fill="#cf2f27"/>`,
  room: `<rect width="640" height="360" fill="#efe3c8"/><rect y="270" width="640" height="90" fill="#b98b5e"/><rect x="60" y="50" width="130" height="120" fill="#1a1d4a" stroke="#fff" stroke-width="10"/><circle cx="150" cy="84" r="16" fill="#f3b61f"/><path d="M125 50v120M60 110h130" stroke="#fff" stroke-width="6"/><rect x="40" y="226" width="230" height="64" fill="#1769b5"/><rect x="40" y="190" width="14" height="124" fill="#7a4a2b"/><rect x="58" y="208" width="66" height="26" fill="#fff"/><rect x="262" y="226" width="12" height="88" fill="#7a4a2b"/><path d="M350 220h170v12H350zM362 232h12v88h-12zM496 232h12v88h-12z" fill="#7a4a2b"/><path d="M380 180h60v40h-60z" fill="#1a1d33"/><path d="M460 196h30v24h-30z" fill="#cf2f27"/><circle cx="475" cy="60" r="32" fill="#fff" stroke="#1a1d33" stroke-width="5"/><path d="M475 60V40M475 60h14" stroke="#1a1d33" stroke-width="4"/><rect x="548" y="110" width="76" height="190" fill="#178060"/><circle cx="560" cy="206" r="4" fill="#fff"/><g fill="#1a1d33"><ellipse cx="435" cy="304" rx="36" ry="18"/><circle cx="470" cy="288" r="15"/><path d="M460 280l2-18 10 12zM472 276l10-12 2 18z"/></g><path d="M300 345h150" stroke="#cf2f27" stroke-width="12"/>`,
  station: `<rect width="640" height="360" fill="#d5dce6"/><rect y="270" width="640" height="90" fill="#9aa3b5"/><rect y="262" width="640" height="10" fill="#f3b61f"/><rect x="270" y="110" width="400" height="140" fill="#cf2f27"/><path d="M290 130h70v56h-70zM380 130h70v56h-70zM560 130h70v56h-70z" fill="#bfe0f2"/><path d="M470 126h66v124h-66z" fill="#fff"/><circle cx="320" cy="254" r="18" fill="#1a1d33"/><circle cx="430" cy="254" r="18" fill="#1a1d33"/><circle cx="600" cy="254" r="18" fill="#1a1d33"/><circle cx="90" cy="70" r="40" fill="#fff" stroke="#1a1d33" stroke-width="6"/><path d="M90 70V42M90 70h20" stroke="#1a1d33" stroke-width="5"/>${person(70, 290, '#178060')}<path d="M98 290h40v50H98zM110 276h16v14h-16z" fill="#7a4a2b"/>${person(200, 290, '#1769b5')}${person(245, 290, '#f3b61f')}${person(505, 250, '#1a1d33', .8)}`,
};
// Speaking. points: what a good answer contains. model: an example to listen to
const SPEAKING = [
{id:'me',title:'Introduce yourself',q:['Jak se jmenujete a odkud jste?','Kde bydlíte a s kým?','Co děláte a co rád děláte ve volném čase?'],points:['your name and country','where you live','your work','your free time'],model:['Jmenuju se Ivan a jsem z Makedonie, ze Skopje.','Bydlím sám v malém bytě. Pracuju jako designér, takže hodně pracuju na počítači.','Ve volném čase se učím česky, rád sportuju a chodím s kamarády do kavárny.']},
{id:'day',title:'Your day',q:['Jak vypadá váš běžný den?','Kdy vstáváte? Co děláte odpoledne a večer?'],points:['a time in the morning','three activities','something about the evening'],model:['Vstávám v sedm hodin a snídám rohlík s máslem.','Dopoledne chodím na kurz češtiny a odpoledne pracuju.','Večer vařím večeři, dělám domácí úkol a v jedenáct jdu spát.']},
{id:'weekend',title:'Last weekend',q:['Co jste dělal minulý víkend?','Kde jste byl a s kým?','Jaké bylo počasí?'],points:['where you were, in the past','what you did','the weather'],model:['Minulý víkend jsem byl s kamarádem na výletě.','Jeli jsme vlakem na Karlštejn, prohlédli jsme si hrad a potom jsme obědvali v restauraci.','Bylo hezky, svítilo slunce, ale foukal vítr.']},
{id:'park',title:'Picture: in the park',scene:'park',q:['Co vidíte na obrázku?','Kdo tam je a co dělá?','Jaké je počasí?'],points:['where it is','what two people are doing','the weather','where something is, with a preposition'],model:['Na obrázku vidím park.','Na lavičce sedí žena a čte knihu. Muž v modrém tričku jde na procházku se psem.','Vpravo si dítě hraje s míčem. Je hezky a svítí slunce.']},
{id:'room',title:'Picture: a room',scene:'room',q:['Jaký je ten pokoj?','Co je na stole? Co je pod stolem?','Jaká je část dne?'],points:['three things in the room','something on the table','where the cat is','the time of day'],model:['Na obrázku je pokoj. Vlevo je postel a nad postelí je okno.','Na stole je počítač a červený hrnek. Pod stolem leží černá kočka.','Na stěně jsou hodiny. Je večer nebo noc, protože venku svítí měsíc.']},
{id:'station',title:'Picture: at the station',scene:'station',q:['Kde jsou ti lidé?','Co dělají? Kam asi jedou?'],points:['where they are','how many people there are','what somebody has','what will happen next, in the future'],model:['Ti lidé jsou na nádraží a čekají na vlak.','Na nástupišti stojí tři lidé. Vlevo je muž s kufrem.','Vlak je červený. Myslím, že pojedou na dovolenou.']},
{id:'ticket',title:'Role play: buy a ticket',q:['Dobrý den, co si přejete?','Kdy chcete jet?','Máte nějakou slevu?','Budete platit kartou?'],points:['where you want to go','when','a discount or its price','please or thank you'],model:['Dobrý den, potřebuju jízdenku do Brna.','Chci jet zítra ráno v osm hodin.','Ano, mám studentskou slevu.','Ano, kartou, prosím. Děkuju, na shledanou.']},
{id:'doctor',title:'Role play: at the doctor',q:['Dobrý den, jaké máte potíže?','Jak dlouho to trvá?','Berete nějaké léky?'],points:['what hurts','since when','an answer about medicine'],model:['Dobrý den, bolí mě hlava a mám horečku.','Je mi špatně od pondělí.','Ne, neberu žádné léky. Jenom piju čaj s medem.']},
{id:'shop',title:'Role play: buy clothes',q:['Dobrý den, můžu vám pomoct?','Jakou máte velikost?','Líbí se vám tahle barva?'],points:['what you are looking for','a size','a colour','asking the price'],model:['Dobrý den, hledám zimní bundu.','Mám velikost L.','Ne, líbí se mi spíš modrá. Můžu si ji zkusit? Kolik stojí?']},
{id:'plan',title:'Plan a trip together',q:['Kam pojedeme o víkendu?','Čím pojedeme?','Co si vezmeme s sebou?','Kde se sejdeme?'],points:['a place','transport, in the instrumental','two things to take','where and when to meet'],model:['Pojďme v sobotu na Karlštejn!','Pojedeme vlakem, to je rychlé a levné.','Vezmeme si vodu, jídlo a deštník.','Sejdeme se v devět hodin před nádražím.']},
{id:'food',title:'Food you like',q:['Jaké jídlo máte rád? Co vám nechutná?','Co je typické jídlo ve vaší zemi?'],points:['a food you like','a food you do not like','a dish from your country'],model:['Mám rád české jídlo, hlavně svíčkovou s knedlíkem.','Nechutnají mi houby.','U nás v Makedonii je typické jídlo tavče gravče, to jsou pečené fazole.']},
{id:'way',title:'Your way to work or school',q:['Kdy vycházíte z domu?','Čím jedete a kde přestupujete?','Kam dojdete nakonec?'],points:['when you leave','transport, in the instrumental','a verb with a prefix: přejít, dojít, vejít','where you arrive'],model:['Vycházím z domu v sedm hodin ráno.','Přejdu ulici a dojdu na zastávku. Jedu autobusem a potom přestoupím na metro.','Vystoupím v centru, projdu parkem a v osm vejdu do kanceláře.']},
{id:'opinion',title:'Give your opinion',q:['Je lepší bydlet ve městě, nebo na vesnici?','Je lepší cestovat vlakem, nebo autem?','Potřebuje každý člověk mobilní telefon?'],points:['myslím si, že… or podle mě…','a reason with protože','souhlasím or nesouhlasím'],model:['Myslím si, že je lepší bydlet ve městě, protože tam je víc práce.','Podle mě je lepší cestovat vlakem. V autě nemůžu číst.','Souhlasím, že každý potřebuje telefon, ale děti ho mají moc často.']},
{id:'postoffice',title:'Role play: at the post office',q:['Dobrý den, co pro vás můžu udělat?','Kam ten dopis posíláte?','Obyčejně, nebo doporučeně?'],points:['what you want to send','where to','registered or ordinary','asking the price'],model:['Dobrý den, chci poslat tenhle dopis.','Posílám ho do Německa.','Doporučeně, prosím. Musím něco vyplnit? Kolik to stojí?']},
{id:'holidays',title:'Talk about holidays',q:['Jezdíte radši k moři, nebo na hory?','Cestujete s cestovní kanceláří, nebo na vlastní pěst?','Co děláte na dovolené?'],points:['where you like to go','with an agency or on your own, and why','two activities'],model:['Jezdím radši k moři, protože rád plavu.','Cestuju na vlastní pěst, protože je to levnější a mám víc svobody.','Na dovolené se opaluju, fotografuju a ochutnávám místní jídlo.']},
{id:'flat',title:'Talk about your home',q:['V jakém bytě nebo domě bydlíte?','Kolik máte pokojů a jaké?','Jaký nábytek máte v obýváku?'],points:['flat or house, which floor','the rooms','three pieces of furniture or appliances'],model:['Bydlím v bytě ve třetím poschodí.','Mám ložnici, obývák a kuchyň. Koupelna je zvlášť.','V obýváku mám gauč, stůl a knihovnu. V kuchyni je lednička a trouba.']},
{id:'weather2',title:'Talk about the weather',q:['Jaké bylo počasí včera?','Jaké je počasí dnes?','Jaké bude počasí zítra?'],points:['yesterday with bylo / pršelo','today with je / prší','tomorrow with bude'],model:['Včera pršelo a bylo chladno.','Dneska je jasno a svítí slunce.','Zítra bude teplo a nebude pršet.']},
{id:'rk',title:'At the estate agency',q:['Jaký byt hledáte?','Co je pro vás důležité: poschodí, balkon, parkování, blízko metra?','Jaký máte rozpočet a máte zvíře?'],points:['size of the flat, for example 2+1','two things that matter to you','your budget'],model:['Hledám byt 2+1, nejlépe zařízený.','Je pro mě důležitý balkon a výtah a blízko zastávky.','Můj rozpočet je asi 18 tisíc měsíčně s poplatky. Mám kočku, můžu mít v bytě zvíře?']},
{id:'cinema',title:'Cinema or home',q:['Díváte se na filmy raději v kině, nebo doma?','Jaké filmy máte rád? Co vás nudí?','Byl jste někdy v divadle?'],points:['cinema or home, and why','a film genre you like','something that bores you','the theatre'],model:['Dívám se na filmy raději doma, protože můžu film přerušit a obléknout si pyžamo.','Mám rád dokumentární filmy. Nebaví mě historické filmy, nudí mě.','Ano, loni jsem byl v divadle na baletu. Když začalo představení, zvedla se opona.']},
{id:'books',title:'Books and reading',q:['Co rádi čtete? Jaký žánr nečtete vůbec?','Kupujete si knihy, nebo chodíte do knihovny?','Co preferujete: knihy, nebo filmy? Jaký je rozdíl?'],points:['a genre you like and one you do not read','buy or borrow','books or films, and why'],model:['Rád čtu detektivky a sci-fi, ale poezii nečtu vůbec.','Knihy si půjčuju v knihovně, protože knihkupectví je drahé.','Mám raději knihy, protože film je kratší a knižní předloha má víc příběhu.']},

{id:'resolutions',title:'New Year’s resolutions',q:['Jaké je vaše novoroční předsevzetí?','Co uděláte, až se naučíte česky?','Co děláte na Silvestra? Jíte čočku?'],points:['a resolution for 2027','what you will do after learning Czech (až)','what you do on New Year’s Eve'],model:['Moje předsevzetí je zlepšit češtinu a víc cestovat.','Až se naučím česky, budu bydlet v Praze.','Na Silvestra jdu na ohňostroj a o půlnoci slavím s kamarády.']},
];
