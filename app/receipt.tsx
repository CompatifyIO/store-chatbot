type Answer = {
  answer: "yes" | "no" | "unknown";
  note?: string;
  source?: string;
  lastVerifiedAt?: string;
};

const RESULT = {
  yes: "It works",
  no: "It doesn't work",
  unknown: "Couldn't confirm",
};

const date = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

export function Receipt({ accessory, device, result }: { accessory: string; device: string; result: Answer }) {
  return (
    <figure className={`receipt ${result.answer}`}>
      <figcaption>{RESULT[result.answer]}</figcaption>
      <dl>
        <dt>Item</dt>
        <dd>{accessory}</dd>
        <dt>For</dt>
        <dd>{device}</dd>
        {result.note && (
          <>
            <dt>Good to know</dt>
            <dd>{result.note}</dd>
          </>
        )}
        {result.source && (
          <>
            <dt>Checked against</dt>
            <dd className="source">{result.source}</dd>
          </>
        )}
        {result.lastVerifiedAt && (
          <>
            <dt>Last checked</dt>
            <dd>{date.format(new Date(result.lastVerifiedAt))}</dd>
          </>
        )}
      </dl>
      <p>
        Compatibility data by <a href="https://compatify.io">Compatify</a>
      </p>
    </figure>
  );
}
