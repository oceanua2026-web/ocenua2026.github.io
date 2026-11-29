(function () {
  const MATHML = "http://www.w3.org/1998/Math/MathML";
  const greek = {
    alpha: "α", beta: "β", gamma: "γ", delta: "δ", eta: "η", theta: "θ",
    lambda: "λ", mu: "μ", nu: "ν", pi: "π", rho: "ρ", sigma: "σ",
    tau: "τ", omega: "ω", varepsilon: "ϵ", varphi: "ϕ", Delta: "Δ"
  };
  const symbols = {
    approx: "≈", cap: "∩", cdot: "·", circ: "∘", cup: "∪", downarrow: "↓",
    equiv: "≡", ge: "≥", le: "≤", leq: "≤", in: "∈", infty: "∞",
    int: "∫", langle: "⟨", ll: "≪", mapsto: "↦", mid: "∣", ne: "≠",
    notin: "∉", parallel: "∥", perp: "⊥", pm: "±", propto: "∝",
    rangle: "⟩", rightarrow: "→", setminus: "∖", subset: "⊂", sum: "∑",
    to: "→", uparrow: "↑", dots: "…", lvert: "|", rvert: "|"
  };
  const operators = new Set(["arccos", "arcsin", "cos", "lim", "sin", "tan"]);

  function escapeXml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function normalizeMathEntities(value) {
    return String(value)
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"').replace(/&#(?:0*39|x0*27);/gi, "'");
  }

  function tag(name, content, attrs = "") {
    return `<${name}${attrs}>${content}</${name}>`;
  }

  function mrow(content) {
    return tag("mrow", content);
  }

  function rawGroup(tokens, state) {
    if (tokens[state.index] !== "{") return "";
    state.index += 1;
    let depth = 1;
    const value = [];
    while (state.index < tokens.length && depth > 0) {
      const token = tokens[state.index++];
      if (token === "{") depth += 1;
      if (token === "}") depth -= 1;
      if (depth > 0) value.push(token);
    }
    return value.join("");
  }

  function tokenize(source) {
    return source.match(/\\[A-Za-z]+|\\\\|\\\s|\\[^\s]|\d+(?:[.,]\d+)?|[A-Za-z\u0400-\u04ff]|\s+|./gu) || [];
  }

  function parse(source) {
    const normalized = normalizeMathEntities(source);
    const tokens = tokenize(normalized);
    const state = { index: 0 };

    function peek() {
      return tokens[state.index] || "";
    }

    function readGroup() {
      return rawGroup(tokens, state);
    }

    function argument(scriptMode = false, attachPostfix = true) {
      if (peek() === "{") {
        state.index += 1;
        const content = sequence(new Set(["}"]), scriptMode);
        if (peek() === "}") state.index += 1;
        return mrow(content);
      }
      if (!peek()) return mrow("");
      return atom(scriptMode, attachPostfix);
    }

    function environment(name) {
      const rows = [];
      let cells = [];
      while (state.index < tokens.length) {
        const rowPart = sequence(new Set(["&", "\\\\", "\\end"]));
        cells.push(mrow(rowPart));
        if (peek() === "&") {
          state.index += 1;
          continue;
        }
        rows.push(`<mtr>${cells.map((cell) => `<mtd>${cell}</mtd>`).join("")}</mtr>`);
        cells = [];
        if (peek() === "\\\\") {
          state.index += 1;
          continue;
        }
        if (peek() === "\\end") {
          state.index += 1;
          readGroup();
          break;
        }
        if (!peek()) break;
      }
      if (cells.length) rows.push(`<mtr>${cells.map((cell) => `<mtd>${cell}</mtd>`).join("")}</mtr>`);
      const align = name === "aligned" ? ' columnalign="right left"' : ' columnalign="left"';
      return `<mtable${align}>${rows.join("")}</mtable>`;
    }

    function atom(scriptMode = false, attachPostfix = true) {
      const token = tokens[state.index++];
      if (!token) return "";
      let base = "";

      if (/^\s+$/.test(token)) return '<mspace width="0.18em"/>';
      if (token === "{") {
        state.index -= 1;
        return argument(scriptMode);
      }
      if (token === "}") return "";
      if (/^\d/.test(token)) base = tag("mn", escapeXml(token));
      else if (/^[A-Za-z\u0400-\u04ff]$/.test(token)) base = tag("mi", escapeXml(token));
      else if (!token.startsWith("\\")) base = tag("mo", escapeXml(token));
      else if (token === "\\\\") base = '<mspace linebreak="newline"/>';
      else {
        const name = token.slice(1);
        if (name === "left" || name === "right") {
          const fence = tokens[state.index++] || ".";
          if (fence === ".") return "";
          const fenceText = ({ "\\{": "{", "\\}": "}", "\\|": "‖", "\\lvert": "|", "\\rvert": "|", "\\langle": "⟨", "\\rangle": "⟩" })[fence] || fence;
          base = tag("mo", escapeXml(fenceText), ' stretchy="true"');
        } else if (name === "frac" || name === "dfrac") {
          base = `<mfrac>${tag("mrow", argument())}${tag("mrow", argument())}</mfrac>`;
        } else if (name === "sqrt") {
          let index = null;
          if (peek() === "[") {
            state.index += 1;
            index = mrow(sequence(new Set(["]"])));
            if (peek() === "]") state.index += 1;
          }
          const radicand = tag("mrow", argument());
          base = index === null ? `<msqrt>${radicand}</msqrt>` : `<mroot>${radicand}${index}</mroot>`;
        } else if (name === "mathrm") {
          // Keep letters, fractions, and scripts inside upright unit names as
          // MathML rather than flattening the TeX group into one text token.
          base = `<mstyle mathvariant="normal">${argument()}</mstyle>`;
        } else if (name === "mathbb" || name === "operatorname") {
          const value = readGroup();
          const variant = name === "mathbb" ? "double-struck" : "normal";
          base = tag("mrow", tag("mi", escapeXml(value), ` mathvariant="${variant}"`));
        } else if (name === "text") {
          base = tag("mtext", escapeXml(readGroup()));
        } else if (name === "vec" || name === "overrightarrow" || name === "overline") {
          const content = tag("mrow", argument());
          const accent = name === "overline" ? "¯" : "→";
          base = `<mover accent="true">${content}${tag("mo", accent)}</mover>`;
        } else if (name === "begin") {
          const envName = readGroup();
          base = environment(envName);
        } else if (name === "end" || name === "limits") {
          if (name === "end") readGroup();
          base = "";
        } else if (name === "quad" || name === "qquad") {
          base = `<mspace width="${name === "quad" ? "1em" : "2em"}"/>`;
        } else if (name === "," || name === ";" || name === ":" || name === "!") {
          base = `<mspace width="${name === ";" ? "0.28em" : name === "," ? "0.16em" : "0.1em"}"/>`;
        } else if (name === "not") {
          const next = peek();
          if (next === "\\in" || next === "\\subset") {
            state.index += 1;
            base = tag("mo", next === "\\in" ? "∉" : "⊄");
          } else if (next === "=") {
            state.index += 1;
            base = tag("mo", "≠");
          } else base = tag("mo", "¬");
        } else if (name === "circ" && scriptMode) base = tag("mo", "°");
        else if (greek[name]) base = tag("mi", greek[name]);
        else if (symbols[name]) base = tag("mo", symbols[name]);
        else if (operators.has(name)) base = tag("mi", escapeXml(name), ' mathvariant="normal"');
        else if (name === "%") base = tag("mo", "%");
        else if (name === "{") base = tag("mo", "{");
        else if (name === "}") base = tag("mo", "}");
        else if (name === "|") base = tag("mo", "|");
        else if (name === " ") base = '<mspace width="0.18em"/>';
        else base = tag("mtext", escapeXml(`\\${name}`));
      }

      if (attachPostfix) {
        let sub = null;
        let sup = null;
        while (peek() === "_" || peek() === "^") {
          const script = tokens[state.index++];
          const value = argument(true, false);
          if (script === "_") sub = value;
          else sup = value;
        }
        if (peek() === "'" || peek() === "\\prime") {
          let count = 0;
          while (peek() === "'" || peek() === "\\prime") {
            state.index += 1;
            count += 1;
          }
          sup = tag("mrow", (sup || "") + tag("mo", "′".repeat(count)));
        }
        if (sub !== null && sup !== null) return `<msubsup>${base}${sub}${sup}</msubsup>`;
        if (sub !== null) return `<msub>${base}${sub}</msub>`;
        if (sup !== null) return `<msup>${base}${sup}</msup>`;
      }
      return base;
    }

    function sequence(stops = new Set(), scriptMode = false) {
      const parts = [];
      while (state.index < tokens.length && !stops.has(peek())) parts.push(atom(scriptMode));
      return parts.join("");
    }

    return sequence();
  }

  function renderFormula(tex, display = false) {
    const normalizedTex = normalizeMathEntities(tex);
    let content;
    try {
      content = parse(normalizedTex);
    } catch {
      content = tag("mtext", escapeXml(normalizedTex));
    }
    return `<math xmlns="${MATHML}" display="${display ? "block" : "inline"}" aria-label="${escapeXml(normalizedTex)}">${mrow(content)}</math>`;
  }

  function displayStandaloneFormula(markup) {
    const match = String(markup || "").match(/^\s*(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\\\[[\s\S]+?\\\]|\\\([^\n]+?\\\))\s*([.,;:]?)\s*$/);
    if (!match) return null;

    const source = match[1];
    const punctuation = match[2];
    let tex;
    if (source.startsWith("$$")) tex = source.slice(2, -2);
    else if (source.startsWith("$")) tex = source.slice(1, -1);
    else tex = source.slice(2, -2);
    const isBracketDisplay = source.startsWith("\\[") || source.startsWith("\\(");
    return isBracketDisplay
      ? `\\[${tex}${punctuation}\\]`
      : `$$${tex}${punctuation}$$`;
  }

  function renderMarkup(value) {
    const standalone = String(value || "").replace(/(<p\b[^>]*>)([\s\S]*?)(<\/p>)/gi, (paragraph, open, content, close) => {
      const display = displayStandaloneFormula(content);
      return display ? `${open}${display}${close}` : paragraph;
    });
    return replaceMath(standalone);
  }

  function replaceMath(value) {
    const pattern = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;
    return String(value || "").replace(pattern, (match, displayDollar, inlineDollar, displayBracket, inlineParen) => {
      const display = displayDollar !== undefined || displayBracket !== undefined;
      const tex = displayDollar ?? inlineDollar ?? displayBracket ?? inlineParen;
      return renderFormula(tex, display);
    });
  }

  window.OceanMathRenderer = {
    renderMarkup,
    renderText(value) {
      const standalone = displayStandaloneFormula(value);
      if (standalone) {
        const displayTex = standalone.startsWith("$$")
          ? standalone.slice(2, -2)
          : standalone.slice(2, -2);
        return renderFormula(displayTex, true);
      }
      const pattern = /```(?:text)?\s*([\s\S]*?)```|\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;
      let result = "";
      let last = 0;
      for (const match of String(value || "").matchAll(pattern)) {
        result += escapeXml(String(value).slice(last, match.index));
        if (match[1] !== undefined) {
          result += `<pre class="nmt-code-block"><code>${escapeXml(match[1].trim())}</code></pre>`;
        } else {
          const display = match[2] !== undefined || match[4] !== undefined;
          const tex = match[2] ?? match[3] ?? match[4] ?? match[5];
          result += renderFormula(tex, display);
        }
        last = match.index + match[0].length;
      }
      result += escapeXml(String(value || "").slice(last));
      return result;
    },
    parse
  };
})();
