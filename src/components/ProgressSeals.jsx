// A row of small seals showing how far along she is. Display only, not clickable.
export default function ProgressSeals({ current, total }) {
  return (
    <nav aria-label="Progress">
      <ol className="seals">
        {Array.from({ length: total }, (_, i) => {
          const state = i < current ? 'done' : i === current ? 'current' : 'todo'
          return (
            <li
              key={i}
              className={`seal${state === 'todo' ? '' : ` seal--${state}`}`}
              aria-current={state === 'current' ? 'step' : undefined}
            >
              <span className="visually-hidden">
                Screen {i + 1} of {total}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
