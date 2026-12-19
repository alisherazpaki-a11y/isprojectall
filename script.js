const $ = (id) => document.getElementById(id);

function cleanLetters(value) {
  return value.toUpperCase().replace(/[^A-Z]/g, "");
}

function getKeyOrder(keyText) {
  const key = cleanLetters(keyText);
  if (!key) throw new Error("Please enter a keyword containing A–Z letters.");
  return [...key].map((letter, index) => ({ letter, index }))
    .sort((a, b) => a.letter.localeCompare(b.letter) || a.index - b.index)
    .map(item => item.index);
}

function makeGrid(text, columns) {
  const rows = Math.ceil(text.length / columns);
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: columns }, (_, c) => text[r * columns + c] || "")
  );
}

// ENCRYPTION: write row by row, then read columns in alphabetical key order.
function encrypt(plainText, keyText) {
  const text = cleanLetters(plainText);
  if (!text) throw new Error("Please enter plaintext containing letters A–Z.");
  const key = cleanLetters(keyText);
  const order = getKeyOrder(key);
  const grid = makeGrid(text, order.length);
  let cipher = "";

  order.forEach(col => {
    grid.forEach(row => {
      if (row[col]) cipher += row[col];
    });
  });

  return { result: cipher, grid, order, key, input: text };
}

// DECRYPTION: split ciphertext into the original column lengths, restore columns,
// then read the reconstructed grid row by row.
function decrypt(cipherText, keyText) {
  const cipher = cleanLetters(cipherText);
  if (!cipher) throw new Error("Please enter ciphertext containing letters A–Z.");

  const key = cleanLetters(keyText);
  const order = getKeyOrder(key);
  const columnCount = key.length;
  const rowCount = Math.ceil(cipher.length / columnCount);
  const fullRows = Math.floor(cipher.length / columnCount);
  const extraCells = cipher.length % columnCount;

  const grid = Array.from({ length: rowCount }, () => Array(columnCount).fill(""));
  let cursor = 0;

  order.forEach(columnIndex => {
    const columnLength = fullRows + (columnIndex < extraCells ? 1 : 0);
    for (let row = 0; row < columnLength; row++) {
      grid[row][columnIndex] = cipher[cursor++];
    }
  });

  const plain = grid.map(row => row.join("")).join("");
  return { result: plain, grid, order, key, input: cipher };
}

function renderGrid(grid, key, order, mode) {
  const host = $("gridArea");
  const ranks = order.map((position, rank) => ({ position, rank: rank + 1 }));
  let html = '<table class="cipher-grid"><thead><tr>';

  for (let col = 0; col < key.length; col++) {
    const rank = ranks.find(item => item.position === col).rank;
    html += `<th>${key[col]}<br><small>${rank}</small></th>`;
  }

  html += '</tr></thead><tbody>';
  grid.forEach(row => {
    html += '<tr>';
    row.forEach(cell => {
      html += `<td class="${cell ? 'read' : 'blank'}">${cell || '·'}</td>`;
    });
    html += '</tr>';
  });
  html += '</tbody></table>';
  html += `<div class="grid-order">${mode === "encrypt" ? "READ COLUMNS IN THIS ORDER" : "RESTORED GRID · READ ROW BY ROW"}: ${order.map(i => key[i]).join(" → ")}</div>`;
  host.innerHTML = html;
}

function showResult(result, mode) {
  $("output").textContent = result.result;
  $("output").dataset.result = result.result;
  $("messageBox").textContent = mode === "encrypt"
    ? `Encryption successful: ${result.input.length} letters arranged into ${result.key.length} columns.`
    : `Decryption successful: ${result.result.length} plaintext letters recovered.`;
  $("messageBox").style.color = "#9aabb2";
  renderGrid(result.grid, result.key, result.order, mode);
}

$("encryptBtn").addEventListener("click", () => {
  try {
    showResult(encrypt($("plainText").value, $("key").value), "encrypt");
  } catch (error) {
    $("messageBox").textContent = error.message;
    $("messageBox").style.color = "#ffb2a9";
  }
});

$("decryptBtn").addEventListener("click", () => {
  try {
    showResult(decrypt($("cipherText").value, $("key").value), "decrypt");
  } catch (error) {
    $("messageBox").textContent = error.message;
    $("messageBox").style.color = "#ffb2a9";
  }
});

$("sampleBtn").addEventListener("click", () => {
  $("plainText").value = "WE ARE DISCOVERED FLEE AT ONCE";
  $("cipherText").value = "";
  $("key").value = "ZEBRA";
  $("output").textContent = "Your result will appear here";
  $("messageBox").textContent = "Example loaded. Click Encrypt plaintext to create ciphertext.";
  $("gridArea").innerHTML = '<p class="empty-grid">Run encryption or decryption to generate the grid visualization.</p>';
});

$("clearBtn").addEventListener("click", () => {
  $("plainText").value = "";
  $("cipherText").value = "";
  $("output").textContent = "Your result will appear here";
  $("messageBox").textContent = "Fields cleared.";
  $("gridArea").innerHTML = '<p class="empty-grid">Run encryption or decryption to generate the grid visualization.</p>';
});

$("copyBtn").addEventListener("click", async () => {
  const value = $("output").textContent;
  if (!value || value === "Your result will appear here") {
    $("messageBox").textContent = "There is no result to copy yet.";
    return;
  }
  try {
    await navigator.clipboard.writeText(value);
    $("messageBox").textContent = "Result copied to clipboard.";
  } catch {
    $("messageBox").textContent = "Clipboard unavailable. Select and copy the result manually.";
  }
});
