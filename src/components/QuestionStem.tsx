import React from "react";

interface Props {
  stem: string;
}

type Segment =
  | { type: "line"; text: string }
  | { type: "table"; rows: string[][] };

export const QuestionStem: React.FC<Props> = ({ stem }) => {
  const lines = String(stem).split("\n");
  const segments: Segment[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    if (line.includes("\t")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes("\t")) {
        rows.push(lines[i].split("\t").map((cell) => cell.trim()));
        i++;
      }
      segments.push({ type: "table", rows });
      continue;
    }
    segments.push({ type: "line", text: line });
    i++;
  }

  return (
    <div className="q-t">
      {segments.map((seg, idx) => {
        if (seg.type === "line") {
          return <p key={idx}>{seg.text}</p>;
        }
        const [header, ...body] = seg.rows;
        return (
          <table className="q-tbl" key={idx}>
            <thead>
              <tr>
                {header.map((cell, ci) => (
                  <th key={ci}>{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        );
      })}
    </div>
  );
};
