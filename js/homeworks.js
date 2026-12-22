// Lucie's homework, newest first. One entry per due date: [date, [tasks]].
// Book('U' textbook or 'PS' workbook, printed page, exercise, what to do, [answer-key ids in private/book.js], reason shown when wrong)
// Link(label, address)   Write(what to do, sentences, example, [word groups: one of each must appear])   Drill(label, practice codes)
// Practice codes: g:grammar topic, c:case number, pp:case number (pronouns), w:word topic, steps
const Book = (b, p, ex, q, key, why) => ({ t: 'book', b, p, ex, q, key: [].concat(key || []), why });
const Link = (q, url) => ({ t: 'link', q, url: url.replace(/^ww:/, 'https://wordwall.net/').replace(/^la:/, 'https://learningapps.org/watch?v=') });
const Write = (q, n, eg, need = []) => ({ t: 'write', q, n, eg, need });
const Drill = (q, ...codes) => ({ t: 'drill', q, codes });
const W7 = 'The instrumental singular: -em for masculine and neuter nouns, -ou or -í for feminine. Adjectives take -ým or -ou.';
const W3 = 'The dative singular: -ovi or -u for masculine, -ě or -i for feminine. Adjectives take -ému or -é.';
const W6 = 'The locative singular: usually -u or -ě, with -i after soft consonants. Adjectives take -ém or -é.';
const W4 = 'The accusative: feminine -a becomes -u and -e becomes -i; masculine people and animals take -a or -e.';
const W2 = 'The genitive singular: -a or -u for masculine, -y or -e for feminine, -a for neuter. Adjectives take -ého or -é.';
const WD = 'The dative plural: -ům for masculine and neuter, -ám, -ím or -em for feminine. Adjectives take -ým or -ím.';
const WP = 'The past: -l, -la, -lo, -li, matching the subject, plus jsem, jsi, jsme or jste for I, you, we.';
const WI = 'The instrumental plural: -y or -i for masculine, -ami, -emi or -ěmi for feminine, and -y, -i or -ími for neuter. Adjectives take -ými or -ými / -ími.';
const HOMEWORK = [
['2026-12-22', [
  Link('Quiz: všichni, plural declension', 'ww:cs/resource/29354750/čeština-pro-cizince/všichni-pl-kvíz-skloňování'),
  Link('Winter: listen to the podcast', 'https://open.spotify.com/episode/4HlOgbnO6Kwg2ThYpr7W1U'),
  Drill('Extra practice: všichni, každý, žádný', 'g:Všichni, každý, žádný', 'g:Instrumental plural')]],
['2026-12-21', [
  Book('U', 505, '4a, 4b', 'The National Theatre: read the text and work with it. Exercise 4c is voluntary.'),
  Book('U', 507, '5', 'The National Theatre: complete exercise 5.'),
  Book('PS', 141, '2', 'Instrumental plural: complete the exercise.', [], WI),
  Link('Vocabulary: culture (theatre)', 'ww:resource/99155236/kultura-slovní-zásoba'),
  Drill('Extra practice: instrumental plural', 'g:Instrumental plural', 'c:7')]],
['2026-12-18', [
  Book('PS', 139, '2', 'Dative plural: complete the exercise on pages 139–140.', [], WD),
  Book('PS', 119, '3a, 3b', 'Conjugate the verbs that take the dative.', [], WD),
  Link('Jingle Bells in Czech (Rolničky)', 'https://youtu.be/zDmDajW0-5o'),
  Write('Rolničky: the attachment with the carol text was not opened. Write two sentences about Christmas with words from the class: rolničky, sněhová vločka, vánoční stromeček.', 2, 'Na vánočním stromečku jsou rolničky. Venku padají sněhové vločky.', [['rolničk', 'vločk', 'stromeč']]),
  Drill('Extra practice: dative plural', 'g:Dative plural', 'c:3')]],
['2026-12-17', [
  Book('U', 435, '7', 'Adverb or adjective: complete the exercise.'),
  Book('PS', 130, '1', 'Declension: complete the exercise.'),
  Link('Plural declension (rajčata and zvířata are special categories)', 'https://www.czechonlinetutor.com/cz/cesky-online/ckzk2-l07-s072-c01'),
  Link('Verbs of motion', 'ww:cs/resource/11542785/čeština-pro-cizince/slovesa-pohybu'),
  Drill('Extra practice: adjective or adverb', 'g:Adjective or adverb', 'g:Motion verbs: now or often')]],
['2026-12-16', [
  Book('U', 433, '3, 5', 'Revision: do exercises 3 and 5 on pages 433–434.'),
  Book('U', 466, '3a, 3b', 'Read the text and work with it: exercises 3a and 3b.')]],
['2026-12-15', [
  Link('Housing: vocabulary', 'la:pu9bxk3sc20'),
  Link('House: vocabulary', 'ww:cs/resource/29790195/dům-house'),
  Link('Where is what and what do we do where? (1)', 'la:pmih26urj20'),
  Link('Where is what and what do we do where? (2)', 'la:pko8f6ncn20'),
  Link('Where is what and what do we do where? (3)', 'la:pz5ucf3gj20'),
  Link('Nominative plural of masculine people: To jsou…', 'ww:cs/resource/58265245/čeština-pro-cizince/nominativ-plurálu-ma-to-jsou'),
  Write('Nominative plural of masculine people (the attachment was not opened): write three sentences with To jsou… and an adjective, as in the class: staří politici, slavní zpěváci.', 3, 'To jsou slavní zpěváci. To jsou staří politici. To jsou chytří učitelé.', [['jsou']]),
  Drill('Extra practice: plural of people', 'g:Plural people', 'g:Plural adjectives')]],
['2026-12-14', [
  Write('Write three sentences with the locative plural and two adjectives, as in the class doc: Přemýšlím o těch levných a krásných kufrech. (from the class doc; the email was not checked)', 3, 'Mluvíme o těch zajímavých a náročných projektech.', [['o ','v ','na ']]),
  Drill('Extra practice: locative plural', 'c:6', 'g:Locative plural')]],
['2026-12-11', [
  Link('Verb prefixes and verbs of motion', 'ww:cs/resource/72786764/čeština-pro-cizince/prefixy-slovesa-pohybu'),
  Write('Write the imperfective forms of these verbs, each in a sentence with já: přijít (přicházet) and přijet (přijíždět).', 2, 'Já přicházím domů v šest. Já přijíždím do Prahy vlakem.', [['přicházím'], ['přijíždím']]),
  Link('A small reminder of the locative singular', 'ww:cs/resource/16722381/lokál-sg'),
  Book('U', 463, '2c', 'Locative singular and plural: complete the exercise.', [], W6),
  Drill('Extra practice: locative', 'c:6', 'g:Locative')]],
['2026-12-10', [
  Book('U', 460, '1b', 'Nominative plural of masculine people. Check your answers with the key!', 'U460/1b'),
  Book('U', 432, '1', 'Conjugate the travel verbs.'),
  Book('U', 438, '1a, 2a, 4, 5, 6, 7a, 7b, 8', 'Christmas: read the texts and do exercises 1a, 2a, 4, 5, 6, 7a, 7b and 8 on pages 438–440.'),
  Link('Christmas card ideas', 'https://www.prodeticokoliv.cz/vanocni-prani-text/'),
  Drill('Extra practice: plural of people', 'g:Plural people')]],
['2026-12-09', [
  Book('PS', 127, '3', 'Plural of people: put the word into the nominative plural. The task continues on page 128.', 'PS127/3'),
  Write('Describe the picture: 2 sentences about what is there, and 2 about what was there. Lucie’s own picture is attached in Classroom; the room in Skills, Speaking works for practice.', 4, 'Ve třídě je jeden učitel. Ve třídě byl jeden učitel.', [['je', 'jsou'], ['byl', 'byla', 'bylo', 'byli', 'byly']]),
  Link('Buying tickets and using public transport', 'ww:resource/93955473/nákup-jízdenky-orientace-v-mhd'),
  { t: 'fill', q: 'Workbook page 115, exercise 2a: these are the instrumental pronouns hidden in the word search. Write each one.', items: [['já', ['mnou']], ['ty', ['tebou']], ['on', ['jím', 'ním']], ['on, after a preposition', ['ním']], ['ona', ['jí', 'ní']], ['ona, after a preposition', ['ní']], ['my', ['námi']], ['vy', ['vámi']], ['oni', ['jimi', 'nimi']], ['oni, after a preposition', ['nimi']]], why: 'After a preposition, the third person starts with n-: ním, ní, nimi.', open: ['PS', 115] },
  Write('Workbook page 115, exercise 2b: choose three of those pronouns and write 3 questions with answers.', 6, 'Znáš Alenu? Ano, znám. Dneska s ní jdu hrát tenis.', [['mnou', 'tebou', 'jím', 'ním', 'ní', 'námi', 'vámi', 'jimi', 'nimi']]),
  Drill('Extra practice on this homework', 'g:Plural people', 'pp:7', 'g:Quantities')]],
['2026-12-08', [
  Book('U', 419, '6', 'Say what you are happy with: s + instrumental. Write all the phrases.', 'U419/6', W7),
  Write('Textbook page 407, exercise 6a, situation a: you are rushing to the airport for a new colleague, you will be late, and you have no phone number. What will you do?', 4, 'Nejdříve zavolám do firmy. Potom pojedu taxíkem. Nakonec…', [['nejdřív'], ['potom', 'pak'], ['nakonec']]),
  Write('Textbook page 407, exercise 6a, situation b: you are in the wrong train and have an exam in Brno in an hour. What will you do?', 4, 'Nejdříve se zeptám průvodčího. Potom vystoupím…', [['nejdřív'], ['potom', 'pak'], ['nakonec']]),
  Book('U', 427, '6', 'Read the text and choose a, b, c or d for each gap.', 'U427/6', 'Read the whole sentence again: the gap must fit both the meaning and the grammar.')]],
['2026-12-07', [
  Link('Weather, game 1', 'ww:play/67546/715/148'), Link('Weather, game 2', 'ww:cs/resource/53037839/počasí'),
  Book('U', 418, '5', 'Put the words into the instrumental.', 'U418/5', W7),
  Book('PS', 112, '5', 'Put the words into the instrumental.', 'PS111/5', W7),
  Book('PS', 111, '2a', 'With whom will you go on a trip? Write all the people. Lucie also wants an adjective and a possessive with each.', 'PS111/2', W7),
  Book('U', 402, '3b and 3c', 'Match the phrases from the mini-dialogues.', ['U403/3b', 'U403/3c'], 'These are fixed phrases from mini-dialogues 1 to 5.'),
  Book('U', 403, '4', 'Fill in one word in each mini-dialogue.', 'U403/4', 'Look at the words for accommodation in mini-dialogues 1 to 5.'),
  Drill('Extra practice: instrumental and weather', 'c:7', 'w:Weather')]],
['2026-12-04', [
  Link('Instrumental singular', 'ww:resource/102735646/český-jazyk/instrumenál-sg'),
  Write('Choose a situation from the lesson and write your opinion.', 4, 'Podle mě je… Myslím si, že… Z mého úhlu pohledu…', [['podle m', 'mysl', 'názor', 'pohled', 'vidím to', 'to vidím']])]],
['2026-12-03', [
  Link('Dative pronouns', 'ww:cs/resource/34774503/osobní-zájmena-dativ'),
  Book('U', 375, '3', 'Put the pronouns into the dative.'),
  Book('U', 366, '1 and 2', 'Listen to or read dialogue B and answer.'),
  Book('U', 366, '3', 'Match the phrases from dialogue B (two groups).', ['U366/3a', 'U366/3b']),
  Book('U', 367, '4', 'Fill in one word in each sentence.', 'U366/4', 'The sentence retells dialogue B, so find the same place in the text.'),
  Drill('Extra practice: dative pronouns', 'g:Dative pronouns', 'pp:3')]],
['2026-12-02', [
  Book('U', 373, '1a', 'Whom do you phone? Write the dative forms. Lucie wants rows 2 and 3 with an adjective or possessive: Telefonuju jejich upřímnému advokátovi.', 'U373/1a', W3),
  Book('U', 373, '1b', 'What do you live opposite? Write the dative forms: Bydlím naproti modernímu obchodu.', 'U373/1b', W3),
  Book('U', 424, '1', 'Finish the sentences with když, and make the question too.'),
  Write('Write your když sentences here.', 4, 'Když mám volno, chodím plavat. Co děláš, když máš volno?', [['když']])]],
['2026-12-01', [
  Book('U', 373, '3', 'Put the words into the dative singular.', 'U373/3', W3),
  Book('U', 374, '4a', 'Whom do you help? Write all the phrases in the dative.', 'U374/4a', W3),
  Book('U', 379, '3b', 'Fill in verbs with při- or od(e)-.', 'U379/3', 'Při- means arriving, od- means leaving. One action needs the perfective verb.'),
  Link('Book task: a visit or a party, warm-up', 'ww:resource/13260857/narozeniny'), Link('What does a chlebíček look like?', 'ww:cs/resource/98707458/jak-vypadá-chlebíček'),
  Write('Due 6. 12.: Jak jsem byl na návštěvě or na oslavě. Write about a visit or a party you went to.', 8, 'Minulou sobotu jsem byl na oslavě u kamaráda…', [['byl', 'šel', 'jel'], ['návštěv', 'oslav', 'narozenin']])]],
['2026-11-30', [
  Link('Dialogue', 'la:peejskp6a20'),
  Book('U', 383, '1b and 1c', 'Read the leaflet and answer ANO or NE.', 'U383/1', 'Find the sentence in the leaflet that says it.'),
  Write('Textbook page 384, exercise 3: choose one season and write about it at the doctor’s.', 4, 'V zimě mám často chřipku…'),
  Link('Locative quiz', 'https://create.kahoot.it/solo?quizId=2feb8cdb-d49f-4660-a855-ab305359f222&gameMode=normal'), Link('Locative singular', 'ww:cs/resource/58067149/čeština-pro-cizince/lokál-singulár'),
  Link('Past tense, game 1', 'ww:cs/resource/4952974/minulý-čas'), Link('Past tense, game 2', 'ww:cs/resource/17184783/minulý-čas'),
  Book('PS', 95, '4a', 'Past tense with se and si.', 'PS95/4', WP + ' With ty, jsi joins se and si: ses, sis.'),
  Link('Je or jsou after numbers', 'ww:pt/resource/5786145/shoda-jmen-a-sloves-po-číslovkách'),
  Drill('Extra practice: je or jsou with amounts', 'g:Quantities')]],
['2026-11-26', [
  Link('The body, game 1', 'la:pho61z0ua20'), Link('The body, game 2', 'la:pv54kg9b320'),
  Book('PS', 84, '1', 'Put the pronouns into the locative.', 'PS84/1', 'The locative pronouns are mně, tobě, něm, ní, nás, vás, nich.'),
  Book('PS', 99, '4', 'Verbs of motion: choose the verb and the tense.', 'PS99/4', 'One trip now: jít, jet, nést, vézt. Again and again: chodit, jezdit, nosit, vozit.')]],
['2026-11-25', [
  Book('U', 310, '3', 'Match the phrases (two groups).', ['U310/3a', 'U310/3b']),
  Book('U', 311, '5', 'Fill in one word in each mini-dialogue.', 'U310/5'),
  Book('U', 326, '1a', 'Who or what are you talking about? Write the locative forms.', 'U326/1', W6),
  Book('U', 327, '4a', 'Who or what are you reading about? Adjective + noun in the locative.', 'U326/4', W6),
  Book('PS', 95, '4a', 'Past tense with se and si.', 'PS95/4', WP)]],
['2026-11-24', [
  Book('PS', 101, '2a', 'Find the adverbs.', 'PS101/2', 'After je mi and je, use the adverb: teplo, horko, smutno.'),
  Write('Workbook page 101, 2b and 2d: three sentences with adverbs and three with adjectives.', 6, 'Martě bylo včera smutno. Marta je smutná.'),
  Link('Past tense. Then write one past sentence.', 'ww:resource/12394927/minulý-čas'),
  Book('U', 333, '2c', 'Past tense of jet, jít and jíst.', 'U333/2c', 'Irregular: jít becomes šel, šla, šli; jíst becomes jedl; jet becomes jel.'),
  Drill('Extra practice: adjective or adverb', 'g:Adjective or adverb')]],
['2026-11-23', [
  Book('U', 334, '3b', 'Write the negative past. Lucie wants the positive too.', 'U334/3', WP),
  Link('Interactive exercise', 'https://view.genially.com/61fb9917af7a7a00180bf24c'),
  Write('Describe a picture with hodně, málo, několik. Two sentences.', 2, 'Na obrázku studuje málo lidí.', [['hodně', 'málo', 'několik']]),
  Link('Post office video', 'https://youtu.be/zvUSH4uCf6A?t=75'), Link('Post office exercise', 'la:pxe2gacua20')]],
['2026-11-20', [
  Book('U', 332, '1b', 'Write the past tense forms.', 'U332/1b', WP), Book('U', 333, '1c', 'Write the negative past tense forms.', 'U332/1c', WP),
  Write('Choose three verbs and write past sentences.', 3, 'Včera jsem vařil večeři.', [['jsem', 'jsme', 'byl']]),
  Link('Genitive plural', 'ww:cs/resource/68688413/čkzk2-l12-genitiv-plurálu'),
  Write('Pick two words from that game and write a genitive plural sentence with a possessive and an adjective.', 2, 'Vážím si našich červených květin na zahradě.'),
  Drill('Extra practice: genitive plural', 'g:Genitive plural')]],
['2026-11-19', [
  Link('Future tense', 'ww:resource/110041363/cvičení-na-budoucí-čas-čeština-a1-a2'),
  Book('PS', 75, '1a', 'Write the future forms, then make simple sentences.', 'PS75/1a', 'Imperfective future: budu + infinitive.'),
  Book('U', 326, '2', 'Where is it? Fill in the locative.', 'U326/2', W6), Book('U', 328, '4b', 'Where are you? Adjective + noun in the locative.', 'U328/4', W6),
  Book('U', 292, '7', 'Read about the restaurant and answer ANO or NE (questions 1 to 7).', 'U292/7', 'Find the sentence in the advert.'),
  Book('U', 302, '1, 2, 3b, 3c and 5', 'Read about Czech food.')]],
['2026-11-18', [
  Write('Where to and where: write pairs with a modal verb.', 4, 'Jdeme do práce. Jsme v práci. V práci musíme pracovat.', [['jdu', 'jdeme', 'jedu', 'jde', 'jede'], ['mus', 'můž', 'chc', 'mám', 'máme']]),
  Link('V, ve or na', 'ww:resource/111030387/čeština-pro-cizince/prepozice-v-ve-na'),
  Book('U', 274, '2', 'Fill in one word.', 'U274/2'), Book('U', 274, '4', 'Match the halves of the sentences.', 'U274/4')]],
['2026-11-17', [
  Book('U', 283, '1b', 'Put the verbs into the future.', 'U283/1', 'These are perfective verbs, so their present form already means the future.'),
  Link('Future tense', 'ww:cs/resource/36719139/budoucí-čas'),
  Book('U', 284, '4', 'Rewrite the text in the future.'), Write('Write the future text here.', 8, 'Lucie tento týden nebude učit…', [['bud']]),
  Book('U', 272, '2', 'Opposites (a) and synonyms (b).', ['U272/2a', 'U272/2b']),
  Link('Exercise', 'la:pwsuffcvn20'),
  Book('PS', 71, '1', 'Choose the food word.', 'PS71/1'), Book('PS', 72, '4', 'Write the opposites.', 'PS72/4'), Book('PS', 72, '5b', 'How many times?', 'PS72/5'),
  Link('Genitive pronouns', 'ww:resource/73758707/genitiv-osobních-zájmen')]],
['2026-11-16', [Write('Finish your recipe for the class cookbook.', 5, 'Potřebujeme… Nejdříve nakrájíme… Potom uvaříme… Nakonec…')]],
['2026-11-13', [
  Link('Conjugation', 'ww:cs/resource/61892687/čkzk-1-l2-konjugace-sloves'),
  Book('PS', 77, '1', 'Use each verb once.', 'PS77/1'),
  Book('U', 297, '1a', 'Write the perfective verbs.', 'U297/1a'), Book('U', 297, '1b', 'Fill the verbs into the sentences.', 'U297/1b', 'A habit needs the imperfective; one finished action the perfective.'),
  Link('Exercise 1', 'la:p20a929b320'), Link('Exercise 2', 'la:ptwye3kc320')]],
['2026-11-12', [
  Book('PS', 69, '4', 'Fill in the prepositions.', 'PS69/4'), Book('PS', 70, '7', 'Accusative or genitive? Fill gaps a to n.', 'PS70/7', 'Verbs like znát and preposition na take the accusative; do, od, z, bez and u take the genitive.'),
  Book('U', 248, '5', 'Put the words into the genitive.', 'U247/5', W2), Book('U', 155, '3', 'Put the verbs into the right form.', 'U155/3'), Book('U', 247, '1', 'Put the verbs into the right form.', 'U247/1'),
  Link('Accusative pronouns', 'ww:resource/72624670/akuzativ-osobních-zájmen'),
  Book('U', 297, '2', 'Replace the noun with a pronoun (gaps a to h).', 'U297/2', 'After a preposition use něj, ni or ně; without one ho, ji or je.'),
  Link('Possessives in the accusative', 'ww:resource/117526800/čeština-pro-cizince/l4-posesivní-pronomina-akuzativ')]],
['2026-11-11', [
  Book('PS', 56, '1 (Zopakujte si)', 'Possessive pronouns.', 'PS56/1'), Book('PS', 57, '3', 'Accusative plural and pronouns.', 'PS56/3', W4), Book('PS', 57, '5a', 'Write the verb forms.', 'PS56/5a'), Book('PS', 58, '5b', 'Write the negative verb forms.', 'PS56/5b')]],
['2026-11-10', [
  Book('U', 155, '1a', 'Match the questions and answers.'), Book('U', 157, '5b', 'Verbs in -at.', 'U155/5'),
  Book('PS', 44, '2', 'Possessive pronouns puzzle.', 'PS44/2'), Book('PS', 46, '6a', 'Mít, rád and mít rád.', 'PS46/6'), Book('PS', 46, '8', 'Adjective and noun in the accusative.', 'PS44/8', W4)]],
['2026-11-09', [
  Link('Exercise', 'la:pwxpfuoj320'), Link('Accusative plural: travelling', 'ww:resource/85178323/akuzativ-plurálu-když-cestujeme-potřebujeme'), Link('Accusative singular: myslím na', 'ww:resource/57204216/akuzativ-sg-myslím-na'),
  Write('Pick one phrase from the last game and write 3 sentences: accusative singular, accusative plural, genitive singular.', 3, 'Vidím malého psa. Vidím malé psy. Bojím se malého psa.'),
  Link('Ordinal numbers 1', 'ww:cs/resource/58909984/řadové-číslovky'), Link('Ordinal numbers 2', 'ww:cs/resource/10937882/a2-l23-řadové-číslovky'), Link('The verb být', 'ww:cs/resource/54254151/čeština-pro-cizince/sloveso-být'),
  Book('U', 70, '1', 'Forms of být.', 'U70/1'), Book('U', 109, '3a', 'Adjectives.', 'U109/3'), Book('U', 111, '6', 'Jmenovat se.', 'U111/6'),
  Book('PS', 31, 'Reflexivní si, 1', 'Dát si.', 'PS31/1'), Book('PS', 33, '5', 'Verbs in -ovat.', 'PS31z/5')]],
['2026-11-06', [
  Book('U', 214, '1b to 5', 'Mini-dialogues.'), Book('U', 215, '3', 'Who is it?', 'U215/3'),
  Book('PS', 59, '1', 'Match the synonyms.', 'PS59/1'), Book('PS', 59, '2', 'Match the opposites.', 'PS59/2'), Book('PS', 61, '6', 'Match the halves.', 'PS61/6'), Book('PS', 62, '8a', 'Match the questions and answers.', 'PS62/8'), Book('PS', 62, '9', 'Which word fits?', 'PS62/9'),
  Link('Genitive quiz', 'ww:cs/resource/23253361/čeština-pro-cizince/genitiv-kvíz'), Book('U', 236, '4', 'Whose is it? Genitive.', 'U236/4', W2)]],
['2026-11-04', [Link('Exercise 1', 'la:pm44foks220'), Link('Exercise 2', 'la:ppcd4dra320'), Book('PS', 62, 'Slovesa – vid, 1', 'Hrát, přát si, mýt se: write the forms.', 'PS62/1'), Book('U', 224, '2, 4 and 6', 'Dialogue B.')]],
['2026-11-03', [
  Link('Genitive singular', 'ww:cs/resource/24864576/čeština-pro-cizince/genitiv-sg'), Link('Verb aspect', 'ww:cs/resource/99199721/čeština-a1-imperfektivní-a-perfektivní-verba'),
  Write('Write one sentence with an aspect pair.', 1, 'Češu se každé ráno v 7:00, ale zítra se učešu až v 9:00.'),
  Book('U', 229, '1b', 'Put the verbs into the right form.', 'U229/1'), Book('U', 222, '2', 'Fill in one word.', 'U222/2'), Book('U', 161, '1 to 5', 'Read about the Czech Republic.')]],
['2026-11-02', [
  Write('Write about people going somewhere, with jít and jet, in the present and the future.', 4, 'Adam jde do školy. Zítra půjde do kina.', [['jde', 'jdou', 'jede', 'jedou', 'jdu', 'jedu'], ['půjd', 'pojed']]),
  Link('Video', 'https://youtu.be/YWI3o1LcR0M'), Book('U', 172, '3', 'Fill in one word (gaps a to f).', 'U172/3'), Book('U', 193, '3c', 'Fill in the text.', 'U193/3'), Book('U', 194, '7a and 7b', 'Read the e-mail and answer.'),
  Link('Genitive with prepositions', 'ww:resource/73449037/genitiv-sg-prepozice'), Write('Due 8. 11.: an informal e-mail.', 5, 'Ahoj Petře, jak se máš?…', [['ahoj', 'milý', 'milá', 'čau']])]],
['2026-10-30', [Link('Do, na or k', 'la:pf1no6pdt20'), Link('Describing the way', 'la:pn9wohai320'), Link('Před, mezi, pod', 'la:pkgkunkaj20'), Write('Due 30. 10.: Můj den or Můj týden.', 8, 'Ráno vstávám v sedm hodin…')]],
['2026-10-29', [Book('U', 168, '1a', 'Match the halves.', 'U168/1a'), Book('U', 168, '1b', 'Match the replies.', 'U168/1b'), Book('U', 169, '3a', 'Fill in one word.', 'U168/3'), Book('U', 170, '5a', 'Match the halves.', 'U168/5'), Link('Exercise 1', 'la:p1a7e5t6520'), Link('Exercise 2', 'la:pbgc4j6w320'), Link('Exercise 3', 'la:ptuspmm3n20')]],
['2026-10-27', [Link('Exercise', 'la:p78coirdj20'), Link('Modal verbs', 'ww:cs/resource/28911303/czech-for-foreigners/če-l5-modální-slovesa'), Link('Jít or jet 1', 'ww:cs/resource/14100837/jít-x-jet'), Link('Jít or jet 2', 'ww:cs/resource/90572884/jít-jet'), Book('U', 149, '4a', 'Read and fill in.', 'U149/4'), Book('U', 150, '5', 'Choose the answer.', 'U149/5'), Book('U', 176, '4', 'Fill in one word.', 'U176/4')]],
['2026-10-26', [Link('Nominative or accusative plural', 'ww:resource/72623500/nominativ-x-akuzativ-plurálu'), Link('Accusative with prepositions', 'ww:resource/80222043/akuzativ-prepozice'), Link('Znát, vědět, umět. Answer one question.', 'ww:cs/resource/90839728/lekce-6-znát-vědět-umět'), Book('U', 123, '4', 'Fill in one word.', 'U124/4'), Book('U', 124, '5a', 'Match the replies.', 'U124/5')]],
['2026-10-23', [Book('U', 146, '2', 'Match the halves with že.'), Book('PS', 43, '1', 'Finish the sentences with že.'), Write('Write your že sentences here.', 4, 'Vím, že… Jsem rád, že…', [['že']]), Link('Shops and services', 'ww:resource/35001501/l3-obchody-a-služby'), Book('U', 154, '8', 'Prepare the monologue, then say it aloud.')]],
['2026-10-22', [Link('Accusative pronouns', 'ww:resource/62197485/akuzativ-osobních-zájmen'), Link('Numbers 0 to 100', 'ww:cs/resource/64328447/číslovky-0-100'), Link('Numbers 0 to 1000', 'ww:cs/resource/38384737/čísla-0-1000-numbers-in-czech'), Link('Exercise', 'la:pyzardfva20')]],
['2026-10-21', [Link('Pro, na, za', 'ww:cs/resource/95006747/prepozice-pro-na-za'), Link('Verbs with the accusative', 'ww:resource/80221581/akuzativ-verba'), Book('U', 144, '2', 'Fill in the prepositions.', 'U144/2', 'Learn the verb together with its preposition: čekat na, zajímat se o, děkovat za.'), Book('PS', 34, '3', 'Which word does not belong?', 'PS34/3'), Book('PS', 35, '4', 'Fill in the words.', 'PS34/4'), Book('U', 129, '2b', 'Find the word in the text.', 'U129/2'), Book('PS', 37, '1', 'Write the plural.', 'PS37/1'), Link('Exercise', 'la:ppdivj8xk20'), Link('In a shop', 'https://www.mozaika.eu/cestina-pro-cizince-online-dialog-v-obchode-pravopis-uroven-a1/')]],
['2026-10-20', [Link('Present tense and accusative', 'ww:resource/34545543/l2-prézent-akuzativ'), Book('U', 125, '1a', 'Match the replies.', 'U125/1a'), Book('U', 125, '1b', 'Match the halves.', 'U125/1b'), Link('Rád, líbit se, chutnat', 'https://quizlet.com/cz/527399078/mit-rad-x-rad-x-libit-se-x-chutnat-x-nesnaset-flash-cards/')]],
['2026-10-19', [Book('U', 100, '6a and 6b', 'What are you buying, and what are you looking for?'), Link('Daily routine', 'ww:cs/resource/28566577/denní-režim'), Write('Due 23. 10.: Moje rodina.', 6, 'Mám malou rodinu. Moje maminka se jmenuje…'), Write('Textbook page 77, exercise 7a: what is typical for a country?', 4, 'Pro Itálii je typická pizza…')]],
['2026-10-16', [Link('Rád, ráda', 'ww:resource/4177750/čeština-pro-cizince/l2-rád-a'), Book('U', 74, '1 to 7a', 'What is typical for each country?'), Link('Video', 'https://youtu.be/pECBGc0S_LE'), Link('Trdelník video', 'https://youtu.be/2zEC237h6Zg'), Write('Je trdelník tradiční české jídlo? Co je tradiční české jídlo?', 2, 'Trdelník není…')]],
['2026-10-15', [Link('Family 1', 'ww:cs/resource/29591641/rodina'), Link('Family 2', 'ww:cs/resource/8046374/rodina'), Link('Family, harder 1', 'ww:cs/resource/19706086/rodina'), Link('Family, harder 2', 'ww:cs/resource/38552705/čeština-pro-cizince/rodina'), Link('Interactive exercise', 'https://view.genially.com/61fa3b2be4c62b001468a47d'), Link('Accusative flash cards', 'https://quizlet.com/665619211/a1_akuzativ-flash-cards/'), Book('U', 99, '3', 'Adjective and noun in the accusative.', 'U98/3', W4)]],
['2026-10-14', [Link('Exercise 1', 'la:pqawwaysk20'), Link('Exercise 2', 'la:p8dgsqa0j20'), Book('U', 98, '2', 'Put the words into the accusative.', 'U98/2', W4)]],
['2026-10-13', [Link('Parts of the day', 'ww:cs/resource/83870321/části-dne'), Link('Days of the week', 'ww:cs/resource/32512099/dny-v-týdnu-kdy'), Write('Describe your room.', 4, 'Vpravo je moderní křeslo. Vlevo je stěna. Tam jsou hodiny.', [['je', 'jsou']])]],
];
