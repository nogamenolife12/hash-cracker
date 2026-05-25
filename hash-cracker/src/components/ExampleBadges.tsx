// ─────────────────────────────────────────────
//  ExampleBadges — preset hash quick-load
// ─────────────────────────────────────────────

interface Example {
  label: string;
  hash:  string;
}

const EXAMPLES: Example[] = [
  { label: 'MD5 · "password"',  hash: "5f4dcc3b5aa765d61d8327deb882cf99" },
  { label: 'SHA1 · "password"', hash: "5baa61e4c9b93f3f0682250b6cf8331b7ee68fd8" },
  { label: 'SHA256 · "password"',hash: "5e884898da28047151d0e56f8dc6292773603d0d713f87a184bf34c8f5" },
  { label: 'MD5 · "admin"',     hash: "21232f297a57a5a743894a0e4a801fc3" },
  { label: 'MD5 · "qwerty"',    hash: "d8578edf8458ce06fbc5bb76a58c5ca4" },
  { label: 'MD5 · "123456"',    hash: "e10adc3949ba59abbe56e057f20f883e" },
  { label: 'bcrypt example',    hash: "$2a$12$KIXHhHFmH5QBJVp2GQx.XOSi5E.TqbhITrLa7RxA8.yN9IEFvSmWS" },
];

interface Props {
  onSelect: (hash: string) => void;
}

export function ExampleBadges({ onSelect }: Props) {
  return (
    <div className="examples-wrap">
      <p className="examples-label">QUICK EXAMPLES</p>
      <div className="badge-row">
        {EXAMPLES.map(e => (
          <button
            key={e.hash}
            className="example-badge"
            onClick={() => onSelect(e.hash)}
            title={e.hash}
          >
            {e.label}
          </button>
        ))}
      </div>
    </div>
  );
}
