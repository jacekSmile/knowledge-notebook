"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __toBinary = Uint8Array.fromBase64 || /* @__PURE__ */ (() => {
  var table = new Uint8Array(128);
  for (var i = 0; i < 64; i++) table[i < 26 ? i + 65 : i < 52 ? i + 71 : i < 62 ? i - 4 : i * 4 - 205] = i;
  return (base64) => {
    var n = base64.length, bytes = new Uint8Array((n - (base64[n - 1] == "=") - (base64[n - 2] == "=")) * 3 / 4 | 0);
    for (var i2 = 0, j = 0; i2 < n; ) {
      var c0 = table[base64.charCodeAt(i2++)], c1 = table[base64.charCodeAt(i2++)];
      var c2 = table[base64.charCodeAt(i2++)], c3 = table[base64.charCodeAt(i2++)];
      bytes[j++] = c0 << 2 | c1 >> 4;
      bytes[j++] = c1 << 4 | c2 >> 2;
      bytes[j++] = c2 << 6 | c3;
    }
    return bytes;
  };
})();

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => KnowledgeSyncPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian7 = require("obsidian");

// wasm-pkg/knowledge_sync_crypto.js
var ClientCryptoSession = class {
  __destroy_into_raw() {
    const ptr = this.__wbg_ptr;
    this.__wbg_ptr = 0;
    ClientCryptoSessionFinalization.unregister(this);
    return ptr;
  }
  free() {
    const ptr = this.__destroy_into_raw();
    wasm.__wbg_clientcryptosession_free(ptr, 0);
  }
  /**
   * @param {Uint8Array} ciphertext
   * @returns {Uint8Array}
   */
  decrypt(ciphertext) {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      const ptr0 = passArray8ToWasm0(ciphertext, wasm.__wbindgen_export2);
      const len0 = WASM_VECTOR_LEN;
      wasm.clientcryptosession_decrypt(retptr, this.__wbg_ptr, ptr0, len0);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
      var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
      if (r3) {
        throw takeObject(r2);
      }
      var v2 = getArrayU8FromWasm0(r0, r1).slice();
      wasm.__wbindgen_export3(r0, r1 * 1, 1);
      return v2;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
   * @param {Uint8Array} plaintext
   * @returns {Uint8Array}
   */
  encrypt(plaintext) {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      const ptr0 = passArray8ToWasm0(plaintext, wasm.__wbindgen_export2);
      const len0 = WASM_VECTOR_LEN;
      wasm.clientcryptosession_encrypt(retptr, this.__wbg_ptr, ptr0, len0);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
      var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
      if (r3) {
        throw takeObject(r2);
      }
      var v2 = getArrayU8FromWasm0(r0, r1).slice();
      wasm.__wbindgen_export3(r0, r1 * 1, 1);
      return v2;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
   * @param {string} client_bundle
   */
  constructor(client_bundle) {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      const ptr0 = passStringToWasm0(client_bundle, wasm.__wbindgen_export2, wasm.__wbindgen_export4);
      const len0 = WASM_VECTOR_LEN;
      wasm.clientcryptosession_new(retptr, ptr0, len0);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
      if (r2) {
        throw takeObject(r1);
      }
      this.__wbg_ptr = r0;
      ClientCryptoSessionFinalization.register(this, this.__wbg_ptr, this);
      return this;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
   * @param {Uint8Array} message
   * @returns {Uint8Array}
   */
  read_handshake(message) {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      const ptr0 = passArray8ToWasm0(message, wasm.__wbindgen_export2);
      const len0 = WASM_VECTOR_LEN;
      wasm.clientcryptosession_read_handshake(retptr, this.__wbg_ptr, ptr0, len0);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
      var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
      if (r3) {
        throw takeObject(r2);
      }
      var v2 = getArrayU8FromWasm0(r0, r1).slice();
      wasm.__wbindgen_export3(r0, r1 * 1, 1);
      return v2;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
   * @param {Uint8Array} payload
   * @returns {Uint8Array}
   */
  write_handshake(payload) {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      const ptr0 = passArray8ToWasm0(payload, wasm.__wbindgen_export2);
      const len0 = WASM_VECTOR_LEN;
      wasm.clientcryptosession_write_handshake(retptr, this.__wbg_ptr, ptr0, len0);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
      var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
      if (r3) {
        throw takeObject(r2);
      }
      var v2 = getArrayU8FromWasm0(r0, r1).slice();
      wasm.__wbindgen_export3(r0, r1 * 1, 1);
      return v2;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
};
if (Symbol.dispose) ClientCryptoSession.prototype[Symbol.dispose] = ClientCryptoSession.prototype.free;
function chunk_manifest_json(data, min_size, average_size, max_size) {
  let deferred3_0;
  let deferred3_1;
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_export2);
    const len0 = WASM_VECTOR_LEN;
    wasm.chunk_manifest_json(retptr, ptr0, len0, min_size, average_size, max_size);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
    var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
    var ptr2 = r0;
    var len2 = r1;
    if (r3) {
      ptr2 = 0;
      len2 = 0;
      throw takeObject(r2);
    }
    deferred3_0 = ptr2;
    deferred3_1 = len2;
    return getStringFromWasm0(ptr2, len2);
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
    wasm.__wbindgen_export3(deferred3_0, deferred3_1, 1);
  }
}
function create_client_bundle(server_public_key, repo_id, device_id, device_name, permissions_json) {
  let deferred7_0;
  let deferred7_1;
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    const ptr0 = passStringToWasm0(server_public_key, wasm.__wbindgen_export2, wasm.__wbindgen_export4);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(repo_id, wasm.__wbindgen_export2, wasm.__wbindgen_export4);
    const len1 = WASM_VECTOR_LEN;
    const ptr2 = passStringToWasm0(device_id, wasm.__wbindgen_export2, wasm.__wbindgen_export4);
    const len2 = WASM_VECTOR_LEN;
    const ptr3 = passStringToWasm0(device_name, wasm.__wbindgen_export2, wasm.__wbindgen_export4);
    const len3 = WASM_VECTOR_LEN;
    const ptr4 = passStringToWasm0(permissions_json, wasm.__wbindgen_export2, wasm.__wbindgen_export4);
    const len4 = WASM_VECTOR_LEN;
    wasm.create_client_bundle(retptr, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
    var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
    var ptr6 = r0;
    var len6 = r1;
    if (r3) {
      ptr6 = 0;
      len6 = 0;
      throw takeObject(r2);
    }
    deferred7_0 = ptr6;
    deferred7_1 = len6;
    return getStringFromWasm0(ptr6, len6);
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
    wasm.__wbindgen_export3(deferred7_0, deferred7_1, 1);
  }
}
function describe_client_bundle(encoded) {
  let deferred3_0;
  let deferred3_1;
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    const ptr0 = passStringToWasm0(encoded, wasm.__wbindgen_export2, wasm.__wbindgen_export4);
    const len0 = WASM_VECTOR_LEN;
    wasm.describe_client_bundle(retptr, ptr0, len0);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
    var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
    var ptr2 = r0;
    var len2 = r1;
    if (r3) {
      ptr2 = 0;
      len2 = 0;
      throw takeObject(r2);
    }
    deferred3_0 = ptr2;
    deferred3_1 = len2;
    return getStringFromWasm0(ptr2, len2);
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
    wasm.__wbindgen_export3(deferred3_0, deferred3_1, 1);
  }
}
function hash_bytes(data) {
  let deferred2_0;
  let deferred2_1;
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_export2);
    const len0 = WASM_VECTOR_LEN;
    wasm.hash_bytes(retptr, ptr0, len0);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    deferred2_0 = r0;
    deferred2_1 = r1;
    return getStringFromWasm0(r0, r1);
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
    wasm.__wbindgen_export3(deferred2_0, deferred2_1, 1);
  }
}
function __wbg_get_imports() {
  const import0 = {
    __proto__: null,
    __wbg_Error_92b29b0548f8b746: function(arg0, arg1) {
      const ret = Error(getStringFromWasm0(arg0, arg1));
      return addHeapObject(ret);
    },
    __wbg___wbindgen_throw_344f42d3211c4765: function(arg0, arg1) {
      throw new Error(getStringFromWasm0(arg0, arg1));
    },
    __wbg_getRandomValues_3f44b700395062e5: function() {
      return handleError(function(arg0, arg1) {
        globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
      }, arguments);
    },
    __wbindgen_object_drop_ref: function(arg0) {
      takeObject(arg0);
    }
  };
  return {
    __proto__: null,
    "./knowledge_sync_crypto_bg.js": import0
  };
}
var ClientCryptoSessionFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((ptr) => wasm.__wbg_clientcryptosession_free(ptr, 1));
function addHeapObject(obj) {
  if (heap_next === heap.length) heap.push(heap.length + 1);
  const idx = heap_next;
  heap_next = heap[idx];
  heap[idx] = obj;
  return idx;
}
function dropObject(idx) {
  if (idx < 1028) return;
  heap[idx] = heap_next;
  heap_next = idx;
}
function getArrayU8FromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}
var cachedDataViewMemory0 = null;
function getDataViewMemory0() {
  if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || cachedDataViewMemory0.buffer.detached === void 0 && cachedDataViewMemory0.buffer !== wasm.memory.buffer) {
    cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
  }
  return cachedDataViewMemory0;
}
function getStringFromWasm0(ptr, len) {
  return decodeText(ptr >>> 0, len);
}
var cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
  if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
    cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
  }
  return cachedUint8ArrayMemory0;
}
function getObject(idx) {
  return heap[idx];
}
function handleError(f, args) {
  try {
    return f.apply(this, args);
  } catch (e) {
    wasm.__wbindgen_export(addHeapObject(e));
  }
}
var heap = new Array(1024).fill(void 0);
heap.push(void 0, null, true, false);
var heap_next = heap.length;
function passArray8ToWasm0(arg, malloc) {
  const ptr = malloc(arg.length * 1, 1) >>> 0;
  getUint8ArrayMemory0().set(arg, ptr / 1);
  WASM_VECTOR_LEN = arg.length;
  return ptr;
}
function passStringToWasm0(arg, malloc, realloc) {
  if (realloc === void 0) {
    const buf = cachedTextEncoder.encode(arg);
    const ptr2 = malloc(buf.length, 1) >>> 0;
    getUint8ArrayMemory0().subarray(ptr2, ptr2 + buf.length).set(buf);
    WASM_VECTOR_LEN = buf.length;
    return ptr2;
  }
  let len = arg.length;
  let ptr = malloc(len, 1) >>> 0;
  const mem = getUint8ArrayMemory0();
  let offset = 0;
  for (; offset < len; offset++) {
    const code = arg.charCodeAt(offset);
    if (code > 127) break;
    mem[ptr + offset] = code;
  }
  if (offset !== len) {
    if (offset !== 0) {
      arg = arg.slice(offset);
    }
    ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
    const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
    const ret = cachedTextEncoder.encodeInto(arg, view);
    offset += ret.written;
    ptr = realloc(ptr, len, offset, 1) >>> 0;
  }
  WASM_VECTOR_LEN = offset;
  return ptr;
}
function takeObject(idx) {
  const ret = getObject(idx);
  dropObject(idx);
  return ret;
}
var cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
var MAX_SAFARI_DECODE_BYTES = 2146435072;
var numBytesDecoded = 0;
function decodeText(ptr, len) {
  numBytesDecoded += len;
  if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
    cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
    cachedTextDecoder.decode();
    numBytesDecoded = len;
  }
  return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}
var cachedTextEncoder = new TextEncoder();
if (!("encodeInto" in cachedTextEncoder)) {
  cachedTextEncoder.encodeInto = function(arg, view) {
    const buf = cachedTextEncoder.encode(arg);
    view.set(buf);
    return {
      read: arg.length,
      written: buf.length
    };
  };
}
var WASM_VECTOR_LEN = 0;
var wasmModule;
var wasmInstance;
var wasm;
function __wbg_finalize_init(instance, module2) {
  wasmInstance = instance;
  wasm = instance.exports;
  wasmModule = module2;
  cachedDataViewMemory0 = null;
  cachedUint8ArrayMemory0 = null;
  return wasm;
}
function initSync(module2) {
  if (wasm !== void 0) return wasm;
  if (module2 !== void 0) {
    if (Object.getPrototypeOf(module2) === Object.prototype) {
      ({ module: module2 } = module2);
    } else {
      console.warn("using deprecated parameters for `initSync()`; pass a single object instead");
    }
  }
  const imports = __wbg_get_imports();
  if (!(module2 instanceof WebAssembly.Module)) {
    module2 = new WebAssembly.Module(module2);
  }
  const instance = new WebAssembly.Instance(module2, imports);
  return __wbg_finalize_init(instance, module2);
}

// wasm-pkg/knowledge_sync_crypto_bg.wasm
var knowledge_sync_crypto_bg_default = __toBinary("AGFzbQEAAAABmgIfYAAAYAF/AGABfwF/YAJ/fwBgAn9/AX9gA39/fwBgA39/fwF/YAR/f39/AGAEf39/fwF/YAV/f39/fwBgBX9/f39/AX9gBn9/f39/fwBgBn9/f39/fwF/YAd/f39/f39/AGAHf39/f39/fwF/YAh/f39/f39/fwBgC39/f39/f39/f39/AGALf39/f39/f39/f38Bf2AMf39/f39/f39/f39/AGARf39/f39/f39/f39/f39/f38AYAl/f39/f39+fn4AYAR/f39+AGAFf39/fn8AYAd/f39+f39/AX9gBH9/fn8AYAl/f35/f39/f38AYAR/f35+AGAIf35/f39/f38Bf2AFf35+fn4AYAR/fH9/AX9gAnx/AX8CiAIEHS4va25vd2xlZGdlX3N5bmNfY3J5cHRvX2JnLmpzGl9fd2JpbmRnZW5fb2JqZWN0X2Ryb3BfcmVmAAEdLi9rbm93bGVkZ2Vfc3luY19jcnlwdG9fYmcuanMmX193YmdfZ2V0UmFuZG9tVmFsdWVzXzNmNDRiNzAwMzk1MDYyZTUAAx0uL2tub3dsZWRnZV9zeW5jX2NyeXB0b19iZy5qcydfX3diZ19fX3diaW5kZ2VuX3Rocm93XzM0NGY0MmQzMjExYzQ3NjUAAx0uL2tub3dsZWRnZV9zeW5jX2NyeXB0b19iZy5qcxxfX3diZ19FcnJvcl85MmIyOWIwNTQ4ZjhiNzQ2AAQD3wPdAwUFGgMHBxAJFgIDDwMFEwUDBQUFBQoLAgINDQsZHgMHCQYJAwMFCwUbBQQGBhcFBQQDCQQDBgcIHQkDBQMZAQIVCwYFGw0FBQEBBR0MAwMDBQUDDgEDFgUGBQ0DBQcDBAcEBgMWCAEBAwUNBgEFBgYBAgkEDQEEBQUDAgIFBQMDDBYWAwUFAwQHBQsVFgQEBgcUBQUDBQMDAg0NEhIHAg0WBQMSEggDBwcHBwsDCwcEAwQEBAoHCAYEBwQFBAQFBAQWFgQFBQsKBQ8FAgQEBgQCAgUHBwUGBQUHBQUEAwkLBAQFAgILChURCQkECwsLCwEBAQMECQkJCQQCBwcHAgQDBAIEBQEFAwQHHAEFAxYDBAQIBwEDBQQEBAQEBgYBAQYEAwMBBQQYBQkFBgYEBAEGAQMDBQUEBAQGBAQDBAQEBQUFBQQEAgQHAwQEBAMDAwEBBAQFBAQEBgQLCwoBGgQEAwgBAgMDBQEBAQMDAwMEBAQBAQEBAQEBAwEEAQMFBAMDAgUDAwYJBAQEBAQIAwMDAwMDAwMDBAEEBAQEBAQDBAQEBgUGBgMGAAYBAQYCBAQEAwQDBAQAAwAEBAQDAwMEBAYEBAQEBAQDAQMEAQEDAwECBAACAgICAgIAAAQHAXABigGKAQUDAQASBhkDfwFBgIDAAAt/AEG8q8QAC38AQeCrxAALB4EEFAZtZW1vcnkCAB5fX3diZ19jbGllbnRjcnlwdG9zZXNzaW9uX2ZyZWUAtAEQYmFzZTY0dXJsX2VuY29kZQCKAhNjaHVua19tYW5pZmVzdF9qc29uACobY2xpZW50Y3J5cHRvc2Vzc2lvbl9kZWNyeXB0AKsBG2NsaWVudGNyeXB0b3Nlc3Npb25fZW5jcnlwdACsARdjbGllbnRjcnlwdG9zZXNzaW9uX25ldwDmASJjbGllbnRjcnlwdG9zZXNzaW9uX3JlYWRfaGFuZHNoYWtlAK0BI2NsaWVudGNyeXB0b3Nlc3Npb25fd3JpdGVfaGFuZHNoYWtlAK4BFGNyZWF0ZV9jbGllbnRfYnVuZGxlAAoWZGVzY3JpYmVfY2xpZW50X2J1bmRsZQCNAQpoYXNoX2J5dGVzANYBHnJpbmdfY29yZV8wXzE3XzE0X19ibl9tdWxfbW9udACxAQ9fX2Fib3J0X2hhbmRsZXIDARVfX2luc3RhbmNlX3Rlcm1pbmF0ZWQDAhFfX3diaW5kZ2VuX2V4cG9ydACcAx9fX3diaW5kZ2VuX2FkZF90b19zdGFja19wb2ludGVyALIDEl9fd2JpbmRnZW5fZXhwb3J0MgDbAhJfX3diaW5kZ2VuX2V4cG9ydDMAhwMSX193YmluZGdlbl9leHBvcnQ0AOYCCY0CAQBBAQuJAY8DkAO+AY4D+QKeAsIC4wKxAskDoQP4Aq8CwAGnA7MD2QL6AssCygPLA8gDzAOaA5AClgGaArcDkgPZA98B3QGEA5MD6QGXApQD2wPaA+cC3gFdXqcBlQPdA9wDtQLMAS1JoAGXA9UCyQHCAR2oAZYD3gPUAsgBpQEenwGZA/ECLCD1AZgDSEH2AZsD9AL7Ap8CwwLkArIC2gL8As4C4AOdA9ACngPRAbMBnwPzArwBtQH4AccBoAPPAtoB9QKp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ACAFNgKMrURBACAJNgKErURBACAGNgKArURBAEGQrcQANgKcrURBAEGYrcQANgKkrURBAEGQrcQANgKYrURBAEGgrcQANgKsrURBAEGYrcQANgKgrURBAEGorcQANgK0rURBAEGgrcQANgKorURBAEGwrcQANgK8rURBAEGorcQANgKwrURBAEG4rcQANgLErURBAEGwrcQANgK4rURBAEHArcQANgLMrURBAEG4rcQANgLArURBAEHIrcQANgLUrURBAEHArcQANgLIrURBAEHQrcQANgLcrURBAEHIrcQANgLQrURBAEHQrcQANgLYrURBAEHYrcQANgLkrURBAEHYrcQANgLgrURBAEHgrcQANgLsrURBAEHgrcQANgLorURBAEHorcQANgL0rURBAEHorcQANgLwrURBAEHwrcQANgL8rURBAEHwrcQANgL4rURBAEH4rcQANgKErkRBAEH4rcQANgKArkRBAEGArsQANgKMrkRBAEGArsQANgKIrkRBAEGIrsQANgKUrkRBAEGIrsQANgKQrkRBAEGQrsQANgKcrkRBAEGYrsQANgKkrkRBAEGQrsQANgKYrkRBAEGgrsQANgKsrkRBAEGYrsQANgKgrkRBAEGorsQANgK0rkRBAEGgrsQANgKorkRBAEGwrsQANgK8rkRBAEGorsQANgKwrkRBAEG4rsQANgLErkRBAEGwrsQANgK4rkRBAEHArsQANgLMrkRBAEG4rsQANgLArkRBAEHIrsQANgLUrkRBAEHArsQANgLIrkRBAEHQrsQANgLcrkRBAEHIrsQANgLQrkRBAEHYrsQANgLkrkRBAEHQrsQANgLYrkRBAEHgrsQANgLsrkRBAEHYrsQANgLgrkRBAEHorsQANgL0rkRBAEHgrsQANgLorkRBAEHwrsQANgL8rkRBAEHorsQANgLwrkRBAEH4rsQANgKEr0RBAEHwrsQANgL4rkRBAEGAr8QANgKMr0RBAEH4rsQANgKAr0RBAEGIr8QANgKUr0RBAEGAr8QANgKIr0RBACAGQQ9qQXhxIgBBeGoiAjYCrK9EQQBBiK/EADYCkK9EQQAgBiAAayAJQVhqIgBqQQhqIgg2AqSvRCACIAhBAXI2AgQgBiAAakEoNgIEQQBBgICAATYCuK9EDAgLIAIgBk8NACAIIAJLDQAgACgCDCIIQQFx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AigCdEF/czYCdCACIAIoAnhBf3M2AnggAiACKAKAAUF/czYCgAEgAiACKAKEAUF/czYChAEgAiACKAKUAUF/czYClAEgAiACKAKYAUF/czYCmAEgAiACKAKgAUF/czYCoAEgAiACKAKkAUF/czYCpAEgAiACKAK0AUF/czYCtAEgAiACKAK4AUF/czYCuAEgAiACKALAAUF/czYCwAEgAiACKALEAUF/czYCxAEgAiACKALUAUF/czYC1AEgAiACKALYAUF/czYC2AEgAiACKALgAUF/czYC4AEgAiACKALkAUF/czYC5AEgAiACKAL0AUF/czYC9AEgAiACKAL4AUF/czYC+AEgAiACKAKAAkF/czYCgAIgAiACKAKEAkF/czYChAIgAiACKAKUAkF/czYClAIgAiACKAKYAkF/czYCmAIgAiACKAKgAkF/czYCoAIgAiACKAKkAkF/czYCpAIgAiACKAK0AkF/czYCtAIgAiACKAK4AkF/czYCuAIgAiACKALAAkF/czYCwAIgAiACKALEAkF/czYCxAIgAiACKALUAkF/czYC1AIgAiACKALYAkF/czYC2AIgAiACKALgAkF/czYC4AIgAiACKALkAkF/czYC5AIgAiACKAL0AkF/czYC9AIgAiACKAL4AkF/czYC+AIgAiACKAKAA0F/czYCgAMgAiACKAKEA0F/czYChAMgAiACKAKUA0F/czYClAMgAiACKAKYA0F/czYCmAMgAiACKAKgA0F/czYCoAMgAiACKAKkA0F/czYCpAMgAiACKAK0A0F/czYCtAMgAiACKAK4A0F/czYCuAMgAiACKALAA0F/czYCwAMgAiACKALEA0F/czYCxAMgAiACKALUA0F/czYC1AMgAiACKALYA0F/czYC2AMgACACQeAD/AoAACACQeADaiQADwsgAkH4ACAEEIkBIAFB4ABqIgcQWCAHIAcoAgBBf3M2AgAgAUHkAGoiByAHKAIAQX9zNgIAIAFB9ABqIgcgBygCAEF/czYCACABQfgAaiIBIAEoAgBBf3M2AgAgAkH4ACAEQQhqIgRBEEEGEDYgA0HAAGohAyAGQcQAaiEGDAALC8kZAhV/EH4jAEGwBWsiAyQAIAMgACkCACIYNwMIIAMgACkCCCIZNwMQIAMgACkCIDcDKCADIAApAhg3AyAgAyAAKQIQNwMYIAMgGKcgACgCKGo2AgggAyAZpyAAKAIwajYCECADIAMoAgwgACgCLGo2AgwgAyADKAIUIAAoAjRqNgIUIAMgAygCGCAAKAI4ajYCGCADIAMoAhwgACgCPGo2AhwgAyADKAIgIAAoAkBqNgIgIAMgAygCJCAAKAJEajYCJCADIAMoAiggACgCSGo2AiggAyADKAIsIAAoAkxqNgIsIANBMGogACAAQShqEIgBIAMgASkCACIYNwNYIAMgASkCCCIZNwNgIAMgASkCIDcDeCADIAEpAhg3A3AgAyABKQIQNwNoIAMgGKcgASgCKGo2AlggAyAZpyABKAIwajYCYCADIAMoAlwgASgCLGo2AlwgAyADKAJkIAEoAjRqNgJkIAMgAygCaCABKAI4ajYCaCADIAMoAmwgASgCPGo2AmwgAyADKAJwIAEoAkBqNgJwIAMgAygCdCABKAJEajYCdCADIAMoAnggASgCSGo2AnggAyADKAJ8IAEoAkxqNgJ8IANBgAFqIAEgAUEoahCIASADQeAEaiADQQhqEFMgAyADKQOYBSADKQOQBSADKQOIBSADKQOABSIYQhqIfCIZQhmIfCIaQhqIfCIbQhmIIAMpA6AFfCIcQhqIIAMpA6gFfCIdQhmIQhN+IAMpA+AEIh5C////H4N8Ih+nQf///x9xIgQ2AqgBIAMgH0IaiCADKQPoBCAeQhqIfCIeQv///w+DfCIfPgKsASADIAMpA/gEIAMpA/AEIB5CGYh8Ih5CGoh8IiBCGYggGEL///8fg3wiGKdB////H3EiBTYCuAEgAyAYQhqIIBlC////D4N8Ihg+ArwBIAMgIKdB////D3EiBjYCtAEgAyAdp0H///8PcSIHNgLMASADIB6nQf///x9xIgg2ArABIAMgHKdB////H3EiCTYCyAEgAyAbp0H///8PcSIKNgLEASADIBqnQf///x9xIgs2AsABIANB4ARqIANBMGoQUyADKQOIBSEZIAMgAykD+AQgAykD8AQgAykD6AQgAykD4AQiGkIaiHwiG0IZiHwiHEIaiHwiHUIZiCADKQOABSIeQv///x+DfCIgp0H///8fcSIMNgLgASADIAMpA5AFIBkgHkIaiHwiGUIZiHwiHqdB////H3EiDTYC6AEgAyAgQhqIIBlC////D4N8IhmnIg42AuQBIAMgAykDmAUgHkIaiHwiHkIZiCADKQOgBXwiIEIaiCADKQOoBXwiIUIZiEITfiAaQv///x+DfCIaQhqIIBtC////D4N8IhunIg82AtQBIAMgGqdB////H3EiEDYC0AEgAyAdp0H///8PcSIRNgLcASADICGnQf///w9xIhI2AvQBIAMgHKdB////H3EiEzYC2AEgAyAgp0H///8fcSIUNgLwASADIB6nQf///w9xIhU2AuwBIAMgGCAZfSAFIAxrQfD///8Daq0iGEIaiHxC8P///wF8IhlCGYggCyANa0Hw////A2qtfCIap0H///8fcTYCkAIgAyAaQhqIIAogFWtB8P///wFqrXwiGqdB////D3E2ApQCIAMgGkIZiCAJIBRrQfD///8Daq18IhqnQf///x9xNgKYAiADIB8gG30gBCAQa0HQ/f//A2qtIhtCGoh8QvD///8BfCIcQhmIIAggE2tB8P///wNqrXwiHadB////H3E2AoACIAMgGkIaiCAHIBJrQfD///8Baq18IhqnQf///w9xNgKcAiADIB1CGoggBiARa0Hw////AWqtfCIdp0H///8PcTYChAIgAyAdQhmIIBhC////H4N8IhhCGoggGUL///8Pg3w+AowCIAMgGKdB////H3E2AogCIAMgGkIZiEITfiAbQv///x+DfCIYQhqIIBxC////D4N8PgL8ASADIBinQf///x9xNgL4ASADQaACaiADQQhqIANBgAFqECsgA0HIAmogA0EwaiADQdgAahArIAMgAykCoAIiGDcD8AIgAyADKQKoAiIZNwP4AiADIAMpAsACNwOQAyADIAMpArgCNwOIAyADIAMpArACNwOAAyADIBinIAMoAsgCIgRqNgLwAiADIBmnIAMoAtACIgVqNgL4AiADIAMoAvQCIAMoAswCIgZqNgL0AiADIAMoAvwCIAMoAtQCIgdqNgL8AiADIAMoAoADIAMoAtgCIghqNgKAAyADIAMoAoQDIAMoAtwCIglqNgKEAyADIAMoAogDIAMoAuACIgpqNgKIAyADIAMoAowDIAMoAuQCIgtqNgKMAyADIAMoApADIAMoAugCIhZqNgKQAyADIAMoApQDIAMoAuwCIhdqNgKUAyADIAMoArACIAhrQfD///8Daq0iGEIaiCADKAK0AiAJa0Hw////AWqtfCIZQhmIIAMoArgCIAprQfD///8Daq18IhqnQf///x9xNgKwAyADIAMoAqACIARrQdD9//8Daq0iG0IaiCADKAKkAiAGa0Hw////AWqtfCIcQhmIIAMoAqgCIAVrQfD///8Daq18Ih2nQf///x9xNgKgAyADIBpCGoggAygCvAIgC2tB8P///wFqrXwiGqdB////D3E2ArQDIAMgHUIaiCADKAKsAiAHa0Hw////AWqtfCIdp0H///8PcTYCpAMgAyAaQhmIIAMoAsACIBZrQfD///8Daq18IhqnQf///x9xNgK4AyADIB1CGYggGEL///8fg3wiGEIaiCAZQv///w+DfD4CrAMgAyAYp0H///8fcTYCqAMgAyAaQhqIIAMoAsQCIBdrQfD///8Baq18IhinQf///w9xNgK8AyADIBhCGYhCE34gG0L///8fg3wiGEIaiCAcQv///w+DfD4CnAMgAyAYp0H///8fcTYCmAMgA0HgBGogA0HwAmoQUyADKQP4BCEaIAMpA/AEIRsgAykD6AQhHCADKQPgBCEYIAMpA6gFIR0gAykDoAUhHiADKQOYBSEfIAMpA5AFISAgAykDiAUhISADKQOABSEZIANB4ARqIANBmANqEFMgAyADKQOQBSADKQOIBSADKQOABSIiQhqIfCIjQhmIfCIkp0H///8fcTYC2AMgAyADKQPwBCADKQPoBCADKQPgBCIlQhqIfCImQhmIfCInp0H///8fcTYCyAMgAyADKQOYBSAkQhqIfCIkp0H///8PcTYC3AMgAyADKQP4BCAnQhqIfCInp0H///8PcTYCzAMgAyAkQhmIIAMpA6AFfCIkp0H///8fcTYC4AMgAyAnQhmIICJC////H4N8IiJCGoggI0L///8Pg3w+AtQDIAMgIqdB////H3E2AtADIAMgJEIaiCADKQOoBXwiIqdB////D3E2AuQDIAMgIkIZiEITfiAlQv///x+DfCIiQhqIICZC////D4N8PgLEAyADICKnQf///x9xNgLAAyADQeAEakHkxMAAIANB+AFqECsgA0HoA2ogA0GoAWogA0HQAWoQKyADIAMoAuAEIBBqNgLgBCADIAMoAuQEIA9qNgLkBCADIAMoAugEIBNqNgLoBCADIAMoAuwEIBFqNgLsBCADIAMoAvAEIAxqNgLwBCADIAMoAvQEIA5qNgL0BCADIAMoAvgEIA1qNgL4BCADIAMoAvwEIBVqNgL8BCADIAMoAoAFIBRqNgKABSADIAMoAoQFIBJqNgKEBSADQZAEaiADQfgBaiADQeAEahArIANBuARqIAIgA0HAA2oQKyAAIAMpAogENwIgIAAgAykCgAQ3AhggACADKQL4AzcCECAAIAMpAvADNwIIIAAgAykC6AM3AgAgACADKQKQBDcCKCAAIAMpApgENwIwIAAgAykCoAQ3AjggACADKQKoBDcCQCAAIAMpArAENwJIIAEgHSAeIB8gICAhIBlCGoh8IiFCGYh8IiBCGoh8Ih9CGYh8Ih5CGoh8Ih2nQf///w9xNgIkIAEgHqdB////H3E2AiAgASAfp0H///8PcTYCHCABICCnQf///x9xNgIYIAEgGiAbIBwgGEIaiHwiHEIZiHwiG0IaiHwiGkIZiCAZQv///x+DfCIZQhqIICFC////D4N8PgIUIAEgGadB////H3E2AhAgASAap0H///8PcTYCDCABIBunQf///x9xNgIIIAEgHUIZiEITfiAYQv///x+DfCIYQhqIIBxC////D4N8PgIEIAEgGKdB////H3E2AgAgASADKQK4BDcCKCABIAMpAsAENwIwIAEgAykCyAQ3AjggASADKQLQBDcCQCABIAMpAtgENwJIIANBsAVqJAALsxgBEn8jAEGwA2siESQAAkACQAJAAkACQAJAIAYtAAgiEkEBRw0AIActAAhBAXFFDQAgBigCACITIAYoAgQiFCgCEBECACAHKAIAIAcoAgQoAhARAgBHDQELIAktAAAhFQJAIBJFDQAgFUEBcUUNACAGKAIAIhMgBigCBCIUKAIQEQIAQThLDQELIAotAAAhFiASRQ0BIBZBAXFFDQEgBigCACITIAYoAgQiFCgCEBECAEE4TQ0BCyAAQYCAgIB4NgIAIABBATsBBCAQKAIAIRICQCAQKAIEIgYoAgAiAEUNACASIAARAQALAkAgBigCBCIARQ0AIBIgACAGKAIIEKgDCyAQKAIYIRICQCAQKAIcIgYoAgAiAEUNACASIAARAQALAkAgBigCBCIARQ0AIBIgACAGKAIIEKgDCwJAIAwoAgAiBkUNACAMKAIEIAZBARCoAwsCQCAMKAIMIgZFDQAgDCgCECAGQQF0QQEQqAMLIAcoAgAhBgJAIAcoAgQiBygCACISRQ0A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IABBgICAgHg2AgAgAEGBDDsBBCAGKAIAIgBFDQsgCCAAEQEADAsLIABBgICAgHg2AgAgAEGBCDsBBAJAIAooAgAiAEUNACAJIAARAQALIAooAgQiAEUNCSAJIAAgCigCCBCoAwwJCyAAQYCAgIB4NgIAIABBgQg7AQQCQCANKAIAIgBFDQAgDCAAEQEAC0EBIQAgDSgCBCICRQ0HDAYLIABBgICAgHg2AgAgAEGBCjsBBAJAIAsoAgAiAEUNACAOIAARAQALQQEhACALKAIEIgJFDQQMAwsgAEGAgICAeDYCACAAQYEKOwEEIA8gEBDpAgsCQCALKAIAIgBFDQAgDiAAEQEACyAHRSEAIAsoAgQiAg0BDAILAkACQCABKAIoIhMNAEEAIRMMAQsgDCATIAEoAiwgDSgCGBEFAEEBIRMLIAMgEzoAUCADIA02AkwgAyAMNgJIAkAgASgCMCINRQ0AIA4gDSABKAI0IAsoAhgRBQALIANBADoAXCADIAs2AlggAyAONgJUIANCADcDkAEgA0IANwOIASADQgA3A4ABIANCADcDeCADQgA3A3AgA0IANwNoIANCADcDYAJAAkACQCABKAI4IgxFDQAgASgCPCINQTlJDQFBACANQThBzLrAABC5AQALIANBADoA0AEgA0IANwPIASADQgA3A8ABIANCADcDuAEgA0IANwOwASADQgA3A6gBIANCADcDoAEgA0IANwOYAQwBCwJAIA1FDQAgA0HgAGogDCAN/AoAAAsgA0EBOgCYASADIAMpA5ABNwDJASADIAMpA4gBNwDBASADIAMpA4ABNwC5ASADIAMpA3g3ALEBIAMgAykDcDcAqQEgAyADKQNoNwChASADIAMpA2A3AJkBCyADQQA6AJACIANCADcDiAIgA0IANwOAAiADQgA3A/gBIANCADcD8AEgA0IANwPoASADQgA3A+ABIANCADcD2AEgA0EAOgC/BCADQQA6AJ4EIANBADoA/QMgA0EAOgDcAyADQQA6ALsDIANBADoAmgMgA0EAOgD5AiADQQA6ANgCIANBADoAtwIgA0EAOgCWAgJAIAEoAkAiDUUNACADQQE6AJYCIAMgDSkAADcAlwIgAyANKQAINwCfAiADIA0pABA3AKcCIAMgDSkAGDcArwILAkAgASgCRCINRQ0AIANBAToAtwIgAyANKQAANwC4AiADIA0pAAg3AMACIAMgDSkAEDcAyAIgAyANKQAYNwDQAgsCQCABKAJIIg1FDQAgA0EBOgDYAiADIA0pAAA3ANkCIAMgDSkACDcA4QIgAyANKQAQNwDpAiADIA0pABg3APECCwJAIAEoAkwiDUUNACADQQE6APkCIAMgDSkAADcA+gIgAyANKQAINwCCAyADIA0pABA3AIoDIAMgDSkAGDcAkgMLAkAgASgCUCINRQ0AIANBAToAmgMgAyANKQAANwCbAyADIA0pAAg3AKMDIAMgDSkAEDcAqwMgAyANKQAYNwCzAwsCQCABKAJUIg1FDQAgA0EBOgC7AyADIA0pAAA3ALwDIAMgDSkACDcAxAMgAyANKQAQNwDMAyADIA0pABg3ANQDCwJAIAEoAlgiDUUNACADQQE6ANwDIAMgDSkAADcA3QMgAyANKQAINwDlAyADIA0pABA3AO0DIAMgDSkAGDcA9QMLAkAgASgCXCINRQ0AIANBAToA/QMgAyANKQAANwD+AyADIA0pAAg3AIYEIAMgDSkAEDcAjgQgAyANKQAYNwCWBAsCQCABKAJgIg1FDQAgA0EBOgCeBCADIA0pAAA3AJ8EIAMgDSkACDcApwQgAyANKQAQNwCvBCADIA0pABg3ALcECwJAIAEoAmQiDUUNACADQQE6AL8EIAMgDSkAADcAwAQgAyANKQAINwDIBCADIA0pABA3ANAEIAMgDSkAGDcA2AQLIANBADoA2AogA0IANwPQCiADIAY2AswKIAMgCDYCyAogASgCMCEIIAMgASkCGDcD+AogAyABKQIQNwPwCiADIAEpAgg3A+gKIAMgASkCADcD4AogASgCaCEGIAEoAmwhDSADQQA6AKgLIANCADcDoAsgAyARNgKcCyADIAc2ApgLIANBADoAkAsgA0IANwOICyADIBA2AoQLIAMgDzYCgAsgA0HgBGogBSAEIANByApqIAkgCiADQcgAaiADQdQAaiAIQQBHIANBmAFqIANB2AFqIAIgA0HgCmogA0GWAmogBkEBIAYbIA1BACAGGyADQYALahASIAMtAOUEIQQgAy0A5AQhAgJAIAMoAuAEIgVBgICAgHhGDQAgAEEGaiADQeAEakEGckHiBfwKAAAgASgCICABKAIkEOoCIAAgBDoABSAAIAI6AAQgACAFNgIADAoLIAAgBDoABSAAIAI6AAQgAEGAgICAeDYCAAwICyAOIAIgCygCCBCoAwsCQCANKAIAIgJFDQAgDCACEQEACyANKAIEIgJFDQELIAwgAiANKAIIEKgDCwJAIAooAgAiAkUNACAJIAIRAQALAkAgCigCBCICRQ0AIAkgAiAKKAIIEKgDIABFDQMMAQsgAEUNAgsgBigCACIARQ0AIAggABEBAAsgBigCBCIARQ0AIAggACAGKAIIEKgDCyAEKAIAIgBFDQAgBSAAEQEACwJAIAQoAgQiAEUNACAFIAAgBCgCCBCoAwsCQCABKAIAIgBFDQAgASgCBCAAQQEQqAMLIAEoAgwiAEUNACABKAIQIABBAXRBARCoAwsgASgCICEAAkAgASgCJCIBKAIAIgRFDQAgACAEEQEACyABKAIEIgRFDQAgACAEIAEoAggQqAMLIANBsAtqJAALgRQCGH8qfiMAQYABayICJAAgAkEwaiABEFMgAikDeCEaIAIpA3AhGyACKQNoIRwgAikDYCEdIAIpA1ghHiACKQNIIR8gAikDQCEgIAIpAzghISACKQMwISIgAikDUCEjIAJBMGogAUEoahBTIAIpA3ghJCACKQNwISUgAikDaCEmIAIpA2AhJyACKQNYISggAikDSCEpIAIpA0AhKiACKQM4ISsgAikDMCEsIAIpA1AhLSACQTBqIAFB0ABqEFMgAikDeCEuIAIpA3AhLyACKQNoITAgAikDYCExIAIpA0ghMiACKQNAITMgAikDMCE0IAIpAzghNSACKQNQITYgAikDWCE3IAIgASkCACI4NwMIIAIgASkCCCI5NwMQIAIgASkCIDcDKCACIAEpAhg3AyAgAiABKQIQNwMYIAIgOKcgASgCKGo2AgggAiA5pyABKAIwajYCECACIAIoAgwgASgCLGo2AgwgAiACKAIUIAEoAjRqNgIUIAIgAigCGCABKAI4ajYCGCACIAIoAhwgASgCPGo2AhwgAiACKAIgIAEoAkBqNgIgIAIgAigCJCABKAJEajYCJCACIAIoAiggASgCSGo2AiggAiACKAIsIAEoAkxqNgIsIAJBMGogAkEIahBTIAIpA3ghOiACKQNwITsgAikDaCE8IAIpA2AhPSACKQNYIT4gAikDSCE/IAIpA0AhQCACKQM4IUEgAikDMCE4IAIpA1AhOSAAICkgKiArICxCGoh8IitCGYh8IipCGoh8IilCGYggLUL///8fg3wiQkIaiCAoIC1CGoh8Ii1C////D4N8IiggHyAgICEgIkIaiHwiIUIZiHwiIEIaiHwiH0IZiCAjQv///x+DfCJDQhqIIB4gI0IaiHwiI0L///8Pg3wiHn0gQqdB////H3EiASBDp0H///8fcSIDa0Hw////A2qtIkJCGoh8QvD///8BfCJDQhmIICcgLUIZiHwiLadB////H3EiBCAdICNCGYh8IiOnQf///x9xIgVrQfD///8Daq18Ih1CGoggJiAtQhqIfCItp0H///8PcSIGIBwgI0IaiHwiI6dB////D3EiB2tB8P///wFqrXwiHEIZiCAlIC1CGYh8Ii2nQf///x9xIgggGyAjQhmIfCIjp0H///8fcSIJa0Hw////A2qtfCIbQhqIICQgLUIaiHwiLadB////D3EiCiAaICNCGoh8IiOnQf///w9xIgtrQfD///8Baq18IhqnQf///w9xIgw2AnQgACAbp0H///8fcSINNgJwIAAgHKdB////D3EiDjYCbCAAIB2nQf///x9xIg82AmggACAtQhmIQhN+ICxC////H4N8IixCGoggK0L///8Pg3wiLSAjQhmIQhN+ICJC////H4N8IiJCGoggIUL///8Pg3wiI30gLKdB////H3EiECAip0H///8fcSIRa0HQ/f//A2qtIiJCGoh8QvD///8BfCIsQhmIICqnQf///x9xIhIgIKdB////H3EiE2tB8P///wNqrXwiG0IaiCApp0H///8PcSIUIB+nQf///w9xIhVrQfD///8Baq18IhxCGYggQkL///8fg3wiHUIaiCBDQv///w+DfCIfPgJkIAAgHadB////H3EiFjYCYCAAIBynQf///w9xIhc2AlwgACAbp0H///8fcSIYNgJYIAAgGkIZiEITfiAiQv///x+DfCIiQhqIICxC////D4N8Iiw+AlQgACAip0H///8fcSIZNgJQIAAgCiALaiIKNgJMIAAgCCAJaiIINgJIIAAgBiAHaiIGNgJEIAAgBCAFaiIENgJAIAAgKKcgHqdqIgU2AjwgACABIANqIgE2AjggACAUIBVqIgM2AjQgACASIBNqIgc2AjAgACAtpyAjp2oiCTYCLCAAIBAgEWoiCzYCKCAAIDdCAYYgNkIBhiIiQhqIfCIjQv///w+DIDVCAYYgNEIBhiItQhqIfCIaQhmIIDNCAYZ8IhtCGoggMkIBhnwiHEIZiCAiQv7//x+DfCIiQhqIfCAffSAip0H///8fcSAWa0Hw////A2qtIiJCGoh8QvD///8BfCIdQhmIICNCGYggMUIBhnwiI6dB////H3EgD2tB8P///wNqrXwiHqdB////H3E2ApABIAAgGkL///8PgyAsfSAjQhqIIDBCAYZ8IiNCGYggL0IBhnwiLEIaiCAuQgGGfCIaQhmIQhN+IC1C/v//H4N8Ii1CGoh8IC2nQf///x9xIBlrQdD9//8Daq0iLUIaiHxC8P///wF8Ih9CGYggG6dB////H3EgGGtB8P///wNqrXwiG6dB////H3E2AoABIAAgHkIaiCAjp0H///8PcSAOa0Hw////AWqtfCIjp0H///8PcTYClAEgACAbQhqIIBynQf///w9xIBdrQfD///8Baq18IhunQf///w9xNgKEASAAICNCGYggLKdB////H3EgDWtB8P///wNqrXwiI6dB////H3E2ApgBIAAgG0IZiCAiQv///x+DfCIiQhqIIB1C////D4N8PgKMASAAICKnQf///x9xNgKIASAAICNCGoggGqdB////D3EgDGtB8P///wFqrXwiIqdB////D3E2ApwBIAAgIkIZiEITfiAtQv///x+DfCIiQhqIIB9C////D4N8PgJ8IAAgIqdB////H3E2AnggACA/IEAgQSA4QhqIfCIiQhmIfCIjQhqIfCIsQhmIIDlC////H4N8Ii2nQf///x9xIAFrQfD///8Daq0iGkIaiCAtQhqIID4gOUIaiHwiLUL///8Pg3ynIAVrQfD///8Baq18IjlCGYggPSAtQhmIfCItp0H///8fcSAEa0Hw////A2qtfCIbp0H///8fcTYCGCAAIBtCGoggPCAtQhqIfCItp0H///8PcSAGa0Hw////AWqtfCIbp0H///8PcTYCHCAAIBtCGYggOyAtQhmIfCItp0H///8fcSAIa0Hw////A2qtfCIbp0H///8fcTYCICAAIDogLUIaiHwiLUIZiEITfiA4Qv///x+DfCI4p0H///8fcSALa0HQ/f//A2qtIhxCGoggOEIaiCAiQv///w+DfKcgCWtB8P///wFqrXwiIkIZiCAjp0H///8fcSAHa0Hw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NgK8ASADICQgIXM2ArgBIAMgIiAfczYCtAEgAyAgIB1zNgKwASADIB4gG3M2AqwBIAMgHCAZczYCqAEgAyAaIBdzNgKkASADIBggFXM2AqABIAMgFiATczYCnAEgAyAUIBFzNgKYASADIBIgD3M2ApQBIAMgECANczYCkAEgAyAOIAtzNgKMASADIAwgCXM2AogBIAMgCiAHczYChAEgAyABIAVzNgKAASADQTBqIANBgAFqIANBCGoQESADIAI6ANcBIAMoAtwCIQEgAiEFDAALCyAFEIYDIQEgAygCgAEhAiADKAIwIQUgAygChAEhBiADKAI0IQcgAygCiAEhCCADKAI4IQkgAygCjAEhCiADKAI8IQsgAygCkAEhDCADKAJAIQ0gAygClAEhDiADKAJEIQ8gAygCmAEhECADKAJIIREgAygCnAEhEiADKAJMIRMgAygCoAEhFCADKAJQIRUgAygCpAEhFiADKAJUIRcgAygCqAEhGCADKAJYIRkgAygCrAEhGiADKAJcIRsgAygCsAEhHCADKAJgIR0gAygCtAEhHiADKAJkIR8gAygCuAEhICADKAJoISEgAygCvAEhIiADKAJsISMgAygCwAEhJCADKAJwISUgAygCxAEhJiADKAJ0IScgAygCyAEhKCADKAJ4ISkgAyADKALMASIqIAMoAnwiK3NBACABQf8BcWsiAXEiLCArczYCfCADICkgKCApcyABcSIrczYCeCADICcgJiAncyABcSIpczYCdCADICUgJCAlcyABcSInczYCcCADICMgIiAjcyABcSIlczYCbCADICEgICAhcyABcSIjczYCaCADIB8gHiAfcyABcSIhczYCZCADIB0gHCAdcyABcSIfczYCYCADIBsgGiAbcyABcSIdczYCXCADIBkgGCAZcyABcSIbczYCWCADIBcgFiAXcyABcSIZczYCVCADIBUgFCAVcyABcSIXczYCUCADIBMgEiATcyABcSIVczYCTCADIBEgECARcyABcSITczYCSCADIA8gDiAPcyABcSIRczYCRCADIA0gDCANcyABcSIPczYCQCADIAsgCiALcyABcSINczYCPCADIAkgCCAJcyABcSILczYCOCADIAcgBiAHcyABcSIJczYCNCADIAUgAiAFcyABcSIBczYCMCADICwgKnM2AswBIAMgKyAoczYCyAEgAyApICZzNgLEASADICcgJHM2AsABIAMgJSAiczYCvAEgAyAjICBzNgK4ASADICEgHnM2ArQBIAMgHyAcczYCsAEgAyAdIBpzNgKsASADIBsgGHM2AqgBIAMgGSAWczYCpAEgAyAXIBRzNgKgASADIBUgEnM2ApwBIAMgEyAQczYCmAEgAyARIA5zNgKUASADIA8gDHM2ApABIAMgDSAKczYCjAEgAyALIAhzNgKIASADIAkgBnM2AoQBIAMgASACczYCgAEgA0EAOgDXASADIANB1wFqNgLQAiADQdACaiEBIANB1wFqEM4DIANB0AJqIAQQKCADIAMpAvACNwOgAiADIAMpAugCNwOYAiADIAMpAuACNwOQAiADIAMpAtgCNwOIAiADIAMpAtACNwOAAiADIAMpApgDNwPIAiADIAMpApADNwPAAiADIAMpAogDNwO4AiADIAMpAoADNwOwAiADIAMpAvgCNwOoAiADQdACaiADQYACakEFEFUgA0HYAWogA0HQAmogA0GoAmoQKyADQdACaiADQTBqIANB2AFqECsgACADQdACahBAIANBoANqJAAPCyAGQSBBjMXAABC4AgALhhABKH8jAEHQAWsiAyQAIAAoAjAiBEF/cyEFAkACQAJAAkAgAC0AgAEiBkUNAAJAIAJBwAAgBmsiB0H/AXEiCE0NACACIAhrQT9qQQZ2IAVLDQILAkAgAiAHSQ0AIAdBA3EhCUEAIQgCQAJAIAZBP3NBA0kNACAAIAZqIQogB0H8AHEhC0EAIQgDQCABIAhqIgUgCiAIaiIMQcAAai0AACAFLQAAczoAACAFQQFqIg0gDEHBAGotAAAgDS0AAHM6AAAgBUECaiINIAxBwgBqLQAAIA0tAABzOgAAIAVBA2oiBSAMQcMAai0AACAFLQAAczoAACALIAhBBGoiCEcNAAsgCUUNAQsgASAIaiEFIAggBmogAGpBwABqIQgDQCAFIAgtAAAgBS0AAHM6AAAgBUEBaiEFIAhBAWohCCAJQX9qIgkNAAsLIAIgB2shAiABIAdqIQEMAwsCQCACRQ0AIAJBA3EhCUEAIQgCQCACQQRJDQAgACAGaiEKIAJB/P///wdxIQtBACEIA0AgASAIaiIFIAogCGoiDEHAAGotAAAgBS0AAHM6AAAgBUEBaiINIAxBwQBqLQAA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ByAFGyAEaiIFQX9qIQQCQCABQQVqQRVJDQAgAy0AASEFIANBLjoAASADIAU6AAAgAyAEaiAEQQFLaiIDIAFBA3RB4InDAGopAwAiCT4AACADQQRqIAlCIIg8AAAgAyAJQjCIp2ohAQwBCwJAAkAgBUF+aiABTA0AIANBAWohBiABQX9KDQEgA0EBIAFrIgFqIQUCQCAERQ0AIAUgBiAE/AoAAAsCQCABRQ0AIANBMCAB/AsACyADQS46AAEgBSAEaiEBDAILAkAgBEUNACADIANBAWogBPwKAAALAkAgAUEDaiIFIARrIgZFDQAgAyAEakEwIAb8CwALIAMgAWpBAWpBLjoAACADIAVqIQEMAQsCQCABQQFqIgFFDQAgAyAGIAH8CgAACyADIAFqQS46AAAgAyAFaiEBCyACQbABaiQAIAELxQ0CTH8BfiMAQcAAayICJAAgASgCCCIDQQFxIQQgASgCBCEFIAEoAgAhBiAAKAIAIQcCQCADQQF2IghFDQAgACgCFCEBIAAoAgwhCSAAKAIIIQogACgCBCELIAAoAhAhDEEAIQ0DQCAAIAFBAmoiDjYCFCACIAk2AgggAiAKNgIEIAIgCzYCACACIAk2AhggAiAKNgIUIAIgCzYCECACIAwgAWoiAUH/gfwHcUEIeCABQRh4Qf+B/AdxcjYCDCACIAFBAWoiAUH/gfwHcUEIeCABQRh4Qf+B/AdxcjYCHCACQSBqIAcgAhAWIAItACAhDyACLQAhIRAgAi0AIiERIAItACMhEiACLQAkIRMgAi0AJSEUIAItACYhFSACLQAnIRYgAi0AKCEXIAItACkhGCACLQAqIRkgAi0AKyEaIAItACwhGyACLQAtIRwgAi0ALiEdIAItAC8hHiACLQAwIR8gAi0AMSEgIAItADIhISACLQAzISIgAi0ANCEjIAItADUhJCACLQA2ISUgAi0ANyEmIAItADghJyACLQA5ISggAi0AOiEpIAItADshKiACLQA8ISsgAi0APSEsIAItAD4hLSAGIA1qIgEtAAAhLiABQQFqLQAAIS8gAUECai0AACEwIAFBA2otAAAhMSABQQRqLQAAITIgAUEFai0AACEzIAFBBmotAAAhNCABQQdqLQAAITUgAUEIai0AACE2IAFBCWotAAAhNyABQQpqLQAAITggAUELai0AACE5IAFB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AgsgCCEDDAQLIAJBGDYCICACQRBqIAUQtwIgACACQSBqIAIoAhAgAigCFBDcAjYCBAwECyACKAIkIQhBASEHCyABIAEtABhBAWo6ABggARCcASEDAkAgB0EBcQ0AIANFDQEMAgsCQCADDQAgCCEDDAILIAMQjwIgCCEDDAELIABBA2ogB0EYdjoAACAAIAdBCHY7AAFBACEDDAILIAAgAyABELoCNgIEC0EBIQMLIAAgAzoAACACQTBqJAALwgwCAX8GfiMAQaAGayICJAAgAkHQBWogARBTIAIgAikDgAYgAikD+AUgAikD8AUiA0IaiHwiBEIZiHwiBadB////H3E2AhggAiACKQPgBSACKQPYBSACKQPQBSIGQhqIfCIHQhmIfCIIp0H///8fcTYCCCACIAIpA4gGIAVCGoh8IgWnQf///w9xNgIcIAIgAikD6AUgCEIaiHwiCKdB////D3E2AgwgAiAFQhmIIAIpA5AGfCIFp0H///8fcTYCICACIAhCGYggA0L///8fg3wiA0IaiCAEQv///w+DfD4CFCACIAOnQf///x9xNgIQIAIgBUIaiCACKQOYBnwiA6dB////D3E2AiQgAiADQhmIQhN+IAZC////H4N8IgNCGoggB0L///8Pg3w+AgQgAiADp0H///8fcTYCACACQdAFaiACEFMgAiACKQOABiACKQP4BSACKQPwBSIDQhqIfCIEQhmIfCIFp0H///8fcTYCwAUgAiACKQPgBSACKQPYBSACKQPQBSIGQhqIfCIHQhmIfCIIp0H///8fcTYCsAUgAiACKQOIBiAFQhqIfCIFp0H///8PcTYCxAUgAiACKQPoBSAIQhqIfCIIp0H///8PcTYCtAUgAiAFQhmIIAIpA5AGfCIFp0H///8fcTYCyAUgAiAIQhmIIANC////H4N8IgNCGoggBEL///8Pg3w+ArwFIAIgA6dB////H3E2ArgFIAIgBUIaiCACKQOYBnwiA6dB////D3E2AswFIAIgA0IZiEITfiAGQv///x+DfCIDQhqIIAdC////D4N8PgKsBSACIAOnQf///x9xNgKoBSACQdAFaiACQagFahBTIAIgAikDgAYgAikD+AUgAikD8AUiA0IaiHwiBEIZiHwiBadB////H3E2AkAgAiACKQPgBSACKQPYBSACKQPQBSIGQhqIfCIHQhmIfCIIp0H///8fcTYCMCACIAIpA4gGIAVCGoh8IgWnQf///w9xNgJEIAIgAikD6AUgCEIaiHwiCKdB////D3E2AjQgAiAFQhmIIAIpA5AGfCIFp0H///8fcTYCSCACIAhCGYggA0L///8fg3wiA0IaiCAEQv///w+DfD4CPCACIAOnQf///x9xNgI4IAIgBUIaiCACKQOYBnwiA6dB////D3E2AkwgAiADQhmIQhN+IAZC////H4N8IgNCGoggB0L///8Pg3w+AiwgAiADp0H///8fcTYCKCACQdAAaiABIAJBKGoQKyACQfgAaiACIAJB0ABqECsgAkHQBWogAkH4AGoQUyACIAIpA4AGIAIpA/gFIAIpA/AFIgNCGoh8IgRCGYh8IgWnQf///x9xNgK4ASACIAIpA+AFIAIpA9gFIAIpA9AFIgZCGoh8IgdCGYh8IginQf///x9xNgKoASACIAIpA4gGIAVCGoh8IgWnQf///w9xNgK8ASACIAIpA+gFIAhCGoh8IginQf///w9xNgKsASACIAVCGYggAikDkAZ8IgWnQf///x9xNgLAASACIAhCGYggA0L///8fg3wiA0IaiCAEQv///w+DfD4CtAEgAiADp0H///8fcTYCsAEgAiAFQhqIIAIpA5gGfCIDp0H///8PcTYCxAEgAiADQhmIQhN+IAZC////H4N8IgNCGoggB0L///8Pg3w+AqQBIAIgA6dB////H3E2AqABIAJByAFqIAJB0ABqIAJBoAFqECsgAkHwAWogAkHIAWpBBRBVIAJBmAJqIAJB8AFqIAJByAFqECsgAkHAAmogAkGYAmpBChBVIAJB6AJqIAJBwAJqIAJBmAJqECsgAkGQA2ogAkHoAmpBFBBVIAJBuANqIAJBkANqIAJB6AJqECsgAkHgA2ogAkG4A2pBChBVIAJBiARqIAJB4ANqIAJBmAJqECsgAkGwBGogAkGIBGpBMhBVIAJB2ARqIAJBsARqIAJBiARqECsgAkGABWogAkHYBGpB5AAQVSACQagFaiACQYAFaiACQdgEahArIAJB0AVqIAJBqAVqQTIQVSAAIAJB0AVqIAJBiARqECsgACACKQKYATcCSCAAIAIpApABNwJAIAAgAikCiAE3AjggACACKQKAATcCMCAAIAIpAng3AiggAkGgBmokAAumDAInfwx+IwBB0AFrIgMkACADIAEpAigiKjcDCCADIAEpAjAiKzcDECADIAEpAkg3AyggAyABKQJANwMgIAMgASkCODcDGCADICqnIAEoAgBqNgIIIAMgK6cgASgCCGo2AhAgAyADKAIMIAEoAgRqNgIMIAMgAygCFCABKAIMajYCFCADIAMoAhggASgCEGo2AhggAyADKAIcIAEoAhRqNgIcIAMgAygCICABKAIYajYCICADIAMoAiQgASgCHGo2AiQgAyADKAIoIAEoAiBqNgIoIAMgAygCLCABKAIkajYCLCADQTBqIAFBKGogARCIASADQdgAaiADQQhqIAIQKyADQYABaiADQTBqIAJBKGoQKyADQagBaiABQfgAaiACQdAAahArIAEoAlAhBCABKAJUIQUgASgCWCEGIAEoAlwhByABKAJgIQggASgCZCEJIAEoAmghCiABKAJsIQsgASgCcCEMIAEoAnQhDSADKAKoASEBIAMoAqwBIQIgAygCsAEhDiADKAK0ASEPIAMoArgBIRAgAygCvAEhESADKALAASESIAMoAsQBIRMgAygCyAEhFCADKALMASEVIAMoAoABIRYgAygCWCEXIAMoAoQBIRggAygCXCEZIAMoAogBIRogAygCYCEbIAMoAowBIRwgAygCZCEdIAMoApABIR4gAygCaCEfIAMoApQBISAgAygCbCEhIAMoApgBISIgAygCcCEjIAMoApwBISQgAygCdCElIAMoAqABISYgAygCeCEnIAAgAygCfCIoIAMoAqQBIilqNgJMIAAgJyAmajYCSCAAICUgJGo2AkQgACAjICJqNgJAIAAgISAgajYCPCAAIB8gHmo2AjggACAdIBxqNgI0IAAgGyAaajYCMCAAIBkgGGo2AiwgACAXIBZqNgIoIAAgFSANQQF0Ig1qNgJ0IAAgFCAMQQF0IgxqNgJwIAAgEyALQQF0IgtqNgJsIAAgEiAKQQF0IgpqNgJoIAAgESAJQQF0IglqNgJkIAAgECAIQQF0IghqNgJgIAAgDyAHQQF0IgdqNgJcIAAgDiAGQQF0IgZqNgJYIAAgAiAFQQF0IgVqNgJUIAAgASAEQQF0IgRqNgJQIAAgHyAea0Hw////A2qtIipCGoggISAga0Hw////AWqtfCIrQhmIICMgImtB8P///wNqrXwiLKdB////H3E2AhggACAXIBZrQdD9//8Daq0iLUIaiCAZIBhrQfD///8Baq18Ii5CGYggGyAaa0Hw////A2qtfCIvp0H///8fcTYCCCAAIAggEGtB8P///wNqrSIwQhqIIAkgEWtB8P///wFqrXwiMUIZiCAKIBJrQfD///8Daq18IjKnQf///x9xNgKQASAAIAQgAWtB0P3//wNqrSIzQhqIIAUgAmtB8P///wFqrXwiNEIZiCAGIA5rQfD///8Daq18IjWnQf///x9xNgKAASAAICxCGoggJSAka0Hw////AWqtfCIsp0H///8PcTYCHCAAIC9CGoggHSAca0Hw////AWqtfCIvp0H///8PcTYCDCAAIDJCGoggCyATa0Hw////AWqtfCIyp0H///8PcTYClAEgACA1QhqIIAcgD2tB8P///wFqrXwiNadB////D3E2AoQBIAAgLEIZiCAnICZrQfD///8Daq18IiynQf///x9xNgIgIAAgL0IZiCAqQv///x+DfCIqQhqIICtC////D4N8PgIUIAAgKqdB////H3E2AhAgACAyQhmIIAwgFGtB8P///wNqrXwiKqdB////H3E2ApgBIAAgNUIZiCAwQv///x+DfCIrQhqIIDFC////D4N8PgKMASAAICunQf///x9xNgKIASAAICxCGoggKCApa0Hw////AWqtfCIrp0H///8PcTYCJCAAICpCGoggDSAVa0Hw////AWqtfCIqp0H///8PcTYCnAEgACArQhmIQhN+IC1C////H4N8IitCGoggLkL///8Pg3w+AgQgACArp0H///8fcTYCACAAICpCGYhCE34gM0L///8fg3wiKkIaiCA0Qv///w+DfD4CfCAAICqnQf///x9xNgJ4IANB0AFqJAALhwwBCH8jAEEwayIGJAAgBiABIAIgAyAEIAUQRQJAAkACQAJAAkAgBigCACIHQYCAgIB4Rw0AIAYgBi0ABDoADyAGQQA2AhggBkKAgICAEDcCECAGQfywwAA2AiAgBkKggICABjcCJCAGIAZBEGo2AhwgBkEPaiAGQRxqEKUCDQIgBigCECEFIAYoAhQiBCAGKAIYENADIQgCQCAFRQ0AIAQgBUEBEKgDC0GAgICAeCEJDAELIAYoAgghBCAGKAIEIQoQ2ANBgAFBARC0AyIIRQ0CIAYgCDYCICAGQYABNgIcIAhB2wA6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fCAmIC9+fCAnIA9BE2ytIjB+fCAYIBV+fCAhICV+fCAcIBd+fCAeIBt+fCAgICp+fCAiIC5+fCAQIBt+IBIgF358IBQgKn58IBYgLn58IBogCEETbK1+fCAhIBh+fCAcICN+fCAeICh+fCAgIC9+fCAiIDB+fCIwQhqIfCIxQhmIfCIyp0H///8fcTYCCCAAICQgHX4gJSAZfnwgKSAffnwgJyAjfnwgGCANrSIufnwgISAmfnwgHCATfnwgHiARfnwgICAVfnwgIiAXfnwgLUIaiHwiLadB////D3E2AhwgACApICN+ICUgH358ICYgKH58ICcgL358IBggEX58ICEgJH58IBwgFX58IB4gF358ICAgG358ICIgKn58IDJCGoh8IiOnQf///w9xNgIMIAAgECATfiASIC5+fCAUIBF+fCAWIBV+fCAYIAKtIht+fCAaIBd+fCAcIBl+fCAeIB1+fCAgIB9+fCAiICF+fCAtQhmIfCIXp0H///8fcTYCICAAICNCGYggK0L///8fg3wiI0IaiCAsQv///w+DfD4CFCAAICOnQf///x9xNgIQIAAgJCAZfiAlIBt+fCApIB1+fCAmIB9+fCAYIAqtfnwgISAnfnwgHCAufnwgHiATfnwgICARfnwgIiAVfnwgF0IaiHwiGKdB////D3E2AiQgACAYQhmIQhN+IDBC////H4N8IhhCGoggMUL///8Pg3w+AgQgACAYp0H///8fcTYCAAvJCwEEfyMAQZADayIIJAACQAJAIAcgBUkNAAJAIAVFDQAgBiAEIAX8CgAACyAIIAApABg3AxggCCAAKQAQNwMQIAggACkACDcDCCAIIAApAAA3AwAgCEIANwOgAiAIIAE3A5gCIAhBADYClAIgCEIANwOoAiAIQgA3A7ACIAhCADcDuAIgCEIANwPAAiAIQgA3A8gCIAhCADcD0AIgCEIANwPYAiAIQQApAtS8QDcDKCAIQQApAsy8QDcDICAIIAApAAA3AzAgCCAAKQAINwM4IAggACkAEDcDQCAIIAApABg3A0ggCEEANgKQAiAIQQA6AOACIAggCCkDSDcDiAIgCCAIKQNANwOAAiAIIAgpAzg3A/gBIAggCCkDMDcD8AEgCCAIKQMoNwPoASAIIAgpAyA3A+ABIAhCADcDgAMgCEIANwP4AiAIQgA3A/ACIAhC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zJmz5swZVA0AIAlCmbPmzJmz5swZUg0BIARBBUsNAQsgASAHQQFqIgc2AhQgCUIKfiAFrUL/AYN8IQkgBiAHRw0BDAQLCyADQSBqIAEgAiAJEOsBAkAgAygCIEEBRw0AIAAgAygCJDYCCCAAQgM3AwAMDQsgACADKwMoOQMIIABCADcDAAwMCyADQQU2AiAgA0EYaiAEENICIANBIGogAygCGCADKAIcENwCIQcgAEIDNwMAIAAgBzYCCAwLCyAHIAZPDQAgCCAHai0AACIHQS5GDQEgB0HFAEYNAiAHQeUARg0CCyACRQ0CQgEhCgwECyADQSBqIAEgAiAJQQAQkAEgAygCIA0EDAILIANBIGogASACIAlBABCGASADKAIgRQ0BIAAgAygCJDYCCCAAQgM3AwAMBwtCACEKAkBCACAJfSILQgBZDQBCAiEKIAshCQwCCyAJur1CgICAgICAgICAf4QhCQwBCyADKQMoIQlCACEKCyAAIAk3AwggACAKNwMADAQLIAAgAygCJDYCCCAAQgM3AwAMAwsgAykDKCEJCyAAIAk3AwggACAKNwMADAELIAAgAygCJDYCCCAAQgM3AwALIANBMGokAAuEBgIKfwh+IAAgATUCECIMQhqIIAE1AhR8Ig1CGYggATUCGHwiDkIaiCABNQIcfCIPQhmIIAE1AiB8IhBCGoggATUCJHwiEUIZiEITfiABNQIAIhJC////H4N8IhOnQf///x9xIgJBE2pBGnYgE0IaiCASQhqIIAE1AgR8IhJC////D4N8pyIDakEZdiASQhmIIAE1Agh8IhKnQf///x9xIgRqQRp2IBJCGoggATUCDHwiEqdB////D3EiBWpBGXYgEkIZiCAMQv///x+DfCIMp0H///8fcSIGakEadiAMQhqIIA1C////D4N8pyIHakEZdiAOp0H///8fcSIIakEadiAPp0H///8PcSIJakEZdiAQp0H///8fcSIKakEadiARp0H///8PcSILakEZdkETbCACaiIBOgAAIAAgAUEQdjoAAiAAIAFBCHY6AAEgACABQRp2IANqIgJBDnY6AAUgACACQQZ2OgAEIAAgAkECdCABQRh2QQNxcjoAAyAAIAJBGXYgBGoiAUENdjoACCAAIAFBBXY6AAcgACABQQN0IAJBgICADnFBFnZyOgAGIAAgAUEadiAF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IQkgBUUNAAsgBa0hD0IAIRAgBiEFIAwhCSABIQcDQCAJQShPDQIgCyAQIAs1AgB8IAc1AgAgD358IhA+AgAgEEIgiCEQIAtBBGohCyAJQQFqIQkgB0EEaiEHIAVBfGoiBQ0ACyACIQsCQAJAIBBQDQAgDCACaiILQShPDQEgAyALQQJ0aiAQpzYCACAOIQsLIAggCyAMaiILIAggC0sbIQggBCEJDAELCyALQShB3ILEABC4AgALIAlBKEHcgsQAELgCAAtBACAEQShB3ILEABC5AQALQQAgBEEoQdyCxAAQuQEACyAAIANBoAH8CgAAIAAgCDYCoAEgA0GgAWokACAAC+cGAgp/Bn4jAEHwAWsiAyQAIANCADcDcCADQgA3A2ggA0IANwNgIANCADcDWCADQgA3A1AgA0EAKQLMxEAiDTcDICADQQApAsTEQCIONwMYIANBACkCvMRAIg83AxAgA0EAKQK0xEAiEDcDCCADQQApAqzEQCIRNwMAIAMgETcDKCADIBA3AzAgAyAPNwM4IAMgDjcDQCADIA03A0ggAyABIALAIgJBB3UiBCACaiAEcyICQQFGEIYDEEogAyABQfgAaiACQQJGEIYDEEogAyABQfABaiACQQNGEIYDEEogAyABQegCaiACQQRGEIYDEEogAyABQeADaiACQQVGEIYDEEogAyABQdgEaiACQQZGEIYDEEogAyABQdAFaiACQQdGEIYDEEogAyABQcgGaiACQQhGEIYDEEogBEEBcRCGAyEBIAMgAykDSDcDmAEgAyADKQNANwOQASADIAMpAzg3A4gBIAMgAykDMDcDgAEgAyADKQMoNwN4IAMoAnQhAiADKAJwIQQgAygCbCEFIAMoAlwhBiADKAJoIQcgAygCZCEIIAMoAmAhCSADKAJYIQogAygCVCELIAMoAlAhDCADIAMpAyA3A8ABIAMgAykDGDcDuAEgAyADKQMQNwOwASADIAMpAwg3A6gBIAMgAykDADcDoAEgA0HQ/f//AyAMa60iDUIaiEHw////ASALa618Ig5CGYhB8P///wMgCmutfCIPp0H///8fcTYC0AEgA0Hw////AyAJa60iEEIaiEHw////ASAIa618IhFCGYhB8P///wMgB2utfCISp0H///8fcTYC4AEgAyAPQhqIQfD///8BIAZrrXwiD6dB////D3E2AtQBIAMgEkIaiEHw////ASAFa618IhKnQf///w9xNgLkASADIA9CGYggEEL///8fg3wiD6dB////H3E2AtgBIAMgEkIZiEHw////AyAEa618IhCnQf///x9xNgLoASADIA9CGoggEUL///8Pg3w+AtwBIAMgEEIaiEHw////ASACa618Ig+nQf///w9xNgLsASADIA9CGYhCE34gDUL///8fg3wiDadB////H3E2AsgBIAMgDUIaiCAOQv///w+DfD4CzAEgAyADQfgAaiABEEogACADQfgA/AoAACADQfABaiQAC94GAQt/IwBBwAhrIggkACAIIAApABg3A6gIIAggACkAEDcDoAggCCAAKQAINwOYCCAIIAApAAA3A5AIIAhBiARqIAhBkAhqEBAgCEEIaiAIQYgEahCqAQJAAkAgByAFSQ0AAkAgBUUNACAGIAQgBfwKAAALIAhCADcCqAggCEIANwKgCCAIQYCAgAg2ApwIIAhBADYCkAggCCABQjiGIAFCgP4Dg0IohoQgAUKAgPwHg0IYhiABQoCAgPgPg0IIhoSEIAFCCIhCgICA+A+DIAFCGIhCgID8B4OEIAFCKIhCgP4DgyABQjiIhISEIgE3ApQIIAhBiARqIAhBCGogCEGQCGoQFiAIIAgpApAENwOICCAIIAgpAogENwOACCAIQoGAgIAQNwL4ByAIIAE3AvAHIAhBADYC7AcgCCAIQQhqNgLoByAGIQQgBSEAAkAgBUERSQ0AIAggBjYClAggCCAGNgKQCCAIIAVBBHY2ApgIIAVBD3EhACAGIAVB8P///wdxaiEEIAhB6AdqIAhBkAhqECILAkAgAEUNAAJAQQBBECAAayAAQQ9LGyIJRQ0AIAhBiARqIABqQQAgCfwLAAsCQCAARSIJDQAgCEGIBGogBCAA/AoAAAsgCEEBNgK8CCAIIAhBiARqNgK4CCAIIAhBiARqNgK0CCAIQegHaiAIQbQIahAiIAkNACAEIAhBiARqIAD8CgAACyAIQYgEaiAIQQhqIAhBgAhqIAIgAyAGIAUQbiAHIAVrIgBBD00NASAILQCWBCEAIAgtAJUEIQcgCC0AlAQhBCAILQCTBCEDIAgtAJIEIQIgCC0AkQQhCSAILQCQBCEKIAgtAI8EIQsgCC0AjgQhDCAILQCNBCENIAgtAIwEIQ4gCC0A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NgJ0C5YGAgh/BX4jAEGgBWsiAyQAIANBCGogAhA4IANCADcDaCADQgA3A2AgA0IANwNYIANCADcDUCADQgA3A0hBACECIANBACkCrMRAIgs3A3AgA0EAKQK0xEAiDDcDeCADQQApArzEQCINNwOAASADQQApAsTEQCIONwOIASADQQApAszEQCIPNwOQASADIAs3A5gBIAMgDDcDoAEgAyANNwOoASADIA43A7ABIAMgDzcDuAEgA0IANwPgASADQgA3A9gBIANCADcD0AEgA0IANwPIASADQgA3A8ABIANB6AFqQfgAaiEEIANB6AFqQdAAaiEFIANB6AFqQShqIQYgA0GIA2pB0ABqIQcgA0GIA2pBKGohCCADQYgDakH4AGohCQJAAkADQAJAAkAgAkHAAEYNACACQQFxDQEgAkEBaiECDAILIANBiANqIANByABqQQQQlwEgA0HIAGogA0GIA2pBoAH8CgAAIANB6AFqQfgAaiEEIANB6AFqQdAAaiEFIANB6AFqQShqIQYgA0GIA2pB0ABqIQcgA0GIA2pBKGohCCADQYgDakH4AGohCUEAIQIDQAJAAkAgAkHAAEYNACACQQFxRQ0BIAJBAWohAgwCCyAAIANByABqQaAB/AoAACADQaAFaiQADwsgAkEBdiEKIAJBwABPDQMgA0GoBGogASAKQcAHbGogA0EIaiACai0AABBHIANBiANqIANByABqIANBqARqECkgA0HoAWogA0GIA2ogCRArIAYgCCAHECsgBSAHIAkQKyAEIANBiANqIAgQKyADQcgAaiADQegBakGgAfwKAAAgAkEBaiECDAALCyACQQF2IQogAkHAAE8NAiADQagEaiABIApBwAdsaiADQQhqIAJqLQAAEEcgA0GIA2ogA0HIAGogA0GoBGoQKSADQegBaiADQYgDaiAJECsgBiAIIAcQKyAFIAcgCRArIAQgA0GIA2ogCBArIANByABqIANB6AFqQaAB/AoAACACQQFqIQIMAAsLIApBIEHUxMAAELgCAAsgCkEgQdTEwAAQuAIAC5YGAQN/IwBBEGsiASQAIABBADoAACABIAA2AgwgAUEMaiECIAAQzgMgAEEAOgABIAEgAEEBaiIDNgIMIAMQzgMgAEEAOgACIAEgAEECaiIDNgIMIAMQzgMgAEEAOgADIAEgAEEDaiIDNgIMIAMQzgMgAEEAOgAEIAEgAEEEaiIDNgIMIAMQzgMgAEEAOgAFIAEgAEEFaiIDNgIMIAMQzgMgAEEAOgAGIAEgAEEGaiIDNgIMIAMQzgMgAEEAOgAHIAEgAEEHaiIDNgIMIAMQzgMgAEEAOgAIIAEgAEEIaiIDNgIMIAMQzgMgAEEAOgAJIAEgAEEJaiIDNgIMIAMQzgMgAEEAOgAKIAEgAEEKaiIDNgIMIAMQzgMgAEEAOgALIAEgAEELaiIDNgIMIAMQzgMgAEEAOgAMIAEgAEEMaiIDNgIMIAMQzgMgAEEAOgANIAEgAEENaiIDNgIMIAMQzgMgAEEAOgAOIAEgAEEOaiIDNgIMIAMQzgMgAEEAOgAPIAEgAEEPaiIDNgIMIAMQzgMgAEEAOgAQIAEgAEEQaiIDNgIMIAMQzgMgAEEAOgARIAEgAEERaiIDNgIMIAMQzgMgAEEAOgASIAEgAEESaiIDNgIMIAMQzgMgAEEAOgATIAEgAEETaiIDNgIMIAMQzgMgAEEAOgAUIAEgAEEUaiIDNgIMIAMQzgMgAEEAOgAVIAEgAEEVaiIDNgIMIAMQzgMgAEEAOgAWIAEgAEEWaiIDNgIMIAMQzgMgAEEAOgAXIAEgAEEXaiIDNgIMIAMQzgMgAEEAOgAYIAEgAEEYaiIDNgIMIAMQzgMgAEEAOgAZIAEgAEEZaiIDNgIMIAMQzgMgAEEAOgAaIAEgAEEaaiIDNgIMIAMQzgMgAEEAOgAbIAEgAEEbaiIDNgIMIAMQzgMgAEEAOgAcIAEgAEEcaiIDNgIMIAMQzgMgAEEAOgAdIAEgAEEdaiIDNgIMIAMQzgMgAEEAOgAeIAEgAEEeaiIDNgIMIAMQzgMgAEEAOgAfIAEgAEEfaiIANgIMIAAQzgMgAUEQaiQAC6MGAQR/IABBeGoiASAAQXxqKAIAIgJBeHEiAGohAwJAAkAgAkEBcQ0AIAJBAnFFDQEgASgCACICIABqIQACQCABIAJrIgFBACgCqK9ERw0AIAMoAgRBA3FBA0cNAUEAIAA2AqCvRCADIAMoAgRBfnE2AgQgASAAQQFyNgIEIAMgADYCAA8LIAEgAhCbAQsCQAJAAkACQAJAAkACQAJAIAMoAgQiAkECcQ0AIANBACgCrK9ERg0CIANBACgCqK9ERg0DIAMgAkF4cSICEJsBIAEgAiAAaiIAQQFyNgIEIAEgAGogADYCACABQQAoAqivREcNAUEAIAA2AqCvRA8LIAMgAkF+cTYCBCABIABBAXI2AgQgASAAaiAANgIACyAAQYACSQ0EIAEgABCwAUEAQQAoAsCvREF/aiIBNgLAr0QgAQ0GQQAoAoitRCIADQJB/x8hAQwDC0EAIAE2AqyvREEAQQAoAqSvRCAAaiIANgKkr0QgASAAQQFyNgIEAkAgAUEAKAKor0RHDQBBAEEANgKgr0RBAEEANgKor0QLIABBACgCuK9EIgJNDQVBACgCrK9EIgBFDQVBACgCpK9EIgRBKUkNBEGArcQAIQEDQAJAIAEoAgAiAyAASw0AIAAgAyABKAIEakkNBgsgASgCCCEBDAALC0EAIAE2AqivREEAQQAoAqCvRCAAaiIANgKgr0QgASAAQQFyNgIEIAEgAGogADYCAA8LQQAhAQNAIAFBAWohASAAKAIIIgANAAsgAUH/HyABQf8fSxshAQtBACABNgLAr0QPCwJAAkBBACgCmK9EIgNBASAAQQN2dCICcQ0AQQAgAyACcjYCmK9EIABB+AFxQZCtxABqIgAhAwwBCyAAQfgBcSIAQZCtxABqIQMgAEGYrcQAaigCACEACyADIAE2AgggACABNgIMIAEgAzYCDCABIAA2AggPCwJAAkBBACgCiK1EIgANAEH/HyEBDAELQQAhAQNAIAFBAWohASAAKAIIIgANAAsgAUH/HyABQf8fSxshAQtBACABNgLAr0QgBCACTQ0AQQBBfzYCuK9ECwvxBQEGfyMAQSBrIgMkAAJAAkACQAJAAkACQANAIAEoAgghBCABQQEQWSABKAIIIgUgASgCBCIGRg0BIAUgBk8NAgJAIAEoAgAiByAFai0AACIIQdwARg0AAkAgCEEiRg0AIAEgBUEBajYCCCADQRA2AhQgACABIANBFGoQxgIMCAsCQAJAIAIoAggiCEUNACAFIARPDQEgBCAFIAZBlN3CABC5AQALAkACQCAFIARJDQAgASAFQQFqNgIIIANBCGogByAEaiAFIARrEFQCQCADKAIIDQAgAygCECEFIAMoAgwhAQwKCyADQQ82AhQgAyABIANBFGoQxwIgAygCACIBRQ0BIAMoAgQhBQwJCyAEIAUgBkGE3cIAELkBAAsgACADKAIENgIEIABBAjYCAAwICwJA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DAILQgAhCSADQQNqIgYgAk8NASABIAZqLAAAQUBIDQJCgICAgJDgACEJDAELQgAhCSADQQJqIgYgAk8NACABIAZqLAAAQb9/TA0BQoCAgICQwAAhCQsgACAJIAOthDcCBCAAQQE2AgAPCyAGQQFqIQMMAgsgA0EBaiEDDAELIAMgAk8NAANAIAEgA2osAABBAEgNASACIANBAWoiA0cNAAwDCwsgAyACSQ0ACwsgACACNgIIIAAgATYCBCAAQQA2AgALqgUCAX8GfiMAQYABayIDJAAgA0EwaiABEFMgAyADKQNgIAMpA1ggAykDUCIEQhqIfCIFQhmIfCIGp0H///8fcTYCICADIAMpA0AgAykDOCADKQMwIgdCGoh8IghCGYh8IgmnQf///x9xNgIQIAMgAykDaCAGQhqIfCIGp0H///8PcTYCJCADIAMpA0ggCUIaiHwiCadB////D3E2AhQgAyAGQhmIIAMpA3B8IganQf///x9xNgIoIAMgCUIZiCAEQv///x+DfCIEQhqIIAVC////D4N8PgIcIAMgBKdB////H3E2AhggAyAGQhqIIAMpA3h8IgSnQf///w9xNgIsIAMgBEIZiEITfiAHQv///x+DfCIEQhqIIAhC////D4N8PgIMIAMgBKdB////H3E2AggCQCACQQJJDQAgAkF/aiECA0AgA0EwaiADQQhqEFMgAyADKQNgIAMpA1ggAykDUCIEQhqIfCIFQhmIfCIGp0H///8fcTYCICADIAMpA0AgAykDOCADKQMwIgdCGoh8IghCGYh8IgmnQf///x9xNgIQIAMgAykDaCAGQhqIfCIGp0H///8PcTYCJCADIAMpA0ggCUIaiHwiCadB////D3E2AhQgAyAGQhmIIAMpA3B8IganQf///x9xNgIoIAMgCUIZiCAEQv///x+DfCIEQhqIIAVC////D4N8PgIcIAMgBKdB////H3E2AhggAyAGQhqIIAMpA3h8IgSnQf///w9xNgIsIAMgBEIZiEITfiAHQv///x+DfCIEQhqIIAhC////D4N8PgIMIAMgBKdB////H3E2AgggAkF/aiICDQALCyAAIAMpAig3AiAgACADKQIgNwIYIAAgAykCGDcCECAAIAMpAhA3AgggACADKQIINwIAIANBgAFqJAAL2gUBCn8jAEEwayICJAAgAkEoaiAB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IQYCQCABKAL8ASIAKAIAIghFDQAgBiAIEQEACwJAIAAoAgQiCEUNACAGIAggACgCCBCoAwsgASgCICEGAkAgASgCJCIAKAIAIghFDQAgBiAIEQEACwJAIAAoAgQiCEUNACAGIAggACgCCBCoAwsgASgCOCEGAkAgASgCPCIAKAIAIghFDQAgBiAIEQEACwJAIAAoAgQiCEUNACAGIAggACgCCBCoAwsCQCAEKAIAIgBFDQAgAyAAEQEACwJAIAQoAgQiAEUNACADIAAgBCgCCBCoAwsgASgCmAIhBAJAIAEoApwCIgAoAgAiBkUNACAEIAYRAQALAkAgACgCBCIGRQ0AIAQgBiAAKAIIEKgDCyABKAKEAiEGAkAgAkUNACAGIQADQAJAIAAoAgAiBEUNACAAQQRqKAIAIARBAXRBARCoAwsgAEEMaiEAIAJBf2oiAg0ACwsCQCABKAKAAiIARQ0AIAYgAEEMbEEEEKgDCwvrBQECfyMAQeABayIDJAACQAJAAkAgAkGBCEkNACADQgA3A6gBIANCADcDoAEgA0IANwOYASADQgA3A5ABIANCADcDiAEgA0IANwOAASADQgA3A3ggA0IANwNwQcAAIQQgASACQdy9wgBCAEEAIANB8ABqQcAAEDFBA0YNAiADIAMpA6gBNwM4IAMgAykDoAE3AzAgAyADKQOYATcDKCADIAMpA5ABNwMgIAMgAykDiAE3AxggAyADKQOAATcDECADIAMpA3g3AwggAyADKQNwNwMAIANBACkC3L1CNwNAIANBACkC5L1CNwNIIANBACkC7L1CNwNQIANBACkC9L1CNwNYIANBwAA6AGggA0EEOgBpIANCADcDYEEMIQIMAQsgA0IANwOoASADQgA3A6ABIANCADcDmAEgA0IANwOQASADQgA3A4gBIANCADcDgAEgA0IANwN4IANCADcDcCADQgA3A9ABIANBADYA1wEgA0EAKQLcvUI3A7ABIANBACkC5L1CNwO4ASADQQApAuy9QjcDwAEgA0EAKQL0vUI3A8gBIANB8ABqIAEgAhCTASECIAMgAykDsAE3A0AgAyADKQO4ATcDSCADIAMpA8ABNwNQIAMgAykDyAE3A1ggAyACKQMANwMAIAMgAikDCDcDCCADIAIpAxA3AxAgAyACKQMYNwMYIAMgAikDIDcDICADIAIpAyg3AyggAyACKQMwNwMwIAMgAikDODcDOCADLQDaASECIAMtANkBIQEgAyADLQDYASIEOgBoIAMgAykD0AE3A2AgAyACIAFFciICQQJyOgBpIAJBCnIhAgsgAyADKQNYNwOIASADIAMpA1A3A4ABIAMgAykDSDcDeCADIAMpA0A3A3AgA0HwAGogAyAEQgAgAhAMIAAgAykDiAE3ABggACADKQOAATcAECAAIAMpA3g3AAggACADKQNwNwAAIANB4AFqJAAPC0EAQeAAQcAAQay9wgAQuQEAC4cFAgl/AX4jAEEgayIEJAACQAJAIANBB00NACACKAAAQcumjYoDRw0AAkACQCACKAAEIgVFDQAgBUH/gfwHcUEIeCAFQRh4Qf+B/AdxciIFQYGABEkNAQsgAEGAgICAeDYCACAAQQM6AAQMAgtBACEGIARBADYCFCAEQoCAgIAQNwIMIAVBASAFQQFLGyEHIAFBEGohCEEBIQlBCCEKAkACQAJAAkACQANAAkAgAyAKQQRqIgtPDQAgAEGAgICAeDYCACAAQQM6AAQMBgsgAiAKaigAACIFQf+B/AdxQQh4IAVBGHhB/4H8B3FyIgVBcGpB4dQDTw0DIAMgBSALaiIKSQ0DENgDIAVBARC1AyIMRQ0BIAogC0kNAiAEQRhqIAggAiALaiAFIAwgBRDKAQJAIAQtABhBAUcNACAAQYCAgIB4NgIAIABBAToABCAMIAVBARCoAwwGCwJAAkACQCAEKAIcIgsgBSALIAVJGyILIAQoAgwgBmtNDQAgBEEMaiAGIAtBAUEBEPkBIAQoAhAhCSAEKAIUIQYMAQsgC0UNAQsgC0UNACAJIAZqIAwgC/wKAAALIAEgASkDCEIBfCINNwMIIAQgBiALaiIGNgIUAkAgDUL/B4NCAFINACAIEO0CCyAMIAVBARCoAyAHQX9qIgcNAAsgCiADRw0DIAAgBCgCFDYCCCAAIAQpAgw3AgAMBgtBASAFEIEDAAsgCyAKIANB1KzAABC5AQALIABBgICAgHg2AgAgAEEDOgAEDAELIABBgICAgHg2AgAgAEEDOgAECyAEKAIMIgVFDQEgBCgCECAFQQEQqAMMAQsgAEGAgICAeDYCACAAQQM6AAQLIARBIGokAAuwBQIFfwJ+IwBBMGsiAiQAAkACQAJAAkACQAJAAkACQCABKAIUIgMgASgCECIETw0AIAEoAgwhBQNAAkAgBSADai0AACIGQXdqDiUAAAQEAAQEBAQEBAQEBAQEBAQEBAQEBAAEBAQEBAQEBAQEBAQDBAsgASADQQFqIgM2AhQgBCADRw0ACwsgAkEFNgIYIAIgAUEMahC3AiACQRhqIAIoAgAgAigCBBDcAiEDIABBATsBACAAIAM2AgQMBgsgASADQQFqNgIUIAJBCGogAUEAED8gAikDCCIHQgNRDQQgAikDECEIAkACQAJAIAenDgMAAQIACyACQQM6ABggAiAINwMgIAJBGGogAkEvakGwqcAAEKACIQMMAwsgCEKAgARUDQMgAkEBOgAYIAIgCDcDICACQRhqIAJBL2pBsKnAABChAiEDDAILIAhCgIAEVA0CIAJBAjoAGCACIAg3AyAgAkEYaiACQS9qQbCpwAAQoQIhAwwBCwJAIAZBUGpB/wFxQQpJDQAgASACQS9qQbCpwAAQLyABELoCIQMgAEEBOwEAIAAgAzYCBAwFCyACQQhqIAFBARA/AkAgAikDCCIHQgNSDQAgACACKAIQNgIEIABBATsBAAwFCyACKQMQIQgCQAJAAkAgB6cOAwABAgALIAJBAzoAGCACIAg3AyAgAkEYaiACQS9qQbCpwAAQoAIhAwwCCyAIQoCABFQNAiACQQE6ABggAiAINwMgIAJBGGogAkEvakGwqcAAEKECIQMMAQsgCEKAgARUDQEgAkECOgAYIAIgCDcDICACQRhqIAJBL2pBsKnAABChAiEDCyAAIAMgARC6AjYCBEEBIQMMAQsgACAIPQECQQAhAwsgACADOwEADAELIAAgAigCEDYCBCAAQQE7AQALIAJBMGokAAvxBAIHfwF+IwBBEGsiAiQAAkACQCAALwEMIgMNACAAKAIAIAAoAgQgARBvIQEMAQsgAiABKQIINwMIIAIgASkCADcDAAJAAkACQCAAKQIIIgmnIgRBgICACHENACACKAIEIQUMAQsgACgCACACKAIAIAIoAgQiASAAKAIEKAIMEQYADQEgACAEQYCAgP95cUGwgICAAnIiBDYCCCACQgE3AwBBACEFQQAgAyABQf//A3FrIgEgASADSxshAwsCQAJAIAIoAgwiBg0AQQAhBwwBCyACKAIIIQFBACEHA0ACQAJAAkACQAJAIAEvAQAOAwABAgAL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QAJAA0AgASgCCCEEIAFBARBZIAEoAggiBSABKAIEIgZGDQEgBSAGTw0CAkAgASgCACIHIAVqLQAAIghB3ABGDQACQCAIQSJGDQAgASAFQQFqNgIIIANBEDYCBCAAIAEgA0EEahDGAgwGCwJAAkAgAigCCCIIRQ0AIAUgBE8NASAEIAUgBkGU3cIAELkBAAsgBSAESQ0HIABBADYCACAAIAUgBGs2AgggACAHIARqNgIEIAEgBUEBajYCCAwGCwJAAkACQCAFIARrIgYgAigCACAIa00NACACIAggBkEBQQEQ+gEgAigCCCEIDAELIAUgBEYNAQsgBkUNACACKAIEIAhqIAcgBGogBvwKAAALIABBATYCACABIAVBAWo2AgggAiAIIAZqIgE2AgggACABNgIIIAAgAigCBDYCBAwFCyAFIARJDQMCQAJAAkAgBSAEayIGIAIoAgAgAigCCCIIa00NACACIAggBkEBQQEQ+gEgAigCCCEIDAELIAUgBEYNAQsgBkUNACACKAIEIAhqIAcgBGogBvwKAAALIAEgBUEBajYCCCACIAggBmo2AgggAUEBIAIQciIFRQ0ACyAAQQI2AgAgACAFNgIEDAMLIANBBDYCBCAAIAEgA0EEahDGAgwCCyAFIAZB9NzCABC4AgALIAQgBSAGQaTdwgAQuQEACyADQRBqJAAPCyAEIAUgBkGE3cIAELkBAAuXBQECfyMAQSBrIgMkAAJAAkACQCAAKAIIIgQgACgCBE8NACAAIARBAWo2AgggAyAAKAIAIARqLQAAOgANDAELIANBBDYCFCADQQxqIAAgA0EUahDEAiADLQAMQQFHDQAgAygCECECDAELAkACQAJAAkACQAJAAkACQAJAAkACQCADLQANQV5qDlQCAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAABQAAAAYAAAAAAAAABwAAAAgACQEACyADQQw2AhQgACADQRRqENcCIQIMCgsgACABIAIQJSECDAkLAkAgAigCCCIAIAIoAgBHDQAgAhCoAgsgAigCBCAAakEiOgAAIAIgAEEBajYCCAwHCwJAIAIoAggiACACKAIARw0AIAIQqAILIAIoAgQgAGpB3AA6AAAgAiAAQQFqNgIIDAYLAkAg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FSADLQAZIQIgAyADLQAWOgAZIAMgAjoAFiADLQAYIQIgAyADLQAXOgAYIAMgAjoAFyAAIANBEGoQkwILIANBIGokAAvHAwIDfw1+IAAgASgAA0ECdkH///8fcSAAKAIoaq0iBiAAKAIUIgOtIgd+IAEoAABB////H3EgACgCJGqtIgggACgCGCIErSIJfnwgASgABkEEdkH///8fcSAAKAIsaq0iCiAANQIQIgt+fCABKAAJQQZ2IAAoAjBqrSIMIAAoAiAiBUEFbK0iDX58IAAoAjRBAEGAgIAIIAIbaiABKAAMQQh2aq0iDiAAKAIcIgFBBWytIg9+fCAGIAt+IAggB358IAogDX58IAwgD358IA4gBEEFbK0iEH58IAYgDX4gCCALfnwgCiAPfnwgDCAQfnwgDiADQQVsrX58Ig9CGohC/////w+DfCIQQhqIQv////8Pg3wiEadB////H3E2AiwgACAGIAl+IAggAa0iEn58IAogB358IAwgC358IA4gDX58IBFCGohC/////w+DfCINp0H///8fcTYCMCAAIAYgEn4gCCAFrX58IAogCX58IAwgB358IA4gC358IA1CGohC/////w+DfCIGp0H///8fcTYCNCAAIAZCGoinQQVsIA+nQf///x9xaiIBQf///x9xNgIkIAAgAUEadiAQp0H///8fcWo2AigL5QMCAX8YfiABMQAIIQMgATEAByEEIAExAAkhBSABMQALIQYgATEACiEHIAExABUhCCABMQAUIQkgATEAFiEKIAExABghCyABMQAXIQwgATEAGSENIAExABshDiABMQAaIQ8gATEABiEQIAExAAUhESABMQAEIRIgATEADyETIAExAA4hFCABMQANIRUgATEADCEWIAExAB8hFyABMQAeIRggATEAHSEZIAExABwhGiABKAAAIQIgACABKAAQIgFB////D3E2AhQgACACQf///x9xNgIAIAAgGUIChiAaQgaIhCAYQgqGhCAXQhKGQoCA8A+DhD4CJCAAIBVCAoYgFkIGiIQgFEIKhoQgE0IShoQ+AhAgACASQgaGIAJBGnathCARQg6GhCAQQhaGQoCAgA6DhD4CBCAAIA5CDIYgD0IEhoQgDUIEiIQgGkIUhoSnQf///x9xNgIgIAAgC0INhiAMQgWGhCAKQgOIhCANQhWGhKdB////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IARIcxshBwwBCyAEIAhqIgdBH3VBgICAgHhzIAcgCEEASCAHIARIcxshBwsgACABIAIgAyAHEMUBCyAFQSBqJAAL3wMBCH8jAEEwayICJAACQAJAAkAgASgCACIDKAIUIgQgAygCECIFTw0AIANBDGohBiADKAIMIQcDQCAHIARqLQAAIghBd2oiCUEXSw0CQQEgCXRBk4CABHFFDQIgAyAEQQFqIgQ2AhQgBSAERw0ACwsgAkECNgIkIAJBGGogA0EMahC3AiAAIAJBJGogAigCGCACKAIcENwCNgIEQQEhCQwBCwJAIAhB3QBHDQBBACEJIABBADoAAQwBCwJAAkACQCABLQAEDQAgCEEsRw0BQQEhCSADIARBAWoiBDYCFAJAIAQgBU8NAANAIAcgBGotAAAiAUF3aiIIQRdLDQRBASAIdEGTgIAEcUUNBCADIARBAWoiBDYCFCAFIARHDQALCyACQQU2AiQgAiAGELcCIAAgAkEkaiACKAIAIAIoAgQQ3AI2AgQMAwsgAEEBOgABQQAhCSABQQA6AAQMAgsgAkEHNgIkIAJBEGogBhC3AiAAIAJBJGogAigCECACKAIUENwCNgIEQQEhCQwBCwJAIAFB3QBHDQAgAkEVNgIkIAJBCGogBhC3AiAAIAJBJGogAigCCCACKAIMENwCNgIEQQEhCQwBCyAAQQE6AAFBACEJCyAAIAk6AAAgAkEwaiQAC+EDAg5/Bn4gAigCJCEDIAEoAiQhBCACKAIgIQUgASgCICEGIAIoAgwhByABKAIMIQggAigCHCEJIAEoAhwhCiACKAIIIQsgASgCCCEMIAIoAgQhDSABKAIEIQ4gAigCACEPIAEoAgAhECAAIAEoAhAgAigCEGtB8P///wNqrSIRQhqIIAEoAhQgAigCFGtB8P///wFqrXwiEkIZiCABKAIYIAIoAhhrQfD///8Daq18IhOnQf///x9xNgIYIAAgECAPa0HQ/f//A2qtIhRCGoggDiANa0Hw////AWqtfCIVQhmIIAwgC2tB8P///wNqrXwiFqdB////H3E2AgggACATQhqIIAogCWtB8P///wFqrXwiE6dB////D3E2AhwgACAWQhqIIAggB2tB8P///wFqrXwiFqdB////D3E2AgwgACATQhmIIAYgBWtB8P///wNqrXwiE6dB////H3E2AiAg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IAEpAkg3A/ABIAMgASkCQDcD6AEgAyABKQI4NwPgASADIAEpAjA3A9gBIAMgASkCKDcD0AEgAyABKQJQNwP4ASADIAEpAlg3A4ACIAMgASkCYDcDiAIgAyABKQJoNwOQAiADIAEpAnA3A5gCIAMgASkCIDcDyAEgAyABKQIYNwPAASADIAEpAhA3A7gBIAMgASkCCDcDsAEgAyABKQIANwOoAQJAIAJBf2oiAUUNACADQaACakHQAGohBCADQaACakEoaiEFIANBCGpB0ABqIQIgA0EIakEoaiEGIANBCGpB+ABqIQcDQCADQQhqIANBqAFqEBQgA0GgAmogA0EIaiAHECsgBSAGIAIQKyAEIAIgBxArIANBqAFqIANBoAJqQfgA/AoAACABQX9qIgENAAsLIANBoAJqIANBqAFqEBQgACADQaACaiADQaACakH4AGoiARArIABBKGogA0GgAmpBKGoiAiADQaACakHQAGoiBxArIABB0ABqIAcgARArIABB+ABqIANBoAJqIAIQKyADQcADaiQAC8MDAgF/An4jAEGgAmsiAiQAIAIgASkCUCIDNwMIIAIgASkCWCIENwMQIAIgASkCcDcDKCACIAEpAmg3AyAgAiABKQJgNwMYIAIgA6cgASgCKGo2AgggAiAEpyABKAIwajYCECACIAIoAgwgASgCLGo2AgwgAiACKAIUIAEoAjRqNgIUIAIgAigCGCABKAI4ajYCGCACIAIoAhwgASgCPGo2AhwgAiACKAIgIAEoAkBqNgIgIAIgAigCJCABKAJEajYCJCACIAIoAiggASgCSGo2AiggAiACKAIsIAEoAkxqNgIsIAJBMGogAUHQAGogAUEoahCIASACQdABaiACQTBqECggAiACKQLwATcDoAEgAiACKQLoATcDmAEgAiACKQLgATcDkAEgAiACKQLYATcDiAEgAiACKQLQATcDgAEgAiACKQKYAjcDyAEgAiACKQKQAjcDwAEgAiACKQKIAjcDuAEgAiACKQKAAjcDsAEgAiACKQL4ATcDqAEgAkHQAWogAkGAAWpBBRBVIAJB2ABqIAJB0AFqIAJBqAFqECsgAkHQAWogAkEIaiACQdgAahArIAAgAkHQAWoQQCACQaACaiQAC4UDAQZ/IwBBEGsiAyQAAkACQAJAAkACQAJAAkAgAkEBcUUNACAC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Ak8NAAsLIAZBA3QrA7jBQiELIARBf0oNASAKIAujIQoMAwsgBUEONgIEIAAgASAFQQRqENYCNgIEIABBATYCAAwDCyAKIAuiIgqZRAAAAAAAAPB/Yg0BIAVBDjYCBCAAIAEgBUEEahDWAjYCBCAAQQE2AgAMAgsgACABIAIgAyAEEFoMAQsgACAKIAqaIAIbOQMIIABBADYCAAsgBUEQaiQAC4wDAQR/IwBBkAFrIgMkACAAIAApA0AgAC0AyAEiBK18NwNAIANCADcDgAEgA0IANwN4IANCADcDcCADQgA3A2ggA0IANwNgIANCADcDWCADQgA3A1AgA0IANwNIIABByABqIQUCQCAEQYABRg0AQYABIARrIgZFDQAgBSAEakEAIAb8CwALIABBADoAyAEgACAFQgAgA0HIAGoQqwIgAyADKQOAATcDQCADIAMpA3g3AzggAyADKQNwNwMwIAMgAykDaDcDKCADIAMpA2A3AyAgAyADKQNYNwMYIAMgAykDUDcDECADIAMpA0g3AwggA0HIAGpBAUEAQQFBAEEAQcAAEJ4BIAAgA0HIAGpByAD8CgAAIABBADoAyAECQCACQT9LDQBBAEHAACACQeC9wAAQuQEACyABIAMpA0A3ADggASADKQM4NwAwIAEgAykDMDcAKCABIAMpAyg3ACAgASADKQMgNwAYIAEgAykDGDcAECABIAMpAxA3AAggASADKQMINwAAIANBkAFqJAALjgMBB38jAEHgAWsiAiQAIAAoAhgiAyAAKAIcIgQoAhQiBRECACEGIAJBAEHAAfwLAAJAAkAgBkHBAE8NACADIABB4QBqIAYgAUEgQQMgAkHAACACQcAAaiIHQcAAIAJBgAFqIghBwAAgBCgCKBESACAAIAIpADg3AJkBIAAgAikAMDcAkQEgACACKQAoNwCJASAAIAIpACA3AIEBIAAgAikAGDcAeSAAIAIpABA3AHEgACACKQAINwBpIAAgAikAADcAYSADIAURAgAhASADIAQoAhgRAQAgAUHBAE8NASADIABBIWoiBSABIAQoAhwiBBEFACADIAcgBiAEEQUAIAAoAhggBUHAACAAKAIcKAIgEQUAIAIgCCkAGDcD2AEgAiAIKQAQNwPQASACIAgpAAg3A8gBIAIgCCkAADcDwAEgACgCACACQcABaiAAKAIEKAIQEQMAIABBAToAECAAQgA3AwggAkHgAWokAA8LQQAgBkHAAEHct8AAELkBAAtBACABQcAAQby4wAAQuQEAC4ADAQF/IwBB0AFrIgwkACAMQgA3AzggDEIANwMwIAxCADcDKCAMQgA3AyAgDEIANwMYIAxCADcDECAMQgA3AwggDEIANwMAIAAgASACIAMgBCAMQcAAEF4gACAMQcAAQdy4wABBASAGIAcQXgJAAkACQCAFQQFGDQAgDEIANwB5IAxCADcAcSAMQgA3AGkgDEIANwBhIAdBH00NASAMIAYpABg3A1ggDCAGKQAQNwNQIAwgBikACDcDSCAMIAYpAAA3A0AgDEECOgBgIAAgDEHAACAMQcAAakEhIAggCRBeIAVBAkYNACAMQgA3AMEBIAxCADcAuQEgDEIANwCxASAMQgA3AKkBIAlBH00NAiAMQQM6AKgBIAwgCCkAGDcDoAEgDCAIKQAQNwOYASAMIAgpAAg3A5ABIAwgCCkAADcDiAEgACAMQcAAIAxBiAFqQSEgCiALEF4LIAxB0AFqJAAPC0EAQSAgB0HwuMAAELkBAAtBAEEgIAlB4LjAABC5AQALgAMBAX8jAEHQAWsiDCQAIAxCADcDOCAMQgA3AzAgDEIANwMoIAxCADcDICAMQgA3AxggDEIANwMQIAxCADcDCCAMQgA3AwAgACABIAIgAyAEIAxBwAAQHSAAIAxBwABB3LjAAEEBIAYgBxAdAkACQAJAIAVBAUYNACAMQgA3AHkgDEIANwBxIAxCADcAaSAMQgA3AGEgB0EfTQ0BIAwgBikAGDcDWCAMIAYpABA3A1AgDCAGKQAINwNIIAwgBikAADcDQCAMQQI6AGAgACAMQcAAIAxBwABqQSEgCCAJEB0gBUECRg0AIAxCADcAwQEgDEIANwC5ASAMQgA3ALEBIAxCADcAqQEgCUEfTQ0CIAxBAzoAqAEgDCAIKQAYNwOgASAMIAgpABA3A5gBIAwgCCkACDcDkAEgDCAIKQAANwOIASAAIAxBwAAgDEGIAWpBISAKIAsQHQsgDEHQAWokAA8LQQBBICAHQfC4wAAQuQEAC0EAQSAgCUHguMAAELkBAAvpAgEDfyAAKAIAIgQoAgAhBQJAIAAtAARBAUYNAAJAIAUoAgAgBSgCCCIGRw0AIAUgBkEBQQFBARD5ASAFKAIIIQYLIAUgBkEBajYCCCAFKAIEIAZqQSw6AAAgBCgCACEFCyAAQQI6AAQCQCAFIAEgAhBzIgUNAAJAIAQoAgAiACgCACAAKAIIIgJHDQAgACACQQFBAUEBEPkBIAAoAgghAgsgACACQQFqNgIIIAAoAgQgAmpBOjoAACAEKAIAIQACQAJAIANBAXENAAJAIAAoAgAgACgCCCIEa0EESw0AIAAgBEEFQQFBARD5ASAAKAIIIQQLIAAoAgQgBGoiAkEAKACIqkA2AAAgAkEALQCMqkA6AAQgBEEFaiEEDAELAkAgACgCACAAKAIIIgRrQQNLDQAgACAEQQRBAUEBEPkBIAAoAgghBAsgACgCBCAEakH05NWrBjYAACAEQQRqIQQLIAAgBDYCCAsgBQu/AgIBfwp+IwBBwABrIgIkACACQgA3AxggAkIANwMQIAJCADcDCCACQgA3AwAgAkEgaiABIAIQFiACMQAnIQMgAjEAJiEEIAIxACUhBSACMQAkIQYgAjEAIyEHIAIxACEhCCACMQAiIQkgAiACMQAuQgmGIAIxAChCOIYiCiACMQApQjCGhCACMQAqQiiGhCACMQArQiCGhCACMQAsQhiGhCACMQAtQhCGhCACMQAvhEIBhoQgAjEAICILQgeIIgyENwMgIAIgAyAIQjCGIAlCKIaEIAdCIIaEIAZCGIaEIAVCEIaEIARCCIaEhCALQjiGIgOEQgGGIApCP4iEIANCgICAgICAgICAf4MgDEI+hoQgDEI5hoSFNwMoIABB4ANqIAJBIGpCAEIAEOICIAAgAUHgA/wKAAAgAkHAAGokAAvYAgEDfyMAQSBrIgQkAAJAAkACQAJAIAFFDQAgAUF4aiIFIAUoAgBBAWoiBjYCACAGRQ0BIAEoAgANAiABQX82AgAgBCAFNgIcIAQgATYCGCAEIAFBCGoiBjYCFCAEQQhqIAYgAiADENcBAkAgA0UNACACIANBARCoAwsgASABKAIAQQFqNgIAIAUgBSgCAEF/aiIBNgIAAkAgAQ0AIARBFGpBCGoQ9AELAkACQCAEKAIIIgNBgICAgHhHDQBBASEDQQAhBSAEKAIMIQJBACEBDAELIAQoAgwhAgJAAkAgAyAEKAIQIgFLDQAgAiEFDAELAkAgAQ0AQQEhBSACIANBARCoAwwBCyACIANBASABEJEDIgVFDQULQQAhAkEAIQMLIAAgAzYCDCAAIAI2AgggACABNgIEIAAgBTYCACAEQSBqJAAPCxC7AwsACxC9AwALQQEgARCBAwAL2AIBA38jAEEgayIEJAACQAJAAkACQCABRQ0AIAFBeGoiBSAFKAIAQQFqIgY2AgAgBkUNASABKAIADQIgAUF/NgIAIAQgBTYCHCAEIAE2AhggBCABQQhqIgY2AhQgBEEIaiAGIAIgAxDYAQJAIANFDQAgAiADQQEQqAMLIAEgASgCAEEBajYCACAFIAUoAgBBf2oiATYCAAJAIAENACAEQRRqQQhqEPQBCwJAAkAgBCgCCCIDQYCAgIB4Rw0AQQEhA0EAIQUgBCgCDCECQQAhAQwBCyAEKAIMIQICQAJAIAMgBCgCECIBSw0AIAIhBQwBCwJAIAENAEEBIQUgAiADQQEQqAMMAQsgAiADQQEgARCRAyIFRQ0FC0EAIQJBACEDCyAAIAM2AgwgACACNgIIIAAgATYCBCAAIAU2AgAgBEEgaiQADwsQuwMLAAsQvQMAC0EBIAEQgQMAC9gCAQN/IwBBIGsiBCQAAkACQAJAAkAgAUUNACABQXhqIgUgBSgCAEEBaiIGNgIAIAZFDQEgASgCAA0CIAFBfzYCACAEIAU2AhwgBCABNgIYIAQgAUEIaiIGNgIUIARBCGogBiACIAMQjAECQCADRQ0AIAIgA0EBEKgDCyABIAEoAgBBAWo2AgAgBSAFKAIAQX9qIgE2AgACQCABDQAgBEEUakEIahD0AQsCQAJAIAQoAggiA0GAgICAeEcNAEEBIQNBACEFIAQoAgwhAkEAIQEMAQsgBCgCDCECAkACQCADIAQoAhAiAUsNACACIQUMAQsCQCABDQBBASEFIAIgA0EBEKgDDAELIAIgA0EBIAEQkQMiBUUNBQtBACECQQAhAwsgACADNgIMIAAgAjYCCCAAIAE2AgQgACAFNgIAIARBIGokAA8LELsDCwALEL0DAAtBASABEIEDAAvYAgEDfyMAQSBrIgQkAAJAAkACQAJAIAFFDQAgAUF4aiIFIAUoAgBBAWoiBjYCACAGRQ0BIAEoAgANAiABQX82AgAgBCAFNgIcIAQgATYCGCAEIAFBCGoiBjYCFCAEQQhqIAYgAiADELIBAkAgA0UNACACIANBARCoAwsgASABKAIAQQFqNgIAIAUgBSgCAEF/aiIBNgIAAkAgAQ0AIARBFGpBCGoQ9AELAkACQCAEKAIIIgNBgICAgHhHDQBBASEDQQAhBSAEKAIMIQJBACEBDAELIAQoAgwhAgJAAkAgAyAEKAIQIgFLDQAgAiEFDAELAkAgAQ0AQQEhBSACIANBARCoAwwBCyACIANBASABEJEDIgVFDQULQQAhAkEAIQMLIAAgAzYCDCAAIAI2AgggACABNgIEIAAgBTYCACAEQSBqJAAPCxC7AwsACxC9AwALQQEgARCBAwAL8AICAn8BfiABKAIYIAEoAhwoAhQRAgAhBgJAAkACQAJAIAEtACANACADIAVLDQEgA0UNAyAEIAIgA/wKAAAMAwsgBkHBAE8NAQJAAkACQCABLQAQQQFGDQBBACEBDAELIAEpAwgiCEJ/Ug0BQQchAQsgACABOgACIABBAzoAASAAQQE6AAAPCyABKAIAIAggAUEhaiAGIAIgAyAEIAUgASgCBCgCFBEbACEDIAEgCEIBfDcDCAwCC0EAIAMgBUH8t8AAELkBAAtBACAGQcAAQZy4wAAQuQEACwJAIAMgBU0NAEEAIAMgBUGMuMAAELkBAAsgASgCGCIFIAEoAhwiAigCFBECACEGIAUgAigCGBEBAAJAIAZBwQBPDQAgBSABQSFqIgcgBiACKAIcIgIRBQAgBSAEIAMgAhEFACABKAIYIAdBwAAgASgCHCgCIBEFACAAIAM2AgQgAEEAOgAADwtBACAGQcAAQby4wAAQuQEAC8cCAQR/QQAhAgJAIAFBCHYiA0UNAEEfIQIgAUGAgIAITw0AIAFBJiADZyICa3ZBAXEgAkEBdHJBPnMhAgsgAEIANwIQIAAgAjYCHCACQQJ0QYCsxABqIQMCQEEAKAKcr0RBASACdCIEcQ0AIAMgADYCACAAIAM2AhggACAANgIMIAAgADYCCEEAQQAoApyvRCAEcjYCnK9EDwsCQAJAAkAgAygCACIEKAIEQXhxIAFHDQAgBCECDAELIAFBAEEZIAJBAXZrIAJBH0YbdCEDA0AgBCADQR12QQRxaiIFKAIQIgJFDQIgA0EBdCEDIAIhBCACKAIEQXhxIAFHDQALCyACKAIIIgMgADYCDCACIAA2AgggAEEANgIYIAAgAjYCDCAAIAM2AggPCyAFQRBqIAA2AgAgACAENgIYIAAgADYCDCAAIAA2AggLzwIBCH8jAEGQEGsiBiQAIAZBDGpBAEGAEPwLAAJAAkACQAJAAkACQCAFQQF0IgdBgQRPDQAgBUF/TA0BQQAhCAJAIAVBAnQiCUUNACAGQQxqQQAgCfwLAAsgB0EBciEKIAZBDGohCyAJIQwDQCAHIAhqIg1Bf0YNAyAFIA1LDQQgCyABIAIoAgAgBRCWAiENIAUgCGpFDQUgAkEEaiECIAsgCWogDTYCACALQQRqIQsgCEF/aiEIIAxBfGoiDA0ACyAAIAUgBkEMaiAHIAMgBSAEEFdBAUcNBSAGQZAQaiQADwtBACAHQYAEQdCqxAAQuQEAC0EAIAUgB0Ggq8QAELkBAAsgCiAHIAdBkKvEABC5AQALQQAgBSANQfCqxAAQuQEACyAFIAhrIAdBgKvEABC4AgALQaSqxABBKyAGQY8QakGUqsQAQeCqxAAQrQIAC/YCAQR/IwBBMGsiBCQAQQIhBQJAAkACQAJAAkACQAJAIAEoAgBBgICAgHhqDgIBAgALQQAhBSADQYACaiIGQQBIDQMQ2ANBASEFIAZBARC1AyIHRQ0DIARBHGogASACIAMgByAGEBpBASEFIAQtABxBAUcNAiAHIAZBARCoAwsgBCAFOgAPIARBADYCGCAEQoCAgIAQNwIQIARB/LDAADYCICAEQqCAgIAGNwIkIAQgBEEQajYCHCAEQQ9qIARBHGoQpQINAyAEKAIQIQEgBCgCFCIDIAQoAhgQ0AMhBQJAIAFFDQAgAyABQQEQqAMLIABBgICAgHg2AgAgACAFNgIEDAQLQcyvwABBGxDQAyEBIABBgICAgHg2AgAgACABNgIEDAMLIAQoAiAhASAAIAc2AgQgACAGNgIAIAAgASAGIAEgBkkbNgIIDAILIAUgBhCBAwALQaSxwABBNyAEQS9qQZSxwABB3LHAABCtAgALIARBMGokAAuzAwACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCAAKAIADhkAAQIDBAUGBwgJCgsMDQ4PEBESExQVFhcYAAsgASAAKAIEIAAoAggQigMPCyAAQQRqIAEQtgEPCyABQYzfwgBBGBCKAw8LIAFBpN/CAEEbEIoDDwsgAUG/38IAQRoQigMPCyABQdnfwgBBGRCKAw8LIAFB8t/CAEEMEIoDDwsgAUH+38IAQRMQigMPCyABQZHgwgBBExCKAw8LIAFBpODCAEEOEIoDDwsgAUGy4MIAQQ4QigMPCyABQcDgwgBBDBCKAw8LIAFBzODCAEEOEIoDDwsgAUHa4MIAQQ4QigMPCyABQejgwgBBExCKAw8LIAFB++DCAEEaEIoDDwsgAUGV4cIAQT4QigMPCyABQdPhwgBBFBCKAw8LIAFB5+HCAEE0EIoDDwsgAUGb4sIAQSwQigMPCyABQcfiwgBBJBCKAw8LIAFB6+LCAEEOEIoDDwsgAUH54sIAQRMQigMPCyABQYzjwgBBHBCKAw8LIAFBqOPCAEEYEIoDC9QCAQJ/IwBB4A1rIgIkAAJAAkACQAJAIAENACAARQ0BIABBeGoiASgCAEEBRw0CIAJB8AZqIABB8Ab8CgAAIAFBADYCAAJAIAFBf0YNACAAQXxqIgAgACgCAEF/aiIANgIAIAANACABQfgGQQgQqAMLIAJBCGogAkH4BmpB6Ab8CgAAIAJBCGoQdCACLQDuBkECRg0DIAIoAoAGIQECQCACKAKEBiIAKAIAIgNFDQAgASADEQEACwJAIAAoAgQiA0UNACABIAMgACgCCBCoAwsgAigCmAYhAQJAIAIoApwGIgAoAgAiA0UNACABIAMRAQALIAAoAgQiA0UNAyABIAMgACgCCBCoAwwDCyAARQ0AIABBeGoiACAAKAIAQX9qIgE2AgAgAiAANgLwBiABDQIgAkHwBmoQ9AEMAgsQuwMAC0GNqsAAQT8QvAMACyACQeANaiQAC7ICAgR/A34jAEEgayICJABBFCEDAkAgACkDACIGIAZCP4ciB4UgB30iCELoB1QNAEEUIQMDQCACQQxqIANqIgBBfGogCCIHIAdCkM4AgCIIQpDOAH59pyIEQf//A3FB5ABuIgVBAXQvAO+ERDsAACAAQX5qIAQgBUHkAGxrQf//A3FBAXQvAO+ERDsAACADQXxqIQMgB0L/rOIEVg0ACwsCQCAIQglYDQAgAkEMaiADQX5qIgNqIAinIgAgAEH//wNxQeQAbiIAQeQAbGtB//8DcUEBdC8A74REOwAAIACtIQgLAkACQCAGUA0AIAhQDQELIAJBDGogA0F/aiIDaiAIp0EBdC0A8IREOgAACyABIAZCf1VBAUEAIAJBDGogA2pBFCADaxBQIQMgAkEgaiQAIAML4AIBAX8jAEEgayICJAACQAJAAkACQAJAAkAgAC0AAA4EAAECAwALIAIgACgCBDYCABDYA0EUQQEQtAMiAEUNBCAAQQAoAJH2QzYAECAAQQApAIn2QzcACCAAQQApAIH2QzcAACACQRQ2AgwgAiAANgIIIAJBFDYCBCACQecArUIghiACrYQ3AxggAkHoAK1CIIYgAkEEaq2ENwMQIAEoAgAgASgCBEGcqcAAIAJBEGoQaSEAIAIoAgQiAUUNAyACKAIIIAFBARCoAwwDCyACIAAtAAFBAnQiACgCuPZDNgIIIAIgACgC4PdDNgIEIAJB6QCtQiCGIAJBBGqthDcDECABKAIAIAEoAgRBwofAACACQRBqEGkhAAwCCyAAKAIEIgAoAgAgACgCBCABEMYDIQAMAQsgACgCBCIAKAIAIAEgACgCBCgCEBEEACEACyACQSBqJAAgAA8LQQFBFBCBAwALsgIBB38jAEEQayICJABBCiEDAkAgACgCACIEIARBH3UiAHMgAGsiBUHoB0kNAEEKIQMDQCACQQZqIANqIgZBfGogBSIAIABBkM4AbiIFQZDOAGxrIgdB//8DcUHkAG4iCEEBdC8A74REOwAAIAZBfmogByAIQeQAbGtB//8DcUEBdC8A74REOwAAIANBfGohAyAAQf+s4gRLDQALCwJAAkAgBUEJSw0AIAUhAAwBCyACQQZqIANBfmoiA2ogBSAFQf//A3FB5ABuIgBB5ABsa0H//wNxQQF0LwDvhEQ7AAALAkACQCAERQ0AIABFDQELIAJBBmogA0F/aiIDaiAAQQF0LQDwhEQ6AAALIAEgBEF/c0EfdkEBQQAgAkEGaiADakEKIANrEFAhAyACQRBqJAAgAwvmAgEEfyMAQSBrIgUkAEEBIQYCQCAALQAEDQAgAC0ABSEHAkAgACgCACIILQAKQYABcQ0AQQEhBiAIKAIAQYOCxABBgILEACAHQQFxIgcbQQJBAyAHGyAIKAIEKAIMEQYADQEgCCgCACABIAIgCCgCBCgCDBEGAA0BIAgoAgBBhYLEAEECIAgoAgQoAgwRBgANASADIAggBCgCDBEEACEGDAELQQEhBgJAIAdBAXENACAIKAIAQYeCxABBAyAIKAIEKAIMEQYADQELQQEhBiAFQQE6AA8gBUGMg8QANgIUIAUgCCkCADcCACAFIAgpAgg3AhggBSAFQQ9qNgIIIAUgBTYCECAFIAEgAhBmDQAgBUGFgsQAQQIQZg0AAkAgAyAFQRBqIAQoAgwRBABFDQBBASEGDAELIAUoAhBBioLEAEECIAUoAhQoAgwRBgAhBgsgAEEBOgAFIAAgBjoABCAFQSBqJAAgAAupAgIBfwF+IwBBIGsiBCQAAkACQAJAIAAgAksNACABIAJLDQFBA61CIIYhBSAAIAFNDQIgBCAANgIIIAQgATYCDCAEIAUgBEEMaq2ENwMYIAQgBSAEQQhqrYQ3AxBBqIPAACAEQRBqIAMQ2AIACyAEIAA2AgggBCACNgIMIARBA61CIIYiBSAEQQxqrYQ3AxggBCAFIARBCGqthDcDEEGehMAAIARBEGogAxDYAgALIAQgATYCCCAEIAI2AgwgBEEDrUIghiIFIARBDGqthDcDGCAEIAUgBEEIaq2ENwMQQdeEwAAgBEEQaiADENgCAAsgBCABNgIIIAQgAjYCDCAEIAUgBEEMaq2ENwMYIAQgBSAEQQhqrYQ3AxBB14TAACAEQRBqIAMQ2AIAC74CAQR/IwBBMGsiBCQAIAAoAgAiBSgCACEGAkAgAC0ABEEBRg0AAkAgBigCACAGKAIIIgdHDQAgBiAHQQFBAUEBEPkBIAYoAgghBwsgBiAHQQFqNgIIIAYoAgQgB2pBLDoAACAFKAIAIQYLIABBAjoABAJAIAYgASACEHMiBg0AAkAgBSgCACIAKAIAIAAoAggiAkcNACAAIAJBAUEBQQEQ+QEgACgCCCECCyAAIAJBAWo2AgggACgCBCACakE6OgAAIAUoAgAhAAJAAkACQEEFIAMgBEEIahDlASIBayIFIAAoAgAgACgCCCICa00NACAAIAIgBUEBQQEQ+QEgACgCCCECDAELIAFBBUYNAQsgBUUNACAAKAIEIAJqIARBCGogAWogBfwKAAALIAAgAiAFajYCCAsgBEEwaiQAIAYLvgIBBH8jAEEwayIDJAAgACgCACIEKAIAIQUCQCAALQAEQQFGDQACQCAFKAIAIAUoAggiBkcNACAFIAZBAUEBQQEQ+QEgBSgCCCEGCyAFIAZBAWo2AgggBSgCBCAGakEsOgAAIAQoAgAhBQsgAEECOgAEAkAgBSABQQYQcyIFDQACQCAEKAIAIgAoAgAgACgCCCIBRw0AIAAgAUEBQQFBARD5ASAAKAIIIQELIAAgAUEBajYCCCAAKAIEIAFqQTo6AAAgBCgCACEAAkACQAJAQQogAiADQQhqEMMBIgZrIgQgACgCACAAKAIIIgFrTQ0AIAAgASAEQQFBARD5ASAAKAIIIQEMAQsgBkEKRg0BCyAERQ0AIAAoAgQgAWogA0EIaiAGaiAE/AoAAAsgACABIARqNgIICyADQTBqJAAgBQuqAgIEfwN+IwBBIGsiAiQAQRQhAyAAKQMAIgYhBwJAIAZC6AdUDQBBFCEDIAYhBwNAIAJBDGogA2oiAEF8aiAHIgggCEKQzgCAIgdCkM4Afn2nIgRB//8DcUHkAG4iBUEBdC8A74REOwAAIABBfmogBCAFQeQAbGtB//8DcUEBdC8A74REOwAAIANBfGohAyAIQv+s4gRWDQALCwJAIAdCCVgNACACQQxqIANBfmoiA2ogB6ciACAAQf//A3FB5ABuIgBB5ABsa0H//wNxQQF0LwDvhEQ7AAAgAK0hBwsCQAJAIAZQDQAgB1ANAQsgAkEMaiADQX9qIgNqIAenQQF0LQDwhEQ6AAALIAFBAUEBQQAgAkEMaiADakEUIANrEFAhAyACQSBqJAAgAwumAgEFfwJAAkACQAJAIAJBA2pBfHEiBCACRw0AIANBeGohBUEAIQQMAQsgAyAEIAJrIgQgAyAESRshBAJAIANFDQBBACEGIAFB/wFxIQdBASEIA0AgAiAGai0AACAHRg0EIAQgBkEBaiIGRw0ACwsgBCADQXhqIgVLDQELIAFB/wFxQYGChAhsIQYDQEGAgoQIIAIgBGoiBygCACAGcyIIayAIckGAgoQIIAdBBGooAgAgBnMiB2sgB3JxQYCBgoR4cUGAgYKEeEcNASAEQQhqIgQgBU0NAAsLAkAgAyAERg0AIAFB/wFxIQZBASEIA0ACQCACIARqLQAAIAZHDQAgBCEGDAMLIAMgBEEBaiIERw0ACwtBACEICyAAIAY2AgQgACAINgIAC6cCAQd/IwBBEGsiAiQAQQohAyAAKAIAIgQhBQJAIARB6AdJDQBBCiEDIAQhBQNAIAJBBmogA2oiBkF8aiAFIgAgAEGQzgBuIgVBkM4AbGsiB0H//wNxQeQAbiIIQQF0LwDvhEQ7AAAgBkF+aiAHIAhB5ABsa0H//wNxQQF0LwDvhEQ7AAAgA0F8aiEDIABB/6ziBEsNAAsLAkACQCAFQQlLDQAgBSEADAELIAJBBmogA0F+aiIDaiAFIAVB//8DcUHkAG4iAEHkAGxrQf//A3FBAXQvAO+ERDsAAAsCQAJAIARFDQAgAEUNAQsgAkEGaiADQX9qIgNqIABBAXQtAPCERDoAAAsgAUEBQQFBACACQQZqIANqQQogA2sQUCEDIAJBEGokACADC6sCAgR/BH4jAEEgayIDJAAgAkEDakECdiIEQQNsIQUCQAJAAkACQCAEDQBBASEGDAELENgDIAVBARC1AyIGRQ0BCyADQQxqQfSswAAgASACIAYgBSACQQNxIAUQDwJAAkAgAygCDEECRw0AIAMxABAiB0IEUg0BIANBAa1CIIZBoLLAAK2ENwMYQfiGwAAgA0EYakGossAAENgCAAsgAygCFCECIAAgBjYCBCAAIAU2AgAgACAFIAIgBSACSRs2AggMAgsgA0EXajEAACEIIANBFWozAAAhCSAAIAM1ABEiCkIIhiAHhD4CBCAAQYCAgIB4NgIAIAAgCiAIQjCGIAlCIIaEhEIYiD4CCCAERQ0BIAYgBUEBEKgDDAELQQEgBRCBAwALIANBIGokAAumAgEGfyAAKAIIIQICQAJAIAFBgAFPDQBBASEDDAELAkAgAUGAEE8NAEECIQMMAQtBA0EEIAFBgIAESRshAwsgAiEEAkAgAyAAKAIAIAJrTQ0AIAAgAiADQQFBARD5ASAAKAIIIQQLIAAoAgQgBGohBAJAAkAgAUGAAUkNACABQT9xQYB/ciEFIAFBBnYhBgJAIAFBgBBPDQAgBCAFOgABIAQgBkHAAXI6AAAMAgsgAUEMdiEHIAZBP3FBgH9yIQYCQCABQf//A0sNACAEIAU6AAIgBCAGOgABIAQgB0HgAXI6AAAMAgsgBCAFOgADIAQgBjoAAiAEIAdBP3FBgH9yOgABIAQgAUESdkFwcjoAAAwBCyAEIAE6AAALIAAgAyACajYCCEEAC6YCAQZ/IAAoAgghAgJAAkAgAUGAAU8NAEEBIQMMAQsCQCABQYAQTw0AQQIhAwwBC0EDQQQgAUGAgARJGyEDCyACIQQCQCADIAAoAgAgAmtNDQAgACACIANBAUEBEPwBIAAoAgghBAsgACgCBCAEaiEEAkACQCABQYABSQ0AIAFBP3FBgH9yIQUgAUEGdiEGAkAgAUGAEE8NACAEIAU6AAEgBCAGQcABcjoAAAwCCyABQQx2IQcgBkE/cUGAf3IhBgJAIAFB//8DSw0AIAQgBToAAiAEIAY6AAEgBCAHQeABcjoAAAwCCyAEIAU6AAMgBCAGOgACIAQgB0E/cUGAf3I6AAEgBCABQRJ2QXByOgAADAELIAQgAToAAAsgACADIAJqNgIIQQALuQIBBH8jAEHQAGsiAyQAIAAgACkDICAALQBoIgStfDcDICADQgA3A0AgA0IANwM4IANCADcDMCADQgA3AyggAEEoaiEFAkAgBEHAAEYNAEHAACAEayIGRQ0AIAUgBGpBACAG/AsACyAAQQA6AGggACAFQQAgA0EoahDMAiADIAMpA0A3AyAgAyADKQM4NwMYIAMgAykDMDcDECADIAMpAyg3AwggA0EoakEBQQBBAUEAQQBBIBCjASAAIAMpA0g3AyAgACADKQNANwMYIAAgAykDODcDECAAIAMpAzA3AwggACADKQMoNwMAIABBADoAaAJAIAJBH0sNAEEAQSAgAkHwvcAAELkBAAsgASADKQMgNwAYIAEgAykDGDcAECABIAMpAxA3AAggASADKQMINwAAIANB0ABqJAALpwIBA38CQAJAIABB5wdLDQBBCiECIAAhAwwBCyABIAAgAEGQzgBuIgNBkM4AbGsiAkH7KGxBE3YiBEEBdC8B8ONCOwAGIAEgBEGcf2wgAmpBAXQvAfDjQjsACAJAIABBgK3iBE8NAEEGIQIMAQsgASADQZDOAHAiAkH7KGxBE3YiA0EBdC8B8ONCOwACIAEgA0Gcf2wgAmpBAXQvAfDjQjsABCAAQYDC1y9uIQNBAiECCwJAAkAgA0EJSw0AIAMhBAwBCyABIAJBfmoiAmogA0H7KGxBE3YiBEGcf2wgA2pBAXQvAfDjQjsAAAsCQAJAAkAgAEUNACAERQ0BCyACQX9qIgJBCk8NASABIAJqIARBMGo6AAALIAIPC0F/QQpB4OPCABC4AgALogIBBn8gACgCCCECAkACQCABQYABTw0AQQEhAwwBCwJAIAFBgBBPDQBBAiEDDAELQQNBBCABQYCABEkbIQMLIAIhBAJAIAMgACgCACACa00NACAAIAIgAxCIAiAAKAIIIQQLIAAoAgQgBGohBAJAAkAgAUGAAUkNACABQT9xQYB/ciEFIAFBBnYhBgJAIAFBgBBPDQAgBCAFOgABIAQgBkHAAXI6AAAMAgsgAUEMdiEHIAZBP3FBgH9yIQYCQCABQf//A0sNACAEIAU6AAIgBCAGOgABIAQgB0HgAXI6AAAMAgsgBCAFOgADIAQgBjoAAiAEIAdBP3FBgH9yOgABIAQgAUESdkFwcjoAAAwBCyAEIAE6AAALIAAgAyACajYCCEEAC6YCAgJ/AnwjAEEgayIFJAAgA7ohBwJAAkACQAJAAkACQCAEIARBH3UiBnMgBmsiBkG1AkkNAANAIAdEAAAAAAAAAABhDQUgBEF/Sg0CIAdEoMjrhfPM4X+jIQcgBEG0AmoiBCAEQR91IgZzIAZrIgZBtQJPDQALCyAGQQN0KwO4wUIhCCAEQX9KDQEgByAIoyEHDAMLIAVBDjYCFCAFQQhqIAFBDGoQ0gIgACAFQRRqIAUoAgggBSgCDBDcAjYCBAwBCyAHIAiiIgeZRAAAAAAAAPB/Yg0BIAVBDjYCFCAFIAFBDGoQ0gIgACAFQRRqIAUoAgAgBSgCBBDcAjYCBAtBASEEDAELIAAgByAHmiACGzkDCEEAIQQLIAAgBDYCACAFQSBqJAALpgICAn8CfCMAQSBrIgUkACADuiEHAkACQAJAAkACQAJAIAQgBEEfdSIGcyAGayIGQbUCSQ0AA0AgB0QAAAAAAAAAAGENBSAEQX9KDQIgB0SgyOuF88zhf6MhByAEQbQCaiIEIARBH3UiBnMgBmsiBkG1Ak8NAAsLIAZBA3QrA7jBQiEIIARBf0oNASAHIAijIQcMAwsgBUEONgIUIAVBCGogAUEMahDRAiAAIAVBFGogBSgCCCAFKAIMENwCNgIEDAELIAcgCKIiB5lEAAAAAAAA8H9iDQEgBUEONgIUIAUgAUEMahDRAiAAIAVBFGogBSgCACAFKAIEENwCNgIEC0EBIQQMAQsgACAHIAeaIAIbOQMIQQAhBAsgACAENgIAIAVBIGokAAuRAgEEfyMAQRBrIgIkACAAKAIAIQACQAJAIAEtAAtBGHENACABKAIAIAAgASgCBCgCEBEEACEADAELIAJBADYCDAJAAkAgAEGAAUkNACAAQT9xQYB/ciEDIABBBnYhBAJAIABBgBBPDQAgAiADOgANIAIgBEHAAXI6AAxBAiEADAILIABBDHYhBSAEQT9xQYB/ciEEAkAgAEH//wNLDQAgAiADOgAOIAIgBDoADSACIAVB4AFyOgAMQQMhAAwCCyACIAM6AA8gAiAEOgAOIAIgBUE/cUGAf3I6AA0gAiAAQRJ2QXByOgAMQQQhAAwBCyACIAA6AAxBASEACyABIAJBDGogABBcIQALIAJBEGokACAAC4gCAQR/IABByABqIQMCQAJAAkAgAkGAASAALQDIASIEayIFTQ0AIARFDQECQCAFRQ0AIAMgBGogASAF/AoAAAsgACAAKQNAQoABfDcDQCAAIANCAEIAEAYgAiAFayECIAEgBWohAQwBCwJAIAJFDQAgAyAEaiABIAL8CgAACyACIARqIQUMAQsgAkEHdiACQf8AcSICRWsiBEEHdCEGIAJBgAEgAhshBQJAIARFDQAgBiEEIAEhAgNAIAAgACkDQEKAAXw3A0AgACACQgBCABAGIAJBgAFqIQIgBEGAf2oiBA0ACwsgBUUNACADIAEgBmogBfwKAAAgACAFOgDIAQ8LIAAgBToAyAELggIBBH8gAEEoaiEDAkACQAJAIAJBwAAgAC0AaCIEayIFTQ0AIARFDQECQCAFRQ0AIAMgBGogASAF/AoAAAsgACAAKQMgQsAAfDcDICAAIANBAEEAEAggAiAFayECIAEgBWohAQwBCwJAIAJFDQAgAyAEaiABIAL8CgAACyACIARqIQUMAQsgAkEGdiACQT9xIgJFayIEQQZ0IQYgAkHAACACGyEFAkAgBEUNACAGIQQgASECA0AgACAAKQMgQsAAfDcDICAAIAJBAEEAEAggAkHAAGohAiAEQUBqIgQNAAsLIAVFDQAgAyABIAZqIAX8CgAAIAAgBToAaA8LIAAgBToAaAuUAgICfwF+IwBBEGsiBiQAAkACQAJAIANB//8DSw0AAkACQCABLQBuIgdBAUcNACABLQA0Qf8BcUEDSQ0BCwJAAkAgA0EQSQ0AIAUgA0Fwak8NAQsgAEEGOgABDAMLAkAgAUEYQQAgBxtqIgctABANACAAQQM7AAEMAwsCQCAHKQMIIghCf1INACAAQYMOOwABDAMLQQEhASAGQQhqIAcoAgAgCEEBQQAgAiADIAQgBSAHKAIEKAIYERkAAkAgBi0ACEEBRw0AIAAgBi8ACTsAAQwECyAAIAYoAgw2AgQgByAIQgF8NwMIQQAhAQwDCyAAQYMMOwABDAELIABBBDoAAQtBASEBCyAAIAE6AAAgBkEQaiQAC68CAQV/IwBBIGsiBSQAQQEhBgJAIAAoAgAiByABIAIgACgCBCIIKAIMIgkRBgANAAJAAkAgAC0ACkGAAXENAEEBIQYgB0GMgsQAQQEgCREGAA0CIAMgACAEKAIMEQQARQ0BDAILIAdBjYLEAEECIAkRBgANAUEBIQYgBUEBOgAPIAUgCDYCBCAFIAc2AgAgBUGMg8QANgIUIAUgACkCCDcCGCAFIAVBD2o2AgggBSAFNgIQIAMgBUEQaiAEKAIMEQQADQEgBSgCEEGKgsQAQQIgBSgCFCgCDBEGAA0BCwJAIAINACAALQAKQYABcQ0AQQEhBiAAKAIAQZKCxABBASAAKAIEKAIMEQYADQELIAAoAgBBkYLEAEEBIAAoAgQoAgwRBgAhBgsgBUEgaiQAIAYLggICA38CfiAAQdAAaiEDAkACQAJAIAJBgAEgAC0A0AEiBGsiBUkNACAERQ0BAkAgBUUNACADIARqIAEgBfwKAAALIAAgACkDQEIBfCIGNwNAIAAgACkDSCAGUK18NwNIIAAgA0EBEAQgASAFaiEBIAIgBWshAgwBCwJAIAJFDQAgAyAEaiABIAL8CgAACyACIARqIQQMAQsgAkH/AHEhBAJAIAJBB3YiBUUNACAAIAApA0AiBiAFrXwiBzcDQCAAIAApA0ggByAGVK18NwNIIAAgASAFEAQLIARFDQAgAyABIAJBgP///wdxaiAE/AoAACAAIAQ6ANABDwsgACAEOgDQAQv8AQIBfwF+IwBBwABrIggkACAIIAI2AgQgCCABNgIAIAggBDYCDCAIIAM2AgggCCAAQf8BcUECdCICKAKIqkQ2AhQgCCACKAL8qUQ2AhACQCAFRQ0AIAggBjYCHCAIIAU2AhggCEH+AK1CIIYiCSAIQQhqrYQ3AzggCCAJIAithDcDMCAIQf8ArUIghiAIQRhqrYQ3AyggCEGAAa1CIIYgCEEQaq2ENwMgQauGwAAgCEEgaiAHENgCAAsgCEH+AK1CIIYiCSAIQQhqrYQ3AzAgCCAJIAithDcDKCAIQYABrUIghiAIQRBqrYQ3AyBB9IXAACAIQSBqIAcQ2AIAC4YCAQV/IwBBIGsiAyQAIAJBA2pBAnYiBEEDbCEFAkACQAJAAkAgBA0AQQEhBgwBCxDYAyAFQQEQtQMiBkUNAQsgA0EMakG2tsIAIAEgAiAGIAUgAkEDcSAFEA8CQAJAIAMoAgxBAkcNAEEEIQIgAy0AEEEERg0DQYGAgIB4IQFBASEHIARFDQEgBiAFQQEQqAMMAQsgAygCFCECIAAgBjYCCCAAIAU2AgQgBSACIAUgAkkbIQFBACEHQQwhAgsgACAHNgIAIAAgAmogATYCACADQSBqJAAPC0EBIAUQgQMACyADQcsArUIghkGwucIArYQ3AxhB+IbAACADQRhqQbi5wgAQ2AIAC6ICAQZ/IwBBMGsiASQAAkACQAJAAkACQAJAIAAoAhQiAiAAKAIQIgNPDQAgAEEMaiEEIAAoAgwhBQNAAkAgBSACai0AACIGQXdqDiQAAAQEAAQEBAQEBAQEBAQEBAQEBAQEBAAEBAQEBAQEBAQEBAYDCyAAIAJBAWoiAjYCFCADIAJHDQALCyABQQM2AiQgAUEQaiAAQQxqELcCIAFBJGogASgCECABKAIUENwCIQIMBAsgBkH9AEYNAQsgAUEWNgIkIAFBCGogBBC3AiABQSRqIAEoAgggASgCDBDcAiECDAILIAAgAkEBajYCFEEAIQIMAQsgAUEVNgIkIAFBGGogBBC3AiABQSRqIAEoAhggASgCHBDcAiECCyABQTBqJAAgAgv2AQECfyMAQRBrIgIkACAAKAIAIQACQAJAAkAgASgCCCIDQYCAgBBxDQAgA0GAgIAgcQ0BIAAgARC+ASEADAILIAAoAgAhA0EAIQADQCACQQhqIABqQQdqIANBD3EtAMCARDoAACAAQX9qIQAgA0EEdiIDDQALIAFBAUGmqcQAQQIgAkEIaiAAakEIakEAIABrEFAhAAwBCyAAKAIAIQNBACEAA0AgAkEIaiAAakEHaiADQQ9xLQCoqUQ6AAAgAEF/aiEAIANBBHYiAw0ACyABQQFBpqnEAEECIAJBCGogAGpBCGpBACAAaxBQIQALIAJBEGokACAAC5sCAwN/AX4BfCMAQTBrIgIkAAJAAkACQAJAIAAtAABBfWoOBQEAAAACAAsgAiAAKQMINwMYIAIgACkDADcDECACQRBqIAEQdyEADAILAkACQCAAKwMIIga9IgVC////////////AINC//////////f/AFUNACAGIAJBEGoQISACQRBqayEAIAJBEGohAwwBC0HA3sIAQcPewgAgBUJ/VSIAG0HH3sIAIAVC/////////weDUCIEGyEDQQNBBCAAG0EDIAQbIQALIAIgADYCDCACIAM2AgggAkHbAK1CIIYgAkEIaq2ENwMoIAEoAgAgASgCBEHVp8AAIAJBKGoQaSEADAELIAFB4NTCAEEEEIoDIQALIAJBMGokACAAC5ICAQR/IwBBIGsiAyQAQQEhBAJAIAAtAAQNACAALQAFIQUCQAJAIAAoAgAiBi0ACkGAAXENAEEBIQQgBUEBcUUNASAGKAIAQYOCxABBAiAGKAIEKAIMEQYARQ0BDAILQQEhBAJAIAVBAXENACAGKAIAQY+CxABBASAGKAIEKAIMEQYADQILQQEhBCADQQE6AA8gA0GMg8QANgIUIAMgBikCADcCACADIAYpAgg3AhggAyADQQ9qNgIIIAMgAzYCECABIANBEGogAigCDBEEAA0BIAMoAhBBioLEAEECIAMoAhQoAgwRBgAhBAwBCyABIAYgAigCDBEEACEECyAAQQE6AAUgACAEOgAEIANBIGokACAAC/QBAgJ/AX4jAEEQayICJAAgACgCACEAAkACQAJAIAEoAggiA0GAgIAQcQ0AIANBgICAIHENASAAIAEQvAEhAAwCCyAAKQMAIQRBACEAA0AgAiAAakEPaiAEp0EPcS0AwIBEOgAAIABBf2ohACAEQgSIIgRCAFINAAsgAUEBQaapxABBAiACIABqQRBqQQAgAGsQUCEADAELIAApAwAhBEEAIQADQCACIABqQQ9qIASnQQ9xLQCoqUQ6AAAgAEF/aiEAIARCBIgiBEIAUg0ACyABQQFBpqnEAEECIAIgAGpBEGpBACAAaxBQIQALIAJBEGokACAAC+4BAQZ/IwBBIGsiASQAIAAgACgCFCICQQFqIgM2AhQgAEEMaiEEAkAgAyAAKAIQIgVPDQACQCAEKAIAIANqLQAAQVVqDgMAAQABCyAAIAJBAmoiAzYCFAsCQAJAIAMgBU8NACAAIANBAWoiAjYCFCAAKAIMIgYgA2otAABBUGpB/wFxQQlLDQBBACEDIAIgBU8NAQNAIAYgAmotAABBUGpB/wFxQQlLDQIgACACQQFqIgI2AhQgBSACRw0ADAILCyABQQ02AhQgAUEIaiAEENECIAFBFGogASgCCCABKAIMENwCIQMLIAFBIGokACADC+4BAQZ/IwBBIGsiASQAIAAgACgCFCICQQFqIgM2AhQgAEEMaiEEAkAgAyAAKAIQIgVPDQACQCAEKAIAIANqLQAAQVVqDgMAAQABCyAAIAJBAmoiAzYCFAsCQAJAIAMgBU8NACAAIANBAWoiAjYCFCAAKAIMIgYgA2otAABBUGpB/wFxQQlLDQBBACEDIAIgBU8NAQNAIAYgAmotAABBUGpB/wFxQQlLDQIgACACQQFqIgI2AhQgBSACRw0ADAILCyABQQ02AhQgAUEIaiAEENICIAFBFGogASgCCCABKAIMENwCIQMLIAFBIGokACADC5ACAQR/IwBBkAFrIgMkACADQdAAaiABIAIQYCADQQxqIANB0ABqEPcBIANBADYCeCADQoCAgIAQNwJwIANB/LDAADYCgAEgA0KggICABjcChAEgAyADQfAAajYCfAJAAkAgA0EQaiADKAIMIANB/ABqEMYDDQAgAygCeCEEIAMoAnQhBSADKAJwIQYCQCACRQ0AIAEgAkEBEKgDCwJAAkAgBiAESw0AIAUhAgwBCwJAIAQNAEEBIQIgBSAGQQEQqAMMAQsgBSAGQQEgBBCRAyICRQ0CCyAAIAQ2AgQgACACNgIAIANBkAFqJAAPC0GkscAAQTcgA0GPAWpBlLHAAEHcscAAEK0CAAtBASAEEIEDAAueAgEBfyMAQTBrIgQkAAJAAkACQCABLQDmBkECRg0AIAQgAUHoBWogAiADEGEgBCgCAEGAgICAeEYNASAAIAQoAgg2AgggACAEKQIANwIADAILQaGwwABBFRDQAyEBIABBgICAgHg2AgAgACABNgIEDAELIAQgBC0ABDoADyAEQQA2AhggBEKAgICAEDcCECAEQfywwAA2AiAgBEKggICABjcCJCAEIARBEGo2AhwCQCAEQQ9qIARBHGoQpQINACAEKAIQIQEgBCgCFCICIAQoAhgQ0AMhAwJAIAFFDQAgAiABQQEQqAMLIABBgICAgHg2AgAgACADNgIEDAELQaSxwABBNyAEQS9qQZSxwABB3LHAABCtAgALIARBMGokAAueAgEBfyMAQTBrIgQkAAJAAkACQCABLQDmBkECRg0AIAQgAUHoBWogAiADEDogBCgCAEGAgICAeEYNASAAIAQoAgg2AgggACAEKQIANwIADAILQaGwwABBFRDQAyEBIABBgICAgHg2AgAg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AigCCDYCBCAAQYGAgIB4NgIADAELIAAgAigCDDYCCCAAIAIpAgQ3AgALIAJBEGokAAt/AgF/AX4jAEEgayICJAACQAJAIAAoAgAiACgCDA0AIAAgARCzASEADAELIAJBA61CIIYiAyAAQRBqrYQ3AxggAiADIABBDGqthDcDECACQdoArUIghiAArYQ3AwggASgCACABKAIEQYeEwAAgAkEIahBpIQALIAJBIGokACAAC4cBAAJAAkAgA0EATg0AQQEhAUEEIQJBACEDDAELAkACQAJAAkAgAUUNACACIAFBASADEJEDIQEMAQsCQCADDQBBASEBDAILENgDIANBARC0AyEBCyABDQBBASEBIABBATYCBAwBCyAAIAE2AgRBACEBC0EIIQILIAAgAmogAzYCACAAIAE2AgALbgEGfiAAIANC/////w+DIgUgAUL/////D4MiBn4iByADQiCIIgggBn4iBiAFIAFCIIgiCX58IgVCIIZ8Igo3AwAgACAIIAl+IAUgBlStQiCGIAVCIIiEfCAKIAdUrXwgBCABfiADIAJ+fHw3AwgLjAEBBH8CQAJAAkAgACgCAA4CAAECCyAAKAIIIgFFDQEgACgCBCABQQEQqAMMAQsgAC0ABEEDRw0AIAAoAggiASgCACECAkAgAUEEaigCACIDKAIAIgRFDQAgAiAEEQEACwJAIAMoAgQiBEUNACACIAQgAygCCBCoAwsgAUEMQQQQqAMLIABBFEEEEKgDC4oBAQJ/IwBBwABrIgMkAEEAIQQCQAJAIAItAAANABDYA0HAAEEBELQDIgRFDQEgBEIANwAAIARCADcACCAEQgA3ABAgBEIANwAYIARCADcAICAEQgA3ACggBEIANwAwIARCADcAOAsgAEGQv8AANgIEIAAgBDYCACADQcAAaiQADwtBAUHAABDDAwALkwECAn8BfiMAQSBrIgIkAAJAIAEoAgBBgICAgHhHDQAgASgCDCEDIAJBADYCHCACQoCAgIAQNwIUIAJBFGpBpO7DACADKAIAIgMoAgAgAygCBBBpGiACIAIoAhwiAzYCECACIAIpAhQiBDcDCCABIAM2AgggASAENwIACyAAQaj2wwA2AgQgACABNgIAIAJBIGokAAt5AQR/AkACQCABKAIUIgUgASgCECIGTw0AIAEoAgwhBwJAA0AgByAFai0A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QQhqrYQ3AyggA0HZAK1CIIYgA0EQaq2ENwMgQbeFwAAgA0EgahCHAiEAIANBMGokACAAC20BA38jAEEQayIBJAAgAUEEaiAAKAIAIgIgACgCBCACQQF0IgJBBCACQQRLGyICQQRBFBDwAQJAIAEoAgRBAUcNACABKAIIIAEoAgwQgQMACyABKAIIIQMgACACNgIAIAAgAzYCBCABQRBqJAALbQEDfyMAQRBrIgEkACABQQRqIAAoAgAiAiAAKAIEIAJBAXQiAkEEIAJBBEsbIgJBAUECEPEBAkAgASgCBEEBRw0AIAEoAgggASgCDBCBAwALIAEoAgghAyAAIAI2AgAgACADNgIEIAFBEGokAAt/AwF/AX4BfCMAQRBrIgMkAAJAAkACQAJAIAAoAgAOAwABAgALIAArAwghBSADQQM6AAAgAyAFOQMIDAILIAApAwghBCADQQE6AAAgAyAENwMIDAELIAApAwghBCADQQI6AAAgAyAENwMICyADIAEgAhCgAiEAIANBEGokACAAC5EBAAJAAkACQAJAAkACQAJAAkAgAC0AAA4IAAECAwQFBgcACyABQeSywABBGBCKAw8LIAFB/LLAAEEWEIoDDwsgAUGSs8AAQR8QigMPCyABQbGzwABBFxCKAw8LIAFByLPAAEEcEIoDDwsgAUHks8AAQRIQigMPCyABQfazwABBFRCKAw8LIAFBi7TAAEEUEIoDC4ABAQF/IwBBIGsiAiQAIAJBADYCCCACQoCAgIAQNwIAIAJB/LDAADYCECACQqCAgIAGNwIUIAIgAjYCDAJAIAEgAkEMahCMAkUNAEGkscAAQTcgAkEfakGUscAAQdyxwAAQrQIACyAAIAIoAgg2AgggACACKQIANwIAIAJBIGokAAt6ACAAQgA3AmAgAEIANwJYIABCADcCUCAAQgA3AkggAEIANwJAIABBADYCaCAAQQA2AjggAEEANgIwIABBADYCKCAAQbC6wAA2AiQgAEEBNgIgIAAgASkCADcCACAAIAEpAgg3AgggACABKQIQNwIQIAAgASkCGDcCGAtpAQN/IwBBEGsiASQAIAFBBGogACgCACICIAAoAgQgAkEBdCICQQggAkEISxsiAhCNAgJAIAEoAgRBAUcNACABKAIIIAEoAgwQgQMACyABKAIIIQMgACACNgIAIAAgAzYCBCABQRBqJAALYAECfwJAAkAgAkEQdiACQf//A3FBAEdqIgJAACIDQX9HDQBBACECQQAhBAwBCyACQRB0IgRBcGogBCADQRB0IgJBACAEa0YbIQQLIABBADYCCCAAIAQ2AgQgACACNgIAC2EBAX8jAEEgayICJAAgAkGIq8AANgIMIAIgATYCCCACIAA2AgQgAkECrUIghiACQQhqrYQ3AxggAkEDrUIghiACQQRqrYQ3AxBBmIXAACACQRBqEIUCIQEgAkEgaiQAIAELcAEBfyMAQcAAayIEJAAgACABQn8gAhAGIAMgACkDADcAACADIAApAwg3AAggAyAAKQMQNwAQIAMgACkDGDcAGCADIAApAyA3ACAgAyAAKQMoNwAoIAMgACkDMDcAMCADIAApAzg3ADggBEHAAGokAAtiAQJ/AkACQCAAQXxqKAIAIgNBeHEiBEEEQQggA0EDcSIDGyABakkNAAJAIANFDQAgBCABQSdqSw0CCyAAEE0PC0GU78MAQS5BxO/DABCCAwALQdTvwwBBLkGE8MMAEIIDAAtcAQF/IwBBIGsiBSQAIAUgATYCBCAFIAA2AgAgBSADNgIMIAUgAjYCCCAFQf4ArUIghiAFQQhqrYQ3AxggBUGAAa1CIIYgBa2ENwMQQb6HwAAgBUEQaiAEENgCAAtjAQF/IwBBIGsiAyQAIAIgAi0AAEH4AXE6AAAgAiACLQAfQT9xQcAAcjoAHyADIAIpAAg3AwggAyACKQAQNwMQIAMgAikAADcDACADIAIpABg3AxggACABIAMQFyADQSBqJAALWwEBfwJAAkACQCACIAAoAgAgACgCCCIDa00NACAAIAMgAkEBQQEQ+QEgACgCCCEDDAELIAJFDQELIAJFDQAgACgCBCADaiABIAL8CgAACyAAIAMgAmo2AghBAAtbAQF/AkACQAJAIAIgACgCACAAKAIIIgNrTQ0AIAAgAyACQQFBARD8ASAAKAIIIQMMAQsgAkUNAQsgAkUNACAAKAIEIANqIAEgAvwKAAALIAAgAyACajYCCEEAC10BAX8jAEEQayICJAACQAJAIAAoAgAiAC0AAEEBRw0AIAIgAEEBajYCDCABQYCywABBBCACQQxqQeyxwAAQywEhAAwBCyABQfyxwABBBBCKAyEACyACQRBqJAAgAAtdAQF/IwBBEGsiAiQAAkACQCAAKAIAIgAtAABBAUcNACACIABBAWo2AgwgAUGQucIAQQQgAkEMakH8uMIAEMsBIQAMAQsgAUGMucIAQQQQigMhAAsgAkEQaiQAIAALUwEEfwJAIAAoAggiASAAKAIEIgJPDQAgACgCACEDA0AgAyABai0AACIEQSJGDQEgBEHcAEYNASAEQSBJDQEgACABQQFqIgE2AgggAiABRw0ACwsLVwEBfwJAAkACQCACIAAoAgAgACgCCCIDa00NACAAIAMgAhCIAiAAKAIIIQMMAQsgAkUNAQsgAkUNACAAKAIEIANqIAEgAvwKAAALIAAgAyACajYCCEEAC3AAIABBACkDyL1ANwM4IABBACkDwL1ANwMwIABBACkDuL1ANwMoIABBACkDsL1ANwMgIABBACkDqL1ANwMYIABBACkDoL1ANwMQIABBACkDmL1ANwMIIABBACkDkL1ANwMAIABBwABqQQBBkQH8CwALUQECfyMAQRBrIgIkACACQQhqIAEoAgAgASgCBCIDIAEoAghBAWoiASADIAEgA0kbEGQgAigCDCEBIAAgAigCCDYCACAAIAE2AgQgAkEQaiQAC1EBAn8jAEEQayICJAAgAkEIaiABKAIAIAEoAgQiAyABKAIIQQFqIgEgAyABIANJGxBkIAIoAgwhASAAIAIoAgg2AgAgACABNgIEIAJBEGokAAtPAgF/AX4jAEEgayIDJAAgAyABNgIMIAMgADYCCCADQQOtQiCGIgQgA0EIaq2ENwMYIAMgBCADQQxqrYQ3AxBB0IPAACADQRBqIAIQ2AIAC08CAX8BfiMAQSBrIgMkACADIAE2AgggAyAANgIMIANBA61CIIYiBCADQQxqrYQ3AxggAyAEIANBCGqthDcDEEHEqMAAIANBEGogAhDYAgALUQEBfyMAQRBrIgIkAAJAAkAgACgCDEUNACAAIQEMAQsgAkEIaiABQQxqENICIAAgAigCCCACKAIMENwCIQEgAEEUQQQQqAMLIAJBEGokACABC1EBAX8jAEEQayICJAACQAJAIAAoAgxFDQAgACEBDAELIAJBCGogAUEMahDRAiAAIAIoAgggAigCDBDcAiEBIABBFEEEEKgDCyACQRBqJAAgAQtMAQJ/IwBBEGsiAiQAIAJBCGogACgCDCAAKAIQIgMgACgCFEEBaiIAIAMgACADSRsQZCABIAIoAgggAigCDBDcAiEAIAJBEGokACAAC0oBA39BACEDAkAgAkUNAAJAA0AgAC0AACIEIAEtAAAiBUcNASAAQQFqIQAgAUEBaiEBIAJBf2oiAkUNAgwACwsgBCAFayEDCyADC04AAkAgAUH/AXFFDQACQCAAKAIAIAAoAggiAUcNACAAIAFBAUEBQQEQ+QEgACgCCCEBCyAAIAFBAWo2AgggACgCBCABakH9ADoAAAtBAAtGAAJAAkAgAUEJSQ0AIAEgABCRASEBDAELIAAQDSEBCwJAIAFFDQAgAUF8ai0AAEEDcUUNACAARQ0AIAFBACAA/AsACyABC1QBAX8jAEHAAWsiAiQAIAIgASkAGDcDuAEgAiABKQAQNwOwASACIAEpAAg3A6gBIAIgASkAADcDoAEgAiACQaABahDvAiAAIAIQmAEgAkHAAWokAAtPAQJ/IAAoAgQhAiAAKAIAIQMCQCAAKAIIIgAtAABFDQAgA0GiqcQAQQQgAigCDBEGAEUNAEEBDwsgACABQQpGOgAAIAMgASACKAIQEQQAC1IBAX8jAEEQayICJAAgAiAAKAIAIgBBBGo2AgwgAUHYgMAAQQlB4YDAAEELIABBuIDAAEHsgMAAQQkgAkEMakHIgMAAEOwBIQAgAkEQaiQAIAALUgEBfyMAQRBrIgIkACACIAAoAgAiAEEEajYCDCABQfS1wgBBCUH9tcIAQQsgAEHUtcIAQYi2wgBBCSACQQxqQeS1wgAQ7AEhACACQRBqJAAgAAtJAQF/IwBBEGsiAyQAIANBCGogASgCACABKAIEIAEoAggQZCACIAMoAgggAygCDBDcAiEBIABBAToAACAAIAE2AgQgA0EQaiQAC0kBAX8jAEEQayIDJAAgA0EIaiABKAIAIAEoAgQgASgCCBBkIAIgAygCCCADKAIMENwCIQEgAEEBOwEAIAAgATYCBCADQRBqJAALSQEBfyMAQRBrIgMkACADQQhqIAEoAgAgASgCBCABKAIIEGQgAiADKAIIIAMoAgwQ3AIhASAAQQI2AgAgACABNgIEIANBEGokAAtJAQF/IwBBEGsiAyQAIANBCGogASgCACABKAIEIAEoAggQZCACIAMoAgggAygCDBDcAiEBIABBADYCACAAIAE2AgQgA0EQaiQAC0IBAX8jAEEQayICJAAgAiABNgIEIAIgADYCACACQQGtQiCGIAKthDcDCEGWqMAAIAJBCGoQhQIhASACQRBqJAAgAQtCAQF/IwBBEGsiAiQAIAIgATYCBCACIAA2AgAgAkEBrUIghiACrYQ3AwhBqqjAACACQQhqEIUCIQEgAkEQaiQAIAELUgECf0EAIQFBAEEAKAL8q0QiAkEBajYC/KtEAkAgAkEASA0AQQEhAUEALQDoq0QNAEEAIAA6AOirREEAQQAoAuSrREEBajYC5KtEQQIhAQsgAQtNAQF/IwBBEGsiAiQAIAIgAEEMajYCDCABQaCAwABBDUGtgMAAQQUgAEGAgMAAQbKAwABBBSACQQxqQZCAwAAQ7AEhACACQRBqJAAgAAtGAQF/IwBBIGsiBCQAIAAgAUF/IAIQCCADIAApAgA3AAAgAyAAKQIINwAIIAMgACkCEDcAECADIAApAhg3ABggBEEgaiQAC0cBAX8jAEGgAWsiAiQAIAEgAS0AAEH4AXE6AAAgASABLQAfQT9xQcAAcjoAHyACQZzFwAAgARBLIAAgAhCYASACQaABaiQAC00BAX8jAEEQayICJAAgAiAAQQxqNgIMIAFBvLXCAEENQcm1wgBBBSAAQZy1wgBBzrXCAEEFIAJBDGpBrLXCABDsASEAIAJBEGokACAAC0gCAn8BfCABKAIIIgJBgICAAXEhAyAAKwMAIQQCQCACQYCAgIABcQ0AIAEgBCADQQBHQQAQTw8LIAEgBCADQQBHIAEvAQ4QPAtBAQF/IwBBEGsiAiQAIAJB1gCtQiCGQby+wgCthDcDCCABKAIAIAEoAgRB5obAACACQQhqEGkhASACQRBqJAAgAQtCAQF/IwBBEGsiAiQAIAJBCGogASgCACABKAIEIAEoAggQZCACKAIMIQEgACACKAIINgIAIAAgATYCBCACQRBqJAALQgEBfyMAQRBrIgIkACACQQhqIAEoAgAgASgCBCABKAIIEGQgAigCDCEBIAAgAigCCDYCACAAIAE2AgQgAkEQaiQAC0oBAn8gASgCBCECIAEoAgAhAxDYAwJAQQhBBBC0AyIBDQBBBEEIEMMDAAsgASACNgIEIAEgAzYCACAAQZj2wwA2AgQgACABNgIAC0EBAX8jAEHQAWsiASQAIAFBAUEAQQFBAEEAQcAAEJ4BIAFByABqQQBBgQH8CwAgACABQdAB/AoAACABQdABaiQACz8BAX8jAEHwAGsiASQAIAFBAUEAQQFBAEEAQSAQowEgAUEoakEAQcEA/AsAIAAgAUHwAPwKAAAgAUHwAGokAAs9AQF/IwBBEGsiAiQAIAJBCGogACgCDCAAKAIQIAAoAhQQZCABIAIoAgggAigCDBDcAiEAIAJBEGokACAACz0BAX8jAEEQayICJAAgAkEIaiAAKAIAIAAoAgQgACgCCBBkIAEgAigCCCACKAIMENwCIQAgAkEQaiQAIAALPAEBfyMAQSBrIgMkACADIAE2AhAgAyAANgIMIANBATsBHCADIAI2AhggAyADQQxqNgIUIANBFGoQ7AIAC0EBAX8gACgCACEAAkAgASgCCCICQYCAgBBxDQACQCACQYCAgCBxDQAgACABEP0BDwsgACABEJQCDwsgACABEJUCC0EBAX8gACgCACEAAkAgASgCCCICQYCAgBBxDQACQCACQYCAgCBxDQAgACABEP0BDwsgACABEJQCDwsgACABEJUCCzYAAkAgAWlBAUcNACAAQYCAgIB4IAFrSw0AAkAgAEUNABDYAyAAIAEQtAMiAUUNAQsgAQ8LAAtBAQF/ENgDAkBBFEEEELQDIgMNAEEEQRQQwwMACyADIAI2AhAgAyABNgIMIAMgACgCCDYCCCADIAApAgA3AgAgAwtBAAJAIAAoAgBBgICAgHhGDQAgASAAKAIEIAAoAggQigMPCyABKAIAIAEoAgQgACgCDCgCACIAKAIAIAAoAgQQaQs7AQF/IwBBEGsiBiQAIAYgAjYCDCAGIAE2AgggACAGQQhqQdCAxAAgBkEMakHQgMQAIAMgBCAFEM0BAAs7AQF/IwBBEGsiBiQAIAYgAjYCDCAGIAE2AgggACAGQQhqQeCAxAAgBkEMakHggMQAIAMgBCAFEM0BAAs5AAJAIAJBgIDEAEYNACAAIAIgASgCEBEEAEUNAEEBDwsCQCADDQBBAA8LIAAgAyAEIAEoAgwRBgALOQEBfwJAIAAoAgAiAUUNACAAKAIEIAFBARCoAwsCQCAAKAIMIgFFDQAgACgCECABQQF0QQEQqAMLCzgAIAAgAz4CGCAAIAI+AhAgACADQiCIPgIcIAAgAkIgiD4CFCAAIAEpAAg3AgggACABKQAANwIACzoBAX8CQCABKAIIIgJBgICAEHENAAJAIAJBgICAIHENACAAIAEQvgEPCyAAIAEQnQIPCyAAIAEQnAILOgEBfwJAIAEoAggiAkGAgIAQcQ0AAkAgAkGAgIAgcQ0AIAAgARC+AQ8LIAAgARCdAg8LIAAgARCcAgs2AQF/AkAgAEUNAAJAIAEoAgAiAkUNACAAIAIRAQALIAEoAgQiAkUNACAAIAIgASgCCBCoAwsLLwACQCADaUEBRw0AIAFBgICAgHggA2tLDQAgACABIAMgAhCRAyIDRQ0AIAMPCwALPwAgAEEAKQP4vEA3AxggAEEAKQPwvEA3AxAgAEEAKQPovEA3AwggAEEAKQPgvEA3AwAgAEEgakEAQckA/AsACzkBAX9BASEBAkAgAC0ABA0AIAAoAgAiASgCAEGTgsQAQQEgASgCBCgCDBEGACEBCyAAIAE6AAQgAQsxAQF/AkAgASgCACICRQ0AIAAgAhEBAAsCQCABKAIEIgJFDQAgACACIAEoAggQqAMLCzEBAX8CQCABKAIAIgJFDQAgACACEQEACwJAIAEoAgQiAkUNACAAIAIgASgCCBCoAwsLNAAgASACEAFBACgCxKtEIQJBACgCyKtEIQFBAEIANwLEq0QgACABNgIEIAAgAkEBRjYCAAstAgF/AX4jAEEQayIBJAAgACkCACECIAEgADYCDCABIAI3AgQgAUEEahDSAwALKQEBfyAAQRhqIAAgAC0AbiIBGygCACAAQRxBBCABG2ooAgAoAhwRAQALKQEBfyAAIABBGGogAC0AbiIBGygCACAAQQRBHCABG2ooAgAoAhwRAQALLAAgASABLQAAQfgBcToAACABIAEtAB9BP3FBwAByOgAfIABBnMXAACABEEsLMgEBfyABKAIAQbiGxABBASABKAIEKAIMEQYAIQIgAEEAOgAFIAAgAjoABCAAIAE2AgALKgAgACABKQAYNwAYIAAgASkAEDcAECAAIAEpAAg3AAggACABKQAANwAACyQBAX8jAEEQayICJAAgAiABNgIMIAIgADYCCCACQQhqENEDAAsjAAJAIAAtAAANACABQbipxABBBRBcDwsgAUG9qcQAQQQQXAscACAAKAIAIgBBBGooAgAgAEEIaigCACABEMYDCxwAIAAgAUEuRiAALQAEcjoABCAAKAIAIAEQjQMLHwEBfwJAIAAoAgAiAUEBSA0AIAAoAgQgAUEBEKgDCwsfACAAKAIAIAAoAgRBACgC7KtEIgBB5gAgABsRAwAACx0BAX8CQCAAKAIAIgFFDQAgACgCBCABQQEQqAMLCx0BAX8CQCAAKAIAIgFFDQAgACgCBCABQQEQqAMLCx0BAX8CQCAAKAIAIgFFDQAgACgCBCABQQEQqAMLCx0BAX8CQCAAKAIAIgFFDQAgACgCBCABQQEQqAMLCx0BAX8CQCAAKAIAIgFFDQAgACgCBCABQQEQqAMLCyAAAkAgAEGAgICAeHJBgICAgHhGDQAgASAAQQEQqAMLCx0BAX8CQCAAKAIAIgFFDQAgACgCBCABQQEQqAMLCxgAAkAgAUEJSQ0AIAEgABCRAQ8LIAAQDQsdAQF/AkAgACgCACIBRQ0AIAAoAgQgAUEBEKgDCwsWAAJAIABFDQAgACABEMMDAAsQrQMACxIAIAAgAUEBdEEBciACENgCAAsYACABKAIAIAEoAgQgACgCACAAKAIEEGkLEwAgAEEgNgIEIAAgAUEgajYCAAsWACAAIAEpAhg3AAggACABKQIQNwAACxUBAX8jAEEQayIBIAA6AA8gAS0ADwsTAAJAIAFFDQAgACABIAIQqAMLCxoAIABBACkCjO9DNwIIIABBACkChO9DNwIACxoAIABBACkC/O5DNwIIIABBACkC9O5DNwIACxYAIAAoAgAgASACIAAoAgQoAgwRBgALDwAgACABIAIgAyAEECQACxQAIAAoAgAgASAAKAIEKAIMEQQACxQAIAAoAgAgASAAKAIEKAIQEQQACxEAIAAoAgQgACgCCCABEMYDCxEAIAAoAgAgACgCBCABEMYDCxEAIAAoAgAgACgCBCABEKoDCw0AIAAgASACIAMQOw8LEwAgAEEFNgIEIABB3LrAADYCAAsQACAAQSA2AgQgACABNgIACxMAIABBBjYCBCAAQaG8wAA2AgALEwAgAEEGNgIEIABBp7zAADYCAAsTACAAQQc2AgQgAEG0vMAANgIACxMAIABBBzYCBCAAQa28wAA2AgALEwAgAEEGNgIEIABBxbzAADYCAAsTACAAQQo2AgQgAEG7vMAANgIACxMAIABBwL/AADYCBCAAQQE2AgALEQAgACgCACAAKAIEIAEQxgMLFABBACAANgLIq0RBAEEBNgLEq0QLEQAgACgCACAAKAIEIAEQxgMLEQAgACgCACAAKAIEIAEQqgMLEQAgACgCACAAKAIEIAEQxgMLEAAgACgCACAAKAIEIAEQOQsRACABIAAoAgAgACgCBBCKAwsRACAAKAIAIAAoAgQgARDGAwsTACAAQZj2wwA2AgQgACABNgIACxEAIAEgACgCACAAKAIEEIoDCxEAIAAoAgQgACgCCCABEMYDCxAAIAEgACgCACAAKAIEEFwLDwAgAEH8sMAAIAEgAhBpCwwAIAAgASACEKwCDwsPACAAQfjrwwAgASACEGkLDgAgACACIAEoAgwRBAALCwAgACABENcDGgALDwAgAEGk7sMAIAEgAhBpCxIAQYj5wwBBI0Gc+cMAENgCAAsPACAAQaz5wwAgASACEGkLDwBBuYTEAEErIAAQggMACw8AQaCVxABBMyAAENgCAAsPACAAQYyDxAAgASACEGkLCwAgACMAaiQAIwALDgAgAUH1gMAAQQUQigMLCgAgACABEP8CDwsKACAAIAEQvwIPCwoAIAAgAUEBEBMLDgAgAUGQvMAAQREQigMLCgAgACABQQAQfAsOACABQZG2wgBBEhCKAwsOACABQaO2wgBBExCKAwsNAEGFu8IAQRsQvAMACwoAIAAgARDPAwALDgBBoLvCAEHPABC8AwALDgAgAUGA68MAQQMQigMLDgAgAUGS7MMAQQkQigMLDgAgAUGb7MMAQQgQigMLCgAgASAAEPICAAsMACAAIAEpAgA3AwALCgAgASAAEMEDAAsOACABQbz6wwBBBRCKAwsNACABQeSpxABBGBBcCwoAIAIgACABEFwLDgAgAUGwq8QAQQsQigMLCQAgACABELkDCwkAIAAgARC+AwsJACAAIAEQwAMLCQAgACABEL8DCwkAIAAgARC6AwsIACAAIAEQXwsIACAALQAAGgsIACAAIAEQAgsIACAAIAEQAwsIACAAEPcCAAsIACAAEJgCAAsLAEEAQQE6AMSvRAsJACAAQQA2AgALBgAgABBMCwYAIAAQdQsGABDfAwALAwAPCwQAQSALBABBIAsFAEHAAAsFAEHAAAsFAEGAAQsFAEGAAQsDAAALAgALC9arBAIAQYCAwAALu6sEBQAAAAwAAAAEAAAABgAAAAAAAAAEAAAABAAAAAcAAABGcm9tVXRmOEVycm9yYnl0ZXNlcnJvcgAAAAAABAAAAAQAAAAIAAAAAAAAAAQAAAAEAAAACQAAAFV0ZjhFcnJvcnZhbGlkX3VwX3RvZXJyb3JfbGVuRXJyb3INYmVnaW4gPiBlbmQgKMADID4gwBApIHdoZW4gc2xpY2luZyBgwAFgwAARc3RhcnQgYnl0ZSBpbmRleCDAFiBpcyBvdXQgb2YgYm91bmRzIG9mIGDAAWDAAA9lbmQgYnl0ZSBpbmRleCDAFiBpcyBvdXQgb2YgYm91bmRzIG9mIGDAAWDAABFzdGFydCBieXRlIGluZGV4IMAmIGlzIG5vdCBhIGNoYXIgYm91bmRhcnk7IGl0IGlzIGluc2lkZSDACCAoYnl0ZXMgwAYpIG9mIGDAAWDAAA9lbmQgYnl0ZSBpbmRleCDAJiBpcyBub3QgYSBjaGFyIGJvdW5kYXJ5OyBpdCBpcyBpbnNpZGUgwAggKGJ5dGVzIMAGKSBvZiBgwAFgwADAATrAAS7AABZzbGljZSBpbmRleCBzdGFydHMgYXQgwA0gYnV0IGVuZHMgYXQgwAAgaW5kZXggb3V0IG9mIGJvdW5kczogdGhlIGxlbiBpcyDAEiBidXQgdGhlIGluZGV4IGlzIMAAwAkgYXQgbGluZSDACCBjb2x1bW4gwAAScmFuZ2Ugc3RhcnQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAAQcmFuZ2UgZW5kIGluZGV4IMAiIG91dCBvZiByYW5nZSBmb3Igc2xpY2Ugb2YgbGVuZ3RoIMAAB3N0cmluZyDAAA9pbnZhbGlkIGxlbmd0aCDACywgZXhwZWN0ZWQgwAAPaW52YWxpZCB2YWx1ZTogwAssIGV4cGVjdGVkIMAADmludmFsaWQgdHlwZTogwAssIGV4cGVjdGVkIMAAEGFzc2VydGlvbiBgbGVmdCDAFyByaWdodGAgZmFpbGVkCiAgbGVmdDogwAkKIHJpZ2h0OiDAABBhc3NlcnRpb24gYGxlZnQgwBAgcmlnaHRgIGZhaWxlZDogwAkKICBsZWZ0OiDACQogcmlnaHQ6IMAAD0NhcGFjaXR5RXJyb3I6IMAAKmludGVybmFsIGVycm9yOiBlbnRlcmVkIHVucmVhY2hhYmxlIGNvZGU6IMAAFnNlcmlhbGl6YXRpb24gZmFpbGVkOiDAAMACOiDAAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2ZccmluZy0wLjE3LjE0XHNyY1xhcml0aG1ldGljXG1vbnRnb21lcnkucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxiYXNlNjQtMC4yMi4xXHNyY1xlbmdpbmVcZ2VuZXJhbF9wdXJwb3NlXGRlY29kZV9zdWZmaXgucnMAL3J1c3RjLzU5ODA3NjE2ZTFmYTI1NDA3MjRiZmJhYzE0ZDc5NzZkN2U0YTM4NjAvbGlicmFyeS9jb3JlL3NyYy9udW0vZmx0MmRlYy9zdHJhdGVneS9ncmlzdS5ycwAvcnVzdGMvNTk4MDc2MTZlMWZhMjU0MDcyNGJmYmFjMTRkNzk3NmQ3ZTRhMzg2MC9saWJyYXJ5L2FsbG9jL3NyYy9mbXQucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zlxzbm93LTAuMTAuMFxzcmNccmVzb2x2ZXJzXGRlZmF1bHQucnMAL3J1c3RjLzU5ODA3NjE2ZTFmYTI1NDA3MjRiZmJhYzE0ZDc5NzZkN2U0YTM4NjAvbGlicmFyeS9jb3JlL3NyYy9udW0vZGl5X2Zsb2F0LnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2Zcc25vdy0wLjEwLjBcc3JjXHBhcmFtc1xwYXR0ZXJucy5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXHNub3ctMC4xMC4wXHNyY1x0eXBlcy5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXGN1cnZlMjU1MTktZGFsZWstNC4xLjNcc3JjXGVkd2FyZHMucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxzZXJkZV9qc29uLTEuMC4xNTFcc3JjXGVycm9yLnJzAC9ydXN0Yy81OTgwNzYxNmUxZmEyNTQwNzI0YmZiYWMxNGQ3OTc2ZDdlNGEzODYwL2xpYnJhcnkvY29yZS9zcmMvc2xpY2UvbWVtY2hyLnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2Zcc25vdy0wLjEwLjBcc3JjXGJ1aWxkZXIucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxjdXJ2ZTI1NTE5LWRhbGVrLTQuMS4zXHNyY1xzY2FsYXIucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLnJ1c3R1cFx0b29sY2hhaW5zXHN0YWJsZS14ODZfNjQtcGMtd2luZG93cy1tc3ZjXGxpYi9ydXN0bGliL3NyYy9ydXN0XGxpYnJhcnkvY29yZS9zcmMvc3RyL3BhdHRlcm4ucnMAL3J1c3RjLzU5ODA3NjE2ZTFmYTI1NDA3MjRiZmJhYzE0ZDc5NzZkN2U0YTM4NjAvbGlicmFyeS9jb3JlL3NyYy9zdHIvcGF0dGVybi5ycwAvcnVzdGMvNTk4MDc2MTZlMWZhMjU0MDcyNGJmYmFjMTRkNzk3NmQ3ZTRhMzg2MC9saWJyYXJ5L2NvcmUvc3JjL251bS9mbHQyZGVjL3N0cmF0ZWd5L2RyYWdvbi5ycwAvcnVzdGMvNTk4MDc2MTZlMWZhMjU0MDcyNGJmYmFjMTRkNzk3NmQ3ZTRhMzg2MC9saWJyYXJ5L2NvcmUvc3JjL251bS9iaWdudW0ucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxjaXBoZXItMC40LjRcc3JjXHN0cmVhbS5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wucnVzdHVwXHRvb2xjaGFpbnNcc3RhYmxlLXg4Nl82NC1wYy13aW5kb3dzLW1zdmNcbGliL3J1c3RsaWIvc3JjL3J1c3RcbGlicmFyeS9hbGxvYy9zcmMvc3RyaW5nLnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2Zcd2FzbS1iaW5kZ2VuLTAuMi4xMjZcc3JjXGV4dGVybnJlZi5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXHNub3ctMC4xMC4wXHNyY1xoYW5kc2hha2VzdGF0ZS5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXHNub3ctMC4xMC4wXHNyY1xzeW1tZXRyaWNzdGF0ZS5ycwAvcnVzdGMvNTk4MDc2MTZlMWZhMjU0MDcyNGJmYmFjMTRkNzk3NmQ3ZTRhMzg2MC9saWJyYXJ5L2NvcmUvc3JjL3VuaWNvZGUvcHJpbnRhYmxlLnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2ZcYmFzZTY0LTAuMjIuMVxzcmNcZW5naW5lXGdlbmVyYWxfcHVycG9zZVxkZWNvZGUucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxzZXJkZV9qc29uLTEuMC4xNTFcc3JjXGRlLnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2ZcYmFzZTY0LTAuMjIuMVxzcmNcZW5naW5lXGdlbmVyYWxfcHVycG9zZVxtb2QucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxiYXNlNjQtMC4yMi4xXHNyY1xlbmdpbmVcbW9kLnJzAC9ydXN0Yy81OTgwNzYxNmUxZmEyNTQwNzI0YmZiYWMxNGQ3OTc2ZDdlNGEzODYwL2xpYnJhcnkvY29yZS9zcmMvZm10L21vZC5ycwAvcnVzdGMvNTk4MDc2MTZlMWZhMjU0MDcyNGJmYmFjMTRkNzk3NmQ3ZTRhMzg2MC9saWJyYXJ5L2FsbG9jL3NyYy9yYXdfdmVjL21vZC5ycwAvcnVzdGMvNTk4MDc2MTZlMWZhMjU0MDcyNGJmYmFjMTRkNzk3NmQ3ZTRhMzg2MC9saWJyYXJ5L2NvcmUvc3JjL251bS9mbHQyZGVjL21vZC5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXHNlcmRlX2pzb24tMS4wLjE1MVxzcmNccmVhZC5ycwAvcnVzdC9kZXBzL2RsbWFsbG9jLTAuMi4xMS9zcmMvZGxtYWxsb2MucnMAY3J5cHRvLWNvcmVcc3JjXGxpYi5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXGl0b2EtMS4wLjE4XHNyY1xsaWIucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxibGFrZTItMC4xMC42XHNyY1xsaWIucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxibGFrZTMtMS44LjVcc3JjXGxpYi5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXGFlcy0wLjguNFxzcmNcc29mdFxmaXhzbGljZTMyLnJzABBmbG9hdGluZyBwb2ludCBgwAFgAAtjaGFyYWN0ZXIgYMABYAAJaW50ZWdlciBgwAFgAAlib29sZWFuIGDAAWAAD21pc3NpbmcgZmllbGQgYMABYAARZHVwbGljYXRlIGZpZWxkIGDAAWAAwAE6ACZjb3B5X2Zyb21fc2xpY2U6IHNvdXJjZSBzbGljZSBsZW5ndGggKMArKSBkb2VzIG5vdCBtYXRjaCBkZXN0aW5hdGlvbiBzbGljZSBsZW5ndGggKMABKQDACyAob3MgZXJyb3IgwAEpAAAAAAAAAAAAAAAAAQAAAAoAAABpbnRlcm5hbCBlcnJvcjogZW50ZXJlZCB1bnJlYWNoYWJsZSBjb2RltQ4QAHsAAACiBAAAIgAAALUOEAB7AAAAmAQAACYAAABmYWxzZWF0dGVtcHRlZCB0byB0YWtlIG93bmVyc2hpcCBvZiBSdXN0IHZhbHVlIHdoaWxlIGl0IHdhcyBib3Jyb3dlZHByb3RlY3RwdWxscHVzaHN0cnVjdCBQZXJtaXNzaW9ucyB3aXRoIDMgZWxlbWVudHMAAABbFRAAIgAAAAAAAAAIAAAABAAAAAsAAABidW5kbGVfdmVyc2lvbnByb3RvY29sX21pbnByb3RvY29sX21heHNlcnZlcl9wdWJsaWNfa2V5Y2xpZW50X3ByaXZhdGVfa2V5Y2xpZW50X3B1YmxpY19rZXlkZXZpY2VfaWRkZXZpY2VfbmFtZXJlcG9faWRwZXJtaXNzaW9uc3N0cnVjdCBDbGllbnRCdW5kbGUgd2l0aCAxMCBlbGVtZW50cxgWEAAkAAAA2REQABYAAAAmAQAAIQAAANkREAAWAAAA3gAAACkAAABvZmZzZXRsZW5ndGhoYXNoAAACQUJDREVGR0hJSktMTU5PUFFSU1RVVldYWVphYmNkZWZnaGlqa2xtbm9wcXJzdHV2d3h5ejAxMjM0NTY3ODktX////////////////////////////////////////////////////////////z7//zQ1Njc4OTo7PD3/////////AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBn/////P/8aGxwdHh8gISIjJCUmJygpKissLS4vMDEyM/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9oYW5kc2hha2UgdW5hdmFpbGFibGVoYW5kc2hha2UgYWxyZWFkeSBjb21wbGV0ZWRLU1lOQy1DTElFTlQtMWNsaWVudCBwdWJsaWMga2V5IGRvZXMgbm90IG1hdGNoIHByaXZhdGUga2V5dHJhbnNwb3J0IHVuYXZhaWxhYmxlW3JlZGFjdGVkXU5vaXNlX0lLXzI1NTE5X0NoYUNoYVBvbHlfQkxBS0Uyc0tub3dsZWRnZSBTeW5jIHByb3RvY29sIHYxAAwAAAAMAAAABAAAAA0AAAAOAAAADwAAAAAAAAAAAAAAAQAAABAAAABhIERpc3BsYXkgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3IgdW5leHBlY3RlZGx5ALoLEACLAAAAZAsAAA4AAAAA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ZF91cF90b2Vycm9yX2xlbnN0cnVjdCBQZXJtaXNzaW9uc3N0cnVjdCBDbGllbnRCdW5kbGUAAAJBQkNERUZHSElKS0xNTk9QUVJTVFVWV1hZWmFiY2RlZmdoaWprbG1ub3BxcnN0dXZ3eHl6MDEyMzQ1Njc4OS1f////////////////////////////////////////////////////////////Pv//NDU2Nzg5Ojs8Pf////////8AAQIDBAUGBwgJCgsMDQ4PEBESExQVFhcYGf////8//xobHB0eHyAhIiMkJSYnKCkqKywtLi8wMTIz/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wAAAAAAAAAEAAAABAAAAFIAAABOb25lU29tZVZlYyBpcyBzaXplZCBjb25zZXJ2YXRpdmVseQCUnBAAGwAAAMAPEAB+AAAAAQEAABkAAABTAAAAFAAAAAQAAABUAAAASW52YWxpZCBVVEY4wA8QAH4AAAB/AAAAJAAAAGludmFsaWQgYnVuZGxlIHByZWZpeGludmFsaWQgYnVuZGxlIGVuY29kaW5nYnVuZGxlIGNoZWNrc3VtIG1pc21hdGNoaW52YWxpZCBmcmFtZWZyYW1lIGlzIHRvbyBsYXJnZXVuc3VwcG9ydGVkIHByb3RvY29sIHZlcnNpb25pbnZhbGlkIGlkZW50aWZpZXJudWxsIHBvaW50ZXIgcGFzc2VkIHRvIHJ1c3RyZWN1cnNpdmUgdXNlIG9mIGFuIG9iamVjdCBkZXRlY3RlZCB3aGljaCB3b3VsZCBsZWFkIHRvIHVuc2FmZSBhbGlhc2luZyBpbiBydXN0AEYMEACEAAAAhAAAABEAAABGDBAAhAAAAJIAAAARAAAAbWlkID4gbGVuAAAA3hIQAHYAAAARAgAAEQAAAN4SEAB2AAAAHgMAAB8AAADeEhAAdgAAADsDAAAMAAAA3hIQAHYAAABCAwAAEgAAAN4SEAB2AAAAxAIAAAoAAADeEhAAdgAAAPICAAAoAAAA3hIQAHYAAADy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g/stVANfdyYyvZwUYpN3sH7sw5k6yHdcnuc0QEn+d/nCECHI7TJ4uPNUKTqpZ3ilMKqziJOdeGdeSnA1fNJ4AfZczEIbB3mCM3R/E+I8eTGgqC9MDXJ5PciSO5+QpnlNencKxzTceXCsimb8oBF6jFctgDsJRnpvrThgiot7emVsI3w2N7F6f0csGwSF5XpeWfchReYae9uXOjXrz1B70j2JAuYDhXtGjSuD30S6e0w4+7ELa/B7XwZ6ns6FJHz2hxhGQqdZfPpUz2uJCJB8OCrDxqsKxHzH9HO4Vg35fPjxkGasUC99O5cawGuSY30KPSGwBneYfUyMKVzIlM59sPeZOf0cA36cdQCIPOQ3fgOTAKpL3W1+4ltASk+qon7actAc41TXfpCPBOQbKg1/utmCblE6Qn8pkCPK5ch2fzN0rDwfe6x/oMjrhfPM4X9udWxs////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AAABAAIAAwAEAAUABgAHAAgACQD//////////////////woACwAMAA0ADgAPAP////////////////////////////////////////////////////////////////////8KAAsADAANAA4ADwD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8AABAAIAAwAEAAUABgAHAAgACQAP//////////////////oACwAMAA0ADgAPAA/////////////////////////////////////////////////////////////////////6AAsADAANAA4ADwAP///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////zAREAB9AAAAswEAABoAAAAwERAAfQAAAAACAAATAAAAMBEQAH0AAAAFAgAAMwAAADAREAB9AAAACQIAAD4AAAAwERAAfQAAAA8CAAA6AAAAMBEQAH0AAACrAQAAPQAAADAREAB9AAAApgEAAEUAAAAgYXQgbGluZSAAAADjBxAAfgAAAPcBAAAhAAAA4wcQAH4AAAD7AQAADAAAAOMHEAB+AAAAAgIAACEAAADjBxAAfgAAAAsCAAAqAAAA4wcQAH4AAAAPAgAALAAAAOMHEAB+AAAAFAIAAAkAAABpbmYtaW5mTmFOAACxCRAAjwAAADwGAAAUAAAAsQkQAI8AAAA8BgAAIQAAALEJEACPAAAAMAYAABQAAACxCRAAjwAAADAGAAAhAAAARU9GIHdoaWxlIHBhcnNpbmcgYSBsaXN0RU9GIHdoaWxlIHBhcnNpbmcgYW4gb2JqZWN0RU9GIHdoaWxlIHBhcnNpbmcgYSBzdHJpbmdFT0Ygd2hpbGUgcGFyc2luZyBhIHZhbHVlZXhwZWN0ZWQgYDpgZXhwZWN0ZWQgYCxgIG9yIGBdYGV4cGVjdGVkIGAsYCBvciBgfWBleHBlY3RlZCBpZGVudGV4cGVjdGVkIHZhbHVlZXhwZWN0ZWQgYCJgaW52YWxpZCBlc2NhcGVpbnZhbGlkIG51bWJlcm51bWJlciBvdXQgb2YgcmFuZ2VpbnZhbGlkIHVuaWNvZGUgY29kZSBwb2ludGNvbnRyb2wgY2hhcmFjdGVyIChcdTAwMDAtXHUwMDFGKSBmb3VuZCB3aGlsZSBwYXJzaW5nIGEgc3RyaW5na2V5IG11c3QgYmUgYSBzdHJpbmdpbnZhbGlkIHZhbHVlOiBleHBlY3RlZCBrZXkgdG8gYmUgYSBudW1iZXIgaW4gcXVvdGVzZmxvYXQga2V5IG11c3QgYmUgZmluaXRlIChnb3QgTmFOIG9yICsvLWluZilsb25lIGxlYWRpbmcgc3Vycm9nYXRlIGluIGhleCBlc2NhcGV0cmFpbGluZyBjb21tYXRyYWlsaW5nIGNoYXJhY3RlcnN1bmV4cGVjdGVkIGVuZCBvZiBoZXggZXNjYXBlcmVjdXJzaW9uIGxpbWl0IGV4Y2VlZGVkMBEQAH0AAABcAgAAEwAAADAREAB9AAAAbgIAABkAAADwERAAdQAAAEsBAAABAAAAMDAwMTAyMDMwNDA1MDYwNzA4MDkxMDExMTIxMzE0MTUxNjE3MTgxOTIwMjEyMjIzMjQyNTI2MjcyODI5MzAzMTMyMzMzNDM1MzYzNzM4Mzk0MDQxNDI0MzQ0NDU0NjQ3NDg0OTUwNTE1MjUzNTQ1NTU2NTc1ODU5NjA2MTYyNjM2NDY1NjY2NzY4Njk3MDcxNzI3Mzc0NzU3Njc3Nzg3OTgwODE4MjgzODQ4NTg2ODc4ODg5OTA5MTkyOTM5NDk1OTY5Nzk4OTkAAAAAAAAAAAUFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFZS0zMjQABQBlLTMyMwAFAGUtMzIyAAUAZS0zMjEABQBlLTMyMAAFAGUtMzE5AAUAZS0zMTgABQBlLTMxNwAFAGUtMzE2AAUAZS0zMTUABQBlLTMxNAAFAGUtMzEzAAUAZS0zMTIABQBlLTMxMQAFAGUtMzEwAAUAZS0zMDkABQBlLTMwOAAFAGUtMzA3AAUAZS0zMDYABQBlLTMwNQAFAGUtMzA0AAUAZS0zMDMABQBlLTMwMgAFAGUtMzAxAAUAZS0zMDAABQBlLTI5OQAFAGUtMjk4AAUAZS0yOTcABQBlLTI5NgAFAGUtMjk1AAUAZS0yOTQABQBlLTI5MwAFAGUtMjkyAAUAZS0yOTEABQBlLTI5MAAFAGUtMjg5AAUAZS0yODgABQBlLTI4NwAFAGUtMjg2AAUAZS0yODUABQBlLTI4NAAFAGUtMjgzAAUAZS0yODIABQBlLTI4MQAFAGUtMjgwAAUAZS0yNzkABQBlLTI3OAAFAGUtMjc3AAUAZS0yNzYABQBlLTI3NQAFAGUtMjc0AAUAZS0yNzMABQBlLTI3MgAFAGUtMjcxAAUAZS0yNzAABQBlLTI2OQAFAGUtMjY4AAUAZS0yNjcABQBlLTI2NgAFAGUtMjY1AAUAZS0yNjQABQBlLTI2MwAFAGUtMjYyAAUAZS0yNjEABQBlLTI2MAAFAGUtMjU5AAUAZS0yNTgABQBlLTI1NwAFAGUtMjU2AAUAZS0yNTUABQBlLTI1NAAFAGUtMjUzAAUAZS0yNTIABQBlLTI1MQAFAGUtMjUwAAUAZS0yNDkABQBlLTI0OAAFAGUtMjQ3AAUAZS0yNDYABQBlLTI0NQAFAGUtMjQ0AAUAZS0yNDMABQBlLTI0MgAFAGUtMjQxAAUAZS0yNDAABQBlLTIzOQAFAGUtMjM4AAUAZS0yMzcABQBlLTIzNgAFAGUtMjM1AAUAZS0yMzQABQBlLTIzMwAFAGUtMjMyAAUAZS0yMzEABQBlLTIzMAAFAGUtMjI5AAUAZS0yMjgABQBlLTIyNwAFAGUtMjI2AAUAZS0yMjUABQBlLTIyNAAFAGUtMjIzAAUAZS0yMjIABQBlLTIyMQAFAGUtMjIwAAUAZS0yMTkABQBlLTIxOAAFAGUtMjE3AAUAZS0yMTYABQBlLTIxNQAFAGUtMjE0AAUAZS0yMTMABQBlLTIxMgAFAGUtMjExAAUAZS0yMTAABQBlLTIwOQAFAGUtMjA4AAUAZS0yMDcABQBlLTIwNgAFAGUtMjA1AAUAZS0yMDQABQBlLTIwMwAFAGUtMjAyAAUAZS0yMDEABQBlLTIwMAAFAGUtMTk5AAUAZS0xOTgABQBlLTE5NwAFAGUtMTk2AAUAZS0xOTUABQBlLTE5NAAFAGUtMTkzAAUAZS0xOTIABQBlLTE5MQAFAGUtMTkwAAUAZS0xODkABQBlLTE4OAAFAGUtMTg3AAUAZS0xODYABQBlLTE4NQAFAGUtMTg0AAUAZS0xODMABQBlLTE4MgAFAGUtMTgxAAUAZS0xODAABQBlLTE3OQAFAGUtMTc4AAUAZS0xNzcABQBlLTE3NgAFAGUtMTc1AAUAZS0xNzQABQBlLTE3MwAFAGUtMTcyAAUAZS0xNzEABQBlLTE3MAAFAGUtMTY5AAUAZS0xNjgABQBlLTE2NwAFAGUtMTY2AAUAZS0xNjUABQBlLTE2NAAFAGUtMTYzAAUAZS0xNjIABQBlLTE2MQAFAGUtMTYwAAUAZS0xNTkABQBlLTE1OAAFAGUtMTU3AAUAZS0xNTYABQBlLTE1NQAFAGUtMTU0AAUAZS0xNTMABQBlLTE1MgAFAGUtMTUxAAUAZS0xNTAABQBlLTE0OQAFAGUtMTQ4AAUAZS0xNDcABQBlLTE0NgAFAGUtMTQ1AAUAZS0xNDQABQBlLTE0MwAFAGUtMTQyAAUAZS0xNDEABQBlLTE0MAAFAGUtMTM5AAUAZS0xMzgABQBlLTEzNwAFAGUtMTM2AAUAZS0xMzUABQBlLTEzNAAFAGUtMTMzAAUAZS0xMzIABQBlLTEzMQAFAGUtMTMwAAUAZS0xMjkABQBlLTEyOAAFAGUtMTI3AAUAZS0xMjYABQBlLTEyNQAFAGUtMTI0AAUAZS0xMjMABQBlLTEyMgAFAGUtMTIxAAUAZS0xMjAABQBlLTExOQAFAGUtMTE4AAUAZS0xMTcABQBlLTExNgAFAGUtMTE1AAUAZS0xMTQABQBlLTExMwAFAGUtMTEyAAUAZS0xMTEABQBlLTExMAAFAGUtMTA5AAUAZS0xMDgABQBlLTEwNwAFAGUtMTA2AAUAZS0xMDUABQBlLTEwNAAFAGUtMTAzAAUAZS0xMDIABQBlLTEwMQAFAGUtMTAwAAUAZS05OQAABABlLTk4AAAEAGUtOTcAAAQAZS05NgAABABlLTk1AAAEAGUtOTQAAAQAZS05MwAABABlLTkyAAAEAGUtOTEAAAQAZS05MAAABABlLTg5AAAEAGUtODgAAAQAZS04NwAABABlLTg2AAAEAGUtODUAAAQAZS04NAAABABlLTgzAAAEAGUtODIAAAQAZS04MQAABABlLTgwAAAEAGUtNzkAAAQAZS03OAAABABlLTc3AAAEAGUtNzYAAAQAZS03NQAABABlLTc0AAAEAGUtNzMAAAQAZS03MgAABABlLTcxAAAEAGUtNzAAAAQAZS02OQAABABlLTY4AAAEAGUtNjcAAAQAZS02NgAABABlLTY1AAAEAGUtNjQAAAQAZS02MwAABABlLTYyAAAEAGUtNjEAAAQAZS02MAAABABlLTU5AAAEAGUtNTgAAAQAZS01NwAABABlLTU2AAAEAGUtNTUAAAQAZS01NAAABABlLTUzAAAEAGUtNTIAAAQAZS01MQAABABlLTUwAAAEAGUtNDkAAAQAZS00OAAABABlLTQ3AAAEAGUtNDYAAAQAZS00NQAABABlLTQ0AAAEAGUtNDMAAAQAZS00MgAABABlLTQxAAAEAGUtNDAAAAQAZS0zOQAABABlLTM4AAAEAGUtMzcAAAQAZS0zNgAABABlLTM1AAAEAGUtMzQAAAQAZS0zMwAABABlLTMyAAAEAGUtMzEAAAQAZS0zMAAABABlLTI5AAAEAGUtMjgAAAQAZS0yNwAABABlLTI2AAAEAGUtMjUAAAQAZS0yNAAABABlLTIzAAAEAGUtMjIAAAQAZS0yMQAABABlLTIwAAAEAGUtMTkAAAQAZS0xOAAABABlLTE3AAAEAGUtMTYAAAQAZS0xNQAABABlLTE0AAAEAGUtMTMAAAQAZS0xMgAABABlLTExAAAEAGUtMTAAAAQAZS05AAAAAwBlLTgAAAADAGUtNwAAAAMAZS02AAAAAwBlLTUAAAADAGUtNAAAAAMAZS0zAAAAAwBlLTIAAAADAGUtMQAAAAMAZSswAAAAAwBlKzEAAAADAGUrMgAAAAMAZSszAAAAAwBlKzQAAAADAGUrNQAAAAMAZSs2AAAAAwBlKzcAAAADAGUrOAAAAAMAZSs5AAAAAwBlKzEwAAAEAGUrMTEAAAQAZSsxMgAABABlKzEzAAAEAGUrMTQAAAQAZSsxNQAABABlKzE2AAAEAGUrMTcAAAQAZSsxOAAABABlKzE5AAAEAGUrMjAAAAQAZSsyMQAABABlKzIyAAAEAGUrMjMAAAQAZSsyNAAABABlKzI1AAAEAGUrMjYAAAQAZSsyNwAABABlKzI4AAAEAGUrMjkAAAQAZSszMAAABABlKzMxAAAEAGUrMzIAAAQAZSszMwAABABlKzM0AAAEAGUrMzUAAAQAZSszNgAABABlKzM3AAAEAGUrMzgAAAQAZSszOQAABABlKzQwAAAEAGUrNDEAAAQAZSs0MgAABABlKzQzAAAEAGUrNDQAAAQAZSs0NQAABABlKzQ2AAAEAGUrNDcAAAQAZSs0OAAABABlKzQ5AAAEAGUrNTAAAAQAZSs1MQAABABlKzUyAAAEAGUrNTMAAAQAZSs1NAAABABlKzU1AAAEAGUrNTYAAAQAZSs1NwAABABlKzU4AAAEAGUrNTkAAAQAZSs2MAAABABlKzYxAAAEAGUrNjIAAAQAZSs2MwAABABlKzY0AAAEAGUrNjUAAAQAZSs2NgAABABlKzY3AAAEAGUrNjgAAAQAZSs2OQAABABlKzcwAAAEAGUrNzEAAAQAZSs3MgAABABlKzczAAAEAGUrNzQAAAQAZSs3NQAABABlKzc2AAAEAGUrNzcAAAQAZSs3OAAABABlKzc5AAAEAGUrODAAAAQAZSs4MQAABABlKzgyAAAEAGUrODMAAAQAZSs4NAAABABlKzg1AAAEAGUrODYAAAQAZSs4NwAABABlKzg4AAAEAGUrODkAAAQAZSs5MAAABABlKzkxAAAEAGUrOTIAAAQAZSs5MwAABABlKzk0AAAEAGUrOTUAAAQAZSs5NgAABABlKzk3AAAEAGUrOTgAAAQAZSs5OQAABABlKzEwMAAFAGUrMTAxAAUAZSsxMDIABQBlKzEwMwAFAGUrMTA0AAUAZSsxMDUABQBlKzEwNgAFAGUrMTA3AAUAZSsxMDgABQBlKzEwOQAFAGUrMTEwAAUAZSsxMTEABQBlKzExMgAFAGUrMTEzAAUAZSsxMTQABQBlKzExNQAFAGUrMTE2AAUAZSsxMTcABQBlKzExOAAFAGUrMTE5AAUAZSsxMjAABQBlKzEyMQAFAGUrMTIyAAUAZSsxMjMABQBlKzEyNAAFAGUrMTI1AAUAZSsxMjYABQBlKzEyNwAFAGUrMTI4AAUAZSsxMjkABQBlKzEzMAAFAGUrMTMxAAUAZSsxMzIABQBlKzEzMwAFAGUrMTM0AAUAZSsxMzUABQBlKzEzNgAFAGUrMTM3AAUAZSsxMzgABQBlKzEzOQAFAGUrMTQwAAUAZSsxNDEABQBlKzE0MgAFAGUrMTQzAAUAZSsxNDQABQBlKzE0NQAFAGUrMTQ2AAUAZSsxNDcABQBlKzE0OAAFAGUrMTQ5AAUAZSsxNTAABQBlKzE1MQAFAGUrMTUyAAUAZSsxNTMABQBlKzE1NAAFAGUrMTU1AAUAZSsxNTYABQBlKzE1NwAFAGUrMTU4AAUAZSsxNTkABQBlKzE2MAAFAGUrMTYxAAUAZSsxNjIABQBlKzE2MwAFAGUrMTY0AAUAZSsxNjUABQBlKzE2NgAFAGUrMTY3AAUAZSsxNjgABQBlKzE2OQAFAGUrMTcwAAUAZSsxNzEABQBlKzE3MgAFAGUrMTczAAUAZSsxNzQABQBlKzE3NQAFAGUrMTc2AAUAZSsxNzcABQBlKzE3OAAFAGUrMTc5AAUAZSsxODAABQBlKzE4MQAFAGUrMTgyAAUAZSsxODMABQBlKzE4NAAFAGUrMTg1AAUAZSsxODYABQBlKzE4NwAFAGUrMTg4AAUAZSsxODkABQBlKzE5MAAFAGUrMTkxAAUAZSsxOTIABQBlKzE5MwAFAGUrMTk0AAUAZSsxOTUABQBlKzE5NgAFAGUrMTk3AAUAZSsxOTgABQBlKzE5OQAFAGUrMjAwAAUAZSsyMDEABQBlKzIwMgAFAGUrMjAzAAUAZSsyMDQABQBlKzIwNQAFAGUrMjA2AAUAZSsyMDcABQBlKzIwOAAFAGUrMjA5AAUAZSsyMTAABQBlKzIxMQAFAGUrMjEyAAUAZSsyMTMABQBlKzIxNAAFAGUrMjE1AAUAZSsyMTYABQBlKzIxNwAFAGUrMjE4AAUAZSsyMTkABQBlKzIyMAAFAGUrMjIxAAUAZSsyMjIABQBlKzIyMwAFAGUrMjI0AAUAZSsyMjUABQBlKzIyNgAFAGUrMjI3AAUAZSsyMjgABQBlKzIyOQAFAGUrMjMwAAUAZSsyMzEABQBlKzIzMgAFAGUrMjMzAAUAZSsyMzQABQBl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AAAAPQAAACcAAAAjDhAAkQAAADgAAAAmAAAAIw4QAJEAAACNAAAAGQAAADEPEACOAAAAlgAAAA0AAAAxDxAAjgAAAJcAAAANAAAAMQ8QAI4AAACaAAAADQAAADEPEACOAAAAngAAAA0AAAAxDxAAjgAAAJ8AAAANAAAAMQ8QAI4AAACIAAAAKwAAADEPEACOAAAAhwAAACUAAAAxDxAAjgAAAEIAAAAgAAAAMQ8QAI4AAABAAAAAGwAAAGoAAAAMAAAABAAAAGsAAABsAAAAbQAAAAAAAAAIAAAABAAAAG4AAABvAAAAcAAAAHEAAAByAAAAEAAAAAQAAABzAAAAdAAAAHUAAAB2AAAAbV3L1ixQ62N4QaZXcRuLuRWiXFU0VQfUU3itgVHwo/dhc3NlcnRpb24gZmFpbGVkOiBwc2l6ZSA+PSBzaXplICsgbWluX292ZXJoZWFkAACuERAAKgAAALEEAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogcHNpemUgPD0gc2l6ZSArIG1heF9vdmVyaGVhZAAArhEQACoAAAC3BAAADQAAAGVudGl0eSBub3QgZm91bmRwZXJtaXNzaW9uIGRlbmllZGNvbm5lY3Rpb24gcmVmdXNlZGNvbm5lY3Rpb24gcmVzZXRob3N0IHVucmVhY2hhYmxlbmV0d29yayB1bnJlYWNoYWJsZWNvbm5lY3Rpb24gYWJvcnRlZG5vdCBjb25uZWN0ZWRhZGRyZXNzIGluIHVzZWFkZHJlc3Mgbm90IGF2YWlsYWJsZW5ldHdvcmsgZG93bmJyb2tlbiBwaXBlZW50aXR5IGFscmVhZHkgZXhpc3Rzb3BlcmF0aW9uIHdvdWxkIGJsb2Nrbm90IGEgZGlyZWN0b3J5aXMgYSBkaXJlY3RvcnlkaXJlY3Rvcnkgbm90IGVtcHR5cmVhZC1vbmx5IGZpbGVzeXN0ZW0gb3Igc3RvcmFnZSBtZWRpdW1maWxlc3lzdGVtIGxvb3Agb3IgaW5kaXJlY3Rpb24gbGltaXQgKGUuZy4gc3ltbGluayBsb29wKXN0YWxlIG5ldHdvcmsgZmlsZSBoYW5kbGVpbnZhbGlkIGlucHV0IHBhcmFtZXRlcmludmFsaWQgZGF0YXRpbWVkIG91dHdyaXRlIHplcm9ubyBzdG9yYWdlIHNwYWNlc2VlayBvbiB1bnNlZWthYmxlIGZpbGVxdW90YSBleGNlZWRlZGZpbGUgdG9vIGxhcmdlcmVzb3VyY2UgYnVzeWV4ZWN1dGFibGUgZmlsZSBidXN5ZGVhZGxvY2tjcm9zcy1kZXZpY2UgbGluayBvciByZW5hbWV0b28gbWFueSBsaW5rc2ludmFsaWQgZmlsZW5hbWVhcmd1bWVudCBsaXN0IHRvbyBsb25nb3BlcmF0aW9uIGludGVycnVwdGVkdW5zdXBwb3J0ZWR1bmV4cGVjdGVkIGVuZCBvZiBmaWxlb3V0IG9mIG1lbW9yeWluIHByb2dyZXNzb3RoZXIgZXJyb3J1bmNhdGVnb3JpemVkIGVycm9yb3BlcmF0aW9uIHN1Y2Nlc3NmdWwAAAAAAAAACAAAAAQAAAB3AAAAagAAAAwAAAAEAAAAeAAAABAAAAARAAAAEgAAABAAAAAQAAAAEwAAABIAAAANAAAADgAAABUAAAAMAAAACwAAABUAAAAVAAAADwAAAA4AAAATAAAAJgAAADgAAAAZAAAAFwAAAAwAAAAJAAAACgAAABAAAAAXAAAADgAAAA4AAAANAAAAFAAAAAgAAAAbAAAADgAAABAAAAAWAAAAFQAAAAsAAAAWAAAADQAAAAsAAAALAAAAEwAAABT4EAAk+BAANfgQAEf4EABX+BAAZ/gQAHr4EACM+BAAmfgQAKf4EAC8+BAAyPgQANP4EADo+BAA/fgQAAz5EAAa+RAALfkQAFP5EACL+RAApPkQALv5EADH+RAA0PkQANr5EADq+RAAAfoQAA/6EAAd+hAAKvoQAD76EABG+hAAYfoQAG/6EAB/+hAAlfoQAKr6EAC1+hAAy/oQANj6EADj+hAA7voQAGNhcGFjaXR5IG92ZXJmbG93AAAAixAQAFAAAAAcAAAABQAAAHkAAAAMAAAABAAAAHoAAAB7AAAAfAAAAAAAAAAAAAAAAQAAAH0AAABhIGZvcm1hdHRpbmcgdHJhaXQgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3Igd2hlbiB0aGUgdW5kZXJseWluZyBzdHJlYW0gZGlkIG5vdAAARQUQAEgAAACPAgAADgAAAEVycm9yAHAABwAtAQEBAgECAQFICzAVEAFlBwIGAgIBBCMBHhtbCzoJCQEYBAEJAQMBBSsDOwkqGAEgNwEBAQQIBAEDBwoCHQE6AQEBAgQIAQkBCgIaAQICOQEEAgQCAgMDAR4CAwELAjkBBAUBAgQBFAIWBgEBOgEBAgEECAEHAwoCHgE7AQEBDAEJASgBAwE3AQEDBQMBBAcCCwIdAToBAgIBAQMDAQQHAgsCHAI5AgEBAgQIAQkBCgIdAUgBBAECAwEBCAFRAQIHDAhiAQIJCwdJAhsBAQEBATcOAQUBAgULASQJAWYEAQYBAgICGQIEAxAEDQECAgYBDwEAAwAEHAMdAh4CQAIBBwgBAgsJAS0DAQF1AiIBdgMEAgkBBgPbAgIBOgEBBwEBAQECCAYKAgEwLgIMFAQwCgQDJgkMAiAEAgY4AQECAwEBBTgIAgKYAwENAQcEAQYBAwLGQAABwyEAA40BYCAABmkCAAQBCiACUAIAAQMBBAEZAgUBlwIaEg0BJggZCwEBLAMwAQIEAgICASQBQwYCAgICDAEIAS8BMwEBAwICBQIBASoCCAHuAQIBBAEAAQAQEBAAAgAB4gGVBQADAQIFBCgDBAGlAgAEQQUAAk0GRgsxBHsBNg8pAQICCgMxBAICBwE9AyQFAQg+AQwCNAkBAQgEAgFfAwIEBgECAZ0BAwgVAjkCAQEBAQwBCQEOBwMFQwECBgEBAgEBAwQDAQEOAlUIAgMBARcBUQECBgEBAgEBAgEC6wECBAYCAQIbAlUIAgEBAmoBAQECCGUBAQECBAEFAAkBAvUBCgQEAZAEAgIEASAKKAYCBAgBCQYCAy4NAQLGAQEDAQHJBwEGAQFSFgIHAQIBAnoGAwEBAgEHAQFIAgMBAQEAAgsCNAUFAxcBAAEGDwAMAwMABTsHAAE/BFEBCwIAAgAuAhcABQMGCAgCBx4ElAMANwQyCAEOARYFAQ8ABwERAgcBAgEFZAGgBwABPQQABP4C8wECAQcCBQEAB20HAGCA8AAwMTIzNDU2Nzg5YWJjZGVmAAAAAAQAAAAEAAAAhAAAAAAAAAAEAAAABAAAAIUAAABhc3NlcnRpb24gZmFpbGVkOiBwYXJ0cy5sZW4oKSA+PSA0YXNzZXJ0aW9uIGZhaWxlZDogYnVmLmxlbigpID49IE1BWF9TSUdfRElHSVRTLStOYU5pbmYwMC5hc3NlcnRpb24gZmFpbGVkOiBidWYubGVuKCkgPj0gbWF4bGVuANwQEABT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");

// src/crypto.ts
var initialized = null;
async function initializeCrypto() {
  initialized ??= Promise.resolve().then(() => {
    initSync({ module: knowledge_sync_crypto_bg_default });
  });
  await initialized;
}
var CryptoSession = class {
  inner;
  constructor(bundle) {
    this.inner = new ClientCryptoSession(bundle);
  }
  writeHandshake(payload) {
    return this.inner.write_handshake(payload);
  }
  readHandshake(payload) {
    return this.inner.read_handshake(payload);
  }
  encrypt(payload) {
    return this.inner.encrypt(payload);
  }
  decrypt(payload) {
    return this.inner.decrypt(payload);
  }
  free() {
    this.inner.free();
  }
};
function describeClientBundle(bundle) {
  return JSON.parse(describe_client_bundle(bundle));
}
function createClientBundle(serverPublicKey, repoId, deviceId, deviceName, permissions) {
  return create_client_bundle(serverPublicKey, repoId, deviceId, deviceName, JSON.stringify(permissions));
}
function hashBytes(bytes) {
  return hash_bytes(bytes);
}
function describeFile(path, bytes, maximumChunkSize) {
  const max = Math.max(128 * 1024, Math.min(512 * 1024, maximumChunkSize));
  const average = Math.min(256 * 1024, max / 2);
  const min = Math.min(64 * 1024, average / 2);
  const chunks = JSON.parse(chunk_manifest_json(bytes, min, average, max));
  const pieces = chunks.map((chunk) => ({
    ref: { hash: chunk.hash, size: chunk.length },
    bytes: bytes.slice(chunk.offset, chunk.offset + chunk.length)
  }));
  return {
    entry: {
      path,
      size: bytes.length,
      content_hash: hashBytes(bytes),
      chunks: pieces.map((piece) => piece.ref)
    },
    pieces
  };
}

// src/commit-message.ts
function buildCommitMessage(template, files, now = /* @__PURE__ */ new Date()) {
  const count2 = Math.max(0, Math.trunc(files));
  const normalized = template.trim() || "notes: update {{numFiles}} {{fileWord}}";
  return normalized.replaceAll("{{date}}", now.toISOString().slice(0, 10)).replaceAll("{{time}}", now.toLocaleTimeString()).replaceAll("{{numFiles}}", String(count2)).replaceAll("{{fileWord}}", count2 === 1 ? "file" : "files");
}

// src/modals.ts
var import_obsidian = require("obsidian");
var DevicePairingModal = class extends import_obsidian.Modal {
  constructor(app, owner, closed) {
    super(app);
    this.owner = owner;
    this.closed = closed;
  }
  owner;
  closed;
  invitation = "";
  busy = false;
  onOpen() {
    this.modalEl.addClass("knowledge-sync-modal", "knowledge-sync-pairing-modal");
    this.titleEl.setText("\u8FDE\u63A5 Knowledge Sync");
    const input = this.contentEl.createEl("textarea", {
      cls: "knowledge-sync-invite-input",
      attr: { placeholder: "KSYNC-INVITE-1:\u2026", "aria-label": "\u4E00\u6B21\u6027\u8BBE\u5907\u914D\u5BF9\u4FE1\u606F" }
    });
    input.addEventListener("input", () => {
      this.invitation = input.value.trim();
    });
    const actions = this.contentEl.createDiv({ cls: "knowledge-sync-actions" });
    const cancel = actions.createEl("button", { text: "\u53D6\u6D88" });
    cancel.onclick = () => this.close();
    const pair = actions.createEl("button", { text: "\u914D\u5BF9\u5E76\u4E0B\u8F7D", cls: "mod-cta" });
    pair.onclick = () => {
      if (this.busy) return;
      if (!this.invitation) {
        input.focus();
        input.addClass("knowledge-sync-invalid");
        return;
      }
      this.busy = true;
      pair.disabled = true;
      cancel.disabled = true;
      pair.setText("\u6B63\u5728\u914D\u5BF9\u2026");
      void this.owner.pairDevice(this.invitation).then(async (result) => {
        this.close();
        new import_obsidian.Notice(result.serverEmpty ? `\u8BBE\u5907\u5DF2\u8FDE\u63A5\uFF1B\u670D\u52A1\u5668\u4ED3\u5E93\u4E3A\u7A7A\uFF0C\u672C\u673A ${result.preserved} \u4E2A\u6587\u4EF6\u4FDD\u6301\u4E3A\u5F85\u63D0\u4EA4\u53D8\u5316` : `\u8BBE\u5907\u5DF2\u8FDE\u63A5\uFF1B\u4E0B\u8F7D ${result.changed} \u9879\uFF0C\u4FDD\u7559\u672C\u673A\u72EC\u6709 ${result.preserved} \u9879`);
        await this.owner.openSourceControl();
      }).catch((error) => {
        new import_obsidian.Notice(error instanceof Error ? error.message : String(error), 1e4);
        this.busy = false;
        pair.disabled = false;
        cancel.disabled = false;
        pair.setText("\u914D\u5BF9\u5E76\u4E0B\u8F7D");
      });
    };
    window.setTimeout(() => input.focus(), 0);
  }
  onClose() {
    this.contentEl.empty();
    this.closed();
  }
};
var CommitModal = class extends import_obsidian.Modal {
  resolve;
  message;
  constructor(app, resolve, suggestedMessage) {
    super(app);
    this.resolve = resolve;
    this.message = suggestedMessage;
  }
  onOpen() {
    this.modalEl.addClass("knowledge-sync-modal");
    this.titleEl.setText("Commit / Push");
    new import_obsidian.Setting(this.contentEl).setName("\u63D0\u4EA4\u8BF4\u660E").addText((text) => {
      text.setPlaceholder("\u4F8B\u5982\uFF1Adocs: \u5B8C\u6210\u5BF9\u8C61\u6A21\u578B\u7B14\u8BB0");
      text.setValue(this.message);
      text.onChange((value) => {
        this.message = value;
      });
      window.setTimeout(() => {
        text.inputEl.focus();
        text.inputEl.select();
      }, 0);
    });
    const actions = this.contentEl.createDiv({ cls: "knowledge-sync-actions" });
    const submit = actions.createEl("button", { text: "Commit / Push", cls: "mod-cta" });
    submit.addEventListener("click", () => {
      const message = this.message.trim();
      if (!message) {
        submit.addClass("knowledge-sync-invalid");
        return;
      }
      const resolve = this.resolve;
      this.resolve = null;
      resolve?.(message);
      this.close();
    });
    const cancel = actions.createEl("button", { text: "\u53D6\u6D88" });
    cancel.addEventListener("click", () => this.close());
  }
  onClose() {
    this.resolve?.(null);
    this.resolve = null;
    this.contentEl.empty();
  }
};
function requestCommitMessage(app, suggestedMessage) {
  return new Promise((resolve) => new CommitModal(app, resolve, suggestedMessage).open());
}

// src/binary.ts
var encoder = new TextEncoder();
var decoder = new TextDecoder("utf-8", { fatal: true });
function encodePlain(header, payload = new Uint8Array()) {
  const json = encoder.encode(JSON.stringify(header));
  if (json.length > 256 * 1024) throw new Error("\u8BF7\u6C42\u5934\u8D85\u8FC7\u534F\u8BAE\u4E0A\u9650");
  const output = new Uint8Array(8 + json.length + payload.length);
  output.set(encoder.encode("KSP1"), 0);
  new DataView(output.buffer).setUint32(4, json.length, false);
  output.set(json, 8);
  output.set(payload, 8 + json.length);
  return output;
}
function decodePlain(input) {
  if (input.length < 8 || decoder.decode(input.subarray(0, 4)) !== "KSP1") throw new Error("\u670D\u52A1\u5668\u8FD4\u56DE\u4E86\u65E0\u6548\u7684\u534F\u8BAE\u5E27");
  const headerLength = new DataView(input.buffer, input.byteOffset, input.byteLength).getUint32(4, false);
  if (headerLength > 256 * 1024 || input.length < 8 + headerLength) throw new Error("\u670D\u52A1\u5668\u8FD4\u56DE\u7684\u534F\u8BAE\u5E27\u957F\u5EA6\u65E0\u6548");
  const header = JSON.parse(decoder.decode(input.subarray(8, 8 + headerLength)));
  return { header, payload: input.slice(8 + headerLength) };
}
function encodeHandshake(nonce, bucket, cookie, message) {
  if (nonce.length !== 16 || cookie.length !== 32 || message.length > 64 * 1024) throw new Error("\u63E1\u624B\u53C2\u6570\u65E0\u6548");
  const output = new Uint8Array(64 + message.length);
  output.set(encoder.encode("KSH1"), 0);
  output.set(nonce, 4);
  new DataView(output.buffer).setBigUint64(20, bucket, false);
  output.set(cookie, 28);
  new DataView(output.buffer).setUint32(60, message.length, false);
  output.set(message, 64);
  return output;
}
function encodeSync(sessionId, counter, ciphertext) {
  const output = new Uint8Array(28 + ciphertext.length);
  output.set(encoder.encode("KSY1"), 0);
  output.set(uuidToBytes(sessionId), 4);
  new DataView(output.buffer).setBigUint64(20, counter, false);
  output.set(ciphertext, 28);
  return output;
}
function decodeSync(input) {
  if (input.length < 28 || decoder.decode(input.subarray(0, 4)) !== "KSY1") throw new Error("\u670D\u52A1\u5668\u8FD4\u56DE\u4E86\u65E0\u6548\u7684\u52A0\u5BC6\u5E27");
  const view = new DataView(input.buffer, input.byteOffset, input.byteLength);
  return { sessionId: bytesToUuid(input.subarray(4, 20)), counter: view.getBigUint64(20, false), ciphertext: input.slice(28) };
}
function uuid() {
  if (typeof globalThis.crypto?.randomUUID === "function") return globalThis.crypto.randomUUID();
  const bytes = randomBytes(16);
  bytes[6] = bytes[6] & 15 | 64;
  bytes[8] = bytes[8] & 63 | 128;
  return bytesToUuid(bytes);
}
function randomBytes(length) {
  if (!globalThis.crypto?.getRandomValues) throw new Error("\u5F53\u524D Obsidian \u8FD0\u884C\u73AF\u5883\u4E0D\u63D0\u4F9B\u5B89\u5168\u968F\u673A\u6570");
  return globalThis.crypto.getRandomValues(new Uint8Array(length));
}
function base64url(input) {
  let binary = "";
  for (const byte of input) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/u, "");
}
function base64urlDecode(input) {
  if (!/^[A-Za-z0-9_-]*$/u.test(input)) throw new Error("Base64URL \u5185\u5BB9\u65E0\u6548");
  const padded = input.replaceAll("-", "+").replaceAll("_", "/").padEnd(Math.ceil(input.length / 4) * 4, "=");
  const binary = atob(padded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}
function exactArrayBuffer(bytes) {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}
function uuidToBytes(value) {
  const hex = value.replaceAll("-", "");
  if (!/^[0-9a-f]{32}$/iu.test(hex)) throw new Error("\u4F1A\u8BDD ID \u65E0\u6548");
  return Uint8Array.from(hex.match(/../gu) ?? [], (pair) => Number.parseInt(pair, 16));
}
function bytesToUuid(bytes) {
  if (bytes.length !== 16) throw new Error("UUID \u957F\u5EA6\u65E0\u6548");
  const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

// src/invitation.ts
var encoder2 = new TextEncoder();
var decoder2 = new TextDecoder("utf-8", { fatal: true });
var PREFIX = "KSYNC-INVITE-1:";
function encodeInvitation(invitation) {
  const body = encoder2.encode(JSON.stringify(invitation));
  return `${PREFIX}${base64url(body)}.${checksum(body)}`;
}
function decodeInvitation(encoded) {
  const value = encoded.trim();
  if (!value.startsWith(PREFIX)) throw new Error("\u914D\u5BF9\u4FE1\u606F\u524D\u7F00\u65E0\u6548");
  const [bodyText, checksum2] = value.slice(PREFIX.length).split(".");
  if (!bodyText || !checksum2 || checksum2.length !== 16) throw new Error("\u914D\u5BF9\u4FE1\u606F\u683C\u5F0F\u65E0\u6548");
  const body = base64urlDecode(bodyText);
  if (checksumBytes(body) !== checksum2) throw new Error("\u914D\u5BF9\u4FE1\u606F\u6821\u9A8C\u5931\u8D25\uFF0C\u5185\u5BB9\u53EF\u80FD\u5DF2\u635F\u574F");
  const invitation = JSON.parse(decoder2.decode(body));
  if (invitation.version !== 1 || !invitation.serverAddress || !Number.isInteger(invitation.port) || invitation.port < 1 || invitation.port > 65535 || !invitation.serverPublicKey || !invitation.repoId || !invitation.deviceName || !invitation.token || invitation.expiresUnixMs <= Date.now()) throw new Error("\u914D\u5BF9\u4FE1\u606F\u65E0\u6548\u6216\u5DF2\u7ECF\u8FC7\u671F");
  return invitation;
}
function checksum(bytes) {
  return checksumBytes(bytes);
}
function checksumBytes(bytes) {
  let hash = 0xcbf29ce484222325n;
  for (const byte of bytes) hash = BigInt.asUintN(64, (hash ^ BigInt(byte)) * 0x100000001b3n);
  return hash.toString(16).padStart(16, "0");
}

// src/path-policy.ts
var secretExtension = /\.(?:pem|key)$/iu;
var privateKeyName = /(?:^|\/)(?:id_rsa|id_ed25519)(?:\.|$)/iu;
function shouldSyncPath(input) {
  const path = input.replaceAll("\\", "/").replace(/^\.\//u, "");
  const lower = path.toLowerCase();
  if (!path || path.startsWith("/") || path.split("/").some((part) => !part || part === "." || part === "..")) return false;
  if (lower === ".git" || lower.startsWith(".git/") || lower === ".trash" || lower.startsWith(".trash/")) return false;
  if (lower === ".knowledge-notebook-src" || lower.startsWith(".knowledge-notebook-src/") || lower.split("/").includes("node_modules") || lower.split("/").includes("target")) return false;
  if (lower === ".knowledge-sync-recovery" || lower.startsWith(".knowledge-sync-recovery/")) return false;
  if (lower === ".knowledge-sync-index" || lower.startsWith(".knowledge-sync-index/")) return false;
  if (lower === ".obsidian/plugins/knowledge-sync" || lower.startsWith(".obsidian/plugins/knowledge-sync/")) return false;
  if (lower === ".obsidian-mobile/plugins/knowledge-sync" || lower.startsWith(".obsidian-mobile/plugins/knowledge-sync/")) return false;
  if (lower.endsWith("/workspace.json") || lower.endsWith("/workspace-mobile.json")) return false;
  if (lower.includes("/plugins/knowledge-notebook-tools/device-cache/") || lower.includes("/plugins/knowledge-notebook-tools/recovery/")) return false;
  if (lower.endsWith(".local.json") && lower.includes("/plugins/knowledge-notebook-tools/")) return false;
  if (lower === ".env" || lower.startsWith(".env.") || secretExtension.test(path) || privateKeyName.test(path)) return false;
  return true;
}
function isIgnoredPath(input, rules) {
  const path = input.replaceAll("\\", "/").replace(/^\.\//u, "");
  for (const raw of rules) {
    const rule = raw.trim().replaceAll("\\", "/").replace(/^\.\//u, "");
    if (!rule || rule.startsWith("#")) continue;
    if (!rule.includes("*")) {
      const prefix = rule.replace(/\/+$/u, "");
      if (path === prefix || path.startsWith(`${prefix}/`)) return true;
      continue;
    }
    const pattern = rule.split("*").map((part) => part.replace(/[\\^$.*+?()[\]{}|]/gu, "\\$&")).join(".*");
    if (new RegExp(`^${pattern}$`, "iu").test(path)) return true;
  }
  return false;
}
function crossPlatformPathError(input) {
  const path = input.replaceAll("\\", "/");
  if (path !== path.normalize("NFC")) return "\u8DEF\u5F84\u4E0D\u662F NFC Unicode \u89C4\u8303\u5F62\u5F0F";
  for (const component of path.split("/")) {
    if (!component || component === "." || component === "..") return "\u8DEF\u5F84\u5305\u542B\u7A7A\u7EC4\u4EF6\u6216\u8DF3\u7EA7\u7EC4\u4EF6";
    if (new TextEncoder().encode(component).length > 255) return "\u5355\u4E2A\u8DEF\u5F84\u7EC4\u4EF6\u8D85\u8FC7 255 \u5B57\u8282";
    if (/[<>:"|?*\u0000-\u001f]/u.test(component)) return "\u8DEF\u5F84\u5305\u542B Windows \u4E0D\u652F\u6301\u7684\u5B57\u7B26";
    if (/[ .]$/u.test(component)) return "\u8DEF\u5F84\u7EC4\u4EF6\u4E0D\u80FD\u4EE5\u7A7A\u683C\u6216\u53E5\u70B9\u7ED3\u5C3E";
    const stem = component.split(".")[0]?.toUpperCase() ?? "";
    if (/^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])$/u.test(stem)) return "\u8DEF\u5F84\u4F7F\u7528\u4E86 Windows \u4FDD\u7559\u540D\u79F0";
  }
  return null;
}
function canonicalPathKey(path) {
  return path.replaceAll("\\", "/").normalize("NFC").toLowerCase();
}

// src/settings.ts
var import_obsidian3 = require("obsidian");

// src/views.ts
var import_obsidian2 = require("obsidian");

// src/diff.ts
function decodeText2(bytes) {
  if (bytes === null) return { text: "", lines: [] };
  if (bytes.some((value) => value === 0)) return null;
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes).replaceAll("\r\n", "\n");
    return { text, lines: text.length ? text.split("\n") : [] };
  } catch {
    return null;
  }
}
function diffLines(before, after) {
  return collapseContext(diffLinesFull(before, after), 4);
}
function diffLinesFull(before, after) {
  const product = before.length * after.length;
  if (product > 2e6) return coarseDiff(before, after);
  const rows = before.length + 1;
  const columns = after.length + 1;
  const table = new Uint32Array(rows * columns);
  for (let left2 = before.length - 1; left2 >= 0; left2 -= 1) {
    for (let right2 = after.length - 1; right2 >= 0; right2 -= 1) {
      const offset = left2 * columns + right2;
      table[offset] = before[left2] === after[right2] ? table[(left2 + 1) * columns + right2 + 1] + 1 : Math.max(table[(left2 + 1) * columns + right2], table[left2 * columns + right2 + 1]);
    }
  }
  const output = [];
  let left = 0;
  let right = 0;
  while (left < before.length || right < after.length) {
    if (left < before.length && right < after.length && before[left] === after[right]) {
      output.push({ kind: "equal", oldNumber: left + 1, newNumber: right + 1, text: before[left] });
      left += 1;
      right += 1;
    } else if (right < after.length && (left >= before.length || table[left * columns + right + 1] > table[(left + 1) * columns + right])) {
      output.push({ kind: "added", oldNumber: null, newNumber: right + 1, text: after[right] });
      right += 1;
    } else {
      output.push({ kind: "deleted", oldNumber: left + 1, newNumber: null, text: before[left] });
      left += 1;
    }
  }
  return output;
}
function diffHunks(before, after, context = 3) {
  const lines = diffLinesFull(before, after);
  const changed = lines.flatMap((line, index) => line.kind === "equal" ? [] : [index]);
  if (!changed.length) return [];
  const groups2 = [];
  for (const index of changed) {
    const previous = groups2.at(-1);
    if (!previous || index > previous.end + 1) groups2.push({ start: index, end: index });
    else previous.end = index;
  }
  return groups2.map((group, index) => ({
    index,
    changeStart: group.start,
    changeEnd: group.end,
    lines: lines.slice(Math.max(0, group.start - context), Math.min(lines.length, group.end + context + 1))
  }));
}
function applyDiffHunk(before, after, hunkIndex, forward) {
  const lines = diffLinesFull(before, after);
  const hunk = diffHunks(before, after).find((item) => item.index === hunkIndex);
  if (!hunk) throw new Error("\u5DEE\u5F02\u5757\u5DF2\u7ECF\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5");
  const output = [];
  for (const [index, line] of lines.entries()) {
    const selected = index >= hunk.changeStart && index <= hunk.changeEnd;
    if (line.kind === "equal") output.push(line.text);
    else if (line.kind === "deleted") {
      if (forward ? !selected : selected) output.push(line.text);
    } else if (forward ? selected : !selected) output.push(line.text);
  }
  return output;
}
function coarseDiff(before, after) {
  let prefix = 0;
  while (prefix < before.length && prefix < after.length && before[prefix] === after[prefix]) prefix += 1;
  let suffix = 0;
  while (suffix < before.length - prefix && suffix < after.length - prefix && before[before.length - 1 - suffix] === after[after.length - 1 - suffix]) suffix += 1;
  const output = [];
  for (let index = 0; index < prefix; index += 1) output.push({ kind: "equal", oldNumber: index + 1, newNumber: index + 1, text: before[index] });
  for (let index = prefix; index < before.length - suffix; index += 1) output.push({ kind: "deleted", oldNumber: index + 1, newNumber: null, text: before[index] });
  for (let index = prefix; index < after.length - suffix; index += 1) output.push({ kind: "added", oldNumber: null, newNumber: index + 1, text: after[index] });
  for (let index = suffix; index > 0; index -= 1) {
    const oldIndex = before.length - index;
    const newIndex = after.length - index;
    output.push({ kind: "equal", oldNumber: oldIndex + 1, newNumber: newIndex + 1, text: before[oldIndex] });
  }
  return output;
}
function collapseContext(lines, context) {
  const changed = lines.flatMap((line, index) => line.kind === "equal" ? [] : [index]);
  if (!changed.length) return lines.slice(0, context * 2 + 1);
  const keep = /* @__PURE__ */ new Set();
  for (const index of changed) {
    for (let cursor = Math.max(0, index - context); cursor <= Math.min(lines.length - 1, index + context); cursor += 1) keep.add(cursor);
  }
  const output = [];
  let previous = -2;
  for (const index of [...keep].sort((left, right) => left - right)) {
    if (index > previous + 1) output.push({ kind: "equal", oldNumber: null, newNumber: null, text: "\u22EF" });
    output.push(lines[index]);
    previous = index;
  }
  return output;
}

// src/merge.ts
function planThreeWayMerge(base, local, remote) {
  const baseMap = byPath(base);
  const localMap = byPath(local);
  const remoteMap = byPath(remote);
  const paths = /* @__PURE__ */ new Set([...baseMap.keys(), ...localMap.keys(), ...remoteMap.keys()]);
  const plan = { conflicts: [], remoteWrites: [], remoteDeletes: [], localOnlyChanges: [] };
  for (const path of [...paths].sort()) {
    const baseHash = baseMap.get(path)?.content_hash ?? null;
    const localEntry = localMap.get(path);
    const remoteEntry = remoteMap.get(path);
    const localHash = localEntry?.content_hash ?? null;
    const remoteHash = remoteEntry?.content_hash ?? null;
    const localChanged = localHash !== baseHash;
    const remoteChanged = remoteHash !== baseHash;
    if (localChanged && remoteChanged && localHash !== remoteHash) {
      plan.conflicts.push(path);
      continue;
    }
    if (remoteChanged) {
      if (remoteEntry) plan.remoteWrites.push(remoteEntry);
      else plan.remoteDeletes.push(path);
    } else if (localChanged) {
      plan.localOnlyChanges.push(path);
    }
  }
  return plan;
}
function diffManifest(base, current) {
  const before = byPath(base);
  const after = byPath(current);
  const added = [];
  const modified = [];
  const deleted = [];
  for (const [path, entry] of after) {
    const old = before.get(path);
    if (!old) added.push(path);
    else if (old.content_hash !== entry.content_hash) modified.push(path);
  }
  for (const path of before.keys()) if (!after.has(path)) deleted.push(path);
  return { added: added.sort(), modified: modified.sort(), deleted: deleted.sort() };
}
function byPath(entries) {
  return new Map(entries.map((entry) => [entry.path, entry]));
}

// src/views.ts
var SOURCE_CONTROL_VIEW = "knowledge-sync-source-control";
var HISTORY_VIEW = "knowledge-sync-history";
var DIFF_VIEW = "knowledge-sync-diff";
var SourceControlView = class extends import_obsidian2.ItemView {
  constructor(leaf, owner) {
    super(leaf);
    this.owner = owner;
  }
  owner;
  refreshing = false;
  commitDraft = "";
  getViewType() {
    return SOURCE_CONTROL_VIEW;
  }
  getDisplayText() {
    return "Knowledge Sync \u53D8\u66F4";
  }
  getIcon() {
    return "git-pull-request";
  }
  async onOpen() {
    await this.refresh();
  }
  async refresh() {
    if (this.refreshing) return;
    this.refreshing = true;
    const root = this.contentEl;
    root.empty();
    root.addClass("knowledge-sync-view", "knowledge-sync-source-view");
    root.createDiv({ text: "\u6B63\u5728\u8BFB\u53D6\u53D8\u66F4\u2026", cls: "knowledge-sync-empty" });
    try {
      const status = await this.owner.engine.status();
      root.empty();
      this.renderToolbar(root, status);
      this.renderSummary(root, status);
      this.renderCommitBox(root, status);
      this.renderGroup(root, "\u5DF2\u6682\u5B58", status.staged, true);
      this.renderGroup(root, "\u5DE5\u4F5C\u533A\u53D8\u5316", status.unstaged, false);
      if (!count(status.working)) root.createDiv({ text: status.pendingCount ? "\u5DE5\u4F5C\u533A\u5E72\u51C0\uFF1B\u5B58\u5728\u5C1A\u672A Push \u7684\u672C\u5730\u63D0\u4EA4\u3002" : "\u5DE5\u4F5C\u533A\u5E72\u51C0\u3002", cls: "knowledge-sync-empty" });
    } catch (error) {
      root.empty();
      root.createDiv({ text: errorText(error), cls: "knowledge-sync-error-panel" });
      const retry = root.createEl("button", { text: "\u91CD\u8BD5" });
      retry.onclick = () => {
        void this.refresh();
      };
    } finally {
      this.refreshing = false;
    }
  }
  renderToolbar(root, status) {
    const toolbar = root.createDiv({ cls: "knowledge-sync-toolbar" });
    iconButton(toolbar, "refresh-cw", "\u5237\u65B0", () => this.refresh());
    iconButton(toolbar, "download", "Pull", () => this.owner.pull());
    iconButton(toolbar, "upload", `Push${status.pendingCount ? ` (${status.pendingCount})` : ""}`, () => this.owner.push());
    iconButton(toolbar, "history", "\u5386\u53F2", () => this.owner.openHistory());
    if (this.owner.settings.pendingPull) iconButton(toolbar, "git-merge", `\u5904\u7406\u51B2\u7A81 (${this.owner.settings.pendingPull.conflicts.length})`, () => this.owner.openConflictResolver());
    iconButton(toolbar, this.owner.settings.sourceTreeView ? "list" : "folder-tree", this.owner.settings.sourceTreeView ? "\u5217\u8868\u89C6\u56FE" : "\u76EE\u5F55\u89C6\u56FE", async () => {
      this.owner.settings.sourceTreeView = !this.owner.settings.sourceTreeView;
      await this.owner.saveSettings();
      await this.refresh();
    });
  }
  renderSummary(root, status) {
    const bar = root.createDiv({ cls: "knowledge-sync-source-summary" });
    bar.createSpan({ text: `${count(status.working)} \u9879\u53D8\u5316` });
    bar.createSpan({ text: !status.online ? "\u79BB\u7EBF \xB7 \u8FDC\u7AEF\u72B6\u6001\u672A\u77E5" : status.pendingCount ? `${status.pendingCount} \u4E2A\u5F85 Push \u63D0\u4EA4` : "\u8FDC\u7AEF\u5DF2\u540C\u6B65" });
    bar.createSpan({ text: status.queue ? `${status.queue} \u9879\u5F85\u4FDD\u62A4` : "\u4FDD\u62A4\u961F\u5217\u4E3A\u7A7A" });
  }
  renderCommitBox(root, status) {
    const box = root.createDiv({ cls: "knowledge-sync-commit-box" });
    const message = box.createEl("textarea", { attr: { rows: "2", placeholder: "\u63D0\u4EA4\u8BF4\u660E" } });
    if (!this.commitDraft) this.commitDraft = this.owner.defaultCommitMessage(count(status.staged) || count(status.working));
    message.value = this.commitDraft;
    message.addEventListener("input", () => {
      this.commitDraft = message.value;
    });
    const actions = box.createDiv({ cls: "knowledge-sync-commit-actions" });
    const commit = actions.createEl("button", { text: "Commit \u5DF2\u6682\u5B58", cls: "mod-cta" });
    commit.disabled = !count(status.staged);
    commit.onclick = () => this.act(async () => {
      await this.owner.commit(this.commitDraft, false);
      this.commitDraft = "";
    });
    const commitAll = actions.createEl("button", { text: "Commit \u5168\u90E8" });
    commitAll.disabled = !count(status.working);
    commitAll.onclick = () => this.act(async () => {
      await this.owner.commit(this.commitDraft, true);
      this.commitDraft = "";
    });
    const sync = actions.createEl("button", { text: "Commit / Push" });
    sync.disabled = !count(status.working);
    sync.onclick = () => this.act(async () => {
      await this.owner.commitPush(this.commitDraft);
      this.commitDraft = "";
    });
  }
  renderGroup(root, title, changes, staged) {
    const paths = changeRows(changes);
    if (!paths.length) return;
    const section = root.createDiv({ cls: "knowledge-sync-file-group" });
    const header = section.createDiv({ cls: "knowledge-sync-file-group__header" });
    header.createSpan({ text: `${title} (${paths.length})` });
    const toggle = iconButton(header, staged ? "minus" : "plus", staged ? "\u5168\u90E8\u53D6\u6D88\u6682\u5B58" : "\u5168\u90E8\u6682\u5B58", async () => {
      if (staged) await this.owner.engine.unstage(paths.map((item) => item.path));
      else await this.owner.engine.stage(paths.map((item) => item.path));
      await this.refresh();
    });
    toggle.addClass("knowledge-sync-group-action");
    const list = section.createDiv({ cls: "knowledge-sync-file-list" });
    for (const item of paths) this.renderFile(list, item.path, item.kind, staged);
  }
  renderFile(parent, path, kind, staged) {
    const row = parent.createDiv({ cls: "knowledge-sync-file-row" });
    row.dataset.kind = kind;
    row.createSpan({ text: kind, cls: "knowledge-sync-file-status" });
    const pathButton = row.createEl("button", { cls: "clickable-icon knowledge-sync-file-path" });
    const parts = path.split("/");
    pathButton.createSpan({ text: this.owner.settings.sourceTreeView ? parts.at(-1) ?? path : path, cls: "knowledge-sync-file-name" });
    if (this.owner.settings.sourceTreeView && parts.length > 1) pathButton.createSpan({ text: parts.slice(0, -1).join("/"), cls: "knowledge-sync-file-parent" });
    pathButton.title = `\u67E5\u770B\u5DEE\u5F02\uFF1A${path}`;
    pathButton.onclick = () => {
      void (staged ? this.owner.openStagedDiff(path) : this.owner.openWorkingDiff(path));
    };
    iconButton(row, "file", "\u6253\u5F00\u6587\u4EF6", async () => this.owner.openFile(path));
    iconButton(row, staged ? "minus" : "plus", staged ? "\u53D6\u6D88\u6682\u5B58" : "\u6682\u5B58", async () => {
      if (staged) await this.owner.engine.unstage([path]);
      else await this.owner.engine.stage([path]);
      await this.refresh();
    });
    iconButton(row, "undo-2", "\u4E22\u5F03\u6B64\u6587\u4EF6\u7684\u5DE5\u4F5C\u533A\u53D8\u5316", () => this.owner.confirmDiscard([path]));
  }
  async act(action) {
    try {
      await action();
      await this.refresh();
    } catch (error) {
      new import_obsidian2.Notice(errorText(error), 1e4);
    }
  }
};
var ConflictResolverModal = class extends import_obsidian2.Modal {
  constructor(app, owner, pending) {
    super(app);
    this.owner = owner;
    this.pending = pending;
    this.choices = { ...pending.resolutions };
  }
  owner;
  pending;
  choices;
  onOpen() {
    this.modalEl.addClass("knowledge-sync-modal", "knowledge-sync-conflict-modal");
    this.titleEl.setText(`\u5904\u7406 Pull \u51B2\u7A81 (${this.pending.conflicts.length})`);
    const bulk = this.contentEl.createDiv({ cls: "knowledge-sync-conflict-bulk" });
    bulk.createSpan({ text: `\u8FDC\u7AEF\u7248\u672C ${this.pending.head.slice(0, 8)}` });
    for (const [label, value] of [["\u5168\u90E8\u4FDD\u7559\u672C\u5730", "local"], ["\u5168\u90E8\u4F7F\u7528\u8FDC\u7AEF", "remote"], ["\u5168\u90E8\u4FDD\u7559\u4E24\u4EFD", "both"]]) {
      const button = bulk.createEl("button", { text: label });
      button.onclick = () => {
        for (const path of this.pending.conflicts) this.choices[path] = value;
        this.renderRows();
      };
    }
    this.contentEl.createDiv({ cls: "knowledge-sync-conflict-list" });
    this.renderRows();
    const actions = this.contentEl.createDiv({ cls: "knowledge-sync-actions" });
    const later = actions.createEl("button", { text: "\u7A0D\u540E\u5904\u7406" });
    later.onclick = () => this.close();
    const apply = actions.createEl("button", { text: "\u5E94\u7528\u9009\u62E9", cls: "mod-cta knowledge-sync-conflict-apply" });
    apply.onclick = () => {
      const unresolved = this.pending.conflicts.filter((path) => !this.choices[path]);
      if (unresolved.length) {
        new import_obsidian2.Notice(`\u8FD8\u6709 ${unresolved.length} \u4E2A\u51B2\u7A81\u672A\u9009\u62E9\u5904\u7406\u65B9\u5F0F`);
        return;
      }
      apply.disabled = true;
      void this.owner.resolveConflicts(this.choices).then(() => this.close()).catch(() => {
        apply.disabled = false;
      });
    };
  }
  renderRows() {
    const list = this.contentEl.querySelector(".knowledge-sync-conflict-list");
    if (!list) return;
    list.empty();
    for (const path of this.pending.conflicts) {
      const row = list.createDiv({ cls: "knowledge-sync-conflict-row" });
      row.createDiv({ text: path, cls: "knowledge-sync-conflict-path" });
      const controls = row.createDiv({ cls: "knowledge-sync-conflict-controls" });
      const diff = controls.createEl("button", { text: "\u6BD4\u8F83" });
      diff.onclick = () => {
        void this.owner.openDiff({ path, beforeHead: this.pending.head, compareWorking: true, beforeLabel: "\u8FDC\u7AEF", afterLabel: "\u672C\u5730" });
      };
      const select = controls.createEl("select", { attr: { "aria-label": `\u5904\u7406\u65B9\u5F0F\uFF1A${path}` } });
      for (const [value, label] of [["", "\u9009\u62E9\u5904\u7406\u65B9\u5F0F"], ["local", "\u4FDD\u7559\u672C\u5730"], ["remote", "\u4F7F\u7528\u8FDC\u7AEF"], ["both", "\u4FDD\u7559\u4E24\u4EFD"]]) {
        select.createEl("option", { value, text: label });
      }
      select.value = this.choices[path] ?? "";
      select.onchange = () => {
        const value = select.value;
        if (value) this.choices[path] = value;
        else delete this.choices[path];
      };
    }
  }
  onClose() {
    this.contentEl.empty();
  }
};
var HistoryView = class extends import_obsidian2.ItemView {
  constructor(leaf, owner) {
    super(leaf);
    this.owner = owner;
  }
  owner;
  refreshing = false;
  getViewType() {
    return HISTORY_VIEW;
  }
  getDisplayText() {
    return "Knowledge Sync \u5386\u53F2";
  }
  getIcon() {
    return "history";
  }
  async onOpen() {
    await this.refresh();
  }
  async refresh() {
    if (this.refreshing) return;
    this.refreshing = true;
    const root = this.contentEl;
    root.empty();
    root.addClass("knowledge-sync-view", "knowledge-sync-history-view");
    root.createDiv({ text: "\u6B63\u5728\u8BFB\u53D6\u5386\u53F2\u2026", cls: "knowledge-sync-empty" });
    try {
      const commits = await this.owner.engine.history(this.owner.settings.historyLimit);
      root.empty();
      const toolbar = root.createDiv({ cls: "knowledge-sync-toolbar" });
      iconButton(toolbar, "refresh-cw", "\u5237\u65B0", () => this.refresh());
      iconButton(toolbar, "git-pull-request", "\u53D8\u66F4", () => this.owner.openSourceControl());
      for (const commit of [...this.owner.settings.pendingCommits].reverse()) this.renderCommit(root, commit, true);
      for (const commit of commits) this.renderCommit(root, commit, false);
      if (!commits.length && !this.owner.settings.pendingCommits.length) root.createDiv({ text: "\u5C1A\u65E0\u63D0\u4EA4\u3002", cls: "knowledge-sync-empty" });
    } catch (error) {
      root.empty();
      root.createDiv({ text: errorText(error), cls: "knowledge-sync-error-panel" });
    } finally {
      this.refreshing = false;
    }
  }
  renderCommit(root, commit, pending) {
    const details = root.createEl("details", { cls: "knowledge-sync-history-entry" });
    const summary = details.createEl("summary");
    summary.createSpan({ text: commit.message, cls: "knowledge-sync-history-message" });
    summary.createSpan({ text: `${pending ? "\u672A\u53D1\u5E03 \xB7 " : ""}${commit.oid.slice(0, 8)} \xB7 ${new Date(commit.unix_seconds * 1e3).toLocaleString()}`, cls: "knowledge-sync-history-meta" });
    const body = details.createDiv({ cls: "knowledge-sync-history-body" });
    body.createDiv({ text: `${commit.author_name} <${commit.author_email}>`, cls: "knowledge-sync-history-author" });
    details.addEventListener("toggle", () => {
      if (details.open && !body.dataset.loaded) void this.loadCommit(body, commit);
    });
  }
  async loadCommit(body, commit) {
    body.dataset.loaded = "true";
    const loading = body.createDiv({ text: "\u6B63\u5728\u8BFB\u53D6\u53D8\u66F4\u2026", cls: "knowledge-sync-empty" });
    try {
      const current = await this.owner.engine.snapshot(commit.oid);
      const parent = commit.parent ? await this.owner.engine.snapshot(commit.parent) : { head: null, manifest: [] };
      const changes = diffManifest(parent.manifest, current.manifest);
      loading.remove();
      const actions = body.createDiv({ cls: "knowledge-sync-history-actions" });
      const restore = actions.createEl("button", { text: "\u5C06\u5DE5\u4F5C\u533A\u6062\u590D\u4E3A\u6B64\u7248\u672C" });
      restore.onclick = () => {
        void this.owner.confirmRestoreSnapshot(commit.oid);
      };
      for (const item of changeRows(changes)) {
        const row = body.createEl("button", { cls: "knowledge-sync-history-file" });
        row.createSpan({ text: item.kind, cls: "knowledge-sync-file-status" });
        row.createSpan({ text: item.path });
        row.onclick = () => {
          void this.owner.openDiff({ path: item.path, beforeHead: commit.parent ?? void 0, afterHead: commit.oid, beforeLabel: commit.parent?.slice(0, 8) ?? "\u7A7A", afterLabel: commit.oid.slice(0, 8) });
        };
      }
    } catch (error) {
      loading.setText(errorText(error));
    }
  }
};
var DiffView = class extends import_obsidian2.ItemView {
  constructor(leaf, owner) {
    super(leaf);
    this.owner = owner;
    this.navigation = true;
  }
  owner;
  state = { path: "" };
  getViewType() {
    return DIFF_VIEW;
  }
  getDisplayText() {
    return this.state.path ? `Diff: ${this.state.path.split("/").at(-1)}` : "Knowledge Sync Diff";
  }
  getIcon() {
    return "diff";
  }
  getState() {
    return { ...this.state };
  }
  async setState(state, _result) {
    this.state = state;
    await this.refresh();
  }
  async onOpen() {
    await this.refresh();
  }
  async refresh() {
    const root = this.contentEl;
    root.empty();
    root.addClass("knowledge-sync-view", "knowledge-sync-diff-view");
    if (!this.state.path) return;
    root.createDiv({ text: "\u6B63\u5728\u751F\u6210\u5DEE\u5F02\u2026", cls: "knowledge-sync-empty" });
    try {
      const before = this.state.mode === "unstaged" ? await this.owner.engine.readStagedOrReferenceFile(this.state.path) : this.state.mode === "staged" ? await this.owner.engine.readReferenceFile(this.state.path) : this.state.beforeHead ? await this.owner.engine.readFileAt(this.state.beforeHead, this.state.path) : null;
      const after = this.state.mode === "unstaged" ? await this.owner.engine.readWorkingFile(this.state.path) : this.state.mode === "staged" ? await this.owner.engine.vault.readStaged(this.state.path) ?? null : this.state.compareWorking ? await this.owner.engine.readWorkingFile(this.state.path) : this.state.afterHead ? await this.owner.engine.readFileAt(this.state.afterHead, this.state.path) : null;
      root.empty();
      const header = root.createDiv({ cls: "knowledge-sync-diff-header" });
      header.createDiv({ text: this.state.path, cls: "knowledge-sync-diff-path" });
      header.createDiv({ text: `${this.state.beforeLabel ?? this.state.beforeHead?.slice(0, 8) ?? "\u7A7A"} \u2192 ${this.state.afterLabel ?? (this.state.compareWorking ? "\u5DE5\u4F5C\u533A" : this.state.afterHead?.slice(0, 8) ?? "\u7A7A")}`, cls: "knowledge-sync-diff-range" });
      const left = decodeText2(before);
      const right = decodeText2(after);
      if (!left || !right) {
        root.createDiv({ text: `\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF1A${before?.length ?? 0} B \u2192 ${after?.length ?? 0} B`, cls: "knowledge-sync-binary-diff" });
        return;
      }
      const lines = diffLines(left.lines, right.lines);
      if (!lines.some((line) => line.kind !== "equal")) {
        root.createDiv({ text: "\u5185\u5BB9\u6CA1\u6709\u53D8\u5316\u3002", cls: "knowledge-sync-empty" });
        return;
      }
      const hunks = diffHunks(left.lines, right.lines);
      const beforeHash = nullableHash(before);
      const afterHash = nullableHash(after);
      for (const hunk of hunks) {
        const section = root.createDiv({ cls: "knowledge-sync-diff-hunk" });
        if (this.state.mode) {
          const toolbar = section.createDiv({ cls: "knowledge-sync-diff-hunk-toolbar" });
          toolbar.createSpan({ text: `\u5DEE\u5F02\u5757 ${hunk.index + 1} / ${hunks.length}` });
          const action = toolbar.createEl("button", { text: this.state.mode === "staged" ? "\u53D6\u6D88\u6682\u5B58\u6B64\u5757" : "\u6682\u5B58\u6B64\u5757" });
          action.onclick = () => {
            void this.owner.applyDiffHunk(this.state.path, hunk.index, this.state.mode === "staged", beforeHash, afterHash);
          };
        }
        const table = section.createDiv({ cls: "knowledge-sync-diff-table" });
        for (const line of hunk.lines) renderDiffLine(table, line);
      }
    } catch (error) {
      root.empty();
      root.createDiv({ text: errorText(error), cls: "knowledge-sync-error-panel" });
    }
  }
};
var ConfirmActionModal = class extends import_obsidian2.Modal {
  constructor(app, title, description, confirmText, action) {
    super(app);
    this.title = title;
    this.description = description;
    this.confirmText = confirmText;
    this.action = action;
  }
  title;
  description;
  confirmText;
  action;
  onOpen() {
    this.modalEl.addClass("knowledge-sync-modal", "knowledge-sync-confirm-modal");
    this.titleEl.setText(this.title);
    this.contentEl.createEl("p", { text: this.description });
    const actions = this.contentEl.createDiv({ cls: "knowledge-sync-actions" });
    const cancel = actions.createEl("button", { text: "\u53D6\u6D88" });
    cancel.onclick = () => this.close();
    const confirm = actions.createEl("button", { text: this.confirmText, cls: "mod-warning" });
    confirm.onclick = () => {
      confirm.disabled = true;
      void this.action().then(() => this.close()).catch((error) => {
        confirm.disabled = false;
        new import_obsidian2.Notice(errorText(error), 1e4);
      });
    };
  }
  onClose() {
    this.contentEl.empty();
  }
};
function iconButton(parent, icon, label, action) {
  const button = parent.createEl("button", { cls: "clickable-icon", attr: { "aria-label": label, title: label } });
  (0, import_obsidian2.setIcon)(button, icon);
  button.onclick = () => {
    void action();
  };
  return button;
}
function count(changes) {
  return changes.added.length + changes.modified.length + changes.deleted.length;
}
function changeRows(changes) {
  return [
    ...changes.added.map((path) => ({ path, kind: "A" })),
    ...changes.modified.map((path) => ({ path, kind: "M" })),
    ...changes.deleted.map((path) => ({ path, kind: "D" }))
  ].sort((left, right) => left.path.localeCompare(right.path));
}
function errorText(error) {
  return error instanceof Error ? error.message : String(error);
}
function nullableHash(bytes) {
  return bytes === null ? "<missing>" : hashBytes(bytes);
}
function renderDiffLine(table, line) {
  const row = table.createDiv({ cls: `knowledge-sync-diff-line knowledge-sync-diff-line--${line.kind}` });
  row.createSpan({ text: line.oldNumber?.toString() ?? "", cls: "knowledge-sync-diff-number" });
  row.createSpan({ text: line.newNumber?.toString() ?? "", cls: "knowledge-sync-diff-number" });
  row.createSpan({ text: line.kind === "added" ? "+" : line.kind === "deleted" ? "\u2212" : " ", cls: "knowledge-sync-diff-marker" });
  row.createEl("code", { text: line.text });
}

// src/settings.ts
var KnowledgeSyncSettingTab = class extends import_obsidian3.PluginSettingTab {
  constructor(owner) {
    super(owner.app, owner);
    this.owner = owner;
  }
  owner;
  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl("h2", { text: "Knowledge Sync" });
    this.renderPairing(containerEl);
    if (!this.owner.engine?.configured()) return;
    containerEl.createEl("h3", { text: "\u8FDE\u63A5\u4E0E\u8EAB\u4EFD" });
    new import_obsidian3.Setting(containerEl).setName("\u670D\u52A1\u5668\u5730\u5740").setDesc("\u57DF\u540D\u6216 IP\uFF1B\u9700\u8981\u989D\u5916 TLS \u65F6\u586B\u5199\u5B8C\u6574 https:// \u5730\u5740\u3002").addText((text) => text.setPlaceholder("sync.example.net").setValue(this.owner.settings.serverAddress).onChange(async (value) => {
      this.owner.settings.serverAddress = value.trim();
      this.owner.resetTransport();
      await this.owner.saveSettings();
    }));
    new import_obsidian3.Setting(containerEl).setName("\u7AEF\u53E3").addText((text) => {
      text.inputEl.inputMode = "numeric";
      text.setValue(String(this.owner.settings.port)).onChange(async (value) => {
        const port = Number.parseInt(value, 10);
        if (Number.isInteger(port) && port > 0 && port <= 65535) {
          this.owner.settings.port = port;
          this.owner.resetTransport();
          await this.owner.saveSettings();
        }
      });
    });
    const warning = containerEl.createDiv({ cls: "knowledge-sync-security-warning" });
    warning.createEl("strong", { text: "\u672C\u673A\u8EAB\u4EFD" });
    warning.createSpan({ text: "\uFF1A\u8BBE\u5907\u5BC6\u94A5\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D\u8BBE\u5907\uFF0C\u4E0D\u53C2\u4E0E\u540C\u6B65\u6216\u5BFC\u51FA\u3002" });
    this.renderBundleSummary(containerEl);
    this.renderDevices(containerEl);
    new import_obsidian3.Setting(containerEl).setName("\u63D0\u4EA4\u4F5C\u8005").addText((text) => text.setValue(this.owner.settings.authorName).onChange(async (value) => {
      this.owner.settings.authorName = value;
      await this.owner.saveSettings();
    }));
    new import_obsidian3.Setting(containerEl).setName("\u63D0\u4EA4\u90AE\u7BB1").addText((text) => text.setValue(this.owner.settings.authorEmail).onChange(async (value) => {
      this.owner.settings.authorEmail = value;
      await this.owner.saveSettings();
    }));
    new import_obsidian3.Setting(containerEl).setName("\u63D0\u4EA4\u8BF4\u660E\u6A21\u677F").setDesc("\u53EF\u7528\u53D8\u91CF\uFF1A{{date}}\u3001{{time}}\u3001{{numFiles}}\u3001{{fileWord}}\u3002\u7559\u7A7A\u65F6\u81EA\u52A8\u5EFA\u8BAE notes: update N file(s)\uFF0C\u63D0\u4EA4\u524D\u4ECD\u53EF\u7F16\u8F91\u3002").addText((text) => text.setPlaceholder("notes: {{date}} \xB7 {{numFiles}} files").setValue(this.owner.settings.commitMessageTemplate).onChange(async (value) => {
      this.owner.settings.commitMessageTemplate = value;
      await this.owner.saveSettings();
    }));
    new import_obsidian3.Setting(containerEl).setName("\u5386\u53F2\u52A0\u8F7D\u6570\u91CF").setDesc("\u63D0\u4EA4\u5386\u53F2\u89C6\u56FE\u4E00\u6B21\u8BFB\u53D6\u7684\u6700\u5927\u6761\u76EE\u6570\u3002").addSlider((slider) => slider.setLimits(20, 200, 10).setValue(this.owner.settings.historyLimit).setDynamicTooltip().onChange(async (value) => {
      this.owner.settings.historyLimit = value;
      await this.owner.saveSettings();
    }));
    new import_obsidian3.Setting(containerEl).setName("\u64CD\u4F5C\u901A\u77E5").setDesc("\u9519\u8BEF\u901A\u77E5\u59CB\u7EC8\u663E\u793A\uFF1B\u6B64\u5F00\u5173\u63A7\u5236\u6210\u529F\u548C\u65E0\u53D8\u5316\u63D0\u793A\u3002").addToggle((toggle) => toggle.setValue(this.owner.settings.showNotices).onChange(async (value) => {
      this.owner.settings.showNotices = value;
      await this.owner.saveSettings();
    }));
    new import_obsidian3.Setting(containerEl).setName("\u6392\u9664\u8DEF\u5F84").setDesc("\u6BCF\u884C\u4E00\u6761 Vault \u76F8\u5BF9\u8DEF\u5F84\uFF1B\u652F\u6301 * \u901A\u914D\u7B26\u3002\u786C\u6027\u5BC6\u94A5\u4E0E\u7F13\u5B58\u6392\u9664\u4E0D\u53D7\u6B64\u5217\u8868\u5F71\u54CD\u3002").addTextArea((area) => {
      area.inputEl.addClass("knowledge-sync-ignore-input");
      area.setPlaceholder("Scratch/\n*.tmp").setValue(this.owner.settings.ignoredPaths.join("\n")).onChange(async (value) => {
        this.owner.settings.ignoredPaths = [...new Set(value.split(/\r?\n/u).map((line) => line.trim()).filter(Boolean))];
        await this.owner.saveSettings();
      });
    });
    new import_obsidian3.Setting(containerEl).setName("\u4FDD\u62A4\u9632\u6296").setDesc(`${this.owner.settings.protectionDebounceMs} ms`).addSlider((slider) => slider.setLimits(800, 5e3, 100).setValue(this.owner.settings.protectionDebounceMs).setDynamicTooltip().onChange(async (value) => {
      this.owner.settings.protectionDebounceMs = value;
      await this.owner.saveSettings();
    }));
    new import_obsidian3.Setting(containerEl).setName("\u8FDE\u63A5\u6D4B\u8BD5").setDesc("\u9A8C\u8BC1\u670D\u52A1\u5668\u8EAB\u4EFD\u3001\u5BA2\u6237\u7AEF\u6388\u6743\u3001\u4ED3\u5E93\u7ED1\u5B9A\u548C\u52A0\u5BC6\u534F\u8BAE\u534F\u5546\u3002").addButton((button) => button.setButtonText("\u6D4B\u8BD5").setCta().onClick(async () => {
      button.setDisabled(true).setButtonText("\u6D4B\u8BD5\u4E2D\u2026");
      try {
        const result = await this.owner.engine.transport.testConnection();
        new import_obsidian3.Notice(`\u8FDE\u63A5\u6210\u529F\uFF1A${result.deviceName} / ${result.repoId.slice(0, 8)}`);
      } catch (error) {
        new import_obsidian3.Notice(error instanceof Error ? error.message : String(error), 8e3);
      } finally {
        button.setDisabled(false).setButtonText("\u6D4B\u8BD5");
      }
    }));
  }
  renderBundleSummary(container) {
    container.querySelector(".knowledge-sync-bundle-summary")?.remove();
    if (!this.owner.settings.clientBundle) return;
    const element = container.createDiv({ cls: "knowledge-sync-bundle-summary" });
    void initializeCrypto().then(() => {
      const bundle = describeClientBundle(this.owner.settings.clientBundle);
      element.setText(`\u8BBE\u5907 ${bundle.device_name} \xB7 \u4ED3\u5E93 ${bundle.repo_id.slice(0, 8)} \xB7 \u670D\u52A1\u5668\u516C\u94A5 ${bundle.server_public_key.slice(0, 16)}\u2026`);
    }).catch(() => element.setText("\u672C\u673A\u8BBE\u5907\u8EAB\u4EFD\u65E0\u6548"));
  }
  renderPairing(container) {
    container.createEl("h3", { text: "\u8BBE\u5907\u914D\u5BF9" });
    if (!this.owner.engine?.configured()) {
      new import_obsidian3.Setting(container).setName("\u52A0\u5165\u73B0\u6709\u77E5\u8BC6\u5E93").addButton((button) => button.setButtonText("\u8F93\u5165\u914D\u5BF9\u4FE1\u606F").setCta().onClick(() => {
        void this.owner.openPairing();
      }));
      return;
    }
    let deviceName = "";
    let output;
    const create = new import_obsidian3.Setting(container).setName("\u4E3A\u65B0\u8BBE\u5907\u751F\u6210\u914D\u5BF9\u4FE1\u606F").setDesc("\u914D\u5BF9\u4FE1\u606F 15 \u5206\u949F\u5185\u6709\u6548\u4E14\u53EA\u80FD\u4F7F\u7528\u4E00\u6B21\u3002").addText((text) => text.setPlaceholder("\u4F8B\u5982\uFF1Alinux-laptop").onChange((value) => {
      deviceName = value.trim();
    })).addButton((button) => button.setButtonText("\u751F\u6210").onClick(async () => {
      if (!deviceName) {
        new import_obsidian3.Notice("\u8BF7\u8F93\u5165\u65B0\u8BBE\u5907\u540D\u79F0");
        return;
      }
      button.setDisabled(true).setButtonText("\u751F\u6210\u4E2D\u2026");
      try {
        output.value = encodeInvitation(await this.owner.engine.transport.createInvitation(deviceName));
        output.hidden = false;
        output.select();
      } catch (error) {
        new import_obsidian3.Notice(error instanceof Error ? error.message : String(error), 1e4);
      } finally {
        button.setDisabled(false).setButtonText("\u751F\u6210");
      }
    })).addButton((button) => button.setButtonText("\u590D\u5236").onClick(async () => {
      if (!output.value) {
        new import_obsidian3.Notice("\u8BF7\u5148\u751F\u6210\u914D\u5BF9\u4FE1\u606F");
        return;
      }
      await navigator.clipboard.writeText(output.value);
      new import_obsidian3.Notice("\u914D\u5BF9\u4FE1\u606F\u5DF2\u590D\u5236");
    }));
    create.settingEl.addClass("knowledge-sync-pair-setting");
    output = container.createEl("textarea", {
      cls: "knowledge-sync-invite-output",
      attr: { readonly: "", placeholder: "\u751F\u6210\u540E\u663E\u793A\u4E00\u6B21\u6027\u914D\u5BF9\u4FE1\u606F" }
    });
    output.hidden = true;
  }
  renderDevices(container) {
    const section = container.createDiv({ cls: "knowledge-sync-devices" });
    const header = section.createDiv({ cls: "knowledge-sync-devices__header" });
    header.createEl("h3", { text: "\u5DF2\u8FDE\u63A5\u8BBE\u5907" });
    const refresh = header.createEl("button", { text: "\u5237\u65B0" });
    const list = section.createDiv({ cls: "knowledge-sync-device-list" });
    const load = async () => {
      refresh.disabled = true;
      list.empty();
      list.createDiv({ text: "\u6B63\u5728\u8BFB\u53D6\u2026", cls: "knowledge-sync-empty" });
      try {
        const current = describeClientBundle(this.owner.settings.clientBundle).device_id;
        const devices = await this.owner.engine.devices();
        list.empty();
        const renderDevice = (parent, device) => {
          const row = parent.createDiv({ cls: "knowledge-sync-device-row" });
          row.dataset.deviceId = device.device_id;
          const identity = row.createDiv({ cls: "knowledge-sync-device-identity" });
          identity.createEl("strong", { text: device.device_name });
          if (device.device_id === current) identity.createSpan({ text: "\u5F53\u524D\u8BBE\u5907", cls: "knowledge-sync-device-current" });
          if (device.revoked) identity.createSpan({ text: "\u5DF2\u64A4\u9500", cls: "knowledge-sync-device-revoked" });
          row.createDiv({
            text: `${permissionsText(device.permissions)} \xB7 \u52A0\u5165\u4E8E ${new Date(device.created_unix_ms).toLocaleString()}`,
            cls: "knowledge-sync-device-meta"
          });
          if (!device.revoked && device.device_id !== current) {
            const revoke = row.createEl("button", { text: "\u64A4\u9500" });
            revoke.onclick = () => new ConfirmActionModal(
              this.owner.app,
              "\u64A4\u9500\u8BBE\u5907",
              `\u64A4\u9500\u201C${device.device_name}\u201D\u540E\uFF0C\u5B83\u5C06\u65E0\u6CD5\u518D\u8FDE\u63A5\u6216\u540C\u6B65\uFF1B\u5176\u5DF2\u7ECF Push \u7684\u7248\u672C\u4E0D\u4F1A\u5220\u9664\u3002`,
              "\u786E\u8BA4\u64A4\u9500",
              async () => {
                await this.owner.engine.revokeDevice(device.device_id);
                new import_obsidian3.Notice(`\u5DF2\u64A4\u9500\uFF1A${device.device_name}`);
                await load();
              }
            ).open();
          }
        };
        const active = devices.filter((device) => !device.revoked);
        const revoked = devices.filter((device) => device.revoked);
        for (const device of active) renderDevice(list, device);
        if (!active.length) list.createDiv({ text: "\u5F53\u524D\u6CA1\u6709\u6709\u6548\u7684\u5DF2\u8FDE\u63A5\u8BBE\u5907\u3002", cls: "knowledge-sync-empty" });
        if (revoked.length) {
          const history = list.createEl("details", { cls: "knowledge-sync-revoked-devices" });
          history.createEl("summary", { text: `\u5DF2\u64A4\u9500\u8BBE\u5907 (${revoked.length})` });
          const rows = history.createDiv({ cls: "knowledge-sync-device-list" });
          for (const device of revoked) renderDevice(rows, device);
        }
      } catch (error) {
        list.empty();
        list.createDiv({ text: error instanceof Error ? error.message : String(error), cls: "knowledge-sync-error-panel" });
      } finally {
        refresh.disabled = false;
      }
    };
    refresh.onclick = () => {
      void load();
    };
    void load();
  }
};
function permissionsText(value) {
  const permissions = [value.pull && "\u8BFB\u53D6", value.protect && "\u4FDD\u62A4", value.push && "\u7248\u672C\u7BA1\u7406"].filter(Boolean);
  return permissions.join(" / ") || "\u65E0\u4ED3\u5E93\u6743\u9650";
}

// src/sync-engine.ts
var import_obsidian6 = require("obsidian");

// src/transport.ts
var import_obsidian4 = require("obsidian");

// src/types.ts
var PROTOCOL_VERSION = 1;
var DEFAULT_SETTINGS = {
  serverAddress: "",
  port: 39427,
  clientBundle: "",
  authorName: "Knowledge Notebook",
  authorEmail: "knowledge-notebook@local.invalid",
  protectionDebounceMs: 1800,
  queue: [],
  generation: 0,
  baseHead: null,
  baseManifest: [],
  pendingHead: null,
  pendingManifest: [],
  pendingCommits: [],
  stagedPaths: [],
  stagedEntries: {},
  sourceTreeView: true,
  historyLimit: 100,
  showNotices: true,
  commitMessageTemplate: "",
  ignoredPaths: [],
  pendingPull: null,
  fileCache: {},
  lastProtectedUnixMs: null
};

// src/transport.ts
var textEncoder = new TextEncoder();
var textDecoder = new TextDecoder("utf-8", { fatal: true });
var SyncProtocolError = class extends Error {
  constructor(message, code = "client_error", retryable = false) {
    super(message);
    this.code = code;
    this.retryable = retryable;
  }
  code;
  retryable;
};
var SyncTransport = class {
  constructor(address, port, bundle) {
    this.address = address;
    this.port = port;
    this.bundle = bundle;
  }
  address;
  port;
  bundle;
  session = null;
  serial = Promise.resolve();
  bundleDescription = null;
  async describeBundle() {
    await initializeCrypto();
    this.bundleDescription = describeClientBundle(this.bundle().trim());
    return this.bundleDescription;
  }
  clearSession() {
    this.session?.crypto.free();
    this.session = null;
  }
  async call(kind, payload = new Uint8Array()) {
    const run = this.serial.then(() => this.callSerialized(kind, payload));
    this.serial = run.then(() => void 0, () => void 0);
    return run;
  }
  async testConnection() {
    const bundle = await this.describeBundle();
    this.clearSession();
    await this.connect();
    const { response } = await this.send({ op: "status" }, uuid());
    if (response.result === "error") throw new SyncProtocolError(response.message, response.code, response.retryable);
    return { deviceName: bundle.device_name, repoId: bundle.repo_id };
  }
  async createInvitation(deviceName) {
    const bundle = await this.describeBundle();
    const permissions = { ...bundle.permissions };
    const { response } = await this.call({
      op: "create_invite",
      device_name: deviceName.trim(),
      permissions,
      expires_seconds: 15 * 60
    });
    if (response.result !== "invite_created") throw new SyncProtocolError("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u8BBE\u5907\u914D\u5BF9\u4FE1\u606F");
    return {
      version: 1,
      serverAddress: this.address().trim(),
      port: this.port(),
      serverPublicKey: bundle.server_public_key,
      repoId: bundle.repo_id,
      deviceName: deviceName.trim(),
      permissions,
      token: response.token,
      expiresUnixMs: response.expires_unix_ms
    };
  }
  async callSerialized(kind, payload) {
    const requestId = uuid();
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        await this.ensureConnected();
        const result = await this.send(kind, requestId, Uint8Array.from(payload));
        if (result.response.result === "error") throw new SyncProtocolError(result.response.message, result.response.code, result.response.retryable);
        return result;
      } catch (error) {
        const shouldReconnect = attempt === 0 && isSessionFailure(error);
        if (!shouldReconnect) throw friendlyNetworkError(error, this.baseUrl());
        this.clearSession();
      }
    }
    throw new SyncProtocolError("\u65E0\u6CD5\u5EFA\u7ACB\u540C\u6B65\u4F1A\u8BDD");
  }
  async ensureConnected() {
    if (this.session && this.session.expiresAt - Date.now() > 1e4) return;
    this.clearSession();
    await this.connect();
  }
  async connect() {
    await initializeCrypto();
    const bundleText = this.bundle().trim();
    if (!this.address().trim() || !bundleText) throw new SyncProtocolError("\u6B64\u8BBE\u5907\u5C1A\u672A\u8FDE\u63A5 Knowledge Sync");
    const bundle = describeClientBundle(bundleText);
    this.bundleDescription = bundle;
    const nonce = randomBytes(16);
    const hello = await this.post("/v1/hello", nonce);
    if (hello.length !== 40) throw new SyncProtocolError("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u6709\u6548\u7684\u9632\u6EE5\u7528 Cookie", "handshake_failed");
    const helloView = new DataView(hello.buffer, hello.byteOffset, hello.byteLength);
    const bucket = helloView.getBigUint64(0, false);
    const cookie = hello.slice(8);
    const crypto = new CryptoSession(bundleText);
    try {
      const handshakePayload = textEncoder.encode(JSON.stringify({
        protocol_min: bundle.protocol_min,
        protocol_max: bundle.protocol_max,
        repo_id: bundle.repo_id,
        device_id: bundle.device_id,
        client_nonce: base64url(nonce)
      }));
      const message = crypto.writeHandshake(handshakePayload);
      const response = await this.post("/v1/handshake", encodeHandshake(nonce, bucket, cookie, message));
      const decrypted = crypto.readHandshake(response);
      const server = JSON.parse(textDecoder.decode(decrypted));
      if (server.protocol !== PROTOCOL_VERSION || server.repo_id !== bundle.repo_id) throw new SyncProtocolError("\u670D\u52A1\u5668\u8FD4\u56DE\u7684\u4ED3\u5E93\u8EAB\u4EFD\u6216\u534F\u8BAE\u7248\u672C\u4E0D\u5339\u914D", "identity_mismatch");
      this.session = { id: server.session_id, repoId: server.repo_id, crypto, counter: 0n, expiresAt: server.expires_unix_ms };
      const negotiated = await this.send({ op: "negotiate", capabilities: detectCapabilities(server.limits.max_chunk_bytes) }, uuid());
      if (negotiated.response.result !== "negotiated" || negotiated.response.transport !== "http-binary" || negotiated.response.selected_protocol !== PROTOCOL_VERSION) {
        throw new SyncProtocolError("\u670D\u52A1\u5668\u6CA1\u6709\u534F\u5546\u51FA\u53D7\u652F\u6301\u7684\u5B89\u5168\u4F20\u8F93\u57FA\u7EBF", "negotiation_failed");
      }
    } catch (error) {
      crypto.free();
      this.session = null;
      throw error;
    }
  }
  async send(kind, requestId, payload = new Uint8Array()) {
    const session = this.session;
    if (!session) throw new SyncProtocolError("\u540C\u6B65\u4F1A\u8BDD\u5C1A\u672A\u5EFA\u7ACB", "session_expired", true);
    const request = { protocol: PROTOCOL_VERSION, request_id: requestId, repo_id: session.repoId, ...kind };
    const encrypted = session.crypto.encrypt(encodePlain(request, payload));
    const counter = session.counter;
    const framed = encodeSync(session.id, counter, encrypted);
    let bytes;
    try {
      bytes = await this.post("/v1/sync", framed);
    } catch (firstError) {
      try {
        bytes = await this.post("/v1/sync", framed);
      } catch {
        throw firstError;
      }
    }
    const responseFrame = decodeSync(bytes);
    if (responseFrame.sessionId !== session.id || responseFrame.counter !== counter) throw new SyncProtocolError("\u670D\u52A1\u5668\u54CD\u5E94\u8BA1\u6570\u5668\u4E0D\u8FDE\u7EED", "replay_detected");
    const plain = session.crypto.decrypt(responseFrame.ciphertext);
    const decoded = decodePlain(plain);
    if (decoded.header.protocol !== PROTOCOL_VERSION || decoded.header.request_id !== requestId) throw new SyncProtocolError("\u670D\u52A1\u5668\u54CD\u5E94\u4E0E\u5F53\u524D\u8BF7\u6C42\u4E0D\u5339\u914D", "response_mismatch");
    session.counter += 1n;
    return { response: decoded.header, payload: decoded.payload };
  }
  async post(path, body) {
    const response = await (0, import_obsidian4.requestUrl)({
      url: `${this.baseUrl()}${path}`,
      method: "POST",
      contentType: "application/octet-stream",
      body: exactArrayBuffer(body),
      throw: false
    });
    if (response.status === 401 && path === "/v1/handshake") {
      throw new SyncProtocolError("\u8BBE\u5907\u8EAB\u4EFD\u65E0\u6548\u3001\u5DF2\u64A4\u9500\u6216\u4E0E\u670D\u52A1\u5668\u4E0D\u5339\u914D", "client_rejected", false);
    }
    if (response.status === 401 || response.status === 409) throw new SyncProtocolError("\u540C\u6B65\u4F1A\u8BDD\u5DF2\u5931\u6548\uFF0C\u9700\u8981\u91CD\u65B0\u8BA4\u8BC1", "session_expired", true);
    if (response.status === 429) throw new SyncProtocolError("\u670D\u52A1\u5668\u5F53\u524D\u8BF7\u6C42\u8FC7\u591A\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5", "rate_limited", true);
    if (response.status < 200 || response.status >= 300) throw new SyncProtocolError(`\u670D\u52A1\u5668\u8FD4\u56DE HTTP ${response.status}`, "http_error", response.status >= 500);
    return new Uint8Array(response.arrayBuffer);
  }
  baseUrl() {
    const input = this.address().trim();
    const withScheme = /^[a-z][a-z0-9+.-]*:\/\//iu.test(input) ? input : `http://${input}`;
    let url;
    try {
      url = new URL(withScheme);
    } catch {
      throw new SyncProtocolError("\u670D\u52A1\u5668\u5730\u5740\u683C\u5F0F\u65E0\u6548");
    }
    if (!url.port) url.port = String(this.port());
    url.pathname = "";
    url.search = "";
    url.hash = "";
    return url.toString().replace(/\/$/u, "");
  }
};
async function enrollWithInvitation(invitation) {
  await initializeCrypto();
  const deviceId = uuid();
  const bundleText = createClientBundle(
    invitation.serverPublicKey,
    invitation.repoId,
    deviceId,
    invitation.deviceName,
    invitation.permissions
  );
  const bundle = describeClientBundle(bundleText);
  const baseUrl = buildBaseUrl(invitation.serverAddress, invitation.port);
  const nonce = randomBytes(16);
  const hello = await postBinary(baseUrl, "/v1/hello", nonce);
  if (hello.length !== 40) throw new SyncProtocolError("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u6709\u6548\u7684\u9632\u6EE5\u7528 Cookie", "handshake_failed");
  const view = new DataView(hello.buffer, hello.byteOffset, hello.byteLength);
  const crypto = new CryptoSession(bundleText);
  try {
    const message = crypto.writeHandshake(textEncoder.encode(JSON.stringify({
      protocol_min: bundle.protocol_min,
      protocol_max: bundle.protocol_max,
      repo_id: bundle.repo_id,
      device_id: bundle.device_id,
      device_name: bundle.device_name,
      invite_token: invitation.token,
      client_nonce: base64url(nonce)
    })));
    const response = await postBinary(baseUrl, "/v1/enroll", encodeHandshake(nonce, view.getBigUint64(0, false), hello.slice(8), message));
    const accepted = JSON.parse(textDecoder.decode(crypto.readHandshake(response)));
    if (accepted.protocol !== PROTOCOL_VERSION || accepted.repo_id !== bundle.repo_id || accepted.device_id !== bundle.device_id || JSON.stringify(accepted.permissions) !== JSON.stringify(invitation.permissions)) throw new SyncProtocolError("\u670D\u52A1\u5668\u8FD4\u56DE\u7684\u8BBE\u5907\u6388\u6743\u4E0E\u914D\u5BF9\u4FE1\u606F\u4E0D\u4E00\u81F4", "identity_mismatch");
    return bundleText;
  } finally {
    crypto.free();
  }
}
function detectCapabilities(maximumChunkSize = 512 * 1024) {
  return {
    request_url_binary: true,
    web_socket: typeof globalThis.WebSocket === "function",
    web_transport: typeof globalThis.WebTransport === "function",
    wasm: typeof globalThis.WebAssembly === "object",
    mobile: import_obsidian4.Platform.isMobile,
    max_recommended_chunk_size: Math.max(128 * 1024, Math.min(maximumChunkSize, import_obsidian4.Platform.isMobile ? 256 * 1024 : 512 * 1024)),
    max_recommended_concurrency: import_obsidian4.Platform.isMobile ? 1 : 2
  };
}
function isSessionFailure(error) {
  return error instanceof SyncProtocolError && ["session_expired", "response_mismatch", "replay_detected"].includes(error.code);
}
function friendlyNetworkError(error, baseUrl) {
  if (error instanceof SyncProtocolError) return error;
  const message = error instanceof Error ? error.message : String(error);
  if (baseUrl.startsWith("http://")) {
    return new SyncProtocolError(`\u65E0\u6CD5\u8BBF\u95EE\u660E\u6587 HTTP \u540C\u6B65\u670D\u52A1\u3002\u82E5 Android \u6216\u5F53\u524D\u7F51\u7EDC\u7981\u6B62\u660E\u6587\u8FDE\u63A5\uFF0C\u8BF7\u5728\u670D\u52A1\u5668\u524D\u914D\u7F6E HTTPS\u3002\u539F\u59CB\u9519\u8BEF\uFF1A${message}`, "network_blocked", true);
  }
  return new SyncProtocolError(`\u65E0\u6CD5\u8FDE\u63A5\u540C\u6B65\u670D\u52A1\u5668\uFF1A${message}`, "network_error", true);
}
function buildBaseUrl(address, port) {
  const input = address.trim();
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//iu.test(input) ? input : `http://${input}`;
  let url;
  try {
    url = new URL(withScheme);
  } catch {
    throw new SyncProtocolError("\u670D\u52A1\u5668\u5730\u5740\u683C\u5F0F\u65E0\u6548");
  }
  if (!url.port) url.port = String(port);
  url.pathname = "";
  url.search = "";
  url.hash = "";
  return url.toString().replace(/\/$/u, "");
}
async function postBinary(baseUrl, path, body) {
  const response = await (0, import_obsidian4.requestUrl)({
    url: `${baseUrl}${path}`,
    method: "POST",
    contentType: "application/octet-stream",
    body: exactArrayBuffer(body),
    throw: false
  });
  if (response.status === 401) throw new SyncProtocolError("\u914D\u5BF9\u4FE1\u606F\u65E0\u6548\u3001\u5DF2\u4F7F\u7528\u6216\u5DF2\u8FC7\u671F", "enrollment_rejected");
  if (response.status === 429) throw new SyncProtocolError("\u670D\u52A1\u5668\u6682\u65F6\u9650\u5236\u4E86\u914D\u5BF9\u8BF7\u6C42\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5", "rate_limited", true);
  if (response.status < 200 || response.status >= 300) throw new SyncProtocolError(`\u670D\u52A1\u5668\u8FD4\u56DE HTTP ${response.status}`, "http_error", response.status >= 500);
  return new Uint8Array(response.arrayBuffer);
}

// src/vault-store.ts
var import_obsidian5 = require("obsidian");
var VaultStore = class {
  constructor(app, settings) {
    this.app = app;
    this.settings = settings;
    this.adapter = app.vault.adapter;
  }
  app;
  settings;
  adapter;
  async listSyncFiles() {
    const output = [];
    const canonicalPaths = /* @__PURE__ */ new Map();
    const visit = async (directory) => {
      const listed = await this.adapter.list(directory);
      for (const file of listed.files) {
        const path = (0, import_obsidian5.normalizePath)(file);
        if (this.allows(path)) {
          const problem = crossPlatformPathError(path);
          if (problem) throw new Error(`\u8DE8\u5E73\u53F0\u8DEF\u5F84\u65E0\u6548\uFF1A${path}\uFF08${problem}\uFF09`);
          const key = canonicalPathKey(path);
          const collision = canonicalPaths.get(key);
          if (collision && collision !== path) throw new Error(`\u8DE8\u5E73\u53F0\u8DEF\u5F84\u78B0\u649E\uFF1A${collision} / ${path}`);
          canonicalPaths.set(key, path);
          output.push(path);
        }
      }
      for (const folder of listed.folders) {
        const path = (0, import_obsidian5.normalizePath)(folder);
        if (shouldTraverse(path)) await visit(path);
      }
    };
    await visit("");
    return output.sort();
  }
  async describe(path, maximumChunkSize, force = false) {
    path = (0, import_obsidian5.normalizePath)(path);
    if (!this.allows(path)) throw new Error(`\u8BE5\u8DEF\u5F84\u88AB\u540C\u6B65\u89C4\u5219\u6392\u9664\uFF1A${path}`);
    const stat = await this.adapter.stat(path);
    if (!stat || stat.type !== "file") throw new Error(`\u6587\u4EF6\u4E0D\u5B58\u5728\uFF1A${path}`);
    const cached = this.settings.fileCache[path];
    if (!force && cached && cached.mtime === stat.mtime && cached.size === stat.size) {
      return { entry: cached.entry, pieces: [], mtime: stat.mtime, size: stat.size };
    }
    const bytes = new Uint8Array(await this.adapter.readBinary(path));
    const described = describeFile(path, bytes, maximumChunkSize);
    this.settings.fileCache[path] = { mtime: stat.mtime, size: stat.size, entry: described.entry };
    return { ...described, mtime: stat.mtime, size: stat.size };
  }
  async describeWithPieces(path, maximumChunkSize) {
    path = (0, import_obsidian5.normalizePath)(path);
    const stat = await this.adapter.stat(path);
    if (!stat || stat.type !== "file") throw new Error(`\u6587\u4EF6\u4E0D\u5B58\u5728\uFF1A${path}`);
    const bytes = new Uint8Array(await this.adapter.readBinary(path));
    const described = describeFile(path, bytes, maximumChunkSize);
    this.settings.fileCache[path] = { mtime: stat.mtime, size: stat.size, entry: described.entry };
    return { ...described, mtime: stat.mtime, size: stat.size };
  }
  async buildManifest(maximumChunkSize) {
    const paths = await this.listSyncFiles();
    const manifest = [];
    const alive = new Set(paths);
    for (const path of paths) manifest.push((await this.describe(path, maximumChunkSize)).entry);
    for (const path of Object.keys(this.settings.fileCache)) if (!alive.has(path)) delete this.settings.fileCache[path];
    return manifest;
  }
  async stagePath(path) {
    path = (0, import_obsidian5.normalizePath)(path);
    if (!this.allows(path)) throw new Error(`\u8BE5\u8DEF\u5F84\u88AB\u540C\u6B65\u89C4\u5219\u6392\u9664\uFF1A${path}`);
    if (await this.exists(path)) {
      const target = this.stagedCopyPath(path);
      await this.ensureParent(target);
      await this.adapter.writeBinary(target, exactBuffer(await this.read(path)));
      this.settings.stagedEntries[path] = { kind: "put" };
    } else {
      const target = this.stagedCopyPath(path);
      if ((await this.adapter.stat(target))?.type === "file") await this.adapter.remove(target);
      this.settings.stagedEntries[path] = { kind: "delete" };
    }
    this.settings.stagedPaths = Object.keys(this.settings.stagedEntries).sort();
  }
  async stageBytes(path, bytes) {
    path = (0, import_obsidian5.normalizePath)(path);
    if (!this.allows(path)) throw new Error(`\u8BE5\u8DEF\u5F84\u88AB\u540C\u6B65\u89C4\u5219\u6392\u9664\uFF1A${path}`);
    const target = this.stagedCopyPath(path);
    if (bytes === null) {
      if ((await this.adapter.stat(target))?.type === "file") await this.adapter.remove(target);
      this.settings.stagedEntries[path] = { kind: "delete" };
    } else {
      await this.ensureParent(target);
      await this.adapter.writeBinary(target, exactBuffer(bytes));
      this.settings.stagedEntries[path] = { kind: "put" };
    }
    this.settings.stagedPaths = Object.keys(this.settings.stagedEntries).sort();
  }
  async unstagePaths(paths) {
    for (const raw of paths) {
      const path = (0, import_obsidian5.normalizePath)(raw);
      delete this.settings.stagedEntries[path];
      const target = this.stagedCopyPath(path);
      if ((await this.adapter.stat(target))?.type === "file") await this.adapter.remove(target);
    }
    this.settings.stagedPaths = Object.keys(this.settings.stagedEntries).sort();
  }
  async readStaged(path) {
    path = (0, import_obsidian5.normalizePath)(path);
    const entry = this.settings.stagedEntries[path];
    if (!entry) return void 0;
    if (entry.kind === "delete") return null;
    const target = this.stagedCopyPath(path);
    if ((await this.adapter.stat(target))?.type !== "file") throw new Error(`\u5DF2\u6682\u5B58\u5185\u5BB9\u7F3A\u5931\uFF0C\u8BF7\u91CD\u65B0\u6682\u5B58\uFF1A${path}`);
    return new Uint8Array(await this.adapter.readBinary(target));
  }
  async buildStagedManifest(reference, maximumChunkSize) {
    const output = new Map(reference.map((entry) => [entry.path, entry]));
    for (const [path, staged] of Object.entries(this.settings.stagedEntries)) {
      if (staged.kind === "delete") {
        output.delete(path);
        continue;
      }
      const bytes = await this.readStaged(path);
      if (!bytes) throw new Error(`\u5DF2\u6682\u5B58\u5185\u5BB9\u7F3A\u5931\uFF0C\u8BF7\u91CD\u65B0\u6682\u5B58\uFF1A${path}`);
      output.set(path, describeFile(path, bytes, maximumChunkSize).entry);
    }
    return [...output.values()].sort((left, right) => left.path.localeCompare(right.path));
  }
  async describeStagedWithPieces(path, maximumChunkSize) {
    const bytes = await this.readStaged(path);
    if (!bytes) throw new Error(`\u5DF2\u6682\u5B58\u5185\u5BB9\u7F3A\u5931\uFF0C\u8BF7\u91CD\u65B0\u6682\u5B58\uFF1A${path}`);
    const described = describeFile((0, import_obsidian5.normalizePath)(path), bytes, maximumChunkSize);
    return { ...described, mtime: 0, size: bytes.length };
  }
  async read(path) {
    return new Uint8Array(await this.adapter.readBinary((0, import_obsidian5.normalizePath)(path)));
  }
  async exists(path) {
    return (await this.adapter.stat((0, import_obsidian5.normalizePath)(path)))?.type === "file";
  }
  async write(path, bytes) {
    path = (0, import_obsidian5.normalizePath)(path);
    if (!this.allows(path)) throw new Error(`\u62D2\u7EDD\u5199\u5165\u6392\u9664\u8DEF\u5F84\uFF1A${path}`);
    await this.ensureParent(path);
    const abstract = this.app.vault.getAbstractFileByPath(path);
    if (abstract instanceof import_obsidian5.TFile) await this.app.vault.modifyBinary(abstract, exactBuffer(bytes));
    else if (abstract) throw new Error(`\u76EE\u6807\u8DEF\u5F84\u4E0D\u662F\u6587\u4EF6\uFF1A${path}`);
    else {
      const stat = await this.adapter.stat(path);
      if (stat?.type === "file") await this.adapter.writeBinary(path, exactBuffer(bytes));
      else if (stat) throw new Error(`\u76EE\u6807\u8DEF\u5F84\u4E0D\u662F\u6587\u4EF6\uFF1A${path}`);
      else await this.app.vault.createBinary(path, exactBuffer(bytes));
    }
  }
  async remove(path) {
    path = (0, import_obsidian5.normalizePath)(path);
    const abstract = this.app.vault.getAbstractFileByPath(path);
    if (abstract instanceof import_obsidian5.TFile) await this.app.vault.delete(abstract, true);
    else if (await this.exists(path)) await this.adapter.remove(path);
    delete this.settings.fileCache[path];
  }
  async createRecovery(operations) {
    const directory = `.knowledge-sync-recovery/${(/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/gu, "-")}`;
    const records = [];
    for (const operation of operations) {
      const existed = await this.exists(operation.path);
      records.push({ path: operation.path, existed });
      if (existed) {
        const bytes = await this.read(operation.path);
        const backup = (0, import_obsidian5.normalizePath)(`${directory}/files/${operation.path}`);
        await this.ensureParent(backup);
        await this.adapter.writeBinary(backup, exactBuffer(bytes));
      }
    }
    await this.ensureParent(`${directory}/metadata.json`);
    await this.adapter.write(`${directory}/metadata.json`, JSON.stringify({ createdAt: Date.now(), records }, null, 2));
    return { directory, records };
  }
  async rollbackRecovery(directory, records) {
    for (const record of [...records].reverse()) {
      if (record.existed) await this.write(record.path, await this.read(`${directory}/files/${record.path}`));
      else await this.remove(record.path);
    }
  }
  async restoreLatestRecovery() {
    const root = ".knowledge-sync-recovery";
    const status = await this.adapter.stat(root);
    if (!status || status.type !== "folder") return null;
    const folders = (await this.adapter.list(root)).folders.sort().reverse();
    const directory = folders[0];
    if (!directory) return null;
    const metadata = JSON.parse(await this.adapter.read(`${directory}/metadata.json`));
    await this.rollbackRecovery(directory, metadata.records);
    return directory;
  }
  async pruneRecovery(keep = 3) {
    const root = ".knowledge-sync-recovery";
    const status = await this.adapter.stat(root);
    if (!status || status.type !== "folder") return;
    const folders = (await this.adapter.list(root)).folders.sort().reverse();
    for (const directory of folders.slice(keep)) await this.adapter.rmdir(directory, true);
  }
  verifyBytes(entry, bytes) {
    if (bytes.length !== entry.size || hashBytes(bytes) !== entry.content_hash) throw new Error(`\u4E0B\u8F7D\u5185\u5BB9\u6821\u9A8C\u5931\u8D25\uFF1A${entry.path}`);
  }
  allows(path) {
    return shouldSyncPath(path) && !isIgnoredPath(path, this.settings.ignoredPaths);
  }
  async ensureParent(path) {
    const parts = (0, import_obsidian5.normalizePath)(path).split("/").slice(0, -1);
    let current = "";
    for (const part of parts) {
      current = current ? `${current}/${part}` : part;
      const status = await this.adapter.stat(current);
      if (!status) await this.adapter.mkdir(current);
      else if (status.type !== "folder") throw new Error(`\u7236\u8DEF\u5F84\u4E0D\u662F\u76EE\u5F55\uFF1A${current}`);
    }
  }
  stagedCopyPath(path) {
    return (0, import_obsidian5.normalizePath)(`.knowledge-sync-index/files/${path}`);
  }
};
function shouldTraverse(path) {
  const normalized = path.replaceAll("\\", "/").toLowerCase();
  return normalized !== ".git" && !normalized.startsWith(".git/") && normalized !== ".trash" && normalized !== ".knowledge-sync-recovery" && !normalized.startsWith(".knowledge-sync-recovery/") && normalized !== ".knowledge-sync-index" && !normalized.startsWith(".knowledge-sync-index/") && normalized !== ".knowledge-notebook-src" && !normalized.startsWith(".knowledge-notebook-src/") && !normalized.split("/").includes("node_modules") && !normalized.split("/").includes("target");
}
function exactBuffer(bytes) {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

// src/sync-engine.ts
var SyncEngine = class {
  constructor(host) {
    this.host = host;
    this.transport = new SyncTransport(
      () => host.settings.serverAddress,
      () => host.settings.port,
      () => host.settings.clientBundle
    );
    this.vault = new VaultStore(host.app, host.settings);
  }
  host;
  transport;
  vault;
  flushing = null;
  applyingRemote = false;
  generationChecked = false;
  expectedVaultEvents = /* @__PURE__ */ new Map();
  configured() {
    return Boolean(this.host.settings.serverAddress.trim() && this.host.settings.clientBundle.trim());
  }
  async shouldIgnoreVaultEvent(rawPath, kind) {
    if (this.applyingRemote) return true;
    const path = (0, import_obsidian6.normalizePath)(rawPath);
    const expected = this.expectedVaultEvents.get(path);
    if (!expected) return false;
    if (Date.now() > expected.expiresAt) {
      this.expectedVaultEvents.delete(path);
      return false;
    }
    if (kind !== expected.kind) return false;
    if (kind === "delete") return !await this.vault.exists(path);
    if (!await this.vault.exists(path)) return false;
    return hashBytes(await this.vault.read(path)) === expected.hash;
  }
  expectVaultEvents(operations) {
    const expiresAt = Date.now() + 5e3;
    for (const operation of operations) {
      this.expectedVaultEvents.set((0, import_obsidian6.normalizePath)(operation.path), {
        kind: operation.next ? "put" : "delete",
        hash: operation.next ? hashBytes(operation.next) : null,
        expiresAt
      });
    }
  }
  async enqueue(path, kind) {
    path = (0, import_obsidian6.normalizePath)(path);
    if (!shouldSyncPath(path)) return;
    this.queueChange(path, kind);
    this.host.setSyncState("\u5F85\u4FDD\u62A4", `${this.host.settings.queue.length} \u9879`);
    await this.host.saveSettings();
  }
  queueChange(path, kind) {
    const existing = this.host.settings.queue.find((entry) => entry.path === path);
    const enqueuedAt = Date.now();
    if (existing) {
      existing.kind = kind;
      existing.enqueuedAt = enqueuedAt;
    } else this.host.settings.queue.push({ path, kind, enqueuedAt });
  }
  async scanForChanges() {
    const paths = await this.vault.listSyncFiles();
    const alive = new Set(paths);
    for (const path of paths) {
      const stat = await this.host.app.vault.adapter.stat(path);
      if (!stat || stat.type !== "file") continue;
      const cached = this.host.settings.fileCache[path];
      if (!cached || cached.mtime !== stat.mtime || cached.size !== stat.size) this.queueChange(path, "put");
    }
    for (const path of Object.keys(this.host.settings.fileCache)) if (!alive.has(path)) this.queueChange(path, "delete");
    if (this.host.settings.queue.length) this.host.setSyncState("\u5F85\u4FDD\u62A4", `${this.host.settings.queue.length} \u9879`);
    await this.host.saveSettings();
    return this.host.settings.queue.length;
  }
  async flushProtection() {
    if (this.flushing) return this.flushing;
    this.flushing = this.flushProtectionInternal().finally(() => {
      this.flushing = null;
    });
    return this.flushing;
  }
  async commit(message, commitAll = false) {
    this.requireConfigured();
    await this.flushProtection();
    const maximum = detectCapabilities().max_recommended_chunk_size;
    const localManifest = await this.vault.buildManifest(maximum);
    const reference = this.referenceManifest();
    const manifest = commitAll ? localManifest : await this.vault.buildStagedManifest(reference, maximum);
    const selected = allPaths(diffManifest(reference, manifest));
    if (!selected.length) throw new Error(commitAll ? "\u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u53D8\u5316" : "\u6CA1\u6709\u5DF2\u6682\u5B58\u7684\u53D8\u5316\uFF1B\u8BF7\u5148\u6682\u5B58\u6587\u4EF6\u6216\u4F7F\u7528\u201C\u63D0\u4EA4\u5168\u90E8\u53D8\u5316\u201D");
    await this.ensureManifestChunks(manifest, maximum, !commitAll);
    const { response } = await this.transport.call({
      op: "commit",
      expected_parent: this.host.settings.pendingHead ?? this.host.settings.baseHead,
      expected_pending: this.host.settings.pendingHead,
      message,
      author_name: this.host.settings.authorName,
      author_email: this.host.settings.authorEmail,
      manifest
    });
    if (response.result !== "committed") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u63D0\u4EA4\u7ED3\u679C");
    this.host.settings.pendingHead = response.commit.oid;
    this.host.settings.pendingManifest = manifest;
    this.host.settings.pendingCommits.push(response.commit);
    await this.vault.unstagePaths(commitAll ? Object.keys(this.host.settings.stagedEntries) : selected);
    await this.host.saveSettings();
    this.host.setSyncState("\u5F85 Push", shortOid(response.commit.oid));
    return response.commit;
  }
  async push() {
    this.requireConfigured();
    const pending = this.host.settings.pendingHead;
    if (!pending) throw new Error("\u6CA1\u6709\u5F85 Push \u7684\u672C\u5730\u63D0\u4EA4");
    const { response } = await this.transport.call({ op: "push", expected_head: this.host.settings.baseHead, pending_head: pending });
    if (response.result !== "pushed") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE Push \u7ED3\u679C");
    this.host.settings.baseHead = response.head;
    this.host.settings.baseManifest = this.host.settings.pendingManifest;
    this.host.settings.pendingHead = null;
    this.host.settings.pendingManifest = [];
    this.host.settings.pendingCommits = [];
    await this.host.saveSettings();
    this.host.setSyncState("\u5DF2\u4FDD\u62A4", shortOid(response.head));
    return response.head;
  }
  async commitPush(message) {
    const commit = await this.commit(message, true);
    await this.push();
    return commit;
  }
  async discardPendingCommits() {
    this.requireConfigured();
    const pending = this.host.settings.pendingHead;
    if (!pending) return;
    const { response } = await this.transport.call({ op: "discard_pending", expected_pending: pending });
    if (response.result !== "ack") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u786E\u8BA4\u53D6\u6D88\u672A\u53D1\u5E03\u63D0\u4EA4");
    this.host.settings.pendingHead = null;
    this.host.settings.pendingManifest = [];
    this.host.settings.pendingCommits = [];
    await this.vault.unstagePaths(Object.keys(this.host.settings.stagedEntries));
    await this.reconcileQueueWithWorkingTree(detectCapabilities().max_recommended_chunk_size);
  }
  async pull() {
    this.requireConfigured();
    if (this.host.settings.pendingHead) throw new Error("\u5B58\u5728\u5C1A\u672A Push \u7684\u672C\u5730\u63D0\u4EA4\uFF1B\u8BF7\u5148 Push\uFF0C\u6216\u5C06\u672A\u53D1\u5E03\u63D0\u4EA4\u8F6C\u6362\u56DE\u5DE5\u4F5C\u533A\u53D8\u5316\u540E\u518D Pull");
    if (Object.keys(this.host.settings.stagedEntries).length) throw new Error("\u5B58\u5728\u5DF2\u6682\u5B58\u53D8\u5316\uFF1B\u8BF7\u5148 Commit \u6216\u53D6\u6D88\u6682\u5B58\u540E\u518D Pull");
    await this.flushProtection();
    const maximum = detectCapabilities().max_recommended_chunk_size;
    const local = await this.vault.buildManifest(maximum);
    const { response } = await this.transport.call({ op: "snapshot", head: null });
    if (response.result !== "snapshot") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u4ED3\u5E93\u5FEB\u7167");
    const remoteManifest = response.manifest.filter((entry) => this.vault.allows(entry.path));
    const plan = planThreeWayMerge(this.host.settings.baseManifest, local, remoteManifest);
    if (plan.conflicts.length) {
      if (!response.head) throw new Error("\u670D\u52A1\u5668\u51B2\u7A81\u5FEB\u7167\u6CA1\u6709\u7248\u672C\u6807\u8BC6");
      this.host.settings.pendingPull = {
        head: response.head,
        remoteManifest,
        conflicts: plan.conflicts,
        resolutions: {}
      };
      await this.host.saveSettings();
      this.host.setSyncState("\u51B2\u7A81", `${plan.conflicts.length} \u4E2A\u6587\u4EF6`);
      throw new SyncProtocolError(`\u68C0\u6D4B\u5230\u5E76\u53D1\u7F16\u8F91\u51B2\u7A81\uFF0C\u5C1A\u672A\u4FEE\u6539\u672C\u5730\u6587\u4EF6\uFF1A
${plan.conflicts.join("\n")}`, "merge_conflict");
    }
    const operations = [];
    for (const entry of plan.remoteWrites) operations.push({ path: entry.path, next: await this.downloadFile(entry) });
    for (const path of plan.remoteDeletes) operations.push({ path, next: null });
    const recovery = operations.length ? await this.vault.createRecovery(operations) : null;
    this.expectVaultEvents(operations);
    this.applyingRemote = true;
    try {
      for (const operation of operations) {
        if (operation.next) await this.vault.write(operation.path, operation.next);
        else await this.vault.remove(operation.path);
      }
    } catch (error) {
      if (recovery) await this.vault.rollbackRecovery(recovery.directory, recovery.records);
      throw error;
    } finally {
      this.applyingRemote = false;
    }
    this.host.settings.baseHead = response.head;
    this.host.settings.baseManifest = remoteManifest;
    this.host.settings.pendingPull = null;
    await this.reconcileQueueWithWorkingTree(maximum);
    await this.vault.pruneRecovery();
    this.host.setSyncState("\u5DF2\u4FDD\u62A4", response.head ? shortOid(response.head) : "\u7A7A\u4ED3\u5E93");
    return { head: response.head, changed: operations.length, localOnly: plan.localOnlyChanges.length };
  }
  async initialPull() {
    this.requireConfigured();
    if (this.host.settings.pendingHead) throw new Error("\u9996\u6B21\u4E0B\u8F7D\u524D\u5B58\u5728\u672A\u53D1\u5E03\u63D0\u4EA4");
    const maximum = detectCapabilities().max_recommended_chunk_size;
    const localManifest = await this.vault.buildManifest(maximum);
    const { response } = await this.transport.call({ op: "snapshot", head: null });
    if (response.result !== "snapshot") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u4ED3\u5E93\u5FEB\u7167");
    const remoteManifest = response.manifest.filter((entry) => this.vault.allows(entry.path));
    const serverEmpty = response.head === null && remoteManifest.length === 0;
    const localMap = mapManifest(localManifest);
    const operations = [];
    if (!serverEmpty) {
      for (const entry of remoteManifest) {
        if (localMap.get(entry.path)?.content_hash !== entry.content_hash) {
          operations.push({ path: entry.path, next: await this.downloadFile(entry) });
        }
      }
    }
    const remotePaths = new Set(remoteManifest.map((entry) => entry.path));
    const preserved = localManifest.filter((entry) => !remotePaths.has(entry.path));
    const recovery = operations.length ? await this.vault.createRecovery(operations) : null;
    this.expectVaultEvents(operations);
    this.applyingRemote = true;
    try {
      for (const operation of operations) {
        if (operation.next) await this.vault.write(operation.path, operation.next);
      }
    } catch (error) {
      if (recovery) await this.vault.rollbackRecovery(recovery.directory, recovery.records);
      throw error;
    } finally {
      this.applyingRemote = false;
    }
    this.host.settings.baseHead = response.head;
    this.host.settings.baseManifest = remoteManifest;
    this.host.settings.pendingHead = null;
    this.host.settings.pendingManifest = [];
    this.host.settings.pendingCommits = [];
    this.host.settings.pendingPull = null;
    this.host.settings.stagedPaths = [];
    this.host.settings.stagedEntries = {};
    this.host.settings.queue = [];
    this.host.settings.fileCache = {};
    await this.reconcileQueueWithWorkingTree(maximum);
    await this.vault.pruneRecovery();
    this.host.setSyncState(this.host.settings.queue.length ? "\u5F85\u4FDD\u62A4" : "\u5DF2\u4FDD\u62A4", response.head ? shortOid(response.head) : "\u7A7A\u4ED3\u5E93");
    return {
      head: response.head,
      changed: operations.length,
      preserved: preserved.length,
      recovery: recovery?.directory ?? null,
      serverEmpty
    };
  }
  async status() {
    this.requireConfigured();
    const maximum = detectCapabilities().max_recommended_chunk_size;
    const localManifest = await this.vault.buildManifest(maximum);
    const reference = this.referenceManifest();
    const stagedManifest = await this.vault.buildStagedManifest(reference, maximum);
    const working = diffManifest(reference, localManifest);
    const staged = diffManifest(reference, stagedManifest);
    const unstaged = diffManifest(stagedManifest, localManifest);
    this.host.settings.stagedPaths = allPaths(staged);
    let response;
    let online = true;
    try {
      response = (await this.transport.call({ op: "status" })).response;
    } catch (error) {
      if (!(error instanceof SyncProtocolError) || !error.retryable) throw error;
      online = false;
      response = {
        protocol: PROTOCOL_VERSION,
        request_id: "offline-local-status",
        result: "status",
        head: this.host.settings.baseHead,
        pending_head: this.host.settings.pendingHead,
        pending_count: this.host.settings.pendingCommits.length,
        protected_generation: this.host.settings.generation || null,
        protected_unix_ms: this.host.settings.lastProtectedUnixMs
      };
      this.host.setSyncState("\u79BB\u7EBF", error.message);
    }
    const pendingHead = response.result === "status" ? response.pending_head : this.host.settings.pendingHead;
    const pendingCount = response.result === "status" ? response.pending_count : 0;
    if (online && pendingHead !== this.host.settings.pendingHead) {
      throw new Error("\u670D\u52A1\u5668\u4E0E\u672C\u673A\u8BB0\u5F55\u7684\u672A\u53D1\u5E03\u63D0\u4EA4\u4E0D\u4E00\u81F4\uFF1B\u8BF7\u91CD\u65B0\u914D\u5BF9\u8BE5\u8BBE\u5907\u6216\u6062\u590D\u5176\u672C\u5730\u914D\u7F6E");
    }
    return { response, working, staged, unstaged, queue: this.host.settings.queue.length, pendingHead, pendingCount, online };
  }
  async history(limit = 50) {
    this.requireConfigured();
    const { response } = await this.transport.call({ op: "history", limit });
    if (response.result !== "history") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u63D0\u4EA4\u5386\u53F2");
    return response.commits;
  }
  async devices() {
    this.requireConfigured();
    const { response } = await this.transport.call({ op: "list_devices" });
    if (response.result !== "devices") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u8BBE\u5907\u5217\u8868");
    return response.devices;
  }
  async revokeDevice(deviceId) {
    this.requireConfigured();
    const current = await this.transport.describeBundle();
    if (deviceId === current.device_id) throw new Error("\u4E0D\u80FD\u4ECE\u5F53\u524D\u8BBE\u5907\u64A4\u9500\u5F53\u524D\u8EAB\u4EFD\uFF1B\u8BF7\u5728\u53E6\u4E00\u53F0\u5DF2\u8FDE\u63A5\u8BBE\u5907\u4E0A\u6267\u884C");
    const { response } = await this.transport.call({ op: "revoke_device", device_id: deviceId });
    if (response.result !== "ack") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u786E\u8BA4\u8BBE\u5907\u64A4\u9500");
  }
  async stage(paths) {
    for (const path of paths) await this.vault.stagePath(path);
    await this.host.saveSettings();
  }
  async unstage(paths) {
    await this.vault.unstagePaths(paths.map((path) => (0, import_obsidian6.normalizePath)(path)));
    await this.host.saveSettings();
  }
  async discardWorkingChanges(paths) {
    const reference = mapManifest(this.referenceManifest());
    const operations = [];
    for (const raw of paths) {
      const path = (0, import_obsidian6.normalizePath)(raw);
      const entry = reference.get(path);
      operations.push({ path, next: entry ? await this.downloadFile(entry) : null });
    }
    const recovery = operations.length ? await this.vault.createRecovery(operations) : null;
    this.expectVaultEvents(operations);
    this.applyingRemote = true;
    try {
      for (const operation of operations) {
        if (operation.next) await this.vault.write(operation.path, operation.next);
        else await this.vault.remove(operation.path);
      }
    } catch (error) {
      if (recovery) await this.vault.rollbackRecovery(recovery.directory, recovery.records);
      throw error;
    } finally {
      this.applyingRemote = false;
    }
    await this.vault.unstagePaths(paths.map((path) => (0, import_obsidian6.normalizePath)(path)));
    await this.reconcileQueueWithWorkingTree(detectCapabilities().max_recommended_chunk_size);
    return recovery?.directory ?? null;
  }
  async restoreSnapshotToWorkingTree(head) {
    if (this.host.settings.pendingHead) throw new Error("\u6062\u590D\u5386\u53F2\u7248\u672C\u524D\uFF0C\u8BF7\u5148 Push \u6216\u53D6\u6D88\u672A\u53D1\u5E03\u63D0\u4EA4");
    const target = await this.snapshot(head);
    const maximum = detectCapabilities().max_recommended_chunk_size;
    const local = await this.vault.buildManifest(maximum);
    const changes = diffManifest(local, target.manifest);
    const targetMap = mapManifest(target.manifest);
    const operations = [];
    for (const path of allPaths(changes)) {
      const entry = targetMap.get(path);
      operations.push({ path, next: entry ? await this.downloadFile(entry) : null });
    }
    const recovery = operations.length ? await this.vault.createRecovery(operations) : null;
    this.expectVaultEvents(operations);
    this.applyingRemote = true;
    try {
      for (const operation of operations) {
        if (operation.next) await this.vault.write(operation.path, operation.next);
        else await this.vault.remove(operation.path);
      }
    } catch (error) {
      if (recovery) await this.vault.rollbackRecovery(recovery.directory, recovery.records);
      throw error;
    } finally {
      this.applyingRemote = false;
    }
    await this.reconcileQueueWithWorkingTree(maximum);
    return { changed: operations.length, recovery: recovery?.directory ?? null };
  }
  async resolvePendingPull(resolutions) {
    const pending = this.host.settings.pendingPull;
    if (!pending) throw new Error("\u6CA1\u6709\u7B49\u5F85\u5904\u7406\u7684 Pull \u51B2\u7A81");
    for (const path of pending.conflicts) if (!resolutions[path]) throw new Error(`\u5C1A\u672A\u9009\u62E9\u51B2\u7A81\u5904\u7406\u65B9\u5F0F\uFF1A${path}`);
    const { response } = await this.transport.call({ op: "status" });
    if (response.result !== "status" || response.head !== pending.head) throw new Error("\u8FDC\u7AEF\u7248\u672C\u5728\u51B2\u7A81\u5904\u7406\u671F\u95F4\u518D\u6B21\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u6267\u884C Pull");
    const maximum = detectCapabilities().max_recommended_chunk_size;
    const localManifest = await this.vault.buildManifest(maximum);
    const remoteManifest = pending.remoteManifest.filter((entry) => this.vault.allows(entry.path));
    const plan = planThreeWayMerge(this.host.settings.baseManifest, localManifest, remoteManifest);
    const expected = [...pending.conflicts].sort();
    if (JSON.stringify(plan.conflicts) !== JSON.stringify(expected)) throw new Error("\u672C\u5730\u6587\u4EF6\u5728\u51B2\u7A81\u5904\u7406\u671F\u95F4\u518D\u6B21\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u68C0\u67E5\u51B2\u7A81\u9009\u62E9");
    const operations = [];
    for (const entry of plan.remoteWrites) operations.push({ path: entry.path, next: await this.downloadFile(entry) });
    for (const path of plan.remoteDeletes) operations.push({ path, next: null });
    const remoteMap = mapManifest(remoteManifest);
    let localCount = 0;
    let remoteCount = 0;
    let bothCount = 0;
    for (const path of plan.conflicts) {
      const choice = resolutions[path];
      if (choice === "local") {
        localCount += 1;
        continue;
      }
      if (choice === "both") {
        if (await this.vault.exists(path)) {
          const copy = await this.conflictCopyPath(path);
          operations.push({ path: copy, next: await this.vault.read(path) });
        }
        bothCount += 1;
      } else remoteCount += 1;
      const remote = remoteMap.get(path);
      operations.push({ path, next: remote ? await this.downloadFile(remote) : null });
    }
    const recovery = operations.length ? await this.vault.createRecovery(operations) : null;
    this.expectVaultEvents(operations);
    this.applyingRemote = true;
    try {
      for (const operation of operations) {
        if (operation.next) await this.vault.write(operation.path, operation.next);
        else await this.vault.remove(operation.path);
      }
    } catch (error) {
      if (recovery) await this.vault.rollbackRecovery(recovery.directory, recovery.records);
      throw error;
    } finally {
      this.applyingRemote = false;
    }
    this.host.settings.baseHead = pending.head;
    this.host.settings.baseManifest = remoteManifest;
    this.host.settings.pendingPull = null;
    await this.vault.unstagePaths(pending.conflicts);
    await this.reconcileQueueWithWorkingTree(maximum);
    this.host.setSyncState("\u5DF2\u4FDD\u62A4", shortOid(pending.head));
    return { changed: operations.length, local: localCount, remote: remoteCount, both: bothCount };
  }
  async abandonPendingPull() {
    this.host.settings.pendingPull = null;
    await this.host.saveSettings();
    this.host.setSyncState(this.host.settings.queue.length ? "\u5F85\u4FDD\u62A4" : "\u5DF2\u4FDD\u62A4");
  }
  async snapshot(head) {
    this.requireConfigured();
    const { response } = await this.transport.call({ op: "snapshot", head });
    if (response.result !== "snapshot") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u4ED3\u5E93\u5FEB\u7167");
    return { head: response.head, manifest: response.manifest };
  }
  async readFileAt(head, path) {
    const snapshot = await this.snapshot(head);
    const entry = snapshot.manifest.find((file) => file.path === (0, import_obsidian6.normalizePath)(path));
    return entry ? this.downloadFile(entry) : null;
  }
  async readWorkingFile(path) {
    return await this.vault.exists(path) ? this.vault.read(path) : null;
  }
  async readStagedOrReferenceFile(path) {
    const staged = await this.vault.readStaged(path);
    if (staged !== void 0) return staged;
    const reference = this.referenceManifest().find((entry) => entry.path === (0, import_obsidian6.normalizePath)(path));
    return reference ? this.downloadFile(reference) : null;
  }
  async readReferenceFile(path) {
    const reference = this.referenceManifest().find((entry) => entry.path === (0, import_obsidian6.normalizePath)(path));
    return reference ? this.downloadFile(reference) : null;
  }
  async stageHunk(path, hunkIndex, expectedBefore, expectedAfter) {
    const beforeBytes = await this.readStagedOrReferenceFile(path);
    const afterBytes = await this.readWorkingFile(path);
    if (nullableHash2(beforeBytes) !== expectedBefore || nullableHash2(afterBytes) !== expectedAfter) throw new Error("\u6587\u4EF6\u5728\u6682\u5B58\u524D\u518D\u6B21\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u5DEE\u5F02");
    const before = decodeText2(beforeBytes);
    const after = decodeText2(afterBytes);
    if (!before || !after) throw new Error("\u4E8C\u8FDB\u5236\u6587\u4EF6\u4E0D\u652F\u6301\u5206\u5757\u6682\u5B58");
    const lines = applyDiffHunk(before.lines, after.lines, hunkIndex, true);
    const bytes = afterBytes === null && lines.length === 0 ? null : new TextEncoder().encode(lines.join("\n"));
    await this.vault.stageBytes(path, bytes);
    await this.host.saveSettings();
  }
  async unstageHunk(path, hunkIndex, expectedBefore, expectedAfter) {
    const beforeBytes = await this.readReferenceFile(path);
    const stagedBytes = await this.vault.readStaged(path);
    if (stagedBytes === void 0) throw new Error("\u8BE5\u6587\u4EF6\u6CA1\u6709\u5DF2\u6682\u5B58\u53D8\u5316");
    if (nullableHash2(beforeBytes) !== expectedBefore || nullableHash2(stagedBytes) !== expectedAfter) throw new Error("\u5DF2\u6682\u5B58\u5185\u5BB9\u518D\u6B21\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u5DEE\u5F02");
    const before = decodeText2(beforeBytes);
    const after = decodeText2(stagedBytes);
    if (!before || !after) throw new Error("\u4E8C\u8FDB\u5236\u6587\u4EF6\u4E0D\u652F\u6301\u5206\u5757\u53D6\u6D88\u6682\u5B58");
    const lines = applyDiffHunk(before.lines, after.lines, hunkIndex, false);
    const bytes = beforeBytes === null && lines.length === 0 ? null : new TextEncoder().encode(lines.join("\n"));
    if (nullableHash2(bytes) === nullableHash2(beforeBytes)) await this.vault.unstagePaths([path]);
    else await this.vault.stageBytes(path, bytes);
    await this.host.saveSettings();
  }
  referenceManifest() {
    return this.host.settings.pendingHead ? this.host.settings.pendingManifest : this.host.settings.baseManifest;
  }
  async conflictCopyPath(path) {
    const bundle = await this.transport.describeBundle();
    const safeDevice = bundle.device_name.replace(/[^A-Za-z0-9_-]+/gu, "-").replace(/^-+|-+$/gu, "").slice(0, 32) || "device";
    const timestamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/gu, "-");
    const slash = path.lastIndexOf("/");
    const directory = slash >= 0 ? path.slice(0, slash + 1) : "";
    const name = slash >= 0 ? path.slice(slash + 1) : path;
    const dot = name.lastIndexOf(".");
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const extension = dot > 0 ? name.slice(dot) : "";
    let candidate = `${directory}${stem}.local-${safeDevice}-${timestamp}${extension}`;
    let suffix = 2;
    while (await this.vault.exists(candidate)) {
      candidate = `${directory}${stem}.local-${safeDevice}-${timestamp}-${suffix}${extension}`;
      suffix += 1;
    }
    return candidate;
  }
  async restoreLatestRecovery() {
    const restored = await this.vault.restoreLatestRecovery();
    if (restored) {
      await this.scanForChanges();
      await this.host.saveSettings();
    }
    return restored;
  }
  async flushProtectionInternal() {
    if (!this.configured()) {
      this.host.setSyncState("\u672A\u914D\u7F6E");
      return;
    }
    if (!this.host.settings.queue.length) {
      this.host.setSyncState(this.host.settings.pendingHead ? "\u5F85 Push" : "\u5DF2\u4FDD\u62A4", this.host.settings.pendingHead ? shortOid(this.host.settings.pendingHead) : void 0);
      return;
    }
    this.host.setSyncState("\u6B63\u5728\u4FDD\u62A4", `${this.host.settings.queue.length} \u9879`);
    const batch = this.host.settings.queue.slice(0, 100).map((entry) => ({ ...entry }));
    try {
      if (!this.generationChecked) {
        const status = await this.transport.call({ op: "status" });
        if (status.response.result === "status" && status.response.protected_generation !== null) {
          this.host.settings.generation = Math.max(this.host.settings.generation, status.response.protected_generation);
        }
        this.generationChecked = true;
      }
      const maximum = detectCapabilities().max_recommended_chunk_size;
      const changes = [];
      for (const queued of batch) {
        if (queued.kind === "delete" || !await this.vault.exists(queued.path)) {
          changes.push({ path: queued.path, kind: "delete", file: null });
          continue;
        }
        const described = await this.vault.describeWithPieces(queued.path, maximum);
        await this.uploadPieces(described.pieces);
        changes.push({ path: queued.path, kind: "put", file: described.entry });
      }
      const generation = this.host.settings.generation + 1;
      const { response } = await this.transport.call({ op: "protect", generation, changes });
      if (response.result !== "protected") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u786E\u8BA4\u4FDD\u62A4\u5FEB\u7167");
      this.host.settings.generation = response.generation;
      this.host.settings.lastProtectedUnixMs = response.protected_unix_ms;
      for (const completed of batch) {
        const current = this.host.settings.queue.find((entry) => entry.path === completed.path);
        if (current?.enqueuedAt === completed.enqueuedAt) this.host.settings.queue = this.host.settings.queue.filter((entry) => entry !== current);
        if (completed.kind === "delete") delete this.host.settings.fileCache[completed.path];
      }
      await this.host.saveSettings();
      if (this.host.settings.queue.length) await this.flushProtectionInternal();
      else this.host.setSyncState(this.host.settings.pendingHead ? "\u5F85 Push" : "\u5DF2\u4FDD\u62A4", this.host.settings.pendingHead ? shortOid(this.host.settings.pendingHead) : new Date(response.protected_unix_ms).toLocaleTimeString());
    } catch (error) {
      this.host.setSyncState(error instanceof SyncProtocolError && error.code === "merge_conflict" ? "\u51B2\u7A81" : "\u79BB\u7EBF", error instanceof Error ? error.message : String(error));
      await this.host.saveSettings();
      throw error;
    }
  }
  async ensureManifestChunks(manifest, maximum, stagedSource = false) {
    const query = manifest.flatMap((entry) => entry.chunks);
    const missing = /* @__PURE__ */ new Set();
    for (const group of groups(query, 500)) {
      const { response } = await this.transport.call({ op: "query_chunks", chunks: group });
      if (response.result !== "missing_chunks") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u5206\u5757\u72B6\u6001");
      for (const hash of response.hashes) missing.add(hash);
    }
    if (!missing.size) return;
    for (const entry of manifest) {
      if (!entry.chunks.some((chunk) => missing.has(chunk.hash))) continue;
      const described = stagedSource && this.host.settings.stagedEntries[entry.path]?.kind === "put" ? await this.vault.describeStagedWithPieces(entry.path, maximum) : await this.vault.describeWithPieces(entry.path, maximum);
      if (described.entry.content_hash !== entry.content_hash) throw new Error(`\u63D0\u4EA4\u524D\u6587\u4EF6\u518D\u6B21\u53D1\u751F\u53D8\u5316\uFF1A${entry.path}`);
      await this.uploadPieces(described.pieces.filter((piece) => missing.has(piece.ref.hash)));
    }
  }
  async uploadPieces(pieces) {
    if (!pieces.length) return;
    const { response } = await this.transport.call({ op: "query_chunks", chunks: pieces.map((piece) => piece.ref) });
    if (response.result !== "missing_chunks") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u5206\u5757\u72B6\u6001");
    const missing = new Set(response.hashes);
    for (const piece of pieces) if (missing.has(piece.ref.hash)) {
      const result = await this.transport.call({ op: "put_chunk", chunk: piece.ref }, Uint8Array.from(piece.bytes));
      if (result.response.result !== "ack") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u786E\u8BA4\u6570\u636E\u5757");
    }
  }
  async downloadFile(entry) {
    const parts = [];
    let total = 0;
    for (const chunk of entry.chunks) {
      const { response, payload } = await this.transport.call({ op: "get_chunk", hash: chunk.hash });
      if (response.result !== "chunk" || response.hash !== chunk.hash || response.size !== chunk.size || payload.length !== chunk.size) throw new Error(`\u670D\u52A1\u5668\u8FD4\u56DE\u7684\u6570\u636E\u5757\u65E0\u6548\uFF1A${entry.path}`);
      parts.push(payload);
      total += payload.length;
    }
    const bytes = new Uint8Array(total);
    let offset = 0;
    for (const part of parts) {
      bytes.set(part, offset);
      offset += part.length;
    }
    this.vault.verifyBytes(entry, bytes);
    return bytes;
  }
  async reconcileQueueWithWorkingTree(maximum) {
    const local = await this.vault.buildManifest(maximum);
    const changes = diffManifest(this.referenceManifest(), local);
    const previous = new Map(this.host.settings.queue.map((entry) => [entry.path, entry]));
    const now = Date.now();
    this.host.settings.queue = [
      ...changes.added.map((path) => ({ path, kind: "put", enqueuedAt: previous.get(path)?.enqueuedAt ?? now })),
      ...changes.modified.map((path) => ({ path, kind: "put", enqueuedAt: previous.get(path)?.enqueuedAt ?? now })),
      ...changes.deleted.map((path) => ({ path, kind: "delete", enqueuedAt: previous.get(path)?.enqueuedAt ?? now }))
    ].sort((left, right) => left.path.localeCompare(right.path));
    await this.host.saveSettings();
  }
  requireConfigured() {
    if (!this.configured()) throw new Error("\u6B64\u8BBE\u5907\u5C1A\u672A\u8FDE\u63A5 Knowledge Sync");
  }
};
function groups(values, size) {
  const output = [];
  for (let index = 0; index < values.length; index += size) output.push(values.slice(index, index + size));
  return output;
}
function shortOid(oid) {
  return oid.slice(0, 8);
}
function nullableHash2(bytes) {
  return bytes === null ? "<missing>" : hashBytes(bytes);
}
function allPaths(changes) {
  return [...changes.added, ...changes.modified, ...changes.deleted].sort();
}
function mapManifest(manifest) {
  return new Map(manifest.map((entry) => [entry.path, entry]));
}

// src/main.ts
var KnowledgeSyncPlugin = class extends import_obsidian7.Plugin {
  engine;
  statusBar;
  flushTimer = null;
  saveChain = Promise.resolve();
  pairingModal = null;
  async onload() {
    await this.loadSettings();
    await initializeCrypto();
    this.engine = new SyncEngine(this);
    this.registerView(SOURCE_CONTROL_VIEW, (leaf) => new SourceControlView(leaf, this));
    this.registerView(HISTORY_VIEW, (leaf) => new HistoryView(leaf, this));
    this.registerView(DIFF_VIEW, (leaf) => new DiffView(leaf, this));
    this.statusBar = this.addStatusBarItem();
    this.statusBar.addClass("knowledge-sync-status");
    this.statusBar.onclick = () => {
      void (!this.engine.configured() ? this.openPairing() : this.settings.pendingPull ? this.openConflictResolver() : this.openSourceControl());
    };
    this.setSyncState(this.engine.configured() ? this.settings.queue.length ? "\u5F85\u4FDD\u62A4" : this.settings.pendingHead ? "\u5F85 Push" : "\u5DF2\u4FDD\u62A4" : "\u672A\u914D\u7F6E");
    this.addSettingTab(new KnowledgeSyncSettingTab(this));
    this.addRibbonIcon("git-pull-request", "\u6253\u5F00 Knowledge Sync", () => {
      void (this.engine.configured() ? this.openSourceControl() : this.openPairing());
    });
    this.registerCommands();
    this.registerVaultEvents();
    this.registerInterval(window.setInterval(() => {
      void this.scanAndProtect(false);
    }, 5 * 60 * 1e3));
    const start = () => {
      if (this.engine.configured()) void this.scanAndProtect(false);
      else window.setTimeout(() => {
        void this.openPairing();
      }, 250);
    };
    if (this.app.workspace.layoutReady) start();
    else this.app.workspace.onLayoutReady(start);
  }
  onunload() {
    if (this.flushTimer !== null) window.clearTimeout(this.flushTimer);
    this.pairingModal?.close();
    this.engine?.transport.clearSession();
  }
  async loadSettings() {
    const loaded = await this.loadData();
    this.settings = { ...structuredClone(DEFAULT_SETTINGS), ...loaded ?? {} };
    for (const key of ["queue", "baseManifest", "pendingManifest", "pendingCommits", "stagedPaths", "ignoredPaths"]) {
      if (!Array.isArray(this.settings[key])) this.settings[key] = structuredClone(DEFAULT_SETTINGS[key]);
    }
    if (!this.settings.fileCache || typeof this.settings.fileCache !== "object") this.settings.fileCache = {};
    if (!this.settings.stagedEntries || typeof this.settings.stagedEntries !== "object") this.settings.stagedEntries = {};
    this.settings.queue = this.settings.queue.filter((entry) => shouldSyncPath(entry.path));
    this.settings.baseManifest = this.settings.baseManifest.filter((entry) => shouldSyncPath(entry.path));
    this.settings.pendingManifest = this.settings.pendingManifest.filter((entry) => shouldSyncPath(entry.path));
    if (this.settings.pendingPull) {
      this.settings.pendingPull.remoteManifest = this.settings.pendingPull.remoteManifest.filter((entry) => shouldSyncPath(entry.path));
      this.settings.pendingPull.conflicts = this.settings.pendingPull.conflicts.filter(shouldSyncPath);
      this.settings.pendingPull.resolutions = Object.fromEntries(
        Object.entries(this.settings.pendingPull.resolutions).filter(([path]) => shouldSyncPath(path))
      );
    }
    for (const path of Object.keys(this.settings.fileCache)) if (!shouldSyncPath(path)) delete this.settings.fileCache[path];
    for (const path of Object.keys(this.settings.stagedEntries)) if (!shouldSyncPath(path)) delete this.settings.stagedEntries[path];
    this.settings.stagedPaths = Object.keys(this.settings.stagedEntries).sort();
  }
  async saveSettings() {
    const snapshot = structuredClone(this.settings);
    this.saveChain = this.saveChain.then(() => this.saveData(snapshot));
    await this.saveChain;
  }
  resetTransport() {
    this.engine?.transport.clearSession();
    this.setSyncState(this.settings.serverAddress && this.settings.clientBundle ? this.settings.pendingHead ? "\u5F85 Push" : "\u5F85\u4FDD\u62A4" : "\u672A\u914D\u7F6E");
  }
  async pairDevice(encodedInvitation) {
    if (this.engine.configured()) throw new Error("\u6B64\u8BBE\u5907\u5DF2\u7ECF\u8FDE\u63A5\uFF1B\u5982\u9700\u66F4\u6362\u8EAB\u4EFD\uFF0C\u8BF7\u5148\u5728\u670D\u52A1\u5668\u64A4\u9500\u5F53\u524D\u8BBE\u5907");
    const invitation = decodeInvitation(encodedInvitation);
    const bundle = await enrollWithInvitation(invitation);
    this.settings.serverAddress = invitation.serverAddress;
    this.settings.port = invitation.port;
    this.settings.clientBundle = bundle;
    this.settings.queue = [];
    this.settings.generation = 0;
    this.settings.baseHead = null;
    this.settings.baseManifest = [];
    this.settings.pendingHead = null;
    this.settings.pendingManifest = [];
    this.settings.pendingCommits = [];
    this.settings.stagedPaths = [];
    this.settings.stagedEntries = {};
    this.settings.fileCache = {};
    this.settings.lastProtectedUnixMs = null;
    this.settings.pendingPull = null;
    this.resetTransport();
    await this.saveSettings();
    try {
      await this.engine.transport.testConnection();
      return await this.engine.initialPull();
    } catch (error) {
      throw new Error(`\u8BBE\u5907\u8EAB\u4EFD\u5DF2\u4FDD\u5B58\uFF0C\u4F46\u9996\u6B21\u4E0B\u8F7D\u672A\u5B8C\u6210\u3002\u7F51\u7EDC\u6062\u590D\u540E\u6267\u884C Pull \u5373\u53EF\u7EE7\u7EED\u3002${error instanceof Error ? ` ${error.message}` : ""}`);
    }
  }
  async openPairing() {
    if (this.engine.configured()) {
      await this.openSourceControl();
      return;
    }
    if (this.pairingModal) return;
    const modal = new DevicePairingModal(this.app, this, () => {
      this.pairingModal = null;
    });
    this.pairingModal = modal;
    modal.open();
  }
  setSyncState(state, detail) {
    if (!this.statusBar) return;
    this.statusBar.dataset.state = state;
    this.statusBar.setText(detail ? `KS \xB7 ${state} \xB7 ${truncate(detail, 24)}` : `KS \xB7 ${state}`);
    this.statusBar.setAttribute("aria-label", detail ? `${state}\uFF1A${detail}` : state);
  }
  defaultCommitMessage(files) {
    return buildCommitMessage(this.settings.commitMessageTemplate, files);
  }
  async commit(rawMessage, all) {
    let message = rawMessage.trim();
    if (!message) {
      const status = await this.engine.status();
      const files = all ? countChanges(status.working) : countChanges(status.staged);
      message = this.defaultCommitMessage(files);
    }
    await this.runVisible(async () => {
      const commit = await this.engine.commit(message, all);
      this.notice(`Commit \u5B8C\u6210\uFF1A${commit.oid.slice(0, 8)}`);
      await this.refreshVersionViews();
    });
  }
  async push() {
    await this.runVisible(async () => {
      const head = await this.engine.push();
      this.notice(`Push \u5B8C\u6210\uFF1A${head.slice(0, 8)}`);
      await this.refreshVersionViews();
    });
  }
  async commitPush(rawMessage) {
    const status = await this.engine.status();
    const suggested = this.defaultCommitMessage(countChanges(status.working) || countChanges(status.staged));
    const message = rawMessage?.trim() || await requestCommitMessage(this.app, suggested);
    if (!message) return;
    await this.runVisible(async () => {
      const commit = await this.engine.commitPush(message);
      this.notice(`Commit / Push \u5B8C\u6210\uFF1A${commit.oid.slice(0, 8)}`);
      await this.refreshVersionViews();
    });
  }
  async pull() {
    try {
      const result = await this.engine.pull();
      this.notice(`Pull \u5B8C\u6210\uFF1A\u66F4\u65B0 ${result.changed} \u9879\uFF0C\u672C\u5730\u4FDD\u7559 ${result.localOnly} \u9879`);
      await this.refreshVersionViews();
    } catch (error) {
      if (error instanceof SyncProtocolError && error.code === "merge_conflict" && this.settings.pendingPull) {
        new import_obsidian7.Notice(error.message, 1e4);
        await this.openConflictResolver();
        return;
      }
      new import_obsidian7.Notice(error instanceof Error ? error.message : String(error), 1e4);
      throw error;
    }
  }
  async openConflictResolver() {
    if (!this.settings.pendingPull) {
      this.notice("\u5F53\u524D\u6CA1\u6709 Pull \u51B2\u7A81");
      return;
    }
    new ConflictResolverModal(this.app, this, this.settings.pendingPull).open();
  }
  async resolveConflicts(resolutions) {
    await this.runVisible(async () => {
      const result = await this.engine.resolvePendingPull(resolutions);
      this.notice(`\u51B2\u7A81\u5DF2\u5904\u7406\uFF1A\u672C\u5730 ${result.local}\uFF0C\u8FDC\u7AEF ${result.remote}\uFF0C\u4E24\u4EFD ${result.both}`);
      await this.refreshVersionViews();
    });
  }
  async openSourceControl() {
    if (!this.engine.configured()) {
      await this.openPairing();
      return;
    }
    await this.activateView(SOURCE_CONTROL_VIEW, "left");
    const view = this.app.workspace.getLeavesOfType(SOURCE_CONTROL_VIEW)[0]?.view;
    if (view instanceof SourceControlView) await view.refresh();
  }
  async openHistory() {
    await this.activateView(HISTORY_VIEW, "right");
    const view = this.app.workspace.getLeavesOfType(HISTORY_VIEW)[0]?.view;
    if (view instanceof HistoryView) await view.refresh();
  }
  async openWorkingDiff(path) {
    await this.openDiff({ path, mode: "unstaged", beforeLabel: this.settings.stagedEntries[path] ? "\u5DF2\u6682\u5B58" : "\u57FA\u7EBF", afterLabel: "\u5DE5\u4F5C\u533A" });
  }
  async openStagedDiff(path) {
    await this.openDiff({ path, mode: "staged", beforeLabel: "\u57FA\u7EBF", afterLabel: "\u5DF2\u6682\u5B58" });
  }
  async openDiff(state) {
    let leaf = this.app.workspace.getLeavesOfType(DIFF_VIEW)[0];
    if (!leaf) leaf = this.app.workspace.getLeaf("tab");
    await leaf.setViewState({ type: DIFF_VIEW, active: true, state: { ...state } });
    await this.app.workspace.revealLeaf(leaf);
  }
  async openFile(path) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (file instanceof import_obsidian7.TFile) await this.app.workspace.getLeaf(false).openFile(file);
    else this.notice(`\u6587\u4EF6\u5F53\u524D\u4E0D\u5B58\u5728\uFF1A${path}`);
  }
  async applyDiffHunk(path, hunkIndex, staged, beforeHash, afterHash) {
    await this.runVisible(async () => {
      if (staged) await this.engine.unstageHunk(path, hunkIndex, beforeHash, afterHash);
      else await this.engine.stageHunk(path, hunkIndex, beforeHash, afterHash);
      await this.refreshVersionViews();
    });
  }
  async confirmDiscard(paths) {
    new ConfirmActionModal(
      this.app,
      paths.length === 1 ? "\u4E22\u5F03\u5DE5\u4F5C\u533A\u53D8\u5316" : "\u4E22\u5F03\u5168\u90E8\u5DE5\u4F5C\u533A\u53D8\u5316",
      `\u5C06\u6062\u590D ${paths.length} \u4E2A\u6587\u4EF6\u5230\u6700\u8FD1\u4E00\u6B21\u672C\u5730\u63D0\u4EA4\u6216\u540C\u6B65\u57FA\u7EBF\u3002\u64CD\u4F5C\u524D\u4F1A\u751F\u6210\u53EF\u6062\u590D\u5907\u4EFD\u3002`,
      "\u4E22\u5F03\u5E76\u521B\u5EFA\u5907\u4EFD",
      async () => {
        const recovery = await this.engine.discardWorkingChanges(paths);
        this.notice(recovery ? `\u53D8\u5316\u5DF2\u4E22\u5F03\uFF1B\u5907\u4EFD\u4F4D\u4E8E ${recovery}` : "\u6CA1\u6709\u9700\u8981\u4E22\u5F03\u7684\u53D8\u5316");
        await this.refreshVersionViews();
      }
    ).open();
  }
  async confirmRestoreSnapshot(head) {
    new ConfirmActionModal(
      this.app,
      "\u6062\u590D\u5386\u53F2\u7248\u672C",
      `\u5C06\u5F53\u524D\u5DE5\u4F5C\u533A\u53D8\u4E3A\u7248\u672C ${head.slice(0, 8)} \u7684\u5185\u5BB9\u3002\u4E0D\u4F1A\u79FB\u52A8\u8FDC\u7AEF\u7248\u672C\uFF1B\u6062\u590D\u7ED3\u679C\u4F1A\u4F5C\u4E3A\u65B0\u7684\u5DE5\u4F5C\u533A\u53D8\u5316\uFF0C\u64CD\u4F5C\u524D\u4F1A\u751F\u6210\u5907\u4EFD\u3002`,
      "\u6062\u590D\u5230\u5DE5\u4F5C\u533A",
      async () => {
        const result = await this.engine.restoreSnapshotToWorkingTree(head);
        this.notice(`\u5DF2\u6062\u590D ${result.changed} \u9879\uFF1B\u8BF7\u68C0\u67E5\u5DEE\u5F02\u540E\u518D Commit`);
        await this.refreshVersionViews();
      }
    ).open();
  }
  registerCommands() {
    this.addCommand({ id: "pair-device", name: "\u8FDE\u63A5\u6B64\u8BBE\u5907", checkCallback: (checking) => {
      if (this.engine.configured()) return false;
      if (!checking) void this.openPairing();
      return true;
    } });
    this.addCommand({ id: "open-source-control", name: "\u6253\u5F00\u53D8\u66F4\u4E2D\u5FC3", callback: () => {
      void this.openSourceControl();
    } });
    this.addCommand({ id: "open-history", name: "\u6253\u5F00\u63D0\u4EA4\u5386\u53F2", callback: () => {
      void this.openHistory();
    } });
    this.addCommand({ id: "open-current-diff", name: "\u67E5\u770B\u5F53\u524D\u6587\u4EF6\u5DEE\u5F02", checkCallback: (checking) => {
      const file = this.app.workspace.getActiveFile();
      if (!file) return false;
      if (!checking) void this.openWorkingDiff(file.path);
      return true;
    } });
    this.addCommand({ id: "stage-current-file", name: "\u6682\u5B58\u5F53\u524D\u6587\u4EF6", checkCallback: (checking) => {
      const file = this.app.workspace.getActiveFile();
      if (!file) return false;
      if (!checking) void this.stagePaths([file.path], true);
      return true;
    } });
    this.addCommand({ id: "unstage-current-file", name: "\u53D6\u6D88\u6682\u5B58\u5F53\u524D\u6587\u4EF6", checkCallback: (checking) => {
      const file = this.app.workspace.getActiveFile();
      if (!file) return false;
      if (!checking) void this.stagePaths([file.path], false);
      return true;
    } });
    this.addCommand({ id: "stage-all", name: "\u6682\u5B58\u5168\u90E8\u53D8\u5316", callback: () => {
      void this.stageAll(true);
    } });
    this.addCommand({ id: "unstage-all", name: "\u53D6\u6D88\u6682\u5B58\u5168\u90E8\u53D8\u5316", callback: () => {
      void this.stageAll(false);
    } });
    this.addCommand({ id: "discard-current-file", name: "\u4E22\u5F03\u5F53\u524D\u6587\u4EF6\u53D8\u5316", checkCallback: (checking) => {
      const file = this.app.workspace.getActiveFile();
      if (!file) return false;
      if (!checking) void this.confirmDiscard([file.path]);
      return true;
    } });
    this.addCommand({ id: "exclude-current-file", name: "\u6392\u9664\u5F53\u524D\u6587\u4EF6", checkCallback: (checking) => {
      const file = this.app.workspace.getActiveFile();
      if (!file) return false;
      if (!checking) void this.excludePath(file.path);
      return true;
    } });
    this.addCommand({ id: "discard-all", name: "\u4E22\u5F03\u5168\u90E8\u5DE5\u4F5C\u533A\u53D8\u5316", callback: () => {
      void this.confirmDiscardAll();
    } });
    this.addCommand({ id: "commit-staged", name: "Commit \u5DF2\u6682\u5B58\u53D8\u5316", callback: () => {
      void this.requestCommit(false);
    } });
    this.addCommand({ id: "commit-all", name: "Commit \u5168\u90E8\u53D8\u5316", callback: () => {
      void this.requestCommit(true);
    } });
    this.addCommand({ id: "push", name: "Push \u672A\u53D1\u5E03\u63D0\u4EA4", callback: () => {
      void this.push();
    } });
    this.addCommand({ id: "commit-push", name: "Commit / Push \u5168\u90E8\u53D8\u5316", callback: () => {
      void this.commitPush();
    } });
    this.addCommand({ id: "pull-refresh", name: "Pull / \u5237\u65B0", callback: () => {
      void this.pull();
    } });
    this.addCommand({ id: "resolve-conflicts", name: "\u5904\u7406 Pull \u51B2\u7A81", checkCallback: (checking) => {
      if (!this.settings.pendingPull) return false;
      if (!checking) void this.openConflictResolver();
      return true;
    } });
    this.addCommand({ id: "protect-now", name: "\u7ACB\u5373\u4FDD\u62A4\u5F85\u4E0A\u4F20\u53D8\u5316", callback: () => this.runVisible(() => this.engine.flushProtection(), "\u4FDD\u62A4\u5B8C\u6210") });
    this.addCommand({ id: "scan-changes", name: "\u91CD\u65B0\u626B\u63CF\u53D8\u5316", callback: () => this.runVisible(() => this.scanAndProtect(true), "\u626B\u63CF\u5B8C\u6210") });
    this.addCommand({ id: "discard-pending-commits", name: "\u5C06\u672A\u53D1\u5E03\u63D0\u4EA4\u8F6C\u6362\u56DE\u5DE5\u4F5C\u533A\u53D8\u5316", callback: () => {
      void this.confirmDiscardPending();
    } });
    this.addCommand({ id: "restore-pull-backup", name: "\u6062\u590D\u6700\u8FD1\u4E00\u6B21\u64CD\u4F5C\u5907\u4EFD", callback: () => {
      void this.restoreRecovery();
    } });
  }
  registerVaultEvents() {
    this.registerEvent(this.app.vault.on("create", (file) => {
      if (file instanceof import_obsidian7.TFile) void this.onPathChange(file.path, "put");
    }));
    this.registerEvent(this.app.vault.on("modify", (file) => {
      if (file instanceof import_obsidian7.TFile) void this.onPathChange(file.path, "put");
    }));
    this.registerEvent(this.app.vault.on("delete", (file) => {
      if (file instanceof import_obsidian7.TFile) void this.onPathChange(file.path, "delete");
    }));
    this.registerEvent(this.app.vault.on("rename", (file, oldPath) => {
      if (file instanceof import_obsidian7.TFile) {
        void this.onPathChange(oldPath, "delete");
        void this.onPathChange(file.path, "put");
      }
    }));
    this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
      if (!(file instanceof import_obsidian7.TFile)) return;
      menu.addItem((item) => item.setTitle("Knowledge Sync\uFF1A\u67E5\u770B\u5DEE\u5F02").setIcon("diff").onClick(() => this.openWorkingDiff(file.path)));
      menu.addItem((item) => item.setTitle("Knowledge Sync\uFF1A\u6682\u5B58").setIcon("plus").onClick(() => this.stagePaths([file.path], true)));
      menu.addItem((item) => item.setTitle("Knowledge Sync\uFF1A\u4E22\u5F03\u53D8\u5316").setIcon("undo-2").onClick(() => this.confirmDiscard([file.path])));
      menu.addItem((item) => item.setTitle("Knowledge Sync\uFF1A\u6392\u9664\u6B64\u6587\u4EF6").setIcon("ban").onClick(() => this.excludePath(file.path)));
    }));
  }
  async requestCommit(all) {
    const status = await this.engine.status();
    const files = all ? countChanges(status.working) : countChanges(status.staged);
    const message = await requestCommitMessage(this.app, this.defaultCommitMessage(files));
    if (message) await this.commit(message, all);
  }
  async stageAll(stage) {
    await this.runVisible(async () => {
      const status = await this.engine.status();
      const paths = [...status.working.added, ...status.working.modified, ...status.working.deleted];
      if (stage) await this.engine.stage(paths);
      else await this.engine.unstage(paths);
      await this.refreshVersionViews();
    });
  }
  async stagePaths(paths, stage) {
    await this.runVisible(async () => {
      if (stage) await this.engine.stage(paths);
      else await this.engine.unstage(paths);
      await this.refreshVersionViews();
    });
  }
  async excludePath(path) {
    if (!this.settings.ignoredPaths.includes(path)) this.settings.ignoredPaths.push(path);
    await this.engine.unstage([path]);
    await this.engine.scanForChanges();
    this.notice(`\u5DF2\u6392\u9664\uFF1A${path}`);
    await this.refreshVersionViews();
  }
  async confirmDiscardAll() {
    await this.runVisible(async () => {
      const status = await this.engine.status();
      const paths = [...status.working.added, ...status.working.modified, ...status.working.deleted];
      if (!paths.length) {
        this.notice("\u6CA1\u6709\u53EF\u4E22\u5F03\u7684\u5DE5\u4F5C\u533A\u53D8\u5316");
        return;
      }
      await this.confirmDiscard(paths);
    });
  }
  async confirmDiscardPending() {
    if (!this.settings.pendingHead) {
      this.notice("\u6CA1\u6709\u672A\u53D1\u5E03\u63D0\u4EA4");
      return;
    }
    new ConfirmActionModal(this.app, "\u53D6\u6D88\u672A\u53D1\u5E03\u63D0\u4EA4", "\u670D\u52A1\u5668\u4F1A\u5220\u9664\u6B64\u8BBE\u5907\u7684\u672A\u53D1\u5E03\u63D0\u4EA4\u5F15\u7528\uFF0C\u4F46\u5DE5\u4F5C\u533A\u6587\u4EF6\u4E0D\u4F1A\u88AB\u6539\u52A8\uFF1B\u8FD9\u4E9B\u5185\u5BB9\u4F1A\u91CD\u65B0\u663E\u793A\u4E3A\u672A\u63D0\u4EA4\u53D8\u5316\u3002", "\u8F6C\u6362\u56DE\u5DE5\u4F5C\u533A", async () => {
      await this.engine.discardPendingCommits();
      await this.refreshVersionViews();
    }).open();
  }
  async activateView(type, side) {
    let leaf = this.app.workspace.getLeavesOfType(type)[0];
    if (leaf && !isExpectedView(leaf.view, type)) {
      leaf.detach();
      leaf = void 0;
    }
    if (!leaf) leaf = side === "left" ? this.app.workspace.getLeftLeaf(false) ?? this.app.workspace.getLeaf(true) : this.app.workspace.getRightLeaf(false) ?? this.app.workspace.getLeaf(true);
    await leaf.setViewState({ type, active: true });
    await this.app.workspace.revealLeaf(leaf);
  }
  async refreshVersionViews() {
    const leaves = [
      ...this.app.workspace.getLeavesOfType(SOURCE_CONTROL_VIEW),
      ...this.app.workspace.getLeavesOfType(HISTORY_VIEW),
      ...this.app.workspace.getLeavesOfType(DIFF_VIEW)
    ];
    for (const leaf of leaves) {
      const view = leaf.view;
      if (typeof view.refresh === "function") await view.refresh();
    }
  }
  async onPathChange(path, kind) {
    if (await this.engine.shouldIgnoreVaultEvent(path, kind)) return;
    await this.engine.enqueue(path, kind);
    this.scheduleProtection();
  }
  scheduleProtection() {
    if (this.flushTimer !== null) window.clearTimeout(this.flushTimer);
    this.flushTimer = window.setTimeout(() => {
      this.flushTimer = null;
      void this.engine.flushProtection().then(() => this.refreshVersionViews()).catch(() => void 0);
    }, this.settings.protectionDebounceMs);
  }
  async scanAndProtect(showNotice) {
    if (!this.engine.configured()) return;
    const count2 = await this.engine.scanForChanges();
    if (count2) await this.engine.flushProtection();
    await this.refreshVersionViews();
    if (showNotice) this.notice(count2 ? `\u5DF2\u5904\u7406 ${count2} \u9879\u53D8\u5316` : "\u672A\u53D1\u73B0\u53D8\u5316");
  }
  async restoreRecovery() {
    await this.runVisible(async () => {
      const directory = await this.engine.restoreLatestRecovery();
      this.notice(directory ? `\u5DF2\u4ECE ${directory} \u6062\u590D` : "\u6CA1\u6709\u53EF\u6062\u590D\u7684\u64CD\u4F5C\u5907\u4EFD");
      await this.refreshVersionViews();
    });
  }
  notice(message) {
    if (this.settings.showNotices) new import_obsidian7.Notice(message);
  }
  async runVisible(action, success) {
    try {
      await action();
      if (success) this.notice(success);
    } catch (error) {
      new import_obsidian7.Notice(error instanceof Error ? error.message : String(error), 1e4);
      throw error;
    }
  }
};
function countChanges(changes) {
  return changes.added.length + changes.modified.length + changes.deleted.length;
}
function truncate(value, maximum) {
  return value.length <= maximum ? value : `${value.slice(0, maximum - 1)}\u2026`;
}
function isExpectedView(view, type) {
  if (type === SOURCE_CONTROL_VIEW) return view instanceof SourceControlView;
  if (type === HISTORY_VIEW) return view instanceof HistoryView;
  if (type === DIFF_VIEW) return view instanceof DiffView;
  return false;
}
