# Bölüm 1 — Sahne Prompt'ları

Kullanım: Her çekim için önce **Görsel prompt** ile ilk kareyi üret (Midjourney / Flux / Leonardo vb.), sonra o görseli **image-to-video** aracına (Kling / Runway / Pika vb.) verip **Hareket prompt**'unu kullan. Format her zaman **9:16 dikey**.

Tutarlılık için: Her görsel prompt'unun başına **KARAKTER**, sonuna **STİL** bloğunu ekle. İlk iyi karakter görselini referans olarak sakla ve sonraki tüm üretimlerde kullan (Midjourney `--cref`, Kling/Runway "character reference" vb.).

---

## Ortak bloklar

**KARAKTER**
> a man in his late 20s, short dark brown slightly messy hair, light stubble, defined jawline, dark brown eyes, wearing a dark charcoal hooded rain jacket over a black t-shirt, dark jeans, rain-soaked

**İKİZ** (aynı adam; ayırt etmek için ışık farkı)
> his exact identical twin, same face, same hair, same charcoal hooded rain jacket, same clothes — lit by magenta neon light (the main man is lit by cyan light)

**STİL**
> cinematic 3D animation, photorealistic render, Unreal Engine 5 quality, night, heavy rain, wet asphalt with neon reflections, teal and cyan neon light mixed with warm orange streetlights, magenta accents, volumetric fog, shallow depth of field, anamorphic lens, subtle film grain, moody thriller atmosphere, vertical 9:16

**NEGATİF**
> different faces, inconsistent character, extra fingers, deformed hands, distorted face, text, watermark, logo, cartoon, anime, daylight, crowd, oversaturated

---

## SAHNE 1 — Boş sokak (0–5 sn)

**1A · Görsel**
> [KARAKTER] walking alone down the middle of an empty narrow city street at night, seen from behind, wide shot, old brick buildings with warm orange streetlight on the left, cold blue-cyan light on the right, parked cars in the distance, fog swallowing the end of the street [STİL]

**1A · Hareket (5 sn)**
> slow dolly forward following the man from behind, steady walking pace, rain falling, puddles rippling, fog drifting

---

## SAHNE 2 — İkiz (5–13 sn)

**2A · Görsel**
> view over the shoulder of [KARAKTER], far ahead in the fog a lone male silhouette stands in the middle of the empty street, backlit by cyan neon, rain streaks in the light, eerie stillness [STİL]

**2A · Hareket (4 sn)**
> slow push-in toward the distant silhouette, the silhouette slowly steps forward into the light revealing it is the same man

**2B · Görsel**
> side profile medium-wide shot of two identical men facing each other in the rain on an empty street, a few meters apart: [KARAKTER] on the left lit by cyan light, [İKİZ] on the right lit by magenta light, pink and cyan neon reflections on the wet ground, both frozen mid-step [STİL]

**2B · Hareket (4 sn)**
> both men stop walking at exactly the same moment, perfectly synchronized, rain keeps falling, camera static

---

## SAHNE 3 — ★ El hareketi (13–23 sn)

**3A · Görsel**
> side profile wide shot, two identical men face each other on an empty rainy street, both clearly visible full body: [KARAKTER] on the left lit cyan, [İKİZ] on the right lit magenta, the left man is slowly raising his right hand, the right man raising his left hand like a mirror reflection but with no glass between them, unsettling symmetry [STİL]

**3A · Hareket (5 sn)**
> both men slowly raise their hands at the exact same time like a mirror image, hands stop at shoulder height, 1 second of stillness, camera very slowly pushes in, rain falling

**3B · Görsel**
> close-up of [İKİZ] face bathed in strong magenta and purple light, rain drops on his skin, eyes full of fear while his lips curl into a forced, nervous smile, dark background with blurred city lights [STİL]

**3B · Hareket (5 sn)**
> his expression shifts slowly from blank to a frightened smile, he speaks softly, slight handheld camera drift

---

## SAHNE 4 — Yarından gelen (23–31 sn)

**4A · Görsel**
> close two-shot, [KARAKTER] and [İKİZ] standing face to face very close in the pouring rain, cyan light on one face, magenta light on the other, the main man looks confused and suspicious, the twin looks terrified, wide eyes, bokeh city lights behind [STİL]

**4A · Hareket (4 sn)**
> the twin takes one step closer, the main man frowns and asks a question, rain running down their faces, slow push-in

**4B · Görsel**
> medium close-up of [KARAKTER] letting out a short disbelieving laugh, head tilted slightly back, rain on his face, cyan light, the twin's blurred shoulder in the foreground [STİL]

**4B · Hareket (4 sn)**
> he laughs briefly in disbelief, then the laugh slowly fades and freezes on his face

---

## SAHNE 5 — ★ Yarın uyanacaksın (31–42 sn)

**5A · Görsel**
> extreme close-up, [İKİZ] leaning in and whispering into the ear of [KARAKTER], only parts of both faces visible, the main man's eyes widening in growing fear, magenta and cyan light meeting between them, raindrops in sharp focus [STİL]

**5A · Hareket (4 sn)**
> very slow push-in on the main man's eye as the twin whispers, his pupils widen, breath visible in the cold air

**5B · Görsel (ara görüntü)**
> [KARAKTER without rain jacket, in a grey t-shirt] waking up in his bed in a quiet bedroom, pale cold morning light through curtains, desaturated blue-grey colors, dreamlike and slightly unsettling, cinematic 3D animation, photorealistic, shallow depth of field, vertical 9:16

**5B · Hareket (3 sn)**
> he opens his eyes and sits up slowly, everything seems normal, faint light flicker

**5C · Görsel (ara görüntü)**
> [KARAKTER in a grey t-shirt] standing in the doorway of a family kitchen, his family at the table — a middle-aged woman, an older man and a young woman — all staring at him as if he were a complete stranger, the woman pulling back in fear, desaturated cold colors, tense silence, cinematic 3D animation, photorealistic, vertical 9:16

**5C · Hareket (4 sn)**
> the family freezes and stares, the woman slowly stands and steps back, slow push-in on the man's confused face

---

## SAHNE 6 — Telefon (42–51 sn)

**6A · Görsel**
> close-up of a man's wet hand holding a smartphone ringing with an incoming call, bright screen glowing in the dark, rain drops on the screen, background of blurred red and blue city lights and bokeh [STİL]

**6A · Hareket (4 sn)**
> the phone vibrates in his trembling hand, raindrops sliding on the screen

> Not: Ekrandaki numara/yazıyı yapay zekâ bozabilir. Arayan bilgisini ("Me" / kendi numarası) montajda ekleyeceğim, prompt'ta yazı isteme.

**6B · Görsel**
> medium close-up of [KARAKTER] holding the phone to his ear, frozen in shock, eyes darting up toward the camera, cyan light, rain, empty street behind him [STİL]

**6B · Hareket (5 sn)**
> he listens, his face drains of color, he slowly lowers his gaze then lifts his eyes, slight handheld shake

---

## SAHNE 7 — ★ Gülümseyen yansıma (51–60 sn)

**7A · Görsel**
> high-angle shot looking down on [KARAKTER] standing completely alone in the middle of an empty rainy street at night, no one else anywhere, puddles reflecting neon signs, fog, deep loneliness [STİL]

**7A · Hareket (3 sn)**
> camera cranes slowly upward away from the man revealing the empty street

**7B · Görsel**
> over-the-shoulder shot from behind [KARAKTER], he stands in front of a rain-covered shop window, his reflection in the glass faces him — the real man's face is tense and serious, but the reflection is smiling widely, rain streaks running down the glass, cold teal light [STİL]

**7B · Hareket (4 sn)**
> the reflection starts identical and serious, then slowly, independently breaks into a wide smile while the real man stays still

**7C · Hareket (2 sn, 7B'nin devamı)**
> very slow push-in on the smiling reflection, rain on the glass, image fades to black
