// export function encodeData(text) {
//   // const bytes = new TextEncoder().encode(text);
//   // return Array.from(bytes).map((b, i) => ({
//   //   index: i,
//   //   value: b,
//   //   norm: b / 255
//   // }));
//   // const base64 = btoa(unescape(encodeURIComponent(text)));
//   // return [...base64].map(c => c.charCodeAt(0));
    
//     // Convert string → UTF-8 bytes
//   const utf8Bytes = new TextEncoder().encode(text);

//   // Convert bytes → base64
//   const base64 = btoa(
//     String.fromCharCode(...utf8Bytes)
//   );

//   //const base64 = btoa(unescape(encodeURIComponent(text)));

//   return Array.from(base64).map((char, index) => {
//     const value = char.charCodeAt(0);
//     return {
//       index,
//       value,
//       norm: value / 255
//     };
//   });
// }

///////////////

// const BASE64_ALPHABET =
//   'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';

// export function encodeData(text) {
//   // UTF-8 → Base64
//   const utf8 = new TextEncoder().encode(text);
//   const base64 = btoa(String.fromCharCode(...utf8));

//   // Encode SYMBOL INDEX (0–64), not bytes
//   return [...base64].map((char, index) => ({
//     index,
//     value: BASE64_ALPHABET.indexOf(char),
//     norm: BASE64_ALPHABET.indexOf(char) / 64
//   }));
// }

/////////////

// export function encodeText(text){
//   // Encode string as bytes 0-255
//   return Array.from(new TextEncoder().encode(text));
// }


// // DataEncoder.ts
// export function encodeText(text) {
//   const bytes = new TextEncoder().encode(text); // Uint8Array 0-255
//   // Map bytes to normalized brightness (0-1)
//   return Array.from(bytes).map((b, i) => ({
//     index: i,
//     originalByte: b,      // keep full byte
//     brightness: b / 255,  // normalized for rendering
//     angle: i * 0.65       // example angle mapping
//   }));
// }

export function encodeData(text) {
  // Convert string → UTF-8 bytes (0-255)
  const bytes = new TextEncoder().encode(text);

  // Map each byte to normalized brightness and angle for animation
  return Array.from(bytes).map((b, i) => ({
    index: i,
    originalByte: b,          // full 0–255
    brightness: b / 255,      // normalized for rendering
    angle: i * 0.65           // example angular spacing
  }));
}

