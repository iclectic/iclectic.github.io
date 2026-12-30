# Design system

## The idea

The home page is a table with real things on it: screenshots of applications, tickets from talks, a merged pull request,
a paper, a portrait. You can pick one up and look at it. The rest of the site is quiet, so that the things stand out.

"Interactive" means that pictures move well. They glide, zoom, fade and trade places. It does not mean demonstrations or
simulations. Ibim asked for this distinction, so do not add labs.

## Colour

Tokens are in `src/styles/globals.css` and Tailwind reads them.

| Token | Use |
| --- | --- |
| `ground` | The page |
| `table` | The home page table and the footer |
| `sheet` | Form fields |
| `ink`, `soft` | Text, and secondary text |
| `line` | Dividers |
| `red`, `green`, `blue`, `yellow` | Status text, focus ring and selection |
| `tint-*` | The flat colour behind a picture. Always with dark ink on top, in both themes |

Do not add gradients, glass effects or glow.

## Type

One family, Familjen Grotesk, hosted with the site by `next/font`. Sizes are `display`, `title`, `heading`, `lead`,
`base` and `small`. No small capitals above headings, no numbered sections and no monospace decoration.

## Motion

- Move only `transform` and `opacity`.
- Things travel with `--ease-glide`. Things that appear use `--ease-out`. Never use `ease-in` or `transition: all`.
- Buttons take 160ms. Objects take 500 to 620ms, because the journey is the point.
- Next goes left and Back goes right. An object that is put down returns to where it was.
- Anything a hand can hold must be interruptible. Use transitions, not keyframes.
- Pictures may fade as they scroll into view. Text only moves, so its contrast never drops.
- With reduced motion, things fade and nothing travels.
- Use the browser. There is no animation library, and a new one needs a strong reason.

The table answers the menu. Pointing at a page lifts the objects that belong to it and dims the rest.

The pieces:

- `Table.tsx` has the objects, dragging, opening and arranging.
- `Glide.tsx` carries a picture from one page to the next with view transitions.
- `ProjectList.tsx` and `Pictures.tsx` move items from their old place to their new one.

## Pictures

Use real screenshots from Ibim's own repositories. When there is none, draw a flat picture in `Art.tsx`. No stock
photographs, generated images or logo walls. The portrait may be cropped, and never altered.

## Accessibility

The target is WCAG 2.2 AA. Objects on the table are ordinary buttons in a list. Everything they show is also on another
page. Focus moves to the text when an object opens and returns to the object when it is put down.
