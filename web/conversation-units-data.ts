// Localized two-speaker conversation units, split out of languages.ts
// (which has a per-file size limit). `texts` are flat arrays in the exact
// line order of CONVERSATION_UNITS in languages.ts: 42 lines per language
// (4+5+5+4+4+4+4+4+4+4). languages.ts merges these into its builder, which
// reuses each English unit's id, speakers, and Indonesian meaning per line.
export interface LocalizedConversationData {
  titles?: string[];
  texts: string[];
  pronounced?: string[];
  pinyin?: string[];
}

export const LOCALIZED_CONVERSATION_DATA_EXTRA: Record<string, LocalizedConversationData> = {
  id: {
    texts: [
      'Halo! Apa kabarmu hari ini?', 'Hai! Saya Rian. Senang bertemu denganmu.', 'Saya Maya. Kamu dari mana?', 'Saya dari Jakarta. Kamu bagaimana?',
      'Apa makanan favoritmu?', 'Saya suka rendang. Rasanya kaya dan pedas.', 'Saya juga! Saya bisa makan rendang setiap hari.', 'Kamu suka yang pedas atau tidak pedas?', 'Pedas, tolong. Dengan nasi hangat, sempurna!',
      'Permisi, bisakah kamu membantuku?', 'Tentu. Apa yang kamu butuhkan?', 'Bisakah kamu mengulangnya lebih pelan?', 'Tentu. Kita coba lagi, pelan-pelan.', 'Terima kasih banyak atas bantuanmu.',
      'Jam berapa kamu bangun setiap hari?', 'Saya bangun jam lima pagi.', 'Saya berlatih berbicara Inggris sepuluh menit setiap hari.', 'Bagus sekali. Langkah kecil setiap hari itu berhasil.',
      'Ceritakan tentang keluargamu.', 'Saya tinggal dengan orang tua dan adik saya.', 'Apakah kamu sering makan malam dengan keluargamu?', 'Ya, kami makan bersama setiap malam.',
      'Apa hobimu?', 'Hobiku melukis pada akhir pekan. Itu membantuku rileks.', 'Kedengarannya seru. Kamu melukis dengan teman?', 'Kadang-kadang. Kami melukis bersama di taman.',
      'Permisi, di mana stasiun terdekat?', 'Di sana, di sebelah pasar.', 'Terima kasih. Saya punya reservasi atas nama Bastian.', 'Selamat datang! Kamarmu sudah siap.',
      'Saya mau segelas air, tolong.', 'Apakah kamu mau makanan juga?', 'Makanan ini enak sekali. Terima kasih, koki!', 'Sama-sama. Selamat makan!',
      'Berapa harga tas ini?', 'Harganya seratus ribu rupiah.', 'Apakah ada ukuran yang lebih kecil?', 'Ada. Ini dia. Silakan periksa dulu.',
      'Cuaca hari ini cerah. Mau jalan-jalan?', 'Ide bagus! Kita pergi Sabtu pagi.', 'Saya suka menonton film pada Jumat malam bersama keluarga.', 'Sampai jumpa besok. Semoga harimu menyenangkan!',
    ],
  },
  jv: {
    texts: [
      'Halo! Pripun kabar sampeyan dinten menika?', 'Hai! Kula Rian. Seneng ketemu sampeyan.', 'Kula Maya. Sampeyan saking pundi?', 'Kula saking Jakarta. Sampeyan piye?',
      'Panganan favorit sampeyan menapa?', 'Kula remen rendang. Rasane gurih lan pedhes.', 'Kula ugi! Kula saget nedha rendang saben dinten.', 'Sampeyan remen sing pedhes utawi boten pedhes?', 'Pedhes, mangga. Sareng sekul anget, sampurna!',
      'Nyuwun sewu, saget nulung kula?', 'Mesthi. Menapa ingkang sampeyan betahaken?', 'Saget ngulangi langkung alon?', 'Mesthi. Ayo kita cobi malih, alon-alon.', 'Matur nuwun sanget pitulunganipun.',
      'Jam pinten sampeyan tangi saben dinten?', 'Kula tangi jam lima enjing.', 'Kula latihan ngomong Inggris sepuluh menit saben dinten.', 'Sae sanget. Langkah alit saben dinten menika migunani.',
      'Critakna bab kulawarga sampeyan.', 'Kula manggen sareng tiyang sepuh lan adhi kula.', 'Punapa sampeyan asring dhahar ndalu sareng kulawarga?', 'Inggih, kula dhahar sesarengan saben ndalu.',
      'Menapa hobi sampeyan?', 'Hobi kula nglukis ing akhir pekan. Menika maringi kula tentrem.', 'Kadosipun seru. Sampeyan nglukis sareng rencang?', 'Kadang-kadang. Kula nglukis sesarengan ing taman.',
      'Nyuwun sewu, pundi stasiun paling celak?', 'Ing mrika, ing sisih pasar.', 'Matur nuwun. Kula gadhah reservasi atas nami Bastian.', 'Sugeng rawuh! Kamar sampeyan sampun siyap.',
      'Kula pengin segelas toya, mangga.', 'Punapa sampeyan purun nedha?', 'Panganan menika eco sanget. Matur nuwun, koki!', 'Sami-sami. Sugeng dhahar!',
      'Pinten reginipun tas menika?', 'Reginipun satus ewu rupiah.', 'Punapa wonten ukuran ingkang langkung alit?', 'Wonten. Menika. Mangga dipunpriksa rumiyin.',
      'Cuaca dinten menika cerah. Badhe mlampah-mlampah?', 'Ide sae! Ayo tindak Sabtu enjing.', 'Kula remen nonton film ing Jumat ndalu sareng kulawarga.', 'Ngantos mbenjing. Mugi dinten sampeyan sae!',
    ],
  },
  su: {
    texts: [
      'Halo! Kumaha damang dinten ieu?', 'Hai! Abdi Rian. Bingah tepang sareng anjeun.', 'Abdi Maya. Anjeun ti mana?', 'Abdi ti Jakarta. Anjeun kumaha?',
      'Naon kadaharan karesep anjeun?', 'Abdi resep rendang. Rasana beunghar sareng lada.', 'Abdi oge! Abdi tiasa tuang rendang unggal dinten.', 'Anjeun resep anu lada atanapi henteu lada?', 'Lada, mangga. Sareng sangu haneut, sampurna!',
      'Punten, naha anjeun tiasa ngabantosan abdi?', 'Tangtu. Naon anu dipikabutuh ku anjeun?', 'Naha anjeun tiasa ngulang deui langkung lalaunan?', 'Tangtu. Urang cobi deui, lalaunan.', 'Hatur nuhun pisan kana bantosanana.',
      'Tabuh sabaraha anjeun hudang unggal dinten?', 'Abdi hudang tabuh lima isuk.', 'Abdi latihan nyarita Inggeris sapuluh menit unggal dinten.', 'Saé pisan. Lengkah leutik unggal dinten téh hasil.',
      'Caritakeun ngeunaan kulawarga anjeun.', 'Abdi cicing sareng sepuh sareng adi abdi.', 'Naha anjeun sering tuang peuting sareng kulawarga?', 'Muhun, kami tuang babarengan unggal peuting.',
      'Naon hobi anjeun?', 'Hobi abdi ngalukis dina tungtung minggu. Éta ngabantosan abdi santai.', 'Kadéngé seru. Anjeun ngalukis sareng babaturan?', 'Sakapeung. Kami ngalukis babarengan di taman.',
      'Punten, di mana setasion pangcaketna?', 'Di dinya, di gigireun pasar.', 'Hatur nuhun. Abdi gaduh reservasi atas nami Bastian.', 'Wilujeng sumping! Kamar anjeun tos siap.',
      'Abdi hoyong sagelas cai, punten.', 'Naha anjeun hoyong tuangeun oge?', 'Kadaharan ieu raos pisan. Hatur nuhun, koki!', 'Sami-sami. Wilujeng tuang!',
      'Sabaraha harga tas ieu?', 'Hargana saratus rebu rupiah.', 'Naha aya ukuran anu langkung leutik?', 'Aya. Ieu. Mangga dipariksa heula.',
      'Cuaca dinten ieu cerah. Badé jalan-jalan?', 'Ide saé! Urang angkat dinten Saptu isuk.', 'Abdi resep nonton pilem dina peuting Jumaah sareng kulawarga.', 'Nepang deui énjing. Wilujeng dinten anu saé!',
    ],
  },
  tl: {
    texts: [
      'Kamusta! Kumusta ka ngayon?', 'Hi! Ako si Rian. Ikinagagalak kitang makilala.', 'Ako si Maya. Saan ka galing?', 'Galing ako sa Jakarta. Ikaw?',
      'Ano ang paborito mong pagkain?', 'Mahal ko ang rendang. Mayaman ito at maanghang.', 'Ako rin! Kaya kong kumain ng rendang araw-araw.', 'Gusto mo ba ng maanghang o hindi maanghang?', 'Maanghang, please. Perpekto kasama ang mainit na kanin!',
      'Paumanhin, maaari mo ba akong tulungan?', 'Siyempre. Ano ang kailangan mo?', 'Maaari mo bang ulitin nang mas mabagal?', 'Sige. Subukan natin ulit, dahan-dahan.', 'Maraming salamat sa tulong mo.',
      'Anong oras ka gumigising araw-araw?', 'Gumigising ako ng alas-singko ng umaga.', 'Nagsasanay akong magsalita ng Ingles ng sampung minuto araw-araw.', 'Magaling! Ang maliliit na hakbang araw-araw ay epektibo.',
      'Sabihin mo sa akin ang tungkol sa pamilya mo.', 'Nakatira ako kasama ang mga magulang ko at kapatid kong babae.', 'Madalas ka ba kumain ng hapunan kasama ang pamilya mo?', 'Oo, sabay-sabay kaming kumakain tuwing gabi.',
      'Ano ang libangan mo?', 'Ang libangan ko ay magpinta tuwing katapusan ng linggo. Nakakarelax ito.', 'Mukhang masaya. Nagpipinta ka ba kasama ang mga kaibigan?', 'Minsan. Nagpipinta kami nang magkasama sa parke.',
      'Paumanhin, saan ang pinakamalapit na istasyon?', 'Nandoon, sa tabi ng palengke.', 'Salamat. May reserbasyon ako sa pangalang Bastian.', 'Maligayang pagdating! Handa na ang kuwarto mo.',
      'Gusto ko ng isang basong tubig, pakiusap.', 'Gusto mo rin ba ng makakain?', 'Napakasarap ng pagkaing ito. Salamat, chef!', 'Walang anuman. Kain na!',
      'Magkano ang bag na ito?', 'Isang daang libong rupiah.', 'Mayroon ba nito sa mas maliit na sukat?', 'Oo. Heto. Pakisuri muna.',
      'Maganda ang panahon ngayon. Maglakad-lakad tayo?', 'Magandang ideya! Pumunta tayo sa Sabado ng umaga.', 'Gusto kong manood ng mga pelikula tuwing Biyernes ng gabi kasama ang pamilya ko.', 'Magkita-kita tayo bukas. Magandang araw!',
    ],
  },
  es: {
    texts: [
      '¡Hola! ¿Cómo estás hoy?', '¡Hola! Soy Rian. Encantado de conocerte.', 'Soy Maya. ¿De dónde eres?', 'Soy de Yakarta. ¿Y tú?',
      '¿Cuál es tu comida favorita?', 'Me encanta el rendang. Es rico y picante.', '¡Yo también! Podría comer rendang todos los días.', '¿Te gusta picante o no picante?', '¡Picante, por favor! Con arroz caliente, ¡perfecto!',
      'Perdón, ¿podrías ayudarme, por favor?', 'Por supuesto. ¿Qué necesitas?', '¿Podrías repetir eso más despacio, por favor?', 'Claro. Lo intentamos otra vez, despacio.', 'Muchas gracias por tu ayuda.',
      '¿A qué hora te despiertas cada día?', 'Me despierto a las cinco de la mañana.', 'Practico hablar inglés diez minutos cada día.', '¡Qué bien! Los pasos pequeños cada día funcionan.',
      'Cuéntame sobre tu familia.', 'Vivo con mis padres y mi hermana.', '¿Sueles cenar con tu familia?', 'Sí, comemos juntos cada noche.',
      '¿Cuál es tu pasatiempo?', 'Mi pasatiempo es pintar los fines de semana. Me ayuda a relajarme.', 'Suena divertido. ¿Pintas con amigos?', 'A veces. Pintamos juntos en el parque.',
      'Perdón, ¿dónde está la estación más cercana?', 'Está allí, junto al mercado.', 'Gracias. Tengo una reserva a nombre de Bastian.', '¡Bienvenido! Tu habitación está lista.',
      'Quisiera un vaso de agua, por favor.', '¿Quieres algo de comer también?', 'Esta comida está deliciosa. ¡Gracias, chef!', 'De nada. ¡Que aproveche!',
      '¿Cuánto cuesta este bolso?', 'Cuesta cien mil rupias.', '¿Lo tienes en una talla más pequeña?', 'Sí. Aquí tienes. Por favor, revísalo primero.',
      'El tiempo está bonito hoy. ¿Damos un paseo?', '¡Buena idea! Vamos el sábado por la mañana.', 'Me encanta ver películas los viernes por la noche con mi familia.', 'Hasta mañana. ¡Que tengas un gran día!',
    ],
  },
  fr: {
    texts: [
      'Bonjour ! Comment vas-tu aujourd’hui ?', 'Salut ! Je suis Rian. Enchanté de te rencontrer.', 'Je suis Maya. Tu viens d’où ?', 'Je viens de Jakarta. Et toi ?',
      'Quel est ton plat préféré ?', 'J’adore le rendang. Il est riche et épicé.', 'Moi aussi ! Je pourrais manger du rendang tous les jours.', 'Tu aimes épicé ou pas épicé ?', 'Épicé, s’il te plaît. Avec du riz chaud, c’est parfait !',
      'Excuse-moi, pourrais-tu m’aider, s’il te plaît ?', 'Bien sûr. De quoi as-tu besoin ?', 'Pourrais-tu répéter plus lentement, s’il te plaît ?', 'Bien sûr. Essayons encore, doucement.', 'Merci beaucoup pour ton aide.',
      'À quelle heure te lèves-tu chaque jour ?', 'Je me lève à cinq heures du matin.', 'Je pratique l’anglais dix minutes chaque jour.', 'C’est super. Les petits pas chaque jour marchent.',
      'Parle-moi de ta famille.', 'Je vis avec mes parents et ma sœur.', 'Tu dînes souvent avec ta famille ?', 'Oui, nous mangeons ensemble chaque soir.',
      'Quel est ton passe-temps ?', 'Mon passe-temps, c’est peindre le week-end. Ça m’aide à me détendre.', 'Ça a l’air sympa. Tu peins avec des amis ?', 'Parfois. Nous peignons ensemble au parc.',
      'Excuse-moi, où est la gare la plus proche ?', 'C’est là-bas, à côté du marché.', 'Merci. J’ai une réservation au nom de Bastian.', 'Bienvenue ! Ta chambre est prête.',
      'Je voudrais un verre d’eau, s’il te plaît.', 'Tu veux aussi quelque chose à manger ?', 'Ce plat est délicieux. Merci, chef !', 'De rien. Bon appétit !',
      'Combien coûte ce sac ?', 'Il coûte cent mille roupies.', 'Tu l’as en plus petite taille ?', 'Oui. Le voici. Vérifie-le d’abord, s’il te plaît.',
      'Le temps est beau aujourd’hui. On va se promener ?', 'Bonne idée ! Allons-y samedi matin.', 'J’adore regarder des films le vendredi soir avec ma famille.', 'À demain. Passe une excellente journée !',
    ],
  },
  de: {
    texts: [
      'Hallo! Wie geht es dir heute?', 'Hi! Ich bin Rian. Freut mich, dich kennenzulernen.', 'Ich bin Maya. Woher kommst du?', 'Ich komme aus Jakarta. Und du?',
      'Was ist dein Lieblingsessen?', 'Ich liebe Rendang. Es ist reichhaltig und scharf.', 'Ich auch! Ich könnte jeden Tag Rendang essen.', 'Magst du es scharf oder mild?', 'Scharf, bitte. Mit warmem Reis ist es perfekt!',
      'Entschuldigung, kannst du mir bitte helfen?', 'Natürlich. Was brauchst du?', 'Kannst du das bitte langsamer wiederholen?', 'Gerne. Lass es uns langsam noch einmal versuchen.', 'Vielen Dank für deine Hilfe.',
      'Um wie viel Uhr wachst du jeden Tag auf?', 'Ich wache um fünf Uhr morgens auf.', 'Ich übe jeden Tag zehn Minuten, Englisch zu sprechen.', 'Das ist toll. Kleine Schritte jeden Tag wirken.',
      'Erzähl mir von deiner Familie.', 'Ich lebe mit meinen Eltern und meiner Schwester.', 'Isst du oft mit deiner Familie zu Abend?', 'Ja, wir essen jeden Abend zusammen.',
      'Was ist dein Hobby?', 'Mein Hobby ist Malen am Wochenende. Das hilft mir, mich zu entspannen.', 'Das klingt lustig. Malst du mit Freunden?', 'Manchmal. Wir malen zusammen im Park.',
      'Entschuldigung, wo ist der nächste Bahnhof?', 'Dort drüben, neben dem Markt.', 'Danke. Ich habe eine Reservierung auf den Namen Bastian.', 'Willkommen! Dein Zimmer ist bereit.',
      'Ich hätte gern ein Glas Wasser, bitte.', 'Möchtest du auch etwas zu essen?', 'Dieses Essen ist köstlich. Danke, Chef!', 'Gern geschehen. Guten Appetit!',
      'Wie viel kostet diese Tasche?', 'Sie kostet einhunderttausend Rupiah.', 'Hast du sie in einer kleineren Größe?', 'Ja. Hier bitte. Prüfe sie zuerst.',
      'Das Wetter ist heute schön. Gehen wir spazieren?', 'Tolle Idee! Gehen wir am Samstagmorgen.', 'Ich schaue freitags abends gern Filme mit meiner Familie.', 'Bis morgen. Hab einen schönen Tag!',
    ],
  },
  pt: {
    texts: [
      'Olá! Como você está hoje?', 'Oi! Eu sou o Rian. Prazer em conhecê-lo.', 'Eu sou a Maya. De onde você é?', 'Sou de Jacarta. E você?',
      'Qual é a sua comida favorita?', 'Eu adoro rendang. É rico e picante.', 'Eu também! Eu poderia comer rendang todos os dias.', 'Você gosta picante ou não picante?', 'Picante, por favor. Com arroz quente, é perfeito!',
      'Com licença, você poderia me ajudar, por favor?', 'Claro. Do que você precisa?', 'Você poderia repetir isso mais devagar, por favor?', 'Claro. Vamos tentar de novo, devagar.', 'Muito obrigado pela sua ajuda.',
      'A que horas você acorda todos os dias?', 'Acordo às cinco da manhã.', 'Pratico falar inglês dez minutos todos os dias.', 'Que ótimo. Pequenos passos todos os dias funcionam.',
      'Conte-me sobre a sua família.', 'Moro com meus pais e minha irmã.', 'Você costuma jantar com a sua família?', 'Sim, comemos juntos todas as noites.',
      'Qual é o seu passatempo?', 'Meu passatempo é pintar nos fins de semana. Isso me ajuda a relaxar.', 'Parece divertido. Você pinta com amigos?', 'Às vezes. Pintamos juntos no parque.',
      'Com licença, onde fica a estação mais próxima?', 'Ali, ao lado do mercado.', 'Obrigado. Tenho uma reserva em nome de Bastian.', 'Bem-vindo! Seu quarto está pronto.',
      'Eu gostaria de um copo de água, por favor.', 'Você quer algo para comer também?', 'Esta comida está deliciosa. Obrigado, chef!', 'De nada. Bom apetite!',
      'Quanto custa esta bolsa?', 'Custa cem mil rúpias.', 'Você tem em um tamanho menor?', 'Sim. Aqui está. Por favor, verifique primeiro.',
      'O tempo está bonito hoje. Vamos passear?', 'Ótima ideia! Vamos no sábado de manhã.', 'Adoro assistir a filmes nas noites de sexta-feira com minha família.', 'Até amanhã. Tenha um ótimo dia!',
    ],
  },
  it: {
    texts: [
      'Ciao! Come stai oggi?', 'Ciao! Sono Rian. Piacere di conoscerti.', 'Sono Maya. Da dove vieni?', 'Vengo da Giacarta. E tu?',
      'Qual è il tuo cibo preferito?', 'Amo il rendang. È ricco e piccante.', 'Anch’io! Potrei mangiare rendang ogni giorno.', 'Ti piace piccante o non piccante?', 'Piccante, per favore. Con riso caldo è perfetto!',
      'Scusa, potresti aiutarmi, per favore?', 'Certo. Cosa ti serve?', 'Potresti ripetere più lentamente, per favore?', 'Certo. Proviamo di nuovo, lentamente.', 'Grazie mille per il tuo aiuto.',
      'A che ora ti svegli ogni giorno?', 'Mi sveglio alle cinque del mattino.', 'Mi alleno a parlare inglese dieci minuti al giorno.', 'È fantastico. Piccoli passi ogni giorno funzionano.',
      'Raccontami della tua famiglia.', 'Vivo con i miei genitori e mia sorella.', 'Ceni spesso con la tua famiglia?', 'Sì, mangiamo insieme ogni sera.',
      'Qual è il tuo hobby?', 'Il mio hobby è dipingere nei fine settimana. Mi aiuta a rilassarmi.', 'Sembra divertente. Dipingi con gli amici?', 'A volte. Dipingiamo insieme nel parco.',
      'Scusa, dov’è la stazione più vicina?', 'Laggiù, accanto al mercato.', 'Grazie. Ho una prenotazione a nome Bastian.', 'Benvenuto! La tua stanza è pronta.',
      'Vorrei un bicchiere d’acqua, per favore.', 'Vuoi anche qualcosa da mangiare?', 'Questo cibo è delizioso. Grazie, chef!', 'Prego. Buon appetito!',
      'Quanto costa questa borsa?', 'Costa centomila rupie.', 'Ce l’hai in una taglia più piccola?', 'Sì. Ecco. Controllala prima, per favore.',
      'Oggi il tempo è bello. Facciamo una passeggiata?', 'Ottima idea! Andiamo sabato mattina.', 'Amo guardare film il venerdì sera con la mia famiglia.', 'A domani. Buona giornata!',
    ],
  },
  nl: {
    texts: [
      'Hallo! Hoe gaat het vandaag met je?', 'Hoi! Ik ben Rian. Leuk je te ontmoeten.', 'Ik ben Maya. Waar kom je vandaan?', 'Ik kom uit Jakarta. En jij?',
      'Wat is je favoriete eten?', 'Ik hou van rendang. Het is rijk en pittig.', 'Ik ook! Ik zou elke dag rendang kunnen eten.', 'Hou je van pittig of niet pittig?', 'Pittig, alsjeblieft. Met warme rijst is het perfect!',
      'Pardon, kun je me helpen, alsjeblieft?', 'Natuurlijk. Wat heb je nodig?', 'Kun je dat langzamer herhalen, alsjeblieft?', 'Natuurlijk. Laten we het langzaam nog eens proberen.', 'Heel erg bedankt voor je hulp.',
      'Hoe laat sta je elke dag op?', 'Ik sta om vijf uur ’s ochtends op.', 'Ik oefen elke dag tien minuten Engels spreken.', 'Dat is geweldig. Kleine stappen elke dag werken.',
      'Vertel me over je familie.', 'Ik woon met mijn ouders en mijn zus.', 'Eet je vaak samen met je familie?', 'Ja, we eten elke avond samen.',
      'Wat is je hobby?', 'Mijn hobby is schilderen in het weekend. Het helpt me ontspannen.', 'Dat klinkt leuk. Schilder je met vrienden?', 'Soms. We schilderen samen in het park.',
      'Pardon, waar is het dichtstbijzijnde station?', 'Daar, naast de markt.', 'Dank je. Ik heb een reservering op naam van Bastian.', 'Welkom! Je kamer is klaar.',
      'Ik wil graag een glas water, alstublieft.', 'Wil je ook iets te eten?', 'Dit eten is heerlijk. Dank je, chef!', 'Graag gedaan. Eet smakelijk!',
      'Hoeveel kost deze tas?', 'Hij kost honderdduizend roepia.', 'Heb je deze in een kleinere maat?', 'Ja. Hier is hij. Controleer hem eerst, alsjeblieft.',
      'Het weer is vandaag mooi. Zullen we gaan wandelen?', 'Geweldig idee! Laten we zaterdagochtend gaan.', 'Ik kijk graag films op vrijdagavond met mijn familie.', 'Tot morgen. Fijne dag!',
    ],
  },
  ja: {
    texts: [
      'こんにちは！今日は元気ですか？', 'こんにちは！私はリアンです。会えてうれしいです。', '私はマヤです。どこから来ましたか？', 'ジャカルタから来ました。あなたは？',
      'あなたの一番好きな食べ物は何ですか？', 'レンダンが大好きです。濃厚で辛いです。', '私もです！毎日レンダンを食べられます。', '辛いのが好きですか、それとも辛くないのが好きですか？', '辛いのをください。温かいご飯と一緒に、完璧です！',
      'すみません、助けてもらえますか？', 'もちろん。何が必要ですか？', 'もう少しゆっくり繰り返してもらえますか？', 'もちろんです。ゆっくりもう一度試してみましょう。', '助けてくれてどうもありがとうございます。',
      '毎日何時に起きますか？', '朝5時に起きます。', '毎日10分、英語を話す練習をします。', '素晴らしいですね。毎日の小さな一歩が効きます。',
      'あなたの家族について教えてください。', '両親と妹と一緒に住んでいます。', '家族とよく夕食を一緒に食べますか？', 'はい。毎晩一緒に食べます。',
      'あなたの趣味は何ですか？', '週末に絵を描くのが趣味です。リラックスできます。', '楽しそうですね。友達と一緒に絵を描きますか？', 'ときどきです。公園で一緒に描きます。',
      'すみません、一番近い駅はどこですか？', 'あちらです。市場の隣です。', 'ありがとうございます。Bastianの名前で予約しています。', 'ようこそ！お部屋の準備ができています。',
      '水を一杯ください、お願いします。', '何か食べますか？', 'この料理はとてもおいしいです。シェフ、ありがとうございます！', 'どういたしまして。ゆっくりどうぞ！',
      'このバッグはいくらですか？', '10万ルピアです。', 'もっと小さいサイズはありますか？', 'あります。どうぞ。まず確認してください。',
      '今日はいい天気ですね。散歩しましょう？', 'いい考えですね！土曜の朝に行きましょう。', '金曜の夜に家族と映画を見るのが好きです。', 'また明日。良い一日をお過ごしください！',
    ],
    pronounced: [
      'kon-ni-chi-wa! kyo-wa gen-ki desu ka?', 'kon-ni-chi-wa! wa-ta-shi wa Ri-an desu. a-e-te u-re-shi-i desu.', 'wa-ta-shi wa Ma-ya desu. do-ko ka-ra ki-ma-shi-ta ka?', 'ja-kar-ta ka-ra ki-ma-shi-ta. a-na-ta wa?',
      'a-na-ta no i-chi-ban su-ki na ta-be-mo-no wa nan desu ka?', 'ren-dan ga dai-su-ki desu. ko-ku ga a-te ka-ra-i desu.', 'wa-ta-shi mo desu! mai-ni-chi ren-dan wo ta-be-ra-re-ma-su.', 'ka-ra-i no ga su-ki desu ka, so-re to-mo ka-ra-ku-na-i no ga su-ki desu ka?', 'ka-ra-i no wo ku-da-sai. a-ta-ta-ka-i go-han to is-sho ni, kan-pe-ki desu!',
      'su-mi-ma-sen, ta-su-ke-te mo-ra-e-ma-su ka?', 'mo-chi-ron. na-ni ga hi-tsu-yo desu ka?', 'mo-o su-ko-shi yuk-ku-ri ku-ri-ka-e-shi-te mo-ra-e-ma-su ka?', 'mo-chi-ron desu. yuk-ku-ri mo-o i-chi-do ta-me-shi-te mi-ma-sho.', 'ta-su-ke-te ku-re-te do-o-mo a-ri-ga-to-o go-zai-ma-su.',
      'mai-ni-chi nan-ji ni o-ki-ma-su ka?', 'a-sa go-ji ni o-ki-ma-su.', 'mai-ni-chi jup-pun, ei-go wo ha-na-su ren-shu-o shi-ma-su.', 'su-ba-ra-shi-i desu ne. mai-ni-chi no chi-i-sa-na ip-po ga ki-ki-ma-su.',
      'a-na-ta no ka-zo-ku ni tsu-i-te o-shi-e-te ku-da-sai.', 'ryo-o-shin to i-mo-o-to to is-sho ni sun-de i-ma-su.', 'ka-zo-ku to yo-ku yu-u-sho-ku wo is-sho ni ta-be-ma-su ka?', 'hai. mai-ban is-sho ni ta-be-ma-su.',
      'a-na-ta no shu-mi wa nan desu ka?', 'shu-u-ma-tsu ni e wo ka-ku no ga shu-mi desu. ri-rak-kusu de-ki-ma-su.', 'ta-no-shi-so-o desu ne. to-mo-da-chi to is-sho ni e wo ka-ki-ma-su ka?', 'to-ki-do-ki desu. ko-o-en de is-sho ni ka-ki-ma-su.',
      'su-mi-ma-sen, i-chi-ban chi-ka-i e-ki wa do-ko desu ka?', 'a-chi-ra desu. i-chi-ba no to-na-ri desu.', 'a-ri-ga-to-o go-zai-ma-su. Bas-ti-an no na-ma-e de yo-ya-ku shi-te i-ma-su.', 'yo-o-ko-so! o-he-ya no jun-bi ga de-ki-te i-ma-su.',
      'mi-zu wo ip-pai ku-da-sai, o-ne-gai shi-ma-su.', 'na-ni-ka ta-be-ma-su ka?', 'ko-no ryo-o-ri wa to-te-mo o-i-shi-i desu. she-fu, a-ri-ga-to-o go-zai-ma-su!', 'do-o i-ta-shi-ma-shi-te. yuk-ku-ri do-o-zo!',
      'ko-no bag-gu wa i-ku-ra desu ka?', 'ju-u-man ru-pi-a desu.', 'mot-to chi-i-sa-i sai-zu wa a-ri-ma-su ka?', 'a-ri-ma-su. do-o-zo. ma-zu ka-ku-nin shi-te ku-da-sai.',
      'kyo-o wa i-i ten-ki desu ne. san-po shi-ma-sho?', 'i-i kan-ga-e desu ne! do-yo-o no a-sa ni i-ki-ma-sho.', 'kin-yo-o no yo-ru ni ka-zo-ku to ei-ga wo mi-ru no ga su-ki desu.', 'ma-ta a-su-ta. yo-i i-chi-ni-chi wo o-su-go-shi ku-da-sai!',
    ],
  },
  ar: {
    texts: [
      'مرحبا! كيف حالك اليوم؟', 'مرحبا! أنا ريان. سعيد بلقائك.', 'أنا مايا. من أين أنت؟', 'أنا من جاكرتا. وأنت؟',
      'ما طعامك المفضل؟', 'أحب الرندان. إنه غني وحار.', 'وأنا أيضاً! أستطيع أكل الرندان كل يوم.', 'هل تحب الحار أم غير الحار؟', 'الحار من فضلك. مع الأرز الساخن، إنه مثالي!',
      'عذراً، هل يمكنك مساعدتي؟', 'بالتأكيد. ماذا تحتاج؟', 'هل يمكنك تكرار ذلك ببطء أكثر؟', 'بالتأكيد. لنحاول مرة أخرى ببطء.', 'شكراً جزيلاً على مساعدتك.',
      'في أي ساعة تستيقظ كل يوم؟', 'أستيقظ في الساعة الخامسة صباحاً.', 'أتدرب على التحدث بالإنجليزية عشر دقائق كل يوم.', 'رائع. الخطوات الصغيرة كل يوم تنجح.',
      'حدثني عن عائلتك.', 'أعيش مع والديّ وأختي.', 'هل تتناول العشاء مع عائلتك غالباً؟', 'نعم، نأكل معاً كل مساء.',
      'ما هي هوايتك؟', 'هوايتي الرسم في عطلة نهاية الأسبوع. إنه يساعدني على الاسترخاء.', 'يبدو ممتعاً. هل ترسم مع أصدقائك؟', 'أحياناً. نرسم معاً في الحديقة.',
      'عذراً، أين أقرب محطة؟', 'هناك، بجانب السوق.', 'شكراً. لدي حجز باسم باستيان.', 'مرحباً بك! غرفتك جاهزة.',
      'أريد كوب ماء من فضلك.', 'هل تريد شيئاً لتأكله أيضاً؟', 'هذا الطعام لذيذ جداً. شكراً أيها الطاهي!', 'على الرحب والسعة. بالهناء والشفاء!',
      'كم سعر هذه الحقيبة؟', 'مئة ألف روبية.', 'هل يوجد مقاس أصغر؟', 'نعم. تفضل. يرجى التحقق أولاً.',
      'الطقس جميل اليوم. هل نتمشى؟', 'فكرة جيدة! لنذهب صباح السبت.', 'أحب مشاهدة الأفلام مساء الجمعة مع عائلتي.', 'أراك غداً. نهار سعيد!',
    ],
    pronounced: [
      'mar-ha-ban! kay-fa ha-lu-ka al-yawm?', 'mar-ha-ban! a-na riyan. sa-eed bi-li-qa-i-ka.', 'a-na maya. min ay-na an-ta?', 'a-na min ja-kar-ta. wa-an-ta?',
      'ma ta-a-mu-ka al-muf-ad-dal?', 'u-hib-bu ar-ran-dan. in-na-hu gha-ni-yun wa-har-run.', 'wa-a-na ay-dan! as-ta-tee-u ak-la ar-ran-dan kul-la yawm.', 'hal tu-hib-bu al-har-ra am ghayr al-har?', 'al-har, min fad-lik. ma-a al-ar-ruzi as-sa-khin, in-na-hu mi-tha-li!',
      'udh-ran, hal yum-ki-nu-ka mu-sa-a-da-ti?', 'bi-at-ta-keed. ma-dha tah-ta-j?', 'hal yum-ki-nu-ka tak-ra-ra dha-li-ka bi-but-in ak-thar?', 'bi-at-ta-keed. li-nu-ha-wil mar-ra ukh-ra bi-but.', 'shuk-ran ja-zee-lan a-la mu-sa-a-da-ti-ka.',
      'fee ayy sa-a-tin tas-tay-qith kul-la yawm?', 'as-tay-qith fee as-sa-a al-kha-mi-sa sa-ba-han.', 'a-ta-da-ra-bu a-la at-ta-had-du-th bil-in-glee-zee-yya ash-ra da-qa-iq kul-la yawm.', 'ra-i-un. al-khu-tu-wat as-sa-ghee-ra kul-la yawm tan-jah.',
      'had-dith-nee an aa-i-la-ti-ka.', 'a-eeshu ma-a wa-li-day-ya wa-ukh-tee.', 'hal ta-ta-na-wal al-a-shaa ma-a aa-i-la-ti-ka gha-li-ban?', 'na-am, na-ku-lu ma-an kul-la ma-saa.',
      'ma hee hi-wa-ya-tu-ka?', 'hi-wa-ya-tee ar-ras-mu fee ut-lat ni-ha-yat al-us-bu. in-na-hu yu-saa-i-du-nee a-la al-is-tir-khaa.', 'ya-bu-du mum-ti-an. hal tar-su-mu ma-a as-di-qa-i-ka?', 'ah-ya-nan. nar-su-mu ma-an fee al-ha-dee-qa.',
      'udh-ran, ay-na aq-ra-bu ma-hat-ta?', 'hu-na-ka, bi-jaa-nib as-sooq.', 'shuk-ran. la-day-ya haj-zun bi-is-mi bas-ti-yan.', 'mar-ha-ban bi-ka! ghur-fa-tu-ka jaa-hi-za.',
      'u-ree-du kub ma-in min fad-li-ka.', 'hal tu-ree-du shay-an li-ta-ku-la-hu ay-dan?', 'ha-dha at-ta-a-mu la-dhee-dhun jid-dan. shuk-ran ay-yu-ha at-ta-hee!', 'a-la ar-ruh-bi was-sa-ah. bi-al-ha-naa wash-shi-faa!',
      'kam si-ra ha-dhi-hee al-ha-qee-ba?', 'mi-at alfun ru-bee-yah.', 'hal yoo-jad mi-qa-sun as-ghar?', 'na-am. ta-fad-dal. yur-ja at-tah-qqu-qu awwa-lan.',
      'at-taq-su ja-meel al-yawm. hal na-tam-sha?', 'fik-ra jay-yi-da! li-nadh-hab sa-ba-ha as-sabt.', 'u-hib-bu mu-shaa-ha-da-tat af-laam ma-saa al-jum-aa ma-a aa-i-la-tee.', 'a-ra-ka gha-dan. na-ha-run sa-eed!',
    ],
  },
  hi: {
    texts: [
      'नमस्ते! आज आप कैसे हैं?', 'नमस्ते! मैं रियान हूँ। आपसे मिलकर अच्छा लगा।', 'मैं माया हूँ। आप कहाँ से हैं?', 'मैं जकार्ता से हूँ। और आप?',
      'आपका पसंदीदा खाना क्या है?', 'मुझे रेंडांग पसंद है। यह स्वादिष्ट और तीखा है।', 'मुझे भी! मैं हर दिन रेंडांग खा सकता हूँ।', 'आपको तीखा पसंद है या कम तीखा?', 'तीखा ही, कृपया। गरम चावल के साथ, यह एकदम सही है!',
      'माफ़ कीजिए, क्या आप मेरी मदद कर सकते हैं?', 'ज़रूर। आपको क्या चाहिए?', 'क्या आप इसे धीरे-धीरे दोहरा सकते हैं?', 'ज़रूर। चलिए धीरे-धीरे फिर से कोशिश करते हैं।', 'आपकी मदद के लिए बहुत-बहुत धन्यवाद।',
      'आप हर दिन किस समय उठते हैं?', 'मैं सुबह पाँच बजे उठता हूँ।', 'मैं हर दिन दस मिनट अंग्रेज़ी बोलने का अभ्यास करता हूँ।', 'बहुत बढ़िया। हर दिन छोटे कदम असर करते हैं।',
      'मुझे अपने परिवार के बारे में बताइए।', 'मैं अपने माता-पिता और छोटी बहन के साथ रहता हूँ।', 'क्या आप अक्सर अपने परिवार के साथ रात का खाना खाते हैं?', 'हाँ, हम हर रात साथ में खाते हैं।',
      'आपका शौक क्या है?', 'मेरा शौक वीकेंड पर चित्र बनाना है। इससे मुझे आराम मिलता है।', 'सुनने में मज़ेदार लगता है। क्या आप दोस्तों के साथ चित्र बनाते हैं?', 'कभी-कभी। हम पार्क में साथ में चित्र बनाते हैं।',
      'माफ़ कीजिए, सबसे नज़दीक स्टेशन कहाँ है?', 'वहाँ, बाज़ार के बगल में।', 'धन्यवाद। मेरा बास्टियन नाम से आरक्षण है।', 'स्वागत है! आपका कमरा तैयार है।',
      'मुझे एक गिलास पानी चाहिए, कृपया।', 'क्या आप कुछ खाने के लिए भी चाहेंगे?', 'यह खाना बहुत स्वादिष्ट है। धन्यवाद, शेफ़!', 'कोई बात नहीं। खाना खाइए!',
      'इस बैग की कीमत कितनी है?', 'इसकी कीमत एक लाख रुपये है।', 'क्या इसका छोटा आकार उपलब्ध है?', 'हाँ। यह रहा। कृपया पहले देख लीजिए।',
      'आज मौसम अच्छा है। चलिए टहलने चलते हैं?', 'बढ़िया विचार! चलिए शनिवार सुबह चलते हैं।', 'मुझे शुक्रवार रात अपने परिवार के साथ फ़िल्म देखना पसंद है।', 'कल मिलते हैं। आपका दिन अच्छा हो!',
    ],
    pronounced: [
      'na-mas-te! aaj aap kai-se hain?', 'na-mas-te! main ri-yaan hoon. aap-se mil-kar ach-chha la-ga.', 'main maayaa hoon. aap kahaan se hain?', 'main ja-kaarta se hoon. aur aap?',
      'aap-ka pa-san-dee-da khaa-na kya hai?', 'mu-jhe ren-daang pa-sand hai. yah swaa-disht aur tee-kha hai.', 'mu-jhe bhee! main har din ren-daang khaa sak-ta hoon.', 'aap-ko tee-kha pa-sand hai ya kam tee-kha?', 'tee-kha hee, kri-pa-yaa. ga-ram chaa-val ke saath, yah ek-dam sa-hee hai!',
      'maaf kee-ji-e, kya aap me-ree ma-dad kar sak-te hain?', 'za-roor. aap-ko kya chaa-hi-e?', 'kya aap i-se dhee-re-dhee-re do-ha-raa sak-te hain?', 'za-roor. cha-li-e dhee-re-dhee-re phir se ko-shish kar-te hain.', 'aap-kee ma-dad ke li-ye ba-hut-ba-hut dhan-ya-vaad.',
      'aap har din kis sa-may uth-te hain?', 'main su-bah paanch ba-je uth-ta hoon.', 'main har din das mi-nat an-gre-zee bol-ne kaa abh-yaas kar-ta hoon.', 'ba-hut ba-dhi-yaa. har din chho-te ka-dam a-sar kar-te hain.',
      'mu-jhe ap-ne pa-ri-vaar ke baa-re mein ba-taa-i-e.', 'main ap-ne maa-ta-pi-taa aur chho-tee ba-han ke saath rah-ta hoon.', 'kya aap ak-sar ap-ne pa-ri-vaar ke saath raat ka khaa-na khaa-te hain?', 'haan, ham har raat saath mein khaa-te hain.',
      'aap-ka shauk kya hai?', 'me-raa shauk wee-kend par chit-ra ba-naa-na hai. is-se mu-jhe aa-raam mil-ta hai.', 'sun-ne mein ma-ze-daar lag-ta hai. kya aap dos-ton ke saath chit-ra ba-naa-te hain?', 'ka-bhee-ka-bhee. ham paark mein saath mein chit-ra ba-naa-te hain.',
      'maaf kee-ji-e, sab-se naz-deek ste-shan kahaan hai?', 'vahaan, baa-zaar ke ba-gal mein.', 'dhan-ya-vaad. me-raa baas-tee-yan naam se aa-ra-kshan hai.', 'swaa-gat hai! aap-ka kam-raa tai-yaar hai.',
      'mu-jhe ek gi-laas paa-nee chaa-hi-e, kri-pa-yaa.', 'kya aap kuch khaa-ne ke li-ye bhee chaa-hen-ge?', 'yah khaa-na ba-hut swaa-disht hai. dhan-ya-vaad, shef!', 'ko-ee baat na-heen. khaa-na khaa-i-e!',
      'is bag kee kee-mat kit-nee hai?', 'is-kee kee-mat ek laakh ru-pa-ye hai.', 'kya is-kaa chho-taa aa-kaar up-lab-dh hai?', 'haan. yah ra-haa. kri-pa-yaa pah-le dekh lee-ji-e.',
      'aaj mau-sam ach-chha hai. cha-li-e tahal-ne chal-te hain?', 'ba-dhi-yaa vi-chaar! cha-li-e sha-ni-vaar su-bah chal-te hain.', 'mu-jhe shuk-ra-vaar raat ap-ne pa-ri-vaar ke saath film dekh-na pa-sand hai.', 'kal mil-te hain. aap-ka din ach-chha ho!',
    ],
  },
  th: {
    texts: [
      'สวัสดี! วันนี้คุณสบายดีไหม?', 'สวัสดี! ผมชื่อริอัน ยินดีที่ได้รู้จักคุณ', 'ฉันชื่อมายา คุณมาจากไหน?', 'ผมมาจากจาการ์ตา แล้วคุณล่ะ?',
      'อาหารโปรดของคุณคืออะไร?', 'ผมชอบเรนดังครับ มันเข้มข้นและเผ็ด', 'ฉันก็เหมือนกัน! ฉันกินเรนดังได้ทุกวัน', 'คุณชอบเผ็ดหรือไม่เผ็ด?', 'เผ็ดค่ะ กับข้าวร้อนๆ อร่อยพอดี!',
      'ขอโทษนะคะ คุณช่วยฉันได้ไหม?', 'ได้แน่นอน คุณต้องการอะไรครับ', 'คุณช่วยพูดช้าๆ อีกครั้งได้ไหมคะ?', 'ได้เลยครับ เราลองกันอีกครั้ง ช้าๆ นะครับ', 'ขอบคุณมากสำหรับความช่วยเหลือค่ะ',
      'คุณตื่นกี่โมงทุกวัน?', 'ผมตื่นตีห้าครับ', 'ฉันฝึกพูดภาษาอังกฤษวันละสิบนาที', 'ดีมากเลย ก้าวเล็กๆ ทุกวันได้ผล',
      'เล่าเรื่องครอบครัวของคุณให้ฉันฟังหน่อยได้ไหม?', 'ผมอยู่กับพ่อแม่และน้องสาวครับ', 'คุณกินมื้อเย็นกับครอบครัวบ่อยไหม?', 'ใช่ครับ เรากินด้วยกันทุกคืน',
      'งานอดิเรกของคุณคืออะไร?', 'งานอดิเรกของผมคือวาดรูปช่วงสุดสัปดาห์ มันช่วยให้ฉันผ่อนคลายครับ', 'ฟังดูสนุกนะ คุณวาดรูปกับเพื่อนๆ ไหม?', 'บางครั้งครับ เราวาดรูปด้วยกันในสวนสาธารณะ',
      'ขอโทษครับ สถานีที่ใกล้ที่สุดอยู่ที่ไหน?', 'อยู่ตรงนั้นครับ ติดกับตลาด', 'ขอบคุณครับ ผมจองไว้ในชื่อ Bastian', 'ยินดีต้อนรับครับ! ห้องของคุณพร้อมแล้ว',
      'ฉันขอน้ำหนึ่งแก้วค่ะ', 'คุณอยากทานอะไรด้วยไหมครับ?', 'อาหารจานนี้อร่อยมาก ขอบคุณครับ เชฟ!', 'ยินดีครับ ทานให้อร่อยครับ!',
      'กระเป๋าใบนี้ราคาเท่าไหร่?', 'ราคาหนึ่งแสนรูเปียห์ครับ', 'มีไซส์เล็กกว่านี้ไหม?', 'มีครับ นี่ครับ ตรวจดูก่อนนะครับ',
      'วันนี้อากาศดี เราไปเดินเล่นกันไหม?', 'ไอเดียดีเลยครับ ไปเช้าวันเสาร์กันเถอะ', 'ฉันชอบดูหนังคืนวันศุกร์กับครอบครัว', 'แล้วเจอกันพรุ่งนี้นะคะ ขอให้เป็นวันที่ดีค่ะ',
    ],
    pronounced: [
      'sa-wat-dee! wan-nee khun sa-baai-dee mai?', 'sa-wat-dee! pom chue ri-an. yin-dee tee dai ruu-jak khun.', 'chan chue ma-ya. khun maa jaak nai?', 'pom maa jaak jaa-kaar-taa. laew khun la?',
      'aa-haan proot khun keu a-rai?', 'pom chop ren-dang khrap. man kem-kon lae pet.', 'chan kor muean-kan! chan gin ren-dang dai took wan.', 'khun chop pet rue mai pet?', 'pet kha. gap khaao ron-ron a-roi pho-dee!',
      'kho-thoot na kha. khun chuay chan dai mai?', 'dai naen-non. khun tong-kaan a-rai khrap?', 'khun chuay phoot chaa-chaa eek khrang dai mai kha?', 'dai loei khrap. rao long gan eek khrang, chaa-chaa na khrap.', 'khop-khun maak sam-rap khwaam chuay-luea kha.',
      'khun tuen kee mong took wan?', 'pom tuen tee haa khrap.', 'chan feuk phoot pha-saa ang-grit wan-la sip naa-thee.', 'dee maak loei. gaao lek-lek took wan dai phon.',
      'lao rueang khrop-khrua khun hai chan fang noi dai mai?', 'pom yoo gap pho-mae lae nong-saao khrap.', 'khun gin muea-yen gap khrop-khrua boi mai?', 'chai khrap. rao gin duay-gan took khuen.',
      'ngaan-a-di-rek khun keu a-rai?', 'ngaan-a-di-rek khong pom keu waat-roop chuang soot-sap-daa. man chuay hai chan phong-klaai khrap.', 'fang duu sa-nook na. khun waat-roop gap phuean-phuean mai?', 'bang-khrang khrap. rao waat-roop duay-gan nai suan saa-thaa-ra-na.',
      'kho-thoot khrap. sa-thaa-nee tee glai-tee-soot yoo tee-nai?', 'yoo trong-nan khrap. tit gap ta-laat.', 'khop-khun khrap. pom jong wai nai chue Bas-ti-an.', 'yin-dee-ton-rap khrap! hong khun phrom laew.',
      'chan kho naam neung gaew kha.', 'khun yaak thaan a-rai duay mai khrap?', 'aa-haan jaan-nee a-roi maak. khop-khun khrap, chef!', 'yin-dee khrap. thaan hai a-roi khrap!',
      'gra-pao bai-nee raa-khaa thao-rai?', 'raa-khaa neung-saen ruu-pia khrap.', 'mee sai lek-gwaa-nee mai?', 'mee khrap. nee khrap. truat-duu gon na khrap.',
      'wan-nee aa-gaat dee. rao pai doen-len gan mai?', 'ai-dee-ya dee loei khrap! pai chao wan-sao gan thoe.', 'chan chop duu-nang khuen wan-sook gap khrop-khrua.', 'laew joe-gan phroong-nee na kha. kho hai pen wan tee dee kha!',
    ],
  },
};

// Free Topics (tab Latihan) conversations that have no Belajar unit of
// their own: Movies and Work. `texts` are in the exact line order of
// FREE_TOPIC_CONVERSATIONS in languages.ts (4 lines each, A/B/A/B), and
// languages.ts reuses the English unit meta and Indonesian meanings.
export interface FreeTopicLocalizedData {
  movies: LocalizedConversationData;
  work: LocalizedConversationData;
}

export const FREE_TOPIC_CONVERSATION_DATA_EXTRA: Record<string, FreeTopicLocalizedData> = {
  'zh-Hans': {
    movies: {
      texts: ['你这个周末想看什么电影？', '我想看喜剧。我喜欢开心的感觉。', '我也是！我们周五晚上看一部搞笑的电影吧。', '太好了！我带爆米花给大家。'],
      pronounced: ['ni je ge chou mo syang khan shen me tien ying?', 'wo syang khan si ju. wo si huan khai sin te gan jue.', 'wo ye she! wo men chou wu wan shang khan yi pu gao syao te tien ying pa.', 'tai hao le! wo tai pao mi hua gei wo men.'],
      pinyin: ['Nǐ zhège zhōumò xiǎng kàn shénme diànyǐng?', 'Wǒ xiǎng kàn xǐjù. Wǒ xǐhuan kāixīn de gǎnjué.', 'Wǒ yě shì! Wǒmen Zhōuwǔ wǎnshang kàn yí bù gǎoxiào de diànyǐng ba.', 'Tài hǎo le! Wǒ dài bàomǐhuā gěi wǒmen.'],
    },
    work: {
      texts: ['你是做什么工作的？', '我用笔记本电脑工作，每天查看我的应用程序。', '听起来很有用。你喜欢你的工作吗？', '喜欢，我每天都学习新东西。'],
      pronounced: ['ni she tsuo shen me gong tsuo te?', 'wo yung pi ji pen tien nao gong tsuo, mei thian cha khan wo te ying yung cheng syu.', 'ting tci lai hen you yung. ni si huan ni te gong tsuo ma?', 'si huan, wo mei thian tou syue si sin tung syi.'],
      pinyin: ['Nǐ shì zuò shénme gōngzuò de?', 'Wǒ yòng bǐjìběn diànnǎo gōngzuò, měitiān chá kàn wǒ de yìngyòng chéngxù.', 'Tīng qǐlái hěn yǒuyòng. Nǐ xǐhuan nǐ de gōngzuò ma?', 'Xǐhuan, wǒ měitiān dōu xuéxí xīn dōngxi.'],
    },
  },
  'zh-Hant': {
    movies: {
      texts: ['你這個週末想看什麼電影？', '我想看喜劇。我喜歡開心的感覺。', '我也是！我們週五晚上看一部搞笑的電影吧。', '太好了！我帶爆米花給大家。'],
      pronounced: ['ni je ge chou mo syang khan shen me tien ying?', 'wo syang khan si ju. wo si huan khai sin te gan jue.', 'wo ye she! wo men chou wu wan shang khan yi pu gao syao te tien ying pa.', 'tai hao le! wo tai pao mi hua gei wo men.'],
      pinyin: ['Nǐ zhège zhōumò xiǎng kàn shénme diànyǐng?', 'Wǒ xiǎng kàn xǐjù. Wǒ xǐhuan kāixīn de gǎnjué.', 'Wǒ yě shì! Wǒmen Zhōuwǔ wǎnshang kàn yí bù gǎoxiào de diànyǐng ba.', 'Tài hǎo le! Wǒ dài bàomǐhuā gěi wǒmen.'],
    },
    work: {
      texts: ['你是做什麼工作的？', '我用筆記本電腦工作，每天查看我的應用程式。', '聽起來很有用。你喜歡你的工作嗎？', '喜歡，我每天都學習新東西。'],
      pronounced: ['ni she tsuo shen me gong tsuo te?', 'wo yung pi ji pen tien nao gong tsuo, mei thian cha khan wo te ying yung cheng syu.', 'ting tci lai hen you yung. ni si huan ni te gong tsuo ma?', 'si huan, wo mei thian tou syue si sin tung syi.'],
      pinyin: ['Nǐ shì zuò shénme gōngzuò de?', 'Wǒ yòng bǐjìběn diànnǎo gōngzuò, měitiān chá kàn wǒ de yìngyòng chéngxù.', 'Tīng qǐlái hěn yǒuyòng. Nǐ xǐhuan nǐ de gōngzuò ma?', 'Xǐhuan, wǒ měitiān dōu xuéxí xīn dōngxi.'],
    },
  },
  vi: {
    movies: {
      texts: ['Bạn muốn xem phim gì vào cuối tuần này?', 'Tôi muốn xem phim hài. Tôi thích cảm thấy vui vẻ.', 'Tôi cũng vậy! Chúng ta xem phim hài vào tối thứ Sáu nhé.', 'Tuyệt quá! Tôi sẽ mang bỏng ngô cho chúng ta.'],
      pronounced: ['ban muon xem phim gi vao cuoi-tuan nay?', 'toi muon xem phim hai. toi thich cam-thay vui-ve.', 'toi cung vay! chung-ta xem phim hai vao toi thu Sau nhe.', 'tuyet-qua! toi se mang bong-ngo cho chung-ta.'],
    },
    work: {
      texts: ['Bạn làm công việc gì?', 'Tôi làm việc trên máy tính xách tay và kiểm tra các ứng dụng mỗi ngày.', 'Nghe hữu ích đấy. Bạn có thích công việc của mình không?', 'Có, tôi học được điều mới mỗi ngày.'],
      pronounced: ['ban lam cong-viec gi?', 'toi lam-viec tren may tinh xach-tay va kiem-tra cac ung-dung moi ngay.', 'nghe huu-ich day. ban co thich cong-viec cua-minh khong?', 'co, toi hoc duoc dieu moi moi ngay.'],
    },
  },
  ms: {
    movies: {
      texts: ['Filem apa yang awak mahu tonton hujung minggu ini?', 'Saya mahu menonton komedi. Saya suka berasa gembira.', 'Saya pun sama! Jom kita tonton filem lucu pada malam Jumaat.', 'Hebat! Saya akan bawa popcorn untuk kita.'],
    },
    work: {
      texts: ['Awak bekerja apa?', 'Saya bekerja dengan komputer riba dan menyemak aplikasi saya setiap hari.', 'Kedengaran berguna. Adakah awak suka pekerjaan awak?', 'Ya, saya mempelajari perkara baharu setiap hari.'],
    },
  },
  ru: {
    movies: {
      texts: ['Какой фильм ты хотел бы посмотреть в эти выходные?', 'Я хочу посмотреть комедию. Мне нравится чувствовать себя счастливым.', 'Я тоже! Давай посмотрим смешной фильм в пятницу вечером.', 'Отлично! Я принесу нам попкорн.'],
      pronounced: ['ka-koy film ty kho-tel by pos-mot-ret f e-ti vy-khod-nye?', 'ya kho-chu pos-mot-ret ka-me-di-yu. mnye nra-vit-sya chuv-stvo-vat se-byas schast-li-vym.', 'ya to-zhe! da-vay pos-mot-rim smesh-noy film f pyat-ni-tsu ve-che-rom.', 'ot-lich-na! ya pri-ne-su nam pop-korn.'],
    },
    work: {
      texts: ['Чем ты занимаешься по работе?', 'Я работаю за ноутбуком и каждый день проверяю свои приложения.', 'Звучит полезно. Тебе нравится твоя работа?', 'Да, я каждый день узнаю что-то новое.'],
      pronounced: ['chem ty za-ni-ma-esh-sya po ra-bo-tye?', 'ya ra-bo-ta-yu za no-ut-bu-kom i kazh-dy den pro-ve-rya-yu svo-i pri-lo-zhe-ni-ya.', 'zvu-chit po-lez-na. te-bye nra-vit-sya tvo-ya ra-bo-ta?', 'da, ya kazh-dy den uz-na-yu chto-to no-vo-ye.'],
    },
  },
  ko: {
    movies: {
      texts: ['이번 주말에 어떤 영화를 보고 싶어요?', '저는 코미디를 보고 싶어요. 행복한 기분이 좋아요.', '저도요! 금요일 밤에 재미있는 영화를 봐요.', '좋아요! 팝콘을 가져갈게요.'],
      pronounced: ['i-beon ju-ma-re eo-tteon yeong-hwa-reul bo-go si-peo-yo?', 'jeo-neun ko-mi-di-reul bo-go si-peo-yo. haeng-bok-han gi-bun-i jo-a-yo.', 'jeo-do-yo! geum-yo-il ba-me jae-mi-it-neun yeong-hwa-reul bwa-yo.', 'jo-a-yo! pop-kon-eul ga-jyeo-gal-ge-yo.'],
    },
    work: {
      texts: ['무슨 일을 하세요?', '저는 노트북으로 일하고 매일 제 앱을 확인해요.', '유용해 보이네요. 일을 즐기세요?', '네, 매일 새로운 것을 배워요.'],
      pronounced: ['mu-seun i-reul ha-se-yo?', 'jeo-neun no-teu-bu-g-eu-ro il-ha-go mae-il je ap-eul hwa-gin-hae-yo.', 'yu-yong-hae bo-i-ne-yo. i-reul jeul-gi-se-yo?', 'ne, mae-il sae-ro-un geo-seul bae-wo-yo.'],
    },
  },
  id: {
    movies: {
      texts: ['Film apa yang ingin kamu tonton akhir pekan ini?', 'Saya ingin menonton komedi. Saya suka merasa senang.', 'Saya juga! Ayo tonton film lucu Jumat malam.', 'Bagus! Nanti saya bawakan popcorn untuk kita.'],
    },
    work: {
      texts: ['Apa pekerjaanmu?', 'Saya bekerja dengan laptop dan memeriksa aplikasi saya setiap hari.', 'Kedengarannya bermanfaat. Apakah kamu menikmati pekerjaanmu?', 'Ya, saya belajar hal baru setiap hari.'],
    },
  },
  jv: {
    movies: {
      texts: ['Film menapa ingkang sampeyan badhe tingali akhir pekan menika?', 'Kula badhe nonton komedi. Kula remen raos seneng.', 'Kula ugi! Ayo nonton film lucu Jumat ndalu.', 'Sae! Kula badhe ngirid popcorn kangge kita.'],
    },
    work: {
      texts: ['Menapa pakaryan sampeyan?', 'Kula nyambut damel kaliyan laptop lan mriksa aplikasi kula saben dinten.', 'Kadosipun migunani. Punapa sampeyan remen pakaryan sampeyan?', 'Inggih, kula sinau bab enggal saben dinten.'],
    },
  },
  su: {
    movies: {
      texts: ['Film naon anu hoyong anjeun tonton ahir minggu ieu?', 'Abdi hoyong nonton komedi. Abdi resep ngarasa bungah.', 'Abdi oge! Hayu urang tonton pilem lucu peuting Jumaah.', 'Sae! Engke abdi mawa popcorn keur urang.'],
    },
    work: {
      texts: ['Naon padamelan anjeun?', 'Abdi damel nganggo laptop sareng mariksa aplikasi abdi unggal dinten.', 'Kadenge migunani. Naha anjeun resep kana padamelan anjeun?', 'Muhun, abdi diajar hal anyar unggal dinten.'],
    },
  },
  tl: {
    movies: {
      texts: ['Anong pelikula ang gusto mong panoorin ngayong katapusan ng linggo?', 'Gusto kong manood ng komedya. Gusto kong maging masaya.', 'Ako rin! Manood tayo ng nakakatawang pelikula sa Biyernes ng gabi.', 'Mahusay! Magdadala ako ng popcorn para sa atin.'],
    },
    work: {
      texts: ['Ano ang trabaho mo?', 'Nagtatrabaho ako sa laptop at sinusuri ang aking mga aplikasyon araw-araw.', 'Mukhang kapaki-pakinabang. Nag-eenjoy ka ba sa trabaho mo?', 'Oo, natututo ako ng mga bagong bagay araw-araw.'],
    },
  },
  es: {
    movies: {
      texts: ['¿Qué película quieres ver este fin de semana?', 'Quiero ver una comedia. Me encanta sentirme feliz.', '¡Yo también! Veamos una película divertida el viernes por la noche.', '¡Genial! Llevaré palomitas para nosotros.'],
    },
    work: {
      texts: ['¿A qué te dedicas?', 'Trabajo con un portátil y reviso mis aplicaciones todos los días.', 'Suena útil. ¿Disfrutas tu trabajo?', 'Sí, aprendo cosas nuevas cada día.'],
    },
  },
  fr: {
    movies: {
      texts: ['Quel film veux-tu regarder ce week-end ?', 'Je veux regarder une comédie. J’adore me sentir heureux.', 'Moi aussi ! Regardons un film drôle vendredi soir.', 'Super ! J’apporterai du popcorn pour nous.'],
    },
    work: {
      texts: ['Que fais-tu comme travail ?', 'Je travaille sur un ordinateur portable et je vérifie mes applications chaque jour.', 'Ça a l’air utile. Tu aimes ton travail ?', 'Oui, j’apprends de nouvelles choses chaque jour.'],
    },
  },
  de: {
    movies: {
      texts: ['Welchen Film möchtest du dieses Wochenende sehen?', 'Ich möchte eine Komödie sehen. Ich liebe es, glücklich zu sein.', 'Ich auch! Lass uns am Freitagabend einen lustigen Film sehen.', 'Toll! Ich bringe Popcorn für uns mit.'],
    },
    work: {
      texts: ['Was machst du beruflich?', 'Ich arbeite an einem Laptop und überprüfe jeden Tag meine Anwendungen.', 'Das klingt nützlich. Gefällt dir deine Arbeit?', 'Ja, ich lerne jeden Tag neue Dinge.'],
    },
  },
  pt: {
    movies: {
      texts: ['Que filme você quer assistir neste fim de semana?', 'Quero assistir a uma comédia. Adoro me sentir feliz.', 'Eu também! Vamos assistir a um filme engraçado na sexta à noite.', 'Ótimo! Vou trazer pipoca para nós.'],
    },
    work: {
      texts: ['Qual é o seu trabalho?', 'Trabalho no laptop e verifico meus aplicativos todos os dias.', 'Parece útil. Você gosta do seu trabalho?', 'Sim, aprendo coisas novas todos os dias.'],
    },
  },
  it: {
    movies: {
      texts: ['Che film vuoi vedere questo fine settimana?', 'Voglio vedere una commedia. Amo sentirmi felice.', 'Anch’io! Guardiamo un film divertente venerdì sera.', 'Ottimo! Porterò i popcorn per noi.'],
    },
    work: {
      texts: ['Che lavoro fai?', 'Lavoro con un portatile e controllo le mie applicazioni ogni giorno.', 'Sembra utile. Ti piace il tuo lavoro?', 'Sì, imparo cose nuove ogni giorno.'],
    },
  },
  nl: {
    movies: {
      texts: ['Welke film wil je dit weekend kijken?', 'Ik wil een komedie kijken. Ik hou ervan om me gelukkig te voelen.', 'Ik ook! Laten we vrijdagavond een grappige film kijken.', 'Geweldig! Ik breng popcorn voor ons mee.'],
    },
    work: {
      texts: ['Wat voor werk doe je?', 'Ik werk op een laptop en controleer elke dag mijn apps.', 'Dat klinkt nuttig. Vind je je werk leuk?', 'Ja, ik leer elke dag nieuwe dingen.'],
    },
  },
  ja: {
    movies: {
      texts: ['今週末はどんな映画を見たいですか？', 'コメディを見たいです。幸せな気持ちが好きです。', '私もです！金曜の夜に面白い映画を見ましょう。', 'いいですね！ポップコーンを持って行きます。'],
      pronounced: ['kon-shu-u-ma-tsu wa don-na ei-ga wo mi-tai desu ka?', 'ko-me-di wo mi-tai desu. shi-a-wa-se na ki-mo-chi ga su-ki desu.', 'wa-ta-shi mo desu! kin-yo-o no yo-ru ni o-mo-shi-ro-i ei-ga wo mi-ma-sho-o.', 'i-i desu ne! pop-po-ko-on wo mot-te i-ki-ma-su.'],
    },
    work: {
      texts: ['お仕事は何ですか？', 'ノートパソコンで働いて、毎日アプリを確認します。', '役に立ちそうですね。仕事は楽しいですか？', 'はい、毎日新しいことを学びます。'],
      pronounced: ['o-shi-go-to wa nan desu ka?', 'no-o-to pa-so-kon de ha-ta-ra-i-te, mai-ni-chi a-pu-ri wo ka-ku-nin shi-ma-su.', 'ya-ku ni ta-chi-so-o desu ne. shi-go-to wa ta-no-shii desu ka?', 'hai, mai-ni-chi a-ta-ra-shii ko-to wo ma-na-bi-ma-su.'],
    },
  },
  ar: {
    movies: {
      texts: ['ما الفيلم الذي تريد مشاهدته في نهاية هذا الأسبوع؟', 'أريد مشاهدة فيلم كوميدي. أحب الشعور بالسعادة.', 'وأنا أيضاً! لنشاهد فيلماً مضحكاً مساء الجمعة.', 'رائع! سأحضر الفشار لنا.'],
      pronounced: ['ma al-film al-ladhi tu-rid mu-sha-ha-da-ta-hu fee ni-ha-yat ha-dha al-us-bu?', 'u-reed mu-sha-ha-da-tat film ko-mee-di. u-hib-bu ash-shu-oor bis-sa-aa-da.', 'wa-ana ay-dan! li-nu-sha-hid fil-man mud-hi-kan ma-saa al-jum-aa.', 'ra-i-un! sa-u-hdi-ru al-fu-shar la-na.'],
    },
    work: {
      texts: ['ما عملك؟', 'أعمل على الحاسوب المحمول وأتحقق من تطبيقاتي كل يوم.', 'يبدو مفيداً. هل تستمتع بعملك؟', 'نعم، أتعلم أشياء جديدة كل يوم.'],
      pronounced: ['ma a-ma-lu-ka?', 'a-amal a-la al-ha-su-bi al-mah-mul wa-a-ta-haq-qa-qu min tat-bee-qa-ti kul-la yawm.', 'ya-bu-du mu-fee-dan. hal tas-ta-me-ti-u bi-a-ma-li-ka?', 'na-am, a-ta-al-la-mu ash-ya-an ja-dee-da-tan kul-la yawm.'],
    },
  },
  hi: {
    movies: {
      texts: ['इस वीकेंड आप कौन सी फिल्म देखना चाहेंगे?', 'मैं कॉमेडी देखना चाहता हूँ। मुझे खुश महसूस करना पसंद है।', 'मुझे भी! चलिए शुक्रवार रात एक मज़ेदार फिल्म देखते हैं।', 'बढ़िया! मैं हमारे लिए पॉपकॉर्न लाऊँगा।'],
      pronounced: ['is wee-kend aap kaun si film dekh-na chaa-hen-ge?', 'main ko-me-dee dekh-na chaa-ha-ta hoon. mu-jhe khush meh-soos kar-na pa-sand hai.', 'mu-jhe bhee! cha-li-e shuk-ra-vaar raat ek ma-ze-daar film dekh-te hain.', 'ba-dhi-yaa! main ha-maa-re li-ye pop-korn laa-oon-ga.'],
    },
    work: {
      texts: ['आप क्या काम करते हैं?', 'मैं लैपटॉप पर काम करता हूँ और हर दिन अपने ऐप्स चेक करता हूँ।', 'यह उपयोगी लगता है। क्या आपको अपना काम पसंद है?', 'हाँ, मैं हर दिन नई चीज़ें सीखता हूँ।'],
      pronounced: ['aap kya kaam kar-te hain?', 'main laip-top par kaam kar-ta hoon aur har din ap-ne aips chek kar-ta hoon.', 'yah up-yo-gee lag-ta hai. kya aap-ko ap-na kaam pa-sand hai?', 'haan, main har din na-yee chee-zen seekh-ta hoon.'],
    },
  },
  th: {
    movies: {
      texts: ['คุณอยากดูหนังเรื่องอะไรสุดสัปดาห์นี้?', 'ผมอยากดูหนังตลกครับ ผมชอบรู้สึกมีความสุข', 'ฉันก็เหมือนกัน! เรามาดูหนังตลกคืนวันศุกร์กันเถอะ', 'ดีเลยครับ! ผมจะเอาป๊อปคอร์นมาให้นะ'],
      pronounced: ['khun yaak duu nang rueang a-rai soot-sap-daa-nee?', 'pom yaak duu nang ta-lok khrap. pom chop ruu-seuk mee khwaam-sook.', 'chan kor muean-kan! rao maa duu nang ta-lok khuen wan-sook gan thoe.', 'dee loei khrap! pom ja ao pop-khon maa hai na.'],
    },
    work: {
      texts: ['คุณทำงานอะไรครับ?', 'ผมทำงานกับแล็ปท็อปและเช็กแอปของผมทุกวันครับ', 'ฟังดูมีประโยชน์นะ คุณชอบงานของคุณไหม?', 'ใช่ครับ ผมเรียนรู้สิ่งใหม่ทุกวัน'],
      pronounced: ['khun tham-ngaan a-rai khrap?', 'pom tham-ngaan gap laep-thop lae chek aep khong pom took wan khrap.', 'fang duu mee pra-yoot na. khun chop ngaan khong khun mai?', 'chai khrap. pom ri-en ruu sing mai took wan khrap.'],
    },
  },
};
