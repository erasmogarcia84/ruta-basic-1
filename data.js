/* Contingut de Ruta Bàsic 1. Cada tema és una «línia». Vocabulari: [català, castellà, grup]. Cloze: [frase amb ___, resposta, [3 distractors], nota]. Frases: [català, castellà]. */
window.NUM = [[0,"zero"],[1,"u"],[2,"dos"],[3,"tres"],[4,"quatre"],[5,"cinc"],[6,"sis"],[7,"set"],[8,"vuit"],[9,"nou"],[10,"deu"],[11,"onze"],[12,"dotze"],[13,"tretze"],[14,"catorze"],[15,"quinze"],[16,"setze"],[17,"disset"],[18,"divuit"],[19,"dinou"],[20,"vint"],[21,"vint-i-u"],[22,"vint-i-dos"],[23,"vint-i-tres"],[24,"vint-i-quatre"],[25,"vint-i-cinc"],[26,"vint-i-sis"],[27,"vint-i-set"],[28,"vint-i-vuit"],[29,"vint-i-nou"],[30,"trenta"],[31,"trenta-u"],[32,"trenta-dos"],[35,"trenta-cinc"],[40,"quaranta"],[42,"quaranta-dos"],[50,"cinquanta"],[58,"cinquanta-vuit"],[60,"seixanta"],[66,"seixanta-sis"],[70,"setanta"],[80,"vuitanta"],[90,"noranta"],[99,"noranta-nou"],[100,"cent"],[105,"cent-cinc"]];

window.TOPICS = [
{
  id:"presentacions", n:1, ca:"Presentacions", es:"Presentarse", sub:"dir-se, ser, origen y gentilicios",
  color:"#d93a2f", fg:"#ffffff",
  fitxa:[
    "<b>Ser</b>: jo <u>sóc</u> · tu <u>ets</u> · ell/ella <u>és</u> · nosaltres <u>som</u> · vosaltres <u>sou</u> · ells/elles <u>són</u>",
    "<b>Dir-se</b> (llamarse): jo <u>em dic</u> · tu <u>et dius</u> · ell/ella <u>es diu</u>",
    "Nombre que empieza por vocal o <i>h</i> lleva <b>l'</b>: l'Anna, l'Ari, l'Èric. Con consonante: el Joan, la Marta.",
    "Origen: <b>de</b> Cuba · <b>del</b> Brasil · <b>de la</b> Xina · <b>de l'</b>Argentina · <b>d'</b>Itàlia. Depende de si el país lleva artículo.",
    "Gentilicios (masc. / fem.): cubà / cubana · colombià / colombiana · espanyol / espanyola · argentí / argentina · veneçolà / veneçolana · portuguès / portuguesa · uruguaià / uruguaiana."
  ],
  vocab:[
    ["Em dic…","Me llamo…","f"],["Com et dius?","¿Cómo te llamas?","f"],["D'on ets?","¿De dónde eres?","f"],["Sóc de Cuba","Soy de Cuba","f"],
    ["Molt de gust","Mucho gusto","f"],["Bon dia","Buenos días","f"],["Bona tarda","Buenas tardes","f"],["Bona nit","Buenas noches","f"],
    ["Adéu","Adiós","f"],["Gràcies","Gracias","f"],["De res","De nada","f"],["Si us plau","Por favor","f"],["Perdó","Perdón","f"],
    ["cubà","cubano","g"],["colombià","colombiano","g"],["espanyol","español","g"],["argentí","argentino","g"],["veneçolà","venezolano","g"],
    ["portuguès","portugués","g"],["uruguaià","uruguayo","g"],["xinès","chino","g"],["italià","italiano","g"],
    ["la Xina","China","c"],["l'Argentina","Argentina","c"],["Itàlia","Italia","c"],["el Brasil","Brasil","c"],["Espanya","España","c"],["el Marroc","Marruecos","c"]
  ],
  cloze:[
    ["Jo ___ {nom}.","em dic",["sóc","et dic","em dius"],"Dir-se: jo em dic. También se puede decir «Jo sóc {art}{nom}»."],
    ["Tu ___ de Cuba?","ets",["sóc","és","et dius"],"Ser: tu ets."],
    ["Ella ___ Elsa.","es diu",["és","et dius","em dic"],"Dir-se: ell/ella es diu."],
    ["Ell ___ cubà.","és",["es diu","ets","sóc"],"Ser: ell/ella és (con acento)."],
    ["Com ___?","et dius",["ets","es diu","em dic"],"Para preguntar el nombre: Com et dius?"],
    ["Jo ___ {art}{nom}.","sóc",["em dic","ets","és"],"Ser: jo sóc {art}{nom}."],
    ["Sóc ___ Xina.","de la",["del","de l'","d'"],"Xina es femenino y lleva artículo: de la Xina."],
    ["Sóc ___ Itàlia.","d'",["de","de la","de l'"],"Itàlia empieza por vocal y no lleva artículo: d'Itàlia."],
    ["Sóc ___ Argentina.","de l'",["de la","d'","del"],"L'Argentina: de l'Argentina."],
    ["Sóc ___ Brasil.","del",["de la","de l'","d'"],"El Brasil: del Brasil."],
    ["La Laura és ___ (colombià).","colombiana",["colombià","colombianes","colombiano"],"Femenino: colombià → colombiana."],
    ["La Marta és ___ (portuguès).","portuguesa",["portuguès","portuguessa","portuguesos"],"Femenino: portuguès → portuguesa."]
  ],
  sents:[
    ["Em dic {nom} i sóc de Barcelona.","Me llamo {nom} y soy de Barcelona."],
    ["Jo sóc {art}{nom} i sóc de Girona.","Yo soy {nom} y soy de Girona."],
    ["Com et dius i d'on ets?","¿Cómo te llamas y de dónde eres?"],
    ["Ella es diu Elsa i és de Colòmbia.","Ella se llama Elsa y es de Colombia."],
    ["La Maria és de la Xina.","María es de China."],
    ["Ell és d'Itàlia i es diu Marco.","Él es de Italia y se llama Marco."],
    ["Quina alegria veure't!","¡Qué alegría verte!"],
    ["Fa dos mesos que no ens veiem.","Hace dos meses que no nos vemos."]
  ]
},
{
  id:"numeros", n:2, ca:"Números", es:"Números y edad", sub:"del 0 al 105, tenir y «En tinc…»",
  color:"#8e44ad", fg:"#ffffff",
  fitxa:[
    "0 zero · 1 u · 2 dos · 3 tres · 4 quatre · 5 cinc · 6 sis · 7 set · 8 vuit · 9 nou · 10 deu",
    "11 onze · 12 dotze · 13 tretze · 14 catorze · 15 quinze · 16 setze · 17 disset · 18 divuit · 19 dinou",
    "20 vint · 21 vint-<b>i</b>-u · 22 vint-<b>i</b>-dos … 29 vint-<b>i</b>-nou. Desde el 30 ya <u>no</u> hay «i»: trenta-u, trenta-dos…",
    "40 quaranta · 50 cinquanta · 60 seixanta · 70 setanta · 80 vuitanta · 90 noranta · 100 cent · 105 cent-cinc",
    "Quants anys tens? → Tinc 42 anys. / <b>En</b> tinc 42 (<i>en</i> sustituye a <i>anys</i>).",
    "<b>Tenir</b>: jo tinc · tu tens · ell/ella té · nosaltres tenim · vosaltres teniu · ells/elles tenen"
  ],
  vocab: NUM.map(function(p){ var n=p[0]; return [p[1], String(n), n<=10?"a":n<20?"b":n<30?"c":"d"]; }),
  cloze:[
    ["Jo ___ 42 anys.","tinc",["tens","té","tenim"],"Tenir: jo tinc."],
    ["Tu ___ 36 anys.","tens",["tinc","té","teniu"],"Tenir: tu tens."],
    ["Ella ___ 60 anys.","té",["tens","tinc","tenen"],"Tenir: ell/ella té (con acento)."],
    ["Nosaltres ___ 66 anys.","tenim",["teniu","tenen","tinc"],"Tenir: nosaltres tenim."],
    ["Vosaltres ___ 58 anys.","teniu",["tenim","tenen","tens"],"Tenir: vosaltres teniu."],
    ["Elles ___ 15 anys.","tenen",["té","tenim","teniu"],"Tenir: ells/elles tenen."],
    ["Quants anys tens? — ___ tinc 42.","En",["Els","Ho","Hi"],"El pronombre «en» sustituye a «anys»: En tinc 42."],
    ["22 = vint-___-dos","i",["a","de","per"],"De 21 a 29 se escribe vint-i-u, vint-i-dos…"],
    ["70 = ___","setanta",["seixanta","vuitanta","set"],"70 setanta · 60 seixanta · 80 vuitanta."],
    ["99 = ___-nou","noranta",["vuitanta","setanta","norante"],"90 = noranta."],
    ["15 = ___","quinze",["quatre","cinquanta","catorze"],"15 quinze · 14 catorze · 50 cinquanta."]
  ],
  sents:[
    ["Quants anys tens?","¿Cuántos años tienes?"],
    ["Tinc quaranta-dos anys.","Tengo cuarenta y dos años."],
    ["En tinc quaranta-dos.","Tengo cuarenta y dos."],
    ["La meva mare té seixanta-sis anys.","Mi madre tiene sesenta y seis años."],
    ["Ell té trenta-sis anys.","Él tiene treinta y seis años."],
    ["Nosaltres tenim vint-i-cinc anys.","Nosotros tenemos veinticinco años."]
  ]
},
{
  id:"adreca", n:3, ca:"L'adreça", es:"Dirección y ordinales", sub:"carrer, pis, porta, escala",
  color:"#2e9e48", fg:"#ffffff",
  fitxa:[
    "<b>Pis</b> (masculino): 1r primer · 2n segon · 3r tercer · 4t quart · 5è cinquè · 6è sisè · 7è setè · 8è vuitè · 9è novè · 10è desè",
    "<b>Porta</b> (femenino): 1a primera · 2a segona · 3a tercera · 4a quarta · 5a cinquena · 6a sisena · 7a setena · 8a vuitena · 9a novena · 10a desena",
    "Del 1.º al 4.º el femenino acaba en <b>-a</b>; a partir del 5.º acaba en <b>-ena</b>.",
    "Después del 10: onzè, dotzè, tretzè… quaranta-quatrè.",
    "Planta baja: <b>baixos</b> · entresuelo: <b>entresol</b> · ático: <b>àtic</b> (con acento)."
  ],
  vocab:[
    ["el pis","el piso","o"],["la porta","la puerta","o"],["l'escala","la escalera / el portal","o"],["el carrer","la calle","o"],["l'àtic","el ático","o"],["l'entresol","el entresuelo","o"],["els baixos","los bajos","o"],["l'edifici","el edificio","o"],
    ["primer","primero (piso)","p"],["segon","segundo (piso)","p"],["tercer","tercero (piso)","p"],["quart","cuarto (piso)","p"],["cinquè","quinto (piso)","p"],["sisè","sexto (piso)","p"],["setè","séptimo (piso)","p"],["vuitè","octavo (piso)","p"],["novè","noveno (piso)","p"],["desè","décimo (piso)","p"],
    ["primera","primera (puerta)","q"],["segona","segunda (puerta)","q"],["tercera","tercera (puerta)","q"],["quarta","cuarta (puerta)","q"],["cinquena","quinta (puerta)","q"],["sisena","sexta (puerta)","q"],["setena","séptima (puerta)","q"],["desena","décima (puerta)","q"]
  ],
  cloze:[
    ["Visc al ___ pis (2n).","segon",["segona","tercer","dos"],"Pis es masculino: segon. Porta es femenino: segona."],
    ["Visc al ___ pis (5è).","cinquè",["cinquena","cinc","cinquera"],"5è = cinquè (piso)."],
    ["Visc a la ___ porta (3a).","tercera",["tercer","tres","tercena"],"3a = tercera (puerta)."],
    ["Visc a la ___ porta (4a).","quarta",["quart","quatre","quartena"],"4a = quarta (puerta)."],
    ["Visc a la ___ porta (5a).","cinquena",["cinquè","cinquera","cinquana"],"Desde la 5a: -ena."],
    ["Visc a la ___ porta (6a).","sisena",["sisè","sisera","sisa"],"6a = sisena."],
    ["Visc a l'___, porta primera.","àtic",["atic","àtica","àtik"],"Àtic lleva acento en la primera a."],
    ["Visc al carrer ___ Balmes.","de",["del","d'","dels"],"Se dice «carrer de + nombre»: carrer de Balmes."],
    ["Davant de «porta» fem servir l'ordinal en ___.","femení",["masculí","plural","neutre"],"Porta es femenina: primera, segona, tercera…"]
  ],
  sents:[
    ["Visc al carrer de Balmes, número trenta-dos.","Vivo en la calle Balmes, número treinta y dos."],
    ["Visc a l'àtic, porta primera.","Vivo en el ático, puerta primera."],
    ["Visc al segon pis, porta tercera.","Vivo en el segundo piso, puerta tercera."],
    ["Visc al cinquè pis, porta quarta.","Vivo en el quinto piso, puerta cuarta."],
    ["Visc en un edifici de sis plantes.","Vivo en un edificio de seis plantas."],
    ["El meu edifici té ascensor.","Mi edificio tiene ascensor."]
  ]
},
{
  id:"casa", n:4, ca:"La casa", es:"Partes de la casa", sub:"habitacions, mobles i «hi ha»",
  color:"#f0b400", fg:"#1b1500",
  fitxa:[
    "<b>Hi ha</b> = hay. No cambia en plural: <i>Hi ha una cuina. Hi ha tres habitacions.</i>",
    "<b>Té</b> = tiene: <i>El pis té quatre habitacions i dos lavabos.</i>",
    "<b>És</b> + adjetivo: <i>El pis és lluminós. La cuina és àmplia.</i> (femenino: lluminosa, plural: lluminoses)",
    "Habitaciones: la cuina · el menjador · l'habitació · el lavabo · la sala d'estar · la terrassa · el balcó · el passadís · el traster"
  ],
  vocab:[
    ["la cuina","la cocina","h"],["el menjador","el comedor","h"],["l'habitació","la habitación","h"],["el dormitori","el dormitorio","h"],["el lavabo","el baño (aseo)","h"],
    ["la sala d'estar","el salón","h"],["el rebedor","el recibidor","h"],["el passadís","el pasillo","h"],["la terrassa","la terraza","h"],["el balcó","el balcón","h"],
    ["el traster","el trastero","h"],["el garatge","el garaje","h"],["el jardí","el jardín","h"],["el despatx","el despacho","h"],["la finestra","la ventana","h"],
    ["el sofà","el sofá","m"],["la taula","la mesa","m"],["la cadira","la silla","m"],["el llit","la cama","m"],["l'armari","el armario","m"],
    ["la nevera","la nevera","m"],["el forn","el horno","m"],["la rentadora","la lavadora","m"],["la televisió","la televisión","m"]
  ],
  cloze:[
    ["A casa meva ___ tres habitacions.","hi ha",["és","té","hi són"],"«Hi ha» = hay y no cambia en plural."],
    ["___ una cuina àmplia i un menjador gran.","Hi ha",["Són","Tenen","Està"],"«Hi ha» = hay."],
    ["El meu pis ___ molt lluminós.","és",["hi ha","es","està"],"Ser + adjetivo: és lluminós. «És» lleva acento."],
    ["El pis ___ dues terrasses.","té",["tinc","hi ha","tens"],"Tenir, ell/ella: té."],
    ["Les terrasses són molt ___.","lluminoses",["lluminós","lluminosa","lluminosos"],"Femenino plural: lluminoses."],
    ["La cuina és ___.","àmplia",["àmpli","àmplis","amplia"],"Femenino: àmplia (con acento)."],
    ["Un menjador gran i ___ cuina petita.","una",["un","uns","el"],"Cuina es femenino: una cuina."],
    ["El pis té quatre ___.","habitacions",["habitació","habitacións","habitacio"],"Plural femenino: habitacions."]
  ],
  sents:[
    ["Visc en un pis fantàstic i molt lluminós.","Vivo en un piso fantástico y muy luminoso."],
    ["Té quatre habitacions i dos lavabos.","Tiene cuatro habitaciones y dos baños."],
    ["Hi ha una cuina àmplia, un menjador gran i dues terrasses.","Hay una cocina amplia, un comedor grande y dos terrazas."],
    ["A casa meva hi ha un sofà i una taula.","En mi casa hay un sofá y una mesa."],
    ["La cuina és àmplia i lluminosa.","La cocina es amplia y luminosa."],
    ["Estem molt contents de viure en aquest pis.","Estamos muy contentos de vivir en este piso."]
  ]
},
{
  id:"familia", n:5, ca:"La família", es:"Familia y estado civil", sub:"parentiu, parella, sóc / estic",
  color:"#1e6fd9", fg:"#ffffff",
  fitxa:[
    "Con la familia el posesivo lleva artículo: <i>la meva mare, el meu germà, els meus avis.</i>",
    "Estado civil: <b>sóc</b> o <b>estic</b> solter, casat, divorciat, separat. Con <b>vidu / vídua</b> solo se usa <b>sóc</b>.",
    "Masc. → fem.: avi → àvia · nét → néta · fill → filla · xicot → xicota · padrí → padrina · fillol → fillola · solter → soltera · casat → casada · vidu → vídua"
  ],
  vocab:[
    ["l'avi","el abuelo","f"],["l'àvia","la abuela","f"],["els avis","los abuelos","f"],["el pare","el padre","f"],["la mare","la madre","f"],
    ["el germà","el hermano","f"],["la germana","la hermana","f"],["el fill","el hijo","f"],["la filla","la hija","f"],["el nét","el nieto","f"],["la néta","la nieta","f"],
    ["l'oncle","el tío","f"],["la tia","la tía","f"],["el cosí","el primo","f"],["la cosina","la prima","f"],["el nebot","el sobrino","f"],["la neboda","la sobrina","f"],
    ["el besavi","el bisabuelo","f"],["el padrastre","el padrastro","f"],["la madrastra","la madrastra","f"],["el fillastre","el hijastro","f"],["el padrí","el padrino","f"],["la padrina","la madrina","f"],["el fillol","el ahijado","f"],
    ["el marit","el marido","p"],["la muller","la mujer (esposa)","p"],["la parella","la pareja","p"],["el xicot","el novio","p"],["la xicota","la novia","p"],["la parella de fet","la pareja de hecho","p"],
    ["solter","soltero","e"],["casat","casado","e"],["divorciat","divorciado","e"],["separat","separado","e"],["vidu","viudo","e"]
  ],
  cloze:[
    ["El pare de la meva mare és el meu ___.","avi",["oncle","nét","cosí"],"avi / àvia / avis."],
    ["El fill del meu fill és el meu ___.","nét",["nebot","cosí","avi"],"nét / néta / nets."],
    ["La filla de la meva germana és la meva ___.","neboda",["cosina","néta","germana"],"nebot / neboda."],
    ["El meu germà i la meva germana són els meus ___.","germans",["germanes","germà","germanastres"],"Plural mixto: germans."],
    ["La meva mare és ___ (viudo).","vídua",["vidu","vidua","viuda"],"Femenino de vidu: vídua (con acento)."],
    ["La Maria ___ vídua.","és",["està","es","ets"],"Con vidu / vídua solo se puede usar «ser»: és vídua."],
    ["Visc amb ___ meva mare.","la",["el","l'","les"],"Con familia: la meva mare."],
    ["Aquests són ___ meus avis.","els",["les","el","la"],"Masculino plural: els meus avis."],
    ["El Joan ___ casat. (también «és casat»)","està",["té","hi ha","fa"],"Con casat / solter / divorciat puedes usar sóc o estic."]
  ],
  sents:[
    ["Visc amb la meva mare.","Vivo con mi madre."],
    ["El meu germà es diu Joan.","Mi hermano se llama Joan."],
    ["Els meus avis són de Cuba.","Mis abuelos son de Cuba."],
    ["La meva germana està casada.","Mi hermana está casada."],
    ["La meva àvia és vídua.","Mi abuela es viuda."],
    ["Tinc dos fills i una filla.","Tengo dos hijos y una hija."]
  ]
},
{
  id:"comes", n:6, ca:"Com és?", es:"Físico y carácter", sub:"adjectius, sembla i contraris",
  color:"#12a3b5", fg:"#ffffff",
  fitxa:[
    "<b>Sembla</b> = parece: <i>Ella sembla tranquil·la, però en realitat és molt treballadora.</i>",
    "Los adjetivos que acaban en <b>-ble</b> son invariables: sociable, agradable, responsable.",
    "-ós → -osa: nerviós / nerviosa · seriós / seriosa · generós / generosa · graciós / graciosa. -or → -ora: treballador / treballadora.",
    "Contrarios: pessimista ≠ optimista · tafaner ≠ discret · obert ≠ tímid · nerviós ≠ tranquil · antipàtic ≠ simpàtic · ximple ≠ intel·ligent · gandul ≠ treballador · impacient ≠ pacient",
    "<b>Ximple</b> = tonto. <b>Xerrar</b> = hablar. <b>Portar ulleres</b> = llevar gafas."
  ],
  vocab:[
    ["alt","alto","fi"],["baix","bajo","fi"],["de mida mitjana","de estatura media","fi"],["jove","joven","fi"],["pèl-roig","pelirrojo","fi"],["ros","rubio","fi"],["morè","moreno","fi"],
    ["els cabells llargs","el pelo largo","fi"],["els cabells curts","el pelo corto","fi"],["els ulls blaus","los ojos azules","fi"],["els ulls verds","los ojos verdes","fi"],["la barba","la barba","fi"],
    ["simpàtic","simpático","c"],["antipàtic","antipático","c"],["divertit","divertido","c"],["treballador","trabajador","c"],["gandul","vago","c"],["egoista","egoísta","c"],
    ["nerviós","nervioso","c"],["seriós","serio","c"],["generós","generoso","c"],["tranquil","tranquilo","c"],["tímid","tímido","c"],["obert","abierto","c"],["tancat","cerrado (de carácter)","c"],
    ["pessimista","pesimista","c"],["tafaner","cotilla","c"],["discret","discreto","c"],["ximple","tonto","c"],["intel·ligent","inteligente","c"],["impacient","impaciente","c"],
    ["llest","listo","c"],["sincer","sincero","c"],["mentider","mentiroso","c"],["pesat","pesado","c"],["curiós","curioso","c"],["graciós","gracioso","c"],["xerraire","hablador","c"]
  ],
  cloze:[
    ["Ella ___ tranquil·la, però en realitat és molt nerviosa.","sembla",["és","està","semblen"],"Sembla = parece. Contrasta apariencia y realidad."],
    ["La meva mare és ___ (divertit).","divertida",["divertit","divertides","divertits"],"Femenino: -ida."],
    ["El meu germà és molt ___ (treballador).","treballador",["treballadora","treballadors","treballa"],"Masculino singular: treballador."],
    ["La Marta és molt ___.","sociable",["sociada","sociabla","sociala"],"Los adjetivos en -ble son invariables."],
    ["La meva germana és molt ___ (nerviós).","nerviosa",["nerviós","nerviosos","nervioso"],"-ós → -osa."],
    ["El contrari de «optimista» és ___.","pessimista",["discret","tímid","pacient"],"optimista ≠ pessimista."],
    ["El contrari de «tafaner» és ___.","discret",["curiós","obert","simpàtic"],"tafaner ≠ discret."],
    ["El contrari de «impacient» és ___.","pacient",["nerviós","llest","tancat"],"impacient ≠ pacient."],
    ["El contrari de «ximple» és ___.","intel·ligent",["gandul","tímid","antipàtic"],"ximple ≠ intel·ligent."],
    ["Ella ___ ulleres sempre.","porta",["té","és","està"],"Portar ulleres = llevar gafas."],
    ["Té els cabells ___ (rojos).","vermells",["vermell","vermelles","vermella"],"Cabells es masculino plural: vermells."],
    ["La meva mare és de mida ___.","mitjana",["mitjà","mitjans","mitja"],"Mida es femenino: mitjana."]
  ],
  sents:[
    ["Ella sembla tranquil·la, però en realitat és molt treballadora.","Ella parece tranquila, pero en realidad es muy trabajadora."],
    ["La meva mare és divertida, simpàtica i sociable.","Mi madre es divertida, simpática y sociable."],
    ["Té els cabells vermells i porta ulleres.","Tiene el pelo rojo y lleva gafas."],
    ["És de mida mitjana: no és ni alta ni baixa.","Es de estatura media: no es ni alta ni baja."],
    ["El Jan és inquiet, nerviós i molt obert.","Jan es inquieto, nervioso y muy abierto."],
    ["La Paula és molt tranquil·la i aplicada.","Paula es muy tranquila y aplicada."]
  ]
},
{
  id:"calendari", n:7, ca:"El calendari", es:"Días, meses y estaciones", sub:"dilluns, gener, estiu i dates",
  color:"#ee7a1a", fg:"#1b0e00",
  fitxa:[
    "Días (en minúscula): dilluns · dimarts · dimecres · dijous · divendres · dissabte · diumenge",
    "Meses: gener · febrer · març · abril · maig · juny · juliol · agost · setembre · octubre · novembre · desembre",
    "Estaciones: primavera · estiu · tardor · hivern → a la primavera, a l'estiu, a la tardor, a l'hivern.",
    "Fechas: el 15 <b>de</b> gener · el 3 <b>d'</b>abril · el 12 <b>d'</b>octubre. Se usa <b>d'</b> ante abril, agost y octubre.",
    "Habitual: els dissabtes (los sábados) · el cap de setmana (el fin de semana)."
  ],
  vocab:[
    ["dilluns","lunes","d"],["dimarts","martes","d"],["dimecres","miércoles","d"],["dijous","jueves","d"],["divendres","viernes","d"],["dissabte","sábado","d"],["diumenge","domingo","d"],
    ["gener","enero","m"],["febrer","febrero","m"],["març","marzo","m"],["abril","abril","m"],["maig","mayo","m"],["juny","junio","m"],["juliol","julio","m"],["agost","agosto","m"],["setembre","septiembre","m"],["octubre","octubre","m"],["novembre","noviembre","m"],["desembre","diciembre","m"],
    ["la primavera","la primavera","e"],["l'estiu","el verano","e"],["la tardor","el otoño","e"],["l'hivern","el invierno","e"],
    ["avui","hoy","o"],["demà","mañana","o"],["ahir","ayer","o"],["la setmana","la semana","o"],["el cap de setmana","el fin de semana","o"],["l'any","el año","o"]
  ],
  cloze:[
    ["Després de dimarts ve ___.","dimecres",["dijous","dilluns","divendres"],"dilluns, dimarts, dimecres, dijous, divendres…"],
    ["El dia abans de diumenge és ___.","dissabte",["dilluns","divendres","dijous"],"dissabte · diumenge."],
    ["Dilluns, dimarts, dimecres, dijous, ___, dissabte, diumenge.","divendres",["divendre","divendes","divindres"],"Ortografía: divendres."],
    ["El primer mes de l'any és ___.","gener",["febrer","març","desembre"],"gener = enero."],
    ["El 3 ___ abril.","d'",["de","del","en"],"Ante abril, agost y octubre: d'."],
    ["El 15 ___ gener.","de",["d'","del","en"],"Ante los demás meses: de."],
    ["Les estacions són primavera, estiu, ___ i hivern.","tardor",["tardó","tardal","tardar"],"tardor = otoño."],
    ["A l'___ fa fred.","hivern",["estiu","primavera","tardor"],"hivern = invierno."],
    ["El mes després de «novembre» és ___.","desembre",["octubre","setembre","gener"],"novembre → desembre."]
  ],
  sents:[
    ["El meu aniversari és el tres d'abril.","Mi cumpleaños es el tres de abril."],
    ["A l'estiu fa calor i a l'hivern fa fred.","En verano hace calor y en invierno hace frío."],
    ["Els dissabtes i els diumenges no treballo.","Los sábados y los domingos no trabajo."],
    ["Les quatre estacions són primavera, estiu, tardor i hivern.","Las cuatro estaciones son primavera, verano, otoño e invierno."],
    ["El curs de català acaba al desembre.","El curso de catalán termina en diciembre."],
    ["Demà és diumenge.","Mañana es domingo."]
  ]
},
{
  id:"frequencia", n:8, ca:"Freqüència", es:"Con qué frecuencia", sub:"sempre, mai i la rutina",
  color:"#e0457b", fg:"#ffffff",
  fitxa:[
    "De más a menos: sempre → gairebé sempre → normalment → sovint → de vegades → poques vegades → gairebé mai → mai",
    "<b>Mai</b> con negación: <i>No miro mai la tele</i> = <i>Mai no miro la tele.</i>",
    "cada dia = tots els dies · dues vegades per setmana · una vegada al mes · els dissabtes",
    "Presente (jo): treballo, estudio, esmorzo, dino, sopo. <b>Anar</b>: vaig · vas · va · anem · aneu · van. <b>Fer</b>: faig · fas · fa."
  ],
  vocab:[
    ["sempre","siempre","f"],["gairebé sempre","casi siempre","f"],["normalment","normalmente","f"],["sovint","a menudo","f"],["de vegades","a veces","f"],["poques vegades","pocas veces","f"],["gairebé mai","casi nunca","f"],["mai","nunca","f"],
    ["cada dia","cada día","t"],["tots els dies","todos los días","t"],["cada setmana","cada semana","t"],["una vegada al mes","una vez al mes","t"],["dues vegades per setmana","dos veces por semana","t"],["els dissabtes","los sábados","t"],
    ["esmorzar","desayunar","v"],["dinar","comer (al mediodía)","v"],["sopar","cenar","v"],["llevar-se","levantarse","v"],["fer esport","hacer deporte","v"],["anar al gimnàs","ir al gimnasio","v"]
  ],
  cloze:[
    ["___ esmorzo a casa. (100 % de los días)","Sempre",["Mai","Sovint","Poques vegades"],"sempre = siempre."],
    ["No miro ___ la televisió. (0 %)","mai",["sempre","sovint","tots"],"No… mai = nunca."],
    ["___ vaig al cinema. (a veces)","De vegades",["Mai","Sempre","Gairebé sempre"],"de vegades = a veces."],
    ["Vaig al gimnàs ___ vegades per setmana. (2)","dues",["dos","doses","segons"],"Vegada es femenino: dues vegades."],
    ["Estudio català ___ els dies.","tots",["cada","tota","totes"],"tots els dies."],
    ["Estudio català ___ dia.","cada",["tots","tot","totes"],"cada dia (cada no cambia)."],
    ["Jo ___ al gimnàs els dilluns.","vaig",["vas","va","anem"],"Anar: jo vaig."],
    ["Ella ___ a la feina en metro.","va",["vaig","vas","van"],"Anar: ell/ella va."],
    ["Jo ___ esport cada setmana.","faig",["fa","fas","fem"],"Fer: jo faig."]
  ],
  sents:[
    ["Sempre esmorzo a casa.","Siempre desayuno en casa."],
    ["Normalment dino a la feina.","Normalmente como en el trabajo."],
    ["De vegades vaig al gimnàs.","A veces voy al gimnasio."],
    ["No miro mai la televisió.","No veo nunca la televisión."],
    ["Faig esport dues vegades per setmana.","Hago deporte dos veces por semana."],
    ["Estudio català cada dia.","Estudio catalán cada día."],
    ["Els dissabtes em llevo tard.","Los sábados me levanto tarde."]
  ]
},
{
  id:"roba", n:9, ca:"La roba", es:"Ropa, accesorios y colores", sub:"collaret, motxilla, colors",
  color:"#8c5a3c", fg:"#ffffff",
  fitxa:[
    "Accesorios: les arracades (pendientes) · el collaret · l'anell · la polsera · la bossa de mà (bolso) · la cartera (billetera) · el moneder · la motxilla · les ulleres (gafas)",
    "<b>Portar</b> = llevar puesto: <i>Porta ulleres. Porto una camisa blava.</i>",
    "Los colores concuerdan: un jersei blau / una camisa blava · groc / groga · negre / negra · vermell / vermella · blanc / blanca"
  ],
  vocab:[
    ["les arracades","los pendientes","a"],["el collaret","el collar","a"],["l'anell","el anillo","a"],["la polsera","la pulsera","a"],["la bossa de mà","el bolso","a"],["la cartera","la billetera","a"],["el moneder","el monedero","a"],["la motxilla","la mochila","a"],["les ulleres","las gafas","a"],
    ["la camisa","la camisa","r"],["la samarreta","la camiseta","r"],["el jersei","el jersey","r"],["els pantalons","los pantalones","r"],["la faldilla","la falda","r"],["el vestit","el vestido","r"],["les sabates","los zapatos","r"],["l'abric","el abrigo","r"],["la jaqueta","la chaqueta","r"],["els mitjons","los calcetines","r"],["els texans","los vaqueros","r"],
    ["vermell","rojo","c"],["blau","azul","c"],["verd","verde","c"],["groc","amarillo","c"],["negre","negro","c"],["blanc","blanco","c"],["gris","gris","c"],["marró","marrón","c"],["taronja","naranja","c"]
  ],
  cloze:[
    ["Un jersei ___ (azul).","blau",["blava","blaus","blaves"],"Jersei es masculino: blau."],
    ["Una faldilla ___ (verde).","verda",["verd","verds","verdes"],"Faldilla es femenino: verda."],
    ["Una samarreta ___ (amarilla).","groga",["groc","grogues","grocs"],"Femenino: groga."],
    ["Els pantalons són ___ (negros).","negres",["negre","negra","negros"],"Plural: negres."],
    ["Les ___ són a les orelles.","arracades",["polseres","anells","motxilles"],"Les arracades = los pendientes."],
    ["Guardo els diners al ___.","moneder",["collaret","anell","abric"],"El moneder = el monedero."],
    ["Porto els llibres a la ___.","motxilla",["polsera","faldilla","arracada"],"La motxilla = la mochila."],
    ["Ella ___ un vestit vermell.","porta",["té","és","hi ha"],"Portar = llevar puesto."]
  ],
  sents:[
    ["Porto una camisa blava i uns pantalons negres.","Llevo una camisa azul y unos pantalones negros."],
    ["La meva mare porta ulleres i un collaret.","Mi madre lleva gafas y un collar."],
    ["Tinc una motxilla verda i un moneder groc.","Tengo una mochila verde y un monedero amarillo."],
    ["Ella porta un vestit vermell i unes sabates blanques.","Ella lleva un vestido rojo y unos zapatos blancos."],
    ["On és la meva bossa de mà?","¿Dónde está mi bolso?"]
  ]
},
{
  id:"gramatica", n:10, ca:"Gramàtica", es:"Ser, tenir, posesivos y plurales", sub:"formes verbals, possessius, plurals",
  color:"#8cba1f", fg:"#142000",
  fitxa:[
    "<b>Ser</b>: sóc · ets · és · som · sou · són. Para <b>situar a una persona</b> se usa <i>ser</i>: jo sóc a classe · jo sóc al metro · jo sóc a Badalona · jo sóc a la feina.",
    "<b>Tenir</b>: tinc · tens · té · tenim · teniu · tenen",
    "Posesivos: el meu · la meva · els meus · les meves | el teu · la teva · els teus · les teves | el seu · la seva · els seus · les seves | el nostre · la nostra · els nostres · les nostres | el vostre · la vostra · els vostres · les vostres",
    "Plurales: masculino +s (home → homes, kiwi → kiwis) · femenino +es (dona → dones, poma → pomes) · germà → germans, mitjó → mitjons, pi → pins · excepción: sofà → sofàs."
  ],
  vocab:[
    ["sóc","soy / estoy","s"],["ets","eres / estás","s"],["és","es / está","s"],["som","somos / estamos","s"],["sou","sois / estáis","s"],["són","son / están","s"],
    ["tinc","tengo","t"],["tens","tienes","t"],["té","tiene","t"],["tenim","tenemos","t"],["teniu","tenéis","t"],["tenen","tienen","t"],
    ["el meu","mi (masc.)","p"],["la meva","mi (fem.)","p"],["els meus","mis (masc.)","p"],["les meves","mis (fem.)","p"],["el teu","tu (masc.)","p"],["la teva","tu (fem.)","p"],["el seu","su (masc.)","p"],["la nostra","nuestra","p"],["el vostre","vuestro","p"]
  ],
  cloze:[
    ["Jo ___ a classe.","sóc",["estic","és","ets"],"Para situar a una persona se usa ser: jo sóc a classe."],
    ["Ella ___ al metro.","és",["està","es","són"],"Ser: ella és al metro."],
    ["Nosaltres ___ a Badalona.","som",["sóc","sou","són"],"Ser: nosaltres som."],
    ["Vosaltres ___ a la feina.","sou",["som","són","ets"],"Ser: vosaltres sou."],
    ["Ells ___ a casa.","són",["és","som","sou"],"Ser: ells/elles són."],
    ["El ___ pis és lluminós. (mi)","meu",["meva","meus","meves"],"Pis es masculino singular: el meu."],
    ["La ___ mare és divertida. (mi)","meva",["meu","meves","meus"],"Mare es femenino singular: la meva."],
    ["Els ___ germans són alts. (tus)","teus",["teves","teu","teva"],"Masculino plural: els teus."],
    ["Les ___ cases són grans. (nuestras)","nostres",["nostre","nostra","nostros"],"Femenino plural: les nostres."],
    ["El ___ cotxe és nou. (vuestro)","vostre",["vostra","vostres","vostro"],"Masculino singular: el vostre."],
    ["La ___ germana té vint anys. (su)","seva",["seu","seves","seus"],"Femenino singular: la seva."],
    ["un gat → uns ___","gats",["gates","gatos","gat"],"Masculino: +s."],
    ["una dona → unes ___","dones",["dons","donas","dona"],"Femenino: +es."],
    ["un germà → uns ___","germans",["germàs","germanes","germas"],"Se pierde el acento: germans."],
    ["un sofà → uns ___","sofàs",["sofans","sofes","sofà"],"Excepción: sofà → sofàs."],
    ["un pi → uns ___","pins",["pis","pies","pinos"],"pi → pins (cuidado: «pis» es otra palabra)."]
  ],
  sents:[
    ["Jo sóc a classe i la meva germana és a casa.","Yo estoy en clase y mi hermana está en casa."],
    ["Els meus avis són a casa.","Mis abuelos están en casa."],
    ["Nosaltres som a la feina.","Nosotros estamos en el trabajo."],
    ["La nostra casa té tres habitacions.","Nuestra casa tiene tres habitaciones."],
    ["Les meves germanes tenen vint anys.","Mis hermanas tienen veinte años."],
    ["Tu ets a l'escola i ell és al metro.","Tú estás en la escuela y él está en el metro."]
  ]
},
{
  id:"sons", n:11, ca:"Sons i lletres", es:"Pronunciación y ortografía", sub:"vocals, accents, ç, l·l, ny, x",
  color:"#5f6f8c", fg:"#ffffff",
  fitxa:[
    "<b>Vocals</b>: a, e, i, o, u. La <i>e</i> y la <i>o</i> pueden ser <b>tancades</b> o <b>obertes</b>. À, è, ò = obertes · í, é, ó, ú = tancades.",
    "La <i>e</i> átona (sin fuerza) suena como <b>a</b>: elefant → «alefant». La <i>o</i> átona suena como <b>u</b>: moto → «mótu», mossos → «mosus».",
    "<b>ç</b> = s (Barça) · <b>g</b> + e/i = j (gelat) · <b>gu</b> + e/i = g (guitarra) · <b>j</b> = como la g de gelat (jota).",
    "<b>ll</b> = doble ela · <b>l·l</b> = ela geminada, se pronuncian las dos l (pel·lícula, tranquil·la).",
    "<b>s</b> entre vocales = s corta (rosa) · <b>ss</b> = s larga (rossa) · <b>v</b> = ve baixa · <b>ny</b> = ñ (anys, Espanya). La «y» sola no existe.",
    "<b>x</b> = «ics»: rebaixa suena «sh»."
  ],
  vocab:[
    ["pel·lícula","película"],["tranquil·la","tranquila"],["intel·ligent","inteligente"],["lluminós","luminoso"],["Espanya","España"],["anys","años"],
    ["rebaixa","rebaja"],["plaça","plaza"],["França","Francia"],["cançó","canción"],["gràcies","gracias"],["menjador","comedor"],
    ["viatge","viaje"],["ajuda","ayuda"],["jove","joven"],["xerrar","hablar"],["quatre","cuatro"],["disset","diecisiete"]
  ],
  cloze:[
    ["Barça: la «ç» suena como una ___.","s",["z","k","j"],"ç = s sorda: Barça, plaça."],
    ["Gelat: la «g» ante «e» o «i» suena como la ___ catalana.","j",["g de gato","k","s"],"g + e/i = j: gelat, girar."],
    ["Anys, Espanya: la «ñ» se escribe ___.","ny",["ñ","nn","ni"],"En catalán se escribe ny."],
    ["Pel·lícula: la ela geminada se escribe ___.","l·l",["ll","l.l","l-l"],"l·l (ela geminada) no es lo mismo que ll (doble ela)."],
    ["Ella sembla ___, però és treballadora.","tranquil·la",["tranquila","tranquilla","tranquil.la"],"tranquil·la lleva ela geminada."],
    ["Un nen ___ (inteligente) aprèn ràpid.","intel·ligent",["inteligent","intelligent","intel.ligent"],"intel·ligent lleva l·l."],
    ["Las vocales «à, è, ò» son ___.","obertes",["tancades","mudes","llargues"],"à è ò = obertes."],
    ["Las vocales «í, é, ó, ú» son ___.","tancades",["obertes","mudes","dobles"],"í é ó ú = tancades."],
    ["La «e» átona suena como una ___.","a",["i","o","u"],"elefant → «alefant»."],
    ["La «o» átona suena como una ___.","u",["a","e","i"],"moto → «mótu»."],
    ["La «ss» de «rossa» es más ___ que la «s» de «rosa».","llarga",["curta","oberta","tancada"],"Según tus apuntes: s corta (rosa) / s larga (rossa)."],
    ["En «guitarra» la «u» ___.","no se pronuncia",["suena como b","suena como j","suena como v"],"gue / gui: la u no se pronuncia."]
  ],
  sents:[
    ["Gràcies per l'ajuda.","Gracias por la ayuda."],
    ["La pel·lícula és molt intel·ligent.","La película es muy inteligente."],
    ["Visc a la plaça de França.","Vivo en la plaza de Francia."],
    ["Barcelona és a prop de Girona.","Barcelona está cerca de Girona."],
    ["Espanya té molts anys d'història.","España tiene muchos años de historia."],
    ["Aquesta cançó és molt bonica.","Esta canción es muy bonita."]
  ]
}
];

window.ORAL = [
  ["Com et dius?","¿Cómo te llamas?","Em dic {nom}. / Jo sóc {art}{nom}."],
  ["D'on ets?","¿De dónde eres?","Sóc de Cuba. Sóc cubà. (Canvia-ho pel teu país: sóc de la Xina, sóc xinès…)"],
  ["Quants anys tens?","¿Cuántos años tienes?","Tinc trenta anys. / En tinc trenta."],
  ["On vius?","¿Dónde vives?","Visc al carrer de Balmes, número trenta-dos, segon, porta primera."],
  ["Com és el teu pis?","¿Cómo es tu piso?","El meu pis és molt lluminós. Té quatre habitacions i dos lavabos. Hi ha una cuina àmplia, un menjador gran i dues terrasses. Hi ha també pàrquing i ascensor."],
  ["Amb qui vius?","¿Con quién vives?","Visc amb la meva família."],
  ["Quina hora és?","¿Qué hora es?","Són les tres i deu de la tarda. / Són dos quarts de nou del matí."],
  ["A quina hora et lleves?","¿A qué hora te levantas?","Em llevo a les set del matí. / Normalment em llevo a un quart de vuit."],
  ["Descriu el teu dia","Rutina: hores + freqüència + verbs","Els dies de feina em llevo a les set del matí. Després em dutxo i esmorzo a casa. Normalment dino a les dues del migdia i a vegades faig la migdiada. A la tarda torno a casa i, de tant en tant, faig exercici. Sempre sopo a les nou del vespre i a les onze de la nit me'n vaig al llit. Els caps de setmana no treballo mai."],
  ["Com és la teva mare?","¿Cómo es tu madre?","És de mida mitjana. Té els cabells vermells i porta ulleres sempre. És divertida, simpàtica i sociable. Sembla tranquil·la, però en realitat és molt treballadora."],
  ["Quin dia és avui?","¿Qué día es hoy?","Avui és dissabte. (Cambia el día: dilluns, dimarts, dimecres…)"],
  ["Quan és el teu aniversari?","¿Cuándo es tu cumpleaños?","El meu aniversari és el tres d'abril. (Cambia la fecha: el quinze de gener, el dotze d'octubre…)"],
  ["Què fas normalment els dissabtes?","¿Qué haces normalmente los sábados?","Els dissabtes em llevo tard. Normalment dino a casa i de vegades vaig al gimnàs."]
];

window.PRES_DEFAULT = "Em dic {nom} i sóc de Barcelona. Tinc trenta anys. Visc al carrer de Balmes, número trenta-dos, segon, porta primera. El meu pis és molt lluminós. Té tres habitacions i un lavabo. Hi ha una cuina àmplia i un menjador gran. Visc amb la meva família. La meva mare és de mida mitjana. Té els cabells castanys i porta ulleres. És divertida, simpàtica i sociable. Sembla tranquil·la, però en realitat és molt treballadora.";

window.PLAN = [
  {t:"Presentacions", i:[["Línia 1","t-presentacions"],["Presentació oral","oral"]]},
  {t:"Números i edat", i:[["Línia 2","t-numeros"]]},
  {t:"L'adreça", i:[["Línia 3","t-adreca"],["Repàs línia 1","t-presentacions"]]},
  {t:"La casa", i:[["Línia 4","t-casa"]]},
  {t:"La família", i:[["Línia 5","t-familia"],["Errors","errors"]]},
  {t:"Com és?", i:[["Línia 6","t-comes"]]},
  {t:"Dia lleuger: parlar", i:[["Hores","hores"],["Oral","oral"],["Errors","errors"]]},
  {t:"El calendari", i:[["Línia 7","t-calendari"]]},
  {t:"Freqüència", i:[["Línia 8","t-frequencia"],["Rutina","rutina"]]},
  {t:"La roba", i:[["Línia 9","t-roba"]]},
  {t:"Gramàtica", i:[["Línia 10","t-gramatica"]]},
  {t:"Sons i lletres", i:[["Línia 11","t-sons"],["Errors","errors"]]},
  {t:"Primer simulacre", i:[["Examen","examen"],["Errors","errors"]]},
  {t:"Reforç de punts febles", i:[["Mapa","mapa"],["Oral","oral"]]},
  {t:"Segon simulacre i descans", i:[["Examen","examen"],["Taller de rutina","rutina"],["Oral","oral"]]}
];
