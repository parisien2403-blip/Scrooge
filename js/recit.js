// ---------- Le récit : 24 décembre 1848 ----------
const LES={bonscrooge:'Scrooge',timmy:'Timmy',marley:'Marley',ignorance:'Ignorance',misere:'Misère',bob:'Bob Cratchit',passe:'Le Fantôme du Noël Passé',present:'Le Fantôme du Noël Présent',futur:'Le Fantôme du Noël Futur',fezziwig:'Fezziwig',fanny:'Fanny',ecolier:'Ebenezer, 9 ans',belle:'Belle',fred:'Fred, le neveu',arthur:'Arthur, l’allumeur de réverbères',silas:'Le vieux Joe',vieille:'La vieille Maggie',orphelin:'Un orphelin',lily:'Lily',allumettes:'La petite aux allumettes',barnabe:'Barnabé',poissonniere:'Mrs Gill, la poissonnière',marrons:'Sam, aux marrons chauds',jouets:'Mr Tock, aux jouets',fleuriste:'Rose, la fleuriste',pain:'Mrs Crumb, la boulangère',agatha:'Agatha',omalley:'L’agent O’Malley',nellie:'Nellie',vielle:'Walter, le violoneux',martha:'Martha Cratchit',charles:'Charles, le balayeur',briggs:'Le sergent Briggs',vieux:'Le père Amos',garrick:'Sir Garrick',thomas:'Thomas, le ramoneur',ada:'Ada',beatrice:'Lady Beatrice',clara:'Miss Clara',coldwell:'Mr Coldwell',fitzroy:'Mr Fitzroy',pip:'Pip',timothy:'Jack, le crieur de journaux',perkins:'L’agent Perkins',bequille:'Gabriel, l’ancien marin',edward:'Edward'};

// prix en pence : 12 pence = 1 shilling, 20 shillings = 1 livre
// une seule monnaie, facile à lire : des pièces
const prix=d=>String(d).replace(/\B(?=(\d{3})+$)/g,'\u202f')+(d>1?' pièces':' pièce');
// genre : a aliment, o accessoire, t trésor de l'histoire
const OBJ={
 pudding:{n:'Plum-pudding',g:'a',p:30,d:'Une boule noire, lourde comme un boulet de canon, piquée de raisins et nouée dans son torchon.',h:'On le prépare cinq semaines à l’avance. Chacun doit remuer la pâte d’est en ouest en faisant un vœu.'},
 marrons:{n:'Cornet de marrons',g:'a',p:1,d:'Dix marrons brûlants dans une page de journal. On se chauffe les mains avant de se remplir le ventre.',h:'Le journal est toujours celui de la veille : on mange les nouvelles avec.'},
 houx:{n:'Branche de houx',g:'o',p:1,d:'Des feuilles vernies, des baies rouge sang. Attention aux doigts.',h:'On l’accroche aux portes pour que les mauvais esprits s’y piquent. Scrooge en porte désormais à la boutonnière.'},
 pain:{n:'Petit pain aux raisins',g:'a',p:1,d:'Encore tiède. La croûte colle un peu aux gants.',h:'Mrs Crumb en met toujours treize à la douzaine, de peur d’être accusée de tricher sur le poids.'},
 miche:{n:'Miche de quatre livres',g:'a',p:7,d:'De quoi nourrir une famille pendant une journée entière.',h:'Pour un ouvrier de Londres, cette miche coûte près de deux heures de travail.'},
 tourte:{n:'Mince pie',g:'a',p:2,d:'Une petite tourte aux fruits secs et aux épices, fermée par une étoile de pâte.',h:'En manger une par jour de Noël aux Rois porte chance pour douze mois. Scrooge en est à son cinquième essai.'},
 hareng:{n:'Hareng fumé',g:'a',p:1,d:'Doré, luisant, et d’une odeur qui arrive toujours avant lui.',h:'Il vient de Yarmouth en une nuit, par le train. Il y a dix ans, il en fallait quatre.'},
 huitres:{n:'Douzaine d’huîtres',g:'a',p:4,d:'Ouvertes devant toi, avec un trait de vinaigre.',h:'À Londres, c’est le repas des pauvres : on en met dans les tourtes quand la viande est trop chère.'},
 gui:{n:'Boule de gui',g:'o',p:3,d:'Des perles blanches et des feuilles pâles, à suspendre au-dessus d’une porte.',h:'À chaque baiser, on retire une baie. Quand il n’y en a plus, c’est terminé.'},
 violettes:{n:'Bouquet de violettes',g:'o',p:2,d:'Un tout petit bouquet, entouré de fil. Il sent le printemps en plein mois de décembre.',h:'C’étaient les fleurs préférées de Fanny. Scrooge en achète chaque année, sans jamais dire pourquoi.'},
 soldat:{n:'Soldat de bois',g:'o',p:6,d:'Tunique rouge, moustache peinte, l’air de n’avoir peur de rien.',h:'Mr Tock les taille le soir. Il affirme qu’aucun n’a la même expression.'},
 toupie:{n:'Toupie ronflante',g:'o',p:4,d:'Elle chante une note très grave en tournant.',h:'Peinte à la main de sept couleurs : en tournant, elle devient blanche. Personne n’arrive à l’expliquer à Mr Tock.'},
 cheval:{n:'Cheval à roulettes',g:'o',p:18,d:'Crinière en vraie laine. Une roue grince, les trois autres sont parfaites.',h:'Scrooge avait vu le même dans une vitrine, à neuf ans. Il ne l’avait pas demandé.'},
 mitaines:{n:'Mitaines de laine',g:'o',p:8,d:'Tricotées serré, trop grandes pour un enfant. Elles tiennent chaud quand même.',h:'Le bout des doigts reste nu pour pouvoir compter la monnaie, coudre ou écrire.'},
 soupe:{n:'Bol de soupe aux pois',g:'a',p:2,d:'Verte, épaisse, fumante. La cuillère tient debout toute seule.',h:'Le brouillard de Londres porte son nom : « purée de pois ».'},
 bishop:{n:'Smoking Bishop',g:'a',p:6,d:'Vin chaud, orange rôtie piquée de clous de girofle. Il fume comme un évêque en colère.',h:'C’est le punch que Scrooge offrit à Bob, un certain 26 décembre.'},
 maillon:{n:'Maillon de Marley',g:'t',d:'Un maillon arraché à sa chaîne. Il devient glacé quand l’un des deux enfants est passé par là.',h:'Marley l’a forgé lui-même de son vivant, comme tous les autres.'},
 allumette:{n:'La dernière allumette',g:'t',d:'Une seule allumette, sauvée au fond d’une poche percée.',h:'Elle l’avait gardée pour se réchauffer la nuit de Noël.'},
 livre:{n:'Le livre d’école',g:'t',d:'« E. Scrooge, 1794 » est écrit à l’encre sur la première page. Ignorance l’avait caché sous sa chemise.',h:'C’était son seul compagnon, les Noëls où personne ne venait le chercher. Ignorance ne sait pas lire, mais il l’a gardé.'},
 ecuelle:{n:'L’écuelle de Barnabé',g:'t',d:'Un peu de soupe donnée par un homme qui n’avait qu’un bol. Elle reste chaude toute seule.',h:'Premier don pour la corne d’abondance : le repas.'},
 couverture:{n:'La couverture de Gabriel',g:'t',d:'Une vieille couverture de marine, reprisée à toutes les escales.',h:'Deuxième don pour la corne d’abondance : la chaleur.'},
 chandelle:{n:'Le bout de chandelle de Lily',g:'t',d:'Trois centimètres de suif. Chez elle, c’était toute la lumière de l’hiver.',h:'Troisième don pour la corne d’abondance : la lumière.'},
 ruban:{n:'Un ruban usé',g:'t',d:'Misère l’a laissé tomber en fuyant. Il a dû être rouge.',h:'Quelqu’un, un jour, l’avait noué dans ses cheveux.'},
 cloche:{n:'La cloche du Futur',g:'t',d:'Petite, noire, et d’un poids étonnant. Elle ne sonne que pour ce qui n’est pas encore arrivé.',h:'Sans elle, aucun matin de Noël ne peut commencer.'}
};
const VENTE={pain:['pudding','pain','miche','tourte'],poissonniere:['hareng','huitres'],marrons:['marrons'],fleuriste:['houx','gui','violettes'],jouets:['soldat','toupie','cheval'],vieille:['mitaines'],nellie_taverne:['soupe','bishop']};

// bavardages : avant que les enfants ne frappent / après
const MOTS={
 arthur:[['Bonsoir, Mr Scrooge ! Quarante-deux réverbères, et pas un de paresseux ce soir.'],['J’en allume un, il y en a deux qui s’éteignent derrière moi. Et j’entends rire. Je n’aime pas ça du tout.']],
 silas:[['Une belle pièce ? Un vieux bouton ? Joe achète tout, monsieur. Même les souvenirs, s’ils ont de la valeur.'],['Par une nuit pareille, on me vend de drôles de choses. Je ne pose jamais de questions.']],
 vieille:[['Des mitaines bien chaudes, mon bon monsieur ? C’est moi qui les tricote. Les yeux fermés, maintenant.'],['Il y avait une fillette ici. J’ai voulu lui donner mon pain… et le pain est devenu poussière.']],
 orphelin:[['Vous êtes le monsieur qui donne des oranges ? Mon copain dit que vous faisiez peur, avant.'],['Le garçon sans chaussures, il m’a demandé mon nom. Je… je ne sais plus ce que j’ai répondu.']],
 lily:[['Joyeux Noël, Mr Scrooge ! Maman dit que l’école, c’est grâce à vous.'],['Il fait noir d’un coup, et puis froid, et puis faim. Toujours dans cet ordre-là.']],
 allumettes:[['Allumettes, monsieur ! Un penny la boîte ! Elles s’allument du premier coup, presque toutes.'],['Mes allumettes ne veulent plus prendre. C’est comme si la flamme avait peur.']],
 barnabe:[['Assieds-toi, Ebenezer. À notre âge, on a gagné le droit de s’asseoir.'],['J’ai vu la petite passer devant la fenêtre. Ma cheminée s’est éteinte toute seule.']],
 poissonniere:[['Il est frais, mon hareng ! Plus frais que vous, Mr Scrooge, sauf votre respect !'],['La moitié de mon étal s’est volatilisée ! Je me retourne une seconde, et plus rien !']],
 marrons:[['Chauds, les marrons, chauds ! Pour vous, c’est onze au lieu de dix.'],['Mon feu reprend à peine. J’ai crié mon prix toute ma vie, et voilà que je cherche mes mots.']],
 jouets:[['Regardez celui-ci : il fronce les sourcils. Je vous jure que je ne l’ai pas fait exprès.'],['Deux gamins se sont arrêtés devant mon étal. Ils ne voulaient rien. Ils regardaient. C’est ça qui m’a glacé.']],
 fleuriste:[['Du houx pour la boutonnière, Mr Scrooge ? Comme tous les ans ?'],['Mes violettes ont fané d’un seul coup. Toutes. Pourtant elles étaient fraîches de ce matin.']],
 pain:[['Goûtez-moi ça ! Et ne comptez pas, je sais que vous comptez encore.'],['J’ai oublié la recette du pudding. Trente ans que je la fais ! Elle était là, et puis plus là.']],
 agatha:[['Je vais fleurir la tombe de mon mari. Il disait que vous finiriez par sourire. Il a gagné son pari.'],['Au cimetière, il y a des traces de pieds nus dans la neige. Deux petits. Elles tournent en rond.']],
 omalley:[['Rien à signaler, Mr Scrooge. Une bagarre pour une oie, mais l’oie a gagné.'],['On m’a signalé des vols dans toute la ville, tous à la même minute. C’est impossible, non ?']],
 perkins:[['Circulez, circulez… Oh ! Pardon, Mr Scrooge. Joyeux Noël, Mr Scrooge !'],['Je cours après deux enfants depuis une heure. J’ai fini par courir derrière moi-même.']],
 nellie:[['Il faut que tout soit prêt pour demain. Vous passerez nous voir ?'],['J’avais un panier plein en partant. Il pèse de moins en moins lourd.']],
 vielle:[['Une gigue, monsieur ? Ou quelque chose de triste ? Les gens payent mieux quand c’est triste.'],['Ça me revient ! Merci. Je jouerai jusqu’au matin, pour que personne d’autre n’oublie.']],
 martha:[['Mr Scrooge ! Tim parle de vous du matin au soir. Surtout du matin, hélas.'],['Ramenez-le-nous, n’est-ce pas ? Et revenez avec lui.']],
 charles:[['Un trottoir bien balayé, c’est une petite victoire sur l’hiver.'],['Je balaie la neige, et dessous je trouve des traces de pieds. Nus. Qui viennent vers moi.']],
 briggs:[['Le beau quartier est calme. Trop poli pour être bruyant.'],['Les beaux messieurs crient plus fort que les autres quand la lumière s’éteint.']],
 vieux:[['De mon temps, Noël durait douze jours. Enfin, je crois. C’est loin.'],['C’est drôle. Je me rappelle tout… sauf aujourd’hui.']],
 garrick:[['Scrooge ! Vous me ruinez, mon cher. Ma femme veut que je donne autant que vous !'],['Ma bourse était pleine. Elle est pleine de feuilles mortes. Expliquez-moi ça, Scrooge !']],
 thomas:[['Vos cheminées sont propres, monsieur. J’ai trouvé un nid, je l’ai laissé.'],['Du haut des toits, on voit les rues s’éteindre l’une après l’autre. Comme des bougies qu’on souffle.']],
 ada:[['Dieu vous garde, Mr Scrooge. Le charbon est bien arrivé.'],['J’ai froid jusque dans mes souvenirs, monsieur.']],
 beatrice:[['On dit que vous dansez chez votre neveu, maintenant ? Il faut que je voie cela.'],['Un enfant m’a regardée, et j’ai oublié le prénom de ma propre fille. Une seconde. La plus longue de ma vie.']],
 clara:[['Cette neige est parfaite pour ma robe. Et terrible pour mes souliers.'],['Cela sent le froid. Vous ne trouvez pas que cela sent le froid ?']],
 coldwell:[['Cinq pour cent, Scrooge. Autrefois, vous auriez exigé vingt.'],['Mes registres sont blancs. Toutes les pages ! Trente ans de chiffres !']],
 fitzroy:[['J’observe les étoiles, mon cher. Celle-là bouge. Ah non, c’est un pigeon.'],['Dans ma lorgnette, j’ai vu une paire d’yeux. De l’autre côté. Tout contre le verre.']],
 pip:[['Attrape-moi si tu peux, Mr Scrooge !'],['On joue à cache-cache avec les deux nouveaux. Mais eux, ils ne comptent pas. Ils attendent.']],
 timothy:[['Demandez le journal ! Un vieil homme de Cornhill offre cent dindes ! C’est vous, ça !'],['Demandez le… C’est quoi, déjà, les lettres, là ? Je les connaissais ce matin !']],
 bequille:[['J’ai fait trois fois le tour du monde, et je suis tombé sur la dernière marche de chez moi.'],['La Tamise s’est tue. En trente ans de mer, je n’ai jamais entendu l’eau se taire.']],
 edward:[['Mon bateau sait naviguer. Il attend seulement que la Tamise soit propre.'],['Ma gouvernante dit qu’il n’y a rien dans le noir. Mais elle le dit en regardant ailleurs.']],
 bob:[['Joyeux Noël, monsieur ! Je veux dire… Ebenezer. Je m’y ferai.'],['Veillez sur Tim, Ebenezer. Et laissez-le veiller sur vous.']],
 present:[['Approche, et apprends à mieux me connaître ! Encore !'],['Ils étaient sous mon manteau depuis toujours. Je les portais, mais je ne leur parlais pas.']],
 passe:[['La flamme tient bon. Ne la regarde pas trop longtemps : elle te regarde aussi.'],['La flamme tient bon. Ne la regarde pas trop longtemps : elle te regarde aussi.']],
 futur:[['…'],['…']],
 fred:[['Mon oncle ! Vous êtes en avance. Il y a cinq ans, je n’aurais jamais cru dire cette phrase.'],['Faites attention à vous, mon oncle. On garde votre place au chaud.']]
};

const S_='bonscrooge',T_='timmy';
const aTout=(...l)=>l.every(k=>V.sac[k]);
const COURSES=[['pudding','pain'],['marrons','marrons'],['houx','fleuriste']];
const DONS=[['ecuelle','taverne','barnabe'],['couverture','tamise','bequille'],['chandelle','sept','lily']];

const ETAPES=[
{id:'bob',ch:1,t:'Parler à Bob, au bureau',map:'comptoir',pnj:'bob',parle:{async bob(){
  await dit(['bob','Mr Scrooge ! Il est cinq heures, la veille de Noël, et vous êtes encore au bureau.'],[S_,'Je fermais, Bob. Et il y a cinq ans que je vous demande de m’appeler Ebenezer.'],['bob','Oui, Mr Scrooge.'],[S_,'… Comment va Timmy ?'],
   ['bob','Douze ans, et il court plus vite que le facteur. Quand je pense à sa béquille, accrochée au-dessus de la cheminée…'],['bob','On vous attend demain, comme toujours. Martha demande seulement si vous pourriez apporter…'],[S_,'Un pudding, des marrons et du houx. Comme chaque année. J’y vais de ce pas !'],['bob','Et rien d’autre, n’est-ce pas ? L’an dernier, l’oie ne passait pas la porte.'],[S_,'Rassurez-vous : j’ai tout donné à l’hospice ce matin. Il me reste quarante pièces en poche, et je me sens très riche.']);
  etape()}}},
{id:'courses',ch:1,t:'Faire les courses de Noël au marché de Leadenhall',map:'marche',cible(){const c=COURSES.find(([o])=>!V.sac[o]);return c&&c[1]},liste:()=>COURSES.map(([o])=>[OBJ[o].n,V.sac[o]]),async achat(){if(aTout('pudding','marrons','houx')){etape();son_.rire();await ombre(1);await dit([S_,'Tiens… on aurait dit un rire d’enfant. Et voilà que le feu de Sam s’est éteint.'])}}},
{id:'sam',ch:1,t:'Demander à Sam pourquoi son feu s’est éteint',map:'marche',pnj:'marrons',parle:{async marrons(){
  await dit(['marrons','Vous les avez vus ? Dites-moi que vous les avez vus !'],[S_,'Qui donc, Sam ?'],['marrons','Deux gamins. Pieds nus dans la neige. La fille a tendu la main vers mon feu… et il est mort. D’un coup.'],['marrons','Et le garçon m’a regardé. Depuis, je cherche le prénom de ma femme.'],[S_,'… Votre femme s’appelle Peggy, Sam.'],['marrons','Peggy. Oui. Peggy… Merci. Rentrez chez vous, Mr Scrooge. Il y a quelque chose, ce soir.']);
  etape()}}},
{id:'heurtoir',ch:1,t:'Rentrer à la maison, par Castle Court',map:'cour',porte:'hall',async ouvre(){await CINE.heurtoir();etape();await entre('hall',2.2,.9)}},
{id:'marley',ch:1,t:'Quelqu’un marche à l’étage…',map:'hall',pnj:'marley',parle:{async marley(){
  await CINE.marley();donne('maillon');etape()}}},
{id:'timmy',ch:2,t:'Trouver Timmy, chez les Cratchit, à Camden Town',map:'cratchit',pnj:'timmy',async avant(){},parle:{async timmy(){
  await dit([T_,'Mr Scrooge ! Vous êtes tout blanc. Encore plus que d’habitude.'],[S_,'Timmy, écoute-moi bien. As-tu remarqué quelque chose d’étrange, ce soir ?'],[T_,'Maman voulait chanter, et elle ne savait plus une seule chanson. Papa a mis neuf assiettes, puis il a demandé pourquoi neuf.'],[T_,'Et il y avait un garçon derrière la vitre. Il ne respirait pas : il n’y avait pas de buée.'],[S_,'Il s’appelle Ignorance. Sa sœur s’appelle Misère. Cette nuit, ils veulent détruire Noël.'],[T_,'Alors il faut y aller !'],[S_,'Il faut que J’Y aille. Toi, tu…'],[T_,'Vous voyez mal la nuit, vous perdez vos gants et vous parlez tout seul. J’ai une lanterne. On y va ?'],['martha','Il a raison pour les gants, Mr Scrooge. Ramenez-le avant le matin.']);
  V.tim=1;await joindre();etape()}}},
{id:'walter',ch:2,t:'Interroger Walter, le violoneux de Cornhill',map:'cornhill',pnj:'vielle',parle:{async vielle(){
  await dit(['vielle','Je ne sais plus. Je ne sais plus jouer ! Un garçon m’a écouté, et chaque note qu’il entendait, je l’oubliais.'],[T_,'Le maillon est glacé, Mr Scrooge. Il est passé par ici.'],['vielle','Le chant de Noël… il commençait comment ? Aidez-moi, je vous en prie. Mes doigts le savent encore, pas ma tête.']);
  if(!await enigme('melodie'))return;
  await dit(['vielle','Ah ! Le voilà ! Il est revenu !'],[S_,'Et le garçon, Walter ? Où est-il allé ?'],['vielle','Là, juste en face. Dans l’ancien entrepôt de Fezziwig. Il n’y a plus personne depuis vingt ans… et pourtant, j’ai vu une lueur s’éteindre à la fenêtre.'],[S_,'Fezziwig… J’y ai dansé, Timmy. J’y ai même été heureux.']);
  etape()}}},
{id:'passe',ch:2,t:'Entrer dans l’ancien entrepôt de Fezziwig',map:'fezziwig',pnj:'passe',parle:{async passe(){
  await dit(['passe','Ebenezer… C’est toi ? Je te vois si mal.'],[S_,'Esprit ! Votre flamme…'],['passe','Il l’a soufflée. Ignorance. Sans elle, personne ne se souvient. Ni des chansons, ni des morts, ni de ce qu’il ne faut pas recommencer.'],[T_,'On peut la rallumer ! J’ai ma lanterne !'],['passe','Non, petit. Il faut une flamme que quelqu’un gardait pour lui seul, et qu’il accepte de donner.'],[T_,'La petite aux allumettes ! Elle est toujours au coin de Cornhill.']);
  etape()}}},
{id:'allumette',ch:2,t:'Voir la petite aux allumettes, à Cornhill',map:'cornhill',pnj:'allumettes',parle:{async allumettes(){
  await dit(['allumettes','Plus une seule ne s’allume, monsieur. J’ai essayé toute la boîte.'],['allumettes','Il m’en reste une, dans ma poche. Mais celle-là, je la garde. Pour cette nuit, quand il fera vraiment froid.']);
  const c=await demande(['Je t’en donne toutes mes pièces !','Et si, cette nuit, tu n’avais pas froid du tout ?','Nous en avons besoin pour sauver Noël.']);
  if(c===0)await dit(['allumettes','Toutes vos pièces… Mais elles ne me réchaufferont pas, monsieur. Pas cette nuit.'],[T_,'Mr Scrooge… Ce n’est pas une question d’argent.']);
  if(c===2)await dit(['allumettes','Noël, c’est surtout pour les autres, monsieur.'],[T_,'(tout bas) Demandez-lui où elle dort.']);
  await dit([S_,'Au numéro 12, la maison des Cratchit. On y est serré, on y est bruyant, et il y a un feu énorme. Dis que tu viens de ma part.'],['allumettes','Vraiment ? Cette nuit ? … Alors tenez. Je n’en ai plus besoin.']);
  donne('allumette');etape()}}},
{id:'flamme',ch:2,t:'Rapporter l’allumette au Fantôme du Noël Passé',map:'fezziwig',pnj:'passe',parle:{async passe(){
  await dit(['passe','Tu l’as. Maintenant, aide-moi. Ignorance a tout mélangé : les souvenirs flottent sans savoir lequel vient en premier.'],['passe','Remets ta vie en ordre, Ebenezer. Une flamme ne brûle que dans un sens.']);
  if(!await enigme('souvenirs'))return;
  prend('allumette');await CINE.flamme();donne('livre');etape();await peupler()}}},
{id:'present',ch:3,t:'Courir chez Fred, à Mayfair (en calèche, c’est plus rapide)',map:'fred',pnj:'present',parle:{async present(){
  await dit(['present','Ah… Entre, entre, et… apprends à me… Pardon. Je suis un peu fatigué.'],[S_,'Mais vous avez vieilli de quarante ans !'],['present','Une nuit, c’est toute ma vie, Ebenezer. Et Misère a vidé ma corne. Elle a tendu les mains, et tout a disparu : le rôti, les bougies, la chaleur du feu.'],[T_,'C’étaient vos enfants, ceux du manteau ?'],['present','Non, petit. Ce sont ceux des hommes. Je les cachais pour que personne n’ait à les regarder. C’était une faute. Je le vois bien, maintenant.'],['present','Ma corne se remplira si l’on m’apporte trois dons : un repas, de la chaleur et de la lumière. Mais donnés par ceux qui n’en ont presque pas.'],[T_,'Barnabé, à la taverne. Gabriel, sur les quais. Et Lily, à Seven Dials !'],[S_,'Tu connais donc toute la ville ?'],[T_,'Je connais les gens, Mr Scrooge. Vous, vous connaissez les maisons.']);
  etape()}}},
{id:'dons',ch:3,t:'Réunir trois dons : un repas, de la chaleur, de la lumière',libre:1,cible(){const d=DONS.find(([o])=>!V.sac[o]);return d&&d[2]},lieu(){const d=DONS.find(([o])=>!V.sac[o]);return d&&d[1]},liste:()=>[['Le repas de Barnabé (taverne, Castle Court)',V.sac.ecuelle],['La chaleur de Gabriel (quais de la Tamise)',V.sac.couverture],['La lumière de Lily (Seven Dials)',V.sac.chandelle]],parle:{
  async barnabe(){if(V.sac.ecuelle)return bavarde('barnabe');
   await dit(['barnabe','Un repas ? Je n’ai que ce bol, Ebenezer. Mais si on est deux, on partage. C’est l’arithmétique des pauvres.'],['barnabe','Seulement, la patronne n’a plus de mesure. Il reste un pot de huit pintes, plein, un de cinq et un de trois, vides. Et il faut exactement quatre pintes de soupe pour chacun de nous deux.'],[T_,'Exactement quatre ? Avec ça ?']);
   if(!await enigme('pintes'))return;await dit(['barnabe','Quatre et quatre ! Prends ta part, et porte-la à celui qui en a besoin.'],[S_,'Mais Barnabé, et toi ?'],['barnabe','Moi ? J’ai eu de la visite un soir de Noël. Je suis plein.']);donne('ecuelle');await dons()},
  async bequille(){if(V.sac.couverture)return bavarde('bequille');
   await dit(['bequille','Ma couverture ? Elle a fait trois fois le tour du monde. Prenez-la, si vous sortez d’abord mes amis de là.'],['bequille','Ils sont quatre, bloqués au bout du ponton. Le brouillard est si épais qu’il faut une lanterne pour traverser, et les planches ne portent que deux personnes.'],[T_,'On a une lanterne. Mais une seule.'],['bequille','Et l’huile ne tiendra que dix-sept minutes. Je vous laisse réfléchir.']);
   if(!await enigme('ponton'))return;await dit(['bequille','Tous les quatre, et pas une seconde de trop ! Tenez. Elle est à vous.'],[T_,'Vous allez avoir froid, non ?'],['bequille','J’ai quatre amis autour du feu, mon garçon. Je vais étouffer.']);donne('couverture');await dons()},
  async lily(){if(V.sac.chandelle)return bavarde('lily');
   await dit(['lily','Chut ! Elle est encore là. La fille. Dans le noir, entre les réverbères.'],['lily','J’ai un bout de chandelle, mais je n’ose pas traverser pour vous le donner. Rallumez la place, et je viens.'],['arthur','Attention, monsieur : elle a trafiqué mes lampes. Quand j’en touche une, ses voisines changent aussi !']);
   if(!await enigme('lampes'))return;await dit(['lily','Il fait clair ! Tenez, c’est tout ce qu’on a. Maman dit qu’une lumière ne diminue pas quand on la partage.'],[S_,'Ta maman est plus savante que toute la Bourse de Londres.']);donne('chandelle');await dons()}}},
{id:'corne',ch:3,t:'Rapporter les trois dons au Fantôme du Noël Présent, chez Fred',map:'fred',pnj:'present',parle:{async present(){
  await dit(['present','Vous êtes revenus. Montrez-moi.'],[S_,'Un bol de soupe. Une couverture trouée. Un bout de chandelle.'],['present','Et vous dites que ce n’est rien ? Regardez bien, tous les deux.']);
  ['ecuelle','couverture','chandelle'].forEach(prend);await CINE.corne();donne('ruban');etape()}}},
{id:'futur',ch:4,t:'Chercher le Fantôme du Noël Futur, au cimetière',map:'cimetiere',pnj:'futur',parle:{async futur(){
  await dit([S_,'Esprit de l’avenir. Je vous redoute toujours autant. Où sont-ils ?'],['futur','…'],[T_,'Il ne parle pas ?'],[S_,'Jamais. Il montre.'],['futur','…'],[T_,'Il montre sa manche. Il n’y a rien dedans. Ah ! Il lui manque quelque chose ?'],[S_,'Sa cloche ! Celle qui annonce le matin. Sans elle, Noël ne viendra pas du tout.'],[T_,'Regardez, il écrit dans la neige. J… O… E.'],[S_,'Le vieux Joe. Évidemment. Tout ce qu’on vole à Londres finit sur son comptoir.']);
  etape()}}},
{id:'joe',ch:4,t:'Retrouver la cloche chez le vieux Joe, à Seven Dials',map:'joe',pnj:'silas',parle:{async silas(){
  await dit(['silas','Une cloche ? J’en ai huit, mon bon monsieur, et toutes pareilles. Deux enfants me les ont laissées. Ils n’ont même pas voulu d’argent.'],[S_,'Huit ! Ils ont caché la vraie au milieu des fausses.'],[T_,'La vraie est plus lourde, j’en suis sûr. Elle porte tout ce qui n’est pas encore arrivé.'],['silas','J’ai une balance. Mais elle est fragile, elle ne fera que deux pesées. Et je n’en vends qu’une !']);
  if(!await enigme('balance'))return;await dit(['silas','Celle-là ? Dix pièces. Et si vous ne les avez pas, prenez-la quand même. Je ne veux plus jamais voir ces deux gamins. Ils m’ont regardé comme… comme si c’était moi, le voleur.']);payer(Math.min(V.or,10));donne('cloche');await dit([T_,'Mr Scrooge… Ils auraient pu la jeter dans la Tamise. Ils l’ont laissée là où on pouvait la trouver.'],[S_,'… Tu crois qu’ils voulaient qu’on les suive ?']);etape()}}},
{id:'tombe',ch:4,t:'Rendre la cloche au Fantôme du Noël Futur',map:'cimetiere',pnj:'futur',parle:{async futur(){prend('cloche');await CINE.tombe();etape();await peupler()}}},
{id:'enfants',ch:4,t:'Ignorance et Misère sont là. Approcher doucement.',map:'cimetiere',pnj:'ignorance',parle:{ignorance:()=>finale(),misere:()=>finale()}},
{id:'matin',ch:5,t:'Le matin de Noël. Aller chez les Cratchit.',map:'cratchit',pnj:'bob',parle:{async bob(){['pudding','marrons','houx'].forEach(prend);await CINE.fin();etape()}}},
{id:'apres',ch:5,t:'Joyeux Noël ! Londres est à vous.',libre:1}
];
async function dons(){if(aTout('ecuelle','couverture','chandelle')){await dit([T_,'Les trois ! Vite, chez Fred !']);etape()}else{sauve();rafraichit()}}

// la dernière rencontre : on ne les bat pas, on les écoute
async function finale(){
  await dit(['ignorance','N’approchez pas ! On a presque tout pris. Encore une heure, et il n’y aura plus de Noël. Plus jamais !'],[S_,'Pourquoi ? Que vous a fait Noël ?']);
  await dit(['misere','On vous regardait. Tous les ans. À travers les vitres.'],['misere','Il y avait de la lumière, et des assiettes. Et personne ne comptait jamais deux assiettes de plus.']);
  let c=await demande(['Rendez ce que vous avez volé !','Nous vous avons vus, et nous n’avons rien fait.','Il fallait demander, voyons.']);
  if(c!==1)await dit(['ignorance','Vous voyez ? Ils sont tous pareils !'],[T_,'Attendez, Mr Scrooge. Ce n’est pas ça. Dites-leur la vérité.']);
  await dit([S_,'Je vous ai vus, il y a cinq ans, sous le manteau de l’Esprit. J’ai demandé s’il n’y avait pas un refuge pour vous. Et puis… je suis allé dîner chez mon neveu.'],[S_,'J’ai donné des dindes à toute la ville. Mais vous, je vous ai oubliés. Je vous demande pardon.'],['misere','Personne… n’a jamais dit ça.']);
  await dit([T_,'Ignorance, tu as gardé un livre. Pourquoi, si tu veux que tout le monde oublie ?'],['ignorance','Il y a des images. Je… je voulais savoir ce qu’elles disaient.']);
  c=await demande(['(Lui rendre le livre)','(Garder le livre)']);if(c)await dit([T_,'Mr Scrooge ! Il est à vous, mais c’est lui qui en a besoin.']);prend('livre');
  await dit([S_,'« Il était une fois. » C’est écrit là, tu vois ? J’avais ton âge, et j’étais seul, moi aussi. Je t’apprendrai la suite.'],['ignorance','… Toute la suite ?'],[S_,'Cela prendra des années. J’espère que tu as le temps.']);
  await dit([T_,'Et toi, tu as perdu ça, chez Fred. (Il lui noue le ruban dans les cheveux.)'],['misere','Il est vieux.'],[T_,'Ma béquille aussi, elle est vieille. On la garde quand même au-dessus de la cheminée.'],['misere','J’ai froid.'],[S_,'Alors rentrons. Il est temps.']);prend('ruban');
  await CINE.aube();V.matin=1;etape();await entre('camden',-3.2,3.4)}
