# Zyvenor Digital: our work

**Live page:** https://zyvenordigital.github.io/portfolio/

Working website samples. Visitors type their business name to see it on each one.

## Personal links

Add a client's name and the sample to show first:

`https://zyvenordigital.github.io/portfolio/?for=Business%20Name&show=parat`

`show` can be `shabnam`, `naqshmira`, `parat` or `thandak`. Use `%20` for spaces.

## Thandak, the 3D juice bar

Live at https://zyvenordigital.github.io/portfolio/thandak/ and kept in `thandak/`.

To print a shop's name on every glass, add it to the link:
`https://zyvenordigital.github.io/portfolio/thandak/?for=Shop%20Name`

Drinks, prices, colours and WhatsApp numbers are in the block marked `content` in `thandak/index.html`.

## Add a sample

1. In `source/`, run `npm install`.
2. Put the new screens in `source/shots/` and add a block in `source/samples.mjs`.
3. Run `node build.mjs`, then copy `source/dist/index.html` over `index.html`.

The sample businesses are concepts. Their products and prices are invented.
Fonts: Familjen Grotesk, Public Sans, Rozha One, Gabarito, Lalezar and Albert Sans, SIL Open Font License.
