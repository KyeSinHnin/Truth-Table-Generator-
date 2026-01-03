function evaluateExpr(expr, P, Q) {
      let temp = expr
        .replace(/P/g, P)
        .replace(/Q/g, Q)
        .replace(/¬/g, "!")
        .replace(/∧/g, "&&")
        .replace(/∨/g, "||")
        .replace(/→/g, " <= ")
        .replace(/↔/g, `===`)
        .replace(/⊕/g, `!=`);

      try {
        return eval(temp) ? "True" : "False";
      } catch {
        return "Error";
      }
    }

    function addSymbol(symbol) {
      const input = document.getElementById("expression");
      const startPos = input.selectionStart;
      const endPos = input.selectionEnd;
      const currentValue = input.value;
      input.value = currentValue.substring(0, startPos) + symbol + currentValue.substring(endPos);
      input.selectionStart = input.selectionEnd = startPos + symbol.length;
      input.focus();
    }

    function clearInput() {
      document.getElementById("expression").value = "";
      document.getElementById("tableArea").innerHTML = "";
      document.getElementById("headerRow").innerHTML = "";
    }

    document.getElementById("generateBTN").addEventListener("click", generateTable);

    function generateTable() {
      const expr = document.getElementById("expression").value.trim();
      if (!expr) return;

      const area = document.getElementById("tableArea");
      const headerRow = document.getElementById("headerRow");
      const values = [true, false];

      // Extract sub-expressions in parentheses (no nesting supported here)
      const subExprs = [...expr.match(/\([^()]+\)/g) || []];
      const allExprs = [...subExprs, expr];

      const columns = ["P", "Q", ...allExprs];
      let rows = [];

      for (let P of values) {
        for (let Q of values) {
          let row = { P: P ? "True" : "False", Q: Q ? "True" : "False" };
          for (let part of allExprs) {
            row[part] = evaluateExpr(part, P, Q);
            
          }
          rows.push(row);
        }
      }

      // Render headers
      headerRow.innerHTML = columns.map(col =>
        `<div class="${col.length > 5 ? 'header-pill-long' : 'header-pill'} header-pill-auto">${col}</div>`
      ).join("");

      // Render table columns
      area.innerHTML = columns.map(col => {
        console.log(col.length);
        let cells = rows.map(row => `<div class="cell">${row[col]}</div>`).join("");
        
        //return `<div class="column column-auto">${cells}</div>`;
        return (col.length<=5)? `<div class="column column-auto">${cells}</div>`:`<div class="column_long column-auto">${cells}</div>`
      }).join("");
    }