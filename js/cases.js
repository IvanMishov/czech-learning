// All seven cases. Index 0 = 1st case (nominative) … 6 = 7th (instrumental).
const CASES = [
{n:1,name:'Nominative',cz:'kdo? co?',q:'who? what?',color:'#27346f',fg:'#fff',inClass:'Learned in class. Plural for people: 8. 12.',
 idea:'The subject: the person or thing that does the action. It is the form you find in the dictionary.',
 use:['The subject of the sentence','After to je and to jsou','After být for jobs: Jsem doktor','After líbí se mi and chutná mi, because the thing liked is the subject'],
 preps:[],
 trap:'In the plural, masculine people get special endings (studenti, učitelé, kolegové) and their adjectives soften: mladý becomes mladí, dobrý becomes dobří.',
 ex:[['present','sg','{Student} čeká na tramvaj.','student','The student is waiting for the tram.'],['past','sg','Moje {sestra} včera pracovala.','sestra','My sister worked yesterday.'],['future','sg','Zítra přijde nový {kolega}.','kolega','A new colleague will come tomorrow.'],['present','pl','{Studenti} čekají na tramvaj.','student','The students are waiting for the tram.'],['past','pl','Moje {sestry} včera pracovaly.','sestra','My sisters worked yesterday.'],['future','pl','Zítra přijdou noví {kolegové}.','kolega','New colleagues will come tomorrow.']]},
{n:2,name:'Genitive',cz:'koho? čeho?',q:'of whom? of what?',color:'#cf2f27',fg:'#fff',inClass:'Learned in class.',
 idea:'Belonging, amounts and "from". Often it is the English word "of".',
 use:['Possession: auto bratra (my brother\'s car)','After amounts: hodně, málo, pět and more, kilo, lžíce','After něco and nic: něco nového','Dates: prvního prosince','Verbs: bát se, ptát se, všimnout si, vážit si, zúčastnit se'],
 preps:['bez (without)','do (to, into)','z / ze (from, out of)','od (from, since)','u (at, near)','vedle (next to)','kolem (around)','blízko (near)','kromě (except)','podle (according to)','během (during)','včetně (including)','uprostřed (in the middle of)'],
 trap:'Feminine plural nouns in -a and neuter nouns in -o drop the ending: pět žen, pět měst. From 1 to 4 you do not use it: dva domy, but pět domů.',
 ex:[['present','sg','Bojím se {učitele}.','učitel','I am afraid of the teacher.'],['past','sg','Včera jsem šel do {školy}.','škola','Yesterday I went to school.'],['future','sg','Zítra se sejdeme u {divadla}.','divadlo','Tomorrow we will meet at the theatre.'],['present','pl','Mám pět {sester}.','sestra','I have five sisters.'],['past','pl','Koupil jsem kilo {jablek}.','jablko','I bought a kilo of apples.'],['future','pl','Zeptám se {studentů}.','student','I will ask the students.']]},
{n:3,name:'Dative',cz:'komu? čemu?',q:'to whom? to what?',color:'#f3b61f',fg:'#1a1d33',inClass:'Singular learned in class. Plural still to come.',
 idea:'The receiver: the person you give, write, say or help to.',
 use:['The person who receives: Dám to bratrovi','Verbs: volat, pomáhat, rozumět, věřit, smát se, děkovat','Likes and feelings: líbí se mi, chutná mi, je mi špatně','Age: Je mu 14 let'],
 preps:['k / ke (to, towards)','kvůli (because of)','díky (thanks to)','proti (against)','naproti (opposite)','vzhledem k (given, considering)','směrem k (towards)'],
 trap:'Feminine -ka softens to -ce: babička, babičce. Men and animals usually take -ovi: bratrovi.',
 ex:[['present','sg','Pomáhám {sestře}.','sestra','I am helping my sister.'],['past','sg','Včera jsem zavolal {bratrovi|bratru}.','bratr','Yesterday I called my brother.'],['future','sg','Zítra půjdu k {lékaři|lékařovi}.','lékař','Tomorrow I will go to the doctor.'],['present','pl','Pomáhám {kamarádům}.','kamarád','I am helping my friends.'],['past','pl','Napsal jsem {sestrám}.','sestra','I wrote to my sisters.'],['future','pl','Zítra zavolám {učitelům}.','učitel','Tomorrow I will call the teachers.']]},
{n:4,name:'Accusative',cz:'koho? co?',q:'whom? what?',color:'#1769b5',fg:'#fff',inClass:'Learned in class.',
 idea:'The direct object: what you see, have, buy, want or love.',
 use:['The object of most verbs: mít, vidět, znát, kupovat, chtít, číst','Movement to a place with na: Jdu na koncert','Days: v neděli, v pátek','Verbs with a preposition: čekat na, dívat se na, starat se o, zajímat se o'],
 preps:['pro (for)','na (to, onto: where to?)','přes (across)','za (in some time, for a price)','o (about: starat se o)','v / ve (on a day)'],
 trap:'Only masculine people and animals change like the genitive: vidím studenta. Things stay the same: vidím obchod.',
 ex:[['present','sg','Vidím {školu}.','škola','I see the school.'],['past','sg','Včera jsem potkal {kamaráda}.','kamarád','Yesterday I met a friend.'],['future','sg','Zítra koupím {košili}.','košile','Tomorrow I will buy a shirt.'],['present','pl','Znám {studenty}.','student','I know the students.'],['past','pl','Viděl jsem krásná {města}.','město','I saw beautiful towns.'],['future','pl','Koupím dvě {košile}.','košile','I will buy two shirts.']]},
{n:5,name:'Vocative',cz:'calling someone',q:'hey, you!',color:'#e58aa8',fg:'#1a1d33',inClass:'Learned in class.',
 idea:'Calling or greeting someone directly: Ahoj, Petře! Tense never touches it, because nobody is doing anything yet.',
 use:['Greetings and calling by name','The start of a letter: Milá Jano','Titles: pane doktore, paní učitelko'],
 preps:[],
 trap:'Women: -a becomes -o (Jano), and -e stays (Lucie). Men: hard consonant adds -e (Maxime), soft adds -i (Alexeji), k, h, ch, g add -u (Marku). The plural is the same as the nominative.',
 ex:[['present','sg','Ahoj, {Jano}, jak se máš?','Jana','Hi Jana, how are you?'],['past','sg','{Maxime}, kde jsi byl včera?','Maxim','Maxim, where were you yesterday?'],['future','sg','{Marku}, půjdeš zítra do kina?','Marek','Marek, will you go to the cinema tomorrow?'],['present','pl','{Studenti}, jak se máte?','student','Students, how are you?'],['past','pl','{Sestry}, kde jste byly?','sestra','Sisters, where were you?'],['future','pl','{Kolegové}, kdy přijdete?','kolega','Colleagues, when will you come?']]},
{n:6,name:'Locative',cz:'o kom? o čem?',q:'about whom? where?',color:'#178060',fg:'#fff',inClass:'Learned in class. Plural: 10. 12.',
 idea:'Where something is, and what you talk about. It never appears without a preposition.',
 use:['Location with v and na: Jsem ve škole, čekám na zastávce','Topics with o: mluvit o, psát o, číst o','Months: v lednu, v červenci','After doing something, with po: po obědě'],
 preps:['v / ve (in: where?)','na (on, at: where?)','o (about)','po (after, around)','při (during, by)'],
 trap:'Kam? (where to) and kde? (where) use different cases. Jdu na zastávku (4th), but čekám na zastávce (6th). Consonants soften: Praha, v Praze; zastávka, na zastávce.',
 ex:[['present','sg','Jsem v {restauraci}.','restaurace','I am in a restaurant.'],['past','sg','Včera jsem byl ve {škole}.','škola','Yesterday I was at school.'],['future','sg','Zítra budu na {nádraží}.','nádraží','Tomorrow I will be at the station.'],['present','pl','Mluvíme o {kamarádech}.','kamarád','We are talking about friends.'],['past','pl','Byl jsem v krásných {městech}.','město','I was in beautiful towns.'],['future','pl','Budeme mluvit o {školách}.','škola','We will talk about schools.']]},
{n:7,name:'Instrumental',cz:'kým? čím?',q:'with whom? with what?',color:'#ec7a2c',fg:'#1a1d33',inClass:'Singular learned in class. Plural still to come.',
 idea:'The tool or the company: by means of, or together with.',
 use:['Transport: jedu vlakem, autem','Tools: píšu perem','Company, with s: s kamarádem','Position: před, za, nad, pod, mezi','Becoming: stát se studentem'],
 preps:['s / se (with)','před (in front of, ago)','za (behind)','nad (above)','pod (under)','mezi (between)'],
 trap:'A tool has no preposition; company needs s. Jedu vlakem (by train), but jedu s bratrem (with my brother).',
 ex:[['present','sg','Jedu do práce {autobusem}.','autobus','I am going to work by bus.'],['past','sg','Setkal jsem se se {sestrou}.','sestra','I met up with my sister.'],['future','sg','Zítra půjdu do kina s {učitelem}.','učitel','Tomorrow I will go to the cinema with the teacher.'],['present','pl','Mluvím s {kamarády}.','kamarád','I am speaking with friends.'],['past','pl','Čekal jsem před {obchody}.','obchod','I waited in front of the shops.'],['future','pl','Půjdu do kina se {sestrami}.','sestra','I will go to the cinema with my sisters.']]},
];
// Noun patterns: [type, singular 1–7, plural 1–7]; "/" separates variants
const NOUNS = [
['masculine person, hard','student studenta studentovi/studentu studenta studente studentovi/studentu studentem','studenti studentů studentům studenty studenti studentech studenty'],
['masculine person, soft','učitel učitele učiteli/učitelovi učitele učiteli učiteli/učitelovi učitelem','učitelé učitelů učitelům učitele učitelé učitelích učiteli'],
['masculine person in -a','kolega kolegy kolegovi kolegu kolego kolegovi kolegou','kolegové kolegů kolegům kolegy kolegové kolezích kolegy'],
['masculine thing, hard','obchod obchodu obchodu obchod obchode obchodě/obchodu obchodem','obchody obchodů obchodům obchody obchody obchodech obchody'],
['masculine thing, soft','pokoj pokoje pokoji pokoj pokoji pokoji pokojem','pokoje pokojů pokojům pokoje pokoje pokojích pokoji'],
['feminine in -a','škola školy škole školu školo škole školou','školy škol školám školy školy školách školami'],
['feminine in -e','restaurace restaurace restauraci restauraci restaurace restauraci restaurací','restaurace restaurací restauracím restaurace restaurace restauracích restauracemi'],
['feminine in a consonant','tramvaj tramvaje tramvaji tramvaj tramvaji tramvaji tramvají','tramvaje tramvají tramvajím tramvaje tramvaje tramvajích tramvajemi'],
['feminine in -ost','místnost místnosti místnosti místnost místnosti místnosti místností','místnosti místností místnostem místnosti místnosti místnostech místnostmi'],
['neuter in -o','město města městu město město městě/městu městem','města měst městům města města městech městy'],
['neuter in -e','moře moře moři moře moře moři mořem','moře moří mořím moře moře mořích moři'],
['neuter in -í','nádraží nádraží nádraží nádraží nádraží nádraží nádražím','nádraží nádraží nádražím nádraží nádraží nádražích nádražími'],
['neuter in -e, -ata','rajče rajčete rajčeti rajče rajče rajčeti rajčetem','rajčata rajčat rajčatům rajčata rajčata rajčatech rajčaty'],
].map(([type, s, p]) => ({ type, sg: s.split(' '), pl: p.split(' ') }));
// Extra noun used only in drills
const SISTER = { type: 'feminine in -a', sg: 'sestra sestry sestře sestru sestro sestře sestrou'.split(' '), pl: 'sestry sester sestrám sestry sestry sestrách sestrami'.split(' ') };
// Adjectives per gender
const ADJ_HARD = { // endings added to the stem
 Ma:{sg:'ý ého ému ého ý ém ým',pl:'! ých ým é ! ých ými'}, Mi:{sg:'ý ého ému ý ý ém ým',pl:'é ých ým é é ých ými'},
 F:{sg:'á é é ou á é ou',pl:'é ých ým é é ých ými'}, N:{sg:'é ého ému é é ém ým',pl:'á ých ým á á ých ými'} };
const ADJ_SOFT = { Ma:{sg:'í ího ímu ího í ím ím',pl:'í ích ím í í ích ími'}, Mi:{sg:'í ího ímu í í ím ím',pl:'í ích ím í í ích ími'},
 F:{sg:'í í í í í í í',pl:'í ích ím í í ích ími'}, N:{sg:'í ího ímu í í ím ím',pl:'í ích ím í í ích ími'} };
const ADJ_ROWS = [['mladý (a man)','Ma','mlad',1,'mladí'],['nový (a thing)','Mi','nov',1],['nová (feminine)','F','nov',1],['nové (neuter)','N','nov',1],['moderní (a man)','Ma','modern',0],['moderní (feminine)','F','modern',0],['moderní (neuter)','N','modern',0]];
function adjForm(stem, gender, hard, num, i, softPl) {
  const e = (hard ? ADJ_HARD : ADJ_SOFT)[gender][num].split(' ')[i];
  return e === '!' ? softPl : stem + e;
}
// Personal pronouns, cases 1–7 (null = not used)
const PERSONAL = {
 'já':['já','mě/mne','mi/mně','mě/mne',null,'mně','mnou'], 'ty':['ty','tě/tebe','ti/tobě','tě/tebe','ty','tobě','tebou'],
 'on':['on','ho/jeho/něj/něho','mu/jemu/němu','ho/jej/něj/jeho',null,'něm','jím/ním'], 'ona':['ona','jí/ní','jí/ní','ji/ni',null,'ní','jí/ní'],
 'my':['my','nás','nám','nás',null,'nás','námi'], 'vy':['vy','vás','vám','vás','vy','vás','vámi'], 'oni':['oni','jich/nich','jim/nim','je/ně',null,'nich','jimi/nimi'] };
// Possessives: [label, sg 1–7, pl 1–7]
const POSS = [
['můj (my, a man)','můj mého mému mého můj mém mým','moji/mí mých mým moje/mé moji/mí mých mými'],
['můj (my, a thing)','můj mého mému můj můj mém mým','moje/mé mých mým moje/mé moje/mé mých mými'],
['moje (my, feminine)','moje/má mojí/mé mojí/mé moji/mou moje/má mojí/mé mojí/mou','moje/mé mých mým moje/mé moje/mé mých mými'],
['náš (our, a man)','náš našeho našemu našeho náš našem naším','naši našich našim naše naši našich našimi'],
['naše (our, feminine)','naše naší naší naši naše naší naší','naše našich našim naše naše našich našimi'],
['její (her, a man)','její jejího jejímu jejího její jejím jejím','její jejích jejím její její jejích jejími'],
['její (her, feminine)','její její její její její její její','její jejích jejím její její jejích jejími'],
].map(([l, s, p]) => ({ label: l, sg: s.split(' '), pl: p.split(' ') }));
// Possessive drills: [case, text, hint, reason]
const POSS_DRILL = [
[4,'Znám {mého} bratra.','můj','Znát takes the accusative; bratr is a man, so můj becomes mého.'],[4,'Čekám na {tvoji|tvou} sestru.','tvoje','Čekat na takes the accusative; feminine tvoje becomes tvoji (or tvou).'],[4,'Mám rád {naši} školu.','naše','Feminine accusative of naše is naši.'],[4,'Dívám se na {našeho} psa.','náš','Pes is an animal, so the accusative is našeho.'],[4,'Potřebuju {jeho} kávu.','jeho','Jeho never changes.'],
[2,'Bojím se {tvého} psa.','tvůj','Bát se takes the genitive: tvého.'],[2,'Sedím vedle {vaší} sestry.','vaše','Vedle takes the genitive; feminine vaše becomes vaší.'],[2,'Ptám se {její} babičky.','její','Její does not change with feminine singular nouns.'],[2,'Čtu hodně {mých} knih.','můj','Hodně takes the genitive plural: mých.'],[2,'To je auto {našeho} učitele.','náš','Possession is genitive: našeho.'],
[3,'Pomáhám {svému} bratrovi.','svůj','Pomáhat takes the dative: svému.'],[3,'Volám {mojí|mé} mamince.','moje','Volat takes the dative; feminine moje becomes mojí (or mé).'],[3,'Jdu k {jejímu} lékaři.','její','K takes the dative; with a man, její becomes jejímu.'],[3,'Píšu {našim} kamarádům.','náš, plural','Psát (to someone) takes the dative plural: našim.'],
[6,'Mluvíme o {tvém} bratrovi.','tvůj','O (about) takes the locative: tvém.'],[6,'Jsem v {naší} kavárně.','naše','V answering "where?" takes the locative: naší.'],[6,'Mluví o {jejích} sestrách.','její, plural','Locative plural of její is jejích.'],
[7,'Jdu tam s {mým} kolegou.','můj','S takes the instrumental: mým.'],[7,'Mluvím s {vaší} sestrou.','vaše','S takes the instrumental: vaší.'],[7,'Byl jsem tam s {našimi} kamarády.','náš, plural','Instrumental plural of náš is našimi.'],[7,'Stojím před {jejich} školou.','jejich','Jejich never changes.'],
];
// Pronoun drills: [case, text with ___, forms for já ty on ona my vy oni, reason]
const PRON_WHO = ['já','ty','on','ona','my','vy','oni'];
const PRON_DRILL = [
[4,'Ona zná ___.',['mě/mne','tě','ho/jej','ji','nás','vás','je'],'Znát takes the accusative.'],
[4,'Ten dárek je pro ___.',['mě/mne','tebe','něj/něho','ni','nás','vás','ně'],'Pro takes the accusative, and after a preposition he, she and they start with n-.'],
[2,'Petr sedí vedle ___.',['mě/mne','tebe','něj/něho','ní','nás','vás','nich'],'Vedle takes the genitive, and after a preposition he, she and they start with n-.'],
[2,'Jana se ___ bojí.',['mě/mne','tě','ho','jí','nás','vás','jich'],'Bát se takes the genitive.'],
[3,'Petr ___ pomáhá.',['mi','ti','mu','jí','nám','vám','jim'],'Pomáhat takes the dative; the short form goes in second position.'],
[3,'Sedí naproti ___.',['mně/mě','tobě','němu','ní','nám','vám','nim'],'Naproti takes the dative; a preposition needs the long form.'],
[6,'Mluví o ___.',['mně','tobě','něm','ní','nás','vás','nich'],'O (about) takes the locative.'],
[7,'Petr stojí za ___.',['mnou','tebou','ním','ní','námi','vámi','nimi'],'Za (behind) takes the instrumental.'],
];
// Preposition drills: [preposition, meaning, case]
const PREPS = [['bez','without',2],['do','to, into',2],['od','from, since',2],['z / ze','from, out of',2],['u','at, near',2],['vedle','next to',2],['kolem','around',2],['kromě','except',2],['blízko','near',2],['včetně','including',2],['uprostřed','in the middle of',2],['během','during',2],['k / ke','towards, to a person',3],['kvůli','because of',3],['díky','thanks to',3],['naproti','opposite',3],['proti','against',3],['vzhledem k','given, considering',3],['pro','for',4],['přes','across',4],['na','where to? (jdu na…)',4],['za','in some time (za týden)',4],['v','on a day (v neděli)',4],['o','take care of (starat se o)',4],['na','where? (jsem na…)',6],['v / ve','where? (jsem v…)',6],['o','talk about (mluvit o)',6],['po','after (po obědě)',6],['s / se','together with',7],['před','where? in front of',7],['nad','where? above',7],['pod','where? under',7],['mezi','where? between',7],['za','where? behind',7]];
// Phrases for the drill generator
const PHRASES = [
{adj:'mlad',h:1,g:'Ma',soft:'mladí',noun:NOUNS[0],kind:'person'},{adj:'dobr',h:1,g:'Ma',soft:'dobří',noun:NOUNS[1],kind:'person'},{adj:'nov',h:1,g:'Ma',soft:'noví',noun:NOUNS[2],kind:'person'},{adj:'hezk',h:1,g:'F',noun:SISTER,kind:'person'},
{adj:'nov',h:1,g:'Mi',noun:NOUNS[3],kind:'place',at:'v'},{adj:'mal',h:1,g:'Mi',noun:NOUNS[4],kind:'place',at:'v'},{adj:'hezk',h:1,g:'F',noun:NOUNS[5],kind:'place',at:'v'},{adj:'modern',h:0,g:'F',noun:NOUNS[6],kind:'place',at:'v'},{adj:'modr',h:1,g:'F',noun:NOUNS[7],kind:'place',at:'v'},{adj:'velk',h:1,g:'N',noun:NOUNS[9],kind:'place',at:'ve'},{adj:'mal',h:1,g:'N',noun:NOUNS[11],kind:'place',at:'na'},
];
// Frames: [text, reason] for present, past, future. {at} = v/ve/na
const FRAMES = {
person:{2:[['Bojím se ___.','Bát se takes the genitive.'],['Včera jsem seděl vedle ___.','Vedle takes the genitive.'],['Zítra se zeptám ___.','Zeptat se takes the genitive.']],
3:[['Pomáhám ___.','Pomáhat takes the dative.'],['Včera jsem zavolal ___.','Zavolat takes the dative.'],['Zítra poděkuju ___.','Poděkovat takes the dative.']],
4:[['Znám ___.','Znát takes the accusative.'],['Včera jsem čekal na ___.','Čekat na takes the accusative.'],['Zítra budu hledat ___.','Hledat takes the accusative.']],
6:[['Mluvíme o ___.','O (about) takes the locative.'],['Včera jsme mluvili o ___.','O (about) takes the locative.'],['Zítra budeme mluvit o ___.','O (about) takes the locative.']],
7:[['Mluvím s ___.','S (with) takes the instrumental.'],['Včera jsem se setkal s ___.','S (with) takes the instrumental.'],['Zítra půjdu do kina s ___.','S (with) takes the instrumental.']]},
place:{2:[['Bydlím blízko ___.','Blízko takes the genitive.'],['Včera jsem čekal vedle ___.','Vedle takes the genitive.'],['Zítra se sejdeme u ___.','U takes the genitive.']],
3:[['Jdu k ___.','K takes the dative.'],['Včera jsem stál naproti ___.','Naproti takes the dative.'],['Zítra přijdeme k ___.','K takes the dative.']],
4:[['Vidím ___.','Vidět takes the accusative.'],['Včera jsme hledali ___.','Hledat takes the accusative.'],['Zítra uvidíme ___.','Vidět and uvidět take the accusative.']],
6:[['Jsem {at} ___.','"Where?" with v or na takes the locative.'],['Včera jsem byl {at} ___.','"Where?" with v or na takes the locative.'],['Zítra budu {at} ___.','"Where?" with v or na takes the locative.']],
7:[['Stojím před ___.','Před answering "where?" takes the instrumental.'],['Včera jsem čekal před ___.','Před answering "where?" takes the instrumental.'],['Sejdeme se před ___.','Před answering "where?" takes the instrumental.']]} };
const VOC_DRILL = [['Jana','Jano','Women\'s names in -a change to -o.'],['Lucie','Lucie','Women\'s names in -e stay the same.'],['Maxim','Maxime','Men\'s names ending in a hard consonant add -e.'],['Petr','Petře','After a consonant, r softens: Petr becomes Petře.'],['Tomáš','Tomáši','Men\'s names ending in a soft consonant add -i.'],['Alexej','Alexeji','Men\'s names ending in j add -i.'],['Marek','Marku','Names in -ek lose the e and add -u.'],['Ivan','Ivane','Men\'s names ending in a hard consonant add -e.'],['pan doktor','pane doktore','Pan becomes pane, and doktor adds -e.'],['paní učitelka','paní učitelko','Paní never changes; -a becomes -o.'],['kolega','kolego','Nouns in -a change to -o.'],['Jiří','Jiří','Names in -í stay the same.'],['babička','babičko','Nouns in -a change to -o.'],['tatínek','tatínku','Nouns in -ek lose the e and add -u.']];
