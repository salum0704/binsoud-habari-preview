# Kuongeza habari kwenye categories za preview

Preview husoma rekodi kutoka `preview-data/articles.json`, `preview-data/videos.json` na `preview-data/audio.json`. Kurasa za categories huchuja rekodi hizi kwa thamani ya category; ukurasa hauwezi kuonyesha habari ambayo haipo kwenye JSON.

## Categories zinazotumika

| URL category | Majina yanayotambuliwa |
| --- | --- |
| `kitaifa` | Kitaifa, National |
| `kimataifa` | Kimataifa, Mataifa, International |
| `dini` | Dini, Religion |
| `michezo` | Michezo, Sports |
| `mazingira` | Mazingira, Environment |
| `burudani` | Burudani, Entertainment |
| `siasa` | Siasa, Politics |
| `biashara` | Biashara, Uchumi, Business, Economy |
| `makala` | Makala, Articles |
| `video` | Rekodi kutoka `videos.json` |
| `audio` | Rekodi kutoka `audio.json` |

## Mfano wa rekodi ya habari

```json
[
  {
    "id": "unique-article-id",
    "title": "Kichwa cha habari",
    "category": "Kitaifa",
    "author": "Jina la mwandishi au chombo",
    "date": "22 Desemba 2026",
    "intro": "Utangulizi wa habari.",
    "content": "Aya ya kwanza.\n\nAya ya pili.",
    "status": "published",
    "image": "https://example.com/picha.jpg"
  }
]
```

## Mfano wa video na audio

Video iwekwe kwenye `videos.json` ikiwa na angalau `id`, `title`, `category` na `videoUrl` ya HTTPS. Audio iwekwe kwenye `audio.json` ikiwa na angalau `id`, `title`, `category` na `audioUrl` ya HTTPS. Tumia `description` kwa maelezo ya video, na `author` / `date` pale zinapopatikana.

## Masharti ya usalama na ubora

- Hamisha rekodi zilizochapishwa/zinazoruhusiwa kuonekana hadharani pekee. Usijumuishe rasimu, rekodi za siri, taarifa za watumiaji, au data ya admin.
- Usijumuishe Firebase credentials, API keys, tokens, passwords au service-account files.
- Hifadhi kichwa, maelezo na maudhui kama yalivyo; usibadilishe maneno ya habari bila maelekezo.
- Tumia ID ya kipekee kwa kila rekodi na URL za umma za HTTPS kwa picha/video/audio.
- Baada ya kuongeza rekodi, sasisha idadi kwenye `preview-data/manifest.json` ili ilingane na idadi ya arrays zote tatu.
- Endesha `node scripts/validate-preview-data.mjs` na `node --test scripts/category-utils.test.mjs` kabla ya kuwasilisha mabadiliko.

## Hali ya sasa

Preview ina sampuli moja ya habari (Biashara), video moja (Kitaifa), na audio moja (Kitaifa). Categories nyingine zitakuwa tupu mpaka rekodi halisi za umma ziwekwe. Hakuna data inayovutwa kutoka Firestore moja kwa moja na mwongozo huu haubadilishi tovuti kuu.
