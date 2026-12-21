# UI conventions

## Styling: Tailwind only

- Style everything with Tailwind utility classes in JSX. Don't add custom CSS classes or new `.css` files.
- `src/index.css` is the only stylesheet. It holds `@import "tailwindcss"`, the `@theme` tokens (colours, fonts, shadows, animations) and base element styles.
- New animations go in `@theme` as `--animate-<name>` plus its `@keyframes`, then use `animate-<name>` in JSX. Add `motion-reduce:animate-none` to anything animated.

## Underlined links and text buttons

Every link or text button that shows an underline must use the shared `UnderlineLink` component (`src/components/common/UnderlineLink.jsx`).

- On hover (and keyboard focus), the underline retracts from left to right. On mouse out, it draws back in from left to right.
- Don't draw underlines with `underline`, `decoration-*` or `border-b`. Those don't animate and won't match.
- Set the gap between the text and the line with `pb-*` in `className`.
- The line defaults to 1.5px in the text colour. To change it, pass both thickness and colour in `lineClassName`, e.g. `lineClassName="after:h-px after:bg-cream/65"`.
- Inside a paragraph, add `inline-block` so the line sits under the link text.

Example:

```jsx
<UnderlineLink href="#our-work" className="inline-flex items-center gap-2.5 pb-1 font-semibold text-pine">
  Overview: Our work
</UnderlineLink>
```
