/* Verbos: presente de indicativo. Orden de formas: jo, tu, ell/ella, nosaltres, vosaltres, ells/elles */
window.PRON = [
  ['jo', 'yo'], ['tu', 'tú'], ['ell / ella', 'él / ella'],
  ['nosaltres', 'nosotros'], ['vosaltres', 'vosotros'], ['ells / elles', 'ellos / ellas']
];
window.VGROUPS = [
  {id:'ar',   reg:true,  n:'1a conjugació · -ar',        ends:['o','es','a','em','eu','en']},
  {id:'er',   reg:true,  n:'2a conjugació · -er',        ends:['o','es','e','em','eu','en']},
  {id:'re',   reg:true,  n:'2a conjugació · -re',        ends:['o','s','','em','eu','en']},
  {id:'ir',   reg:true,  n:'3a conjugació · -ir (pur)',  ends:['o','s','','im','iu','en']},
  {id:'ireix',reg:true,  n:'3a conjugació · -ir (-eixo)',ends:['eixo','eixes','eix','im','iu','eixen']},
  {id:'irr',  reg:false, n:'Irregulars',                 ends:null}
];
/* [id, català, castellano, grupo, formas, pista] */
window.VERBS = [
  ['parlar','parlar','hablar','ar',['parlo','parles','parla','parlem','parleu','parlen'],'Verbo modelo de la 1a conjugación: quita -ar y añade las terminaciones.'],
  ['treballar','treballar','trabajar','ar',['treballo','treballes','treballa','treballem','treballeu','treballen'],'Regular. La -ll- se mantiene en todas las formas.'],
  ['estudiar','estudiar','estudiar','ar',['estudio','estudies','estudia','estudiem','estudieu','estudien'],'Regular. La i del radical se queda: estudi-o, estudi-es...'],
  ['menjar','menjar','comer','ar',['menjo','menges','menja','mengem','mengeu','mengen'],'Regular, pero j → g delante de e: menges, mengem, mengeu, mengen.'],
  ['comprar','comprar','comprar','ar',['compro','compres','compra','comprem','compreu','compren'],'Regular.'],
  ['cuinar','cuinar','cocinar','ar',['cuino','cuines','cuina','cuinem','cuineu','cuinen'],'Regular.'],
  ['ballar','ballar','bailar','ar',['ballo','balles','balla','ballem','balleu','ballen'],'Regular.'],
  ['escoltar','escoltar','escuchar','ar',['escolto','escoltes','escolta','escoltem','escolteu','escolten'],'Regular.'],
  ['correr','córrer','correr','er',['corro','corres','corre','correm','correu','corren'],'Regular de la 2a: ell/ella termina en -e.'],
  ['perdre','perdre','perder','re',['perdo','perds','perd','perdem','perdeu','perden'],'Regular de la 2a en -re: tu y ell/ella no llevan vocal final.'],
  ['dormir','dormir','dormir','ir',['dormo','dorms','dorm','dormim','dormiu','dormen'],'3a pura: tu y ell/ella sin vocal final.'],
  ['sentir','sentir','sentir','ir',['sento','sents','sent','sentim','sentiu','senten'],'3a pura.'],
  ['llegir','llegir','leer','ireix',['llegeixo','llegeixes','llegeix','llegim','llegiu','llegeixen'],'3a con -eix-: aparece en jo, tu, ell/ella y ells/elles, no en nosaltres ni vosaltres.'],
  ['preferir','preferir','preferir','ireix',['prefereixo','prefereixes','prefereix','preferim','preferiu','prefereixen'],'3a con -eix-, igual que llegir.'],
  ['ser','ser','ser','irr',['sóc','ets','és','som','sou','són'],'También se escribe «ésser». Muy irregular: hay que memorizarlo.'],
  ['estar','estar','estar','irr',['estic','estàs','està','estem','esteu','estan'],'Jo estic; tu, ell/ella y ells/elles llevan acento: estàs, està.'],
  ['tenir','tenir','tener','irr',['tinc','tens','té','tenim','teniu','tenen'],'Jo tinc y ell/ella té (con acento).'],
  ['anar','anar','ir','irr',['vaig','vas','va','anem','aneu','van'],'Jo, tu, ell y ells salen de «va-»; nosaltres y vosaltres de «an-».'],
  ['fer','fer','hacer','irr',['faig','fas','fa','fem','feu','fan'],'Jo faig; el resto, fas, fa, fem, feu, fan.'],
  ['dir','dir','decir','irr',['dic','dius','diu','diem','dieu','diuen'],'Jo dic; nosaltres diem y vosaltres dieu.'],
  ['dir-se','dir-se','llamarse','irr',['em dic','et dius','es diu','ens diem','us dieu','es diuen'],'Lleva un pronombre delante: em, et, es, ens, us, es. «Em dic Erasmo.»'],
  ['viure','viure','vivir','irr',['visc','vius','viu','vivim','viviu','viuen'],'Jo visc. Nosaltres y vosaltres vuelven al radical viv-.'],
  ['veure','veure','ver','irr',['veig','veus','veu','veiem','veieu','veuen'],'Jo veig; nosaltres veiem, vosaltres veieu.'],
  ['poder','poder','poder','irr',['puc','pots','pot','podem','podeu','poden'],'Jo puc; tu pots, ell/ella pot; desde nosaltres vuelve el radical pod-.'],
  ['voler','voler','querer','irr',['vull','vols','vol','volem','voleu','volen'],'Jo vull; el resto sigue el radical vol-.'],
  ['saber','saber','saber','irr',['sé','saps','sap','sabem','sabeu','saben'],'Jo sé (con acento); el resto, radical sab-/sap-.'],
  ['beure','beure','beber','irr',['bec','beus','beu','bevem','beveu','beuen'],'Jo bec; nosaltres y vosaltres llevan -v-: bevem, beveu.'],
  ['venir','venir','venir','irr',['vinc','véns','ve','venim','veniu','vénen'],'Jo vinc; véns y vénen llevan acento; ell/ella ve.'],
  ['sortir','sortir','salir','irr',['surto','surts','surt','sortim','sortiu','surten'],'La o cambia a u cuando el radical es átono: surto, surts, surt, surten.'],
  ['escriure','escriure','escribir','irr',['escric','escrius','escriu','escrivim','escriviu','escriuen'],'Jo escric; nosaltres y vosaltres llevan -v-.'],
  ['coneixer','conèixer','conocer','irr',['conec','coneixes','coneix','coneixem','coneixeu','coneixen'],'Jo conec (sin -ix-); las demás conservan -eix-.']
].map(function(a){ return {id:a[0], ca:a[1], es:a[2], g:a[3], f:a[4], tip:a[5]}; });
