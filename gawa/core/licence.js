// Words that go inside every pack.
export const HOME = "https://eurie92.github.io/free-character-pack/";
export const LICENCE = `FREE CHARACTER PACK - LICENCE

Free to use in your own videos, including monetised and sponsored ones.
You may recolour and edit the art. Credit is welcome, not required.
Do not sell the files, put them in a paid pack, or claim you made the originals.
To share the pack, share our link: ${HOME}
Do not use the characters as a logo or trademark.
The files come as they are, with no guarantee.
`;
export const readme = (pack, names, { full, lipsync }) => `${pack.name.toUpperCase()} - LIBRENG CHARACTER PACK
${pack.line}

MGA KARAKTER
${names.map((r) => `- ${r.name}: ${r.role}`).join("\n")}

ANO ANG NASA LOOB
- 01_characters: isang folder bawat karakter. PNG, walang background.
  _closed = sarado ang bibig, _open = bukas ang bibig.
- 02_loops: gumagalaw na video (lakad, salita${full ? ", tayo" : ""}). May kulay ang background.
${pack.places?.length ? "- 03_places: mga lugar, 1080x1920.\n" : ""}${pack.props?.length ? "- 04_props: mga gamit.\n" : ""}${full ? `- 05_parts: hiwa-hiwalay na katawan at mga bibig (${lipsync}).
- 06_3d: GLB na may joints. Clips: walk, talk, idle. Para sa PC (Blender, Remotion, Three.js).
` : ""}
- PROMPT_TAGALOG.txt, PROMPT_ENGLISH.txt: i-paste sa AI para gumawa ng script.
- PAANO_SA_AI.txt: paano gamitin ang pack kasama ng AI.

PAANO GAMITIN SA CP (CapCut o katulad)
1. I-extract ang zip sa Files app ng phone.
2. Ilagay ang lugar sa pinakailalim.
3. I-overlay ang karakter. Para magsalita, salitan ang _closed at _open, o gamitin ang talk loop.
4. Sa loop: Chroma key, pindutin ang background, saka taasan ang intensity.

BAGO MO I-POST: PALITAN ANG LIMA
Ulo o buhok, damit, pangunahing kulay, pangalan, at linya ng karakter.
Halimbawa lang ang mga ito. Kapag pare-pareho tayo ng karakter, puwedeng hindi ma-monetise ang video.

Ang mga karakter ay gawa-gawa lang. Kung may kapangalan, nagkataon lang.
Basahin ang LICENSE.txt.
Iba pang pack: ${HOME}
`;
/** How to use a pack with AI. The phone site shows the same words. Each step: [title, lines, prompt to copy]. */
export const AI_STEPS = [
  ["Script muna", ["Buksan ang kahit anong AI chat, halimbawa Claude, ChatGPT o Gemini.", "I-paste ang prompt ng pack. Sagutin ang mga tanong niya.", "Bibigyan ka niya ng table: ang linya, ilang segundo, at aling picture ang gagamitin.", "Basahin mo muna. Buksan ang links ng sources bago ka maniwala sa fact."]],
  ["Buuin sa CapCut", ["Ito ang pinakasigurado. Walang ibang AI na kailangan dito.", "Ilagay ang lugar, ang karakter, at ang boses. Sundan ang table.", "Kapag nagsasalita, salitan ang picture na _closed at _open."]],
  ["O magpagawa ng gumagalaw na page", ["I-paste ito sa AI na marunong gumawa ng HTML, kasama ng script mo.", "Buksan ang page, piliin ang pictures, saka i-screen record."], `Gumawa ka ng isang HTML file na gumagana sa phone, walang internet at walang ibang library.
Isa itong 9:16 na cartoon scene mula sa script sa ibaba.
Lagyan ng mga button para mapili ko sa phone ko ang: picture ng lugar, at dalawang picture bawat karakter (_closed at _open ang bibig). Huwag kang gumuhit ng sariling karakter.
Kapag nagsasalita ang karakter, salitan ang _closed at _open, 8 beses bawat segundo. Bahagyang umaangat at bumababa ang katawan.
Malaking caption sa gitna, hanggang 4 na salita sabay-sabay. Walang mahalagang bagay sa pinakataas at pinakababa.
May Start button. Pagkapindot, itago lahat ng button para ma-screen record ko.
SCRIPT:
`],
  ["O gamitin sa AI image o video", ["I-upload ang isang _stand_closed na picture bilang reference, saka ito i-paste.", "Minsan nag-iiba ang mukha. Kapag mali, ulitin, o gamitin na lang ang totoong PNG."], `Use the uploaded picture as the character reference. Keep the same head shape, face, colours, clothes, thin black arms and legs, and thick black outline. Flat 2D cartoon, no shading, no 3D, no text.
Scene: [ilagay dito ang nangyayari]. Vertical 9:16.
`],
];
export const aiGuide = () => `PAANO GAMITIN ANG PACK KASAMA NG AI

${AI_STEPS.map(([title, lines, prompt], i) => `${i + 1}. ${title.toUpperCase()}\n${lines.map((l) => `- ${l}`).join("\n")}\n${prompt ? `\nKOPYAHIN ITO:\n${prompt}` : ""}`).join("\n")}
TANDAAN
- Palitan ang karakter para maging sa iyo: ulo o buhok, damit, kulay, pangalan, at linya.
- Kapag AI ang boses o picture, buksan ang AI label ng TikTok, YouTube o Facebook kung hinihingi nila.
- Huwag maglagay ng password, address o ibang private na bagay sa AI.
`;
/** A general prompt, for a pack that is not tied to one kind of video. */
export const generalPrompt = (cast, lang) => { const who = cast.map((r) => `${r.id} (${r.role})`).join(", "); return lang === "tl" ? `Ikaw ang writer ko ng maikling vertical cartoon video sa Taglish.

UNA, itanong mo ito sa akin, sabay-sabay:
1. Tungkol saan ang channel ko
2. Alin sa mga karakter ang gagamitin ko, at ang bago nilang pangalan
3. Isang detalye sa lugar namin (pagkain, tunog, ugali)
Tapos magbigay ng 3 ideas, tig-isang pangungusap. Hintayin mo akong pumili bago magsulat.

MGA KARAKTER: ${who}.

HABA: 30 to 45 seconds, mga 80 to 120 words lahat. Bilangin mo.

PAANO ISULAT:
- Hook sa unang 3 seconds. Walang bati, walang mahabang intro.
- Taglish na ginagamit sa bahay. Hanggang 12 words bawat linya.
- Bawat linya may bagong nangyayari. Pinakamalakas ang huling linya.
- Kapag may fact: 2 sources na may link, na nabuksan mo talaga. Kung wala, huwag isama. Huwag mag-imbento.

BAWAL: totoong tao, brand, script o karakter ng ibang creator, payong medikal o pera.

IBIGAY MO SA TABLE:
| Linya (may pangalan ng nagsasalita) | Seconds | Picture | Lugar | Sound |
Picture = karakter_pose, halimbawa ${cast[0].id}_shock.
Mga pose: stand, talk, point, hold, think, shrug, happy, angry, shock, sad, cheer, walk.
Sa ilalim: kabuuang words at seconds, at 3 title.
` : `You are my writer for a short vertical cartoon video. Write the script in Taglish unless I say otherwise.

FIRST, ask me these, all at once:
1. What my channel is about
2. Which of the characters I will use, and their new names
3. One detail from my place (food, sound, habit)
Then give 3 ideas, one sentence each. Wait for my pick before you write.

CHARACTERS: ${who}.

LENGTH: 30 to 45 seconds, about 80 to 120 words in total. Count them.

HOW TO WRITE:
- Hook in the first 3 seconds. No greeting, no long intro.
- Taglish as spoken at home. At most 12 words per line.
- Something new happens in every line. The last line is the strongest.
- If there is a fact: 2 sources with links that you really opened. If there are none, leave it out. Never invent one.

NEVER: real people, brands, another creator's script or characters, health or money advice.

GIVE ME A TABLE:
| Line (with the speaker's name) | Seconds | Picture | Place | Sound |
Picture = character_pose, for example ${cast[0].id}_shock.
Poses: stand, talk, point, hold, think, shrug, happy, angry, shock, sad, cheer, walk.
Below it: total words and seconds, and 3 titles.
`; };
