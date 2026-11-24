import { heroFigure } from "@/content/portfolio";

export default function Matrix() {
  const { title, classes, matrix, kinds, flag, caption, source } = heroFigure;
  const max = Math.max(...matrix.flat());

  return (
    <figure className="matrix">
      <p className="matrix-title">{title}</p>

      <div className="matrix-grid" aria-hidden="true">
        <span />
        {classes.map((c) => (
          <span key={c} className="matrix-axis">
            Predicted {c.toLowerCase()}
          </span>
        ))}
        {matrix.map((row, r) => [
          <span key={`axis-${r}`} className="matrix-axis matrix-axis-row">
            Actually {classes[r].toLowerCase()}
          </span>,
          ...row.map((count, c) => {
            const v = count / max;
            const isFlag = flag[0] === r && flag[1] === c;
            const cls = [
              "matrix-cell",
              v > 0.5 ? "is-strong" : "",
              isFlag ? "is-flag" : "",
            ]
              .filter(Boolean)
              .join(" ");
            return (
              <div
                key={`${r}-${c}`}
                className={cls}
                style={{ "--v": v.toFixed(3), "--i": r * 2 + c } as React.CSSProperties}
              >
                <span className="matrix-count">{count}</span>
                <span className="matrix-kind">{kinds[r][c]}</span>
              </div>
            );
          }),
        ])}
      </div>

      <table className="sr-only">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Actual class</th>
            {classes.map((c) => (
              <th key={c} scope="col">
                Predicted {c.toLowerCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.map((row, r) => (
            <tr key={classes[r]}>
              <th scope="row">{classes[r]}</th>
              {row.map((count, c) => (
                <td key={c}>
                  {count} ({kinds[r][c]})
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <figcaption>
        {caption} <a href={source}>See the evaluation</a>
      </figcaption>
    </figure>
  );
}
