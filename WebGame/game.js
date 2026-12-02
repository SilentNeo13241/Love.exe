/* LOVE.exe — story and game state, kept separate from the presentation. */
(() => {
  'use strict';
  const cast = {
    you:{name:'Du',mark:'·'}, mara:{name:'Mara',mark:'M',portrait:'Character_LoveInterestFemale_Neutral.svg'}, leon:{name:'Leon',mark:'L',portrait:'Character_LoveInterestMale_Neutral.svg'},
    noa:{name:'Noa',mark:'N',portrait:'Character_NonBinary_Neutral.svg'}, bastian:{name:'Bastian',mark:'B',portrait:'Character_Bastian_Neutral.svg'}, sam:{name:'Sam',mark:'S',portrait:'Character_TransCharacter_Neutral.svg'},
    frauKern:{name:'Frau Kern',mark:'K'}, erz:{name:'Erzählung',mark:'✳'}
  };
  const stats = ['self','open','respect'];
  const effectKeys = new Set([...stats,...['leon','mara','noa','bastian'].flatMap(id=>[`trust${id[0].toUpperCase()+id.slice(1)}`,`aff${id[0].toUpperCase()+id.slice(1)}`])]);
  const choice = (label, description, effects={}, flags=[], requires=null, set=null) => {
    // Accept both the intended flag arrays and older content objects. Several story
    // choices were authored with flag objects, which are not iterable at click time.
    const normalizedEffects={};const normalizedFlags=[];
    for(const [key,value] of Object.entries(effects||{})){
      if(effectKeys.has(key))normalizedEffects[key]=Number(value)||0;
      else if(value)normalizedFlags.push(key);
    }
    if(Array.isArray(flags))normalizedFlags.push(...flags);
    else if(flags&&typeof flags==='object')for(const [key,value] of Object.entries(flags)){
      if(effectKeys.has(key))normalizedEffects[key]=(normalizedEffects[key]||0)+(Number(value)||0);
      else if(value)normalizedFlags.push(key);
    }
    return {label,description,effects:normalizedEffects,flags:normalizedFlags,requires,set};
  };
  const line = (speaker,text,choices=null) => ({speaker,text,choices});
  const scene = (id,title,place,people,lines) => ({id,title,place,people,lines});
  const chapters = [
    {id:'pro',title:'Prolog · A New Beginning',intro:'Ein neues Schuljahr. Ein neues Klassenzimmer. Sieben Kapitel über Erwartungen, Nähe und den Mut, den eigenen Weg zu finden.',tasks:[scene('prolog','Ein Platz am Fenster','Klassenzimmer',['erz','frauKern','leon','mara','noa','bastian'],[
      line('erz','Der Regen zeichnet schmale Linien ans Fenster. Du sitzt in einer neuen Klasse und versuchst, dir die Namen zu merken.'),
      line('frauKern','Willkommen. In diesem Halbjahr beschäftigen wir uns mit Erwartungen: Wer entscheidet eigentlich, was „normal“ ist?'),
      line('leon','Ich bin Leon. Wenn du beim Sportteam mitmachen willst, sag Bescheid. Ich kenne hier schon alle Abläufe. Fast alle.'),
      line('mara','Hi! Ich bin Mara. Ich helfe dir gern, dich zurechtzufinden. Also, wenn du magst.'),
      line('noa','Noa. Meine Pronomen sind dey/deren. Du musst dir nichts Besonderes ausdenken — einfach fragen, wenn du unsicher bist.'),
      line('bastian','Bastian. Das Projekt klingt nach viel Gerede. Mal sehen, ob am Ende auch was dabei herauskommt.'),
      line('erz','Frau Kern bittet dich, in der Runde kurz zu sagen, worauf du dich im neuen Jahr freust.'),
      line('you','Wie möchtest du dich vorstellen?',[
        choice('Offen und ehrlich','„Ich bin gespannt, euch kennenzulernen. Ich weiß selbst noch nicht alles über mich.“',{self:1,open:1,respect:1}),
        choice('Locker und zurückhaltend','„Ich schaue erst einmal, wie das Jahr wird.“',{}),
        choice('Mit einem Witz die Spannung lösen','„Hauptsache, das Projekt hat weniger Gruppen-Chats als Folien.“',{open:1})
      ]),
      line('erz','Ein paar lachen. Draußen hört der Regen auf. Für heute reicht es, erst einmal anzukommen.')
    ])]},
    {id:'c1',title:'Kapitel 1 · First Impressions',intro:'Der erste Schultag ist noch nicht vorbei. Such dir aus, wen du zuerst ansprichst; die Reihenfolge bleibt ganz bei dir.',tasks:[
      scene('leon1','Der sichere Wurf','Schulhof · Basketballplatz',['leon'],[
        line('erz','Leon trifft den Korb aus einer Entfernung, die nach Absicht aussieht. Beim nächsten Wurf geht der Ball daneben. Sein Lächeln verschwindet für einen Moment.'),line('leon','Zwei Treffer beim Aufwärmen. Zählt nur nicht, wenn jemand zuschaut.'),line('you','Was sagst du?',[
          choice('„Du musst nicht jedes Mal abliefern.“','Du lässt Raum für mehr als seine Punktzahl.',{open:1,respect:1},{trustLeon:1}),
          choice('„Der nächste sitzt bestimmt.“','Eine kleine Ermutigung, ohne großes Aufheben.',{open:1},{trustLeon:1}),
          choice('„Das war jetzt kein Weltrekord.“','Der Spruch bringt ein Lachen, aber Leon wirkt etwas angespannter.',{respect:-1})
        ]),line('leon','Vielleicht ist es leichter, wenn niemand gerade mitzählt.')
      ]),
      scene('mara1','Gute erste Eindrücke','Cafeteria',['mara'],[
        line('erz','Mara richtet den Kragen ihrer Jacke und mustert die Cafeteria. Auf ihrem Tablett liegt ein Heft mit Skizzen zwischen ihren Sachen.'),line('mara','Ich kenne die Hälfte der Leute hier. Trotzdem überlege ich jedes Mal, ob ich irgendwas Falsches sage.'),line('you','Wie reagierst du?',[
          choice('Nach ihren Interessen fragen','„Was zeichnest du da?“', {open:1,respect:1},{trustMara:1}),
          choice('Sagen, dass du dich auch erst einfinden musst','„Geht mir genauso. Wir müssen heute nicht alles richtig machen.“',{self:1,open:1},{trustMara:1}),
          choice('Ihre Sorge abtun','„Du wirkst doch ohnehin total beliebt.“',{},['maraStatus'])
        ]),line('mara','Oh. Es geht nicht nur darum, wie ich wirke. Aber danke, dass du fragst.')
      ]),
      scene('noa1','Ein Name, den du dir merkst','Bibliothek',['noa'],[
        line('erz','Noa klebt farbige Zettel an die Projektmappe. Dey findet für jede Idee eine andere Farbe.'),line('noa','Manche sortieren Menschen automatisch in zwei Schubladen. Ich passe in keine davon. Noa und dey/deren stimmen.'),line('you','Was möchtest du antworten?',[
          choice('„Danke, dass du es mir sagst. Ich merke es mir.“','Noa lächelt. Das Gespräch kann ganz normal weitergehen.',{open:1,respect:1},{trustNoa:1}),
          choice('„Welche Farben sind für die einzelnen Themen?“','Du greifst den Faden der Projektmappe auf.',{open:1},{trustNoa:1}),
          choice('Dich entschuldigen und nachfragen, wenn du es später brauchst','Ehrlich zu sein ist besser, als so zu tun, als wüsstest du alles.',{self:1,respect:1},{trustNoa:1})
        ]),line('noa','Fragen ist völlig okay. So lernen wir voneinander.')
      ]),
      scene('bastian1','Ein Kommentar zu viel','Schulflur',['bastian','erz'],[
        line('erz','Du kommst an der Treppe vorbei, als Bastian über eine Serie spricht, die sein Freund mag.'),line('bastian','Schon wieder so eine „Jungen lieben Jungen“-Serie. Muss man nicht überall reinpacken.'),line('you','Wie reagierst du?',[
          choice('Klar widersprechen','„Das wertet andere ab. Du weißt doch gar nicht, wer hier mithört.“',{open:1,respect:2},{bastianConfronted:1}),
          choice('Nachfragen','„Was stört dich daran so?“',{open:1},{trustBastian:1}),
          choice('Thema wechseln, ohne zuzustimmen','Du willst den Streit nicht im Flur führen.',{respect:0},{bastianSilent:1})
        ]),line('bastian','Ist doch nur eine Serie. Vergiss es.')
      ])
    ]},
    {id:'c2',title:'Kapitel 2 · Getting Closer',intro:'Die ersten Wochen sind vergangen. Jetzt kannst du Zeit mit den anderen verbringen und herausfinden, was ihnen wichtig ist.',tasks:[
      scene('leon2','Nicht immer Erster','Sporthalle · Basketball',['leon'],[
        line('erz','Beim Training verfehlt Leon einen einfachen Wurf. Er ballt die Hände, als könnte er den Fehler darin festhalten.'),line('leon','Ich hasse es, nicht der Beste zu sein. Wenn ich nachlasse, merken es alle.'),line('you','Wie antwortest du?',[
          choice('„Du musst deinen Wert nicht beweisen.“','Leon atmet durch und nickt.',{self:1,open:1,respect:1},{trustLeon:2}),
          choice('„Fehler gehören beim Training dazu.“','Ein sachlicher, freundlicher Gedanke.',{open:1,respect:1},{trustLeon:1}),
          choice('„Dann trainier eben mehr.“','Leon nickt, aber das ist nicht ganz das, was er gebraucht hätte.',{respect:-1})
        ]),line('leon','Vielleicht muss ich das irgendwann selbst glauben können.')
      ]),
      scene('mara2','Nicht allen gefallen','Cafeteria',['mara'],[
        line('erz','Mara vergleicht ein Foto auf ihrem Handy mit einer Gruppe am Nebentisch. Sie legt das Handy mit dem Display nach unten.'),line('mara','Manchmal denke ich, wenn ich mich nur genug anstrenge, mögen mich alle. Und dann erschöpft mich der Versuch.'),line('you','Was gibst du ihr mit?',[
          choice('„Du darfst Dinge mögen, auch wenn sie nicht angesagt sind.“','Mara erzählt dir von ihrer Liebe zu alten Krimis.',{self:1,open:1},{trustMara:2}),
          choice('„Du musst nicht mit jedem mithalten.“','Sie legt das Handy weg.',{self:1,respect:1},{trustMara:1}),
          choice('Sagen, dass du sie so magst, wie sie ist','Mara lächelt, als wäre sie erleichtert, das zu hören.',{open:1},{trustMara:1})
        ]),line('mara','Ich will wieder Dinge tun, weil sie mir gefallen. Nicht weil sie ein gutes Bild abgeben.')
      ]),
      scene('noa2','Das Gruppenprojekt','Bibliothek',['noa'],[
        line('erz','Ihr recherchiert für das Schulprojekt. Noa hat einen Artikel über alltägliche Kategorien gefunden.'),line('noa','Warum teilen wir Menschen ständig in männlich und weiblich ein? Was wäre leichter, wenn wir nicht bei jeder Kleinigkeit sortieren müssten?'),line('you','Woran denkst du?',[
          choice('„Vielleicht könnten wir Menschen einfach erst einmal kennenlernen.“','Noa ergänzt den Gedanken für das Plakat.',{self:1,open:1,respect:1},{trustNoa:2}),
          choice('„Manche Schubladen sind nützlich, aber nicht für alle.“','Du versuchst, beide Seiten zu verstehen.',{open:1},{trustNoa:1}),
          choice('„Ich hatte darüber noch nie nachgedacht.“','Noa nickt. Ehrliche Unwissenheit kann ein Anfang sein.',{self:1,open:1},{trustNoa:1})
        ]),line('noa','Das Projekt ist eine gute Gelegenheit, es jetzt zu tun.')
      ]),
      scene('bastian2','Ein Gespräch, das hängen bleibt','Schulhof',['bastian'],[
        line('erz','Bastian macht einen abwertenden Kommentar. Als du widersprichst, schaut er weg, bevor du ganz ausgesprochen hast.'),line('bastian','Warum reagierst du da immer so drauf? Ist doch nicht deine Sache.'),line('you','Deine Antwort?',[
          choice('„Weil es Menschen trifft. Das reicht als Grund.“','Du bleibst ruhig und weichst der Wirkung nicht aus.',{open:1,respect:2},{bastianConfronted:1}),
          choice('„Was genau daran macht dich so wütend?“','Bastian wirkt ertappt und schiebt einen Stein mit dem Schuh weg.',{open:1},{trustBastian:2}),
          choice('„Wir können darüber reden, wenn du nicht andere abwertest.“','Du setzt eine klare Grenze.',{respect:1},{bastianBoundary:1})
        ]),line('bastian','Lass gut sein.')
      ]),
      scene('event2','Die Einladung','Außenbereich · Schulfest',['erz','you'],[
        line('erz','Die Klasse organisiert ein kleines Schulfest. Du darfst eine Person einladen, mit dir nach der Veranstaltung noch etwas zu unternehmen.'),line('you','Wen fragst du?',[
          choice('Leon – eine ruhige Runde am Korb',{},{trustLeon:1,affLeon:1}),
          choice('Mara – ein Cafébesuch mit Krimis im Gepäck',{},{trustMara:1,affMara:1}),
          choice('Noa – weiter am Projekt tüfteln',{},{trustNoa:1,affNoa:1}),
          choice('Bastian – ein Spaziergang, wenn er möchte',{},{trustBastian:1,affBastian:1})
        ]),line('erz','Der Abend wird nicht magisch. Er ist einfach ein Moment, in dem ihr euch ein wenig besser kennt.')
      ])
    ]},
    {id:'c3',title:'Kapitel 3 · Hidden Behind Expectations',intro:'Manchmal wird Vertrauen sichtbar, wenn jemand etwas erzählt, das er sonst für sich behält.',tasks:[
      scene('leon3','Eine andere Art von Leidenschaft','Sporthalle · Tribüne',['leon'],[
        line('erz','Leon hat sich mit einem Freund gestritten. Der Freund nannte ihn schwach, weil er nach einem verlorenen Spiel traurig war.'),line('leon','Ich hab Angst, dass alle mich nur ernst nehmen, wenn ich immer stark bin. Und… ich male heimlich. Kleine Landschaften.'),line('you','Was machst du mit diesem Vertrauen?',[
          choice('Ihn ermutigen, seine Bilder zu zeigen, wenn er bereit ist','„Das klingt nach etwas, das wirklich dir gehört.“',{self:1,open:1,respect:1},{trustLeon:2,leonArt:1}),
          choice('Ihm sagen, dass er niemandem etwas beweisen muss','Leon lächelt vorsichtig.',{self:1,respect:1},{trustLeon:1}),
          choice('Über das Spiel reden, bis er selbst weiterreden möchte','Du lässt ihm die Wahl des Themas.',{respect:1},{trustLeon:1})
        ]),line('leon','Ich zeige dir irgendwann eine Skizze. Nicht heute — aber irgendwann.')
      ]),
      scene('mara3','Hinter dem guten Eindruck','Café',['mara'],[
        line('erz','Beim gemeinsamen Einkaufsbummel hörst du zufällig, wie zwei Mädchen hinter Maras Rücken reden. Sie hat es auch gehört.'),line('mara','Ich spiele so oft eine Rolle, damit ich niemanden enttäusche. Eigentlich schreibe ich Geschichten. Das erzähle ich fast niemandem.'),line('you','Wie reagierst du?',[
          choice('Sie nach ihren Geschichten fragen','Mara erzählt dir die Idee zu einer Detektivgeschichte.',{self:1,open:1,respect:1},{trustMara:2,maraWriting:1}),
          choice('Anbieten, einfach eine Weile zuzuhören','Du musst ihre Stimmung nicht sofort reparieren.',{respect:1},{trustMara:1}),
          choice('Ihr sagen, dass die anderen nicht über sie bestimmen','Mara wirkt mutiger, aber noch nicht ganz sicher.',{self:1},{trustMara:1})
        ]),line('mara','Vielleicht muss ich mich nicht für jede Meinung verbiegen.')
      ]),
      scene('bullying3','Die Grenze des Privaten','Schulflur',['noa','sam','erz'],[
        line('erz','Am Flurende versperren zwei Schüler Sam den Weg und machen sich über Sam lustig. Sam wirkt angespannt. Noa kennt Sam gut.'),line('noa','Sam entscheidet selbst, wem Sam was erzählt. Bitte mach die Situation nicht noch öffentlicher.'),line('you','Wie gehst du vor?',[
          choice('Dazwischengehen und fragen, ob Sam mit dir weggehen möchte','Du beendest die Situation, ohne Sams Geschichte zu erzählen.',{open:1,respect:2},{helpSam:1}),
          choice('Frau Kern leise um Hilfe bitten','Du sorgst dafür, dass jemand mit Verantwortung Bescheid weiß.',{respect:1},{teacherHelp:1}),
          choice('Sam später in Ruhe fragen, was Sam gerade braucht','Sam behält die Kontrolle darüber, ob ihr sprecht.',{respect:2},{checkSam:1}),
          choice('Weitergehen und hoffen, dass jemand anderes hilft','Du lässt die Gelegenheit verstreichen.',{respect:-2},{ignoredSam:1})
        ]),line('sam','Danke. Dass du nicht einfach über mich hinweg entschieden hast, bedeutet etwas.')
      ]),
      scene('bastian3','Hinter der Abwehr','Leeres Klassenzimmer',['bastian'],[
        line('erz','Bastian sitzt allein nach einem Streit. Er sagt erst nichts, als du dich an die Tür lehnst.'),line('bastian','Ich versteh nicht, warum mich das Thema so beschäftigt. Ich sag verletzende Sachen und hasse es danach. Das macht es nicht okay.'),line('you','Wie hörst du ihm zu?',[
          choice('„Es ist gut, dass du es bemerkst. Du musst trotzdem Verantwortung übernehmen.“','Bastian hält deinen Blick einen Moment länger aus.',{open:1,respect:2},{trustBastian:2,bastianAccountability:1}),
          choice('„Du musst mir heute keine Erklärung geben.“','Du lässt ihm Raum, ohne sein Verhalten zu entschuldigen.',{respect:1},{trustBastian:1}),
          choice('„Wenn du anderen wehtust, können sie Abstand nehmen.“','Bastian nickt. Die Grenze ist klar.',{respect:2},{bastianBoundary:1})
        ]),line('bastian','Ich will nicht so sein. Ich weiß nur noch nicht, wie ich damit aufhöre.')
      ]),
      scene('rejection3','Ein Nein gilt','Schulhof · ruhiger Außenbereich',['bastian','you'],[
        line('erz','Du hast gemerkt, dass deine Gefühle für Bastian gewachsen sind. Der Moment fühlt sich ruhig genug an, um sie anzusprechen.'),line('you','Möchtest du deine Gefühle mitteilen?',[
          choice('Ehrlich sein und klarstellen, dass Bastian nicht antworten muss',{},{confessBastian:1,trustBastian:1,affBastian:1},[],{trust:{bastian:2}}),
          choice('Es bei einer Freundschaft belassen',{},{respect:1,trustBastian:1})
        ]),line('bastian','Danke, dass du es mir sagst. Ich empfinde das nicht so. Ich brauche erst einmal etwas Abstand.'),line('you','Wie reagierst du?',[
          choice('„Ich verstehe. Ich respektiere deinen Abstand.“','Bastian kann gehen, ohne sich weiter erklären zu müssen.',{respect:2},{respectedRejection:1}),
          choice('„Ich hätte gern irgendwann wieder freundschaftlichen Kontakt, wenn du soweit bist.“','Die Tür bleibt offen, ohne Druck zu machen.',{respect:1},{respectedRejection:1})
        ]),line('erz','Bastian geht. Eine Zurückweisung tut weh; sie ist trotzdem eine Grenze, die gilt.')
      ])
    ]},
    {id:'c4',title:'Kapitel 4 · Rejection & Conflicts',intro:'Das Klassenprojekt bringt viele Perspektiven in einen Raum. Und eine private Nachricht macht die Runde.',tasks:[
      scene('discussion4','Die Präsentation','Klassenzimmer',['frauKern','leon','mara','noa','bastian'],[
        line('frauKern','Euer Projekt fragt, wie Geschlechterrollen unseren Alltag beeinflussen.'),line('bastian','Man muss doch nicht aus allem ein Thema machen. Es gibt nun mal Erwartungen.'),line('noa','Erwartungen dürfen besprochen werden. Sie sind nicht automatisch für alle passend.'),line('leon','Ich habe lange gedacht, ich muss immer alles aushalten. Das will ich für niemanden entscheiden.'),line('mara','Ich habe mich oft gefragt, ob ich noch beliebt bin. Vielleicht ist das kein fairer Maßstab für uns.'),line('you','Wie positionierst du dich?',[
          choice('Klar benennen, dass Klischees Menschen einengen','„Erwartungen sind kein Gesetz. Wir können sie prüfen.“',{open:2,respect:1},{publicStand:1}),
          choice('Noa unterstützen und weitere Fragen zulassen','„Hören wir erst zu, bevor wir urteilen.“',{open:1,respect:2},{publicStand:1}),
          choice('Die Runde beruhigen und niemanden bloßstellen','Du schlägst eine kurze Pause vor.',{respect:1},{quietStand:1}),
          choice('Die Diskussion vermeiden','Niemand muss seine persönliche Geschichte vor der Klasse teilen.',{respect:0},{avoidedDebate:1})
        ]),line('frauKern','Danke. Widerspruch kann respektvoll sein. Und niemand muss hier private Dinge erzählen.')
      ]),
      scene('leak4','Ein Vertrauen wurde verletzt','Schulflur',['bastian','noa','erz'],[
        line('erz','Im Klassenchat taucht ein Screenshot auf: eine private Nachricht von Bastian, in der er einem Freund von seinen Gefühlen für einen Jungen erzählt. Die Nachricht hätte nicht geteilt werden dürfen.'),
        line('noa','Bastian entscheidet selbst, wann er darüber sprechen möchte. Dass er dich früher verletzt hat, macht den Leak nicht in Ordnung.'),
        line('bastian','Alle haben es gesehen. Ich kann gerade mit niemandem darüber reden.'),
        line('you','Wie möchtest du helfen?',[
          choice('Bastian privat fragen, was er gerade braucht','Du bietest Unterstützung an, ohne ihn zu drängen.',{respect:2},{privateSupport:1}),
          choice('Mit Frau Kern über den Chat sprechen, ohne den Screenshot weiterzuleiten','Eine Lehrkraft kann helfen, die Verbreitung zu stoppen.',{respect:2},{stoppedLeak:1,teacherHelp:1}),
          choice('Öffentlich deutlich sagen, dass Teilen privater Nachrichten falsch ist','Du kritisierst die Handlung, ohne Bastians Gefühle zu bestätigen oder zu verbreiten.',{open:1,respect:2},{publicAntiLeak:1}),
          choice('Bastian vor der Klasse verteidigen und seine Nachricht erklären','Die Absicht ist gut, aber Bastian wollte nicht, dass du es weitererzählst.',{open:1,respect:-2},{outedBastian:1})
        ]),line('erz','Die Nachricht verschwindet nicht sofort. Vertrauen und Sicherheit brauchen länger als eine einzige gute Geste.')
      ]),
      scene('consequence4','Was jetzt zählt','Bibliothek',['bastian','you'],[
        line('erz','Bastian bleibt der Präsentation fern. Du schreibst ihm eine Nachricht und wartest auf eine Antwort.'),line('bastian','Ich weiß nicht, was die anderen jetzt über mich denken.'),line('you','Was möchtest du ihm sagen?',[
          choice('„Du musst darüber nicht mit der Klasse reden. Ich bleibe da, wenn du reden willst.“','Du stellst seine Entscheidung in den Mittelpunkt.',{respect:2},{respectedPrivacy:1}),
          choice('„Es tut mir leid, dass du das erleben musst. Was brauchst du?“','Du bietest Hilfe an und überlässt ihm den nächsten Schritt.',{respect:1},{respectedPrivacy:1}),
          choice('Ihm schreiben, dass du seine Situation öffentlich erklären wirst','Er bittet dich, es nicht zu tun.',{respect:-2},{outedBastian:1})
        ]),line('bastian','Bitte lass mich entscheiden, wem ich es sage.')
      ])
    ]},
    {id:'c5',title:'Kapitel 5 · Facing Yourself',intro:'Nach der Auseinandersetzung ist einiges anders. Gute Absichten helfen, aber sie ersetzen keine Verantwortung.',tasks:[
      scene('account5','Verantwortung zeigen','Klassenzimmer',['bastian','frauKern'],[
        line('erz','Bastian bittet die Klasse um ein Gespräch. Er spricht langsam und schaut kaum vom Tisch auf.'),line('bastian','Ich habe abwertende Kommentare gemacht. Meine Unsicherheit ist keine Entschuldigung. Ich will verstehen, was ich ändern muss.'),line('you','Wie reagierst du?',[
          choice('Ermutigen, dranzubleiben, ohne Vergebung zu versprechen','„Verantwortung zeigt sich auch darin, was du ab jetzt tust.“',{open:1,respect:2},{bastianAccountability:1}),
          choice('Den Betroffenen die Entscheidung überlassen, ob sie antworten möchten','Du schaffst Raum für Grenzen.',{respect:2},{centeredAffected:1}),
          choice('Sofort sagen, dass alles wieder gut sei','Bastian wird entlastet, aber andere wurden nicht gefragt.',{respect:-1})
        ]),line('bastian','Ich erwarte keine sofortige Vergebung. Ich wollte es trotzdem sagen.')
      ]),
      scene('self5','Was du von dir erwartest','Bibliothek',['noa','you'],[
        line('erz','Noa sammelt Rückmeldungen zum Projekt. Dey fragt dich, was sich für dich seit dem ersten Tag verändert hat.'),line('noa','Wir haben viel über Erwartungen gesprochen. Welche legst du dir selbst auf?'),line('you','Was möchtest du antworten?',[
          choice('„Ich muss nicht alles schon wissen. Ich kann weiter herausfinden, wer ich bin.“','Es fühlt sich nicht wie eine fertige Antwort an — eher wie eine Erlaubnis.',{self:2,open:1},{selfReflection:1}),
          choice('„Ich kann andere respektieren, auch wenn ich mich selbst noch sortiere.“',{},{self:1,respect:2},{selfReflection:1}),
          choice('„Ich bin mir noch unsicher, was ich darüber denke.“','Noa nimmt die Unsicherheit ernst.',{open:1},{selfReflection:1})
        ]),line('noa','Das reicht als Ausgangspunkt. Du musst keine Rolle für mich spielen.')
      ]),
      scene('sam5','Sam bestimmt das Tempo','Beratungsraum',['sam','noa'],[
        line('erz','Sam sitzt beim offenen Nachmittag im Beratungsraum. Sam wirkt ruhiger, bleibt aber in der Nähe der Tür.'),line('sam','Ein paar Leute wissen jetzt, dass ich trans bin. Ich will selbst bestimmen, wem ich noch davon erzähle.'),line('you','Was kannst du anbieten?',[
          choice('Sam fragen, wie du unterstützen kannst','Sam entscheidet, was hilfreich ist.',{respect:2},{samSupport:1}),
          choice('Sagen, dass du Sam bei einer Lehrkraft begleiten kannst','Das Angebot bleibt ein Angebot.',{respect:1},{samSupport:1,teacherHelp:1}),
          choice('Versprechen, Sams Geschichte anderen zu erklären','Noa erinnert dich daran, dass Sam selbst sprechen darf.',{respect:-2})
        ]),line('sam','Danke, dass du mich nicht auf eine Geschichte reduzierst.')
      ]),
      scene('route5','Ein ruhiger Nachmittag','Außenbereich · Café',['leon','mara','noa','bastian'],[
        line('erz','Du darfst nach der Schule noch Zeit mit einer Person verbringen. Es geht um einen guten Moment, nicht um einen Test.'),line('you','Wen möchtest du einladen?',[
          choice('Leon fragen, ob du seine Skizzen sehen darfst',{},{trustLeon:1,affLeon:1}),
          choice('Mara nach ihrem Krimi fragen',{},{trustMara:1,affMara:1}),
          choice('Mit Noa das Projekt fertigstellen',{},{trustNoa:1,affNoa:1}),
          choice('Bastian fragen, ob er reden möchte — ohne Erwartung',{},{trustBastian:1,affBastian:1})
        ]),line('erz','Zusammen sein kann auch bedeuten, eine Grenze oder eine Pause zu achten.')
      ])
    ]},
    {id:'c6',title:'Kapitel 6 · Your Own Story',intro:'Am letzten Projekttag schaut ihr zurück — und nach vorn. Die Geschichte, die du erzählst, gehört dir.',tasks:[
      scene('presentation6','Was wir mitnehmen','Aula',['frauKern','leon','mara','noa','bastian','sam'],[
        line('frauKern','Zum Abschluss: Was sollte von diesem Projekt bleiben?'),line('leon','Dass man nicht immer stark wirken muss, um dazuzugehören.'),line('mara','Dass ich nicht allen gefallen muss, um etwas wert zu sein.'),line('noa','Dass Menschen sich selbst benennen dürfen.'),line('sam','Dass ich selbst entscheide, wem ich persönliche Dinge erzähle.'),line('bastian','Dass eine Entschuldigung kein Radiergummi ist. Ich muss anders handeln.'),line('you','Worauf möchtest du dich festlegen?',[
          choice('Weiter zuhören, Fragen stellen und Menschen Grenzen lassen','Eine offene Haltung bleibt eine Entscheidung, die man immer wieder trifft.',{self:1,open:2,respect:2},{finalPromise:1}),
          choice('Bei Ausgrenzung widersprechen und Betroffene selbst entscheiden lassen','Unterstützung heißt auch, nicht für andere zu sprechen.',{open:1,respect:2},{finalPromise:1}),
          choice('Dir selbst erlauben, mit der Zeit dazuzulernen','Du musst nicht fertig sein, um freundlich und mutig zu handeln.',{self:2,open:1},{finalPromise:1})
        ]),line('erz','Die letzte Schulglocke klingt heller als sonst. Nicht weil alles gelöst wäre — sondern weil du weißt, dass du weiter wählen kannst.')
      ]),
      scene('route6','Was aus uns wird','Außenbereich · nach der Präsentation',['you','erz'],[
        line('erz','Nach der Präsentation bleibt noch ein wenig Zeit. Du kannst eine Person zu einem ruhigen Spaziergang einladen — ohne dass daraus etwas Bestimmtes werden muss.'),
        line('you','Mit wem möchtest du diesen Moment teilen? Annehmen oder ablehnen bleibt der anderen Person überlassen.',[
          choice('Leon — vielleicht zeigt er dir eine neue Skizze.','Eine Einladung, die offen lässt, was er daraus macht.',{trustLeon:1,affLeon:1},[],null,{selectedRoute:'leon'}),
          choice('Mara — sie könnte dir von ihrem Krimi erzählen.','Eine Einladung, die offen lässt, was sie daraus macht.',{trustMara:1,affMara:1},[],null,{selectedRoute:'mara'}),
          choice('Noa — ihr könntet noch eine Runde durch die Stadt gehen.','Eine Einladung, die offen lässt, was dey daraus macht.',{trustNoa:1,affNoa:1},[],null,{selectedRoute:'noa'}),
          choice('Bastian — vielleicht ist er bereit, wieder Zeit miteinander zu verbringen.','Du lässt ihn entscheiden, ob das für ihn passt.',{trustBastian:1,affBastian:1},[],null,{selectedRoute:'bastian'})
        ]),
        line('erz','Der Spaziergang ist still und freundlich. Am Ende des Weges fragst du dich, ob du etwas sagen möchtest.'),
        line('you','Wie möchtest du den Moment beenden?',[
          choice('„Ich bin froh, dass wir befreundet sind.“','Nähe muss nicht romantisch sein, um wichtig zu sein.',{},['friendshipEnding']),
          choice('Vorsichtig fragen, ob ihr euch auch einmal wie bei einem Date treffen möchtet.','Du lässt der anderen Person ausdrücklich Raum für ein Nein.',{},['romanceEnding'],{relationship:true})
        ]),
        line('erz','Du wartest auf die Antwort, ohne sie für die andere Person vorwegzunehmen.')
      ])
    ]}
  ];
  const routeKeys=['Leon','Mara','Noa','Bastian'];
  const fresh = () => ({chapter:0,visited:[],stats:{self:0,open:0,respect:0},trust:{leon:0,mara:0,noa:0,bastian:0},aff:{leon:0,mara:0,noa:0,bastian:0},flags:{},screen:'title',active:null,step:0,entry:0,finished:false});
  let state=fresh(); let toastTimer;
  const app=document.getElementById('app');
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const storeKey='love-exe-slot-';
  const slotKey=n=>storeKey+n;
  const isMenuScreen=value=>value==='saves'||value==='journal';
  const resumeState=x=>{if(isMenuScreen(x.screen))x.screen=!isMenuScreen(x.returnScreen)?(x.returnScreen||'hub'):'hub';if(isMenuScreen(x.returnScreen))x.returnScreen='hub';return x};
  const save=(n=1)=>{try{const snapshot={...state};if(isMenuScreen(snapshot.screen))snapshot.screen=!isMenuScreen(snapshot.returnScreen)?(snapshot.returnScreen||'hub'):'hub';if(isMenuScreen(snapshot.returnScreen))snapshot.returnScreen='hub';localStorage.setItem(slotKey(n),JSON.stringify(snapshot));localStorage.setItem('love-exe-last',String(n));return true}catch(e){return false}};
  const readSlot=n=>{try{let x=JSON.parse(localStorage.getItem(slotKey(n)));if(x&&x.stats&&x.flags)return resumeState(x)}catch(e){}return null};
  const notify=msg=>{clearTimeout(toastTimer);let n=document.createElement('div');n.className='toast';n.textContent=msg;document.body.appendChild(n);toastTimer=setTimeout(()=>n.remove(),2300)};
  function frame(body,chapterLabel='A New Beginning',footer='Ein interaktives Drama über Erwartungen, Nähe und Selbstbestimmung.'){
    app.innerHTML=`<section class="frame"><header><div class="brand">LOVE<b>.exe</b></div><div class="chapter-label">${esc(chapterLabel)}</div><div class="header-actions"><button class="quiet-btn" data-action="journal">Journal</button><button class="quiet-btn" data-action="saves">Speichern</button></div></header><div class="progress"><i style="width:${Math.round((state.chapter/6)*100)}%"></i></div><section class="content">${body}</section><footer><span>${esc(footer)}</span><span>Web Edition · <span id="autosave">Gespeichert</span></span></footer></section>`;
  }
  const getScene=()=>{if(!state.active)return null;for(const c of chapters)for(const s of c.tasks)if(s.id===state.active)return s;return null};
  function titleScreen(){
    const loaded=readSlot(Number(localStorage.getItem('love-exe-last')||1));
    frame(`<div class="hero"><p class="eyebrow">Ein neues Schuljahr beginnt</p><h1>LOVE<span>.exe</span></h1><p class="lede">Eine Geschichte über Rollenbilder, Selbstbestimmung und die Menschen, die wir werden dürfen. Deine Entscheidungen verändern Beziehungen — und wie du mit anderen umgehst.</p><div class="actions"><button class="btn" data-action="${loaded?'continue':'new'}">${loaded?'Fortsetzen':'Geschichte beginnen'} <span aria-hidden="true">→</span></button><button class="btn secondary" data-action="saves">Spielstände</button></div><p class="hint" style="margin-top:19px">Ein ruhiges, nicht explizites Schuldrama · Tastatur: Enter / Leertaste</p></div>`,'A New Beginning','Ein Spiel über Respekt, Identität und eigene Entscheidungen.');
  }
  function begin(){state=fresh();state.screen='scene';state.active='prolog';state.chapter=0;state.entry=0;state.step=0;save();render()}
  function enterScene(id){state.active=id;state.step=0;state.screen='scene';render()}
  function currentChapter(){return chapters[state.chapter]||chapters.at(-1)}
  function hub(){
    const ch=currentChapter();const completed=ch.tasks.filter(s=>state.visited.includes(s.id)).length;const total=ch.tasks.length;
      if (state.finished) { ending(); return }
    let buttons=ch.tasks.map(s=>{let done=state.visited.includes(s.id);let person=s.people.filter(p=>cast[p]&&p!=='erz').map(p=>cast[p].name).slice(0,2).join(' · ')||'Erzählung';return `<button class="btn ${done?'secondary':''}" data-scene="${esc(s.id)}"><span>${done?'✓ ':''}${esc(s.title)}</span><small>${esc(s.place)} · ${esc(person)}</small></button>`}).join('');
    let advance=completed===total?`<button class="btn" data-action="advance">${state.chapter===6?'Zum Abschluss →':'Weiter zum nächsten Kapitel →'}</button>`:`<p class="hint">${completed} von ${total} Begegnungen erlebt</p>`;
    let summary=state.chapter>0?`<p class="hub-copy">${completed} / ${total} Begegnungen erlebt. Wähle die Reihenfolge selbst — jede Szene bleibt verfügbar.</p>`:`<p class="hub-copy">${ch.intro}</p>`;
    frame(`<p class="eyebrow">Dein Schultag · ${completed}/${total}</p><h1 class="hub-title">${esc(ch.title)}</h1>${summary}<div class="hub-grid">${buttons}</div><div style="margin-top:22px">${advance}</div>` ,ch.title);
  }
  function showScene(){
    const s=getScene();if(!s){state.screen='hub';hub();return}
    const item=s.lines[state.step];if(!item){finishScene();return}
    const speaker=cast[item.speaker]||{name:item.speaker,mark:item.speaker.slice(0,1)};
    const chapter=currentChapter();const pct=Math.round(((state.visited.length+state.step/Math.max(1,s.lines.length))/24)*100);
    const choices=item.choices?`<p class="choice-prompt">${esc(item.text)}</p><div class="actions">${item.choices.filter(canChoose).map((c,i)=>`<button class="btn ${i?'secondary':''}" data-choice="${i}">${esc(c.label)}${typeof c.description==='string'&&c.description?`<small style="display:block;margin-top:5px;font-weight:400;opacity:.77">${esc(c.description)}</small>`:''}</button>`).join('')}</div>`:`<p class="dialogue-text">${esc(item.text)}</p><div class="continue-row"><span class="hint">${state.step+1} / ${s.lines.length} · Klicken oder Enter</span><button class="btn small" data-action="next">${state.step===s.lines.length-1?'Begegnung beenden':'Weiter'} →</button></div>`;
    frame(`<div class="dialogue"><p class="eyebrow">${esc(s.title)}</p><h1 class="scene-heading">${esc(s.title)}</h1><p class="location">${esc(s.place)}</p><div class="portrait-row"><div class="portrait" aria-hidden="true">${speaker.portrait?`<img src="Art/Characters/${esc(speaker.portrait)}" alt="">`:esc(speaker.mark)}</div><div class="speaker">${esc(speaker.name)}</div></div><div class="dialogue-box">${choices}</div></div>`,chapter.title);
  }
  function applyChoice(c){
    for(const k of stats)state.stats[k]=(state.stats[k]||0)+(c.effects[k]||0);
    for(const key of Object.keys(state.trust))state.trust[key]=Math.max(0,(state.trust[key]||0)+(c.effects['trust'+key[0].toUpperCase()+key.slice(1)]||0));
    for(const key of Object.keys(state.aff))state.aff[key]=Math.max(0,(state.aff[key]||0)+(c.effects['aff'+key[0].toUpperCase()+key.slice(1)]||0));
    for(const f of c.flags||[])state.flags[f]=true;
    if(state.selectedRoute&&c.flags?.includes('friendshipEnding'))state.trust[state.selectedRoute]+=1;
    if(state.selectedRoute&&c.flags?.includes('romanceEnding'))state.aff[state.selectedRoute]+=1;
    if(c.set)Object.assign(state,c.set);
    save();state.step++;render();
  }
  function canChoose(c){const r=c.requires;if(!r)return true;if(r.trust)for(const [person,min] of Object.entries(r.trust))if((state.trust[person]||0)<min)return false;if(r.relationship){const p=state.selectedRoute;if(!p||state.trust[p]<2||state.aff[p]<1)return false;if(p==='bastian'&&(state.flags.confessBastian||!state.flags.bastianAccountability))return false;}if(r.flag&&!state.flags[r.flag])return false;return true}
  function finishScene(){const id=state.active;if(!state.visited.includes(id))state.visited.push(id);if(id==='prolog')state.chapter=1;state.active=null;state.screen='hub';save();render()}
    function advanceChapter() { if (state.chapter < 6) { state.chapter++; state.active = null; state.screen = 'hub'; save(); render() } else { state.finished = true; state.active = null; state.screen = 'ending'; save(); render() } }
  function finalKind(){const openness=state.stats.open||0,respect=state.stats.respect||0,self=state.stats.self||0;return (openness+respect>=6&&self>=2&&!state.flags.ignoredSam&&!state.flags.outedBastian)?'beyond':(respect+openness>=1&&!state.flags.ignoredSam)?'paths':'isolation'}
  function ending(){
    const k=finalKind();let data=k==='beyond'?['Beyond Expectations','Du hast kein perfektes Ende erreicht — sondern einen Anfang. Du hast Fragen zugelassen, Grenzen respektiert und begonnen, deinen eigenen Erwartungen weniger Macht zu geben. Einige Beziehungen sind gewachsen. Andere brauchen Zeit.']:k==='paths'?['Different Paths','Du hast an wichtigen Stellen zugehört und neue Wege ausprobiert. Nicht jedes Gespräch war leicht, nicht jede Verbindung ist gleich nah. Ihr geht mit mehr Möglichkeiten auseinander — und dürft euch weiter verändern.']:['Isolation','Manche Momente, in denen andere Unterstützung gebraucht hätten, sind vorbeigegangen. Das ist kein Urteil über dich als Person. Es ist ein Hinweis darauf, wie viel unsere kleinen Entscheidungen ausmachen können — und dass du es beim nächsten Mal anders versuchen kannst.'];
    if(state.flags.romanceEnding){const name=cast[state.selectedRoute]?.name||'dein Gegenüber';data[1]+=` ${name} hat sich auf ein erstes Treffen als Date eingelassen. Was daraus wird, findet ihr gemeinsam heraus.`}else if(state.flags.friendshipEnding)data[1]+=' Am Ende steht eine Freundschaft, die nicht kleiner ist, weil sie nicht romantisch ist.';
    const rel=routeKeys.map(n=>`<span>${n}: ${state.trust[n.toLowerCase()]||0}</span>`).join(' &nbsp; · &nbsp; ');
    frame(`<div class="hero"><p class="eyebrow">Kapitel 6 · Ende</p><h1 style="font-size:clamp(45px,8vw,74px)">Your own <span>story.</span></h1><div class="ending"><h2>${data[0]}</h2><p>${data[1]}</p></div><p class="choice-copy" style="margin-top:20px">Die Beziehungen sind keine Punktzahl. Sie zeigen, wo Vertrauen wachsen konnte.</p><p class="hint">${rel}</p><div class="actions"><button class="btn" data-action="replay">Noch einmal spielen</button><button class="btn secondary" data-action="saves">Spielstände</button></div></div>`,'Your Own Story','Danke, dass du LOVE.exe gespielt hast.');
  }
  function savesScreen(){
    const slots=[1,2,3].map(n=>{const x=readSlot(n),name=x?chapters[x.chapter]?.title||'Abgeschlossen':'Leer';const progress=x?`${x.visited.length} Begegnungen · ${Object.values(x.stats).reduce((a,b)=>a+b,0)} Werte gesammelt`:'';return `<article class="slot"><strong>Spielstand ${n}</strong><p>${esc(name)}${progress?`<br>${esc(progress)}`:''}</p><div class="button-row">${x?`<button class="btn small" data-load="${n}">Laden</button>`:''}<button class="btn small secondary" data-save="${n}">${x?'Überschreiben':'Speichern'}</button></div></article>`}).join('');
    frame(`<p class="eyebrow">Dein Browser · lokal gespeichert</p><h1 class="hub-title">Spielstände</h1><p class="hub-copy">Spielstände bleiben auf diesem Gerät und in diesem Browser. Drei manuelle Plätze plus automatisches Speichern.</p><div class="slots">${slots}</div><div class="actions"><button class="btn secondary" data-action="back">Zurück</button></div>`,'Speichern');
  }
  function journal(){
    const notes=[];if(state.flags.leonArt)notes.push('Leon hat dir von seinen Landschaftsskizzen erzählt.');if(state.flags.maraWriting)notes.push('Mara hat dir von ihrer Krimigeschichte erzählt.');if(state.flags.helpSam||state.flags.checkSam||state.flags.teacherHelp)notes.push('Du hast dich mit Sams Privatsphäre und Unterstützung beschäftigt.');if(state.flags.bastianAccountability)notes.push('Bastian hat begonnen, Verantwortung für seine Aussagen zu übernehmen.');if(state.flags.publicStand)notes.push('Du hast dich in der Klassendiskussion positioniert.');
    frame(`<p class="eyebrow">Erinnerungen</p><h1 class="hub-title">Dein Journal</h1><p class="hub-copy">Momente, die deine Geschichte geprägt haben.</p><div class="ending">${notes.length?notes.map(n=>`<p>✦ &nbsp;${esc(n)}</p>`).join(''):'<p>Noch keine besonderen Notizen. Begegne den anderen, wenn du bereit bist.</p>'}</div><div class="actions"><button class="btn secondary" data-action="back">Zurück</button></div>`,'Journal');
  }
  function render(){if(state.screen==='title')return titleScreen();if(state.screen==='hub')return hub();if(state.screen==='scene')return showScene();if(state.screen==='saves')return savesScreen();if(state.screen==='journal')return journal();if(state.screen==='ending')return ending();titleScreen()}
  app.addEventListener('click',e=>{
    const el=e.target.closest('button');if(!el)return;
    try{
    if(el.dataset.action){switch(el.dataset.action){case'new':begin();break;case'continue':{const n=Number(localStorage.getItem('love-exe-last')||1),x=readSlot(n);if(x){state=x;render()}else begin();break}case'next':state.step++;save();render();break;case'advance':advanceChapter();break;case'saves':state.returnScreen=isMenuScreen(state.screen)?(state.returnScreen||'hub'):state.screen;state.screen='saves';render();break;case'journal':state.returnScreen=isMenuScreen(state.screen)?(state.returnScreen||'hub'):state.screen;state.screen='journal';render();break;case'back':state.screen=!isMenuScreen(state.returnScreen)?(state.returnScreen||'hub'):'hub';render();break;case'replay':begin();break}return}
    if(el.dataset.scene){enterScene(el.dataset.scene);return}
    if(el.dataset.choice!==undefined){const s=getScene(),line=s?.lines[state.step],available=line?.choices?.filter(canChoose);const c=available?.[Number(el.dataset.choice)];if(c)applyChoice(c);return}
    if(el.dataset.save){if(save(Number(el.dataset.save)))notify(`Spielstand ${el.dataset.save} gespeichert.`);else notify('Speichern ist in diesem Browser nicht verfügbar.');return}
    if(el.dataset.load){const x=readSlot(Number(el.dataset.load));if(x){state=x;render()}return}
    }catch(error){console.error('LOVE.exe interaction failed:',error);notify('Das hat nicht geklappt. Bitte versuche es noch einmal.');}
  });
  document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&state.screen==='scene'){const s=getScene(),item=s?.lines[state.step];if(item&&!item.choices){e.preventDefault();state.step++;save();render()}}});
  // Resume the last autosave when a player returns to the page.
  const last=Number(localStorage.getItem('love-exe-last')||1);const restored=readSlot(last);if(restored&&restored.screen!=='title')state=restored;else if(restored)state=restored;
  render();
})();
