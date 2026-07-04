/* date.js — Criminalistică, an 4 Drept UNIBUC (prof. Petruț Ciobanu)
   Conținut structurat din cele 14 unități de învățare, pentru examen ORAL.
   UNITATI[] = fișe ierarhice · RECALL[] = Q&A · DEFINITII[] · CAPCANE[]
*/

const UNITATI = [
  /* ═══ U1 ═══ */
  { id:'u1', nr:1, mat:'intro', titlu:'Principiile investigației criminalistice. Identificarea',
    rezumat:'Noțiunea, direcțiile, metodele și structura Criminalisticii; principiile investigației; metodologia identificării criminalistice.',
    sectiuni:[
      { h:'Noțiune', b:[
        '<b>Criminalistica</b> = știință judiciară, cu caracter <b>autonom și unitar</b>, care cuprinde un ansamblu de cunoștințe despre metodele, mijloacele și procedeele tactice, destinate <b>descoperirii, cercetării</b> infracțiunilor, <b>identificării</b> persoanelor implicate și <b>prevenirii</b> faptelor penale.'
      ]},
      { h:'Metodele Criminalisticii', b:[
        '<b>a) Modalități generale</b> (din metodologie): <b>observația, analiza, sinteza, deducția, inducția, comparația</b>.',
        '<b>b) Metode din alte domenii</b> adaptate: analiză fizico-chimică a urmelor/microurmelor, metode biologice, antropologice, examinare optică (radiații vizibile/invizibile).',
        '<b>c) Metode proprii</b>: descoperirea și examinarea comparativă a urmelor, identificarea după semnalmente/resturi osoase, cercetarea înscrisurilor și a valorilor falsificate.',
        '<b>d) Procedee tactice</b> — prin adaptarea unor elemente din psihologie.',
        '<b>e) Metode tehnice de prevenire</b> a infracțiunilor (falsificarea înscrisurilor/monedelor, furt, incendii, accidente).'
      ]},
      { h:'Structura Criminalisticii (3 părți)', b:[
        '<b>Tehnica criminalistică</b> — metode și mijloace tehnico-științifice pentru descoperirea, fixarea, ridicarea și examinarea urmelor/mijloacelor materiale de probă.',
        '<b>Tactica criminalistică</b> — procedee și reguli privind efectuarea actelor de urmărire penală (altele decât normele de drept).',
        '<b>Metodologia criminalistică</b> — reguli privind cercetarea unor categorii de infracțiuni (accidente aeriene/navale/de muncă, afaceri, criminalitate informatică).'
      ]},
      { h:'Principiile investigației criminalistice', b:[
        '<b>a) Principiul legalității</b> — proba obținută ilegal nu are valoare probatorie, chiar dacă e științifică (ex.: revolver ridicat la o percheziție nelegală).',
        '<b>b) Principiul aflării adevărului</b> — concluziile organelor judiciare trebuie să reflecte exact și obiectiv realitatea, pe bază de probe.',
        '<b>c) Prezumția de nevinovăție</b> — specialistul caută în egală măsură elementele de vinovăție ȘI de nevinovăție (cazul Anca, cazul Tundrea).',
        '<b>d) Principiul modificării materiale a realității</b> — orice faptă penală produce „urme". Urma = orice modificare materială în condițiile săvârșirii faptei, cu raport de cauzalitate directă.',
        '<b>e) Principiul identității</b> — orice persoană/obiect este identic doar cu sine, dar diferit de oricare altul.',
        '<b>f) Principiul operativității</b> — identificarea autorului în cel mai scurt timp; șansele scad cu trecerea timpului (art. 172 alin. 9 C.pr.pen. — constatarea tehnico-științifică la pericol de dispariție a probelor).'
      ]},
      { h:'Identificarea criminalistică', b:[
        '<b>Definiție</b>: proces de constatare a identității unei persoane/obiect/fenomen, aflate în legătură cauzală directă cu fapta penală, prin metode științifice, în scopul stabilirii adevărului judiciar.',
        '<b>Obiectele identificării</b>: <b>obiecte scop</b> (ce urmează a fi identificate — autorul, instrumentele) și <b>obiecte mijloc de identificare</b> (urmele, modelele de comparație). După criteriul căutării: <b>obiecte căutate</b> vs. <b>obiecte verificate</b>.',
        '<b>Cele 2 faze</b>: (1) delimitarea grupului/genului căruia aparține obiectul scop; (2) individualizarea — determinarea obiectului concret, prin examinare comparativă.',
        '<b>Principii</b>: identității (teoria hegeliană), delimitării obiectelor, <b>stabilității relative</b> a caracteristicilor, dinamicității.',
        '<b>Fundamentul metodologic</b>: „<b>selectare și comparare</b>" — examinarea comparativă pe baza modelelor de comparație create experimental.'
      ]},
    ]},

  /* ═══ U2 ═══ */
  { id:'u2', nr:2, mat:'tehnica', titlu:'Fotografia judiciară',
    rezumat:'Fotografia judiciară operativă (CFL), a semnalmentelor, de fixare, de examinare (laborator) și în radiații invizibile.',
    sectiuni:[
      { h:'Noțiune și avantaje', b:[
        '<b>Fotografia judiciară</b> = ansamblu de procedee tehnico-științifice pentru investigarea, fixarea și redarea rezultatelor cercetărilor criminalistice sub formă de imagini.',
        'Avantaje: <b>fidelitate, obiectivitate, rapiditate</b>, evidență probatorie, influență psihologică asupra învinuitului.'
      ]},
      { h:'Fotografia judiciară operativă (la CFL)', b:[
        '<b>a) De orientare</b> — fixează întregul loc cu puncte de reper (clădiri, poduri, borne); permite identificarea zonei.',
        '<b>b) Schiță</b> — redă exclusiv locul faptei: <b>unitară</b> (un cadru), <b>panoramică</b> (liniară/circulară, pentru suprafețe mari), <b>pe sectoare</b> (locuri compartimentate), <b>încrucișată</b> (puncte diametral opuse, elimină „zonele oarbe").',
        '<b>c) Obiectelor principale</b> — obiecte legate de infracțiune, în faza <b>statică</b> (corpul victimei, armele).',
        '<b>d) De detaliu</b> — faza <b>dinamică</b>, pune în evidență urmele și localizarea lor.',
        'Procedee speciale: fotografia <b>digitală</b>, fotografierea <b>cadavrelor</b> (în poziția găsită — dezmembrate, înecați, spânzurați, carbonizați, înghețați), <b>măsurătorile fotografice</b> (riglă/bandă gradată).'
      ]},
      { h:'Fotografia semnalmentelor / de fixare', b:[
        '<b>Fotografia semnalmentelor</b> — înregistrarea imaginii persoanelor/cadavrelor necunoscute, pentru identificare. Include fotografia de <b>urmărire</b> (supraveghere/filaj).',
        '<b>Fotografia de fixare</b> — ilustrează constatările din procesele-verbale (percheziție, reconstituire, prezentare pentru recunoaștere).'
      ]},
      { h:'Fotografia de examinare (laborator)', b:[
        '<b>a) De ilustrare</b> — fixează imaginea inițială a obiectului (obligatorie pentru probele ce vor fi modificate prin examinare).',
        '<b>b) De comparare</b> — prin <b>confruntare</b> (2 imagini alăturate), prin <b>suprapunere</b> (una pe suport transparent — metoda supraproiecției la cadavre), prin <b>continuitate liniară/juxtapunere</b> (dactiloscopie, arme de foc).',
        '<b>c) De umbre</b> (relief), <b>d) de reflexe</b> (suprafețe netede), <b>e) separatoare de culori</b> (pete greu vizibile), <b>f) de contrast</b>.'
      ]},
      { h:'Fotografia în radiații invizibile', b:[
        '<b>Ultraviolete (UV)</b> — provoacă fluorescența; 380 nm–10 nm; urme de mâini, biologice.',
        '<b>Infraroșii (IR)</b> — străbat unele corpuri; 760 nm–30.000 nm; cercetarea înscrisurilor, urme suplimentare ale tragerii.'
      ]},
    ]},

  /* ═══ U3 ═══ */
  { id:'u3', nr:3, mat:'tehnica', titlu:'Identificarea după urmele corpului uman. Dactiloscopia',
    rezumat:'Clasificarea urmelor; proprietățile desenului papilar; cercetarea urmelor de mâini și de picioare (revelare, fixare, ridicare, interpretare).',
    sectiuni:[
      { h:'Clasificarea urmelor infracțiunii', b:[
        '<b>După factorul creator</b>: corpul omului, obiecte/instrumente, animale, fenomene (incendiu, explozie).',
        '<b>După natură</b>: urme-formă (reproduc suprafața de contact), urme-materie (pete/resturi), urme sonore și olfactive, vizibile/latente, macro- și microurme.',
        '<b>După modul de formare</b>: <b>statice</b> (atingere/apăsare, fără mișcare — cele mai valoroase, redau detalii), <b>dinamice</b> (alunecare — ex. frânare, doar identificări de gen), <b>de suprafață</b> (stratificare = depunere / destratificare = ridicare de substanță), <b>de adâncime</b>.'
      ]},
      { h:'Dactiloscopia — proprietățile desenului papilar', b:[
        '<b>Dactiloscopia</b> = ramura care se ocupă cu examinarea și clasificarea desenelor papilare (dermatoglife).',
        '<b>a) Unicitate</b> — imposibil ca două persoane să aibă amprente identice.',
        '<b>b) Fixitate</b> — se mențin din luna a V-a de viață intrauterină până la moarte (singura modificare: creșterea în dimensiuni).',
        '<b>c) Inalterabilitate</b> — nu pot fi modificate sau înlăturate.'
      ]},
      { h:'Revelarea urmelor de mâini latente', b:[
        '<b>Fizice</b> — pulberi/prafuri fine (ceruză, negru de fum, argentorat, praf de Xerox); condiții: contrast de culoare + aderență selectivă. Pe multicolore: pudre fluorescente + UV. Pe hârtie: metalizare în vid (aur/cadmiu).',
        '<b>Chimice</b> — vapori de iod (hârtie/pereți), <b>ninhidrina</b> (reacț. cu aminoacizii din sudoare, și urme vechi), nitrat de argint/rodamina B (capcane criminalistice), <b>luminol</b> (urme de sânge).',
        '<b>Optice</b> — laser (argon) la ~45°, fluorescența glandelor sebacee (riboflavina); nedistructiv, reluabil.'
      ]},
      { h:'Fixare, ridicare, interpretare', b:[
        '<b>Fixare</b>: procesual = <b>procesul-verbal</b>; tehnic = <b>fotografiere</b> + schițe/desene.',
        '<b>Ridicare</b>: peliculă adezivă (folio) sau mulaj (adâncime — ghips dentar, alginat, stomalgină).',
        '<b>Interpretare la fața locului</b>: modul de operare, dacă autorul cunoștea imobilul, înălțimea/constituția/sexul/vârsta, numărul autorilor, degetul/mâna probabilă.'
      ]},
      { h:'Urmele de picioare', b:[
        'Clasificare: plantă (gol), picior semi-încălțat, încălțăminte. Amprenta plantară = identificare certă, echivalentă cu cea digitală.',
        '<b>Ridicare prin mulaj</b> (adâncime): nisip → șerlac/collodium; pământ zgrunțuros → parafină; umiditate → strat subțire de ghips + ulei; <b>zăpadă → sulf topit</b>.',
        '<b>Cărarea de urme</b>: direcția de mișcare, linia mersului, lățimea pasului, unghiul de mers → număr persoane, talie, vârstă, sex, greutate, viteză, defecte anatomice, stare psihofizică.'
      ]},
    ]},

  /* ═══ U4 ═══ */
  { id:'u4', nr:4, mat:'tehnica', titlu:'Investigarea odontologică. Urme biologice. ADN. Firul de păr',
    rezumat:'Urme de dinți și de buze; urme de sânge, salivă, spermă; identificarea pe baza profilului ADN; cercetarea firului de păr.',
    sectiuni:[
      { h:'Urme de dinți și de buze', b:[
        '<b>Urme de dinți</b> — urme <b>dinamice</b>, pe alimente/fructe; bază sigură de identificare după 25 de ani (dantură formată). Expertiza odontologică: natura umană/animală, sex, vârstă, tip antropologic.',
        '<b>Urme de buze</b> — identificare prin unicitatea papilelor/șanțurilor coriale (unghiuri comisurale, gropiță mediană, tubercul). Statice/dinamice, de suprafață.'
      ]},
      { h:'Urmele de sânge', b:[
        'Reacții orientative/de probabilitate: apă oxigenată, <b>luminol</b>, reactiv Adler/Medinger, leucomalachit.',
        'Reacții de <b>certitudine</b>: microcristalografice <b>Teichman / Takayama</b>; microspectroscopice.',
        'Ridicare: uscat → răzuire cu suport; băltoace → pipetă/hârtie de filtru; ambalare uscată, în hârtie.',
        'Expertiza: e sânge? uman/animal? grupa? organul? alcool/toxice? bărbat/femeie? vechime? profil ADN?'
      ]},
      { h:'Salivă și spermă', b:[
        '<b>Saliva</b> — utilă doar la persoanele <b>secretoare</b> (elimină antigene → grupa sanguină). Ridicare uscată, urgentă.',
        '<b>Sperma</b> — fluorescență albăstruie la UV. Reacții de probabilitate: <b>Florence, Barberio</b>. Spermatozoizii supraviețuiesc intravaginal ~<b>48 ore</b> (viu), până la <b>19 zile</b> la cadavre înghețate.'
      ]},
      { h:'Identificarea pe baza ADN', b:[
        'Singurele celule fără nucleu: <b>globulele roșii (hematiile)</b>.',
        'Probe cu <b>înalt grad</b> de precizie: sânge, lichid seminal, salivă. Cu potențial: fluid vaginal, păr, piele, oase, urină.',
        'Metode: <b>enzima de restricție</b> (electroforeză, transfer Southern, hibridare, autoradiografie) și <b>PCR</b> (reacția în lanț a polimerazei — o singură moleculă, rapidă și simplă).'
      ]},
      { h:'Firul de păr', b:[
        'Componente: <b>tija (tulpina)</b> și <b>rădăcina</b>. Straturi: <b>cuticula</b> (exterior), <b>cortexul</b> (pigmenți), <b>medulara</b> (canal medular).',
        'Recoltare model comparație: smulgere/pieptănare/tăiere (rădăcina trebuie recoltată).',
        'Expertiza: natura umană/animală, zona corpului, mod de detașare, sex, vârstă, rasă, boli, ADN.'
      ]},
    ]},

  /* ═══ U5 ═══ */
  { id:'u5', nr:5, mat:'tehnica', titlu:'Identificarea după semnalmentele exterioare',
    rezumat:'Portretul vorbit; metode tehnice (fotorobot, Identi-kit, MIMIC, portret robot computerizat); identificarea cadavrelor necunoscute.',
    sectiuni:[
      { h:'Portretul vorbit', b:[
        '<b>Portretul vorbit</b> = identificarea pe baza descrierii semnalmentelor exterioare de către o altă persoană; 3 gradații: <b>mare, mijlociu, mic</b>.',
        '<b>Forme statice</b> — talia, constituția, forma capului/feței, infirmități.',
        '<b>Forme dinamice (funcționale)</b> — ținuta, mersul, mimica, privirea.'
      ]},
      { h:'Metode tehnice', b:[
        '<b>Portretul schițat</b> — desenat de un desenator după descriere.',
        '<b>Fotorobotul</b> — colaj fotografic din elemente faciale ale unor persoane diferite (zonele frontală, nazală, bucală).',
        '<b>Identi-kit / Photo-identi-kit</b> — album cu variante de elemente pe pelicule transparente codate.',
        '<b>Mimicompozitorul (MIMIC)</b> — ecran cu elemente proiectate de pe 6 filme de 36 mm, fotografiate Polaroid.',
        '<b>Sintetizorul fotografic</b> — 4 dispozitive, autenticitate sporită.',
        '<b>Portretul robot computerizat</b> — exploatează datele martorului + fișierele criminalistice.'
      ]},
      { h:'Identificarea cadavrelor necunoscute', b:[
        '<b>Supraproiecția</b> — suprapunerea imaginii craniului peste fotografia persoanei dispărute.',
        '<b>Reconstituirea fizionomiei după craniu</b> — metoda <b>„Gherasimov-Rișcuția"</b> (reconstituirea plastică a țesuturilor moi).',
        '<b>Resturi osoase</b> (expertiza osteologică): natură umană, schelet întreg/mai multe persoane, vârstă, sex, talie, boli.',
        '<b>Sistem dentar / lucrări stomatologice</b> — util la catastrofe, incendii, explozii.',
        '<b>Expertiza fotografiei de portret</b> — confruntare, juxtapunere, valori unghiulare, caroiaj.'
      ]},
    ]},

  /* ═══ U6 ═══ */
  { id:'u6', nr:6, mat:'tehnica', titlu:'Elemente de balistică judiciară',
    rezumat:'Urme pe tub și pe glonț; urme principale și secundare ale împușcării; expertiza balistică și identificarea armei.',
    sectiuni:[
      { h:'Urme formate de armă pe cartuș', b:[
        '<b>Pe tub</b> (3 etape): la <b>încărcare</b> (dinamice longitudinale), la <b>tragere</b> (percutorul + peretele frontal al închizătorului, pe fundul cartușului), la <b>extragere</b> (gheara extractoare + pragul aruncător/ejector). Permit stabilirea tipului armei.',
        '<b>Pe glonț</b> — caracter <b>dinamic</b>; striații de la plinuri/flancurile ghinturilor; reflectă construcția interioară a țevii ghintuite.'
      ]},
      { h:'Urmele principale ale împușcării', b:[
        '<b>Perforare</b> (3 elemente): orificiu de intrare, canal, orificiu de ieșire. Pe corpul uman: orificiul de <b>intrare</b> = lipsă de țesut, diametru ≈ proiectil, margini spre interior; orificiul de <b>ieșire</b> = fără lipsă de țesut.',
        'La <b>țesături</b>: intrarea mai mică decât ieșirea + transport de fibre spre interior. La <b>geamuri</b>: trunchi de con cu baza mare în direcția de înaintare. La materiale <b>fragile</b> (cărămidă): intrarea mai mare.',
        '<b>Pătrundere (canale oarbe)</b> — orificiu + canal înfundat. <b>Ricoșare</b> — adâncituri/zgârieturi, modifică traiectoria.'
      ]},
      { h:'Urmele secundare (factori suplimentari)', b:[
        '<b>Indiferent de distanță</b>: <b>inelul de frecare/ștergere</b> (unsoare, praf, rugină) și <b>inelul de metalizare</b> (particule metalice).',
        '<b>La distanță mică / țeavă lipită</b>: rupturi de gaze (<b>&lt;10 cm</b>, formă stelară), urmele gurii țevii, arsuri, funingine, <b>tatuaj</b> (pulbere arsă incomplet, imprimată în dermă), stropi de unsoare.'
      ]},
      { h:'Expertiza balistică', b:[
        '<b>Examinare tehnică generală</b>: tipul/modelul/calibrul; starea de funcționare (declanșare accidentală?); examinarea muniției.',
        '<b>Urme secundare</b> pe mâna trăgătorului: nitrați/nitriți (reactivi cu brucină). Metode de certitudine: <b>MEB</b> (microscopia electronică cu baleiaj) + EDX.',
        '<b>Identificarea armei</b> (scopul final): examinare comparativă la <b>microscopul comparator</b> a gloanțelor/tuburilor de la fața locului cu cele trase experimental (captatoare de proiectile).'
      ]},
    ]},

  /* ═══ U7 ═══ */
  { id:'u7', nr:7, mat:'tehnica', titlu:'Cercetarea falsului în înscrisuri și a scrisului de mână',
    rezumat:'Manipularea și refacerea înscrisurilor; autenticitate și vechime; caracteristicile scrisului; expertiza grafoscopică; falsul material (înlăturare, adăugare, imitare, deghizare).',
    sectiuni:[
      { h:'Manipulare și refacere', b:[
        'Reguli: prindere cu penseta/mănuși; fără sublinieri/mențiuni; nu se capsează/coase/pliază; metodele distructive doar de expert, cu aprobarea organului judiciar, după fotografiere.',
        '<b>Refacere</b>: rupte/tăiate → de la colțuri/margini, între plăci de sticlă; <b>arse</b> → oprire oxigen, întărire cu șerlac, transport în vată; <b>ude</b> → uscare separată (cerneala <b>ferogalică</b> = cea mai rezistentă).'
      ]},
      { h:'Autenticitate și vechime', b:[
        '<b>Autenticitate</b>: formă/conținut (datat, semnat, ștampilat), termen de valabilitate, corespondența foto-persoană, elemente de securitate.',
        '<b>Securitate</b>: pasivă (filigranare) vs. activă (fibre, pastile fluorescente, fire de securitate — înlocuiesc filigranarea); cerneală magnetică la efecte bancare.',
        '<b>Vechime</b>: anacronism = fals; culoarea cernelii se stabilizează în ~2 ani; migrarea sulfaților &gt;10 ani.'
      ]},
      { h:'Caracteristicile scrisului de mână', b:[
        '<b>Ale exprimării</b> (extragrafice): vocabular, ortografie → cultură, profesie, vârstă, sex.',
        '<b>Topografice</b>: dispunerea textului, margini, distanța dintre rânduri.',
        '<b>Generale (dominantele grafice)</b>: gradul de evoluție (inferior/mediu/superior — cei cu scris inferior nu pot imita scrisul superior), forma, dimensiunea (gladiolate/ingladiolate), înclinarea, coeziunea, viteza, presiunea (crește viteza → scade presiunea), linia de bază.',
        '<b>Particulare</b>: <b>grame</b> (trăsături verticale de bază) și <b>ducte</b> (orizontale de legătură); dextrogir/sinistrogir.'
      ]},
      { h:'Expertiza grafoscopică', b:[
        'Obiective: autenticitatea, identificarea autorului anonim, fals prin imitare/deghizare.',
        'Modele de comparație: <b>libere</b> (autobiografii, scrisori — perioadă apropiată, instrument similar) și <b>experimentale</b> (probe luate în fața organului judiciar).'
      ]},
      { h:'Falsul material', b:[
        '<b>Înlăturare de text</b> — mecanică (răzuire/radiere) sau chimică (corodare). Detectare: stereomicroscop, vapori de iod (nuanță gălbuie), pudrare cu grafit, picătura de benzină, UV.',
        '<b>Adăugare de text</b> — îngrămădirea cuvintelor, micșorarea distanței între rânduri, schimbarea instrumentului. Regula intersectării: trăsăturile ulterioare se suprapun peste cele anterioare.',
        '<b>Imitare</b>: <b>liberă</b> (cu modelul în față/după memorie — apar caracteristicile plastografului) sau <b>servilă</b> (copiere strictă — traseu uniform, întreruperi nefirești, ritm scăzut).',
        '<b>Deghizare</b> (scrisori anonime) — deformarea caracteristicilor, scrierea cu mâna stângă, majuscule; autorul se apropie treptat de scrisul obișnuit.'
      ]},
    ]},

  /* ═══ U8 ═══ */
  { id:'u8', nr:8, mat:'tactica', titlu:'Cercetarea la fața locului (CFL)',
    rezumat:'Reguli tactice generale; primele măsuri; faza statică și faza dinamică; fixarea rezultatelor; constatările și expertizele.',
    sectiuni:[
      { h:'Reguli tactice generale', b:[
        '<b>1. Urgența</b> — imediat după sesizare (pericol de modificare/dispariție a urmelor; reflectarea principiului operativității).',
        '<b>2. Complet și detaliat</b> — obiectivitate; descoperirea urmelor latente/biologice/microurmelor + clarificarea <b>împrejurărilor negative</b>.',
        '<b>3. Conducere competentă</b> — echipă: procuror (conduce), ofițeri/agenți de poliție, medic legist.',
        '<b>4. Fixarea integrală</b> — <b>art. 195 C.pr.pen.</b> — proces-verbal (principalul mijloc procedural) + schițe, fotografii, video.'
      ]},
      { h:'Primele măsuri la fața locului', b:[
        'Salvarea victimelor + conservarea urmelor; delimitarea și paza; îndepărtarea persoanelor inutile + reținerea martorilor/suspecților (martorii nu comunică între ei; suspecții separat).',
        'Stabilirea sarcinilor; limitarea persoanelor din zonă; prevenirea modificărilor; echipament de protecție (contaminare); interzicerea comentariilor/fumatului.'
      ]},
      { h:'Faza statică', b:[
        'Examinare atentă <b>fără a aduce nicio modificare</b>; de la centru spre margine sau de la obiectul principal.',
        'Stabilirea stării/poziției probelor și urmelor; măsurarea distanțelor; fotografii de orientare/schiță/obiecte principale; determinarea modificărilor anterioare (cu ajutorul unui martor).'
      ]},
      { h:'Faza dinamică', b:[
        'Cea mai complexă etapă — participă toți membrii echipei; e permisă <b>atingerea/schimbarea poziției</b> obiectelor.',
        'Examinarea corpului victimelor și a obiectelor; descoperirea/fixarea/ridicarea urmelor; fotografii de detaliu + schița + procesul-verbal; primele declarații; clarificarea împrejurărilor negative.'
      ]},
      { h:'Constatările și expertizele (art. 172-191 C.pr.pen.)', b:[
        '<b>Oportunitatea</b> — utilă și la momentul potrivit (nu prematur).',
        '<b>Obiectul</b> — „fapte sau împrejurări" ce reclamă cunoștințele unui expert, <b>nu probleme de drept</b>.',
        '<b>Întrebări</b> clare, concise; <b>calitatea materialelor</b> — proveniență certă + elemente caracteristice suficiente.'
      ]},
    ]},

  /* ═══ U9 ═══ */
  { id:'u9', nr:9, mat:'tactica', titlu:'Cadrul tactic al organizării anchetei. Ascultarea martorilor',
    rezumat:'Planul de urmărire penală; elaborarea versiunilor; factorii de distorsiune ai percepției; regulile ascultării martorilor.',
    sectiuni:[
      { h:'Planul de urmărire penală', b:[
        'Elemente: versiunile, problemele, activitățile, termenele, persoanele. Formă scrisă (excepție: flagrantul).',
        '<b>Formula celor 7 întrebări</b> („disticul lui Daries"): ce faptă? unde? când? cine? cum? cu ajutorul cui? în ce scop?',
        '<b>Formula celor 4 întrebări</b> (elementele constitutive): obiectul, latura obiectivă, subiectul activ (+ participanții) și pasiv, latura subiectivă.'
      ]},
      { h:'Elaborarea versiunilor', b:[
        'Date suficiente cantitativ (minim, ca să nu se formuleze o infinitate) și calitativ (precise, concrete; surse procesuale + extraprocesuale).',
        'Raționamente: <b>deductiv</b> (general → particular), <b>inductiv</b> (particular → general), <b>prin analogie</b> (rar, incert — mod de operare).',
        'Versiunile — numai pentru fapte cu mai multe explicații; toate explicațiile posibile; construite logic.'
      ]},
      { h:'Factorii de distorsiune a percepției', b:[
        '<b>Obiectivi</b>: vizibilitatea, audibilitatea, durata percepției, disimularea înfățișării.',
        '<b>Subiectivi</b>: calitatea organelor de simț, personalitatea/instruirea, vârsta/inteligența, temperamentul, oboseala (alcool/droguri), stările afective, atenția, <b>tipul perceptiv</b> (analitic — femeia, detalii / sintetic — întregul).'
      ]},
      { h:'Ascultarea martorilor (art. 114-130 C.pr.pen.)', b:[
        '<b>Identificare</b> — nume, prenume, jurământ; climat psihologic adecvat.',
        '<b>Relatare liberă</b> — fără întrerupere, fără gesturi de aprobare/respingere, ajutor cu tact, fără sugestionare.',
        '<b>Întrebări</b> (etapă neobligatorie) — denaturări prin adăugare/omisiune/substituire/transformare. Tipuri: de <b>completare, precizare, ajutătoare, de control</b>. Clare, fără sugerarea răspunsului.'
      ]},
    ]},

  /* ═══ U10 ═══ */
  { id:'u10', nr:10, mat:'tactica', titlu:'Audierea persoanei vătămate și a suspectului/inculpatului',
    rezumat:'Factorii de distorsiune la victimă; tactica audierii persoanei vătămate; tactica audierii suspectului/inculpatului și procedeele tactice.',
    sectiuni:[
      { h:'Audierea persoanei vătămate (art. 111 C.pr.pen.)', b:[
        'Aceiași factori obiectivi/subiectivi ca la martor; femeile descriu mai fidel și apreciază mai bine culorile, bărbații apreciază mai bine obiectele/numerele.',
        'Verificarea identității → aducerea la cunoștință a faptelor + posibilitatea de a se constitui parte civilă.',
        'Relatare liberă cu răbdare; întrebări de completare/precizare/ajutătoare/control; verificarea prin coroborare cu celelalte probe.'
      ]},
      { h:'Audierea suspectului/inculpatului (art. 109-110 C.pr.pen.)', b:[
        'Fiecare ascultat <b>separat</b>; lăsat să declare liber (fără întrerupere); nu poate citi o declarație scrisă anterior; <b>interzise violențe/amenințări/promisiuni</b> (art. 102 C.pr.pen. — excluderea probelor nelegale).',
        '<b>Pozițiile inculpatului</b>: recunoaștere sinceră; respingerea acuzației; disimularea (recunoașterea unor fapte minore); refuzul de a declara / probe și alibiuri false.'
      ]},
      { h:'Procedee tactice de ascultare', b:[
        '<b>Ascultarea repetată</b> (declarații incomplete/contradictorii).',
        '<b>Ascultarea încrucișată</b> (de 2+ persoane simultan — risc: anchetatorii se pot încurca).',
        '<b>Întâlnirile surpriză</b> (după ce vede un complic introdus alături).',
        '<b>Complexul de vinovăție</b> (întrebări neutre alternate cu cuvinte „afectogene").',
        '<b>Ascultarea progresivă</b> (probe gradat, de la slab la puternic) vs. <b>ascultarea frontală</b> (probele cele mai puternice din primul moment).',
        'La mai mulți suspecți — se caută „<b>veriga cea mai slabă</b>".'
      ]},
    ]},

  /* ═══ U11 ═══ */
  { id:'u11', nr:11, mat:'tactica', titlu:'Tactica percheziției. Confruntarea, prezentarea pentru identificare, reconstituirea',
    rezumat:'Percheziția domiciliară (deplasare, primele măsuri, reguli, ascunzători) și corporală; confruntarea; prezentarea pentru identificare; reconstituirea.',
    sectiuni:[
      { h:'Percheziția — deplasare și intrare (art. 157-168¹ C.pr.pen.)', b:[
        '<b>Caracter inopinat</b>: mașina oprită la distanță; liftul cu un etaj mai sus/jos; sună la o altă familie.',
        'Fără persoane acasă → deschidere în prezența unui reprezentant/vecin/delegat. Refuz → forțarea ușii (la indivizi periculoși — pătrundere forțată fără întârziere). În prezența martorilor asistenți + eventual apărător.'
      ]},
      { h:'Primele măsuri și regulile percheziției', b:[
        'Inspectarea rapidă (WC-uri, sobe); strângerea persoanelor într-o încăpere; legitimare; familiarizarea cu topografia.',
        'Reguli: <b>minuțiozitate, metodic/sistematic</b> (fiecare încăpere), observarea comportamentului, conformitate cu legea.',
        '<b>Ascunzători</b>: concordanța dimensiuni exterioare/interioare (pereți dubli), greutatea normală, împrejurări negative (nuanța culorilor, lipsa prafului).'
      ]},
      { h:'Percheziția corporală', b:[
        '<b>Preliminară</b> — dezarmarea, prevenirea acțiunilor violente (față la perete).',
        '<b>Îmbrăcăminte</b> — căptușeală, cusături, buzunare, tocuri.',
        '<b>Corpul</b> — de o persoană de <b>același sex</b>; la nevoie medic (orificii naturale — examen radiologic).'
      ]},
      { h:'Confruntarea (art. 131 C.pr.pen.)', b:[
        'Se introduce persoana mai sinceră/cea care a solicitat-o; față în față (incomodează persoana de rea-credință); prima întrebare persoanei sincere; fără citirea declarațiilor.'
      ]},
      { h:'Prezentarea pentru identificare (art. 134-137 C.pr.pen.)', b:[
        'Persoane: grup de <b>3-4 persoane</b> cu caracteristici asemănătoare; persoana își alege locul; martorul indică elementele caracteristice. La mai mulți martori — separat, cu schimbarea locului.',
        'După fotografie: grup de <b>4 fotografii</b> în aceleași condiții, numerotate, în prezența martorilor asistenți.'
      ]},
      { h:'Reconstituirea (art. 193-195 C.pr.pen.)', b:[
        'Dispusă motivat, în orice moment al procesului; participă obligatoriu persoanele ale căror declarații se verifică + martorii asistenți.',
        'Condiții de loc/timp/mod cât mai apropiate; <b>excepție</b>: fapte care lezează demnitatea/pun în pericol viața/sănătatea.'
      ]},
    ]},

  /* ═══ U12 ═══ */
  { id:'u12', nr:12, mat:'metodologie', titlu:'Metodologia investigării omuciderii (art. 188-189 C.pen.)',
    rezumat:'Cele 8 probleme de clarificat; reguli metodologice; primele măsuri; CFL în omucideri; examinarea cadavrului și semnele morții; versiunile.',
    sectiuni:[
      { h:'Cele 8 probleme de clarificat', b:[
        '1. Cauza și <b>natura morții</b> (omor / sinucidere / accident) — medic legist + organ de UP.',
        '2. Locul săvârșirii. 3. Momentul comiterii (premeditare?). 4. Modul de operare (încadrare — art. 189 lit. a-h).',
        '5. Făptuitorul și participanții. 6. Victima (subiectul pasiv). 7. Instrumentele (agentul vulnerant). 8. Mobilul/scopul (problemă-cheie).'
      ]},
      { h:'Reguli metodologice generale', b:[
        'Echipă complexă (procuror conduce — art. 55-56 / 304 C.pr.pen.); operativitate (prioritate: CFL, ascultarea, constatările); cercetare atentă și calificată.',
        'De la <b>faptă la autor</b> (previne eroarea judiciară); continuitatea urmăririi penale; strictă conformitate cu legea.'
      ]},
      { h:'CFL în omucideri', b:[
        '<b>Regula</b>: în câmpul infracțional intră numai <b>procurorul criminalist și medicul legist</b> (evitarea distrugerii urmelor); prevenirea contaminării biologice; câinele de urmărire.',
        'Faza statică: constatarea morții (medic legist, în prezența procurorului); începe <b>de la victimă spre margine</b>; fixarea poziției cadavrului.',
        'Faza dinamică: examinarea cadavrului (medic legist + procuror + expert), a locului de sub cadavru; clarificarea împrejurărilor negative.'
      ]},
      { h:'Examinarea cadavrului și semnele morții', b:[
        'Se începe numai după constatarea decesului.',
        '<b>Semne precoce</b> — absența respirației/activității cardiace, areflexie (valoare relativă — moarte aparentă); reacția pupilei la atropină (4h) / pilocarpină (6h).',
        '<b>Semne semitardive</b> (certitudine): răcirea (~1°/oră, ~20h), <b>rigiditatea cadaverică</b> (maxilar → membre; ciclu 2-36h, maximă la ~10h), <b>lividitățile</b> (apar ~5h, maxime ~15h, nu se mai modifică după ~12h).',
        '<b>Semne tardive/conservatoare</b> — putrefacție, mumifiere, adipoceară, congelare.'
      ]},
      { h:'Versiunile', b:[
        'Întrebarea decisivă: „<b>cui profită omorul / cine avea interesul să-l comită?</b>"; unde/când/cu cine și-a petrecut timpul victima.',
        'Versiunile se verifică <b>concomitent</b>, indiferent de verosimilitate, până la eliminarea celor neconforme.'
      ]},
    ]},

  /* ═══ U13 ═══ */
  { id:'u13', nr:13, mat:'metodologie', titlu:'Investigarea infracțiunilor contra patrimoniului. Delapidarea. Afaceri',
    rezumat:'Furtul și tâlhăria (probleme de clarificat); delapidarea (art. 295); infracțiunile din domeniul afacerilor și financiar-bancar.',
    sectiuni:[
      { h:'Furt și tâlhărie (art. 228, 229, 233, 234 C.pen.)', b:[
        '1. Determinarea concretă a bunurilor (recuperare + prejudiciu). 2. Locul și momentul (furt simplu/calificat). 3. Mijloacele și metodele (efracție, escaladare — încadrarea).',
        '4. Făptuitorul și participanții (+ tăinuire/favorizare). 5. Persoana vătămată/posesorul. 6. Condițiile favorizante (caracter preventiv).'
      ]},
      { h:'Delapidarea (art. 295 C.pen.)', b:[
        'Probleme: obiectul material, latura obiectivă, făptuitorii, vinovăția, scopul/mobilul; direcția: <b>recuperarea prejudiciului</b>.',
        'Primele măsuri: cunoașterea situației reale a gestiunii (<b>inventarieri, revizii contabile</b> — art. 61 C.pr.pen.); stabilirea cauzelor lipsurilor/plusurilor; percheziții + ridicare de înscrisuri.',
        'Expertize frecvente: <b>contabile, merceologice, economico-financiare</b>.'
      ]},
      { h:'Infracțiunile din domeniul afacerilor', b:[
        'Moduri de operare: <b>nume fals</b> (cont cu acte false), <b>calitate falsă</b> (fals delegat), <b>prezentarea unui înscris</b> nereal.',
        'Înrudite cu escrocheria: manipularea de date inexacte (prospecte financiare, subscripții fictive).',
        'Direcții metodologice: cunoașterea stării de fapt + evaluarea prejudiciului (inventarieri/expertize), ridicarea de înscrisuri, audieri, expertize.'
      ]},
      { h:'Financiar-bancar', b:[
        'Băncile: doar cu autorizarea BNR; nu ca SRL; capital vărsat integral în 2 ani (min. 50% la subscriere); interdicția pozițiilor dominante.'
      ]},
    ]},

  /* ═══ U14 ═══ */
  { id:'u14', nr:14, mat:'metodologie', titlu:'Traficul de stupefiante. Criminalitatea organizată',
    rezumat:'Legea 143/2000 — clasificarea drogurilor; moduri de operare; investigarea traficului și flagrantul; criminalitatea organizată și mafia.',
    sectiuni:[
      { h:'Clasificarea drogurilor (Legea 143/2000)', b:[
        '<b>Droguri de mare risc</b>: heroină, mescalină, morfină, amfetamină, cocaină, codeină, opium.',
        '<b>Droguri de risc</b>: canabis, rezină/ulei de canabis, diazepam, meprobamat.',
        'După acțiune: <b>psiholeptice</b> (depresive — barbiturice, tranchilizante), <b>psihoanaleptice</b> (stimulente — amfetamină, opiacee, cocaină), <b>psihodisleptice</b> (halucinogene). Convenția Unică 1961 (stupefiante) + Convenția 1971 (psihotrope).'
      ]},
      { h:'Modalitățile faptei', b:[
        '<b>Trafic propriu-zis</b>: producere, fabricare, procurare, deținere, vânzare, distribuire.',
        '<b>Înlesnirea</b>: cultivarea/experimentarea plantelor.',
        '<b>Favorizarea</b>: introducerea/scoaterea din țară, import/export, rețete fără acoperire, organizarea/finanțarea.'
      ]},
      { h:'Investigarea și flagrantul', b:[
        'Depistare: metode <b>tactice</b> (supravegheri, verificări) + <b>tehnico-științifice</b> (raze X, examinare neutronică, radare, AWACS).',
        'Identificarea toxicomanilor (sevraj: lăcrimare, dilatarea pupilelor, agitație; sub influență: somnolență, apatie).',
        'CFL: truse cu reactivi, sondă/periscop, radiografiere. Faza statică (prevenirea intoxicațiilor, fotografiere) + dinamică (examen medical, recoltare sânge/urină).',
        'Flagrantul: pregătire (oportunitate, date despre făptuitor, mijloace tehnice) + realizare (martori, întreruperea activității, primul ajutor).'
      ]},
      { h:'Criminalitatea organizată', b:[
        '<b>Mafia</b> — structură ierarhizată, lider autoritar, cod de conduită, ritualuri, legea tăcerii.',
        '<b>Interpol</b>: familiile mafiei, organizații profesionale, organizații etnice (Triadele, Yakuza).',
        'Activități grave: trafic de droguri/persoane/arme, falsul de monedă, autovehicule furate, spălarea banilor, terorismul. România — pe „<b>Ruta balcanică</b>" a heroinei.',
        'Etape: obținerea de informații → investigații → urmărire penală. Flagrantul: pregătire, pătrundere (securitate + protejarea celor sub acoperire), realizare (înainte/în timpul/după consumarea faptei).'
      ]},
    ]},
];

/* ═══════════ RECALL — întrebare/răspuns pentru memorare activă ═══════════ */
const RECALL = {
  u1:[
    {q:'Care sunt cele 3 părți ale Criminalisticii?', a:'Tehnica, tactica și metodologia criminalistică.'},
    {q:'Ce spune principiul legalității despre proba științifică obținută ilegal?', a:'Nu are nicio valoare probatorie, chiar dacă e profund științifică.'},
    {q:'Care sunt modalitățile generale (metodele) folosite de Criminalistică?', a:'Observația, analiza, sinteza, deducția, inducția și comparația.'},
    {q:'Care sunt cele 2 faze ale identificării criminalistice?', a:'(1) Delimitarea grupului/genului; (2) individualizarea — determinarea obiectului concret.'},
    {q:'Care e fundamentul metodologic al identificării?', a:'„Selectare și comparare" — examinarea comparativă pe modele create experimental.'},
    {q:'Ce sunt obiectele scop vs. obiectele mijloc de identificare?', a:'Scop = ce urmează a fi identificat (autorul, instrumentele); mijloc = urmele și modelele de comparație.'},
  ],
  u2:[
    {q:'Ce tipuri de fotografie-schiță există la CFL?', a:'Unitară, panoramică (liniară/circulară), pe sectoare, încrucișată (elimină zonele oarbe).'},
    {q:'În ce fază se face fotografia obiectelor principale? Dar cea de detaliu?', a:'Obiectelor principale — faza statică; de detaliu — faza dinamică.'},
    {q:'Cum se fotografiază cadavrele?', a:'În poziția și starea în care au fost găsite, fără modificări.'},
    {q:'Care sunt cele 3 procedee ale fotografiei de comparare?', a:'Confruntare, suprapunere (supraproiecția), continuitate liniară/juxtapunere.'},
    {q:'Ce proprietate a UV este folosită? Dar a IR?', a:'UV — provoacă fluorescența; IR — străbat unele corpuri fără a fi influențate de fum/praf/ceață.'},
  ],
  u3:[
    {q:'Care urme redau cel mai bine detaliile — statice sau dinamice?', a:'Statice (fără mișcare între suprafețe); dinamice servesc doar la identificări de gen.'},
    {q:'Care sunt cele 3 proprietăți ale desenului papilar?', a:'Unicitate, fixitate (din luna a V-a intrauterină), inalterabilitate.'},
    {q:'Cu ce reactiv chimic se revelează urmele pe hârtie?', a:'Ninhidrina (reacționează cu aminoacizii din sudoare, chiar și urme vechi).'},
    {q:'Cum se ridică prin mulaj o urmă de picior în zăpadă?', a:'Cu sulf topit (se răcește rapid fără să-și piardă fluiditatea).'},
    {q:'Diferența dintre urma de stratificare și cea de destratificare?', a:'Stratificare = depunere de substanță pe suport; destratificare = ridicare a substanței de pe suport.'},
  ],
  u4:[
    {q:'După ce vârstă oferă urmele de dinți identificare sigură?', a:'După 25 de ani, când întreaga dantură e formată.'},
    {q:'Ce reacții dau certitudinea că o urmă e de sânge?', a:'Reacțiile microcristalografice Teichman și Takayama.'},
    {q:'Cât supraviețuiesc spermatozoizii intravaginal?', a:'~48 de ore la o femeie în viață; până la 19 zile la cadavre înghețate.'},
    {q:'Care sunt singurele celule fără nucleu din corpul uman?', a:'Globulele roșii (hematiile).'},
    {q:'Care sunt cele 3 straturi ale firului de păr?', a:'Cuticula (exterior), cortexul (pigmenți), medulara (canal medular).'},
  ],
  u5:[
    {q:'Ce sunt formele statice vs. dinamice la portretul vorbit?', a:'Statice — talia, forma feței; dinamice (funcționale) — mersul, mimica, privirea.'},
    {q:'Ce e fotorobotul?', a:'Colaj fotografic din elemente faciale ale unor persoane diferite (zonele frontală, nazală, bucală).'},
    {q:'Cum se numește metoda reconstituirii fizionomiei după craniu?', a:'Metoda „Gherasimov-Rișcuția".'},
    {q:'Ce e supraproiecția?', a:'Suprapunerea imaginii craniului necunoscut peste fotografia persoanei dispărute.'},
  ],
  u6:[
    {q:'În ce 3 momente se formează urmele pe tub?', a:'La încărcare, la tragere (percutorul), la extragere (gheara extractoare + ejectorul).'},
    {q:'Cum arată orificiul de intrare pe corpul uman?', a:'Cu lipsă de țesut, diametru ≈ proiectilul, margini îndreptate spre interior.'},
    {q:'Ce sunt inelul de frecare și inelul de metalizare?', a:'Urme secundare formate indiferent de distanță: frecare = unsoare/praf/rugină; metalizare = particule metalice.'},
    {q:'De la ce distanță apar rupturile de gaze (formă stelară)?', a:'La trageri sub 10 cm.'},
    {q:'Cu ce se face identificarea finală a armei?', a:'Examinare comparativă la microscopul comparator (gloanțe de la fața locului vs. trase experimental).'},
  ],
  u7:[
    {q:'Care cerneală e cea mai rezistentă la apă?', a:'Cerneala ferogalică.'},
    {q:'Persoanele cu scris inferior pot imita scrisul superior?', a:'Nu — nu pot imita persoanele cu un scris superior.'},
    {q:'Ce sunt gramele și ductele?', a:'Grame = trăsăturile verticale de bază ale literei; ducte = trăsăturile orizontale de legătură.'},
    {q:'Diferența dintre imitarea liberă și cea servilă?', a:'Liberă — cu modelul în față/după memorie (apar caracteristicile plastografului); servilă — copiere strictă (traseu uniform, ritm scăzut).'},
    {q:'Care e regula intersectării trăsăturilor?', a:'Trăsăturile executate ulterior se suprapun peste cele anterioare.'},
  ],
  u8:[
    {q:'Care articol reglementează procesul-verbal de CFL?', a:'Art. 195 C.pr.pen. — principalul mijloc procedural de fixare.'},
    {q:'Ce se face în faza statică vs. dinamică?', a:'Statică — examinare fără nicio modificare; dinamică — e permisă atingerea/schimbarea poziției obiectelor.'},
    {q:'Ce sunt împrejurările negative?', a:'Neconcordanțele dintre starea locului faptei și fapta ca atare (simulare/disimulare).'},
    {q:'Poate obiectul expertizei să fie o problemă de drept?', a:'Nu — doar „fapte sau împrejurări" ce reclamă cunoștințele unui expert.'},
  ],
  u9:[
    {q:'Care e formula celor 7 întrebări?', a:'Ce faptă? unde? când? cine? cum? cu ajutorul cui? în ce scop? („disticul lui Daries").'},
    {q:'Care sunt cele 3 forme de raționament?', a:'Deductiv (general→particular), inductiv (particular→general), prin analogie (rar, incert).'},
    {q:'Ce reține tipul perceptiv analitic vs. sintetic?', a:'Analitic (femeia) — amănunte/detalii; sintetic — întregul, caracteristicile generale.'},
    {q:'Ce tipuri de întrebări se pun martorului?', a:'De completare, de precizare, ajutătoare, de control.'},
  ],
  u10:[
    {q:'Care articol reglementează audierea persoanei vătămate?', a:'Art. 111 C.pr.pen.'},
    {q:'Ce interzice art. 102 C.pr.pen. la audierea suspectului?', a:'Violențe, amenințări, promisiuni — probele obținute nelegal se exclud.'},
    {q:'Care sunt pozițiile posibile ale unui inculpat?', a:'Recunoaștere sinceră; respingerea acuzației; disimulare; refuzul de a declara / alibiuri false.'},
    {q:'Ce e tactica ascultării progresive vs. frontale?', a:'Progresivă — probe gradat de la slab la puternic; frontală — cele mai puternice probe din primul moment.'},
    {q:'Ce se caută la mai mulți suspecți?', a:'„Veriga cea mai slabă" a sistemului de apărare.'},
  ],
  u11:[
    {q:'De acel sex trebuie să fie cel care face percheziția corporală a corpului?', a:'Da — de o persoană de același sex; la nevoie, un medic.'},
    {q:'Din câte persoane e grupul la prezentarea pentru identificare?', a:'3-4 persoane cu caracteristici asemănătoare (4 fotografii la recunoașterea după foto).'},
    {q:'Cine participă obligatoriu la reconstituire?', a:'Persoanele ale căror declarații se verifică + martorii asistenți.'},
    {q:'Ce fapte NU pot face obiectul reconstituirii?', a:'Cele care lezează demnitatea ori pun în pericol viața/sănătatea participanților.'},
    {q:'La confruntare, cui i se adresează prima întrebare?', a:'Persoanei considerate mai sincere.'},
  ],
  u12:[
    {q:'Care e prima problemă de clarificat în omucidere?', a:'Cauza și natura morții (omor / sinucidere / accident).'},
    {q:'Cine intră în câmpul infracțional la CFL în omucideri?', a:'Numai procurorul criminalist și medicul legist.'},
    {q:'De unde începe cercetarea la CFL în omucideri?', a:'De la victimă spre marginea locului faptei.'},
    {q:'Când se instalează rigiditatea maximă?', a:'La ~10 ore de la deces (ciclu între 2 și 36 de ore, dinspre maxilar spre membre).'},
    {q:'Care e întrebarea decisivă la elaborarea versiunilor?', a:'„Cui profită omorul / cine avea interesul să-l comită?"'},
  ],
  u13:[
    {q:'Ce transformă furtul simplu în calificat?', a:'Efracția, escaladarea, arma asupra făptuitorului etc. (art. 229 C.pen.).'},
    {q:'Care sunt primele măsuri la delapidare?', a:'Cunoașterea situației reale a gestiunii — inventarieri, revizii contabile (art. 61 C.pr.pen.).'},
    {q:'Ce expertize sunt frecvente la delapidare?', a:'Contabile, merceologice, economico-financiare.'},
    {q:'Care sunt cele 3 moduri de operare în afaceri?', a:'Nume fals, calitate falsă, prezentarea unui înscris nereal.'},
  ],
  u14:[
    {q:'Cum clasifică Legea 143/2000 drogurile?', a:'Droguri de mare risc (heroină, cocaină) și droguri de risc (canabis, diazepam).'},
    {q:'Pe ce „rută" se află România în traficul de droguri?', a:'Pe „Ruta balcanică" a heroinei, dinspre Turcia spre Europa Occidentală.'},
    {q:'Care sunt cele 3 grupe de organizații criminale după Interpol?', a:'Familiile mafiei, organizațiile profesionale, organizațiile criminale etnice (Triadele, Yakuza).'},
    {q:'Care sunt cele 3 momente posibile ale realizării flagrantului?', a:'Înainte, în timpul și după consumarea actului infracțional.'},
  ],
};

/* ═══════════ DEFINIȚII — formulările precise pentru oral ═══════════ */
const DEFINITII = [
  {t:'Criminalistica', d:'Știință judiciară, cu caracter autonom și unitar, care cuprinde un ansamblu de cunoștințe despre metodele, mijloacele și procedeele tactice destinate descoperirii, cercetării infracțiunilor, identificării persoanelor implicate și prevenirii faptelor penale.', u:'u1'},
  {t:'Urma infracțiunii', d:'Orice modificare materială intervenită în condițiile săvârșirii unei fapte prevăzute de legea penală, între faptă și modificare existând un raport de cauzalitate directă.', u:'u1'},
  {t:'Identificarea criminalistică', d:'Proces de constatare a identității unei persoane, obiect sau fenomen, aflate în legătură cauzală directă cu fapta penală, prin metode științifice, în scopul stabilirii adevărului judiciar.', u:'u1'},
  {t:'Tehnica criminalistică', d:'Ansamblul metodelor și mijloacelor tehnico-științifice destinate descoperirii, fixării, ridicării și examinării urmelor sau mijloacelor materiale de probă.', u:'u1'},
  {t:'Tactica criminalistică', d:'Totalitatea procedeelor și regulilor privind efectuarea actelor de urmărire penală și de investigație penală (altele decât normele de drept).', u:'u1'},
  {t:'Metodologia criminalistică', d:'Ansamblul de reguli privind cercetarea unor categorii de infracțiuni (accidente, domeniul afacerilor, criminalitate informatică etc.).', u:'u1'},
  {t:'Fotografia judiciară', d:'Ansamblu de procedee tehnico-științifice necesare investigării, fixării și redării rezultatelor cercetărilor criminalistice sub forma imaginilor fotografice.', u:'u2'},
  {t:'Dactiloscopia', d:'Ramură a Criminalisticii care se ocupă cu examinarea și clasificarea desenelor papilare (dermatoglife), în vederea identificării persoanei.', u:'u3'},
  {t:'Desenul papilar', d:'Ansamblu format din sistemul liniilor paralele ale crestelor papilare, separate între ele de șanțurile papilare; are 3 proprietăți: unicitate, fixitate, inalterabilitate.', u:'u3'},
  {t:'Portretul vorbit', d:'Metodă de identificare a persoanelor pe baza descrierii semnalmentelor exterioare de către o altă persoană, folosind 3 gradații: mare, mijlociu, mic.', u:'u5'},
  {t:'Balistica judiciară', d:'Ramură care studiază armele de foc, munițiile și urmele formate prin tragere, în vederea identificării armei și a împrejurărilor tragerii.', u:'u6'},
  {t:'Urme principale ale tragerii', d:'Urmele formate direct de proiectil: perforare (intrare, canal, ieșire), pătrundere (canale oarbe) și ricoșare.', u:'u6'},
  {t:'Urme secundare ale tragerii', d:'Urmele factorilor suplimentari: unele indiferent de distanță (inel de frecare, inel de metalizare), altele la distanță mică (rupturi de gaze, funingine, tatuaj).', u:'u6'},
  {t:'Cercetarea la fața locului', d:'Activitate de urmărire penală ce constă în examinarea locului unde s-a săvârșit fapta, pentru descoperirea, fixarea și ridicarea urmelor și mijloacelor materiale de probă; are o fază statică și o fază dinamică.', u:'u8'},
  {t:'Împrejurările negative', d:'Neconcordanțele dintre starea locului faptei și fapta ca atare, care reprezintă încercări de simulare sau disimulare a unei fapte penale.', u:'u8'},
  {t:'Versiunea de urmărire penală', d:'Explicație probabilă, întemeiată pe date concrete, cu privire la fapta cercetată sau la împrejurările ei; se elaborează numai pentru fapte ce pot avea mai multe explicații.', u:'u9'},
  {t:'Confruntarea', d:'Act de urmărire penală prin care sunt ascultate simultan două persoane, între ale căror declarații anterioare există contraziceri, pentru clarificarea acestora.', u:'u11'},
  {t:'Reconstituirea', d:'Act de urmărire penală prin care se reproduc, în condiții cât mai apropiate de cele reale, fapta sau împrejurarea cercetată, pentru a verifica ori preciza date.', u:'u11'},
  {t:'Mafia', d:'Segment infracțional cu structură organizatorică ierarhizată și un lider autoritar, cod de conduită obligatorie, ritualuri de admitere și lege a tăcerii, în scopul controlului asupra unor sectoare ale economiei.', u:'u14'},
];

/* ═══════════ CAPCANE — perechi ușor de confundat (esențial la oral) ═══════════ */
const CAPCANE = [
  {a:'Urme statice', b:'Urme dinamice', dif:'Statice = fără mișcare între suprafețe, redau detalii fine (mâini, buze) → identificare individuală. Dinamice = alunecare (frânare) → doar identificări de gen/grup.', u:'u3'},
  {a:'Stratificare', b:'Destratificare', dif:'Stratificare = se DEPUNE substanță pe suport. Destratificare = se RIDICĂ substanța aflată pe suport (atingerea unei suprafețe prăfuite).', u:'u3'},
  {a:'Orificiul de intrare', b:'Orificiul de ieșire', dif:'Pe corpul uman: intrarea are LIPSĂ de țesut (margini spre interior), ieșirea NU. Pe țesături: intrarea e mai MICĂ. Pe geam: intrarea mai mică (con cu baza mare pe direcția de înaintare).', u:'u6'},
  {a:'Inel de frecare', b:'Inel de metalizare', dif:'Ambele urme secundare formate INDIFERENT de distanță. Frecare/ștergere = unsoare, praf, rugină. Metalizare = particule metalice de pe proiectil.', u:'u6'},
  {a:'Fotografia obiectelor principale', b:'Fotografia de detaliu', dif:'Obiectelor principale = faza STATICĂ (fără modificări). De detaliu = faza DINAMICĂ (se pot muta obiectele).', u:'u2'},
  {a:'Faza statică (CFL)', b:'Faza dinamică (CFL)', dif:'Statică = NU se aduce nicio modificare. Dinamică = e permisă atingerea/schimbarea poziției obiectelor; cea mai complexă etapă.', u:'u8'},
  {a:'Imitare liberă', b:'Imitare servilă', dif:'Liberă = cu modelul în față sau după memorie → apar caracteristicile proprii ale plastografului. Servilă = copiere strictă → traseu uniform, întreruperi nefirești, ritm scăzut.', u:'u7'},
  {a:'Semne precoce ale morții', b:'Semne semitardive', dif:'Precoce (valoare RELATIVĂ — moarte aparentă): absența respirației, areflexie. Semitardive (CERTITUDINE): răcirea, rigiditatea, lividitățile.', u:'u12'},
  {a:'Rigiditatea cadaverică', b:'Lividitățile cadaverice', dif:'Rigiditatea: maxilar → membre, ciclu 2-36h, maximă ~10h. Lividitățile: apar ~5h, maxime ~15h, nu se mai modifică după ~12h.', u:'u12'},
  {a:'Raționament deductiv', b:'Raționament inductiv', dif:'Deductiv = de la GENERAL la particular. Inductiv = de la PARTICULAR (elementele cauzei) la general/esențial.', u:'u9'},
  {a:'Ascultare progresivă', b:'Ascultare frontală', dif:'Progresivă = probele prezentate GRADAT, de la slabe la puternice. Frontală = probele cele mai puternice din PRIMUL moment.', u:'u10'},
  {a:'Droguri de mare risc', b:'Droguri de risc', dif:'Mare risc: heroină, morfină, cocaină, amfetamină, opium. De risc: canabis, diazepam, meprobamat.', u:'u14'},
  {a:'Formula celor 7 întrebări', b:'Formula celor 4 întrebări', dif:'7 (Daries): ce/unde/când/cine/cum/cu cine/în ce scop. 4: obiectul, latura obiectivă, subiectul, latura subiectivă (elementele constitutive).', u:'u9'},
  {a:'Trafic propriu-zis', b:'Favorizarea traficului', dif:'Propriu-zis = producere, deținere, vânzare, distribuire. Favorizare = introducerea/scoaterea din țară, import/export, rețete fără acoperire, finanțare.', u:'u14'},
  {a:'Persoane secretoare', b:'Persoane nesecretoare', dif:'Cercetarea urmelor de salivă e posibilă doar la persoanele SECRETOARE — cele care elimină în secreții antigene, permițând stabilirea grupei sanguine.', u:'u4'},
];

/* Etichete materii pentru filtrare */
const MATERII = {
  intro:{ lbl:'Introducere', ico:'⚖️' },
  tehnica:{ lbl:'Tehnică', ico:'🔬' },
  tactica:{ lbl:'Tactică', ico:'🎯' },
  metodologie:{ lbl:'Metodologie', ico:'📋' },
};
