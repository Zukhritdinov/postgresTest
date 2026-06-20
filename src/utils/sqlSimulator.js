// Client-side PostgreSQL query execution simulator

export function createInitialDb() {
  return {
    // Initial state is empty before Create Demo Database is run
  };
}

// Splits semicolon separated queries, ignoring semicolons inside quotes
export function splitQueries(sql) {
  const queries = [];
  let current = '';
  let inQuotes = false;
  let quoteChar = null;

  for (let i = 0; i < sql.length; i++) {
    const char = sql[i];
    
    // Handle quotes (both single and double if needed)
    if ((char === "'" || char === '"') && sql[i - 1] !== '\\') {
      if (!inQuotes) {
        inQuotes = true;
        quoteChar = char;
      } else if (char === quoteChar) {
        // Check if it's an escaped single quote like O''zbekiston in SQL
        if (char === "'" && sql[i + 1] === "'") {
          current += "''";
          i++; // Skip next quote
          continue;
        }
        inQuotes = false;
        quoteChar = null;
      }
    }

    if (char === ';' && !inQuotes) {
      queries.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }

  if (current.trim()) {
    queries.push(current.trim());
  }

  return queries.filter(q => q.length > 0);
}

function parseCondition(condStr) {
  if (!condStr) return null;
  condStr = condStr.trim();

  // 1. BETWEEN: col BETWEEN x AND y
  const betweenMatch = condStr.match(/^(\w+)\s+BETWEEN\s+(.+?)\s+AND\s+(.+)$/i);
  if (betweenMatch) {
    const col = betweenMatch[1];
    const val1 = betweenMatch[2].replace(/'/g, '').trim();
    const val2 = betweenMatch[3].replace(/'/g, '').trim();
    return (row) => {
      const val = row[col];
      const n = Number(val);
      const n1 = Number(val1);
      const n2 = Number(val2);
      if (!isNaN(n) && !isNaN(n1) && !isNaN(n2)) {
        return n >= n1 && n <= n2;
      }
      return String(val) >= val1 && String(val) <= val2;
    };
  }

  // 2. IN: col IN (val1, val2, ...)
  const inMatch = condStr.match(/^(\w+)\s+IN\s*\(([^)]+)\)$/i);
  if (inMatch) {
    const col = inMatch[1];
    const vals = inMatch[2].split(',').map(v => v.trim().replace(/'/g, ''));
    return (row) => {
      const val = String(row[col]);
      return vals.includes(val) || vals.map(Number).includes(Number(val));
    };
  }

  // 3. LIKE: col LIKE 'pattern'
  const likeMatch = condStr.match(/^(\w+)\s+LIKE\s+'([^']*)'$/i);
  if (likeMatch) {
    const col = likeMatch[1];
    let pattern = likeMatch[2];
    // Convert SQL LIKE pattern to Regex
    // Escape regex characters, then replace % with .* and _ with .
    let escaped = pattern.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    escaped = escaped.replace(/%/g, '.*').replace(/_/g, '.');
    const regex = new RegExp(`^${escaped}$`, 'i');
    return (row) => {
      return regex.test(String(row[col] || ''));
    };
  }

  // 4. Comparison operators: =, !=, <>, >, <, >=, <=
  const opMatch = condStr.match(/^(\w+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if (opMatch) {
    const col = opMatch[1];
    const op = opMatch[2];
    let rawVal = opMatch[3].trim();
    
    // Remove single quotes if string
    const isString = rawVal.startsWith("'") && rawVal.endsWith("'");
    let checkVal = isString ? rawVal.slice(1, -1).replace(/''/g, "'") : rawVal;

    return (row) => {
      const rowVal = row[col];
      
      let v1 = rowVal;
      let v2 = checkVal;
      
      // If it's a number, cast both to float
      if (!isString && !isNaN(Number(v1)) && !isNaN(Number(v2))) {
        v1 = Number(v1);
        v2 = Number(v2);
      } else {
        v1 = String(v1).toLowerCase();
        v2 = String(v2).toLowerCase();
      }

      switch (op) {
        case '=': return v1 === v2;
        case '!=':
        case '<>': return v1 !== v2;
        case '>': return v1 > v2;
        case '<': return v1 < v2;
        case '>=': return v1 >= v2;
        case '<=': return v1 <= v2;
        default: return false;
      }
    };
  }

  // Fallback / default to true if can't parse
  return () => true;
}

export function executeSql(db, sqlQuery) {
  // Deep clone database to avoid side-effects if transaction fails
  let currentDb = JSON.parse(JSON.stringify(db));
  let result = null;
  let message = "So'rov muvaffaqiyatli bajarildi.";

  const queries = splitQueries(sqlQuery);
  if (queries.length === 0) {
    return { dbState: db, result: null, error: "Bo'sh so'rov kiritildi" };
  }

  try {
    for (let q of queries) {
      q = q.trim();
      const qUpper = q.toUpperCase();

      // 1. CREATE TABLE
      if (qUpper.startsWith("CREATE TABLE")) {
        const createMatch = q.match(/CREATE TABLE\s+(\w+)\s*\(([^)]+)\)/i);
        if (!createMatch) {
          throw new Error("CREATE TABLE sintaksisi xato. Format: CREATE TABLE jadval_nomi (ustun1 TURI, ...)");
        }
        const tableName = createMatch[1].toLowerCase();
        const colsStr = createMatch[2];

        if (currentDb[tableName]) {
          throw new Error(`'${tableName}' nomli jadval allaqachon mavjud!`);
        }

        const columns = [];
        const parts = colsStr.split(',');
        for (let part of parts) {
          part = part.trim();
          const words = part.split(/\s+/);
          const colName = words[0].toLowerCase();
          const colType = words[1] ? words[1].toUpperCase() : 'TEXT';
          
          let isPrimaryKey = part.toUpperCase().includes("PRIMARY KEY");
          let isNotNull = part.toUpperCase().includes("NOT NULL");
          let isUnique = part.toUpperCase().includes("UNIQUE");

          columns.push({
            name: colName,
            type: colType,
            primaryKey: isPrimaryKey,
            notNull: isNotNull,
            unique: isUnique
          });
        }

        currentDb[tableName] = {
          columns: columns,
          rows: []
        };

        result = {
          columns: [{ name: "natija", type: "TEXT" }],
          rows: [{ natija: `CREATE TABLE` }]
        };
        message = `Jadval '${tableName}' muvaffaqiyatli yaratildi.`;
      } 
      // 2. INSERT INTO
      else if (qUpper.startsWith("INSERT INTO")) {
        // INSERT INTO table (col1, col2) VALUES (val1, val2) or INSERT INTO table VALUES (val1, val2)
        const insertMatch = q.match(/INSERT INTO\s+(\w+)\s*(?:\(([^)]+)\))?\s*VALUES\s*\((.+)\)/i);
        if (!insertMatch) {
          throw new Error("INSERT INTO sintaksisi xato. Format: INSERT INTO jadval_nomi (ustunlar) VALUES (qiymatlar)");
        }

        const tableName = insertMatch[1].toLowerCase();
        const colsStr = insertMatch[2];
        let valsStr = insertMatch[3];

        if (!currentDb[tableName]) {
          throw new Error(`'${tableName}' nomli jadval mavjud emas!`);
        }

        const table = currentDb[tableName];
        
        // Helper to parse SQL values correctly, handling single quotes and commas
        const parseSqlValues = (str) => {
          const vals = [];
          let current = '';
          let inQuotes = false;
          for (let i = 0; i < str.length; i++) {
            const char = str[i];
            if (char === "'" && str[i-1] !== '\\') {
              if (inQuotes && str[i+1] === "'") {
                current += "'"; // Handle escaped single quote
                i++;
              } else {
                inQuotes = !inQuotes;
              }
            } else if (char === ',' && !inQuotes) {
              vals.push(current.trim());
              current = '';
            } else {
              current += char;
            }
          }
          if (current.trim()) {
            vals.push(current.trim());
          }
          return vals.map(v => {
            if (v.toLowerCase() === 'null') return null;
            if (v.startsWith("'") && v.endsWith("'")) {
              return v.slice(1, -1).replace(/''/g, "'");
            }
            return isNaN(Number(v)) ? v : Number(v);
          });
        };

        // If there are multiple rows inserted, e.g. VALUES (1,2), (3,4)
        // Let's split by parenthesized groups. 
        // e.g. INSERT INTO table VALUES (1, 'Ali'), (2, 'Vali')
        // We look at insertMatch[3] but we need to fetch all parenthesis blocks
        const valueBlocks = [];
        let pDepth = 0;
        let start = 0;
        const valuesSegment = q.substring(qUpper.indexOf("VALUES") + 6).trim();
        
        for (let i = 0; i < valuesSegment.length; i++) {
          if (valuesSegment[i] === '(') {
            if (pDepth === 0) start = i + 1;
            pDepth++;
          } else if (valuesSegment[i] === ')') {
            pDepth--;
            if (pDepth === 0) {
              valueBlocks.push(valuesSegment.substring(start, i));
            }
          }
        }

        if (valueBlocks.length === 0) {
          valueBlocks.push(valsStr);
        }

        let insertedCount = 0;

        for (const block of valueBlocks) {
          const rawValues = parseSqlValues(block);
          let targetCols = [];

          if (colsStr) {
            targetCols = colsStr.split(',').map(c => c.trim().toLowerCase());
          } else {
            targetCols = table.columns.map(c => c.name);
          }

          if (rawValues.length !== targetCols.length) {
            throw new Error(`Ustunlar soni (${targetCols.length}) va qiymatlar soni (${rawValues.length}) mos kelmadi!`);
          }

          const newRow = {};
          // Initialize all columns with null
          for (let col of table.columns) {
            newRow[col.name] = null;
          }

          for (let i = 0; i < targetCols.length; i++) {
            const colName = targetCols[i];
            const val = rawValues[i];

            // Verify column exists
            const colMeta = table.columns.find(c => c.name === colName);
            if (!colMeta) {
              throw new Error(`Jadvalda '${colName}' ustuni mavjud emas!`);
            }

            // Check primary key constraint
            if (colMeta.primaryKey) {
              if (val === null) {
                throw new Error(`PRIMARY KEY ustuni '${colName}' NULL bo'lishi mumkin emas!`);
              }
              const exists = table.rows.some(r => r[colName] === val);
              if (exists) {
                throw new Error(`PRIMARY KEY cheklovi xatosi: '${val}' qiymati '${colName}' ustunida allaqachon mavjud!`);
              }
            }

            // Check unique constraint
            if (colMeta.unique && val !== null) {
              const exists = table.rows.some(r => r[colName] === val);
              if (exists) {
                throw new Error(`UNIQUE cheklovi xatosi: '${val}' qiymati '${colName}' ustunida takrorlanmoqda!`);
              }
            }

            // Check not null constraint
            if (colMeta.notNull && val === null) {
              throw new Error(`NOT NULL cheklovi xatosi: '${colName}' ustuni bo'sh bo'lishi mumkin emas!`);
            }

            newRow[colName] = val;
          }

          // Check not null for missing columns
          for (let col of table.columns) {
            if (col.notNull && newRow[col.name] === null) {
              throw new Error(`NOT NULL cheklovi xatosi: '${col.name}' ustuniga qiymat berilmagan!`);
            }
          }

          table.rows.push(newRow);
          insertedCount++;
        }

        result = {
          columns: [{ name: "natija", type: "TEXT" }],
          rows: [{ natija: `INSERT ${insertedCount}` }]
        };
        message = `${insertedCount} ta qator muvaffaqiyatli qo'shildi.`;
      }
      // 3. SELECT
      else if (qUpper.startsWith("SELECT")) {
        // SELECT [DISTINCT] cols FROM table [WHERE cond] [ORDER BY col [ASC|DESC]] [LIMIT limit]
        const selectRegex = /SELECT\s+(DISTINCT\s+)?([\s\S]+?)\s+FROM\s+(\w+)(?:\s+WHERE\s+([\s\S]+?))?(?:\s+ORDER BY\s+([\s\S]+?))?(?:\s+LIMIT\s+(\d+))?/i;
        const selectMatch = q.match(selectRegex);

        if (!selectMatch) {
          // Check for pure SELECT like: SELECT 100 + 200 AS val; or SELECT version();
          const pureSelectMatch = q.match(/SELECT\s+([\s\S]+)/i);
          if (pureSelectMatch) {
            const expr = pureSelectMatch[1].trim();
            // Handle version()
            if (expr.toLowerCase().startsWith("version(")) {
              result = {
                columns: [{ name: "version", type: "TEXT" }],
                rows: [{ version: "PostgreSQL 16.2 on x86_64-pc-linux-gnu, compiled by GCC" }]
              };
              continue;
            }

            // Handle expressions: 100 + 200 AS val, or 5432 AS port
            const exprParts = expr.split(/\s+AS\s+/i);
            const rawExpr = exprParts[0].trim();
            const alias = exprParts[1] ? exprParts[1].trim().replace(/['"]/g, '') : '?column?';
            
            let evaluatedValue;
            try {
              // Safe evaluation for simple maths or strings
              if (rawExpr.startsWith("'") && rawExpr.endsWith("'")) {
                evaluatedValue = rawExpr.slice(1, -1);
              } else {
                // simple math expression evaluation
                evaluatedValue = Function(`"use strict"; return (${rawExpr.replace(/[^0-9+\-*/()\s]/g, '')})`)();
              }
            } catch (err) {
              evaluatedValue = rawExpr;
            }

            result = {
              columns: [{ name: alias, type: typeof evaluatedValue === 'number' ? 'INTEGER' : 'TEXT' }],
              rows: [{ [alias]: evaluatedValue }]
            };
            continue;
          }
          
          throw new Error("SELECT so'rovi sintaksisi noto'g'ri!");
        }

        const isDistinct = !!selectMatch[1];
        const colsStr = selectMatch[2].trim();
        const tableName = selectMatch[3].toLowerCase();
        const whereStr = selectMatch[4];
        const orderByStr = selectMatch[5];
        const limitStr = selectMatch[6];

        if (!currentDb[tableName]) {
          throw new Error(`'${tableName}' nomli jadval topilmadi!`);
        }

        const table = currentDb[tableName];
        let sourceRows = [...table.rows];

        // 1. Filter rows (WHERE)
        if (whereStr) {
          const conditionFn = parseCondition(whereStr);
          if (conditionFn) {
            sourceRows = sourceRows.filter(conditionFn);
          }
        }

        // 2. Aggregate functions or Standard Columns
        let selectColumns = [];
        let finalRows = [];

        // Check if there are aggregate functions like COUNT(*), SUM(x), MIN(x), MAX(x), AVG(x)
        const isAggregate = /COUNT|SUM|MIN|MAX|AVG/i.test(colsStr);

        if (isAggregate) {
          const colParts = colsStr.split(',').map(c => c.trim());
          const aggRow = {};
          
          for (let colPart of colParts) {
            const aliasParts = colPart.split(/\s+AS\s+/i);
            const expr = aliasParts[0].trim();
            const alias = aliasParts[1] ? aliasParts[1].trim().replace(/['"]/g, '') : expr.toLowerCase().replace(/[^a-z0-9_]/g, '');

            const countStar = expr.toUpperCase().startsWith("COUNT(*)");
            const countCol = expr.match(/COUNT\s*\(\s*(\w+)\s*\)/i);
            const sumCol = expr.match(/SUM\s*\(\s*(\w+)\s*\)/i);
            const avgCol = expr.match(/AVG\s*\(\s*(\w+)\s*\)/i);
            const minCol = expr.match(/MIN\s*\(\s*(\w+)\s*\)/i);
            const maxCol = expr.match(/MAX\s*\(\s*(\w+)\s*\)/i);

            let value = null;

            if (countStar) {
              value = sourceRows.length;
            } else if (countCol) {
              const c = countCol[1].toLowerCase();
              value = sourceRows.filter(r => r[c] !== null && r[c] !== undefined).length;
            } else if (sumCol) {
              const c = sumCol[1].toLowerCase();
              value = sourceRows.reduce((acc, r) => acc + (Number(r[c]) || 0), 0);
            } else if (avgCol) {
              const c = avgCol[1].toLowerCase();
              const validRows = sourceRows.filter(r => r[c] !== null && !isNaN(Number(r[c])));
              const sum = validRows.reduce((acc, r) => acc + Number(r[c]), 0);
              value = validRows.length > 0 ? sum / validRows.length : 0;
              // Format average value nicely (e.g. 2 decimals)
              if (value % 1 !== 0) value = parseFloat(value.toFixed(2));
            } else if (minCol) {
              const c = minCol[1].toLowerCase();
              const vals = sourceRows.map(r => r[c]).filter(v => v !== null && v !== undefined);
              value = vals.length > 0 ? (vals.every(v => !isNaN(Number(v))) ? Math.min(...vals.map(Number)) : vals.sort()[0]) : null;
            } else if (maxCol) {
              const c = maxCol[1].toLowerCase();
              const vals = sourceRows.map(r => r[c]).filter(v => v !== null && v !== undefined);
              value = vals.length > 0 ? (vals.every(v => !isNaN(Number(v))) ? Math.max(...vals.map(Number)) : vals.sort().reverse()[0]) : null;
            }

            selectColumns.push({ name: alias, type: "NUMERIC" });
            aggRow[alias] = value;
          }

          finalRows = [aggRow];
        } else {
          // Standard columns selection
          let targetCols = [];
          if (colsStr === "*") {
            targetCols = table.columns.map(c => ({ name: c.name, type: c.type, alias: c.name }));
          } else {
            const parts = colsStr.split(',');
            for (let part of parts) {
              part = part.trim();
              const aliasParts = part.split(/\s+AS\s+/i);
              const colName = aliasParts[0].trim().toLowerCase();
              const aliasName = aliasParts[1] ? aliasParts[1].trim().replace(/['"]/g, '') : colName;
              
              const colMeta = table.columns.find(c => c.name === colName);
              targetCols.push({
                name: colName,
                alias: aliasName,
                type: colMeta ? colMeta.type : 'TEXT'
              });
            }
          }

          selectColumns = targetCols.map(c => ({ name: c.alias, type: c.type }));

          for (const row of sourceRows) {
            const finalRow = {};
            for (const c of targetCols) {
              finalRow[c.alias] = row[c.name] !== undefined ? row[c.name] : null;
            }
            finalRows.push(finalRow);
          }
        }

        // 3. DISTINCT
        if (isDistinct && !isAggregate) {
          const uniqueRows = [];
          const seen = new Set();
          for (const r of finalRows) {
            const key = JSON.stringify(r);
            if (!seen.has(key)) {
              seen.add(key);
              uniqueRows.push(r);
            }
          }
          finalRows = uniqueRows;
        }

        // 4. ORDER BY
        if (orderByStr && finalRows.length > 1) {
          const obParts = orderByStr.trim().split(/\s+/);
          const obCol = obParts[0].toLowerCase();
          const isDesc = obParts[1] && obParts[1].toUpperCase() === "DESC";

          finalRows.sort((a, b) => {
            let v1 = a[obCol] !== undefined ? a[obCol] : a[Object.keys(a)[0]];
            let v2 = b[obCol] !== undefined ? b[obCol] : b[Object.keys(b)[0]];

            if (v1 === null || v1 === undefined) return 1;
            if (v2 === null || v2 === undefined) return -1;

            if (typeof v1 === 'number' && typeof v2 === 'number') {
              return isDesc ? v2 - v1 : v1 - v2;
            } else {
              v1 = String(v1).toLowerCase();
              v2 = String(v2).toLowerCase();
              if (v1 < v2) return isDesc ? 1 : -1;
              if (v1 > v2) return isDesc ? -1 : 1;
              return 0;
            }
          });
        }

        // 5. LIMIT
        if (limitStr) {
          const limitCount = parseInt(limitStr, 10);
          if (!isNaN(limitCount)) {
            finalRows = finalRows.slice(0, limitCount);
          }
        }

        result = {
          columns: selectColumns,
          rows: finalRows
        };
      } 
      // 4. ALTER TABLE
      else if (qUpper.startsWith("ALTER TABLE")) {
        // ALTER TABLE table ADD COLUMN col type
        // ALTER TABLE table DROP COLUMN col
        // ALTER TABLE table ALTER COLUMN col TYPE type
        const tableName = q.split(/\s+/)[2].toLowerCase();
        if (!currentDb[tableName]) {
          throw new Error(`'${tableName}' nomli jadval mavjud emas!`);
        }

        const table = currentDb[tableName];
        
        if (qUpper.includes("ADD COLUMN")) {
          const addMatch = q.match(/ADD\s+COLUMN\s+(\w+)\s+(\w+)/i);
          if (!addMatch) {
            throw new Error("ADD COLUMN sintaksisi noto'g'ri. Format: ALTER TABLE t ADD COLUMN col TYPE");
          }
          const colName = addMatch[1].toLowerCase();
          const colType = addMatch[2].toUpperCase();

          if (table.columns.some(c => c.name === colName)) {
            throw new Error(`'${colName}' ustuni jadvalda allaqachon mavjud!`);
          }

          table.columns.push({
            name: colName,
            type: colType,
            primaryKey: false,
            notNull: false,
            unique: false
          });

          // Update existing rows
          for (let row of table.rows) {
            row[colName] = null;
          }
          message = `Jadvalga '${colName}' ustuni muvaffaqiyatli qo'shildi.`;
        } 
        else if (qUpper.includes("DROP COLUMN")) {
          const dropMatch = q.match(/DROP\s+COLUMN\s+(\w+)/i);
          if (!dropMatch) {
            throw new Error("DROP COLUMN sintaksisi noto'g'ri. Format: ALTER TABLE t DROP COLUMN col");
          }
          const colName = dropMatch[1].toLowerCase();

          const colIdx = table.columns.findIndex(c => c.name === colName);
          if (colIdx === -1) {
            throw new Error(`Jadvalda '${colName}' ustuni topilmadi!`);
          }

          table.columns.splice(colIdx, 1);
          // Remove from rows
          for (let row of table.rows) {
            delete row[colName];
          }
          message = `Jadvaldan '${colName}' ustuni muvaffaqiyatli o'chirildi.`;
        } 
        else if (qUpper.includes("ALTER COLUMN")) {
          // ALTER COLUMN col TYPE type
          const alterMatch = q.match(/ALTER\s+COLUMN\s+(\w+)\s+TYPE\s+(\w+)/i);
          if (!alterMatch) {
            throw new Error("ALTER COLUMN TYPE sintaksisi noto'g'ri. Format: ALTER TABLE t ALTER COLUMN col TYPE yangi_tur");
          }
          const colName = alterMatch[1].toLowerCase();
          const colType = alterMatch[2].toUpperCase();

          const colMeta = table.columns.find(c => c.name === colName);
          if (!colMeta) {
            throw new Error(`Jadvalda '${colName}' ustuni topilmadi!`);
          }

          colMeta.type = colType;
          message = `Ustun '${colName}' turi '${colType}' ga o'zgartirildi.`;
        } else {
          throw new Error("Qo'llab-quvvatlanmagan ALTER TABLE amali!");
        }

        result = {
          columns: [{ name: "natija", type: "TEXT" }],
          rows: [{ natija: `ALTER TABLE` }]
        };
      }
      // 5. UPDATE
      else if (qUpper.startsWith("UPDATE")) {
        // UPDATE table SET col1 = val1, col2 = val2 WHERE cond
        const updateRegex = /UPDATE\s+(\w+)\s+SET\s+([\s\S]+?)(?:\s+WHERE\s+([\s\S]+))?$/i;
        const updateMatch = q.match(updateRegex);
        if (!updateMatch) {
          throw new Error("UPDATE so'rovi sintaksisi xato!");
        }

        const tableName = updateMatch[1].toLowerCase();
        const setStr = updateMatch[2];
        const whereStr = updateMatch[3];

        if (!currentDb[tableName]) {
          throw new Error(`'${tableName}' nomli jadval mavjud emas!`);
        }

        const table = currentDb[tableName];
        
        // Parse setter expressions (col1 = val1, col2 = val2)
        const setters = [];
        const setParts = setStr.split(',');
        for (let part of setParts) {
          const eqIdx = part.indexOf('=');
          if (eqIdx === -1) throw new Error("SET ifodasi xato! '=' bo'lishi shart.");
          const colName = part.substring(0, eqIdx).trim().toLowerCase();
          let rawVal = part.substring(eqIdx + 1).trim();
          
          let parsedVal;
          if (rawVal.toLowerCase() === 'null') {
            parsedVal = null;
          } else if (rawVal.startsWith("'") && rawVal.endsWith("'")) {
            parsedVal = rawVal.slice(1, -1).replace(/''/g, "'");
          } else {
            parsedVal = isNaN(Number(rawVal)) ? rawVal : Number(rawVal);
          }

          // Verify column exists
          if (!table.columns.some(c => c.name === colName)) {
            throw new Error(`Jadvalda '${colName}' ustuni mavjud emas!`);
          }

          setters.push({ name: colName, val: parsedVal });
        }

        // Apply filters
        const conditionFn = whereStr ? parseCondition(whereStr) : () => true;
        let updatedCount = 0;

        for (let row of table.rows) {
          if (conditionFn(row)) {
            for (const s of setters) {
              const colMeta = table.columns.find(c => c.name === s.name);
              // Check not null
              if (colMeta.notNull && s.val === null) {
                throw new Error(`NOT NULL cheklovi xatosi: '${s.name}' ustuni bo'sh bo'lishi mumkin emas!`);
              }
              // Check unique
              if (colMeta.unique && s.val !== null && s.val !== row[s.name]) {
                const exists = table.rows.some(r => r[s.name] === s.val);
                if (exists) {
                  throw new Error(`UNIQUE cheklovi xatosi: '${s.val}' qiymati '${s.name}' ustunida mavjud!`);
                }
              }
              row[s.name] = s.val;
            }
            updatedCount++;
          }
        }

        result = {
          columns: [{ name: "natija", type: "TEXT" }],
          rows: [{ natija: `UPDATE ${updatedCount}` }]
        };
        message = `${updatedCount} ta qator muvaffaqiyatli tahrirlandi.`;
      }
      // 6. DELETE FROM
      else if (qUpper.startsWith("DELETE")) {
        // DELETE FROM table WHERE cond
        const deleteMatch = q.match(/DELETE\s+FROM\s+(\w+)(?:\s+WHERE\s+([\s\S]+))?/i);
        if (!deleteMatch) {
          throw new Error("DELETE FROM sintaksisi noto'g'ri!");
        }

        const tableName = deleteMatch[1].toLowerCase();
        const whereStr = deleteMatch[2];

        if (!currentDb[tableName]) {
          throw new Error(`'${tableName}' nomli jadval topilmadi!`);
        }

        const table = currentDb[tableName];
        const conditionFn = whereStr ? parseCondition(whereStr) : () => true;
        
        const originalCount = table.rows.length;
        table.rows = table.rows.filter(row => !conditionFn(row));
        const deletedCount = originalCount - table.rows.length;

        result = {
          columns: [{ name: "natija", type: "TEXT" }],
          rows: [{ natija: `DELETE ${deletedCount}` }]
        };
        message = `${deletedCount} ta qator muvaffaqiyatli o'chirildi.`;
      }
      // 7. DROP TABLE
      else if (qUpper.startsWith("DROP TABLE")) {
        const dropMatch = q.match(/DROP\s+TABLE\s+(\w+)/i);
        if (!dropMatch) {
          throw new Error("DROP TABLE sintaksisi noto'g'ri!");
        }
        const tableName = dropMatch[1].toLowerCase();

        if (!currentDb[tableName]) {
          throw new Error(`'${tableName}' nomli jadval mavjud emas!`);
        }

        delete currentDb[tableName];
        
        result = {
          columns: [{ name: "natija", type: "TEXT" }],
          rows: [{ natija: `DROP TABLE` }]
        };
        message = `Jadval '${tableName}' butunlay o'chirildi.`;
      } else {
        throw new Error("Noma'lum yoki qo'llab-quvvatlanmagan SQL buyrug'i. Iltimos faqat PostgreSQL darsligida ko'rsatilgan operatorlardan foydalaning!");
      }
    }
  } catch (error) {
    return {
      dbState: db, // Return original state on error (rollback)
      result: null,
      message: null,
      error: error.message
    };
  }

  return {
    dbState: currentDb,
    result: result,
    message: message,
    error: null
  };
}

// Check if user query results match expected query results
export function checkAnswers(dbState, userQuery, expectedQuery) {
  // Execute both on the SAME fresh copy of dbState to compare outputs fairly
  const expectedRes = executeSql(dbState, expectedQuery);
  const userRes = executeSql(dbState, userQuery);

  if (userRes.error) {
    return { isCorrect: false, error: userRes.error };
  }

  if (!expectedRes.result || !userRes.result) {
    // If one didn't produce result, but they both succeeded (e.g. DROP TABLE)
    // We check if the DB states match
    const expectedDbJson = JSON.stringify(expectedRes.dbState);
    const userDbJson = JSON.stringify(userRes.dbState);
    return { isCorrect: expectedDbJson === userDbJson, error: null };
  }

  // Compare results: columns and rows
  const userCols = userRes.result.columns.map(c => c.name.toLowerCase());
  const expCols = expectedRes.result.columns.map(c => c.name.toLowerCase());

  if (userCols.length !== expCols.length) {
    return { isCorrect: false, error: `Natija ustunlari soni mos kelmadi! Kutilgan: ${expCols.length}, Sizda: ${userCols.length}` };
  }

  const userRows = userRes.result.rows;
  const expRows = expectedRes.result.rows;

  if (userRows.length !== expRows.length) {
    return { isCorrect: false, error: `Natija qatorlari soni mos kelmadi! Kutilgan: ${expRows.length} ta, Sizda: ${userRows.length} ta` };
  }

  // Deep comparison of rows
  for (let i = 0; i < expRows.length; i++) {
    const eRow = expRows[i];
    const uRow = userRows[i];

    for (let j = 0; j < expCols.length; j++) {
      const eCol = expCols[j];
      const uCol = userCols[j];
      
      const eV = eRow[eCol];
      const uV = uRow[uCol];

      if (String(eV).trim() !== String(uV).trim()) {
        // Try converting both to float just in case
        const eNum = Number(eV);
        const uNum = Number(uV);
        if (isNaN(eNum) || isNaN(uNum) || eNum !== uNum) {
          return { isCorrect: false, error: `Natijadagi qiymatlar mos kelmadi! Qator: ${i+1}, Kutilgan: '${eV}', Sizda: '${uV}'` };
        }
      }
    }
  }

  return { isCorrect: true, error: null };
}
