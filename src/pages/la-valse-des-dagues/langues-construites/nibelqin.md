---
title: "Nibel'qin"
template: conlang_template.html
conlang:
  name: "Nibel'qin"
  infobox:
    - ["Pays", "Île d'Enoq"]
    - ["Locutaires", "12 000 000"]
    - ["Création", "2024"]
    - ["État", "Langue active"]
    - ["Ordre des mots", "VOS"]
    - ["Morphologie", "Agglutinante et synthétique"]
    - ["Statut officiel", "Langue officielle du protectorat de Gweltot-La-Forte"]
    - ["Abréviation", "nbl"]
    - ["Type", "Langue artistique"]
    - ["Avancement", "En cours de création"]
    - ["Systèmes phonatoires", "Humaine / humanoïde"]

  phonology:
    consonants:
      title: "Consonnes"
      rowHeading: "Mode"
      columns: ["Bilabiale", "Labio-dentale", "Alvéolaire", "Palato-alvéolaire", "Rétroflexe", "Palatale", "Labio-vélaire", "Vélaire", "Uvulaire", "Pharyngal", "Glottale"]
      rows:
        - label: "Nasale"
          cells: ["m", "", "n", "", "", "", "", "", "", "", ""]
        - label: "Occlusive"
          cells: ["p,b", "", "t,d","", "", "", "","k,g","","", ""]
        - label: "Fricative"
          cells: ["", "f,v","s,z","","", "", "", "", "ʁ", "ħ", "h"]
        - label: "Affriquée"
          cells: ["", "", "t͡s", "d͡ʒ", "ʈ͡ʂ, ɖ͡ʐ", "", "", "", "", "", ""]
        - label: "Approximante latérale"
          cells: ["", "", "l", "", "", "", "", "", "", "", ""]
        - label: "Spirante"
          cells: ["", "", "", "", "", "j", "w", "", "", "", ""]
        - label: "Battue"
          cells: ["", "", "ɾ", "", "", "", "", "", "", "", ""]
    vowels:
      title: "Voyelles"
      description: "Trapèze vocalique positionnant les voyelles selon l'antériorité et l'ouverture."
      points:
        - label: "i,y"
          x: 10
          y: 7.14
        - label: "u"
          x: 90
          y: 7.14
        - label: "e"
          x: 23.33
          y: 35.71
        - label: "o"
          x: 90
          y: 35.71
        - label: "œ"
          x: 36.67
          y: 64.29
        - label: "æ"
          x: 43.33
          y: 78.57
        - label: "a,ã"
          x: 50
          y: 92.86
---

[nbq-phrase-complexe]: ../../../img/nibelqin_phrase_complexe.png "Exemple de phrase complexe en nibel"
[nbq-phrase-tout-phonemes]: ../../../img/nibelqin_phrase_tout_phonemes.png "Phrase contenant une seule occurence de chaque phonème"

# Nibel'qin

## Échantillon

| Romanisation | Prononciation | Sens
| --- | --- | --- | 
| Niber kaleb'du ! | `/ni.bɛɾ ka.læb.du/` | Bonjour <p style="font-size:0.9em">(lit.« je transmets respect»)</p> 

Le nibel'qin (`/ni.bɛl.kin/`) est une langue inventée en 2024 pour l'univers de mon jeu de rôle et de mon roman *La Valse Des Dagues*. 

![correspondance du placement des mots français-nibel'qin][nbq-phrase-complexe]



## Diégèse

Bien que peu parlée au sein de l'Archipel, le protectorat de Gweltot-La-Forte (Daed'Gweltot `/daed gwel.to/`), situé sur l'île d'Enoq, en à fait sa langue officielle. Ce choix est une revendication identitaire qui est chers aux Gwelfortien·nes (Gwel'daed'qin `/gwel daed kin/`) car leur langue est un point centrale de leurs valeurs puisqu'elle est construite de sorte à favoriser les intéractions respectueuses et bienveillantes. Elle possède aussi un rôle stratégique, car certains mécanismes magiques dépendent du sens des mots.

## Phonologie

<!-- CONLANG_PHONOLOGY_TABLES -->

Les diphtongues recensées sont `ae`et `au`.

## Écriture

Le nibel'qin, comme la pluspart des langues énoquines, s'écrit communément avec l'[abjad Valoron](abjad-valoron.html). Cependant, il existe une [écriture cérémoniale](abjad-ceremonial.html), plus longue à rédiger, réservée aux rituels et à la haute-magie.

Pour faciliter sa retranscription, il existe également une version romanisée détailée ci-dessous.

#### Romanisation et ordonnancement

Les graphèmes suivants sont rangés dans l'ordre pebidetique, c'est-à-dire l'ordre du dictionnaire Nibel'qin. Le pebide contient 42 graphèmes distincts, dont plusieurs digraphes et caractères accentués. Chaque graphème n'encode qu'un unique phonème. La réciproque est vrai, exception faite du son /k/ qui peut s'écrire "q" ou "k" en fonction de l'étymologie du mot. Le ogonek, sorte de petite cédille sous les voyelles, sert à marquer l'allongement vocalique. L'accent tréma différencie certaines voyelles proches. Remarquez que, `h` note `/ħ/` lorsqu'il précède une voyelle portant un accent grave : `hò`, `hè`, `hì`, `hù`, `hà`, mais dans les autres positions, `h` note `/h/`. 

<div class="grapheme-card-list">
  <grapheme-card gp="P" name="pe" ipa="p"/>
  <grapheme-card gp="B" name="bi" ipa="b"/>
  <grapheme-card gp="D" name="de" ipa="d"/>
  <grapheme-card gp="T" name="te" ipa="t"/>
  <grapheme-card gp="J" name="je" ipa="j"/>
  <grapheme-card gp="Ę" name=" ̨enek" ipa="eː"/>
  <grapheme-card gp="E" name="e" ipa="e"/>
  <grapheme-card gp="K" name="ke" ipa="k"/>
  <grapheme-card gp="G" name="ge" ipa="g"/>
  <grapheme-card gp="F" name="fi" ipa="f"/>
  <grapheme-card gp="V" name="va" ipa="v"/>
  <grapheme-card gp="AU" name="au" ipa="au"/>
  <grapheme-card gp="Ą" name=" ̨anak" ipa="aː"/>
  <grapheme-card gp="A" name="a" ipa="a"/>
  <grapheme-card gp="S" name="si" ipa="s"/>
  <grapheme-card gp="TS" name="tsi" ipa="t͡s"/>
  <grapheme-card gp="DJ" name="dji" ipa="d͡ʒ"/>
  <grapheme-card gp="TR" name="tra" ipa="ʈ͡ʂ"/>
  <grapheme-card gp="DR" name="dre" ipa="ɖ͡ʐ"/>
  <grapheme-card gp="O" name=" ̨onok" ipa="o"/>
  <grapheme-card gp="O" name="o" ipa="o"/>
  <grapheme-card gp="Ä" name="ä" ipa="æ"/>
  <grapheme-card gp="Z" name="ze" ipa="z"/>
  <grapheme-card gp="H" name="he" ipa="h"/>
  <grapheme-card gp="R" name="ri" ipa="ɾ"/>
  <grapheme-card gp="HR" name="hre" ipa="ʁ"/>
  <grapheme-card gp="Ǫ̈" name=" ̨önök" ipa="œː"/>
  <grapheme-card gp="Ö" name="ö" ipa="œ"/>
  <grapheme-card gp="N" name="ne" ipa="n"/>
  <grapheme-card gp="M" name="me" ipa="m"/>
  <grapheme-card gp="W" name="wär" ipa="w"/>
  <grapheme-card gp="Q" name="iq" ipa="k"/>
  <grapheme-card gp="Į" name=" ̨inek" ipa="iː"/>
  <grapheme-card gp="I" name="i" ipa="i"/>
  <grapheme-card gp="Ų¨" name=" ̨ünök" ipa="yː"/>
  <grapheme-card gp="Ü" name="ü" ipa="y"/>
  <grapheme-card gp="Ų" name="unak" ipa="uː"/>
  <grapheme-card gp="U" name="u" ipa="u"/>
  <grapheme-card gp="AN" name="an" ipa="ã"/>
  <grapheme-card gp="HÒ" name="hò" ipa="ħ"/>
  <grapheme-card gp="AE" name="ae" ipa="ae"/>
  <grapheme-card gp="L" name="lo" ipa="l"/>
</div>

Les diphtongues `ae` et `au` ne peuvent pas être immédiatement précédées ou suivies des spirantes `/j/` et `/w/`.

La phrase ci-dessous n'est pas une locution très naturelle, mais elle a la particularité de ne présenter qu'une seule occurence de chaque graphème et donc de chaque phonème du Nibel'qin. Par conséquent, c'est une démonstration complète des sonorités de la langue.

![phrase contenant une occurance de chaque phonème du nibel'qin][nbq-phrase-tout-phonemes]


## Morphologie

Le nibel'qin est une langue agglutinante à fort caractère synthétique. Voici les éléments clés qui caractérisent cette morphologie :

- **Agencement agglutinant :** Les mots se forment par le collage de morphèmes distincts (racines, préfixes, suffixes, voyelles thématiques) ayant chacun une fonction grammaticale ou sémantique propre. Par exemple, le cas agglutiné gak- est issu de la fusion du préfixe causatif ga-, du marqueur directif k- et de la base casuelle.

- **Haut degré de synthèse :** Un seul mot rassemble une quantité importante d'informations grammaticales (aspect, temps, personne, sujet). 

- **Composition et dérivation riches :** La langue agglutine des racines denses pour former de nouveaux concepts complexes, comme Öjunibehrin (« l'épousé·e de c'iel qui protège / du roi·eine») ou Baek'dimbehrin (« c'iels qui savent construire»).

### Système de cas

Le système repose sur des morphèmes de domaine déclinés à différents mode. 

| Domaine | Origine | Cible | Séparation | Colocalisation | État | Intériorité |
| --- | --- | --- | --- | --- | --- | --- |
| Surfacif | Superessif <p lang="lg-nbq">antso</p> sur la surface | Sublatif <p lang="lg-nbq">antsa</p> vers la surface | Adessif <p lang="lg-nbq">antse</p> près de la surface | Co-superessif <p lang="lg-nbq">antsu</p> à côté ou à la frontière | Inchoatif <p lang="lg-nbq">antsae</p> seuil ou commencement | In-adessif <p lang="lg-nbq">andro</p> espace circonscrit |
| Directif | Élatif <p lang="lg-nbq">kudo</p> provenance | Allatif <p lang="lg-nbq">kuda / kutsa</p> approche vers ou sur | Ablatif <p lang="lg-nbq">kude</p> éloignement | Instrumental <p lang="lg-nbq">kudu</p> moyen ou transmission | Translatis <p lang="lg-nbq">kudae</p> devenir | Illatif <p lang="lg-nbq">kandro</p> entrée vers l'intérieur |
| Inclusif | Inessif <p lang="lg-nbq">iandro</p> dans | Juxtapositive <p lang="lg-nbq">iandra</p> vers l'intérieur | Exessif <p lang="lg-nbq">iandre</p> hors de | Co-inessif <p lang="lg-nbq">iandru</p> co-présence | — | Inessif strict <p lang="lg-nbq">iandr:o</p> intérieur délimité |
| Possessif | Génitif inaliénable <p lang="lg-nbq">no</p> appartenance | Datif <p lang="lg-nbq">na</p> destination ou bénéficiaire | Génitif compositif <p lang="lg-nbq">ne</p> composition | Génitif aliénable <p lang="lg-nbq">nu</p> possession acquise | Adjectival <p lang="lg-nbq">nae</p> qualité ou état | Génitif d'inclusion <p lang="lg-nbq">no</p> inclusion |


#### Exprimer la causalité

L'élément causatif `ga` combiné aux déclinaisons du domaine directif `k-` permet d'exprimer la causalité en fonction de la nature de la cause. Les questions utilise sa forme agglutinée `gak-`, tandis que les déclaratives l'emploient en particule cadre `ga + objet de la cause + k-[cas]` et rejette le verbe à la fin de la phrase.


<table>
  <thead>
    <tr>
      <th></th>
      <th>Causal passé</th>
      <th>Téléologique</th>
      <th>Causal explicatif</th>
      <th>Causal étatif</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th>Interrogatif</th>
      <td><p lang="lg-nbq">gakudo</p><p style="font-size:0.9em">« Causé par quoi ?»</p></td>
      <td><p lang="lg-nbq">gakuda</p><p style="font-size:0.9em">« Dans quel but ?»</p></td>
      <td><p lang="lg-nbq">gakudu</p><p style="font-size:0.9em">« Par quel principe ?»</p></td>
      <td><p lang="lg-nbq">gakudae</p><p style="font-size:0.9em">« Causé par quel état ?»</p></td>
    </tr>
    <tr>
      <th>Déclaratif</th>
      <td><p lang="lg-nbq">ga ... kudo</p><p style="font-size:0.9em">« Parce que...»</p></td>
      <td><p lang="lg-nbq">ga ... kuda</p><p style="font-size:0.9em">« Afin de / Pour...»</p></td>
      <td><p lang="lg-nbq">ga ... kudu</p><p style="font-size:0.9em">« En vertu de...»</p></td>
      <td><p lang="lg-nbq">ga ... kudae</p><p style="font-size:0.9em">« Par / En raison de [état]...»</p></td>
    </tr>
    <tr>
      <th>Exemple d'interrogative</th>
      <td><p lang="lg-nbq">Gakudo djeqelbaek'dim ne Daed-Gweltot ?</p><p style="font-size:0.9em">« Pourquoi Gweltot-La-Forte à une belle architecture ?»</p></td>
      <td><p lang="lg-nbq">Gakuda neheba aru ?</p><p style="font-size:0.9em">« Dans quel but prépare-t-on le bébé ?»</p></td>
      <td><p lang="lg-nbq">Gakudu pedzar keber Kadogan balija'kda ?</p><p style="font-size:0.9em">« Quelle vertu les poussent à éduquer l'enfant Cadogan ?»</p></td>
      <td><p lang="lg-nbq">Gakudae baliandreba ?</p><p style="font-size:0.9em">« À cause de quel état pleure-t-iel ?»</p></td>
    </tr>
    <tr>
      <th>Exemple de déclarative</th>
      <td><p lang="lg-nbq">Djeqelbaek'dim ne Daed-Gweltot ga baek'dimberin kudo nivaqin.</p><p style="font-size:0.9em">« La belle architecture de Gweltot-La-Forte est parce que nous sommes un peuple de bâtisseurs.»</p></td>
      <td><p lang="lg-nbq">Ga onaqiel'kde kuda.</p><p style="font-size:0.9em">« Afin de quitter la maison.»</p></td>
      <td><p lang="lg-nbq">Pedzar balija'kda Kadogan ga niberekez kudu</p><p style="font-size:0.9em">«Par amour pour lui, iels éduquent l'enfant Cadogan»</p></td>
      <td><p lang="lg-nbq">Ga m­­ųdö kudae baliandreba.</p><p style="font-size:0.9em">« Iel pleure de tristesse.»</p></td></td>
    </tr>
  </tbody>
</table>

### Conjugaison

Il existe quatre groupes de verbe classifiés selon la terminaison de leur infinitif. La majorité des verbe sont en -bet, certains sont en -jat, plus rarement en -set et enfin, seul les verbes dérivés des cinq sens sont en -aek. En Nibel'qin, *jae* signifit verbe. Ainsi, les groupes verbaux sont nommés *jae'bet*, *jae'jat*, *jae'set* et *jaek*.  

Les verbes peuvent se conjuger à trois temps, le passé, le passé continue et le présent. Le futur n'est pas un temps à proprement parlé en Nibel'qin car il s'exprime soit en conjuguant au présent et en ajoutant un complément circonstanciel de temps dans le futur, soit avec un affixe. La section ["Expression du futur"](https://krankerapfel.club1.fr/pages/la-valse-des-dagues/nibelqin.html#Expressions-du-futur) y est consacrée.  

Il n'y a pas de pronoms personels, ni de genres. La pluspart des verbes se conjugue selon les personnes et les nombres grammaticaux suivants : 

- la 1ère, 2ème et 3ème du singulier --> "je", "tu", "iel". 
- le 1ère, 2ème et 3ème du duel -->  "nous-deux", "vous-deux", "iels-deux"
- la 1ère, 2ème et 3ème du paucal --> "nous", "vous", "iels" dénombrable (groupe, quantité dénombrable).  
- la 1ère, 2ème et 3ème du pluriel large --> "nous", "vous", "iels" indénombrables ou en très grande quantité (foule, peuple, quantité indénombrable).
 

#### Jaebet - Verbe du Ier groupe

Les verbes en -bet ont leur radical qui se termine toujours par une voyelle.
Ex : Zehe**bet** (diriger), Elu**bet** (éclairer), Juni**bet** (brûler).

 

EXEMPLES

| | Présent | Passé simple | Passé continue |
| :--- | :---: | :---: | :---: |
| **1sg** | Elub | Elut | Eluber |
| **2sg** | Elubi | Eluti | Elubir |
| **3sg** | Eluba | Eluta | Elubara |
| **1du** | Elubel | Elutel | Eluberel |
| **2du** | Eluli | Elutli | Elubiril |
| **3du** | Eluala | Eluatla | Elubaral |
| **1pau** | Eluv | Elud | Elubed |
| **2pau** | Eluvi | Eludi | Elubdi |
| **3pau** | Eluava | Eluada | Eluabda |
| **1pl** | Elųb | Elųt | Elubelf |
| **2pl** | Elubįbi | Elubęti | Elubęlfir |
| **3pl** | Elubąba | Elutętet | Elubęlfar |


| | Présent | Passé simple | Passé continue |
| :--- | :---: | :---: | :---: |
| **1sg** | Junib | Junit | Juniber |
| **2sg** | Junibi | Juniti | Junibir |
| **3sg** | Juniba | Junita | Junibara |
| **1du** | Junibel | Junitel | Juniberel |
| **2du** | Junili | Junitli | Junibiril |
| **3du** | Junala | Junatla | Junibaral |
| **1pau** | Juniv | Junid | Junibed |
| **2pau** | Junivi | Junidi | Junibdi |
| **3pau** | Juniava | Juniada | Juniabda |
| **1pl** | Junįb | Junįt | Junibelf |
| **2pl** | Junibįbi | Junibęti | Junibęlfir |
| **3pl** | Junibąba | Junitętet | Junibęlfar |

| | Présent | Passé simple | Passé continue |
| :--- | :---: | :---: | :---: |
| **1sg** | Zeheb | Zehet | Zeheber |
| **2sg** | Zehebi | Zeheti | Zehebir |
| **3sg** | Zeheba | Zeheta | Zehebara |
| **1du** | Zehebel | Zehetel | Zeheberel |
| **2du** | Zeheli | Zehetli | Zehebiril |
| **3du** | Zehala | Zehatla | Zehebaral |
| **1pau** | Zehev | Zehed | Zehebed |
| **2pau** | Zehevi | Zehedi | Zehebdi |
| **3pau** | Zehava | Zehada | Zehabda |
| **1pl** | Zehęb | Zehęt | Zehebelf |
| **2pl** | Zehebįbi | Zehebęti | Zehebęlfir |
| **3pl** | Zehebąba | Zehetętet | Zehebęlfar |

Remarquez que lorsqu'une diphtongue n'existe pas dans la phonologie de la langue, la voyelle précédente est assimilée. C'est le cas pour zeheala → zehala, puisque la diphtongue "ea" n'existe pas. On remarque également qu'on écrit eluava et juniava pour garder la régularité de l'orthographe avec l'alphabet latin et non "elwava" ni "junjava" bien que cela correspond en effet aux phonemes /w/ et /j/. 

#### Jaejat - Verbe du IIer groupe
#### Jaeset - Verbe du IIIer groupe
#### Jaek - Verbe du IVer groupe

### Expression du futur
### Volitif

## Syntaxe - !!!! BROUILLON PAS FINI !!!!

#### Conventions de glossage

Les glosses suivent une correspondance mot à mot avec la forme nibel'qin. Les éléments lexicaux sont en minuscules et les abréviations grammaticales en capitales. Le trait d’union marque une frontière entre morphèmes dans les deux lignes ; le point sépare les traits grammaticaux fusionnés dans une même forme ; le soulignement relie plusieurs mots de traduction correspondant à un seul mot nibelqin. La traduction libre est placée entre guillemets simples.

Abréviations : `1SG` = première personne du singulier ; `3SG` = troisième personne du singulier ; `INF` = infinitif ; `DEF.ART` = article défini ; `PL` = pluriel ; `ADJZ` = marqueur adjectival ; `V.PART` = particule verbale ; `ALL` = allatif ; `INS` = instrumental (moyen ou transmission).

### Règle des poids de syntagmes

En Nibelqin, l'ordre des mots est crucial pour comprendre leur fonction syntaxique, c’est-à-dire, leur rôle dans la phrase. Le mot ou syntagme portant l’information la plus importante est placée en premier. On dit qu’il contient l’information capitale, qu’il est de poids ou d’importance supérieur, ou encore qu’il porte l’emphase. Ainsi, les éléments s’ordonne dans l’ordre décroissant de leur poids. C’est ce qu’on appelle l’ordre du poids des syntagmes. Une conséquence de ce fonctionnement est que l’intention du locuteur sur ce qu’iel veut mettre en lumière, c'est-à-dire ce qu’iel considère comme important, peut modifier cet ordre. C’est pourquoi il existe des règles de priorité et des éléments invariables en position appelés des statiques.


>|
**🎓 Ordre naturel des syntagmes**
Action > Objet > Agent
|<
 

L’action, généralement indiqué par un verbe, renseigne l’information la plus capitale, puisqu’elle est la raison pour laquelle la phrase est énoncée. De plus, en Nibel'qin, la terminaison d’un verbe conjugué indique sans ambiguïté à quelle personne et à quel temp l’action est effectuée. En somme, un verbe conjugué compte trois poids d’informations et se place en tête de proposition.

L’objet, indiqué par un Complément d’Objet Direct ou Indirecte, complète le verbe en indiquant qui ou quoi subit l’action. C’est la seconde information la plus importante; elle se place donc juste après le verbe.

>> Sin zųra.
>> manger.1SG pomme.
>> ‘Je mange une pomme.’


L'information apportée par un verbe à l'infinitf est moins importante que le verbe principale. Cette donnée sert à compléter le verbe, sans elle, le sens de la phrase peut-être totalement différent. Par exemple, "iel sort dehors" n'a rien à voir avec "iel sort manger dehors", ni avec "iel sort travailler dehors". L'information caractérisant toujours l'action, le verbe à l'infinitif sera placé avant l'objet mais après le verbe conjugué.

>> Nehe|bet zųra|nekes.
>> préparer-INF pommes_gâteau.
>> ‘Préparer un gâteau aux pommes.’


L’agent qui initie l’action est une précision optionnelle. En effet, puisque le verbe conjugué informe déjà des informations de temps et de personne — et que c’est souvent les seules informations qui intéresse l’interlocuteur nibelophone — son absence gêne rarement la compréhension de la phrase. Cela s’explique par la culture très communautaire des peuples d'Enoq, qui agissent rarement seule, l’agent est donc souvent indéfini ou déductible du contexte. 

>> Nehe|ba aru.
>> préparer-3SG bébé.
>> ‘On prépare le bébé.’

Préciser l’agent, alors qu'il est optionel, attire sur lui l’attention de l’interlocuteur. On dit qu'il porte une emphase secondaire. Néanmoins, son poids reste inférieur à l’action qui, par ses trois poids d’information, porte l’emphase principale. C'est pourquoi la position de l'agent demeure la dernière. 

En français, la traduction la plus proche de l'emphase secondaire revient à repréciser qui agit avec un complément d'agent. Voici un exemple où le mot portant l’emphase secondaire est souligné.

>> Nehe|ba aru __baba__.
>> préparer-3SG bébé papa.
>> ‘Iel prépare le bébé, __papa__.’



### Règle de l'encadrement de l'objet

Certains verbes ont une particule qui change leur signification. C'est le cas des verbes de mouvement qui on besoin de préciser une direction. 

> Linset --> Aller
> Kudo linset --> Venir de
> Kudro linset --> Entrer dans
> Kuda/Kutsa linset --> Aller vers/sur
> Kude linset --> Partir de
 
Cette particule est donc porteuse d’informations d'action. Néanmoins, on la place après l’objet pour forcer l’interlocuteur à attendre la fin pour connaître l’information complète. Il s’agit donc du seul moment où un syntagme de poids fort, ici la particule du verbe, est placé après un élément de poids inférieur, ici l’objet. On appelle cela, la règle de l’encadrement de l’objet.

>|
**🎓 Règle de l’encadrement de l’objet**
Action > Objet > Complément du verbe > Agent
|<

Remarquons que les nibelophones savent quand un verbe peut avoir une particule et vont naturellement être attentifs à la suite de la phrase pour repérer le reste de l’information capitale.

>> Lin Pahrį al Hrųan kuda.
>> aller.1SG Paris et Rouen V.PART.ALL.
>> ‘Je vais à Paris et à Rouen.’

Cette logique fonctionne aussi pour les verbes modaux et l'infinitif auquel il se rapporte. En effet, un modal n'étant jamais employé seul, on sait naturellement que l'information est incomplète tant qu'on a pas entendu l'infinitif qui l'accompagne, ce qui force à écouter toute la pharse. L'infinitif des verbes modaux se retrouve donc, non pas après le verbe conjugué comme d'habitude, mais en dernière position.

>> Van zųra|nekes nehe|bet.
>> devoir.1SG pommes_gâteau préparer-INF.
>> ‘Je dois préparer un gâteau aux pommes.’

### Déplacement d'emphase et voix passive

Parfois, on souhaite mettre l’accent sur un élément autre que l’action dans notre phrase. C’est le cas par exemple quand on répond à une question :

- Où est le nourrisson ?
- Le nourrisson, on le prépare.

Ou que l’information la plus importante n’est simplement pas contenu dans l’action :

- De l’eau, il sortait des vaches.
- Des vaches sortaient de l’eau.

Dans la première phrase, on comprend bien que le narrataire souhaite que l’on porte notre attention d’avantage sur l’eau que sur les vaches. L’emphase portée naturellement par “les vaches” en français dans la seconde phrase, est déplacé sur “l’eau” dans la première phrase. En Nibel'qin déplacer l’emphase principale sur l’objet, se fait grâce à la règle d’Inversion Verbe-Objet. Cela peut se traduire par la voix passive en français.


>|
**🎓  Règle d’Inversion Verbe-Objet**

OBJET > ACTION > AGENT

A) __Emphase principale déplacée sur l’objet__

Aru nehe-ba.
bébé préparer-3SG.
‘Le bébé, on le prépare / le bébé est préparé.’

B) __Emphase principale déplacée sur l’objet et précision de l’agent__

Aru nehe-ba __baba__.
bébé préparer-3SG papa.
‘Le bébé, __papa__ le prépare / le bébé est préparé par papa.’

C) __Emphase principale déplacée sur l'objet et verbe à particule__

Pahrį al Hrųan lin kuda.
Paris et Rouen aller.1SG V.PART.ALL.
‘À Paris et à Rouen, je vais.’

D) __Emphase principale déplacée sur l'objet et verbe modal__

Zųranekes nehe-bet van.
pommes_gâteau préparer-INF devoir.1SG.
‘Un gâteau aux pommes, je dois préparer / un gâteau aux pommes doit être préparé par moi.’

|<

Pour un verbe modal ou à particule, lorsque l’emphase est déplacée sur l’objet, la règle d’Inversion Verbe-Objet prime sur la règle d’encadrement. Pour les verbes modaux, ce n'est jamais l'objet seul qui est mis en avant, l'action qu'il subit pass aussi devant le modal. L’agent, de part son caractère optionnelle, restera toujours en dernière position avec une emphase secondaire. On remarque donc que l’agent est un statique, sa position sera toujours en dernier peut importe l’intention du locuteur, il est donc un point de repère dans la phrase.

Lorsqu’un verbe à particule est inversé avec son objet, la particule reste séparée du verbe conjugué et se place après lui (par exemple `lin kuda`).


### Adjectifs

L'adjectif s'agglutine devant le nom qu'il qualifie : 
 
>> _Ü dje|sorare._
>> DEF.ART belle-mélodie.
>> ‘La belle mélodie.’

Lorsque plusieurs adjectifs qualifit un même nom, la conjonction _al_ s'agglutine également avec. un "k" est ajouté si le mot précédent se termine par une voyelle. _al_ n'est obligatoire qu'à partir de trois adjectifs, mais il est commun de l'utiliser quand on a que deux adjectifs, surtout dans un contexte formel ou polis. La romanisation facilite la lecture en séparant les adjectifs par un trait d'union mais il n'y a aucun marqueur de liaison dans les abjads Valoron et Cérémonial.

>> _Ü dje|kal|eluän|sorare._
>> DEF.ART belle-et-claire-mélodie.
>> ‘La belle et claire mélodie.’
 
On peut aussi utliser le marqueur adjectival `nae` pour exprimer un état ou une qualité qui se rapport au groupe nominale qui le suit. C'est surtout utilisé quand il y a plus q'un seul mot à qualifier.
Si l'adjectif qualifit plusieurs chose, il est mis au pluriel avec l'affixe _mų_.

>> _Ü mų|dje|nae sorare al zųra._
>> DEF.ART PL-beauté-ADJZ mélodie et pomme.
>> ‘La belle mélodie et la belle pomme.’


### Proposition relative

_Albi_ est une conjonction relatif comitatif, équivalent à « avec qui ». Il contracte _al_, la conjonction de coordination « et » et du pronom de reprise _pįl_. Dans une proposition subordonnée relative introduite par _albi_, le verbe conjugué est rejeté à la fin.

L'infinitif se place après son objet. Dans une construction téléologique, l'objet et l'infinitif restent dans le cadre `ga ... kuda`, et le verbe conjugué de la proposition principale ferme la construction.


> _Juntsaezįr, sohrabąba sohrahre eluän-al-rwenfaekhurkdu bǫ̈rnae lįjaq; vazahanhòma ga pįl alefaharbet kuda wädjät, albi munügot vąu qieseli._
> ⇒ Au crépuscule, notre choeur chante une mélodie aux sonorités claires et argentées, à l'état d'unité ; la flûte en roseau résonne afin de la soutenir, avec laquelle les deux sont puissants ensemble.

Notons que dans cet exemple, _sohrabąba_ est au pluriel large, "notre chœur" étant traité comme une foule indénombrable. _Juntsaezįr_ pose le cadre temporel, les compléments circonstanciel sont des statiques toujours placées en début de phrase. Dans la dernière relative, `qieseli`, verbe conjugué à la troisième personne du dual, est rejeté en fin de proposition.

>|
**🎓 Résumé des règles**

STATIQUE > ÉLÉMENTS SELON L’EMPHASE > AGENT STATIQUE

1) __Les statiques gardent leur place__

>> Juntsaezįr, Zųra kale|ba kudu mama.
>> au_crépuscule pomme posséder-3SG V.PART.INS maman.
>> ‘Au crépuscule, la pomme, maman la donne.’

2) __Emphase sur l’action, sans agent__

ACTION > OBJET

>> Kale|ba zųra kudu.
>> posséder-3SG pomme V.PART.INS.
>> ‘On donne la pomme.’

3) __Emphase sur l’action, avec agent__

ACTION > OBJET > AGENT

>> Kale|ba zųra kudu mama.
>> posséder-3SG pomme V.PART.INS maman.
>> ‘Maman donne la pomme.’

4) __Emphase sur l’objet, sans agent : inversion__

OBJET > ACTION

>> Zųra kale|ba kudu.
>> pomme posséder-3SG V.PART.INS.
>> ‘La pomme, on la donne.’

5) __Emphase sur l’objet, avec agent : inversion__

OBJET > ACTION > AGENT

>> Zųra kale|ba kudu mama.
>> pomme posséder-3SG V.PART.INS maman.
>> ‘La pomme, maman la donne.’

6) __Verbe à particule, sans inversion__

ACTION > OBJET > PARTICULE

>> Lin Pahrį al Hrųan kuda.
>> aller.1SG Paris et Rouen V.PART.ALL.
>> ‘Je vais à Paris et à Rouen.’

7) __Verbe à particule, avec inversion__

OBJET > VERBE CONJUGUÉ > PARTICULE (séparée)

>> Pahrį al Hrųan lin kuda.
>> Paris et Rouen aller.1SG V.PART.ALL.
>> ‘À Paris et à Rouen, je vais.’

8) __Infinitif non modal__

VERBE CONJUGUÉ > INFINITIF > OBJET

>> Lin nehe|bet zųra|nekes.
>> aller.1SG préparer-INF pommes_gâteau.
>> ‘Je vais préparer un gâteau aux pommes.’

9) __Verbe modal, sans inversion__

MODAL CONJUGUÉ > OBJET > INFINITIF

>> Van zųra|nekes nehe|bet.
>> devoir.1SG pommes_gâteau préparer-INF.
>> ‘Je dois préparer un gâteau aux pommes.’

10) __Verbe modal, avec inversion__

OBJET > INFINITIF > MODAL CONJUGUÉ

>> Zųra|nekes nehe|bet van.
>> pommes_gâteau préparer-INF devoir.1SG.
>> ‘Un gâteau aux pommes, je dois préparer.’
|<

📖 Règle de priorité de l’Inversion Verbe-Objet

A ) Emphase principale sur l’action.
>> Kale|ba zųra kudu.
>> posséder-3SG pomme V.PART.INS.
>> ‘On donne la pomme.’

B ) Emphase principale déplacée sur l’objet : priorité à l’inversion
>> Zųra kale|ba kudu.
>> pomme posséder-3SG V.PART.INS.
>> ‘La pomme, on la donne.’

A’ ) Emphase principale sur l’action et précision de l’agent.
>> Kale|ba zųra kudu mama.
>> posséder-3SG pomme V.PART.INS maman.
>> ‘Maman donne la pomme.’

B’ ) Emphase principale déplacée sur l’objet et précision de l’agent :
priorité à l’inversion
>> Zųra kale|ba kudu mama.
>> pomme posséder-3SG V.PART.INS maman.
>> ‘La pomme, maman la donne.’