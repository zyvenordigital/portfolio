# Zyvenor Digital: our work

**Live page:** https://zyvenordigital.github.io/portfolio/

Working website samples. Visitors type their business name to see it on each one.

## Personal links

Add a client's name and the sample to show first:

`https://zyvenordigital.github.io/portfolio/?for=Business%20Name&show=parat`

`show` can be `battisi`, `jora`, `qadam`, `subah`, `manzil`, `buniyad`, `roshandan`, `dehleez`, `shaandar`, `zargul`, `raftaar`, `shabnam`, `thandak`, `parat` or `naqshmira`. Use `%20` for spaces.

## Thandak, the 3D juice bar

Live at https://zyvenordigital.github.io/portfolio/thandak/ and kept in `thandak/`.

To print a shop's name on every glass, add it to the link:
`https://zyvenordigital.github.io/portfolio/thandak/?for=Shop%20Name`

Drinks, prices, colours and WhatsApp numbers are in the block marked `content` in `thandak/index.html`.

## Samples kept in this repository

| Folder | Business | Main idea |
|---|---|---|
| `battisi/` | Dental clinic, with an appointment desk in `battisi/desk.html` | Rub 3D teeth clean, drag the months of braces, tap the tooth that hurts. Prices, hours and numbers are in `battisi/data.js` |
| `roshandan/` | Real estate, with a CRM in `roshandan/crm/` | Drag the sun and the house changes from sunrise to night |
| `manzil/` | Apartment project | Scroll and a drawing becomes an eighteen floor tower, then tap any flat on it |
| `buniyad/` | Construction company | Scroll from empty land to opening night, then work out the cost |
| `subah/` | Bakery with home delivery | Order milk, bread, chai and parathay on WhatsApp in under a minute |
| `dehleez/` | Real estate, with a CRM in `dehleez/crm/` | Choose a property on a 3D society map, and the enquiry lands in the CRM |
| `shaandar/` | Groom and menswear | Drag across one outfit to change the wedding event |
| `zargul/` | Jewellery | Tap a piece in the photo and turn it in 3D |
| `qadam/` | Real estate | Walk through a house from the street to the roof, look around, measure |
| `marla/` | CRM, real estate | A 3D colony map; pick a buyer and the plots that fit rise up, deals board, today's visits, commission |
| `rabta/` | CRM, any small business | One lead at a time by warmth, ready WhatsApp answers, everyone from warm to cold, cost per customer by ad |
| `safar/` | CRM, travel and Umrah agencies | Departure board, papers, payments, hotel rooms, quotes |
| `rawana/` | Rent a car, Islamabad | Choose a trip, road profile, fare estimate, fleet, WhatsApp booking. Car and place photos from Unsplash |
| `sirhana/` | Bed linen and towels, Faisalabad | Dress a real bed photo in seven colours, lamp at night, mattress size check, cloth samples, bag, checkout, WhatsApp order. Photos from Unsplash, recoloured |
| `naap/` | E-commerce, bridal and formal wear | Pull a tailor's tape and the models walk up, choose cloth, colour and handwork, see price and ready date, measure yourself, book a fitting |
| `jhoola/` | E-commerce, children's clothes | Spin a merry-go-round of real clothes, get the size from the child's height, gift wrap, order |
| `khoonti/` | E-commerce, menswear | Push a rail of real clothes, turn a piece, find a size with your own shirt, order |
| `baithak/` | E-commerce, furniture | Change the wall and sofa in the photo, check a piece fits, order, then run the shop from the owner's desk |
| `jora/` | Shoes | Five 3D pairs of Pakistani shoes walk past; open one, turn it, put a name inside, order |
| `raftaar/` | Shoes | A 3D shoe goes from dawn to a wet night road as you scroll |
| `thandak/` | Juice bar | Tip the 3D glass to pour the next drink |

Each one takes a shop's name in its link: `?for=Shop%20Name`. Prices, products and WhatsApp numbers are in the block marked `content` in each `index.html`.

The photographs in Shaandar, Zargul, Raftaar and Dehleez were made with an AI image tool. The 3D shoe in Raftaar is "Materials Variants Shoe" by Shopify, CC BY 4.0, changed.

## Add a sample

1. In `source/`, run `npm install`.
2. Put the new screens in `source/shots/` and add a block in `source/samples.mjs`.
3. Run `python3 images.py` (phone and thumbnail pictures) and, if the sample uses a new font, add it to `fonts.json` and run `python3 fonts.py`.
4. For a new category, add its photo as `cats/category-name.webp` (440 x 330) and its place in `ORDER` in `build.mjs`.
5. Run `node build.mjs`, then copy everything in `source/dist/` to the top of the repository.

The sample businesses are concepts. Their products and prices are invented.
Fonts: Familjen Grotesk, Public Sans, Rozha One, Gabarito, Lalezar, Albert Sans, Tenor Sans, Figtree, Rakkas, Instrument Sans, Archivo, Red Hat Display and Red Hat Text, SIL Open Font License.

The buildings in Roshandan, Manzil and Buniyad are original 3D renders made for these samples in Blender. Their fonts are Mona Sans, Geologica, Sofia Sans and Sofia Sans Extra Condensed (SIL Open Font License).

The shoes in Jora are original 3D models made for this sample; the leather texture is from Poly Haven (CC0). Fonts: Gabarito and Noto Nastaliq Urdu (SIL Open Font License). It uses three.js (MIT).

The house in Qadam is an original 3D model made for this sample in Blender. Its furniture, plants, textures and sky are from Poly Haven (CC0). Its font is Familjen Grotesk (SIL Open Font License).

The food photos in Subah were made with AI for this sample. Its font is Baloo Bhaijaan 2 (SIL Open Font License).

The room and product pictures in Baithak were made in Blender for this sample. Its furniture, textures and sky are from Poly Haven (CC0). Its font is Host Grotesk (SIL Open Font License).

The photographs in Khoonti are from Unsplash (Unsplash License), cut out and recoloured. Photographers include Tobias Tullius. Its font is Bricolage Grotesque (SIL Open Font License). It uses three.js (MIT).

The photographs in Jhoola are from Unsplash (Unsplash License), cut out and recoloured. Its fonts are Unbounded and Onest (SIL Open Font License). It uses three.js (MIT).

The photographs in Naap are from Unsplash (Unsplash License), cut out and recoloured. The people in them have no link to the sample. Its font is Jost (SIL Open Font License).

The three CRMs keep their sample data in the visitor's browser only (`localStorage`); all people, prices and phone numbers are invented. House photographs in Marla are from Unsplash (Unsplash License) and it uses three.js (MIT). Fonts: Schibsted Grotesk, Funnel Display, Overpass and Overpass Mono (SIL Open Font License).

The 32 teeth and gums in Battisi are an original 3D model made for this sample. Its clinic photographs are from Unsplash (Unsplash License). Its fonts are Anek Latin and Noto Nastaliq Urdu (SIL Open Font License). It uses three.js (MIT).
