import { Fragment, type ReactNode } from "react";

/**
 * Rendu Markdown minimal et sûr (aucun HTML brut n'est interprété).
 * Gère : titres ##/###, paragraphes, listes à puces et numérotées,
 * citations >, gras **texte**, italique _texte_ et liens [texte](url).
 */
function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|_[^_]+_|\[[^\]]+\]\([^)\s]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const k = `${keyBase}-${i++}`;
    if (tok.startsWith("**")) out.push(<strong key={k}>{tok.slice(2, -2)}</strong>);
    else if (tok.startsWith("_")) out.push(<em key={k}>{tok.slice(1, -1)}</em>);
    else {
      const [, label, url] = tok.match(/\[([^\]]+)\]\(([^)]+)\)/)!;
      const safe = /^(https?:\/\/|\/|mailto:|tel:)/i.test(url) ? url : "#";
      const external = /^https?:\/\//i.test(safe);
      out.push(
        <a key={k} href={safe} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {label}
        </a>,
      );
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.replace(/\r/g, "").split(/\n{2,}/);
  return (
    <>
      {blocks.map((block, bi) => {
        const b = block.trim();
        if (!b) return null;
        const key = `b${bi}`;
        if (b.startsWith("### ")) return <h3 key={key}>{inline(b.slice(4), key)}</h3>;
        if (b.startsWith("## ")) return <h2 key={key}>{inline(b.slice(3), key)}</h2>;
        const ls = b.split("\n");
        if (ls.every((l) => /^[-*] /.test(l.trim())))
          return <ul key={key}>{ls.map((l, i) => <li key={i}>{inline(l.trim().slice(2), `${key}-${i}`)}</li>)}</ul>;
        if (ls.every((l) => /^\d+[.)] /.test(l.trim())))
          return <ol key={key}>{ls.map((l, i) => <li key={i}>{inline(l.trim().replace(/^\d+[.)] /, ""), `${key}-${i}`)}</li>)}</ol>;
        if (ls.every((l) => l.startsWith(">")))
          return <blockquote key={key}>{inline(ls.map((l) => l.replace(/^>\s?/, "")).join(" "), key)}</blockquote>;
        return (
          <p key={key}>
            {ls.map((l, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {inline(l, `${key}-${i}`)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
}
