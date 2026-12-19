# Single Columnar Transposition Cipher — Updated Website

## Run in VS Code
1. Extract this ZIP file.
2. Open the `Single_Columnar_Cipher_Project_v2` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

No Java, npm or build tools are required.

## Updated encryption and decryption controls
- Enter original text in **Plaintext — for encryption**.
- Enter the keyword, such as `ZEBRA`.
- Click **Encrypt plaintext**. The ciphertext appears in the result panel and is also placed in the grid visualization.
- To decrypt, paste ciphertext into **Ciphertext — for decryption**.
- Enter the same keyword and click **Decrypt ciphertext**.
- The recovered plaintext appears in the result panel.

The program removes spaces and punctuation and processes A–Z only. Decrypted output therefore contains letters only and does not restore original spacing.

## Algorithm
1. Clean the input to uppercase A–Z letters.
2. Write plaintext across rows under the keyword.
3. Sort keyword column positions alphabetically. Repeated key letters are ordered from left to right.
4. Read each column top to bottom in that order to create ciphertext.
5. For decryption, calculate each original column's length, restore the columns in key order, and read across rows.

## Security analysis
- **Limitations:** letter frequencies remain unchanged; short messages may be easier to analyze; no integrity or authentication is provided.
- **Attack concepts:** brute-force search of candidate column orders, frequency analysis using preserved letter counts, and known-plaintext analysis.
- **Countermeasures:** do not use this classical cipher for real data. Use established authenticated encryption such as AES-GCM through a trusted cryptographic library.
- **Applications:** classroom demonstrations, cryptography history, and puzzles; not modern production security.

## GitHub Pages deployment
1. Create a public GitHub repository, e.g. `single-columnar-cipher`.
2. Upload the four project files into the repository root.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.
5. After publishing, the URL will look like `https://YOUR-USERNAME.github.io/single-columnar-cipher/`.

## Viva questions
1. What is a transposition cipher? It changes character positions without replacing the characters.
2. What does the keyword do? It defines the order for reading columns.
3. Does the cipher change letter frequency? No, it only rearranges letters.
4. How does decryption work? It restores the column contents in key order, then reads rows.
5. What if a keyword has repeated letters? This program resolves ties from left to right.
6. Is it secure today? No, it is a classical educational cipher.
7. What should modern applications use? Trusted authenticated encryption such as AES-GCM.


## Updated design
The website uses a light ivory and lavender palette. The top hero banner no longer displays the 'Information Security Project' label.
