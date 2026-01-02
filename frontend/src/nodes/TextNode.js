// textNode.js
import { useState, useEffect, useRef } from "react";
import { BaseNode } from "./BaseNode";

const VARIABLE_REGEX = /{{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*}}/g;

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "{{input}}");
  const [variables, setVariables] = useState([]);
  const [size, setSize] = useState({ width: 200, height: 80 });

  const textareaRef = useRef(null);

  useEffect(() => {
    const matches = [...text.matchAll(VARIABLE_REGEX)];
    const uniqueVars = Array.from(new Set(matches.map((m) => m[1])));
    setVariables(uniqueVars);
  }, [text]);

  useEffect(() => {
    if (!textareaRef.current) return;

    const el = textareaRef.current;

    el.style.height = "auto";
    el.style.width = "auto";

    const newHeight = Math.max(80, el.scrollHeight + 40);
    const newWidth = Math.max(200, el.scrollWidth + 40);

    setSize({ width: newWidth, height: newHeight });
  }, [text]);

  const inputHandles = variables.map((variable) => ({
    id: `${id}-${variable}`,
  }));

  return (
    <BaseNode
      title="Text"
      width={size.width}
      height={size.height}
      inputs={inputHandles}
      outputs={[{ id: `${id}-output` }]}
    >
      <label style={{ display: "block" }}>
        Text:
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type text with {{variables}}"
          style={{
            width: "100%",
            resize: "none",
            boxSizing: "border-box",
            padding: "6px 8px",
            borderRadius: "6px",
            border: "1px solid #d1d5db",
            fontSize: "13px",
            outline: "none",
          }}
        />
      </label>
    </BaseNode>
  );
};
