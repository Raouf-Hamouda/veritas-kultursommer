/* What the open call needs from the festival: the thirteen disciplines and the places.
   Each text stands twice, first English, then German: ['English', 'Deutsch'].
   The programme, the tickets and the shop come with the main site. */
window.FESTIVAL = {
examples: false,
mail: 'contact@veritas-park.eu',
send: '',           /* the address that takes the form. Empty: the form opens the visitor's own mail program, filled in */
days: [], events: [], exhibitions: [], artists: {}, spaces: {}, prices: {}, rates: [], shop: [], pass: {}, platform: { shop: '', dates: {} },

/* ---- the thirteen disciplines ---- */
disciplines: {
  'photography': {
    name: ['Photography', 'Fotografie'],
    lead: ['The first summer belongs to photography. Pictures hang in the halls, on the walls and outside, from morning until dark.', 'Der erste Sommer gehört der Fotografie. Die Bilder hängen in den Hallen, an den Wänden und draußen, vom Morgen bis zur Dunkelheit.'],
    text: ['See them by daylight and come back in the evening. The halls change colour with the sky, and the pictures with them.', 'Sehen Sie sie bei Tageslicht und kommen Sie am Abend wieder. Die Hallen wechseln mit dem Himmel die Farbe, und die Bilder auch.'] },
  'fine-arts': {
    name: ['Fine Arts', 'Bildende Kunst'], set: ['Fine Arts', 'Bildende/Kunst'],
    lead: ['Paintings, drawings, prints and sculptures stand in real daylight. The windows are tall and the walls are long.', 'Malerei, Zeichnung, Druck und Skulptur stehen im echten Tageslicht. Die Fenster sind hoch, die Wände lang.'],
    text: ['On some days the artists are there themselves. Ask them about it.', 'An manchen Tagen sind die Künstlerinnen und Künstler selbst da. Fragen Sie nach.'] },
  'art-installations': {
    name: ['Art Installations', 'Installationen'], set: ['Art/Installations', 'Installationen'],
    lead: ['You walk through these works, around them and sometimes into them. They look different every hour.', 'Durch diese Arbeiten geht man hindurch, um sie herum und manchmal in sie hinein. Sie sehen zu jeder Stunde anders aus.'],
    text: ['The guided tour passes by all of them. With the plan you also find them on your own.', 'Die Führung kommt an allen vorbei. Mit dem Plan finden Sie auch allein hin.'] },
  'music': {
    name: ['Music', 'Musik'],
    lead: ['One evening it is a single voice in the courtyard, the next a full stage in the power house. Sometimes you sit, sometimes you dance.', 'An einem Abend singt eine einzelne Stimme im Hof, am nächsten steht im Kraftwerk eine volle Bühne. Mal sitzt man, mal wird getanzt.'],
    text: ['Come a little early, and you hear the musicians tune up.', 'Kommen Sie etwas früher, dann hören Sie beim Stimmen zu.'] },
  'dance': {
    name: ['Dance', 'Tanz'],
    lead: ['The dancers use the whole hall, with its floor, its columns and its windows. You stand close.', 'Getanzt wird in der ganzen Halle, auf dem Boden, um die Säulen und an den Fenstern. Sie stehen nah dabei.'],
    text: ['Some evenings end with an open floor. Then it is your turn.', 'Manche Abende enden mit freier Tanzfläche. Dann sind Sie dran.'] },
  'fashion': {
    name: ['Fashion', 'Mode'],
    lead: ['Millions of sewing machines left this factory. Now the clothes come back to it.', 'Millionen Nähmaschinen haben dieses Werk verlassen. Jetzt kommen die Kleider zurück.'],
    text: ['You see how a jacket is made, and in the evening you see it walk.', 'Sie sehen, wie eine Jacke entsteht, und am Abend, wie sie läuft.'] },
  'literature': {
    name: ['Literature', 'Literatur'],
    lead: ['Authors read from their books in halls that were once full of machines. Afterwards there is time to talk.', 'Autorinnen und Autoren lesen aus ihren Büchern, in Hallen, die früher voller Maschinen standen. Danach bleibt Zeit für Gespräche.'],
    text: ['The programme says in which language each reading is held.', 'Im Programm steht, in welcher Sprache gelesen wird.'] },
  'culinary-arts': {
    name: ['Culinary Arts', 'Kulinarik'], set: ['Culinary/Arts', 'Kulinarik'],
    lead: ['Cooks from the region lay a long table in the courtyard. You taste, ask, and stay for one more plate.', 'Köchinnen und Köche aus der Region decken eine lange Tafel im Hof. Sie probieren, fragen nach und bleiben noch auf einen Teller.'],
    text: ['The kitchen stands in the open, so you see what happens to your dinner.', 'Die Küche steht offen da, Sie sehen also, was mit Ihrem Abendessen passiert.'] },
  'film': {
    name: ['Film', 'Film'],
    lead: ['We show short films and long ones, on the end wall of a hall or outside under the sky.', 'Wir zeigen kurze und lange Filme, auf der Stirnwand einer Halle oder draußen unter freiem Himmel.'],
    text: ['Outside we start when it is dark enough. In May that gives you time for dinner first.', 'Draußen geht es los, wenn es dunkel genug ist. Im Mai bleibt vorher noch Zeit für ein Abendessen.'] },
  'theatre': {
    name: ['Theatre', 'Theater'],
    lead: ['The factory is the stage set. The actors play on stairs, at windows and between columns, and you follow them.', 'Die Fabrik ist das Bühnenbild. Gespielt wird auf Treppen, an Fenstern und zwischen Säulen, und Sie gehen mit.'],
    text: ['Wear shoes you like to stand in. The best place changes every ten minutes.', 'Ziehen Sie Schuhe an, in denen Sie gern stehen. Der beste Platz wechselt alle zehn Minuten.'] },
  'creative-workshops': {
    name: ['Creative Workshops', 'Workshops'], set: ['Creative/Workshops', 'Workshops'],
    lead: ['You build, print, sew or develop something, and in the evening you take it home.', 'Sie bauen, drucken, nähen oder entwickeln etwas, und am Abend nehmen Sie es mit nach Hause.'],
    text: ['Every workshop says from which age it works. Material and tools are there.', 'Bei jedem Workshop steht, ab welchem Alter er passt. Material und Werkzeug liegen bereit.'] },
  'sports': {
    name: ['Sports', 'Sport'],
    lead: ['The courtyard is the playing field, for people who train every day and for people who start today.', 'Der Hof ist das Spielfeld, für alle, die täglich trainieren, und für alle, die heute anfangen.'],
    text: ['Join in where you see people moving. That is the whole rule.', 'Machen Sie dort mit, wo sich andere bewegen. Mehr Regeln braucht es nicht.'] },
  'health-wellness': {
    name: ['Health & Wellness', 'Gesundheit'], set: ['Health &/Wellness', 'Gesundheit'],
    lead: ['You start the day beside the river, with yoga, a slow walk or an hour of quiet.', 'Sie beginnen den Tag am Fluss, mit Yoga, einem langsamen Spaziergang oder einer Stunde Ruhe.'],
    text: ['The river is a few steps from the halls. Bring something warm for the morning.', 'Vom Fluss zu den Hallen sind es nur ein paar Schritte. Bringen Sie für den Morgen etwas Warmes mit.'] }
},

/* ---- the places in the Park ---- */
places: {
  '4': { n: 4, name: ['Building 4', 'Gebäude 4'], what: ['The house for art and culture', 'Das Haus für Kunst und Kultur'], to: ['to Building 4', 'in Gebäude 4'], in: ['in the house for art and culture', 'im Haus für Kunst und Kultur'], pic: 'four',
    lead: ['The main house of VERITAS Arts & Culture stands right beside the water.', 'Das Haupthaus von VERITAS Arts & Culture steht direkt am Wasser.'],
    text: ['From its roof you look over the whole factory, with the two chimneys, the power house and the clock tower behind them. The photographs of the first summer hang here.', 'Vom Dach sehen Sie die ganze Fabrik, die beiden Schornsteine, das Kraftwerk und dahinter den Uhrenturm. Hier hängen die Fotografien des ersten Sommers.'],
    pics: [['roofs', ['The view from the roof', 'Der Blick vom Dach']]], spaces: ['exhibition-spaces', 'event-venues', 'art-studios'] },
  '2': { n: 2, name: ['Building 2', 'Gebäude 2'], what: ['The power house', 'Das Kraftwerk'], to: ['to the power house', 'ins Kraftwerk'], in: ['in the power house', 'im Kraftwerk'], pic: 'power',
    lead: ['The old power house stands in the middle of the Park, with tall windows and a chimney of its own.', 'Das alte Kraftwerk steht mitten im Park, mit hohen Fenstern und einem eigenen Schornstein.'],
    text: ['It once supplied the whole factory. It is meant for concerts, club nights and photo shoots.', 'Es hat früher die ganze Fabrik versorgt. Vorgesehen ist es für Konzerte, Clubnächte und Fotoaufnahmen.'],
    pics: [['power', ['The front with its tall windows', 'Die Front mit ihren hohen Fenstern']]], spaces: ['indoor-festivals', 'event-venues', 'production-spaces'] },
  '7': { n: 7, name: ['Building 7', 'Gebäude 7'], what: ['The long halls', 'Die langen Hallen'], to: ['to the white hall', 'in die weiße Halle'], in: ['in the long halls', 'in den langen Hallen'], pic: 'white',
    lead: ['The first large building of the factory dates from 1907. Its halls run the whole length of the house, floor above floor.', 'Das erste große Gebäude der Fabrik stammt von 1907. Seine Hallen gehen über die ganze Länge des Hauses, Stockwerk über Stockwerk.'],
    text: ['Two rows of columns stand in every hall, with windows on both sides. On the fourth floor the morning sun lies on the floor in squares.', 'In jeder Halle stehen zwei Säulenreihen, mit Fenstern auf beiden Seiten. Im vierten Stock liegt die Morgensonne in Quadraten auf dem Boden.'],
    pics: [['long', ['The white hall, seen from its end', 'Die weiße Halle, von ihrem Ende gesehen']], ['wood', ['The wooden floor', 'Der Holzboden']], ['sun', ['The fourth floor', 'Der vierte Stock']], ['window', ['The clock tower from a window', 'Der Uhrenturm aus dem Fenster']]], spaces: ['exhibition-spaces', 'workshop-spaces', 'art-studios'] },
  '13': { n: 13, name: ['Building 13', 'Gebäude 13'], what: ['The house under the letters', 'Das Haus unter den Buchstaben'], to: ['to the blue door', 'zur blauen Tür'], pic: 'sign',
    lead: ['The letters VERITAS stand on its roof, and the clock tower stands beside it.', 'Auf dem Dach stehen die Buchstaben VERITAS, und gleich daneben steht der Uhrenturm.'],
    text: ['A hotel, offices and a conference centre are being built here. The upper halls still look the way the factory left them.', 'Hier entstehen ein Hotel, Büros und ein Konferenzzentrum. Die oberen Hallen sehen noch so aus, wie die Fabrik sie verlassen hat.'],
    pics: [['blue', ['The blue door', 'Die blaue Tür']], ['wide', ['The second floor', 'Der zweite Stock']], ['letters', ['On the roof', 'Auf dem Dach']]], spaces: ['event-venues', 'exhibition-spaces'] },
  '14': { n: 14, name: ['Building 14', 'Gebäude 14'], what: ['The old canteen', 'Die alte Kantine'], to: ['to the old canteen', 'in die alte Kantine'], in: ['in the old canteen', 'in der alten Kantine'], pic: 'canteen',
    lead: ['The workers of the factory ate here, in a low house between birch trees.', 'Hier hat die Belegschaft gegessen, in einem flachen Haus zwischen Birken.'],
    text: ['It is meant for conferences and performances. You reach it by a path of its own.', 'Vorgesehen ist es für Tagungen und Aufführungen. Ein eigener Weg führt zur Tür.'],
    pics: [['canteen', ['The way to the door', 'Der Weg zur Tür']]], spaces: ['event-venues'] },
  '110': { n: 110, name: ['Building 110', 'Gebäude 110'], what: ['The steel hall', 'Die Stahlhalle'], to: ['to the steel hall', 'in die Stahlhalle'], in: ['in the steel hall', 'in der Stahlhalle'], pic: 'steel',
    lead: ['One wide room lies under steel beams, without a single column in the middle.', 'Ein einziger weiter Raum liegt unter Stahlträgern, ohne eine Säule in der Mitte.'],
    text: ['Light comes in along the whole side. Large installations fit in here, and so does a film set.', 'Das Licht kommt über die ganze Länge herein. Große Installationen passen hinein, und auch ein Filmset.'],
    pics: [['steel', ['The hall from its entrance', 'Die Halle vom Eingang aus']]], spaces: ['production-spaces', 'indoor-festivals', 'exhibition-spaces'] },
  'tower': { name: ['Clock tower', 'Uhrenturm'], what: ['The meeting point', 'Der Treffpunkt'], to: ['to the clock tower', 'zum Uhrenturm'], pic: 'window', at: [301, 80],
    lead: ['You see it from everywhere in the Park, so we meet here.', 'Man sieht ihn von überall im Park, deshalb treffen wir uns hier.'],
    text: ['It was built in 1928 and 1929 to hold water for the factory. Its clock is one of the largest tower clocks on the European mainland.', 'Er wurde 1928 und 1929 als Wasserturm für das Werk gebaut. Seine Uhr zählt zu den größten Turmuhren auf dem europäischen Festland.'],
    pics: [['tower', ['The clock from below', 'Die Uhr von unten']], ['sign', ['Beside the letters on the roof', 'Neben den Buchstaben auf dem Dach']]], spaces: [] },
  'court': { name: ['Courtyard', 'Hof'], what: ['Grass and old trees', 'Wiese und alte Bäume'], to: ['to the courtyard', 'in den Hof'], in: ['in the courtyard', 'im Hof'], pic: 'court', at: [338, 213],
    lead: ['Between the brick walls grows grass, with old trees and a stair that leads up to them.', 'Zwischen den Backsteinmauern wächst Gras, mit alten Bäumen und einer Treppe, die hinaufführt.'],
    text: ['We train here in the afternoon and lay the long table in the evening.', 'Am Nachmittag wird hier trainiert, und am Abend steht hier die lange Tafel.'],
    pics: [['court', ['The stair', 'Die Treppe']]], spaces: ['open-air-festivals'] },
  'river': { name: ['Riverside', 'Am Fluss'], what: ['The bank beside the Park', 'Das Ufer neben dem Park'], to: ['to the river', 'an den Fluss'], in: ['by the river', 'am Fluss'], pic: 'river', at: [424, 248],
    lead: ['The water begins where the Park ends. From the bank you see the chimneys behind the trees.', 'Wo der Park aufhört, beginnt das Wasser. Vom Ufer sehen Sie die Schornsteine hinter den Bäumen.'],
    text: ['In the morning it is quiet here. Bring a blanket and stay until the first event.', 'Am Morgen ist es hier still. Bringen Sie eine Decke mit und bleiben Sie bis zur ersten Veranstaltung.'],
    pics: [['river', ['The view back to the factory', 'Der Blick zurück zur Fabrik']]], spaces: ['open-air-festivals'] }
}
};
