// Comments and strings come first, so a keyword inside one isn't colored.
const token =
  /(?<comment>#.*)|(?<text>'''[\s\S]*?'''|"""[\s\S]*?"""|'[^'\n]*'|"[^"\n]*")|(?<=\b(?:def|class) )(?<name>\w+)|\b(?<word>def|class|return|for|in|if|else|elif|while|import|from|as|and|or|not|None|True|False)\b|(?<number>\b\d+(?:\.\d+)?\b)/g;

const colors: Record<string, string> = {
  comment: "#98989d",
  text: "#ff9f8f",
  name: "#7fd6ff",
  word: "#ff8ac4",
  number: "#e3cf78",
};

/** Python as colored text, for a dark card. Long lines scroll sideways. */
export default function PythonCode({
  source,
  label,
}: {
  source: string;
  label: string;
}) {
  const parts = [];
  let end = 0;
  for (const match of Array.from(source.matchAll(token))) {
    const [kind] = Object.entries(match.groups!).find(([, text]) => text)!;
    parts.push(
      source.slice(end, match.index),
      <span key={match.index} style={{ color: colors[kind] }}>
        {match[0]}
      </span>,
    );
    end = match.index + match[0].length;
  }
  parts.push(source.slice(end));

  return (
    <pre
      role='region'
      aria-label={label}
      tabIndex={0}
      className='overflow-x-auto px-6 pb-4 pt-1 text-[14px] leading-[1.65]'>
      <code className='font-mono'>{parts}</code>
    </pre>
  );
}
