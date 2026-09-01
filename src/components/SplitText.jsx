/*
  Splits a phrase into per-character spans so a headline can rise letter by
  letter. Lifted out of Hero so every section heading can use it.

  `from` keeps the stagger counter running across separate calls, which is
  what lets a heading mix plain text with a gradient word and still cascade
  in one continuous sweep.

  Spaces become a fixed-width span rather than a character: a transformed
  inline-block whitespace collapses, and the words would run together.
*/
export function SplitChars({ text, from = 0 }) {
  const chars = text.split('')
  return chars.map((ch, i) => {
    if (ch === ' ') return <span className="split-space" key={i} />
    // Count the glyphs before this one rather than carrying a counter, so
    // nothing is mutated mid-render. Headings are short enough that the
    // repeated scan costs nothing.
    const c = from + chars.slice(0, i).filter(x => x !== ' ').length
    return (
      <span className="split-char" style={{ '--c': c }} key={i}>
        {ch}
      </span>
    )
  })
}

/*
  Whole-word variant. background-clip:text cannot survive being split across
  transformed children, so gradient and shimmer words have to rise as one box.
*/
export function SplitWord({ children, from = 0, className = '' }) {
  // The rise and the gradient sweep are two animations, and one element can
  // only run the shorthand once - whichever selector wins silently cancels
  // the other. So .split-word owns the rise and the inner span owns the
  // gradient, which is also why Hero nests them this way.
  return (
    <span className="split-word" style={{ '--c': from }}>
      {className ? <span className={className}>{children}</span> : children}
    </span>
  )
}

/*
  A section heading that cascades when its section scrolls into view.

  `parts` is an array of either a plain string or { word, className } - the
  stagger index is threaded through them in order so the whole line reads as
  one movement.
*/
export default function SplitHeading({ parts, className = '' }) {
  // Each part's starting stagger index is the total number of animated
  // boxes before it. Worked out up front rather than accumulated inside the
  // map, so nothing is mutated while rendering.
  // Spaces do not animate, so they do not consume a slot.
  const slots = parts.map(part =>
    typeof part === 'string' ? part.replace(/ /g, '').length : 1
  )
  const offsets = slots.reduce(
    (acc, len, i) => [...acc, acc[i] + len],
    [0]
  )

  return (
    <span className={`split-line split-scroll ${className}`.trim()}>
      {parts.map((part, i) =>
        typeof part === 'string' ? (
          <SplitChars key={i} text={part} from={offsets[i]} />
        ) : (
          <SplitWord key={i} from={offsets[i]} className={part.className}>
            {part.word}
          </SplitWord>
        )
      )}
    </span>
  )
}
