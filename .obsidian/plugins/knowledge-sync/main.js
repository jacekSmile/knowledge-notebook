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
var knowledge_sync_crypto_bg_default = __toBinary("AGFzbQEAAAABmgIfYAAAYAF/AGABfwF/YAJ/fwBgAn9/AX9gA39/fwBgA39/fwF/YAR/f39/AGAEf39/fwF/YAV/f39/fwBgBX9/f39/AX9gBn9/f39/fwBgBn9/f39/fwF/YAd/f39/f39/AGAHf39/f39/fwF/YAh/f39/f39/fwBgC39/f39/f39/f39/AGALf39/f39/f39/f38Bf2AMf39/f39/f39/f39/AGARf39/f39/f39/f39/f39/f38AYAl/f39/f39+fn4AYAR/f39+AGAFf39/fn8AYAd/f39+f39/AX9gBH9/fn8AYAl/f35/f39/f38AYAR/f35+AGAIf35/f39/f38Bf2AFf35+fn4AYAR/fH9/AX9gAnx/AX8CiAIEHS4va25vd2xlZGdlX3N5bmNfY3J5cHRvX2JnLmpzGl9fd2JpbmRnZW5fb2JqZWN0X2Ryb3BfcmVmAAEdLi9rbm93bGVkZ2Vfc3luY19jcnlwdG9fYmcuanMmX193YmdfZ2V0UmFuZG9tVmFsdWVzXzNmNDRiNzAwMzk1MDYyZTUAAx0uL2tub3dsZWRnZV9zeW5jX2NyeXB0b19iZy5qcydfX3diZ19fX3diaW5kZ2VuX3Rocm93XzM0NGY0MmQzMjExYzQ3NjUAAx0uL2tub3dsZWRnZV9zeW5jX2NyeXB0b19iZy5qcxxfX3diZ19FcnJvcl85MmIyOWIwNTQ4ZjhiNzQ2AAQD4APeAwUFGgMHBxAJFgIDDwMFEwMFBQUFBQoLAgINDQsZHgMHBgkDBQMLBRsFBAkGBhcFBQQDCQQDBgcIHQkDBRkDAQIVCwYFGw0FBQEBBR0MAwMDBQUDAQMOFgUGBQ0DBQcDBwQEBgMWCAEBBQMNBgEGBQYBAgkEDQEEBQUDAgIFBQMDDBYWAwUFAwQHAwULFRYEBAYHBQUFFAMDAg0NEhIHAg0WBQMSEggDBwcHBwsDCwcEAwQECgcIBgQHBAUFBBYWBAQEBAQFBQsKBQ8FAgQEBgQCAgUHBwUGBQUJBwUFBAMJCwQEBQICCwoVEQkECwsLCwEFAQEDBAkJCQkEAgcHBwIEAwIEBAUBBQMEBxwBBQMWAwQECAcBAwUEBAQEBAYGAQEGBAMDAQQYBQkFBgYEBAEGAQMDBQUEBAQGBAQDBAQEBQUFBQQEAgQHAwQEBAMDAwEBBAQFBQQEBAYECwsKARoEBAMIAQIDAQEDBQEDAwMDBAQEBAEBAQEBAQEDAQQBAwUEAwMCBQMDBgkEBAQEBAgDAwMDAwMDAwMEAQQEBAQEAwQEBAYFBgYDBgAGAQEGAgQEBAMEAwQEAwAABAQEAwMDBAQGBAQEBAQEAwEDBAEBAwMBAgQAAgICAgICAAAEBwFwAYkBiQEFAwEAEgYZA38BQYCAwAALfwBBnKfEAAt/AEHAp8QACweBBBQGbWVtb3J5AgAeX193YmdfY2xpZW50Y3J5cHRvc2Vzc2lvbl9mcmVlALQBEGJhc2U2NHVybF9lbmNvZGUAiwITY2h1bmtfbWFuaWZlc3RfanNvbgApG2NsaWVudGNyeXB0b3Nlc3Npb25fZGVjcnlwdACrARtjbGllbnRjcnlwdG9zZXNzaW9uX2VuY3J5cHQArAEXY2xpZW50Y3J5cHRvc2Vzc2lvbl9uZXcA5wEiY2xpZW50Y3J5cHRvc2Vzc2lvbl9yZWFkX2hhbmRzaGFrZQCtASNjbGllbnRjcnlwdG9zZXNzaW9uX3dyaXRlX2hhbmRzaGFrZQCuARRjcmVhdGVfY2xpZW50X2J1bmRsZQAKFmRlc2NyaWJlX2NsaWVudF9idW5kbGUAjgEKaGFzaF9ieXRlcwDWAR5yaW5nX2NvcmVfMF8xN18xNF9fYm5fbXVsX21vbnQAsQEPX19hYm9ydF9oYW5kbGVyAwEVX19pbnN0YW5jZV90ZXJtaW5hdGVkAwIRX193YmluZGdlbl9leHBvcnQAngMfX193YmluZGdlbl9hZGRfdG9fc3RhY2tfcG9pbnRlcgCzAxJfX3diaW5kZ2VuX2V4cG9ydDIA3AISX193YmluZGdlbl9leHBvcnQzAIkDEl9fd2JpbmRnZW5fZXhwb3J0NADnAgmLAgEAQQELiAGQA5EDvQGSA80D2gL7AssCowPJA8sDygPMA/oCnwLCAuQCsQL8Aq8CwwGoA7QDuAOcA5EClgGbApQD2gPgAd4BhgOVA+oBmAKYA9wD2wPoAt8BXV6nAZkD3gPdA7UCzAEsSZ8BmwPVAskBvwEdqAGaA98D1ALIAaUBHqABlwPyAisg9wGWA0hA9gGdA/YC2wL+As4C/QKgAsMC5QKyAuEDnwPQAqAD0QGzAaED9QK7AbUB+QHHAaIDzwLaAfcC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xAA2AvyoREEAQfioxAA2AoSpREEAQfCoxAA2AvioREEAQYCpxAA2AoypREEAQfioxAA2AoCpREEAQYipxAA2ApSpREEAQYCpxAA2AoipREEAQZCpxAA2ApypREEAQYipxAA2ApCpREEAQZipxAA2AqSpREEAQZCpxAA2ApipREEAQaCpxAA2AqypREEAQZipxAA2AqCpREEAQaipxAA2ArSpREEAQaCpxAA2AqipREEAQbCpxAA2ArypREEAQaipxAA2ArCpREEAQbCpxAA2AripREEAQbipxAA2AsSpREEAQbipxAA2AsCpREEAQcCpxAA2AsypREEAQcCpxAA2AsipREEAQcipxAA2AtSpREEAQcipxAA2AtCpREEAQdCpxAA2AtypREEAQdCpxAA2AtipREEAQdipxAA2AuSpREEAQdipxAA2AuCpREEAQeCpxAA2AuypREEAQeCpxAA2AuipREEAQeipxAA2AvSpREEAQeipxAA2AvCpREEAQfCpxAA2AvypREEAQfipxAA2AoSqREEAQfCpxAA2AvipREEAQYCqxAA2AoyqREEAQfipxAA2AoCqREEAQYiqxAA2ApSqREEAQYCqxAA2AoiqREEAQZCqxAA2ApyqREEAQYiqxAA2ApCqREEAQZiqxAA2AqSqREEAQZCqxAA2ApiqREEAQaCqxAA2AqyqREEAQZiqxAA2AqCqREEAQaiqxAA2ArSqREEAQaCqxAA2AqiqREEAQbCqxAA2AryqREEAQaiqxAA2ArCqREEAQbiqxAA2AsSqREEAQbCqxAA2AriqREEAQcCqxAA2AsyqREEAQbiqxAA2AsCqREEAQciqxAA2AtSqREEAQcCqxAA2AsiqREEAQdCqxAA2AtyqREEAQciqxAA2AtCqREEAQdiqxAA2AuSqREEAQdCqxAA2AtiqREEAQeCqxAA2AuyqREEAQdiqxAA2AuCqREEAQeiqxAA2AvSqREEAQeCqxAA2AuiqREEAIAZBD2pBeHEiAEF4aiICNgKMq0RBAEHoqsQANgLwqkRBACAGIABrIAlBWGoiAGpBCGoiCDYChKtEIAIgCEEBcjYCBCAGIABqQSg2AgRBAEGAgIABNgKYq0QMCAsgAiAGTw0AIAggAksNACAAKAIMIghBAXENACAIQQF2IAVGDQMLQQBBACgCnKtEIgAgBiAAIAZJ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lAIgAiACKAKYAkF/czYCmAIgAiACKAKgAkF/czYCoAIgAiACKAKkAkF/czYCpAIgAiACKAK0AkF/czYCtAIgAiACKAK4AkF/czYCuAIgAiACKALAAkF/czYCwAIgAiACKALEAkF/czYCxAIgAiACKALUAkF/czYC1AIgAiACKALYAkF/czYC2AIgAiACKALgAkF/czYC4AIgAiACKALkAkF/czYC5AIgAiACKAL0AkF/czYC9AIgAiACKAL4AkF/czYC+AIgAiACKAKAA0F/czYCgAMgAiACKAKEA0F/czYChAMgAiACKAKUA0F/czYClAMgAiACKAKYA0F/czYCmAMgAiACKAKgA0F/czYCoAMgAiACKAKkA0F/czYCpAMgAiACKAK0A0F/czYCtAMgAiACKAK4A0F/czYCuAMgAiACKALAA0F/czYCwAMgAiACKALEA0F/czYCxAMgAiACKALUA0F/czYC1AMgAiACKALYA0F/czYC2AMgACACQeAD/AoAACACQeADaiQADwsgAkH4ACAEEIkBIAFB4ABqIgcQVyAHIAcoAgBBf3M2AgAgAUHkAGoiByAHKAIAQX9zNgIAIAFB9ABqIgcgBygCAEF/czYCACABQfgAaiIBIAEoAgBBf3M2AgAgAkH4ACAEQQhqIgRBEEEGEDYgA0HAAGohAyAGQcQAaiEGDAALC8UZAh9/EH4jAEHQBWsiAyQAIAAoAighBCAAKAIAIQUgACgCLCEGIAAoAgQhByAAKAIwIQggACgCCCEJIAAoAjQhCiAAKAIMIQsgACgCOCEMIAAoAhAhDSAAKAI8IQ4gACgCFCEPIAAoAkAhECAAKAIYIREgACgCRCESIAAoAhwhEyAAKAJIIRQgACgCICEVIAMgACgCTCAAKAIkajYCJCADIBQgFWo2AiAgAyASIBNqNgIcIAMgECARajYCGCADIA4gD2o2AhQgAyAMIA1qNgIQIAMgCiALajYCDCADIAggCWo2AgggAyAGIAdqNgIEIAMgBCAFajYCACADQShqIAAgAEEoahCIASABKAIoIQQgASgCACEFIAEoAiwhBiABKAIEIQcgASgCMCEIIAEoAgghCSABKAI0IQogASgCDCELIAEoAjghDCABKAIQIQ0gASgCPCEOIAEoAhQhDyABKAJAIRAgASgCGCERIAEoAkQhEiABKAIcIRMgASgCSCEUIAEoAiAhFSADIAEoAkwgASgCJGo2AnQgAyAUIBVqNgJwIAMgEiATajYCbCADIBAgEWo2AmggAyAOIA9qNgJkIAMgDCANajYCYCADIAogC2o2AlwgAyAIIAlqNgJYIAMgBiAHajYCVCADIAQgBWo2AlAgA0H4AGogASABQShqEIgBIANBgAVqIAMQUyADIAMpA7gFIAMpA7AFIAMpA6gFIAMpA6AFIiJCGoh8IiNCGYh8IiRCGoh8IiVCGYggAykDwAV8IiZCGoggAykDyAV8IidCGYhCE34gAykDgAUiKEL///8fg3wiKadB////H3EiDDYCoAEgAyApQhqIIAMpA4gFIChCGoh8IihC////D4N8Iik+AqQBIAMgAykDmAUgAykDkAUgKEIZiHwiKEIaiHwiKkIZiCAiQv///x+DfCIip0H///8fcSINNgKwASADICJCGoggI0L///8Pg3wiIj4CtAEgAyAqp0H///8PcSIONgKsASADICenQf///w9xIg82AsQBIAMgKKdB////H3EiEDYCqAEgAyAmp0H///8fcSIRNgLAASADICWnQf///w9xIhI2ArwBIAMgJKdB////H3EiEzYCuAEgA0GABWogA0EoahBTIAMpA6gFISMgAyADKQOYBSADKQOQBSADKQOIBSADKQOABSIkQhqIfCIlQhmIfCImQhqIfCInQhmIIAMpA6AFIihC////H4N8IiqnQf///x9xIgQ2AtgBIAMgAykDsAUgIyAoQhqIfCIjQhmIfCIop0H///8fcSIFNgLgASADIAMpA7gFIChCGoh8IihCGYggAykDwAV8IitCGoggAykDyAV8IixCGYhCE34gJEL///8fg3wiJEIaiCAlQv///w+DfCIlpyIWNgLMASADICpCGoggI0L///8Pg3wiI6ciFzYC3AEgAyAkp0H///8fcSIGNgLIASADICenQf///w9xIgc2AtQBIAMgLKdB////D3EiCDYC7AEgAyAmp0H///8fcSIJNgLQASADICunQf///x9xIgo2AugBIAMgKKdB////D3EiCzYC5AEgAyAiICN9IA0gBGtB8P///wNqrSIiQhqIfELw////AXwiI0IZiCATIAVrQfD///8Daq18IiSnQf///x9xNgKIAiADICRCGoggEiALa0Hw////AWqtfCIkp0H///8PcTYCjAIgAyAkQhmIIBEgCmtB8P///wNqrXwiJKdB////H3E2ApACIAMgKSAlfSAMIAZrQdD9//8Daq0iJUIaiHxC8P///wF8IiZCGYggECAJa0Hw////A2qtfCInp0H///8fcTYC+AEgAyAkQhqIIA8gCGtB8P///wFqrXwiJKdB////D3E2ApQCIAMgJ0IaiCAOIAdrQfD///8Baq18IienQf///w9xNgL8ASADICdCGYggIkL///8fg3wiIkIaiCAjQv///w+DfD4ChAIgAyAip0H///8fcTYCgAIgAyAkQhmIQhN+ICVC////H4N8IiJCGoggJkL///8Pg3w+AvQBIAMgIqdB////H3E2AvABIANBmAJqIAMgA0H4AGoQKiADQcACaiADQShqIANB0ABqECogAygCmAIhDCADKALAAiENIAMoApwCIQ4gAygCxAIhDyADKAKgAiEQIAMoAsgCIREgAygCpAIhEiADKALMAiETIAMoAqgCIRQgAygC0AIhFSADKAKsAiEYIAMoAtQCIRkgAygCsAIhGiADKALYAiEbIAMoArQCIRwgAygC3AIhHSADKAK4AiEeIAMoAuACIR8gAyADKALkAiIgIAMoArwCIiFqNgKMAyADIB8gHmo2AogDIAMgHSAcajYChAMgAyAbIBpqNgKAAyADIBkgGGo2AvwCIAMgFSAUajYC+AIgAyATIBJqNgL0AiADIBEgEGo2AvACIAMgDyAOajYC7AIgAyANIAxqNgLoAiADIBQgFWtB8P///wNqrSIiQhqIIBggGWtB8P///wFqrXwiI0IZiCAaIBtrQfD///8Daq18IiSnQf///x9xNgKoAyADIAwgDWtB0P3//wNqrSIlQhqIIA4gD2tB8P///wFqrXwiJkIZiCAQIBFrQfD///8Daq18IienQf///x9xNgKYAyADICRCGoggHCAda0Hw////AWqtfCIkp0H///8PcTYCrAMgAyAnQhqIIBIgE2tB8P///wFqrXwiJ6dB////D3E2ApwDIAMgJEIZiCAeIB9rQfD///8Daq18IiSnQf///x9xNgKwAyADICdCGYggIkL///8fg3wiIkIaiCAjQv///w+DfD4CpAMgAyAip0H///8fcTYCoAMgAyAkQhqIICEgIGtB8P///wFqrXwiIqdB////D3E2ArQDIAMgIkIZiEITfiAlQv///x+DfCIiQhqIICZC////D4N8PgKUAyADICKnQf///x9xNgKQAyADQYAFaiADQegCahBTIAMpA5gFISQgAykDkAUhJSADKQOIBSEmIAMpA4AFISIgAykDyAUhJyADKQPABSEoIAMpA7gFISkgAykDsAUhKiADKQOoBSErIAMpA6AFISMgA0GABWogA0GQA2oQUyADIAMpA7AFIAMpA6gFIAMpA6AFIixCGoh8Ii1CGYh8Ii6nQf///x9xNgLQAyADIAMpA5AFIAMpA4gFIAMpA4AFIi9CGoh8IjBCGYh8IjGnQf///x9xNgLAAyADIAMpA7gFIC5CGoh8Ii6nQf///w9xNgLUAyADIAMpA5gFIDFCGoh8IjGnQf///w9xNgLEAyADIC5CGYggAykDwAV8Ii6nQf///x9xNgLYAyADIDFCGYggLEL///8fg3wiLEIaiCAtQv///w+DfD4CzAMgAyAsp0H///8fcTYCyAMgAyAuQhqIIAMpA8gFfCIsp0H///8PcTYC3AMgAyAsQhmIQhN+IC9C////H4N8IixCGoggMEL///8Pg3w+ArwDIAMgLKdB////H3E2ArgDIANB4ANqQbi/wAAgA0HwAWoQKiADQYgEaiADQaABaiADQcgBahAqIAMgAygChAQgCGo2AtQEIAMgAygCgAQgCmo2AtAEIAMgAygC/AMgC2o2AswEIAMgAygC+AMgBWo2AsgEIAMgAygC9AMgF2o2AsQEIAMgAygC8AMgBGo2AsAEIAMgAygC7AMgB2o2ArwEIAMgAygC6AMgCWo2ArgEIAMgAygC5AMgFmo2ArQEIAMgAygC4AMgBmo2ArAEIANB2ARqIANB8AFqIANBsARqECogA0GABWogAiADQbgDahAqIAAgAykCqAQ3AiAgACADKQKgBDcCGCAAIAMpApgENwIQIAAgAykCkAQ3AgggACADKQKIBDcCACAAIAMpAtgENwIoIAAgAykC4AQ3AjAgACADKQLoBDcCOCAAIAMpAvAENwJAIAAgAykC+AQ3AkggASAnICggKSAqICsgI0IaiHwiK0IZiHwiKkIaiHwiKUIZiHwiKEIaiHwiJ6dB////D3E2AiQgASAop0H///8fcTYCICABICmnQf///w9xNgIcIAEgKqdB////H3E2AhggASAkICUgJiAiQhqIfCImQhmIfCIlQhqIfCIkQhmIICNC////H4N8IiNCGoggK0L///8Pg3w+AhQgASAjp0H///8fcTYCECABICSnQf///w9xNgIMIAEgJadB////H3E2AgggASAnQhmIQhN+ICJC////H4N8IiJCGoggJkL///8Pg3w+AgQgASAip0H///8fcTYCACABIAMpAoAFNwIoIAEgAykCiAU3AjAgASADKQKQBTcCOCABIAMpApgFNwJAIAEgAykCoAU3AkggA0HQBWokAAufGAESfyMAQbADayIRJAACQAJAAkACQAJAAkAgBi0ACCISQQFHDQAgBy0ACEEBcUUNACAGKAIAIhMgBigCBCIUKAIQEQIAIAcoAgAgBygCBCgCEBECAEcNAQsgCS0AACEVAkAgEkUNACAVQQFxRQ0AIAYoAgAiEyAGKAIEIhQoAhARAgBBOEsNAQsgCi0AACEWIBJFDQEgFkEBcUUNASAGKAIAIhMgBigCBCIUKAIQEQIAQThNDQELIABBfzYCACAAQQE7AQQgECgCACEGAkAgECgCBCISKAIAIgBFDQAgBiAAEQEACwJAIBIoAgQiAEUNACAGIAAgEigCCBCpAwsgECgCGCEGAkAgECgCHCISKAIAIgBFDQAgBiAAEQEACwJAIBIoAgQiAEUNACAGIAAgEigCCBCpAwsCQCAMKAIAIhJFDQAgDCgCBCASQQEQqQMLAkAgDCgCDCISRQ0AIAwoAhAgEkEBdEEBEKkDCyAHKAIAIQYCQCAHKAIEIhIoAgAiB0UNACAGIAcRAQALAkAgEigCBCIHRQ0AIAYgByASKAIIEKkDCwJAIBQoAgAiEkUNACATIBIRAQALIBQoAgQiEkUNASATIBIgFCgCCBCpAwwBCyARQbgBaiAMQQxqIhcQByARLQC9ASEYIBEtALwBIRkCQAJAIBEoArgBIhpBf0cNACAAIBg6AAUgACAZOgAEIABBfzYCAAwBCyARKALQASEbIBEoAswBIRwgESgCyAEhHSARKALEASESIBEoAsABIRMgES8BvgEhHiARQTFqIhRBAEGAAfwLACARQQA6ADAgESAENgIoIBEgAykDEDcDICARIAMpAwg3AxggESADKQMANwMQIAwoAgQhHyAMKAIIISAgESAFNgIsAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCAgIAQgBSgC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KAIIIQggASgCNCEJIAEoAgwhCiABKAI4IQsgASgCECEMIAEoAjwhDSABKAIUIQ4gASgCQCEPIAEoAhghECABKAJEIREgASgCHCESIAEoAkghEyABKAIgIRQgAiABKAJMIAEoAiRqNgIsIAIgEyAUajYCKCACIBEgEmo2AiQgAiAPIBBqNgIgIAIgDSAOajYCHCACIAsgDGo2AhggAiAJIApqNgIUIAIgByAIajYCECACIAUgBmo2AgwgAiADIARqNgIIIAJBMGogAkEIahBTIAIpA3ghOiACKQNwITsgAikDaCE8IAIpA2AhPSACKQNYIT4gAikDSCE/IAIpA0AhQCACKQM4IUEgAikDMCFCIAIpA1AhQyAAICogKyAsIC0gLiAvQhqIfCIuQhmIfCItQhqIfCIsQhmIfCIrQhqIfCIqp0H///8PcSIBICAgISAiICMgJCAlQhqIfCIkQhmIfCIjQhqIfCIiQhmIfCIhQhqIfCIgp0H///8PcSIDaiIENgJMIAAgK6dB////H3EiBSAhp0H///8fcSIGaiIHNgJIIAAgLKdB////D3EiCCAip0H///8PcSIJaiIKNgJEIAAgLadB////H3EiCyAjp0H///8fcSIMaiINNgJAIAAgJiAnICggKUIaiHwiIUIZiHwiIkIaiHwiI0IZiCAvQv///x+DfCIvQhqIIC5C////D4N8IianIBwgHSAeIB9CGoh8Ih5CGYh8Ih1CGoh8IhxCGYggJUL///8fg3wiJUIaiCAkQv///w+DfCIkp2oiDjYCPCAAIC+nQf///x9xIg8gJadB////H3EiEGoiETYCOCAAICOnQf///w9xIhIgHKdB////D3EiE2oiFDYCNCAAICKnQf///x9xIhUgHadB////H3EiFmoiFzYCMCAAICpCGYhCE34gKUL///8fg3wiJadB////H3EiGCAgQhmIQhN+IB9C////H4N8Ih+nQf///x9xIhlqIho2AiggACAlQhqIICFC////D4N8IiWnIB9CGoggHkL///8Pg3wiH6dqIhs2AiwgACAmICR9IA8gEGtB8P///wNqrSIpQhqIfELw////AXwiL0IZiCALIAxrQfD///8Daq18IhynQf///x9xIgs2AmggACAcQhqIIAggCWtB8P///wFqrXwiHKdB////D3EiCDYCbCAAIBxCGYggBSAGa0Hw////A2qtfCIcp0H///8fcSIFNgJwIAAgJSAffSAYIBlrQdD9//8Daq0iH0IaiHxC8P///wF8IiVCGYggFSAWa0Hw////A2qtfCIdp0H///8fcSIGNgJYIAAgHEIaiCABIANrQfD///8Baq18IhynQf///w9xIgE2AnQgACAdQhqIIBIgE2tB8P///wFqrXwiHadB////D3EiAzYCXCAAIB1CGYggKUL///8fg3wiKUIaiCAvQv///w+DfCIvPgJkIAAgKadB////H3EiCTYCYCAAIBxCGYhCE34gH0L///8fg3wiH0IaiCAlQv///w+DfCIlPgJUIAAgH6dB////H3EiDDYCUCAAID8gQCBBIEJCGoh8Ih9CGYh8IilCGoh8IhxCGYggQ0L///8fg3wiHadB////H3EgEWtB8P///wNqrSIeQhqIIB1CGoggPiBDQhqIfCJDQv///w+DfKcgDmtB8P///wFqrXwiHUIZiCA9IENCGYh8IkOnQf///x9xIA1rQfD///8Daq18IiCnQf///x9xNgIYIAAgIEIaiCA8IENCGoh8IkOnQf///w9xIAprQfD///8Baq18IiCnQf///w9xNgIcIAAgIEIZiCA7IENCGYh8IkOnQf///x9xIAdrQfD///8Daq18IiCnQf///x9xNgIgIAAgOiBDQhqIfCJDQhmIQhN+IEJC////H4N8IkKnQf///x9xIBprQdD9//8Daq0iIUIaiCBCQhqIIB9C////D4N8pyAba0Hw////AWqtfCIfQhmIICmnQf///x9xIBdrQfD///8Daq18IimnQf///x9xNgIIIAAgIEIaiCBDp0H///8PcSAEa0Hw////AWqtfCJCp0H///8PcTYCJCAAIClCGoggHKdB////D3EgFGtB8P///wFqrXwiKadB////D3E2AgwgACA5QgGGIDhCAYYiQ0IaiHwiHEL///8PgyA3QgGGIDZCAYYiIEIaiHwiIkIZiCA1QgGGfCIjQhqIIDRCAYZ8IiRCGYggQ0L+//8fg3wiQ0IaiHwgL30gQ6dB////H3EgCWtB8P///wNqrSIvQhqIfELw////AXwiQ0IZiCAcQhmIIDNCAYZ8IhynQf///x9xIAtrQfD///8Daq18IianQf///x9xNgKQASAAICJC////D4MgJX0gHEIaiCAyQgGGfCIlQhmIIDFCAYZ8IhxCGoggMEIBhnwiIkIZiEITfiAgQv7//x+DfCIgQhqIfCAgp0H///8fcSAMa0HQ/f//A2qtIiBCGoh8QvD///8BfCInQhmIICOnQf///x9xIAZrQfD///8Daq18IiOnQf///x9xNgKAASAAIClCGYggHkL///8fg3wiKUIaiCAdQv///w+DfD4CFCAAICmnQf///x9xNgIQIAAgQkIZiEITfiAhQv///x+DfCIpQhqIIB9C////D4N8PgIEIAAgKadB////H3E2AgAgACAmQhqIICWnQf///w9xIAhrQfD///8Baq18Ih+nQf///w9xNgKUASAAICNCGoggJKdB////D3EgA2tB8P///wFqrXwiJadB////D3E2AoQBIAAgH0IZiCAcp0H///8fcSAFa0Hw////A2qtfCIfp0H///8fcTYCmAEgACAlQhmIIC9C////H4N8IiVCGoggQ0L///8Pg3w+AowBIAAgJadB////H3E2AogBIAAgH0IaiCAip0H///8PcSABa0Hw////AWqtfCIfp0H///8PcTYCnAEgACAfQhmIQhN+ICBC////H4N8Ih9CGoggJ0L///8Pg3w+AnwgACAfp0H///8fcTYCeCACQYABaiQAC5gXARF/IwBBsAtrIgMkAAJAAkACQAJAAkACQAJAAkACQCABKAIoRQ0AIAEoAjgNBCABLQAYIQQgAg0BDAILIAEtABghBAJAIAINAEEAIQVBAiEGIARBH0sNBUEBIAR0QcikiIh4cUUNBSABKAI4DQQMAgtBACEFQQIhBiAEQRBLDQRBASAEdEG5gAZxRQ0EIAEoAjgNAwsgBEH/AXFBI08NAkEBIQVCl8ny8PAAIAStQv8Bg4inQQFxRQ0CDAELIARB/wFxIgRBHksNAUEBIAR0QYScgPgHcUUNAUEBIQULQQIhBgwBCyADQcAAaiABKAIgIAEoAiQoAgwRAwAgAygCQCIFDQFBAyEFQQEhBgsgACAFOgAFIAAgBjoABCAAQX82AgACQCABKAIAIgBFDQAgASgCBCAAQQEQqQMLIAEoAgwiAEUNASABKAIQIABBAXRBARCpAwwBCyADKAJEIQQgA0E4aiABKAIgIAFBHWoiByABKAIkKAIYEQUAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgAygCOCIIRQ0AIAMoAjwhBiADQTBqIAEoAiAgAUEeaiABKAIkKAIUEQUAIAMoAjAiCUUNASADKAI0IQogA0EoaiABKAIgIAFBHGoiCyABKAIkKAIQEQUAIAMoAigiDEUNAiADKAIsIQ0gA0EgaiABKAIgIAsgASgCJCgCEBEFACADKAIgIg5FDQMgAygCJCELIANBGGogASgCICAHIAEoAiQoAhgRBQAgAygCGCIPRQ0EIAMoAhwhECADQRBqIAEoAiAgByABKAIkKAIYEQUAIAMoAhAiB0UNBSADKAIUIREgA0EIaiAPIBAoAgwRAwAgAygCCCESIAMoAgwhEyADIAcgESgCDBEDAAJAIBMgAygCBEcNACASIAMoAgAgExC9AkUNCAsCQCARKAIAIgJFDQAgByACEQEACwJAIBEoAgQiAkUNACAHIAIgESgCCBCpAwsCQCAQKAIAIgJFDQAgDyACEQEACwJAIBAoAgQiAkUNACAPIAIgECgCCBCpAwsgAEF/NgIAIABBgQQ7AQQgCCAGEOoCDAYLIABBfzYCACAAQYEKOwEEIAQoAgAiAEUNDiAFIAARAQAMDgsgAEF/NgIAIABBgQw7AQQgBigCACIARQ0LIAggABEBAAwLCyAAQX82AgAgAEGBCDsBBAJAIAooAgAiAEUNACAJIAARAQALIAooAgQiAEUNCSAJIAAgCigCCBCpAwwJCyAAQX82AgAgAEGBCDsBBAJAIA0oAgAiAEUNACAMIAARAQALQQEhACANKAIEIgJFDQcMBgsgAEF/NgIAIABBgQo7AQQCQCALKAIAIgBFDQAgDiAAEQEAC0EBIQAgCygCBCICRQ0EDAMLIABBfzYCACAAQYEKOwEEIA8gEBDqAgsCQCALKAIAIgBFDQAgDiAAEQEACyAHRSEAIAsoAgQiAg0BDAILAkACQCABKAIoIhMNAEEAIRMMAQsgDCATIAEoAiwgDSgCGBEFAEEBIRMLIAMgEzoAUCADIA02AkwgAyAMNgJIAkAgASgCMCINRQ0AIA4gDSABKAI0IAsoAhgRBQALIANBADoAXCADIAs2AlggAyAONgJUIANCADcDkAEgA0IANwOIASADQgA3A4ABIANCADcDeCADQgA3A3AgA0IANwNoIANCADcDYAJAAkACQCABKAI4IgxFDQAgASgCPCINQTlJDQFBACANQThBzLLAABC4AQALIANBADoA0AEgA0IANwPIASADQgA3A8ABIANCADcDuAEgA0IANwOwASADQgA3A6gBIANCADcDoAEgA0IANwOYAQwBCwJAIA1FDQAgA0HgAGogDCAN/AoAAAsgA0EBOgCYASADIAMpA5ABNwDJASADIAMpA4gBNwDBASADIAMpA4ABNwC5ASADIAMpA3g3ALEBIAMgAykDcDcAqQEgAyADKQNoNwChASADIAMpA2A3AJkBCyADQQA6AJACIANCADcDiAIgA0IANwOAAiADQgA3A/gBIANCADcD8AEgA0IANwPoASADQgA3A+ABIANCADcD2AEgA0EAOgC/BCADQQA6AJ4EIANBADoA/QMgA0EAOgDcAyADQQA6ALsDIANBADoAmgMgA0EAOgD5AiADQQA6ANgCIANBADoAtwIgA0EAOgCWAgJAIAEoAkAiDUUNACADQQE6AJYCIAMgDSkAADcAlwIgAyANKQAINwCfAiADIA0pABA3AKcCIAMgDSkAGDcArwILAkAgASgCRCINRQ0AIANBAToAtwIgAyANKQAANwC4AiADIA0pAAg3AMACIAMgDSkAEDcAyAIgAyANKQAYNwDQAgsCQCABKAJIIg1FDQAgA0EBOgDYAiADIA0pAAA3ANkCIAMgDSkACDcA4QIgAyANKQAQNwDpAiADIA0pABg3APECCwJAIAEoAkwiDUUNACADQQE6APkCIAMgDSkAADcA+gIgAyANKQAINwCCAyADIA0pABA3AIoDIAMgDSkAGDcAkgMLAkAgASgCUCINRQ0AIANBAToAmgMgAyANKQAANwCbAyADIA0pAAg3AKMDIAMgDSkAEDcAqwMgAyANKQAYNwCzAwsCQCABKAJUIg1FDQAgA0EBOgC7AyADIA0pAAA3ALwDIAMgDSkACDcAxAMgAyANKQAQNwDMAyADIA0pABg3ANQDCwJAIAEoAlgiDUUNACADQQE6ANwDIAMgDSkAADcA3QMgAyANKQAINwDlAyADIA0pABA3AO0DIAMgDSkAGDcA9QMLAkAgASgCXCINRQ0AIANBAToA/QMgAyANKQAANwD+AyADIA0pAAg3AIYEIAMgDSkAEDcAjgQgAyANKQAYNwCWBAsCQCABKAJgIg1FDQAgA0EBOgCeBCADIA0pAAA3AJ8EIAMgDSkACDcApwQgAyAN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QYAEaigCAHMgBnMgAygCHCIEQRh3IgYgBHMiBHM2AgAgAyADKAIIIghBGHciCSAIcyIIQRB3IAJBiARqKAIAcyADKAIEIgpBGHciCyAKcyIKcyAJczYCCCADIApBEHcgAkGEBGooAgBzIAdzIAtzIARzNgIEIAMgAygCDCIHQRh3IgkgB3MiB0EQdyACQYwEaigCAHMgCHMgCXMgBHM2AgwgAyADKAIQIghBGHciCSAIcyIIQRB3IAJBkARqKAIAcyAHcyAJcyAEczYCECADIAMoAhgiB0EYdyIJIAdzIgcgBEEQd3MgBnMiBDYCHCADIAMoAhQiBkEYdyIKIAZzIgZBEHcgAkGUBGooAgBzIAhzIApzNgIUIAMgB0EQdyACQZgEaigCAHMgBnMgCXM2AhggAkGcBGooAgAgBHMhAiAFQYABaiEFDAALC64TAit/BX4jAEGgA2siAyQAIANBCGogARB9IANBACkCoL9AIi43A1AgA0EAKQKYv0AiLzcDSCADQQApApC/QCIwNwNAIANBACkCiL9AIjE3AzggA0EAKQKAv0AiMjcDMCADQgA3A1ggA0IANwNgIANCADcDaCADQgA3A3AgA0IANwN4IAMgAykCKDcDoAEgAyADKQIgNwOYASADIAMpAhg3A5ABIAMgAykCEDcDiAEgAyADKQIINwOAASADIDI3A6gBIAMgMTcDsAEgAyAwNwO4ASADIC83A8ABIAMgLjcDyAEgA0EAOgDXASADQQE2AtwCIANCgICAgIAgNwLUAiADIAI2AtACIANB2ABqIQRBASEBQQAhBQJAAkADQAJAAkAgAQ0AIAMoAtQCIAMoAtgCIgFPDQMgAyABQX9qIgI2AtgCIAJBA3YhBiABQYECTw0EIAMoAtACIAZqLQAAIAJBB3F2QQFxIQIMAQsgA0EANgLcAiADQdACaiABEOUBQf8BcSICQQJGDQILIAIgBXMQiAMhASADKAKAASEFIAMoAjAhBiADKAKEASEHIAMoAjQhCCADKAKIASEJIAMoAjghCiADKAKMASELIAMoAjwhDCADKAKQASENIAMoAkAhDiADKAKUASEPIAMoAkQhECADKAKYASERIAMoAkghEiADKAKcASETIAMoAkwhFCADKAKgASEVIAMoAlAhFiADKAKkASEXIAMoAlQhGCADKAKoASEZIAMoAlghGiADKAKsASEbIAMoAlwhHCADKAKwASEdIAMoAmAhHiADKAK0ASEfIAMoAmQhICADKAK4ASEhIAMoAmghIiADKAK8ASEjIAMoAmwhJCADKALAASElIAMoAnAhJiADKALEASEnIAMoAnQhKCADKALIASEpIAMoAnghKiADIAMoAswBIisgAygCfCIsc0EAIAFB/wFxayIBcSItICxzNgJ8IAMgKiApICpzIAFxIixzNgJ4IAMgKCAnIChzIAFxIipzNgJ0IAMgJiAlICZzIAFxIihzNgJwIAMgJCAjICRzIAFxIiZzNgJsIAMgIiAhICJzIAFxIiRzNgJoIAMgICAfICBzIAFxIiJzNgJkIAMgHiAdIB5zIAFxIiBzNgJgIAMgHCAbIBxzIAFxIh5zNgJcIAMgGiAZIBpzIAFxIhxzNgJYIAMgGCAXIBhzIAFxIhpzNgJUIAMgFiAVIBZzIAFxIhhzNgJQIAMgFCATIBRzIAFxIhZzNgJMIAMgEiARIBJzIAFxIhRzNgJIIAMgECAPIBBzIAFxIhJzNgJEIAMgDiANIA5zIAFxIhBzNgJAIAMgDCALIAxzIAFxIg5zNgI8IAMgCiAJIApzIAFxIgxzNgI4IAMgCCAHIAhzIAFxIgpzNgI0IAMgBiAFIAZzIAFxIgFzNgIwIAMgLSArczYCzAEgAyAsIClzNgLIASADICogJ3M2AsQBIAMgKCAlczYCwAEgAyAmICNzNgK8ASADICQgIXM2ArgBIAMgIiAfczYCtAEgAyAgIB1zNgKwASADIB4gG3M2AqwBIAMgHCAZczYCqAEgAyAaIBdzNgKkASADIBggFXM2AqABIAMgFiATczYCnAEgAyAUIBFzNgKYASADIBIgD3M2ApQBIAMgECANczYCkAEgAyAOIAtzNgKMASADIAwgCXM2AogBIAMgCiAHczYChAEgAyABIAVzNgKAASADQTBqIANBgAFqIANBCGoQESADIAI6ANcBIAMoAtwCIQEgAiEFDAALCyAFEIgDIQEgAygCgAEhAiADKAIwIQUgAygChAEhBiADKAI0IQcgAygCiAEhCCADKAI4IQkgAygCjAEhCiADKAI8IQsgAygCkAEhDCADKAJAIQ0gAygClAEhDiADKAJEIQ8gAygCmAEhECADKAJIIREgAygCnAEhEiADKAJMIRMgAygCoAEhFCADKAJQIRUgAygCpAEhFiADKAJUIRcgAygCqAEhGCADKAJYIRkgAygCrAEhGiADKAJcIRsgAygCsAEhHCADKAJgIR0gAygCtAEhHiADKAJkIR8gAygCuAEhICADKAJoISEgAygCvAEhIiADKAJsISMgAygCwAEhJCADKAJwISUgAygCxAEhJiADKAJ0IScgAygCyAEhKCADKAJ4ISkgAyADKALMASIqIAMoAnwiK3NBACABQf8BcWsiAXEiLCArczYCfCADICkgKCApcyABcSIrczYCeCADICcgJiAncyABcSIpczYCdCADICUgJCAlcyABcSInczYCcCADICMgIiAjcyABcSIlczYCbCADICEgICAhcyABcSIjczYCaCADIB8gHiAfcyABcSIhczYCZCADIB0gHCAdcyABcSIfczYCYCADIBsgGiAbcyABcSIdczYCXCADIBkgGCAZcyABcSIbczYCWCADIBcgFiAXcyABcSIZczYCVCADIBUgFCAVcyABcSIXczYCUCADIBMgEiATcyABcSIVczYCTCADIBEgECARcyABcSITczYCSCADIA8gDiAPcyABcSIRczYCRCADIA0gDCANcyABcSIPczYCQCADIAsgCiALcyABcSINczYCPCADIAkgCCAJcyABcSILczYCOCADIAcgBiAHcyABcSIJczYCNCADIAUgAiAFcyABcSIBczYCMCADICwgKnM2AswBIAMgKyAoczYCyAEgAyApICZzNgLEASADICcgJHM2AsABIAMgJSAiczYCvAEgAyAjICBzNgK4ASADICEgHnM2ArQBIAMgHyAcczYCsAEgAyAdIBpzNgKsASADIBsgGHM2AqgBIAMgGSAWczYCpAEgAyAXIBRzNgKgASADIBUgEnM2ApwBIAMgEyAQczYCmAEgAyARIA5zNgKUASADIA8gDHM2ApABIAMgDSAKczYCjAEgAyALIAhzNgKIASADIAkgBnM2AoQBIAMgASACczYCgAEgA0EAOgDXASADIANB1wFqNgLQAiADQdACaiEBIANB1wFqEM8DIANB0AJqIAQQKCADIAMpAvACNwOgAiADIAMpAugCNwOYAiADIAMpAuACNwOQAiADIAMpAtgCNwOIAiADIAMpAtACNwOAAiADIAMpApgDNwPIAiADIAMpApADNwPAAiADIAMpAogDNwO4AiAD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AkACQCAAKAIAIgQgA0sNACACIQUMAQsCQCADDQBBASEFIAIgBEEBEKkDDAELIAIgBEEBIAMQkwMiBUUNAQsQ2QNBFEEEELUDIgRFDQEgBCADNgIIIAQgBTYCBCAEQQA2AgAgBCAIQQAgBhs2AhAgBCAJQQAgBhs2AgwgAUHQAGokACAEDwtBASADEIMDAAtBBEEUEMQDAAsgAiADIAUgA0H82MIAEI0DAAsgAiADIAQgA0Hc2MIAEI0DAAsgBiAHQQAgBEGc3sIAEI0DAAv9DgEHfyMAQdADayIHJAACQAJAAkACQCACQcEATw0AIAdBNkGAAfwLACAHQYABakHcAEGAAfwLAAJAIAJFDQBBACEIAkAgAkEBRg0AIAJBAXEhCSACQf4AcSEKQQAhCANAIAcgCGoiAiACLQAAIAEgCGoiCy0AACIMczoAACAHQYABaiAIaiINIAwgDS0AAHM6AAAgAkEBaiICIAItAAAgC0EBai0AACICczoAACANQQFqIg0gAiANLQAAczoAACAKIAhBAmoiCEcNAAsgCUUNAQsgByAIaiICIAItAAAgASAIai0AACICczoAACAHQYABaiAIaiIIIAIgCC0AAHM6AAALIAdBwAJqQQFBAEEBQQBBAEEgEKMBIAdBwAJqQShqQQBBwQD8CwAgACAHQcACakHwAPwKAAAgAEEoaiENAkACQCAALQBoIghFDQACQEHAACAIayICRQ0AIA0gCGogByAC/AoAAAsgACAAKQMgQsAAfDcDICAAIA1BAEEAEAggCEEGdiAIQT9xIghFayIKQQZ0IQwgByACaiEBIAhBwAAgCBshCwJAIApFDQAgDCECIAEhCANAIAAgACkDIELAAHw3AyAgACAIQQBBABAIIAhBwABqIQggAkFAaiICDQALCyALRQ0BIA0gASAMaiAL/AoAAAwBCyANIAhqIgggBykAODcAOCAIIAcpADA3ADAgCCAHKQAoNwAoIAggBykAIDcAICAIIAcpABg3ABggCCAHKQAQNwAQIAggBykACDcACCAIIAcpAAA3AABBwAAhCwsgACALOgBoIA0gC2ohAgJAAkAgBEHAACALayIITQ0AAkAgCEUNACACIAMgCPwKAAALIAAgACkDIELAAHw3AyAgACANQQBBABAIIAQgCGsiAkEGdiACQT9xIgJFayIKQQZ0IQwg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CCIDQQFxIQQgASgCBCEFIAEoAgAhBiAAKAIAIQcCQCADQQF2IghFDQAgACgCFCEBIAAoAgwhCSAAKAIIIQogACgCBCELIAAoAhAhDEEAIQ0DQCAAIAFBAmoiDjYCFCACIAk2AgggAiAKNgIEIAIgCzYCACACIAk2AhggAiAKNgIUIAIgCzYCECACIAwgAWoiAUH/gfwHcUEIeCABQRh4Qf+B/AdxcjYCDCACIAFBAWoiAUH/gfwHcUEIeCABQRh4Qf+B/AdxcjYCHCACQSBqIAcgAhAWIAItACAhDyACLQAhIRAgAi0AIiERIAItACMhEiACLQAkIRMgAi0AJSEUIAItACYhFSACLQAnIRYgAi0AKCEXIAItACkhGCACLQAqIRkgAi0AKyEaIAItACwhGyACLQAtIRwgAi0ALiEdIAItAC8hHiACLQAwIR8gAi0AMSEgIAItADIhISACLQAzISIgAi0ANCEjIAItADUhJCACLQA2ISUgAi0ANyEmIAItADghJyACLQA5ISggAi0AOiEpIAItADshKiACLQA8ISsgAi0APSEsIAItAD4hLSAGIA1qIgEtAAAhLiABQQFqLQAAIS8gAUECai0AACEwIAFBA2otAAAhMSABQQRqLQAAITIgAUEFai0AACEzIAFBBmotAAAhNCABQQdqLQAAITUgAUEIai0AACE2IAFBCWotAAAhNyABQQpqLQAAITggAUELai0AACE5IAFBDGotAAAhOiABQQ1qLQAAITsgAUEOai0AACE8IAFBD2otAAAhPSABQRBqLQAAIT4gAUERai0AACE/IAFBEmotAAAhQCABQRNqLQAAIUEgAUEUai0AACFCIAFBFWotAAAhQyABQRZqLQAAIUQgAUEXai0AACFFIAFBGGotAAAhRiABQRlqLQAAIUcgAUEaai0AACFIIAFBG2otAAAhSSABQRxqLQAAIUogAUEdai0AACFLIAFBHmotAAAhTCAFIA1qIk1BH2ogAUEfai0AACACLQA/czoAACBNQR5qIEwgLXM6AAAgTUEdaiBLICxzOgAAIE1BHGogSiArczoAACBNQRtqIEkgKnM6AAAgTUEaaiBIIClzOgAAIE1BGWogRyAoczoAACBNQRhqIEYgJ3M6AAAgTUEXaiBFICZzOgAAIE1BFmogRCAlczoAACBNQRVqIEMgJHM6AAAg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ABggARCcASEDAkAgB0EBcQ0AIANFDQEMAgsCQCADDQAgCCEDDAILIAMQkAIgCCEDDAELIABBA2ogB0EYdjoAACAAIAdBCHY7AAFBACEDDAILIAAgAyABELsCNgIEC0EBIQMLIAAgAzoAACACQTBqJAALvAwCJ38MfiMAQdABayIDJAAgASgCACEEIAEoAighBSABKAIEIQYgASgCLCEHIAEoAgghCCABKAIwIQkgASgCDCEKIAEoAjQhCyABKAIQIQwgASgCOCENIAEoAhQhDiABKAI8IQ8gASgCGCEQIAEoAkAhESABKAIcIRIgASgCRCETIAEoAiAhFCABKAJIIRUgAyABKAIkIAEoAkxqNgIsIAMgFCAVajYCKCADIBIgE2o2AiQgAyAQIBFqNgIgIAMgDiAPajYCHCADIAwgDWo2AhggAyAKIAtqNgIUIAMgCCAJajYCECADIAYgB2o2AgwgAyAEIAVqNgIIIANBMGogAUEoaiABEIgBIANB2ABqIANBCGogAhAqIANBgAFqIANBMGogAkEoahAqIANBqAFqIAFB+ABqIAJB0ABqECogASgCUCEWIAEoAlQhFyABKAJYIRggASgCXCEZIAEoAmAhGiABKAJkIRsgASgCaCEcIAEoAmwhHSABKAJwIR4gASgCdCEfIAMoAqgBIQEgAygCrAEhAiADKAKwASEEIAMoArQBIQUgAygCuAEhBiADKAK8ASEHIAMoAsABIQggAygCxAEhCSADKALIASEKIAMoAswBIQsgAygCgAEhDCADKAJYIQ0gAygChAEhDiADKAJcIQ8gAygCiAEhECADKAJgIREgAygCjAEhEiADKAJkIRMgAygCkAEhFCADKAJoIRUgAygClAEhICADKAJsISEgAygCmAEhIiADKAJwISMgAygCnAEhJCADKAJ0ISUgAygCoAEhJiADKAJ4IScgACADKAKkASIoIAMoAnwiKWo2AkwgACAmICdqNgJIIAAgJCAlajYCRCAAICIgI2o2AkAgACAgICFqNgI8IAAgFCAVajYCOCAAIBIgE2o2AjQgACAQIBFqNgIwIAAgDiAPajYCLCAAIAwgDWo2AiggACALIB9BAXQiH2o2AnQgACAKIB5BAXQiHmo2AnAgACAJIB1BAXQiHWo2AmwgACAIIBxBAXQiHGo2AmggACAHIBtBAXQiG2o2AmQgACAGIBpBAXQiGmo2AmAgACAFIBlBAXQiGWo2AlwgACAEIBhBAXQiGGo2AlggACACIBdBAXQiF2o2AlQgACABIBZBAXQiFmo2AlAgACAVIBRrQfD///8Daq0iKkIaiCAhICBrQfD///8Baq18IitCGYggIyAia0Hw////A2qtfCIsp0H///8fcTYCGCAAIA0gDGtB0P3//wNqrSItQhqIIA8gDmtB8P///wFqrXwiLkIZiCARIBBrQfD///8Daq18Ii+nQf///x9xNgIIIAAgGiAGa0Hw////A2qtIjBCGoggGyAHa0Hw////AWqtfCIxQhmIIBwgCGtB8P///wNqrXwiMqdB////H3E2ApABIAAgFiABa0HQ/f//A2qtIjNCGoggFyACa0Hw////AWqtfCI0QhmIIBggBGtB8P///wNqrXwiNadB////H3E2AoABIAAgLEIaiCAlICRrQfD///8Baq18IiynQf///w9xNgIcIAAgL0IaiCATIBJrQfD///8Baq18Ii+nQf///w9xNgIMIAAgMkIaiCAdIAlrQfD///8Baq18IjKnQf///w9xNgKUASAAIDVCGoggGSAFa0Hw////AWqtfCI1p0H///8PcTYChAEgACAsQhmIICcgJmtB8P///wNqrXwiLKdB////H3E2AiAgACAvQhmIICpC////H4N8IipCGoggK0L///8Pg3w+AhQgACAqp0H///8fcTYCECAAIDJCGYggHiAKa0Hw////A2qtfCIqp0H///8fcTYCmAEgACA1QhmIIDBC////H4N8IitCGoggMUL///8Pg3w+AowBIAAgK6dB////H3E2AogBIAAgLEIaiCApIChrQfD///8Baq18IiunQf///w9xNgIkIAAgKkIaiCAfIAtrQfD///8Baq18IiqnQf///w9xNgKcASAAICtCGYhCE34gLUL///8fg3wiK0IaiCAuQv///w+DfD4CBCAAICunQf///x9xNgIAIAAgKkIZiEITfiAzQv///x+DfCIqQhqIIDRC////D4N8PgJ8IAAgKqdB////H3E2AnggA0HQAWokAAvCDAIBfwZ+IwBBoAZrIgIkACACQdAFaiABEFMgAiACKQOABiACKQP4BSACKQPwBSIDQhqIfCIEQhmIfCIFp0H///8fcTYCGCACIAIpA+AFIAIpA9gFIAIpA9AFIgZCGoh8IgdCGYh8IginQf///x9xNgIIIAIgAikDiAYgBUIaiHwiBadB////D3E2AhwgAiACKQPoBSAIQhqIfCIIp0H///8PcTYCDCACIAVCGYggAikDkAZ8IgWnQf///x9xNgIgIAIgCEIZiCADQv///x+DfCIDQhqIIARC////D4N8PgIUIAIgA6dB////H3E2AhAgAiAFQhqIIAIpA5gGfCIDp0H///8PcTYCJCACIANCGYhCE34gBkL///8fg3wiA0IaiCAHQv///w+DfD4CBCACIAOnQf///x9xNgIAIAJB0AVqIAIQUyACIAIpA4AGIAIpA/gFIAIpA/AFIgNCGoh8IgRCGYh8IgWnQf///x9xNgLABSACIAIpA+AFIAIpA9gFIAIpA9AFIgZCGoh8IgdCGYh8IginQf///x9xNgKwBSACIAIpA4gGIAVCGoh8IgWnQf///w9xNgLEBSACIAIpA+gFIAhCGoh8IginQf///w9xNgK0BSACIAVCGYggAikDkAZ8IgWnQf///x9xNgLIBSACIAhCGYggA0L///8fg3wiA0IaiCAEQv///w+DfD4CvAUgAiADp0H///8fcTYCuAUgAiAFQhqIIAIpA5gGfCIDp0H///8PcTYCzAUgAiADQhmIQhN+IAZC////H4N8IgNCGoggB0L///8Pg3w+AqwFIAIgA6dB////H3E2AqgFIAJB0AVqIAJBqAVqEFMgAiACKQOABiACKQP4BSACKQPwBSIDQhqIfCIEQhmIfCIFp0H///8fcTYCQCACIAIpA+AFIAIpA9gFIAIpA9AFIgZCGoh8IgdCGYh8IginQf///x9xNgIwIAIgAikDiAYgBUIaiHwiBadB////D3E2AkQgAiACKQPoBSAIQhqIfCIIp0H///8PcTYCNCACIAVCGYggAikDkAZ8IgWnQf///x9xNgJIIAIgCEIZiCADQv///x+DfCIDQhqIIARC////D4N8PgI8IAIgA6dB////H3E2AjggAiAFQhqIIAIpA5gGfCIDp0H///8PcTYCTCACIANCGYhCE34gBkL///8fg3wiA0IaiCAHQv///w+DfD4CLCACIAOnQf///x9xNgIoIAJB0ABqIAEgAkEoahAqIAJB+ABqIAIgAkHQAGoQKiACQdAFaiACQfgAahBTIAIgAikDgAYgAikD+AUgAikD8AUiA0IaiHwiBEIZiHwiBadB////H3E2ArgBIAIgAikD4AUgAikD2AUgAikD0AUiBkIaiHwiB0IZiHwiCKdB////H3E2AqgBIAIgAikDiAYgBUIaiHwiBadB////D3E2ArwBIAIgAikD6AUgCEIaiHwiCKdB////D3E2AqwBIAIgBUIZiCACKQOQBnwiBadB////H3E2AsABIAIgCEIZiCADQv///x+DfCIDQhqIIARC////D4N8PgK0ASACIAOnQf///x9xNgKwASACIAVCGoggAikDmAZ8IgOnQf///w9xNgLEASACIANCGYhCE34gBkL///8fg3wiA0IaiCAHQv///w+DfD4CpAEgAiADp0H///8fcTYCoAEgAkHIAWogAkHQAGogAkGgAWoQKiACQfABaiACQcgBakEFEFUgAkGYAmogAkHwAWogAkHIAWoQKiACQcACaiACQZgCakEKEFUgAkHoAmogAkHAAmogAkGYAmoQKiACQZADaiACQegCakEUEFUgAkG4A2ogAkGQA2ogAkHoAmoQKiACQeADaiACQbgDakEKEFUgAkGIBGogAkHgA2ogAkGYAmoQKiACQbAEaiACQYgEakEyEFUgAkHYBGogAkGwBGogAkGIBGoQKiACQYAFaiACQdgEakHkABBVIAJBqAVqIAJBgAVqIAJB2ARqECogAkHQBWogAkGoBWpBMhBVIAAgAkHQBWogAkGIBGoQKiAAIAIpApgBNwJIIAAgAikCkAE3AkAgACACKQKIATcCOCAAIAIpAoABNwIwIAAgAikCeDcCKCACQaAGaiQAC/MLAQh/IwBBMGsiBiQAIAYgASACIAMgBCAFEEUCQAJAAkACQAJAIAYoAgAiB0F/Rw0AIAYgBi0ABDoADyAGQQA2AhggBkKAgICAEDcCECAGQayuwAA2AiAgBkKggICABjcCJCAGIAZBEGo2AhwgBkEPaiAGQRxqEKYCDQIgBigCECEFIAYoAhQiBCAGKAIYENEDIQgCQCAFRQ0AIAQgBUEBEKkDC0F/IQkMAQsgBigCCCEEIAYoAgQhChDZA0GAAUEBELUDIghFDQIgBiAINgIgIAZBgAE2AhwgCEHbADoAACAGIAZBHGo2AgACQAJAIAQNACAIQd0AOgABQQIhC0GAASEJDAELIAhB+wA6AAEgBkECNgIkIAZBAToAFCAGIAY2AhACQAJAIAZBEGpBx6fAACAKKAIMELoBIggNACAGQRBqQc2nwAAgCigCEBC6ASIIDQAgBigCECIDKAIAIQUgCigCCCELIAooAgQhCQJAIAYtABRBAUYNAAJAIAUoAgAgBSgCCCIIRw0AIAUgCEEBQQFBARD6ASAFKAIIIQgLIAUgCEEBajYCCCAFKAIEIAhqQSw6AAAgAygCACEFCyAFQdOnwABBBBBzIggNAAJAIAMoAgAiBSgCACAFKAIIIghHDQAgBSAIQQFBAUEBEPoBIAUoAgghCAsgBSAIQQFqNgIIIAUoAgQgCGpBOjoAACADKAIAIAkgCxBzIggNAAJAIAMoAgAiBSgCACAFKAIIIgNHDQAgBSADQQFBAUEBEPoBIAUoAgghAwsgBSADQQFqNgIIIAUoAgQgA2pB/QA6AAACQCAEQQFGDQAgBEEUbEFsaiEJIApBJGohBQNAAkAgBigCACIDKAIAIAMoAggiCEcNACADIAhBAUEBQQEQ+gEgAygCCCEICyADKAIEIAhqQSw6AAAgAyAIQQFqNgIIAkAgBigCACIDKAIAIAMoAggiCEcNACADIAhBAUEBQQEQ+gEgAygCCCEICyADKAIEIAhqQfsAOgAAIAZBAToAFCADIAhBAWo2AgggBUF8aigCACEDIAYgBjYCECAGQRBqQcenwAAgAxC6ASIIDQIgBkEQakHNp8AAIAUoAgAQugEiCA0CIAVBeGooAgAhDCAFQXRqKAIAIQ0gBigCECILKAIAIQMCQCAGLQAUQQFGDQACQCADKAIAIAMoAggiCEcNACADIAhBAUEBQQEQ+gEgAygCCCEICyADIAhBAWo2AgggAygCBCAIakEsOgAAIAsoAgAhAwsgA0HTp8AAQQQQcyIIDQICQCALKAIAIgMoAgAgAygCCCIIRw0AIAMgCEEBQQFBARD6ASADKAIIIQgLIAMgCEEBajYCCCADKAIEIAhqQTo6AAAgCygCACANIAwQcyIIDQICQCALKAIAIgMoAgAgAygCCCIIRw0AIAMgCEEBQQFBARD6ASADKAIIIQgLIAMgCEEBajYCCCADKAIEIAhqQf0AOgAAIAVBFGohBSAJQWxqIgkNAAsLAkAgBigCACIFKAIAIAUoAggiA0cNACAFIANBAUEBQQEQ+gEgBSgCCCEDCyAFKAIEIANqQd0AOgAAIAUgA0EBajYCCCAGKAIgIQggBigCHCIJQX9GDQEgBigCJCELDAILIAYoAhwiBUUNACAGKAIgIAVBARCpAwtBfyEJIAgQgwIhCAsCQCAERQ0AIAohBQNAAkAgBSgCACIDRQ0AIAVBBGooAgAgA0EBEKkDCyAFQRRqIQUgBEF/aiIEDQALCyAHRQ0AIAogB0EUbEEEEKkDCwJAIAJFDQAgASACQQEQqQMLAkACQCAJQX9HDQBBASEEQQAhBUEAIQsMAQsgCCEFAkAgCSALTQ0AAkAgCw0AQQEhBSAIIAlBARCpAwwBCyAIIAlBASALEJMDIgVFDQQLQQAhCEEAIQQLIAAgBDYCDCAAIAg2AgggACALNgIEIAAgBTYCACAGQTBqJAAPC0HUrsAAQTcgBkEvakHErsAAQYyvwAAQrQIAC0EBQYABEIMDAAtBASALEIMDAAuXCAINfyN+IAAgASgCDCIDQQF0rSIQIAIoAgwiBK0iEX4gASgCBCIFQQF0rSISIAIoAhQiBq0iE358IAEoAhQiB0EBdK0iFCACKAIEIgitIhV+fCABKAIcIglBAXStIhYgAigCJCIKQRNsrSIXfnwgATUCACIYIAIoAhgiC60iGX58IAEoAiQiDEEBdK0iGiACKAIcIg1BE2ytIht+fCABNQIIIhwgAigCECIOrSIdfnwgATUCECIeIAIoAggiD60iH358IAE1AhgiICACNQIAIiF+fCABNQIgIiIgAigCICICQRNsrSIjfnwgA60iJCAffiAFrSIlIB1+fCAJrSImICN+fCAMrSInIAtBE2ytIih+fCAYIBN+fCAhIAetIil+fCAcIBF+fCAeIBV+fCAgIBd+fCAiIBt+fCAQIBV+IBIgEX58IBQgF358IBYgG358IBggHX58IBogBkETbK0iKn58IBwgH358IB4gIX58ICAgI358ICIgKH58IitCGoh8IixCGYh8Ii2nQf///x9xNgIYIAAgECAXfiASIBV+fCAUIBt+fCAWICp+fCAYIB9+fCAaIARBE2ytIi5+fCAcICF+fCAeICN+fCAgICh+fCAiIA5BE2ytIi9+fCApICh+ICQgI358ICYgL358ICcgD0ETbK0iMH58IBggFX58ICEgJX58IBwgF358IB4gG358ICAgKn58ICIgLn58IBAgG34gEiAXfnwgFCAqfnwgFiAufnwgGiAIQRNsrX58ICEgGH58IBwgI358IB4gKH58ICAgL358ICIgMH58IjBCGoh8IjFCGYh8IjKnQf///x9xNgIIIAAgJCAdfiAlIBl+fCApIB9+fCAnICN+fCAYIA2tIi5+fCAhICZ+fCAcIBN+fCAeIBF+fCAgIBV+fCAiIBd+fCAtQhqIfCItp0H///8PcTYCHCAAICkgI34gJSAffnwgJiAofnwgJyAvfnwgGCARfnwgISAkfnwgHCAVfnwgHiAXfnwgICAbfnwgIiAqfnwgMkIaiHwiI6dB////D3E2AgwgACAQIBN+IBIgLn58IBQgEX58IBYgFX58IBggAq0iG358IBogF358IBwgGX58IB4gHX58ICAgH358ICIgIX58IC1CGYh8IhenQf///x9xNgIgIAAgI0IZiCArQv///x+DfCIjQhqIICxC////D4N8PgIUIAAgI6dB////H3E2AhAgACAkIBl+ICUgG358ICkgHX58ICYgH358IBggCq1+fCAhICd+fCAcIC5+fCAeIBN+fCAgIBF+fCAiIBV+fCAXQhqIfCIYp0H///8PcTYCJCAAIBhCGYhCE34gMEL///8fg3wiGEIaiCAxQv///w+DfD4CBCAAIBinQf///x9xNgIAC8kLAQR/IwBBkANrIggkAAJAAkAgByAFSQ0AAkAgBUUNACAGIAQgBfwKAAALIAggACkAGDcDGCAIIAApABA3AxAgCCAAKQAINwMIIAggACkAADcDACAIQgA3A6ACIAggATcDmAIgCEEANgKUAiAIQgA3A6gCIAhCADcDsAIgCEIANwO4AiAIQgA3A8ACIAhCADcDyAIgCEIANwPQAiAIQgA3A9gCIAhBACkCiLRANwMoIAhBACkCgLRANwMgIAggACkAADcDMCAIIAApAAg3AzggCCAAKQAQNwNAIAggACkAGDcDSCAIQQA2ApACIAhBADoA4AIgCCAIKQNINwOIAiAIIAgpA0A3A4ACIAggCCkDODcD+AEgCCAIKQMwNwPwASAIIAgpAyg3A+gBIAggCCkDIDcD4AEgCEIANwOAAyAIQgA3A/gCIAhCADcD8AIgCEIANwPoAiAIQeABaiAIQegCakEgEBggCEEgaiAIQegCahCaAiAIQQA6AOgCIAhBADoA6QIgCEEAOgDqAiAIQQA6AOsCIAhBADoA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KALAAUEBRw0AIAMgAygCzAE2ArAHIAMgAykCxAE3A6gHIANBqAdqEP8BIQIgAEF9NgIAIAAgAjYCBAwBCyADKALMASEEIAMoAsgBIQIgAygCxAEhBSADQcABaiADKAIkIAMoAigQzgECQAJAIAMoAsABQQFHDQAgAyADKALMATYCsAcgAyADKQLEATcDqAcgA0GoB2oQ/wEhASAAQX02AgAgACABNgIEDAELIAMoAsgBIQYgAygCxAEhBwJAAkAgBEEgRg0AIANBBToAzwcgA0EANgLYByADQoCAgIAQNwLQByADQayuwAA2AqwHIANCoICAgAY3ArAHIAMgA0HQB2o2AqgHIANBzwdqIANBqAdqEKYCDQQgAygC0AchASADKALUByIIIAMoAtgHENEDIQQCQCABRQ0AIAggAUEBEKkDCyAAQX02AgAgACAENgIEDAELIAMoAswBIQQgAyACLQAAOgCoByADIAIpABg3AMAHIAMgAikAETcAuQcgAyACKQAJNwCxByADIAIpAAE3AKkHIANBwQFqIANBqAdqEMACIANBqAdqENYDIAMgAy8AwQE7AWAgAyADLQDDAToAYiADIAMtAOABIgg6ALgBIAMgAykA2AEiCjcDsAEgAyADKQDIATcDgAEgAyADKQDQATcDiAEgAyAKNwOQASADIAg6AJgBIAMoAMQBIQggAyADLQCYAToAfyADIAMpA5ABNwB3IAMgAykDiAE3AG8gAyADKQOAATcAZyADIAg2AGMCQCAEQSBHDQAgAykBYCAGKQAAhSADQeAAakEIaikBACAGQQhqKQAAhYQgA0HgAGpBEGopAQAgBkEQaikAAIUgA0HgAGpBGGopAQAgBkEYaikAAIWEhEIAUg0AIANBwAFqIAEgAygCEBDOAQJAIAMoAsABRQ0AIAMgAygCzAE2ArAHIAMgAykCxAE3A6gHIANBqAdqEP8BIQEgAEF9NgIAIAAgATYCBAwCCyADKALEASEBIANBwAFqIAJBICADKALIASIEIAMoAswBEHYCQCADKALAASIIQX5HDQAgAy0AxAEQhgIhCCAAQX02AgAgACAINgIEIAFFDQIgBCABQQEQqQMMAgsgAygCxAEhCSAAQQhqIANBwAFqQQhqQeAF/AoAACAAQQI6AOYGIAAgCTYCBCAAIAg2AgACQCABRQ0AIAQgAUEBEKkDCwJAIAdFDQAgBiAHQQEQqQMLAkAgBUUNACACIAVBARCpAwsgA0EIahCKAgwFC0HqqsAAQSwQ0QMhASAAQX02AgAgACABNgIECyAHRQ0AIAYgB0EBEKkDCyAFRQ0AIAIgBUEBEKkDCyADQQhqEIoCDAELQdSuwABBNyADQd8HakHErsAAQYyvwAAQrQIACyADQeAHaiQAC/QIAQF/AkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIAFBf2oOBAABAgMPC0H/ASECQQAhASAALQAAQbV/ag4ODw4OEA4ODg4ODg4ODg0OC0H/ASECAkAgAC8AAEHOnAFHDQBBAyEBDBALAkAgAC8AAEHOlgFHDQBBBCEBDBALAkAgAC8AAEHOsAFHDQBBBSEBDBALAkAgAC8AAEHYnAFHDQBBBiEBDBALAkAgAC8AAEHYlgFHDQBBByEBDBALAkAgAC8AAEHYsAFHDQBBCCEBDBALAkAgAC8AAEHLnAFHDQBBCSEBDBALAkAgAC8AAEHLlgFHDQBBCiEBDBALAkAgAC8AAEHLsAFHDQBBCyEBDBALAkAgAC8AAEHJnAFHDQBBDCEBDBALAkAgAC8AAEHJlgFHDQBBDSEBDBALIAAvAABBybABRw0NQQ4hAQwPC0H/ASECAkAgAC8AAEHOlgFzIABBAmoiAS0AAEExc3JB//8DcQ0AQQ8hAQwPCwJAIAAvAABBzrABcyABLQAAQTFzckH//wNxDQBBECEBDA8LAkAgAC8AAEHY4gBzIABBAmoiAS0AAEHOAHNyQf//A3ENAEERIQEMDwsCQCAALwAAQdjiAHMgAS0AAEHLAHNyQf//A3ENAEESIQEMDwsgAC8AAEHYlgFzIABBAmoiAS0AAEExc3JB//8DcQ0BQRMhAQwOC0H/ASECIAAoAABB2OKsigNHDQFBFCEBDA0LAkAgAC8AAEHY4gBzIAEtAABB2ABzckH//wNxDQBBFSEBDA0LIAAvAABB2LABcyAAQQJqIgEtAABBMXNyQf//A3ENAUEWIQEMDAsgACgAAEHY4uCKA0cNAUEXIQEMCwsCQCAALwAAQcviAHMgAS0AAEHOAHNyQf//A3ENAEEYIQEMCwsCQCAALwAAQcviAHMgAEECaiIBLQAAQcsAc3JB//8DcQ0AQRkhAQwLCyAALwAAQcuWAXMgAS0AAEExc3JB//8DcQ0BQRohAQwKCyAAKAAAQcvirIoDRw0BQRshAQwJCwJAIAAvAABBy+IAcyAAQQJqIgEtAABB2ABzckH//wNxDQBBHCEBDAkLIAAvAABBy7ABcyABLQAAQTFzckH//wNxDQFBHSEBDAgLIAAoAABBy+LgigNHDQFBHiEBDAcLAkAgAC8AAEHJ4gBzIABBAmoiAS0AAEHOAHNyQf//A3ENAEEfIQEMBwsCQCAALwAAQcniAHMgAS0AAEHLAHNyQf//A3ENAEEgIQEMBwsgAC8AAEHJlgFzIABBAmoiAS0AAEExc3JB//8DcQ0BQSEhAQwGCyAAKAAAQcnirIoDRw0BQSIhAQwFCwJAIAAvAABByeIAcyABLQAAQdgAc3JB//8DcQ0AQSMhAQwFCyAALwAAQcmwAXMgAEECai0AAEExc3JB//8DcQ0CQSQhAQwECyAAKAAAQcni4IoDRw0BQSUhAQwDC0EBIQEMAgtBACECC0ECIQELIAFBCHQgAnIL7gcBDX8jAEEQayICJABBACEDAkACQCABLQAlRQ0ADAELIAEoAgQhBAJAIAEoAhAiBSABKAIIIgZLDQAgBSABKAIMIgdJDQAgAUEUaiIIIAEtABgiCWpBf2otAAAhCgJAAkAgCUEFSQ0AIApB/wFxIQgDQCAEIAdqIQsCQAJAIAUgB2siDEEHSw0AAkAgDA0AQQAhDEEAIQ0MAgsCQCALLQAAIAhHDQBBASENQQAhDAwCCwJAIAxBAUcNAEEAIQ0MAgtBASENAkAgCy0AASAIRw0AQQEhDAwCCwJAIAxBAkcNAEEAIQ0MAgsCQCALLQACIAhHDQBBAiEMDAILAkAgDEEDRw0AQQAhDQwCCwJAIAstAAMgCEcNAEEDIQwMAgsCQCAMQQRHDQBBACENDAILAkAgCy0ABCAIRw0AQQQhDAwCCwJAIAxBBUcNAEEAIQ0MAgsCQCALLQAFIAhHDQBBBSEMDAILAkAgDEEGRw0AQQAhDQwCC0EGIAwgCy0ABiAIRiINGyEMDAELIAJBCGogCiALIAwQvAEgAigCDCEMIAIoAgghDQsgDUEBRw0CIAEgByAMakEBaiIHNgIMAkACQCAHIAlJDQAgByAGTQ0BCyAFIAdPDQEMBAsLQQAgCUEEQcC6wAAQuAEACyAKQf8BcSEOA0AgBCAHaiELAkACQCAFIAdrIgxBCEkNACACIAogCyAMELwBIAIoAgQhDCACKAIAIQ0MAQsCQCAMDQBBACEMQQAhDQwBCwJAIAstAAAgDkcNAEEBIQ1BACEMDAELAkAgDEEBRw0AQQAhDQwBC0EBIQ0CQCALLQABIA5HDQBBASEMDAELAkAgDEECRw0AQQAhDQwBCwJAIAstAAIgDkcNAEECIQwMAQsCQCAMQQNHDQBBACENDAELAkAgCy0AAyAORw0AQQMhDAwBCwJAIAxBBEcNAEEAIQ0MAQsCQCALLQAEIA5HDQBBBCEMDAELAkAgDEEFRw0AQQAhDQwBCwJAIAstAAUgDkcNAEEFIQwMAQsCQCAMQQZHDQBBACENDAELQQYgDCALLQAGIA5GIg0bIQwLIA1BAUcNASABIAcgDGpBAWoiBzYCDAJAAkAgByAJSQ0AIAcgBksNACAEIAcgCWsiDGogCCAJEL0CRQ0BCyAFIAdPDQEMAwsLIAEoAhwhBSABIAc2AhwgBCAFaiEDIAwgBWshBwwCCyABIAU2AgwLIAFBAToAJQJAAkAgAS0AJEEBRw0AIAEoAiAhBSABKAIcIQwMAQsgASgCICIFIAEoAhwiDEYNAQsgBCAMaiEDIAUgDGshBwsgACAHNgIEIAAgAzYCACACQRBqJAALnwcBA38CQAJAIAIgA2siBSABTw0AAkAgASACTQ0AIAAgAkECdGoiBiAGKAIAIAR4QYOGjBhxIAAgBUECdGooAgBzIgVBBHRB8OHDh39xIAVBAnRB/PnzZ3FzIAVBBnRBwIGDhnxxcyAFczYCACACQQFqIgcgA2siBSABTw0BAkBBACABIAJrIgYgBiABSxsiBkEBRw0AIAchAgwBCyAAIAdBAnRqIgcgBygCACAEeEGDhowYcSAAIAVBAnRqKAIAcyIFQQR0QfDhw4d/cSAFQQJ0Qfz582dxcyAFQQZ0QcCBg4Z8cXMgBXM2AgAgAkECaiIHIANrIgUgAU8NAQJAIAZBAkcNACAHIQIMAQsgACAHQQJ0aiIHIAcoAgAgBHhBg4aMGHEgACAFQQJ0aigCAHMiBUEEdEHw4cOHf3EgBUECdEH8+fNncXMgBUEGdEHAgYOGfHFzIAVzNgIAIAJBA2oiByADayIFIAFPDQECQCAGQQNHDQAgByECDAELIAAgB0ECdGoiByAHKAIAIAR4QYOGjBhxIAAgBUECdGooAgBzIgVBBHRB8OHDh39xIAVBAnRB/PnzZ3FzIAVBBnRBwIGDhnxxcyAFczYCACACQQRqIgcgA2siBSABTw0BAkAgBkEERw0AIAchAgwBCyAAIAdBAnRqIgcgBygCACAEeEGDhowYcSAAIAVBAnRqKAIAcyIFQQR0QfDhw4d/cSAFQQJ0Qfz582dxcyAFQQZ0QcCBg4Z8cXMgBXM2AgAgAkEFaiIHIANrIgUgAU8NAQJAIAZBBUcNACAHIQIMAQsgACAHQQJ0aiIHIAcoAgAgBHhBg4aMGHEgACAFQQJ0aigCAHMiBUEEdEHw4cOHf3EgBUECdEH8+fNncXMgBUEGdEHAgYOGfHFzIAVzNgIAIAJBBmoiByADayIFIAFPDQECQCAGQQZHDQAgByECDAELIAAgB0ECdGoiByAHKAIAIAR4QYOGjBhxIAAgBUECdGooAgBzIgVBBHRB8OHDh39xIAVBAnRB/PnzZ3FzIAVBBnRBwIGDhnxxcyAFczYCACACQQdqIgIgA2siBSABTw0BIAZBB0cNAgsgAiABQcS8wAAQuAIACyAFIAFBtLzAABC4AgALIAAgAkECdGoiAiACKAIAIAR4QYOGjBhxIAAgBUECdGooAgBzIgBBBHRB8OHDh39xIABBAnRB/PnzZ3FzIABBBnRBwIGDhnxxcyAAczYCAAvrBgEIfwJAAkAgASAAQQNqQXxxIgIgAGsiA0kNACABIANrIgRBAnYiBUUNACAEQQNxIQZBACEHQQAhAQJAIAIgAEYNAEEAIQhBACEBAkAgACACayIJQXxLDQBBACEIQQAhAQNAIAEgACAIaiICLAAAQb9/SmogAkEBaiwAAEG/f0pqIAJBAmosAABBv39KaiACQQNqLAAAQb9/SmohASAIQQRqIggNAAsLIAAgCGohAgNAIAEgAiwAAEG/f0pqIQEgAkEBaiECIAlBAWoiCQ0ACwsgACADaiEJAkAgBkUNACAJIARB/P///wdxaiICLAAAQb9/SiEHIAZBAUYNACAHIAIsAAFBv39KaiEHIAZBAkYNACAHIAIsAAJBv39KaiEHCyAHIAFqIQgDQCAJIQMgBUUNAiAFQcABIAVBwAFJGyIHQQNxIQYCQAJAIAdBAnQiBEHwB3EiAQ0AQQAhAgwBCyADIAFqIQBBACECIAMhAQNAIAFBDGooAgAiCUF/c0EHdiAJQQZ2ckGBgoQIcSABQQhqKAIAIglBf3NBB3YgCUEGdnJBgYKECHEgAUEEaigCACIJQX9zQQd2IAlBBnZyQYGChAhxIAEoAgAiCUF/c0EHdiAJQQZ2ckGBgoQIcSACampqaiECIAFBEGoiASAARw0ACwsgBSAHayEFIAMgBGohCSACQQh2Qf+B/AdxIAJB/4H8B3FqQYGABGxBEHYgCGohCCAGRQ0ACyADIAdB/AFxQQJ0aiICKAIAIgFBf3NBB3YgAUEGdnJBgYKECHEhAQJAIAZBAUYNACACKAIEIglBf3NBB3YgCUEGdnJBgYKECHEgAWohASAGQQJGDQAgAigCCCICQX9zQQd2IAJBBnZyQYGChAhxIAFqIQELIAFBCHZB/4EccSABQf+B/AdxakGBgARsQRB2IAhqIQgMAQsCQCABDQBBAA8LIAFBA3EhAkEAIQlBACEIAkAgAUEESQ0AIAFBfHEhBUEAIQhBACEJA0AgCCAAIAlqIgEsAABBv39KaiABQQFqLAAAQb9/SmogAUECaiwAAEG/f0pqIAFBA2osAABBv39KaiEIIAUgCUEEaiIJRw0ACyACRQ0BCyAAIAlqIQEDQCAIIAEsAABBv39KaiEIIAFBAWohASACQX9qIgINAAsLIAgLoAcBBH8gACABLQAAIgJBBHY6AAEgACACQQ9xOgAAIAAgAS0AASICQQR2OgADIAAgAkEPcToAAiAAIAEtAAIiAkEEdjoABSAAIAJBD3E6AAQgACABLQADIgJBBHY6AAcgACACQQ9xOgAGIAAgAS0ABCICQQR2OgAJIAAgAkEPcToACCAAIAEtAAUiAkEEdjoACyAAIAJBD3E6AAogACABLQAGIgJBBHY6AA0gACACQQ9xOgAMIAAgAS0AByICQQR2OgAPIAAgAkEPcToADiAAIAEtAAgiAkEEdjoAESAAIAJBD3E6ABAgACABLQAJIgJBBHY6ABMgACACQQ9xOgASIAAgAS0ACiICQQR2OgAVIAAgAkEPcToAFCAAIAEtAAsiAkEEdjoAFyAAIAJBD3E6ABYgACABLQAMIgJBBHY6ABkgACACQQ9xOgAYIAAgAS0ADSICQQR2OgAbIAAgAkEPcToAGiAAIAEtAA4iAkEEdjoAHSAAIAJBD3E6ABwgACABLQAPIgJBBHY6AB8gACACQQ9xOgAeIAAgAS0AECICQQR2OgAhIAAgAkEPcToAICAAIAEtABEiAkEPcToAIiAAIAJBBHY6ACMgACABLQASIgJBBHY6ACUgACACQQ9xOgAkIAAgAS0AEyICQQR2OgAnIAAgAkEPcToAJiAAIAEtABQiAkEEdjoAKSAAIAJBD3E6ACggACABLQAVIgJBBHY6ACsgACACQQ9xOgAqIAAgAS0AFiICQQR2OgAtIAAgAkEPcToALCAAIAEtABciAkEEdjoALyAAIAJBD3E6AC4gACABLQAYIgJBBHY6ADEgACACQQ9xOgAwIAAgAS0AGSICQQR2OgAzIAAgAkEPcToAMiAAIAEtABoiAkEEdjoANSAAIAJBD3E6ADQgACABLQAbIgJBBHY6ADcgACACQQ9xOgA2IAAgAS0AHCICQQR2OgA5IAAgAkEPcToAOCAAIAEtAB0iAkEEdjoAOyAAIAJBD3E6ADogACABLQAeIgJBBHY6AD0gACACQQ9xOgA8IAAgAS0AHyIBQQR2OgA/IAAgAUEPcToAPiAALQAAIQJBACEBAkADQCAAIAFqIgMgAiACQQhqIgRB8AFxazoAACADQQFqIgIgAi0AACAEwEEEdWoiBDoAACABQT5GDQEgAiAEIARBCGoiBUHwAXFrOgAAIANBAmoiAiACLQAAIAXAQQR1aiICOgAAIAFBAmohAQwACwsLggcBD38jAEEQayIDJABBASEEAkAgAigCACIFQSIgAigCBCIGKAIQIgcRBAANAAJAAkAgAQ0AQQAhAkEAIQgMAQtBACEJQQAgAWshCkEAIQsgASEMIAAhDQJAA0AgDSAMaiEOQQAhAgJAA0AgDSACaiIPLQAAIghBgX9qQf8BcUGhAUkNASAIQSJGDQEgCEHcAEYNASAMIAJBAWoiAkcNAAsgCyAMaiECDAILIA9BAWohDQJAAkAgDywAACIIQX9MDQAgCEH/AXEhCAwBCyANLQAAQT9xIRAgCEEfcSEMIA9BAmohDQJAIAhBX0sNACAMQQZ0IBByIQgMAQsgEEEGdCANLQAAQT9xciEQIA9BA2ohDQJAIAhBcE8NACAQIAxBDHRyIQgMAQsgEEEGdCANLQAAQT9xciAMQRJ0QYCA8ABxciEIIA9BBGohDQsgAyAIQYGABBBbAkAgAy0ADSIPIAMtAAwiEGsiEUH/AXFBAUYNAAJAAkACQCAJIAsgAmoiDEsNAAJAIAlFDQACQCAJIAFJDQAgCSABRw0CDAELIAAgCWosAABBv39MDQELAkAgDEUNAAJAIAwgAUkNACAMIApqRQ0BDAILIAAgC2ogAmosAABBv39MDQELIAUgACAJaiALIAlrIAJqIAYoAgwiDBEGAEUNAQwCCyAAIAEgCSAMQdSixAAQjQMACwJAAkAgD0GBAUkNACAFIAMoAgAgBxEEAA0CDAELIAUgAyAQaiARIAwRBgANAQsCQAJAIAhBgAFPDQBBASEPDAELAkAgCEGAEE8NAEECIQ8MAQtBA0EEIAhBgIAESRshDwsgDyALaiACaiEJDAELQQEhBAwECwJAAkAgCEGAAU8NAEEBIQgMAQsCQCAIQYAQTw0AQQIhCAwBC0EDQQQgCEGAgARJGyEICyAIIAtqIgggAmohCyAOIA1rIgwNAAsgCCACaiECCwJAIAkgAksNAEEAIQgCQCAJRQ0AAkAgCSABSQ0AIAkhCCAJIAFHDQIMAQsgCSEIIAAgCWosAABBv39MDQELAkAgAg0AQQAhAgwCCwJAIAIgAUkNACACIAFGDQIgCCEJDAELIAAgAmosAABBv39KDQEgCCEJCyAAIAEgCSACQeSixAAQjQMACyAFIAAgCGogAiAIayAGKAIMEQYADQAgBUEiIAcRBAAhBAsgA0EQaiQAIAQLqgcCCn8BfiMAQSBrIgQkAEEAIQUCQAJAAkACQAJAAkACQAJAIAMgA0Hg1ANuIgZBAWogBkEBIAZBAUsbIAMgBkHg1ANsaxsiB0EUbGpBCGoiBkEASA0AENkDQQEhBSAGQQEQtQMiCEUNACAIQcumjYoDNgAAIARBCDYCFCAIIAdB/4EMcUEIeCAHQQh0QYCA/AdxcjYABCAEIAg2AhAgBCAGNgIMIANFDQIgAUEQaiEJQQghCgNAENkDIANB4NQDIANB4NQDSRsiB0EgaiIGQQEQtgMiC0UNAiAEQRhqIAkgAiAHIAsgBhDkAQJAIAQtABhFDQAgAEF/NgIAIABBAToABCALIAZBARCpAwwFCyAEKAIcIgVB/4H8B3FBCHggBUEYeEH/gfwHcXIhDCAFIAYgBSAGSRshDQJAIAQoAgwgCmtBA0sNACAEQQxqIApBBEEBQQEQ+gEgBCgCECEIIAQoAhQhCgsgCCAKaiAMNgAAIAQgCkEEaiIKNgIUAkACQAJAIA0gBCgCDCAKa00NACAEQQxqIAogDUEBQQEQ+gEgBCgCFCEKDAELIAVFDQELIAQoAhAhCCANRQ0AIAggCmogCyAN/AoAAAsgAyAHayEDIAEgASkDAEIBfCIONwMAIAQgCiANaiIKNgIUAkAgDkL/B4NCAFINACAJEOwCCyACIAdqIQIgCyAGQQEQqQMgAw0ADAYLCyAFIAYQgwMAC0EBIAYQgwMACxDZA0EgQQEQtgMiA0UNBCAEQRhqIAFBEGoiCkEBQQAgA0EgEOQBIAQtABhFDQEgAEF/NgIAIABBAToABCADQSBBARCpAwsgBCgCDCIDRQ0CIAQoAhAgA0EBEKkDDAILQQghByAEKAIcIgZB/4H8B3FBCHggBkEYeEH/gfwHcXIhCyAGQSAgBkEgSRshBQJAIAQoAgwiDUH8////B3FBCEcNACAEQQxqQQhBBEEBQQEQ+gEgBCgCDCENIAQoAhQhBwsgBCgCECICIAdqIAs2AAAgBCAHQQRqIgc2AhQCQAJAAkAgBSANIAdrTQ0AIARBDGogByAFQQFBARD6ASAEKAIQIQIgBCgCFCEHDAELIAZFDQELIAVFDQAgAiAHaiADIAX8CgAACyABIAEpAwBCAXwiDjcDACAEIAcgBWo2AhQCQCAOQv8Hg0IAUg0AIAoQ7AILIANBIEEBEKkDCyAAIAQoAhQ2AgggACAEKQIMNwIACyAEQSBqJAAPC0EBQSAQgwMAC/0GAQZ/AkACQAJAAkACQAJAAkACQCAAQXxqIgQoAgAiBUF4cSIGQQRBCCAFQQNxIgcbIAFqSQ0AIAFBJ2ohCAJAIAdFDQAgBiAISw0CCwJAAkAgAkEJSQ0AIAIgAxCSASICDQFBAA8LQQAhAiADQcz/e0sNCEEQIANBC2pBeHEgA0ELSRshASAAQXhqIQgCQCAHDQAgAUGAAkkNByAIRQ0HIAYgAU0NByAGIAFrQYCACEsNByAADwsgCCAGaiEHAkACQCAGIAFPDQAgB0EAKAKMq0RGDQECQCAHQQAoAoirREYNACAHKAIEIgVBAnENCSAFQXhxIgkgBmoiBSABSQ0JIAcgCRCbAQJAIAUgAWsiB0EQSQ0AIAQgASAEKAIAQQFxckECcjYCACAIIAFqIgEgB0EDcjYCBCAIIAVqIgUgBSgCBEEBcjYCBCABIAcQgwEMCQsgBCAFIAQoAgBBAXFyQQJyNgIAIAggBWoiASABKAIEQQFyNgIEDAgLQQAoAoCrRCAGaiIHIAFJDQgCQAJAIAcgAWsiBkEPSw0AIAQgBUEBcSAHckECcjYCACAIIAdqIgEgASgCBEEBcjYCBEEAIQZBACEBDAELIAQgASAFQQFxckECcjYCACAIIAFqIgEgBkEBcjYCBCAIIAdqIgcgBjYCACAHIAcoAgRBfnE2AgQLQQAgATYCiKtEQQAgBjYCgKtEDAcLIAYgAWsiBkEPTQ0GIAQgASAFQQFxckECcjYCACAIIAFqIgEgBkEDcjYCBCAHIAcoAgRBAXI2AgQgASAGEIMBDAYLQQAoAoSrRCAGaiIHIAFLDQQMBgsCQCADIAEgAyABSRsiA0UNACACIAAgA/wKAAALIAQoAgAiA0F4cSIHQQRBCCADQQNxIgMbIAFqSQ0CIANFDQYgByAITQ0GQdTqwwBBLkGE68MAEIQDAAtBlOrDAEEuQcTqwwAQhAMAC0HU6sMAQS5BhOvDABCEAwALQZTqwwBBLkHE6sMAEIQDAAsgBCABIAVBAXFyQQJyNgIAIAggAWoiBSAHIAFrIgFBAXI2AgRBACABNgKEq0RBACAFNgKMq0QLIAhFDQAgAA8LIAMQDSIBRQ0BAkAgA0F8QXggBCgCACICQQNxGyACQXhxaiICIAMgAkkbIgNFDQAgASAAIAP8CgAACyABIQILIAAQTQsgAgv7BwIHfwV+IwBB8AhrIgQkACABvSILQv////////8HgyIMQoCAgICAgIAIhCALQgGGQv7///////8PgyALQjSIp0H/D3EiBRsiDUIBgyEOQQIhBgJAAkACQAJAAkAgDFAiB0ECQQMgBxtBBCALQoCAgICAgID4/wCDIgxQGyAMQoCAgICAgID4/wBRGw4FBAABAgMEC0EDIQYMAwtBBCEGDAILIAVBzXdqIQggDqdBAXMhBkIBIQ8MAQtCgICAgICAgCAgDUIBhiANQoCAgICAgIAIUSIIGyENQgJCASAIGyEPIA6nQQFzIQZBy3dBzHcgCBsgBWohCAsgA0H//wNxIQcgBCAIOwHoCCAEIA83A+AIIARCATcD2AggBCANNwPQCCAEIAY6AOoIAkACQAJAIAZB/wFxQQFLDQBBdEEFIAjBIgZBAEgbIAZsIgZBwP0ASQ0BQe70wwBBJUGU9cMAEIQDAAsCQAJAAkAgBkF+aiIFQf8BcUUNAEEBIQZB4/TDAEHk9MMAIAtCAFMiCBtB4/TDAEEBIAgbIAIbIQhBASALQj+IpyACGyECIAVB/wFxQQJHDQEgBEECOwGQCCADQf//A3ENAkEBIQYgBEEBNgKYCCAEQev0wwA2ApQIIARBkAhqIQMMBAsgBEEDNgKYCCAEQeX0wwA2ApQIIARBAjsBkAhBASEIIARBkAhqIQNBACECQQEhBgwDCyAEQQM2ApgIIARB6PTDADYClAggBEECOwGQCCAEQZAIaiEDDAILIAQgBzYCoAggBEEAOwGcCEECIQYgBEECNgKYCCAEQez0wwA2ApQIIARBkAhqIQMMAQtB4/TDAEEBIAtCAFMiCBshBUHj9MMAQeT0wwAgCBshCCALQj+IpyEJIARBkAhqIARB0AhqIARBEGogBkEEdkEVaiIKQQAgA2tBgIB+IAPBQX9KGyIGED0gBsEhBgJAAkAgBCgCkAhFDQAgBCAEKAKYCDYCyAggBCAEKQKQCDcDwAgMAQsgBEHACGogBEHQCGogBEEQaiAKIAYQCwsgCCAFIAIbIQhBASAJIAIbIQICQCAELgHICCIFIAZMDQAgBEEIaiAEKALACCAEKALECCAFIAcgBEGQCGpBBBCdASAEKAIMIQYgBCgCCCEDDAELQQIhBiAEQQI7AZAIAkAgA0H//wNxDQBBASEGIARBATYCmAggBEHr9MMANgKUCCAEQZAIaiEDDAELIAQgBzYCoAggBEEAOwGcCCAEQQI2ApgIIARB7PTDADYClAggBEGQCGohAwsgBCAGNgLMCCAEIAM2AsgIIAQgAjYCxAggBCAINgLACCAAIARBwAhqEGUhBiAEQfAIaiQAIAYL8gYCCX8GfiMAQRBrIgUkAAJAAkACQAJAAkACQAJAAkAgASkDACIOQgBRDQAgDkKAgICAgICAgCBaDQEgA0UNAkGgfyABLwEYIA55Ig+nayIGa8FB0ABsQbCnBWpBzhBtIgFB0ABLDQMgBSABQQR0IgEpA9CPREIAIA4gD4ZCABCPAiAFKQMAQj+IIAUpAwh8Ig5BQCAGIAEvAdiPRGprIgetIg+IpyEIIAEvAdqPRCEBAkBCASAPhiIQQn98IhEgDoMiD1BFDQAgA0EKSw0HIANBAnRBuKDEAGooAgAgCEsNBwsgB0E/cSEJAkAgCEGQzgBJDQAgCEHAhD1JDQUCQCAIQYDC1y9JDQBBCEEJIAhBgJTr3ANJIgYbIQpBgMLXL0GAlOvcAyAGGyEGDAcLQQZBByAIQYCt4gRJIgYbIQpBwIQ9QYCt4gQgBhshBgwGCwJAIAhB5ABJDQBBAkEDIAhB6AdJIgYbIQpB5ABB6AcgBhshBgwGC0EKQQEgCEEJSyIKGyEGDAULQeCZxABBHEH8mcQAEIQDAAtBjJrEAEEkQbCaxAAQhAMAC0HVjcQAQSFBwJrEABCEAwALIAFB0QBB0JrEABC4AgALQQRBBSAIQaCNBkkiBhshCkGQzgBBoI0GIAYbIQYLIAmtIRICQAJAAkACQAJAIAogAWtBAWrBIgsgBMEiAUwNACAHQf//A3EhDCALIARrwSADIAsgAWsgA0kbIg1Bf2ohCUEAIQEDQCAIIAZuIQcgAyABRg0DIAggByAGbGshCCACIAFqIAdBMGo6AAAgCSABRg0EIAogAUYNAiABQQFqIQEgBkEKSSEHIAZBCm4hBiAHRQ0AC0HgmsQAELEDAAsgACACIANBACALIAQgDkIKgCAGrSAShiAQEJkBDAULIAFBAWohASAMQX9qQT9xrSETQgEhDgNAAkAgDiATiFANACAAQQA2AgAMBgsgASADTw0DIAIgAWogD0IKfiIPIBKIp0EwajoAACAOQgp+IQ4gDyARgyEPIA0gAUEBaiIBRw0ACyAAIAIgAyANIAsgBCAPIBAgDhCZAQwECyADIANB8JrEABC4AgALIAAgAiADIA0gCyAEIAitIBKGIA98IAatIBKGIBAQmQEMAgsgASADQYCbxAAQuAIACyAAQQA2AgALIAVBEGokAAv2BQEkf0EKIQIgACgCACIDIQQgACgCECIFIQYgACgCMCIHIQggACgCICIJIQogACgCBCILIQwgACgCFCINIQ4gACgCNCIPIRAgACgCJCIRIRIgACgCCCITIRQgACgCGCIVIRYgACgCOCIXIRggACgCKCIZIRogACgCDCIbIRwgACgCHCIdIR4gACgCPCIfISAgACgCLCIhISIDQCAgIB4gHGoiHHNBEHciICAiaiIiIB5zQQx3Ih4gHGoiIyAIIAYgBGoiBHNBEHciCCAKaiIKIAZzQQx3IgYgBGoiBCAIc0EIdyIIIApqIgogBnNBB3ciBmoiHCAYIBYgFGoiFHNBEHciGCAaaiIaIBZzQQx3IhYgFGoiFCAYc0EIdyIkc0EQdyIYIBAgDiAMaiIMc0EQdyIQIBJqIhIgDnNBDHciDiAMaiIMIBBzQQh3IhAgEmoiJWoiEiAGc0EMdyIGIBxqIhwgGHNBCHciGCASaiISIAZzQQd3IQYgIyAgc0EIdyIgICJqIiIgHnNBB3ciHiAUaiIUIBBzQRB3IhAgCmoiCiAec0EMdyIeIBRqIhQgEHNBCHciECAKaiIKIB5zQQd3IR4gJCAaaiIaIBZzQQd3IhYgDGoiDCAIc0EQdyIIICJqIiIgFnNBDHciFiAMaiIMIAhzQQh3IgggImoiIiAWc0EHdyEWICAgJSAOc0EHdyIOIARqIgRzQRB3IiAgGmoiGiAOc0EMdyIOIARqIgQgIHNBCHciICAaaiIaIA5zQQd3IQ4gAkF/aiICDQALIAEgICAfajYAPCABIBggF2o2ADggASAQIA9qNgA0IAEgCCAHajYAMCABICIgIWo2ACwgASAaIBlqNgAoIAEgEiARajYAJCABIAogCWo2ACAgASAeIB1qNgAcIAEgFiAVajYAGCABIA4gDWo2ABQgASAGIAVqNgAQIAEgHCAbajYADCABIBQgE2o2AAggASAMIAtqNgAEIAEgBCADajYAACAAIAdBAWo2AjALjAcCBn8DfiMAQTBrIgMkACABQQxqIQQCQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCABKAIUIgUgASgCECIGTw0AIAEgBUEBaiIHNgIUAkAgASgCDCIIIAVqLQAAIgVBMEcNAAJAAkACQAJAIAcgBk8NACAIIAdqIgctAABBUGpB/wFxQQpJDQMgBy0AACIHQS5GDQEgB0HFAEYNAiAHQeUARg0CC0IAQoCAgICAgICAgH8gAhshCSACrSEKDA4LQgAhCiADQSBqIAEgAkIAQQAQkQEgAygCIA0ODAwLQgAhCiADQSBqIAEgAkIAQQAQhgEgAygCIEUNCyAAIAMoAiQ2AgggAEJ/NwMADA4LIANBDTYCICADQQhqIAQQtgIgA0EgaiADKAIIIAMoAgwQ3QIhByAAQn83AwAgACAHNgIIDA0LAkAgBUFPakH/AXFBCUkNACADQQ02AiAgA0EQaiAEENECIANBIGogAygCECADKAIUEN0CIQcgAEJ/NwMAIAAgBzYCCAwNCyAFQVBqrUL/AYMhCSAHIAZPDQEDQCAIIAdqLQAAQVBqIgVB/wFxIgRBCk8NAgJAAkAgCUKZs+bMmbPmzBlUDQAgCUKZs+bMmbPmzBlSDQEgBEEFSw0BCyABIAdBAWoiBzYCFCAJQgp+IAWtQv8Bg3whCSAGIAdHDQEMBAsLIANBIGogASACIAkQ7AECQCADKAIgQQFHDQAgACADKAIkNgIIIABCfzcDAAwNCyAAIAMrAyg5AwggAEIANwMADAwLIANBBTYCICADQRhqIAQQ0QIgA0EgaiADKAIYIAMoAhwQ3QIhByAAQn83AwAgACAHNgIIDAsLIAcgBk8NACAIIAdqLQAAIgdBLkYNASAHQcUARg0CIAdB5QBGDQILIAJFDQJCASEKDAQLIANBIGogASACIAlBABCRASADKAIgDQQMAgsgA0EgaiABIAIgCUEAEIYBIAMoAiBFDQEgACADKAIkNgIIIABCfzcDAAwHC0IAIQoCQEIAIAl9IgtCAFkNAEICIQogCyEJDAILIAm6vUKAgICAgICAgIB/hCEJDAELIAMpAyghCUIAIQoLIAAgCTcDCCAAIAo3AwAMBAsgACADKAIkNgIIIABCfzcDAAwDCyADKQMoIQkLIAAgCTcDCCAAIAo3AwAMAQsgACADKAIkNgIIIABCfzcDAAsgA0EwaiQAC6IHAQJ/IwBBwAhrIgkkACAJIAEpABg3A6AIIAkgASkAEDcDmAggCSABKQAINwOQCCAJIAEpAAA3A4gIIAZBcGohCiAJQYgEaiAJQYgIahAQIAlBCGogCUGIBGoQqgECQAJAAkACQCAGQQ9NDQAgCiAISw0BIAJCOIYgAkKA/gODQiiGhCACQoCA/AeDQhiGIAJCgICA+A+DQgiGhIQgAkIIiEKAgID4D4MgAkIYiEKAgPwHg4QgAkIoiEKA/gODIAJCOIiEhIQhAgJAIApFDQAgByAFIAr8CgAACyAJQgA3AqAIIAlCADcCmAggCUGAgIAINgKUCCAJIAI3AowIIAlBADYCiAggCUGIBGogCUEIaiAJQYgIahAWIAkgCSkCkAQ3A/AHIAkgCSkCiAQ3A+gHIAlCgYCAgBA3ApgEIAkgAjcCkAQgCUEANgKMBCAJIAlBCGo2AogEIAlB+AdqIAlBCGogCUHoB2ogAyAEIAcgChBuQQEhCCAJLQD4ByAFIApqIgEtAABGEIgDIAktAPkHIAEtAAFGEIgDcSAJLQD6ByABLQACRhCIA3EgCS0A+wcgAS0AA0YQiANxIAktAPwHIAEtAARGEIgDcSAJLQD9ByABLQAFRhCIA3EgCS0A/gcgAS0ABkYQiANxIAktAP8HIAEtAAdGEIgDcSAJLQCACCABLQAIRhCIA3EgCS0AgQggAS0ACUYQiANxIAktAIIIIAEtAApGEIgDcSAJLQCDCCABLQALRhCIA3EgCS0AhAggAS0ADEYQiANxIAktAIUIIAEtAA1GEIgDcSAJLQCGCCABLQAORhCIA3EgCS0AhwggAS0AD0YQiANxQQFxEIgDQf8BcUUNAgJAAkAgBkEhTw0AIAohAQwBCyAJIAc2ArgIIAkgBzYCtAggCSAKQQR2NgK8CCAGQQ9xIQEgByAKQfD///8HcWohByAJQYgEaiAJQbQIahAiCwJAIAFFDQACQEEAQRAgAWsgAUEPSxsiBkUNACAJQYgIaiABakEAIAb8CwALAkAgAUUiBg0AIAlBiAhqIAcgAfwKAAALIAlBATYCsAggCSAJQYgIajYCrAggCSAJQYgIajYCqAggCUGIBGogCUGoCGoQIiAGDQAgByAJQYgIaiAB/AoAAAsgACAKNgIEQQAhCAwDC0EAIAogBkGktcAAELgBAAtBACAKIAhBlLXAABC4AQALIABBBjoAAQsgACAIOgAAIAlBwAhqJAALhAYCCn8IfiAAIAE1AhAiDEIaiCABNQIUfCINQhmIIAE1Ahh8Ig5CGoggATUCHHwiD0IZiCABNQIgfCIQQhqIIAE1AiR8IhFCGYhCE34gATUCACISQv///x+DfCITp0H///8fcSICQRNqQRp2IBNCGoggEkIaiCABNQIEfCISQv///w+DfKciA2pBGXYgEkIZiCABNQIIfCISp0H///8fcSIEakEadiASQhqIIAE1Agx8IhKnQf///w9xIgVqQRl2IBJCGYggDEL///8fg3wiDKdB////H3EiBmpBGnYgDEIaiCANQv///w+DfKciB2pBGXYgDqdB////H3EiCGpBGnYgD6dB////D3EiCWpBGXYgEKdB////H3EiCmpBGnYgEadB////D3EiC2pBGXZBE2wgAmoiAToAACAAIAFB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AtABIANB8P///wMgCWutIhBCGohB8P///wEgCGutfCIRQhmIQfD///8DIAdrrXwiEqdB////H3E2AuABIAMgD0IaiEHw////ASAGa618Ig+nQf///w9xNgLUASADIBJCGohB8P///wEgBWutfCISp0H///8PcTYC5AEgAyAPQhmIIBBC////H4N8Ig+nQf///x9xNgLYASADIBJCGYhB8P///wMgBGutfCIQp0H///8fcTYC6AEgAyAPQhqIIBFC////D4N8PgLcASADIBBCGohB8P///wEgAmutfCIPp0H///8PcTYC7AEgAyAPQhmIQhN+IA1C////H4N8Ig2nQf///x9xNgLIASADIA1CGoggDkL///8Pg3w+AswBIAMgA0H4AGogARBKIAAgA0H4APwKAAAgA0HwAWokAAveBgELfyMAQbAIayIIJAAgCCAAKQAYNwOQCCAIIAApABA3A4gIIAggACkACDcDgAggCCAAKQAANwP4ByAIQYgEaiAIQfgHahAQIAhBCGogCEGIBGoQqgECQAJAIAcgBUkNAAJAIAVFDQAgBiAEIAX8CgAACyAIQgA3ApAIIAhCADcCiAggCEGAgIAINgKECCAIQQA2AvgHIAggAUI4hiABQoD+A4NCKIaEIAFCgID8B4NCGIYgAUKAgID4D4NCCIaEhCABQgiIQoCAgPgPgyABQhiIQoCA/AeDhCABQiiIQoD+A4MgAUI4iISEhCIBNwL8ByAIQYgEaiAIQQhqIAhB+AdqEBYgCCAIKQKQBDcD8AcgCCAIKQKIBDcD6AcgCEKBgICAEDcCmAQgCCABNwKQBCAIQQA2AowEIAggCEEIajYCiAQgBiEEIAUhAAJAIAVBEUkNACAIIAY2AqgIIAggBjYCpAggCCAFQQR2NgKsCCAFQQ9xIQAgBiAFQfD///8HcWohBCAIQYgEaiAIQaQIahAiCwJAIABFDQACQEEAQRAgAGsgAEEPSxsiCUUNACAIQfgHaiAAakEAIAn8CwALAkAgAEUiCQ0AIAhB+AdqIAQgAPwKAAALIAhBATYCoAggCCAIQfgHajYCnAggCCAIQfgHajYCmAggCEGIBGogCEGYCGoQIiAJDQAgBCAIQfgHaiAA/AoAAAsgCEH4B2ogCEEIaiAIQegHaiACIAMgBiAFEG4gByAFayIAQQ9NDQEgCC0AhgghACAILQCFCCEHIAgtAIQIIQQgCC0AgwghAyAILQCCCCECIAgtAIEIIQkgCC0AgAghCiAILQD/ByELIAgtAP4HIQwgCC0A/QchDSAILQD8ByEOIAgtAPsHIQ8gCC0A+gchECAILQD5ByERIAgtAPgHIRIgBiAFaiIGIAgtAIcIOgAPIAYgADoADiAGIAc6AA0gBiAEOgAMIAYgAzoACyAGIAI6AAogBiAJOgAJIAYgCjoACCAGIAs6AAcgBiAMOgAGIAYgDToABSAGIA46AAQgBiAPOgADIAYgEDoAAiAGIBE6AAEgBiASOgAAIAhBsAhqJAAgBUEQag8LQQAgBSAHQbS1wAAQuAEAC0EAQRAgAEHEtcAAELgBAAvnBgIHfwJ+IwBBwAJrIgckAAJAIAJBgQFPDQAgB0E2QYAB/AsAIAdBgAFqQdwAQYAB/AsAAkAgAkUNAEEAIQgCQCACQQFGDQAgAkEBcSEJIAJB/gFxIQpBACEIA0AgByAIaiICIAItAAAgASAIaiILLQAAIgxzOgAAIAdBgAFqIAhqIg0gDCANLQAAczoAACACQQFqIgIgAi0AACALQQFqLQAAIgJzOgAAIA1BAWoiDSACIA0tAABzOgAAIAogCEECaiIIRw0ACyAJRQ0BCyAHIAhqIgIgAi0AACABIAhqLQAAIgJzOgAAIAdBgAFqIAhqIgggAiAILQAAczoAAAsgAEEAKQPIt0A3AzggAEEAKQPAt0A3AzAgAEEAKQO4t0A3AyggAEEAKQOwt0A3AyAgAEEAKQOot0A3AxggAEEAKQOgt0A3AxAgAEEAKQOYt0A3AwggAEEAKQOQt0A3AwAgAEHQAGoiCEEAQYEB/AsAIABCADcDSCAAQgE3A0AgACAHQQEQBCAAQQA6ANABAkACQCAEQYABSQ0AIAAgACkDQCIOIARBB3YiAq18Ig83A0AgACAAKQNIIA8gDlStfDcDSCAAIAMgAhAEAkAgBEH/AHEiAg0AIAIhBAwCCyAIIAMgBEGA////B3FqIAL8CgAAIAIhBAwBCyAERQ0AIAggAyAE/AoAAAsgACAEOgDQASAHQgA3A7gCIAdCADcDsAIgB0IANwOoAiAHQgA3A6ACIAdCADcDmAIgB0IANwOQAiAHQgA3A4gCIAdCADcDgAIgACAHQYACakHAABAsIABBACkDyLdANwM4IABBACkDwLdANwMwIABBACkDuLdANwMoIABBACkDsLdANwMgIABBACkDqLdANwMYIABBACkDoLdANwMQIABBACkDmLdANwMIIABBACkDkLdANwMAIABB0ABqQQBBgQH8CwAgAEIANwNIIABCATcDQCAAIAdBgAFqQQEQBCAAQcAAOgDQASAIIAcpA7gCNwA4IAggBykDsAI3ADAgCCAHKQOoAjcAKCAIIAcpA6ACNwAgIAggBykDmAI3ABggCCAHKQOQAjcAECAIIAcpA4gCNwAIIAggBykDgAI3AAAgACAFIAYQLCAHQcACaiQADwtBhLvAAEHNAEGsu8AAENgCAAvdBQEBfyAAIAEoAgAgACgCACIDc0EAIAJB/wFxayICcSADczYCACAAIAEoAgQgACgCBCIDcyACcSADczYCBCAAIAEoAgggACgCCCIDcyACcSADczYCCCAAIAEoAgwgACgCDCIDcyACcSADczYCDCAAIAEoAhAgACgCECIDcyACcSADczYCECAAIAEoAhQgACgCFCIDcyACcSADczYCFCAAIAEoAhggACgCGCIDcyACcSADczYCGCAAIAEoAhwgACgCHCIDcyACcSADczYCHCAAIAEoAiAgACgCICIDcyACcSADczYCICAAIAEoAiQgACgCJCIDcyACcSADczYCJCAAIAEoAiggACgCKCIDcyACcSADczYCKCAAIAEoAiwgACgCLCIDcyACcSADczYCLCAAIAEoAjAgACgCMCIDcyACcSADczYCMCAAIAEoAjQgACgCNCIDcyACcSADczYCNCAAIAEoAjggACgCOCIDcyACcSADczYCOCAAIAEoAjwgACgCPCIDcyACcSADczYCPCAAIAEoAkAgACgCQCIDcyACcSADczYCQCAAIAEoAkQgACgCRCIDcyACcSADczYCRCAAIAEoAkggACgCSCIDcyACcSADczYCSCAAIAEoAkwgACgCTCIDcyACcSADczYCTCAAIAEoAlAgACgCUCIDcyACcSADczYCUCAAIAEoAlQgACgCVCIDcyACcSADczYCVCAAIAEoAlggACgCWCIDcyACcSADczYCWCAAIAEoAlwgACgCXCIDcyACcSADczYCXCAAIAEoAmAgACgCYCIDcyACcSADczYCYCAAIAEoAmQgACgCZCIDcyACcSADczYCZCAAIAEoAmggACgCaCIDcyACcSADczYCaCAAIAEoAmwgACgCbCIDcyACcSADczYCbCAAIAEoAnAgACgCcCIDcyACcSADczYCcCAAIAEoAnQgACgCdCIBcyACcSABczYCdAuWBgIIfwV+IwBBoAVrIgMkACADQQhqIAIQOCADQgA3A2ggA0IANwNgIANCADcDWCADQgA3A1AgA0IANwNIQQAhAiADQQApAoC/QCILNwNwIANBACkCiL9AIgw3A3ggA0EAKQKQv0AiDTcDgAEgA0EAKQKYv0AiDjcDiAEgA0EAKQKgv0AiDzcDkAEgAyALNwOYASADIAw3A6ABIAMgDTcDqAEgAyAONwOwASADIA83A7gBIANCADcD4AEgA0IANwPYASADQgA3A9ABIANCADcDyAEgA0IANwPAASADQegBakH4AGohBCADQegBakHQAGohBSADQegBakEoaiEGIANBiANqQdAAaiEHIANBiANqQShqIQggA0GIA2pB+ABqIQkCQAJAA0ACQAJAIAJBwABGDQAgAkEBcQ0BIAJBAWohAgwCCyADQYgDaiADQcgAakEEEJcBIANByABqIANBiANqQaAB/AoAACADQegBakH4AGohBCADQegBakHQAGohBSADQegBakEoaiEGIANBiANqQdAAaiEHIANBiANqQShqIQggA0GIA2pB+ABqIQlBACECA0ACQAJAIAJBwABGDQAgAkEBcUUNASACQQFqIQIMAgsgACADQcgAakGgAfwKAAAgA0GgBWokAA8LIAJBAXYhCiACQcAATw0DIANBqARqIAEgCkHAB2xqIANBCGogAmotAAAQRyADQYgDaiADQcgAaiADQagEahAnIANB6AFqIANBiANqIAkQKiAGIAggBxAqIAUgByAJECogBCADQYgDaiAIECogA0HIAGogA0HoAWpBoAH8CgAAIAJBAWohAgwACwsgAkEBdiEKIAJBwABPDQIgA0GoBGogASAKQcAHbGogA0EIaiACai0AABBHIANBiANqIANByABqIANBqARqECcgA0HoAWogA0GIA2ogCRAqIAYgCCAHECogBSAHIAkQKiAEIANBiANqIAgQKiADQcgAaiADQegBakGgAfwKAAAgAkEBaiECDAALCyAKQSBB4K/CABC4AgALIApBIEHgr8IAELgCAAuWBgEDfyMAQRBrIgEkACAAQQA6AAAgASAANgIMIAFBDGohAiAAEM8DIABBADoAASABIABBAWoiAzYCDCADEM8DIABBADoAAiABIABBAmoiAzYCDCADEM8DIABBADoAAyABIABBA2oiAzYCDCADEM8DIABBADoABCABIABBBGoiAzYCDCADEM8DIABBADoABSABIABBBWoiAzYCDCADEM8DIABBADoABiABIABBBmoiAzYCDCADEM8DIABBADoAByABIABBB2oiAzYCDCADEM8DIABBADoACCABIABBCGoiAzYCDCADEM8DIABBADoACSABIABBCWoiAzYCDCADEM8DIABBADoACiABIABBCmoiAzYCDCADEM8DIABBADoACyABIABBC2oiAzYCDCADEM8DIABBADoADCABIABBDGoiAzYCDCADEM8DIABBADoADSABIABBDWoiAzYCDCADEM8DIABBADoADiABIABBDmoiAzYCDCADEM8DIABBADoADyABIABBD2oiAzYCDCADEM8DIABBADoAECABIABBEGoiAzYCDCADEM8DIABBADoAESABIABBEWoiAzYCDCADEM8DIABBADoAEiABIABBEmoiAzYCDCADEM8DIABBADoAEyABIABBE2oiAzYCDCADEM8DIABBADoAFCABIABBFGoiAzYCDCADEM8DIABBADoAFSABIABBFWoiAzYCDCADEM8DIABBADoAFiABIABBFmoiAzYCDCADEM8DIABBADoAFyABIABBF2oiAzYCDCADEM8DIABBADoAGCABIABBGGoiAzYCDCADEM8DIABBADoAGSABIABBGWoiAzYCDCADEM8DIABBADoAGiABIABBGmoiAzYCDCADEM8DIABBADoAGyABIABBG2oiAzYCDCADEM8DIABBADoAHCABIABBHGoiAzYCDCADEM8DIABBADoAHSABIABBHWoiAzYCDCADEM8DIABBADoAHiABIABBHmoiAzYCDCADEM8DIABBADoAHyABIABBH2oiADYCDCAAEM8DIAFBEGokAAujBgEEfyAAQXhqIgEgAEF8aigCACICQXhxIgBqIQMCQAJAIAJBAXENACACQQJxRQ0BIAEoAgAiAiAAaiEAAkAgASACayIBQQAoAoirREcNACADKAIEQQNxQQNHDQFBACAANgKAq0QgAyADKAIEQX5xNgIEIAEgAEEBcjYCBCAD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QUBIDQIMBAsgCEHwAGpB/wFxQTBJDQEMAwsgCEGPf0oNAgsCQCADQQJqIgYgAkkNAEIAIQkMAgsCQCABIAZqLAAAQb9/TA0AQoCAgICQwAAhCQwCC0IAIQkgA0EDaiIGIAJPDQEgASAGaiwAAEFASA0CQoCAgICQ4AAhCQwBC0IAIQkgA0ECaiIGIAJPDQAgASAGaiwAAEG/f0wNAUKAgICAkMAAIQkLIAAgCSADrYQ3AgQgAEEBNgIADwsgBkEBaiEDDAILIANBAWohAwwBCyADIAJPDQADQCABIANqLAAAQQBIDQEgAiADQQFqIgNHDQAMAwsLIAMgAkkNAAsLIAAgAjYCCCAAIAE2AgQgAEEANgIAC6oFAgF/Bn4jAEGAAWsiAyQAIANBMGogARBTIAMgAykDYCADKQNYIAMpA1AiBEIaiHwiBUIZiHwiBqdB////H3E2AiAgAyADKQNAIAMpAzggAykDMCIHQhqIfCIIQhmIfCIJp0H///8fcTYCECADIAMpA2ggBkIaiHwiBqdB////D3E2AiQgAyADKQNIIAlCGoh8IgmnQf///w9xNgIUIAMgBkIZiCADKQNwfCIGp0H///8fcTYCKCADIAlCGYggBEL///8fg3wiBEIaiCAFQv///w+DfD4CHCADIASnQf///x9xNgIYIAMgBkIaiCADKQN4fCIEp0H///8PcTYCLCADIARCGYhCE34gB0L///8fg3wiBEIaiCAIQv///w+DfD4CDCADIASnQf///x9xNgIIAkAgAkECSQ0AIAJBf2ohAgNAIANBMGogA0EIahBTIAMgAykDYCADKQNYIAMpA1AiBEIaiHwiBUIZiHwiBqdB////H3E2AiAgAyADKQNAIAMpAzggAykDMCIHQhqIfCIIQhmIfCIJp0H///8fcTYCECADIAMpA2ggBkIaiHwiBqdB////D3E2AiQgAyADKQNIIAlCGoh8IgmnQf///w9xNgIUIAMgBkIZiCADKQNwfCIGp0H///8fcTYCKCADIAlCGYggBEL///8fg3wiBEIaiCAFQv///w+DfD4CHCADIASnQf///x9xNgIYIAMgBkIaiCADKQN4fCIEp0H///8PcTYCLCADIARCGYhCE34gB0L///8fg3wiBEIaiCAIQv///w+DfD4CDCADIASnQf///x9xNgIIIAJBf2oiAg0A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AfwLAAJAIAJFDQBBACEIAkAgAkEBRg0AIAJBAXEhCSACQf4AcSEKQQAhCANAIAcgCGoiAiACLQAAIAEgCGoiCy0AACIMczoAACAHQYABaiAIaiINIAwgDS0AAHM6AAAgAkEBaiICIAItAAAgC0EBai0AACICczoAACANQQFqIg0gAiANLQAAczoAACAKIAhBAmoiCEcNAAsgCUUNAQsgByAIaiICIAItAAAgASAIai0AACICczoAACAHQYABaiAIaiIIIAIgCC0AAHM6AAALIABBACkD8LZANwMYIABBACkD6LZANwMQIABBACkD4LZANwMIIABBACkD2LZANwMAIABBKGoiCEEAQcEA/AsAIABCATcDICAAIAdBARAFIABBADoAaAJAAkAgBEHAAEkNACAAIAApAyAgBEEGdiICrXw3AyAgACADIAIQBQJAIARBP3EiAg0AIAIhBAwCCyAIIAMgBEHA////B3FqIAL8CgAAIAIhBAwBCyAERQ0AIAggAyAE/AoAAAsgACAEOgBoIAdCADcDuAIgB0IANwOwAiAHQgA3A6gCIAdCADcDoAIgB0IANwOYAiAHQgA3A5ACIAdCADcDiAIgB0IANwOAAiAAIAdBgAJqQcAAEF0gAEEAKQPwtkA3AxggAEEAKQPotkA3AxAgAEEAKQPgtkA3AwggAEEAKQPYtkA3AwAgAEEoakEAQcEA/AsAIABCATcDICAAIAdBgAFqQQEQBSAAQSA6AGggCCAHKQOYAjcAGCAIIAcpA5ACNwAQIAggBykDiAI3AAggCCAHKQOAAjcAACAAIAUgBhBdIAdBwAJqJAAPC0GEu8AAQc0AQay7wAAQ2AIAC7QFAQl/AkAgASgCpAIiAiABKAKIAkYNACAAQQI6AG4gAEGDCDsBACABEHkPCyABKAKMAiIDIAEoApACIgQoAiwRAgAhBSAAIAEpA/ABNwMoIAAgASkD6AE3AyAgACABKQPgATcDGCAAIAEpA9gBNwMQIAAgASkD0AE3AwggACABKQPIATcDACAAIAEpAPMENwA1IAAgASkA+wQ3AD0gACABKQCDBTcARSAAIAEpAIsFNwBNIAAgASkAkwU3AFUgACABKQCbBTcAXSAAIAEpAKMFNwBlIAAgAS0AqwU6AG0gASgCACEGIAEoAgQhByABKAIMIQggASgCECEJIAEtABgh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IQEgA0EcaiAFIARBAWoiBGogAiAEaxC+AQJAAkAgAygCHCIEQX9HDQAgAEL/////n4CAgIB/NwIADAELIAMoAiAhAgJAIAMoAiRBCEcNACADQRxqIAEgBxBgIAMpABwgAikAAFINACADQQA2AnggAyAHNgJ0IAMgATYCcCADQRxqIANB8ABqEA4CQAJAIAMoAhxBf0cNACADIAMoAiAiBTYCcCAAQQRqIANB8ABqEKcCIAUQkAIgAEF/NgIADAELIAAgA0EcakHUAPwKAAALAkAgBEUNACACIARBARCpAwsgBkUNAyABIAZBARCpAwwDCyAAQv////+vgICAgH83AgAgBEUNACACIARBARCpAwsgBkUNASABIAZBARCpAwwBCyAAQv////+fgICAgH83AgALIANBgAFqJAALwwQBCH8jAEHAAGsiAiQAAkACQAJAAkAgASgCACIDKAIUIgQgAygCECIFTw0AIANBDGohBiADKAIMIQcDQCAHIARqLQAAIghBd2oiCUEXSw0CQQEgCXRBk4CABHFFDQIgAyAEQQFqIgQ2AhQgBSAERw0ACwsgAkEDNgI0IAJBKGogA0EMahC2AiAAIAJBNGogAigCKCACKAIsEN0CNgIEDAELAkAgCEH9AEcNAEEAIQkgAEEAOgABDAILAkACQAJAIAEtAAQNACAIQSxHDQFBASEJIAMgBEEBaiIENgIUAkAgBCAFTw0AA0AgByAEai0AACIBQXdqIghBGUsNBAJAQQEgCHRBk4CABHENACAIQRlHDQUgAEEBOgABQQAhCQwHCyADIARBAWoiBDYCFCAFIARHDQALCyACQQU2AjQgAkEQaiAGELYCIAAgAkE0aiACKAIQIAIoAhQQ3QI2AgQMBAtBACEJIAFBADoABAJAIAhBIkYNACACQRE2AjQgAiAGELYCIAAgAkE0aiACKAIAIAIoAgQQ3QI2AgQMAwsgAEEBOgABDAMLIAJBCDYCNCACQSBqIAYQtgIgACACQTRqIAIoAiAgAigCJBDdAjYCBAwBCwJAIAFB/QBGDQAgAkERNgI0IAJBCGogBhC2AiAAIAJBNGogAigCCCACKAIMEN0CNgIEDAELIAJBFTYCNCACQRhqIAYQtgIgACACQTRqIAIoAhggAigCHBDdAjYCBAtBASEJCyAAIAk6AAAgAkHAAGokAAvVBAILfwJ+IwBB0ABrIgckACAHIAEpAvgDNwMYIAcgASkC8AM3AxAgByABKQLoAzcDCCAHIAEpAuADNwMAIAcgAyAEEHsgByAFIAYQeyAHQQA6AD8gByAGrSISQgOGPAAwIAcgEkIFiDwAMSAHQQA7AD0gByASQg2IPAAyIAcgBK0iE0IdiDwAPCAHIBJCFYg8ADMgByATQhWIPAA7IAcgEkIdiDwANCAHIBNCDYg8ADogB0EAOgA1IAcgE0IFiDwAOSAHIBNCA4Y8ADggB0EAOwA2IAcgB0EwahCUAiAHIAcpAxg3A0ggByAHKQMQNwNAIAcgBykDCDcDOCAHIAcpAwA3AzAgB0EgaiAHQTBqEIcDIActAC8hASAHLQAuIQQgBy0ALSEGIActACwhAyAHLQArIQUgBy0AKiEIIActACkhCSAHLQAoIQogBy0AJyELIActACYhDCAHLQAlIQ0gBy0AJCEOIActACMhDyAHLQAiIRAgBy0AISERIAAgBy0AICACLQAPczoADyAAIBEgAi0ADnM6AA4gACAQIAItAA1zOgANIAAgDyACLQAMczoADCAAIA4gAi0AC3M6AAsgACANIAItAApzOgAKIAAgDCACLQAJczoACSAAIAsgAi0ACHM6AAggACAKIAItAAdzOgAHIAAgCSACLQAGczoABiAAIAggAi0ABXM6AAUgACAFIAItAARzOgAEIAAgAyACLQADczoAAyAAIAYgAi0AAnM6AAIgACAEIAItAAFzOgABIAAgASACLQAAczoAACAHQdAAaiQAC6YEAQd/IwBBEGsiAyQAAkACQAJAIAIoAgQiBEUNACAAIAIoAgAgBCABKAIMEQYADQELAkAgAigCDCIFDQBBACECDAILIAIoAggiBCAFQQxsaiEGA0ACQAJAAkACQAJAAkACQAJAIAQvAQAOAwABAgALIAQoAgQiAkHBAEkNAiABQQxqKAIAIQUDQCAAQbj8wwBBwAAgBREGAA0JIAJBQGoiAkHAAEsNAAwGCwsgBC8BAiECIANBADoADCADQQA2AgggAg0CQQEhBQwDCyAAIAQoAgQgBCgCCCABQQxqKAIAEQYARQ0EDAYLIAINAgwDCyACQfb/F2ogAkGc/x9qcSACQZj4N2ogAkHwsR9qcXNBEXZBAWohBQsgA0EIaiAFQX9qIgdqIgggAiACQQpuIglBCmxrQTByOgAAAkAgB0UNACAIQX9qIAlBCnBBMHI6AAAgBUECRg0AIAhBfmogAkHkAG5BCnBBMHI6AAAgBUEDRg0AIAhBfWogAkHoB25BCnBBMHI6AAAgBUEERg0AIAhBfGogAkGQzgBuQTByOgAAIAVBBUYNACAIQXtqQTA6AAAgBUEGRg0AIAhBempBMDoAACAFQQdGDQAgCEF5akEwOgAACyAAIANBCGogBSABQQxqKAIAEQYARQ0BDAMLIABBuPzDACACIAFBDGooAgARBgANAgsgBEEMaiIEIAZHDQALQQAhAgwBC0EBIQILIANBEGokACACC/UEAgZ/AX4jAEHAA2siASQAIAFB0AJqQZipwABBIRAyAkACQAJAIAEoAtACIgJBf0YNACABIAEpANUCNwDFASABIAEpAN0CNwDNASABIAEpAOUCNwDVASABIAEoAOwCNgDcASABIAEtANQCOgDEASABIAI2AsABIAFB0AJqIAFBwAFqEKgCIAFB4AFqIAFB0AJqQbmpwABBGhCCAiABKALgASICQX9HDQELIABBfzYCACAAQQA6AAQMAQsgAS0A5AEhAyABQThqQQVqIAFB4AFqQQVqQesA/AoAACABIAM6ADwgASACNgI4IAFBIGogAUE4ahBWAkAgASgCICIDQX9HDQAgAEF/NgIAIABBAToABAJAIAJFDQAgASgCPCACQQEQqQMLAkAgASgCRCIARQ0AIAEoAkggAEEBdEEBEKkDCyABKAJYIQICQCABKAJcIgAoAgAiA0UNACACIAMRAQALIAAoAgQiA0UNASACIAMgACgCCBCpAwwBCyABIAEpACUiBzcDCCABIAEpAC03AxAgASABKAA0NgAXIAEgBz4CqAEgASABKAALNgCrASABIAEpAA83A7ABIAEgASgAFzYCuAEgAS0AJCEEAkAgAkUNACABKAI8IAJBARCpAwsCQCABKAJEIgJFDQAgASgCSCACQQF0QQEQqQMLIAEoAlghBQJAIAEoAlwiAigCACIGRQ0AIAUgBhEBAAsCQCACKAIEIgZFDQAgBSAGIAIoAggQqQMLIAAgBDoABCAAIAM2AgAgACABKAKoATYABSAAIAEoAKsBNgAIIAAgASkDsAE3AgwgACABKAK4ATYCFAsgAUHAA2okAAuXBQECfyMAQSBrIgMkAAJAAkACQCAAKAIIIgQgACgCBE8NACAAIARBAWo2AgggAyAAKAIAIARqLQAAOgANDAELIANBBDYCFCADQQxqIAAgA0EUahDEAiADLQAMQQFHDQAgAygCECECDAELAkACQAJAAkACQAJAAkACQAJAAkACQCADLQANQV5qDlQCAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAABQAAAAYAAAAAAAAABwAAAAgACQEACyADQQw2AhQgACADQRRqENcCIQIMCgsgACABIAIQJCECDAkLAkAgAigCCCIAIAIoAgBHDQAgAhCpAgsgAigCBCAAakEiOgAAIAIgAEEBajYCCAwHCwJAIAIoAggiACACKAIARw0AIAIQqQILIAIoAgQgAGpB3AA6AAAgAiAAQQFqNgIIDAYLAkAgAigCCCIAIAIoAgBHDQAgAhCpAgsgAigCBCAAakEvOgAAIAIgAEEBajYCCAwFCwJAIAIoAggiACACKAIARw0AIAIQqQILIAIoAgQgAGpBCDoAACACIABBAWo2AggMBAsCQCACKAIIIgAgAigCAEcNACACEKkCCyACKAIEIABqQQw6AAAgAiAAQQFqNgIIDAMLAkAgAigCCCIAIAIoAgBHDQAgAhCpAgsgAigCBCAAakEKOgAAIAIgAEEBajYCCAwCCwJAIAIoAggiACACKAIARw0AIAIQqQILIAIoAgQgAGpBDToAACACIABBAWo2AggMAQsCQCACKAIIIgAgAigCAEcNACACEKkCCyACKAIEIABqQQk6AAAgAiAAQQFqNgIIC0EAIQILIANBIGokACACC64EAQZ/IwBBEGsiAyQAAkACQAJAAkACQANAIAEoAgghBCABQQEQWCABKAIIIgUgASgCBCIGRg0BIAUgBk8NAgJAIAEoAgAiByAFai0AACIIQdwARg0AAkAgCEEiRg0AIAEgBUEBajYCCCADQRA2AgQgACABIANBBGoQxgIMBgsCQAJAIAIoAggiCEUNACAFIARPDQEgBCAFIAZB5LvCABC4AQALIAUgBEkNByAAQQA2AgAgACAFIARrNgIIIAAgByAEajYCBCABIAVBAWo2AggMBgsCQAJAAkAgBSAEayIGIAIoAgAgCGtNDQAgAiAIIAZBAUEBEPsBIAIoAgghCAwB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QRBqEJQCCyADQSBqJAALxwMCA38NfiAAIAEoAANBAnZB////H3EgACgCKGqtIgYgACgCFCIDrSIHfiABKAAAQf///x9xIAAoAiRqrSIIIAAoAhgiBK0iCX58IAEoAAZBBHZB////H3EgACgCLGqtIgogADUCECILfnwgASgACUEGdiAAKAIwaq0iDCAAKAIgIgVBBWytIg1+fCAAKAI0QQBBgICACCACG2ogASgADEEIdmqtIg4gACgCHCIBQQVsrSIPfnwgBiALfiAIIAd+fCAKIA1+fCAMIA9+fCAOIARBBWytIhB+fCAGIA1+IAggC358IAogD358IAwgEH58IA4gA0EFbK1+fCIPQhqIQv////8Pg3wiEEIaiEL/////D4N8IhGnQf///x9xNgIsIAAgBiAJfiAIIAGtIhJ+fCAKIAd+fCAMIAt+fCAOIA1+fCARQhqIQv////8Pg3wiDadB////H3E2AjAgACAGIBJ+IAggBa1+fCAKIAl+fCAMIAd+fCAOIAt+fCANQhqIQv////8Pg3wiBqdB////H3E2AjQgACAGQhqIp0EFbCAPp0H///8fcWoiAUH///8fcTYCJCAAIAFBGnYgEKdB////H3FqNgIoC+UDAgF/GH4gATEACCEDIAExAAchBCABMQAJIQUgATEACyEGIAExAAohByABMQAVIQggATEAFCEJIAExABYhCiABMQAYIQsgATEAFyEMIAExABkhDSABMQAbIQ4gATEAGiEPIAExAAYhECABMQAFIREgATEABCESIAExAA8hEyABMQAOIRQgATEADSEVIAExAAwhFiABMQAfIRcgATEAHiEYIAExAB0hGSABMQAcIRogASgAACECIAAgASgAECIBQf///w9xNgIUIAAgAkH///8fcTYCACAAIBlCAoYgGkIGiIQgGEIKhoQgF0IShkKAgPAPg4Q+AiQgACAVQgKGIBZCBoiEIBRCCoaEIBNCEoaEPgIQIAAgEkIGhiACQRp2rYQgEUIOhoQgEEIWhkKAgIAOg4Q+AgQgACAOQgyGIA9CBIaEIA1CBIiEIBpCFIaEp0H///8fcTYCICAAIAtCDYYgDEIFhoQgCkIDiIQgDUIVhoSnQf///w9xNgIcIAAgCEIPhiAJQgeGhCABQRl2rYQgCkIXhoSnQf///x9xNgIYIAAgBkILhiAHQgOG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8P///wFqrXwiEadB////D3E2AiQgACARQhmIQhN+IBRC////H4N8IhFCGoggFUL///8Pg3w+AgQgACARp0H///8fcTYCAAuZAwECfwJAAkACQAJAIAJBB2oiAyABTw0AIAJBD2oiBCABTw0CIAAgBEECdGogACADQQJ0aigCADYCACACQQZqIgMgAU8NACACQQ5qIgQgAU8NAiAAIARBAnRqIAAgA0ECdGooAgA2AgAgAkEFaiIDIAFPDQAgAkENaiIEIAFPDQIgACAEQQJ0aiAAIANBAnRqKAIANgIAIAJBBGoiAyABTw0AIAJBDGoiBCABTw0CIAAgBEECdGogACADQQJ0aigCADYCACACQQNqIgMgAU8NACACQQtqIgQgAU8NAiAAIARBAnRqIAAgA0ECdGooAgA2AgAgAkECaiIDIAFPDQAgAkEKaiIEIAFPDQIgACAEQQJ0aiAAIANBAnRqKAIANgIAIAJBAWoiAyABTw0AIAJBCWoiBCABTw0CIAAgBEECdGogACADQQJ0aigCADYCACACIAFJDQEgAiEDCyADIAFBlLzAABC4AgALIAJBCGoiBCABSQ0BCyAEIAFBpLzAABC4AgALIAAgBEECdGogACACQQJ0aigCADYCAAvBAwEGfyMAQSBrIgIkAAJAAkACQAJAAkAgASgCFCIDIAEoAhAiBE8NACABQQxqIQUgASgCDCEGA0AgBiADai0AAEF3aiIHQRlLDQICQEEBIAd0QZOAgARxDQAgB0EZRw0DIAFBADYCCCABIANBAWo2AhQgAkEQaiAFIAEQTiACKAIUIQEgAigCECIHQQJHDQQgAEF/NgIAIAAgATYCBAwFCyABIANBAWoiAzYCFCAEIANHDQALCyACQQU2AhAgAkEIaiABQQxqELYCIAJBEGogAigCCCACKAIMEN0CIQMgAEF/NgIAIAAgAzYCBAwCCyABIAJBH2pB4KjAABAvIAEQuwIhAyAAQX82AgAgACADNgIEDAELIAIoAhghAwJAAkACQCAHQQFHDQBBACEGAkAgA0EASA0AAkAgAw0AQQEhBwwECxDZA0EBIQYgA0EBELUDIgcNAgsgBiADEIMDAAtBACEGIANBAEgNAwJAIAMNAEEBIQcMAgsQ2QNBASEGIANBARC1AyIHRQ0DCyADRQ0AIAcgASAD/AoAAAsgACADNgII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HyAELQAIRQ0BIABBfzYCACAAQQE6AAQMBAsgAEF/NgIAIABBAjoABAwECwJAIAEoAqQCIAEoAogCRg0AIABBfzYCACAAQQI6AAQMAwsgBCgCDCECIAEoAgAhAyABQX82AgAgA0F/Rg0BIAEtAAQhBSAEQfgAakEFciABQQVqQeMF/AoAACAEIAU6AHwgBCADNgJ4IARBCGogBEH4AGoQzgMCQCAELQB2IgFBAkcNACAAQX82AgAgAEEBOgAEDAMLIAQtAAghAyAAQSFqIARBCGpBAXJB7QD8CgAAIAQtAHchBSAAQgA3AxAgACACIAYgAiAGSRs2AgggACAHNgIEIAAgBjYCACAAQgA3AxggACAFOgCPASAAIAE6AI4BIAAgAzoAIAwDCyAFIAYQgwMACyAAQX82AgAgAEECOgAECyAHIAZBARCpAwsgBEHgBmokAAvqAwECfyMAQcACayIDJAAgAi0AACECENkDAkACQAJAAkACQAJAAkACQAJAIAIOBAABAgMAC0HwAEEIELUDIgJFDQQgAkEoakEAQcEA/AsAIAJCADcDICACQQApA/C2QDcDGCACQQApA+i2QDcDECACQQApA+C2QDcDCCACQQApA9i2QDcDAEHQuMAAIQQMAwtB4AFBEBC1AyICRQ0EIAJB0ABqQQBBgQH8CwAgAkIANwNIIAJCADcDQCACQQApA8i3QDcDOCACQQApA8C3QDcDMCACQQApA7i3QDcDKCACQQApA7C3QDcDICACQQApA6i3QDcDGCACQQApA6C3QDcDECACQQApA5i3QDcDCCACQQApA5C3QDcDAEH8uMAAIQQMAgtB8ABBCBC1AyICRQ0EIANB0AFqQQFBAEEBQQBBAEEgEKMBIANB+AFqQQBBwQD8CwAgAiADQdABakHwAPwKAABBqLnAACEEDAELQdABQQgQtQMiAkUNBCADQQFBAEEBQQBBAEHAABCeASADQcgAakEAQYEB/AsAIAIgA0HQAfwKAABB1LnAACEECyAAIAQ2AgQgACACNgIAIANBwAJqJAAPC0EIQfAAEMQDAAtBEEHgARDEAwALQQhB8AAQxAMAC0EIQdABEMQDAAuoAwEFfyMAQcADayIDJAAgAyABKQJINwPwASADIAEpAkA3A+gBIAMgASkCODcD4AEgAyABKQIwNwPYASADIAEpAig3A9ABIAMgASkCUDcD+AEgAyABKQJYNwOAAiADIAEpAmA3A4gCIAMgASkCaDcDkAIgAyABKQJwNwOYAiADIAEpAiA3A8gBIAMgASkCGDcDwAEgAyABKQIQNwO4ASADIAEpAgg3A7ABIAMgASkCADcDqAECQCACQX9qIgFFDQAgA0GgAmpB0ABqIQQgA0GgAmpBKGohBSADQQhqQdAAaiECIANBCGpBKGohBiADQQhqQfgAaiEHA0AgA0EIaiADQagBahATIANBoAJqIANBCGogBxAqIAUgBiACECogBCACIAcQKiADQagBaiADQaACakH4APwKAAAgAUF/aiIBDQALCyADQaACaiADQagBahATIAAgA0GgAmogA0GgAmpB+ABqIgEQKiAAQShqIANBoAJqQShqIgIgA0GgAmpB0ABqIgcQKiAAQdAAaiAHIAEQKiAAQfgAaiADQaACaiACECogA0HAA2okAAuFAwEGfyMAQRBrIgMkAAJAAkACQAJAAkACQAJAIAJBAXFFDQAgAkEBdiEEDAELIAEtAAAiBEUNAUEAIQUgASEGQQAhBwNAIAZBAWohBgJAAkAgBMBBf0oNAAJAIARB/wFxQYABRw0AIAUgBi8AACIEaiEFIAYgBGpBAmohBgwCCyAGIARBA3FBCHgiCEEFdEGAgICABHEgCEEHdHJBHXZqIARBAXZBAnFqIARBAnZBAnFqIQYgBUUgB3IhBwwBCyAGIARB/wFxIgRqIQYgBSAEaiEFCyAGLQAAIgQNAAtBACEEIAcgBUEQSXENAEEAIQcgBUEBdCIEQQBIDQQLIAQNAQtBASEGQQAhBAwBCxDZA0EBIQcgBEEBELUDIgZFDQELIANBADYCCCADIAY2AgQgAyAENgIAIANB0OzDACABIAIQaUUNAUH47MMAQdYAIANBD2pB6OzDAEHQ7cMAEK0CAAsgByAEEIMDAAsgACADKAIINgIIIAAgAykCADcCACADQRBqJAAL/AIBBH8CQAJAAkACQAJAAkACQAJAIAcgCFgNACAHIAh9IAhYDQQCQCAHIAZ9IAZYDQAgByAGQgGGfSAIQgGGWg0ECyAGIAhYDQcgByAGIAh9Igh9IAhWDQcgAyACSw0FIAEgA2ohCUEAIQogASELA0AgAyAKRg0CIApBAWohCiALQX9qIgsgA2oiDC0AAEE5Rg0ACyAMIAwtAABBAWo6AAAgCkF/aiIKRQ0CIAxBAWpBMCAK/AsADAILIABBADYCAA8LAkACQCADDQBBMSEKDAELIAFBMToAAEEwIQogA0F/aiILRQ0AIAFBAWpBMCAL/AsACyAEQQFqwSIEIAXBTA0AIAMgAk8NACAJIAo6AAAgA0EBaiEDCyADIAJNDQNBACADIAJBgKLEABC4AQALIAMgAk0NAkEAIAMgAkGgosQAELgBAAsgAEEANgIADwtBACADIAJBkKLEABC4AQALIAAgBDsBCCAAIAM2AgQgACABNgIADwsgAEEANgIAC84CAg1/AX4gACABKAIsIAEoAigiAkEadmoiA0EadiABKAIwaiIEQRp2IAEoAjRqIgVBGnZBBWwgASgCJGoiBkH///8fcSIHQQVqIghBGnYgBkEadiACQf///x9xaiIGaiICQRp2IANB////H3EiCWoiCkEadiAEQf///x9xIgRqIgtBGnYgBUH///8fcWoiDEGAgIBgaiINQR92QX9qIg5B////H3EiAyACcSANQR91IgIgBnFyIgZBGnQgAiAHcSADIAhxcnIiByABKAIAaiIINgAAIAAgBkEGdiADIApxIAIgCXFyIgZBFHRyrSABNQIEfCAIIAdJrXwiDz4ABCAAIAZBDHYgAyALcSACIARxciIDQQ50cq0gATUCCHwgD0IgiHwiDz4ACCAAIANBEnYgDiAMcSACIAVxckEIdHKtIAE1Agx8IA9CIIh8PgAMC4kDAQR/IAAoAgwhAgJAAkACQAJAIAFBgAJJDQAgACgCGCEDAkACQAJAIAIgAEcNACAAQRRBECAAKAIUIgIbaigCACIBDQFBACECDAILIAAoAggiASACNgIMIAIgATYCCAwBCyAAQRRqIABBEGogAhshBANAIAQhBSABIgJBFGogAkEQaiACKAIUIgEbIQQgAkEUQRAgARtqKAIAIgENAAsgBUEANgIACyADRQ0CAkACQCAAIAAoAhxBAnRB4KfEAGoiASgCAEYNACADKAIQIABGDQEgAyACNgIUIAINAwwECyABIAI2AgAgAkUNBAwCCyADIAI2AhAgAg0BDAILAkAgAiAAKAIIIgRGDQAgBCACNgIMIAIgBDYCCA8LQQBBACgC+KpEQX4gAUEDdndxNgL4qkQPCyACIAM2AhgCQCAAKAIQIgFFDQAgAiABNgIQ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AiADIAQQWgwBCyAAIAogCpogAhs5AwggAEEANgIACyAFQRBqJAALjAMBBH8jAEGQAWsiAyQAIAAgACkDQCAALQDIASIErXw3A0AgA0IANwOAASADQgA3A3ggA0IANwNwIANCADcDaCADQgA3A2AgA0IANwNYIANCADcDUCADQgA3A0ggAEHIAGohBQJAIARBgAFGDQBBgAEgBGsiBkUNACAFIARqQQAgBvwLAAsgAEEAOgDIASAAIAVCACADQcgAahCrAiADIAMpA4ABNwNAIAMgAykDeDcDOCADIAMpA3A3AzAgAyADKQNoNwMoIAMgAykDYDcDICADIAMpA1g3AxggAyADKQNQNwMQIAMgAykDSDcDCCADQcgAakEBQQBBAUEAQQBBwAAQngEgACADQcgAakHIAPwKAAAgAEEAOgDIAQJAIAJBP0sNAEEAQcAAIAJB4LfAABC4AQALIAEgAykDQDcAOCABIAMpAzg3ADAgASADKQMwNwAoIAEgAykDKDcAICABIAMpAyA3ABggASADKQMYNwAQIAEgAykDEDcACCABIAMpAwg3AAAgA0GQAWokAAuOAwEHfyMAQeABayICJAAgACgCGCIDIAAoAhwiBCgCFCIFEQIAIQYgAkEAQcAB/AsAAkACQCAGQcEATw0AIAMgAEHhAGogBiABQSBBAyACQcAAIAJBwABqIgdBwAAgAkGAAWoiCEHAACAEKAIoERIAIAAgAikAODcAmQEgACACKQAwNwCRASAAIAIpACg3AIkBIAAgAikAIDcAgQEgACACKQAYNwB5IAAgAikAEDcAcSAAIAIpAAg3AGkgACACKQAANwBhIAMgBRECACEBIAMgBCgCGBEBACABQcEATw0BIAMgAEEhaiIFIAEgBCgCHCIEEQUAIAMgByAGIAQRBQAgACgCGCAFQcAAIAAoAhwoAiARBQAgAiAIKQAYNwPYASACIAgpABA3A9ABIAIgCCkACDcDyAEgAiAIKQAANwPAASAAKAIAIAJBwAFqIAAoAgQoAhARAwAgAEEBOgAQIABCADcDCCACQeABaiQADwtBACAGQcAAQfCywAAQuAEAC0EAIAFBwABB0LPAABC4AQALgAMBAX8jAEHQAWsiDCQAIAxCADcDOCAMQgA3AzAgDEIANwMoIAxCADcDICAMQgA3AxggDEIANwMQIAxCADcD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JAACQAJAIAAoAgAiACgCDA0AIAAgARCzASEADAELIAJBA61CIIYiAyAAQRBqrYQ3AxggAiADIABBDGqthDcDECACQdoArUIghiAArYQ3AwggASgCACABKAIEQY6BwAAgAkEIahBpIQALIAJBIGokACAAC4cBAAJAAkAgA0EATg0AQQEhAUEEIQJBACEDDAELAkACQAJAAkAgAUUNACACIAFBASADEJMDIQEMAQsCQCADDQBBASEBDAILENkDIANBARC1AyEBCyABDQBBASEBIABBATYCBAwBCyAAIAE2AgRBACEBC0EIIQILIAAgAmogAzYCACAAIAE2AgALbgEGfiAAIANC/////w+DIgUgAUL/////D4MiBn4iByADQiCIIgggBn4iBiAFIAFCIIgiCX58IgVCIIZ8Igo3AwAgACAIIAl+IAUgBlStQiCGIAVCIIiEfCAKIAdUrXwgBCABfiADIAJ+fHw3AwgLjAEBBH8CQAJAAkAgACgCAA4CAAECCyAAKAIIIgFFDQEgACgCBCABQQEQqQMMAQsgAC0ABEEDRw0AIAAoAggiASgCACECAkAgAUEEaigCACIDKAIAIgRFDQAgAiAEEQEACwJAIAMoAgQiBEUNACACIAQgAygCCBCpAwsgAUEMQQQQqQMLIABBFEEEEKkDC4oBAQJ/IwBBwABrIgMkAEEAIQQCQAJAIAItAAANABDZA0HAAEEBELUDIgRFDQEgBEIANwAAIARCADcACCAEQgA3ABAgBEIANwAYIARCADcAICAEQgA3ACggBEIANwAwIARCADcAOAsgAEGQuMAANgIEIAAgBDYCACADQcAAaiQADwtBAUHAABDEAwALjwECAn8BfiMAQSBrIgIkAAJAIAEoAgBBf0cNACABKAIMIQMgAkEANgIcIAJCgICAgBA3AhQgAkEUakGk6cMAIAMoAgAiAygCACADKAIEEGkaIAIgAigCHCIDNgIQIAIgAikCFCIENwMIIAEgAzYCCCABIAQ3AgALIABB5OvDADYCBCAAIAE2AgAgAkEgaiQAC3kBBH8CQAJAIAEoAhQiBSABKAIQIgZPDQAgASgCDCEHAkADQCAHIAVqLQAAIghBUGpB/wFxQQlLDQEgASAFQQFqIgU2AhQgBiAFRw0ADAILCyAIQSByQeUARg0BCyAAIAEgAiADIAQQwgEPCyAAIAEgAiADIAQQhgELfwEEfyMAQSBrIgIkACABKAAAIQMgASgABCEEIAEoAAghBSACIAAoAhwgASgADHM2AhwgAiAFIAAoAhhzNgIYIAIgBCAAKAIUczYCFCACIAMgACgCEHM2AhAgAiACQRBqIAAQFSAAIAIpAgg3AhggACACKQIANwIQIAJBIGokAAtyAQJ/IwBBEGsiAiQAIAAtAAAhA0EAIQADQCACQQ5qIABqQQFqIANBD3FBuKLEAGotAAA6AAAgAEF/aiEAIANBBHZBD3EiAw0ACyABQQFBtqLEAEECIAJBDmogAGpBAmpBACAAaxBQIQAgAkEQaiQAIAALcgECfyMAQRBrIgIkACAALQAAIQNBACEAA0AgAkEOaiAAakEBaiADQQ9xQeTzwwBqLQAAOgAAIABBf2ohACADQQR2QQ9xIgMNAAsgAUEBQbaixABBAiACQQ5qIABqQQJqQQAgAGsQUCEAIAJBEGokACAAC24CAn8CfgJAAkAgAw0AQQAhAgwBCyACrSEGQQAhAgNAIAAgAiABNQIAIAZ+IgenaiIEIAAoAgBqIgU2AgAgB0IgiCAEIAJJrXwgBSAESa18pyECIAFBBGohASAAQQRqIQAgA0F/aiIDDQALCyACC3UBA38jAEEQayIEJABB/wEhBQJAIANFDQADQCADRQ0BIARBCGogAiADQYCABCADQYCABEkbIgYQ7gIgAyAGayEDIAIgBmohAiAEKAIIRQ0AC0EHIQUgBCgCDCIDQYQISQ0AIAMQAAsgACAFOgAAIARBEGokAAuGAQEDfyMAQRBrIgEkAAJAIAAoAgAiAigCBCIDQQFxRQ0AIAIoAgAhAiABIANBAXY2AgQgASACNgIAIAFBvOnDACAAKAIEIAAoAggiAC0ACCAALQAJEN0BAAsgAUF/NgIAIAEgADYCDCABQdjpwwAgACgCBCAAKAIIIgAtAAggAC0ACRDdAQALhgEAIABBADYCNCAAQgA3AiwgAEIANwIkIAAgASkAGDcCCCAAIAEpABA3AgAgACABKAAAQf///x9xNgIQIAAgASgADEEIdkH//z9xNgIgIAAgASgACUEGdkH//8AfcTYCHCAAIAEoAAZBBHZB/4H/H3E2AhggACABKAADQQJ2QYP+/x9xNgIUC38BAX8gAi0AACEDENkDQSBBARC1AyECAkACQAJAIANBAUcNAAJAIAJFDQBBoLrAACEDDAILQQFBIBDEAwALIAJFDQFBgLrAACEDCyACQgA3ABggAkIANwAQIAJCADcACCACQgA3AAAgACADNgIEIAAgAjYCAA8LQQFBIBDEAwALgAEAAkACQAJAAkAgAUF6ag4FAQICAgACCyAAKQAAQsPQhZuErZio7wCFIABBCGozAABC7PIBhYRQRQ0BQf8BIQBBACEBDAILIAAoAABBwYrNugRzIABBBGovAABBw5oBc3INAEH/ASEAQQEhAQwBC0EAIQBBBiEBCyABQQh0IAByC2sBAn8jAEEQayICJAAgACgCACEDQQAhAANAIAJBCGogAGpBB2ogA0EPcS0A5PNDOgAAIABBf2ohACADQQR2IgMNAAsgAUEBQbaixABBAiACQQhqIABqQQhqQQAgAGsQUCEAIAJBEGokACAAC2sBAn8jAEEQayICJAAgACgCACEDQQAhAANAIAJBCGogAGpBB2ogA0EPcS0AuKJEOgAAIABBf2ohACADQQR2IgMNAAsgAUEBQbaixABBAiACQQhqIABqQQhqQQAgAGsQUCEAIAJBEGokACAAC20BAn8jAEEQayICJAAgACgCCCEDIAAoAgQhACACQQRqIAEQ8QICQCADRQ0AA0AgAiAANgIMIAJBBGogAkEMakHIpcAAENIBGiAAQQFqIQAgA0F/aiIDDQALCyACQQRqEOkCIQAgAkEQaiQAIAALbQECfyMAQRBrIgIkACAAKAIIIQMgACgCBCEAIAJBBGogARDxAgJAIANFDQADQCACIAA2AgwgAkEEaiACQQxqQfCvwgAQ0gEaIABBAWohACADQX9qIgMNAAsLIAJBBGoQ6QIhACACQRBqJAAgAAttAQF/IwBBMGsiAyQAIAMgAjYCDCADIAE2AgggAyAAKQMINwMYIAMgACkDADcDECADQdgArUIghiADQQhqrYQ3AyggA0HZAK1CIIYgA0EQaq2ENwMgQdWDwAAgA0EgahCIAiEAIANBMGokACAAC20BAX8jAEEwayIDJAAgAyACNgIMIAMgATYCCCADIAApAwg3AxggAyAAKQMANwMQIANB2ACtQiCGIANBCGqthDcDKCADQdkArUIghiADQRBqrYQ3AyBBtoPAACADQSBqEIgCIQAgA0EwaiQAIAALbQEDfyMAQRBrIgEkACAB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ACAAIAIRAQALIAEoAgQiAkUNACAAIAIgASgCCBCpAwsLLwACQCADaUEBRw0AIAFBgICAgHggA2tLDQAgACABIAMgAhCTAyIDRQ0AIAMPCwALPwAgAEEAKQPwtkA3AxggAEEAKQPotkA3AxAgAEEAKQPgtkA3AwggAEEAKQPYtkA3AwAgAEEgakEAQckA/AsACzkBAX9BASEBAkAgAC0ABA0AIAAoAgAiASgCAEG39cMAQQEgASgCBCgCDBEGACEBCyAAIAE6AAQgAQsxAQF/AkAgASgCACICRQ0AIAAgAhEBAAsCQCABKAIEIgJFDQAgACACIAEoAggQqQMLCywBAX8gAEEYaiAAIAAtAG5BAXEiARsoAgAgAEEcQQQgARtqKAIAKAIcEQEACywBAX8gACAAQRhqIAAtAG5BAXEiARsoAgAgAEEEQRwgARtqKAIAKAIcEQEACzEBAX8CQCABKAIAIgJFDQAgACACEQEACwJAIAEoAgQiAkUNACAAIAIgASgCCBCpAwsLNAAgASACEAFBACgCpKdEIQJBACgCqKdEIQFBAEIANwKkp0QgACABNgIEIAAgAkEBRjYCAAstAgF/AX4jAEEQayIBJAAgACkCACECIAEgADYCDCABIAI3AgQgAUEEahDTAwALLAAgASABLQAAQfgBcToAACABIAEtAB9BP3FBwAByOgAfIABB4L/AACABEEsLMgEBfyABKAIAQcf/wwBBASABKAIEKAIMEQYAIQIgAEEAOgAFIAAgAjoABCAAIAE2AgALKgAgACABKQAYNwAYIAAgASkAEDcAECAAIAEpAAg3AAggACABKQAANwAACyQBAX8jAEEQayICJAAgAiABNgIMIAIgADYCCCACQQhqENIDAAsoACABKAIAIAAtAABBAnQiACgCzKREIAAoAqSjRCABKAIEKAIMEQYACyMAAkAgAC0AAA0AIAFByKLEAEEFEFwPCyABQc2ixABBBBBcCxwAIAAoAgAiAEEEaigCACAAQQhqKAIAIAEQxwMLHAAgACABQS5GIAAtAARyOgAEIAAoAgAgARCPAwsfAQF/AkAgACgCACIBQQFIDQAgACgCBCABQQEQqQMLCx8AIAAoAgAgACgCBEEAKALMp0QiAEHmACAAGxEDAAALHQEBfwJAIAAoAgAiAUUNACAAKAIEIAFBARCpAwsLHQEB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IGJ5dGUgaW5kZXggwCcgaXMgb3V0IG9mIGJvdW5kcyBmb3Igc3RyaW5nIG9mIGxlbmd0aCDAAA9lbmQgYnl0ZSBpbmRleCDAJyBpcyBvdXQgb2YgYm91bmRzIGZvciBzdHJpbmcgb2YgbGVuZ3RoIMAAEnJhbmdlIHN0YXJ0IGluZGV4IMAiIG91dCBvZiByYW5nZSBmb3Igc2xpY2Ugb2YgbGVuZ3RoIMAAEHJhbmdlIGVuZCBpbmRleCDAIiBvdXQgb2YgcmFuZ2UgZm9yIHNsaWNlIG9mIGxlbmd0aCDAAAdzdHJpbmcgwAAPaW52YWxpZCBsZW5ndGggwAssIGV4cGVjdGVkIMAAD2ludmFsaWQgdmFsdWU6IMALLCBleHBlY3RlZCDAAA5pbnZhbGlkIHR5cGU6IMALLCBleHBlY3RlZCDAABBhc3NlcnRpb24gYGxlZnQgwBcgcmlnaHRgIGZhaWxlZAogIGxlZnQ6IMAJCiByaWdodDogwAAQYXNzZXJ0aW9uIGBsZWZ0IMAQIHJpZ2h0YCBmYWlsZWQ6IMAJCiAgbGVmdDogwAkKIHJpZ2h0OiDAAA9DYXBhY2l0eUVycm9yOiDAACppbnRlcm5hbCBlcnJvcjogZW50ZXJlZCB1bnJlYWNoYWJsZSBjb2RlOiDAABZzZXJpYWxpemF0aW9uIGZhaWxlZDogwADAAjogwAAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9yaW5nLTAuMTcuMTQvc3JjL2FyaXRobWV0aWMvbW9udGdvbWVyeS5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9iYXNlNjQtMC4yMi4xL3NyYy9lbmdpbmUvZ2VuZXJhbF9wdXJwb3NlL2RlY29kZV9zdWZmaXgucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZ3Jpc3UucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9hbGxvYy9zcmMvZm10LnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL3Nub3ctMC4xMC4wL3NyYy9yZXNvbHZlcnMvZGVmYXVsdC5ycwAvcnVzdGMvOGJhYjI2ZjRmNjhlMGUyNmYwYmI3OTYwYmUzMzRkNWI1MjBlYTQ1Mi9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZGl5X2Zsb2F0LnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL3Nub3ctMC4xMC4wL3NyYy9wYXJhbXMvcGF0dGVybnMucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2Yvc25vdy0wLjEwLjAvc3JjL3R5cGVzLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL2N1cnZlMjU1MTktZGFsZWstNC4xLjMvc3JjL2Vkd2FyZHMucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9zdGQvc3JjL3N5cy9zeW5jL3J3bG9jay9ub190aHJlYWRzLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL3NlcmRlX2pzb24tMS4wLjE1MS9zcmMvZXJyb3IucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9jb3JlL3NyYy9zbGljZS9tZW1jaHIucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2Yvc25vdy0wLjEwLjAvc3JjL2J1aWxkZXIucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2YvY3VydmUyNTUxOS1kYWxlay00LjEuMy9zcmMvc2NhbGFyLnJzAC9ydXN0Yy84YmFiMjZmNGY2OGUwZTI2ZjBiYjc5NjBiZTMzNGQ1YjUyMGVhNDUyL2xpYnJhcnkvY29yZS9zcmMvc3RyL3BhdHRlcm4ucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZHJhZ29uLnJzAC9ydXN0Yy84YmFiMjZmNGY2OGUwZTI2ZjBiYjc5NjBiZTMzNGQ1YjUyMGVhNDUyL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9iaWdudW0ucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2YvY2lwaGVyLTAuNC40L3NyYy9zdHJlYW0ucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9hbGxvYy9zcmMvc3RyaW5nLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL3dhc20tYmluZGdlbi0wLjIuMTI2L3NyYy9leHRlcm5yZWYucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2Yvc25vdy0wLjEwLjAvc3JjL2hhbmRzaGFrZXN0YXRlLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL3Nub3ctMC4xMC4wL3NyYy9zeW1tZXRyaWNzdGF0ZS5ycwAvcnVzdGMvOGJhYjI2ZjRmNjhlMGUyNmYwYmI3OTYwYmUzMzRkNWI1MjBlYTQ1Mi9saWJyYXJ5L2NvcmUvc3JjL3VuaWNvZGUvcHJpbnRhYmxlLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL2Jhc2U2NC0wLjIyLjEvc3JjL2VuZ2luZS9nZW5lcmFsX3B1cnBvc2UvZGVjb2RlLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL3NlcmRlX2pzb24tMS4wLjE1MS9zcmMvZGUucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9jb3JlL3NyYy9mbXQvbW9kLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL2Jhc2U2NC0wLjIyLjEvc3JjL2VuZ2luZS9nZW5lcmFsX3B1cnBvc2UvbW9kLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL2Jhc2U2NC0wLjIyLjEvc3JjL2VuZ2luZS9tb2QucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9hbGxvYy9zcmMvcmF3X3ZlYy9tb2QucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvbW9kLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL3NlcmRlX2pzb24tMS4wLjE1MS9zcmMvcmVhZC5ycwAvcnVzdC9kZXBzL2RsbWFsbG9jLTAuMi4xMy9zcmMvZGxtYWxsb2MucnMAY3J5cHRvLWNvcmUvc3JjL2xpYi5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9pdG9hLTEuMC4xOC9zcmMvbGliLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL2JsYWtlMi0wLjEwLjYvc3JjL2xpYi5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9ibGFrZTMtMS44LjUvc3JjL2xpYi5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9hZXMtMC44LjQvc3JjL3NvZnQvZml4c2xpY2UzMi5ycwAQZmxvYXRpbmcgcG9pbnQgYMABYAALY2hhcmFjdGVyIGDAAWAACWludGVnZXIgYMABYAAJYm9vbGVhbiBgwAFgAA9taXNzaW5nIGZpZWxkIGDAAWAAEWR1cGxpY2F0ZSBmaWVsZCBgwAFgAMABOgARc3RhcnQgYnl0ZSBpbmRleCDAJiBpcyBub3QgYSBjaGFyIGJvdW5kYXJ5OyBpdCBpcyBpbnNpZGUgwAggKGJ5dGVzIMALIG9mIHN0cmluZykAD2VuZCBieXRlIGluZGV4IMAmIGlzIG5vdCBhIGNoYXIgYm91bmRhcnk7IGl0IGlzIGluc2lkZSDACCAoYnl0ZXMgwAsgb2Ygc3RyaW5nKQAmY29weV9mcm9tX3NsaWNlOiBzb3VyY2Ugc2xpY2UgbGVuZ3RoICjAKykgZG9lcyBub3QgbWF0Y2ggZGVzdGluYXRpb24gc2xpY2UgbGVuZ3RoICjAASkAwAsgKG9zIGVycm9yIMABKQAAAAJBQkNERUZHSElKS0xNTk9QUVJTVFVWV1hZWmFiY2RlZmdoaWprbG1ub3BxcnN0dXZ3eHl6MDEyMzQ1Njc4OS1f////////////////////////////////////////////////////////////Pv//NDU2Nzg5Ojs8Pf////////8AAQIDBAUGBwgJCgsMDQ4PEBESExQVFhcYGf////8//xobHB0eHyAhIiMkJSYnKCkqKywtLi8wMTIz/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wAAAAAAAAAAAAAAAQAAAAUAAAAAAAAABAAAAAQAAAAGAAAAVmVjIGlzIHNpemVkIGNvbnNlcnZhdGl2ZWx5ANgSEAAbAAAA2QwQAGEAAAABAQAAGQAAAAcAAAAUAAAABAAAAAgAAABJbnZhbGlkIFVURjjZDBAAYQAAAH8AAAAkAAAAcHJvdGVjdHB1bGxwdXNoYnVuZGxlX3ZlcnNpb25wcm90b2NvbF9taW5wcm90b2NvbF9tYXhzZXJ2ZXJfcHVibGljX2tleWNsaWVudF9wcml2YXRlX2tleWNsaWVudF9wdWJsaWNfa2V5ZGV2aWNlX2lkZGV2aWNlX25hbWVyZXBvX2lkcGVybWlzc2lvbnNvZmZzZXRsZW5ndGhoYXNoc3RydWN0IFBlcm1pc3Npb25zIHdpdGggMyBlbGVtZW50cwAAANcTEAAiAAAAAAAAAAgAAAAEAAAACQAAAHN0cnVjdCBDbGllbnRCdW5kbGUgd2l0aCAxMCBlbGVtZW50cxQUEAAkAAAAAAAAAAAAAAABAAAACgAAAAAAAAAAAAAAAQAAAAsAAAAAAAAAAAAAAAEAAAAMAAAAAAAAAAAAAAABAAAADQAAAGZhbHNlAAAAcA4QABYAAAAmAQAAIQAAAE5vaXNlX0lLXzI1NTE5X0NoYUNoYVBvbHlfQkxBS0Uyc0tub3dsZWRnZSBTeW5jIHByb3RvY29sIHYxAHAOEAAWAAAA3gAAACkAAABpbnRlcm5hbCBlcnJvcjogZW50ZXJlZCB1bnJlYWNoYWJsZSBjb2RlvAsQAF4AAACiBAAAIgAAALwLEABeAAAAmAQAACYAAABoYW5kc2hha2UgdW5hdmFpbGFibGVoYW5kc2hha2UgYWxyZWFkeSBjb21wbGV0ZWRLU1lOQy1DTElFTlQtMWNsaWVudCBwdWJsaWMga2V5IGRvZXMgbm90IG1hdGNoIHByaXZhdGUga2V5dHJhbnNwb3J0IHVuYXZhaWxhYmxlW3JlZGFjdGVkXQAAAA4AAAAMAAAABAAAAA8AAAAAAAAABAAAAAQAAAAQAAAARnJvbVV0ZjhFcnJvcmJ5dGVzZXJyb3JpbnZhbGlkIE5vaXNlIHBhcmFtZXRlcnNOb2lzZSBvcGVyYXRpb24gZmFpbGVkaGFuZHNoYWtlIGlzIGluIHRoZSB3cm9uZyBzdGF0ZWludmFsaWQgZW5jcnlwdGVkIGZyYW1lZW5jcnlwdGVkIGZyYW1lIGlzIHRvbyBsYXJnZWludmFsaWQga2V5IGxlbmd0aGludmFsaWQgY2xpZW50IGJ1bmRsZXNlcmlhbGl6YXRpb24gZmFpbGVkYXR0ZW1wdGVkIHRvIHRha2Ugb3duZXJzaGlwIG9mIFJ1c3QgdmFsdWUgd2hpbGUgaXQgd2FzIGJvcnJvd2VkAAAAAAAAAAQAAAAEAAAAEQAAAAAAAAAEAAAABAAAABIAAABVdGY4RXJyb3J2YWxpZF91cF90b2Vycm9yX2xlbgAAABMAAAAMAAAABAAAABQAAAAVAAAAFgAAAAAAAAAAAAAAAQAAABcAAABhIERpc3BsYXkgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3IgdW5leHBlY3RlZGx5AHUJEABLAAAAcQsAAA4AAABFcnJvck5vbmVTb21lAAAAAAAAAAAAAAABAAAAGAAAAGNhbGxlZCBgUmVzdWx0Ojp1bndyYXAoKWAgb24gYW4gYEVycmAgdmFsdWUAKQoQAGMAAABrAQAALAAAACkKEABjAAAAcQEAABwAAAApChAAYwAAAIkBAABQAAAAKQoQAGMAAACWAQAAOAAAACkKEABjAAAAjAEAACgAAAApChAAYwAAAPMAAAAcAAAAKQoQAGMAAAAEAQAATAAAACkKEABjAAAAEAEAADgAAAApChAAYwAAAAYBAAAoAAAAKQoQAGMAAAA8AQAASwAAACkKEABjAAAAdQAAAD4AAABpbnRlcm5hbCBlcnJvcjogZW50ZXJlZCB1bnJlYWNoYWJsZSBjb2RlKQoQAGMAAAByAAAAHgAAACkKEABjAAAAfQAAAB4AAAApChAAYwAAAFoAAAAeAAAAKQoQAGMAAABpAAAAPgAAACkKEABjAAAAZgAAAB4AAABNBxAAXAAAALgAAAARAAAATQcQAFwAAAC5AAAAEAAAAAAAAAAAAAAAAQAAABkAAAAaAAAAGwAAABwAAABNBxAAXAAAAPYAAAAXAAAAAQAAAI0KEABjAAAAJQAAAA0AAACNChAAYwAAAFAAAAAbAAAAjQoQAGMAAAB4AAAANgAAAI0KEABjAAAAbgAAAA0AAACNChAAYwAAAHEAAAAbAAAAjQoQAGMAAABsAAAANgAAAI0KEABjAAAAMwAAABsAAACNChAAYwAAAEcAAAAoAAAAjQoQAGMAAACSAAAAKAAAAENoYUNoYVBvbHlBRVNHQ01leHBhbmQgMzItYnl0ZSBrU0hBMjU2U0hBNTEyQkxBS0Uyc0JMQUtFMmJpbnZhbGlkIHB1YmxpYyBrZXkgbGVuZ3RoIHBhc3NlZCBpbnRvIGRoIGZ1bmN0aW9uAFcEEABmAAAA9QAAAAkAAABXBBAAZgAAAPgAAAAJAAAAVwQQAGYAAADeAAAACQAAADI1NTE5AAAAVwQQAGYAAABkAQAACQAAAFcEEABmAAAAZAEAACAAAABXBBAAZgAAAEsBAAAJAAAAVwQQAGYAAABRAQAACQAAAAAAAgECAwAAAgACAgAAAgACAgEAAgEAAAIAAgEAAAIAAQACAQEAAgIAAAIBAQAAAFcEEABmAAAAlgEAAAkAAABXBBAAZgAAAJYBAAAgAAAAVwQQAGYAAAB/AQAACQAAAFcEEABmAAAAhQEAAAkAAABTdHJlYW1DaXBoZXJFcnJvcgAAAGfmCWqFrme7cvNuPDr1T6V/Ug5RjGgFm6vZgx8ZzeBbVwQQAGYAAADxAQAACQAAAAAAAAAAAAAACMm882fmCWo7p8qEha5nuyv4lP5y82488TYdXzr1T6XRguatf1IOUR9sPiuMaAWba71B+6vZgx95IX4TGc3gW1cEEABmAAAADQIAAAkAAABXBBAAZgAAACkCAAAMAAAAVwQQAGYAAABFAgAADAAAABQFEABkAAAAtQAAACwAAAAAAAAAQAAAAAEAAAAdAAAAHgAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAAB4AAAAAAAAAAAAAAAEAAAAkAAAAAAAAAHAAAAAIAAAAJQAAACYAAAAnAAAAKAAAACkAAAAqAAAAKwAAACwAAAAAAAAA4AAAABAAAAAtAAAALgAAAC8AAAAwAAAAMQAAADIAAAAzAAAANAAAAAAAAABwAAAACAAAADUAAAAmAAAAJwAAADYAAAA3AAAAOAAAADkAAAA6AAAAAAAAANAAAAAIAAAAOwAAADwAAAAmAAAAPQAAAD4AAAA/AAAAQAAAAEEAAAAAAAAAIAAAAAEAAABCAAAAQwAAAEQAAABFAAAARgAAAAAAAAAgAAAAAQAAAEcAAABDAAAASAAAAEkAAABKAAAAEQgQAE8AAADPAQAANwAAABgJEABcAAAAeAAAACcAAAABAAAAeQUQAFoAAACmAAAAGgAAAHkFEABaAAAAngAAABoAAAB1bmV4cGVjdGVkbHkgbGFyZ2Uga2V5IGxlbmd0aCBmb3IgaG1hYwAAeQUQAFoAAAB1AAAACQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAdW5leHBlY3RlZCBjaXBoZXJ0ZXh0IGxlbmd0aCBmb3IgcmVrZXkAAHkFEABaAAAAUwAAAAkAAACVDxAAYgAAABQFAAAiAAAAlQ8QAGIAAAAUBQAACQAAAJUPEABiAAAAiQQAABIAAACVDxAAYgAAAIkEAAA9AAAAYXNzZXJ0aW9uIGZhaWxlZDoga2V5X3NpemUgPD0gVTY0Ojp0b191c2l6ZSgpAAAA4A4QAFoAAAByAAAAAQAAAGFzc2VydGlvbiBmYWlsZWQ6IG91dHB1dF9zaXplIDw9IFU2NDo6dG9fdXNpemUoKWFzc2VydGlvbiBmYWlsZWQ6IHNhbHQubGVuKCkgPD0gbGVuZ3RoYXNzZXJ0aW9uIGZhaWxlZDogcGVyc29uYS5sZW4oKSA8PSBsZW5ndGhhc3NlcnRpb24gZmFpbGVkOiBrZXlfc2l6ZSA8PSBVMzI6OnRvX3VzaXplKCngDhAAWgAAAJAAAAABAAAAYXNzZXJ0aW9uIGZhaWxlZDogb3V0cHV0X3NpemUgPD0gVTMyOjp0b191c2l6ZSgpAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKoHEABmAAAATQMAAA8AAABC2wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcjuMBbzxJAP2JcMBYNw3ArZMPgPCQj0CMUykBeCkTAFLPaMDdD4fAj6RQAN1QQ4AonPWAwWKLgB85vQDCYqPADQawgC49EwAgY8pAb70EwFoqnoDYYFEAHnVkwBWZR4BoGebAIxZQwHu5b4BQwu1AMbwiQLtRbwB13E8AyT/OQNDsrYCf9CzAHYafQICB9YB8DJNA1TLxQHSh/oDGDBkAajVtAIQWGkAU9GeAQVzYgAErjwCqjduAdi1EQMTvKoAkpxmAlbWrgFfepsB6SyqAH8I7wHW7OoArwXbADFqPQEFQtADAWpuAVDqEwPWa8ABMJfuBBIqbAHkVXEBMkSHARBqCQQxZwEBTwGoBSKYHgMOqLkBOFnoAWXS/AAp+kcAzKpPAw0u7wFPTe8AvdZLARCN+QAmUEwBvVV1AFbkqgCJ2NABw8+kAZVCTAOu4RABjFBiAUzb8gDGonIALtqYAJsr8QKaoGgBnwn8AmNu1AAOBacE6O+jARuXnQFlkgoB/Z5GBkX55ABYHjIEQzqgAb8YaAGBQoEBvzJVAwezigEl+skAc1CgAIPmcQB9WJMAWkTHAP1MngAJ/3YAcfr+AEJLLgDm2isA5Xi6AZREKwCIfO4Bu2vFAVM19gMydP4BILulBAERrwBCVKAB9zoeAiJBNQJE7L8CLIb1BaJ73QIfbhQHMhelArrWRwDpsGAA8u82ATlZigBTAFQDh6BkAFyOeAJnfL4AtbE+A/kpVQCFgioBYPz2AJeXPwLuhT4AIDicAC2nvQGNhbMBg1bTALuzlgL5qg4BMXEVA926OwFBB/EBRQZIAFacbAY1p1kCbDTbBguwFwHDLGoH7ZVHAaSMfQOerQEAMynnAJE+IQCKb10BuVNFAJBzLgBhlxABF+QaADHZ4gBxS+oCwJkMAbUwYAMNDRoAgMP5AkTBOwCEJVECfGo8ANbwqQGk40IAv6NOBCQ0lwJiTRoE7ZzVAdTA0QVILlQCE0EpBTXOTwLIg5ICqW8YAbEhMgKqJssBTfd0ANHdmQCFgLIBOiwZAMknOwG9E/wAMeXSAXW7dQCis7gBAHLbADBekwD1KTgAfQ3MAvOtdwAs3SACU+oUAPmgxgHsfuoBfD7dAIFZ1gM1iwUCQxS/AwzMsgUiw9kALzPOBSX2pQDOGwYCnVckAtk0kgN8e9cBVDwfA6oNBwDa9VgC+yM8ADfWoAOEZTgA4CATApJA6gAakaIBcnZ9APj8+gBlXsQBxY3iAjIqtgCHDAkCbKzSAcTswgHxQZoAHZwvA5hDNwHZpSIGSLSzAtlCRwVXemMC07XbA1sq5wHuAJoE9E23AV5RqgES1dgAq11HADRe+AASl6ECxNFCAa30DwKhMLcAMT3wArVdwwDH5AYByAURAYgt7QNrlAQAWk/tAyY/TQE0Us8BjhZ2AWToEgFcGkMA8sdYAyCoigGU4UgAAtEbASv1qAHc7REBHdNpAozu3QCAUPUCbv4OAt5fvgHfCfEAkkzUA2vNaAE+dZkAkEUwACPkbwDAIcEBb9a+AnKYlwAEZlgAM0r4AOLHjwLLomUBz2G9AfVoEgDm9h4DFpRFAG5YNALhtVkBvS9aAnGhUAMfdPgEsphXAUSQsQFY7hoDOCBxAQFNRQI6eTQDl+5TAjQIwQDnJ+kBxiKKAN5ErQBbOfIC29J/Ab8H9gKWI7sAw+ylAG9dzgDU94UBmoXRAZrnCgBATiYAevlkAR4TYQE9W/kB+IVNAMU/qAJzClIApexxBtLLwgE8ZPwCIwXKAXZbmQOATx0CZmerAuzXbwPWNUUE7vAXAsKV3QMl4d4A6P+0AnVShQE40bEBi+iFAJ6wLgLBcy4AWPflARxnvwDd3q8ClOssAJfkGQLZaWcAjlXSAJWBvgHUQV4CdIbgAVHGdQCd3dwAkGUkBMRyJQJnrKYCCrYAAlBIvANgvBADQwYKBMaTkQEHCXMFQNavAdmt0QBQf6YA9+UEAqa3fAFZHMwCrjvwAQop+AFsKDMBj7HDApX6fgCKW0EBeDzeAfTB7wAd1r0BfwIZAFCaogBN3GsB6s1KATWmZwNzSAkA0V4vAx3IGQEi1lkDPLCMAVLiowNKgqwAgCYRBF6JmAPVfJ8FTl0AApRSnQLCgvsBJ8pMA/p+4ACdYz4CzgfhAV9EwwCMup0BghPnAymA/gA02z0CZctIAI0HCwO5pNUAH3p3AIXykQDQ/OgDWtW2AY4E+gL410oAkh5vBaoJ3wLkeyIFW4IaAUybLQXCixwBOuBOBIcR9wBseSAETvq9AU3j/AIl8T4APq59A5pvXQEJ5s4BYcUoAf8wOQJA+g0AEvuWA9tt0gEFrqYCK4G9AOsjkwMk940BR40EA2Zr/wD3WgQANSwqAAIe8AAEOz8ARU4kBHCntAC+R8EDxp6kATkIrARMIQwCQD8DBJhNIQGr/mYB5N0EAUQe/gGSKVYBiczvAmuNEQG68ocA0tB/AEQtDgJIYD4AUTwYA6kGJAHw+BoAI9VtABaBNgMUI+EB6T04AznZBgCPfFgA7H5CANEmtwMh7gYBm5FmAF8W0wLDD5kCLVToAXQikgXm+koBGoZkBVu7wwGpxnAEdxwqAr5GQwAdUR8AHahkAamtoABrI3UAPmA7AVAMRQGH774B2/wSAKPcOgGJibwDUmZtAGAGTADq3tIBuK7NATye1QEM8dYArIGMAF1o8gDAnPsAGHUeBOBRngJ+6NoE4RzLAugblwN0KwUB8Q4vBx8UBgKI+ywCGh/1AbfWfQIneZUAup7VA1gI4wBFWAACyofhAMmuywCTR7gAEnkpAl0FTgDg1vACIwW0APuH5wGjitQA0vl0AleBuwATCDECPQ6QAZ5M0wDWM1IAWnXkAmbfywFK/A8FmUfcAxUNWwWMqGADs7aFBPkzNwLp6tQCrj+eAifwNAGevSQB1ChVASC09wESZhoBVBhhAUQV3gCUi3oB29XrAejL/wBmOZMA4weaADUWkwFIAeEAUoYwAlI8nQGQSKkAImfvAMbpLwB0EwQBpWoJA7aBUwIjsOYBImdIAtqihgT0Kp4CH5VgAqQskALJ70gC1pYFAipCJAGE168AVq5WAxnFnAEw6IcCZrZSAP2AsAGZsnoA9foKAOwYsgB2aoQAKB0pADIemAN7aSYA5r9LAI8rqgAsgxQDKw0XAez/mwGfbWQBXbUYB2bcbAI204MEYgzVAZeXkQPtBZ8CYJsIBCBsUQIAA2cEPW0iAfqbtAAgR8MBJUaRAZ9f9QBF5WUBiBzwAE/gGQBObnkB96h8ALuA9wDvkusCTguEAEY6DAG1CKMBTomFAySqCwGM81UDr+fXAcuWpAPu1ycBG1ecAgejWAGrIugEQSxmARo2KQLrY1cBKHupATRyKwJ0higEmoYaAtTPWwIihCYBEmZ9AiPjhQF1A3EDHA18AJhgSgFYks4Bpr/cAqESWAG2ZBcAH3U0AFEuagEMAgcARVDJAdH2rAAMMI0B4NNYAHTinwB6YoIAG+zqAeHiCQPN4nsBWdY7Am+HWAFa9MsDLwsmAYFsugJYcA8FZC7MA3/MLQJO/90BMkkSA34qZQHwFcoAoOMHAGky7ABPNMUBZ8rQAbQPEABSxU4DYU3LACm58QEjwXwAI5sXA841wAALfaMB+Z65AQODMAAVXW8BKnnnBUTIJAO3MLkDbu4VASYyGQNi16MBVtQeA6OTBQF/BiMBbN9uAcJMsgBKZbQA8y8wAK4ZKwFRrf0BNnLAASc3WwDXbLABCjgHAODpTAC+YsoC8Rl9ACzBXQLKCLEAh7ATAHBH1QHNO7ABBEMaAA6P1QIpN9ABPEN4BMAVowBjpHMECRR2AJzU3gKfB9kBcfVMBXQ7ewCwwlYC1A+wAE7OzwLUgTsA6fsWAWA3mAHr/w8DxFlUAVyVhQCuoHEA6mOpA5d0WAB9pFMDXh3GASEvDwNieIYBBOzBAPn3fgGSux4AMuZ1AWvZ2wOiUaYBNRmpBpl5TwMam1kGBX4RApJBIQUu6v0CGTMSBGhTxwGixOYEcPikAs/+2gC90csBo/feAv4jpQAEvPMBf7NHACXt/gNjuvAABTlHAmZISQHhElEC5NKEAe0GtAMK5a4B4t3AARExHACj18QCCHYEATLwRwBxgW0BOfDnALyxfwJ8RywFGa/zAF6pGQIa5h0CDot3AaiqugGrxUwD+0u8Aol8xABIFmABLJf5AdyRZABAwJ8Dd+/iAIGykgAAwH0A64rqALedkgBAx8ADt6xIAUjhgABNBvoBuUFDAGj2zwC8IIoD2RjyAEOKUQLsgXkBAc+WASnHEAMEFIAEnnYFArQQjwPbJg8CFkCTAkgaDQJW5DkFy3yAAhgY3wDbY8cAFksUAxIbfgCdPtcAbh3mALOn/wE2/L4A3cy2ArKeQQFRnQMAwtqfAKrfAADgCyABJcViAKikJQAXWAcBpLpuAGAkhgDq8uUA53kTBPH+cAECL14FCO8GAVCGmQLV/agDQXzgBPRfSgIbHiwCAG3cAbJZWQD8JEwAGMYuA0tNbwCG6ogDJl4dALlI6gNFRIcB5mYHAkznjACnLzoBlGF2AQ8b4QGmzo8BbbLWA7ODogCPjeEBDdpOAXGZIQFiaMwAnHJ1AafOSwLJxFMBOkBDAokvbwXD94ABiODgAp1wzwCaZP8BhiVrAsaATwN+0ZsBov65AjsO8wAf23ACHNlBAMgNdAJ6PMQB3zu4AvFZxABoEEsClBDOAEX+MAHndN8B0KBBAchQYgAlwrgCkz8iAIvwQQPYkIQBJSYtAsZ40gBssaYDn94EAtt+dwKka6ADUNz4BfCviACQjRcDqIpUAo2JTgPhdlABMxuEAz5giwGX+icAvJsPAOgzlgInD+gB7+UJA4ivGwE4SWEB2tQLAIcFogFrudUAAvlrAyfyRgDbyBkAGZ0NAENSUAPD+RcBfhSVBDFIkgJdTJQFF/tBAh7AFwS31MkBeumiBfatSAKhV9sCfYZZAowLDAKlaR0ASRvkAXF4twFBo20B1I8LAZ7nqAH/gFoAOQ46Alg0CgH9CKMBAJHSAQmBVQEutRsAZ4igAn280QEhI28A19sYAdML1gJkBXYA1cWFA96nbQPrUFYDRYteAp3BvwGbDzMBDr5zBE2HzwH4ChsFtH3pAl+sDQKp1aEBJuyKA15dVwG9gF8AfQ/OAKaWnwDjD54BzZ54AymNgABSsngBnG2DANoOLAL2qM4B03AcAHAR5AFZECUBxd5sAP7PUwMIWvMB4PSsABpYcwHMdHoEvubBArNkCwXYJWABmU6cBOrqHwHNsrIDlMD7Arb6hwD2FmkAfMFtAwHSlQGoEaoAAGBuAXQJCAEyeygBwL1jACLjoAAwUEYC0jPsAC169QIrrggArSXpA51BqwB6RdcDWVACAYJqYALicocAujF3Aq8+QANQMxEH7xTzAYENCAZ+2fMBoRsBAll28QD2xvYDNhB2AcifnQCjEQEAjGt5AFWhdgElAJUAnC/uAAmmpgFLYrUBMUoZAEIPLwCL4Z8ATAOOAQ3uuAALzzUBtsC6AasgrgG+TN0B96rbABmsMgLYCekAuH5EA7ZcMAJ+p7cBQTH+ABA/fwX9FaoBOuB/BhQwPwMZToICJ8MdAvqEcAIiy5AAaKmoAM/9HgFnKCYCXeRYAM4QgAPTN3oB3hbqAN/FfwD9tbUBkWZ2AOyZJAPT2UgBEyYYAok+PgCYjAQA5txjAQAV1AOTyecAznsJAv+q0gIyOiUDAP8OA/K3kQb+8aYAFkqEBHjYKQJew3IGgxiXA5zi5wP2BU0B9ZRzAuBcUQHdUPYCqXtZAUnHjQAdFAgBiYhGA1xLXADdkzECM37iAOV8FwAuCbUAzUA0AYP+HACXntQAg0BOAM4ZqwAA5osAmf1uAmb3pwI/KCgBKqXxATpL5AZ6870Bw1yyA4GMVgGMWTgBk8YFA8v4ngKPoo0AC6ziAIIqFQEAp48DjyQkAS9YpAKnqtwAYkfWAFvQTwCMTMkBpirWAUT/AAMFgH0BvQGMAJJT2gHW7kgBen81AL10pQNTCEIBwwPQA9RuhQLCqCwBnudFAqFAyAJaOmgAtjq7AvjkiALKhkwCYt3pAkv+1gJPRZoAQJj4AuuIygGcaZkClK8UABYjEwN7eekAuvrGAoPliwB2UK4DpH1EAJDKlALq7/gAh7h2AGVeEQF5SEYCRIKSAH/e+AFFf3YBC1LXArtKEwHkp8ICdBlCAUDqOAbTFpwCljtdAiwcGwO4fqQDHwbvAn9yYwHbNAIBYmCmAj2+fgFr3qgBS+KuAObixwA8ddoB+/gUAda8zAAMwoYCekXAAaitJAI2YlsA3ypmAogBZgCdWhkA73pAAfsG6QAHNhQBP3SuBIYlNgEOun0E4nCvAWO04QMp7fQB863iAvcSIQKqY5YDSesyAXVSIAJpqO0Az23QAeQJugCHPKkCslyPAPSqaAPqLXwBRWO6AHWJtwDNH9cAKAlkABoQXwFE2VcACJcUAxlkOgGvpcsBNHZGAAcg/gLz/vUBlJDCA3xxFwOuebUEh1TRAokGHgNYMBwCIJsOAxjwmgKMzW0FRXM+AQEoawKJmscBXd/iA5yrJgCjsRkCLHYDAQ3eFwHRvlEBdXvoAQ3VZQFoN3sCGvalADJjTAOL1iABYEFDAxcMHACuVk4BQPdgAKCHQwBCN/MBgMxgAxkGIQFhM1MFmNXQAQG4NgMY2gsCMEP2BhCVSAMLGUgEKU/WAhcEJgEbi5ABlLsXABKkhAD1VLgCd8ZoAX3aYAA4deoBDB3WAkMvCgGnmoQClybGAEKyWQPHLqsBDGNTA9G7/QGpLSoBitF8ANaijQAM5pwAUyRwBgGTQwIz13sD6Ks2AWGJPgT22icD5drsAPe/fwDDklQEpLBcARPUXgMQSuMAWCiZAcaTAQHNQ/UC7wPaATyN1QNgt2oAw+jrAl5WmgC+MM0CddHxAe943wHVHZ8Ao3+TAwzaXQBVGEQCRRRQAbwFjAFSYf4BUGO/A4NUhQNp2nQDb3ouAmgRIATBoD8DQt4nBdf9XAKwac0DlMnDAhfhCwMnonMACQdRAKXa2wC0FgACHJL8AZHP4QG0h2AAH6NwALEL2wGFDMECKk4yAEFxeQE72QYBbV4YAXCsbwAHD2AAJFV7AEeWFQPPSbwAwAunAdX1IgII5lwEoY4nAdZaGwRhYVkCXU/TBFmd8ABf3H4FZbDiABEe4AIiH38A5+hzAVVTggDSSfUDLo9yAUNBxQA7SD4BtoWtAlx5dgE7sVED6UWtAcyAsQDc9DMAGvTRAUneTQGiCGAClZXTAJ7+ywE2f4sAjuA7BANtFgHdKi0HzpJmAeuOuwQxzfUBCUpZAi9PjgDeTIIDHaY/AtkMDQMwuPQAu3FmANpl/QCZObYCH5YqABnGkgHt8TgAjEQFAFukrAE7kboCQjTNANvPgQFtcxEANo86ARX4eAGy/x4AwexCAQD/BwP8wDAB7UTZBQLWAAE/ZZIF3n0jA+lJswP4p+IA4a8KAWGiOgJpcKsBVKwFA4WMsgOF9Y4AYVp9A7nLuQHeTRcDv1xqAA/GcwPYmPgAq7J4A+OGNQCwNsEB+vs1ANUKZAEix2oAlx/0AqvgVwEN7RcD/FUaAX4ndAOraGQA6A5GA9PQigP70/oErzGlAA9MewMk2qABW4cQBQl+cgFFBeAD9vmNAjEUPAHx0r0Bwtm7AZcDcQCXXK4A5z6yAdq34QAXFyEBzLVQADm4+AEwtAEDWXtdASYAogNf+DQBU0KMACJ/5AHBigcBpm68ABURmwGavsYBw1A7AxEHjwBIHeIFxtn5AOihRwGVvskA2a9fAnCTQwOIj8cDfswBAh22UwHO5psBucw8AAp9VQHnYBkD/ln3AdT+rwHowVEAHCucAgtFCACAGPgAEsYxAIY8IwB29hIBMFj+AuMVugG1QXAB2xYBARV+NAO8NTEBXRmPBCV/NwHhZaMGzoU9AYhFrgW9dpEDOmLbA9gN9QH5iAoEU/7iAskffQHwM/sBHoOCAwGKMgHW17EB3wzuAfuVOAN7W0QBR36qAnb/ZABvh+gDDU+yAPqDxQCKxtAAediLAnYSJAEcwXoAECotAdTw6wHmvqkBxiPkAm2tSALV3fEDN5SHAr91TgaLXc8BjkGVBBQSYgFeLPQBar9NAOtVCALVbrABSK0TAp/ExwHsWpAAwaxxAcebiALjWt0AiTFKAaTd1wHRvQUDaOw3ASkfgQHB/+wALtk8AIpYuwHhUuwDUEWXAY2+EAENhggAbHowA1BAnACr84sE7CP2AHqPwQLTepICXin/BVaETQID1B8EEB9OAhQtrQIXjtkBXgkGA+JTBgBiO4ICPR4hAAhz0wGiYYABBrgXAnMcqAH4ipcDYfTwALp2ggBy+OsBaK3IAaB8RwFdJKQBr0GSAe3xqgLJxsUA0UeKAiz2bQPANJ4AhbuwAFP8mgZXvd0BqUn8BJM6fQAkRDMGKEWxAahMVgMlZMwBJTUjAK8TYQDh7v0DUFGHANIb/wLqSWsACM9zAFJ/iABBYxUCzhOIAGSkZQBQ0E0Bg8/tAw4DDwEgpm4AnF9VASS5bwGWaiMBgJdMBHFXhwGewkAEC3ofAecHZQard2ICmUfcAr45NQGn6KAH3iBjA8ecpQCXmaMA2Q2UAcVxWQCVHKECzhceAGmE4wM15l4BhK3MA1u3nQFYkPwCZSFaAJ9hAwC12psB73J3AGrWNQGkvnMBmFvhAVdqLAPPPXEAhDR8BL4bnAFtNuwFDR6mASZ/zwXkxxwAvOS8BmKd6wL12rcFahbBAbugXwBM75MAz6F1ADOmAgEzdQoCSDjjAZfB4QCEXogBZL/RACBr5QGzK7QBZNJ2AHJDmQMWWBoBWJpcAdx4jAGPcs8D+3P6ASHOSACKhX8B9bF8BVZLYQAP5VwC70ODAXV74wKReGgBkNX/BYC7RgPZdzYEABOtAhqWlAH4U0gAy+mpAY5rOAD3+SYBLfJQAR3pZwBgUkYAF8lvAFEnHgGOt04DweohAUPjjALXznQARhvrA2eQTwCk5l0C1YecAJq78gK7FIMBEW2uAJ9w8QIEbpUFI6XaAqUdEwWxLkkCXCsgAve97QJlm40EyF3DAfGL/QMOb2IBa0GjAppPvgFIrsEC9SgwAWpYCwLJYVUB/MwSA3DyQgBboMICzxK6AFEVPAC8aKcBe6ZhAtGFjgA48okCKG+CAG+XOgFv1Y0Bt6zxAyUGxAG4B3sDLQv2AvRpdwUOAqEBB84tAxHKSgNRfHMF042dAFMI0QKKD+gBqzatAjH3hADWvdUAkLhpAN/++AD/k/ABFrxIAAczNgCpGbQC27QAAVKgFACjvfMBOdHCA1ZJPABqGDEA9fncABatpwB2C8MBAH7tAG6fJQE6Ui8Es7tWAruU0AVjJYUBBnDBBIC8nAFTaoEDhOHKAg7sbwMnFGUArKwxAjI2SgH6ubgDXJvgAbP54AHmspIASDk2ArE+uABkzUgAue/9ATwP2gDEQzgB6SCrAS7b5ADQbOoDEz/oAaQ1xwGF5AUBIc1rAErujAOUnNsG7ayyA/m93wIfjtMB2Q+KBfDEUAIbJGICFerHAirt3AP1OSUAjhGOA5w+GgAr7l8CAtkGAdQZ8AEn3K4Bmc0wAhINwAH0IjYCixCbAPC1BQKawTwApoAEAyOROAGV8NsAeDORAFKZKgGM7JIAWFz4Ab0KAwI+iPIE0icYAhLKoQWsG7oB0czvAijRogO0/p8Dq3Q0AsNn3gLMRTsANRYpAdowwgBQ0vIA0rzPALuhoQLXEQEAiOFxAPq4PwDfHmICTKiiADs1rwATyQoBiuDCAJPBmgHTvQwCAMiuATGFcQFes1oArbaHBF2xcQIqWdcDh/xqA3mGUwYD9UIBUTEnAdwC4AJggbEETDtZAD0dmwHLq9wBW06LAJEhtQGoGI0BN5azAIs8UAPZJ2EAApNrAzv4SACa5i8BBlO2AQ9pogKI1FEBs7iGASfepAHcafsB73B9AD8HYQA/aOMBgToMBFk84AFT1PwAT9eoAvfdxwFzeQECI6x4BB+iuwE4azEDkioVAmrGKwE5SlcAfstRA4CHwwCMH7EA3YvCAAPe1wCDROcAsVayAnuXtAC4fCYBRqMRAPn7tQEqN+MA4qEsABfsbgAzlY4BXQXsANq3agJCGE0AFfXRA915mQKkOR4EUn08AkUmUgHlBrwAbd6dAzZ2PwHMl7oA4yGVAf6w9gHjseMAImqjAq8rTwBqX04BufF6AbgOPQAkAcoADbKiA/YLhACh5lwBQQG5AdMypQGNkkABnfLaABWkfQDVi3oBQ0dXAMuesgGXXCsAhW8FByUD7wHY//oDrz9HAUn1TQH6rhIDIDHjA/Uu+wGZIzAFfJ09AVckTgNg7JkAiLt4A3CGqwES1dkC117RAfsFPQBeA8oAAxq3Az+/KwEeFxUAgY1NAWV4BwHCTIwAvK80AxBRlADoVjcB4TCsAIYqKgPtMi8AlhL+BBOTVwMMw+8DRPcXAu3lgAOwMXACp2L7A3hH+ADzCJEC9eOZAcipsQL6i6UBC6O5A6MoqwGYnxsC8m1bAd0YcAES1ucAa521AsKTAAHCY2gDWIy+AbBCfgJpuUIAMdofAPyungC8T+YB7ingANTqCAGIC7UAgHVTA0PDXgIthMkE75hYAqM5RQae4CoBOtdDA3bDjQEjtHkCzi8IA5vS3wBlxUQB/lKNAfqJ6QBhVoUBEFBFAISDnwB0XWQALY2LAJisnQFHK1sAR5kuACcQcAPYiGEB28YZArA1MQDeWIYDfw88AM/AqQO/dNEBV07TBcfVtwEGDHoC3cs8ASBuxwL6anUC4+EEAXg6BwPbwVQGboUbAr3IyQOKh5YA6jewAzwyQQCYbKkD21UBAW+H4wCiGroAz2C5AvOIawBKmTIBxmGXAG4LVgOOda4BctTIAAXKtwDtpAoCuO8+AOx4EgJhe2MBlcnCAi3q1gC/hTEDYql3Ar27IwFzFS0B+INIBG8GewHVMbUCpekiAlzFZgL85M0BAjvJASpiLgDbJSMDqMMmAF58wQGcK98AX0iFAnfOvwB6xe8DsLtPAf0uAgH6p74AVIETAMtxpgH4H70CR53KAc9HSQPOGEgA9w8SBdFRTAFX0MADffNrAe2NeAPGeeoBiAw7AyPcewGTszwG7gwdAkIAYQEkHiYBcgFdA19n5wHEnjsBwKTwAMrKOQMXrjAAWU2bASpM1wD0l+kAFzBRAO9/NALigiUB93RdAXyEdgCt/sABButTAW2v5wH7HLYAbvldAlO4gAJLtT4EroC6AGQ1iAZrHeIA3ek6BRNjSgL/FaAEhQ0VAgk0NwMQWYwAryI7AFSldwHf4uoDBkimAXpz/wES1vYA+gdHAdncuQDBI0wDJX2vAL1h0gBy7iwBKLypAiy6mgBRXBYAhKDBAHnQYgMMUSwBuJxSBEY6FQHPcr8CMSaTApnYwwRkGRICO/rXA+iE6wFmr44BEA5cAnofbgLt8S0BmNnvAWGoLwH4VRABHK8+ATj+NgDe534Api11AhG9YAHkTDIAyPReAMaYeAFEIkUBC0GgAmQTWgCnxXgDQza5ASjavABxqDAAMmm9ARpSIAG4XaQB5PDtAUG2NQSqxVwBagnpAcd4kAFNMQoDbKppA0cEHwMb9HEBSToLAD7c9gF4msgCj9KyAX05gQEr+g4BZG8cAS9W8QE9RpYDNEkFAR0angDRGlYAiu1KAKRfvACOPB0CoXT4AbqvoACXEhAAvm9BBsmGJwNWbDEHgRpHA9sb1wJnaV0DHewfBoUA0wGOf24B1EnlAtZDpwLCAdABgxHdAzLZWgBD6zID3tKPALM1ggHpasYA2a3cA2/lGAGcml0CRsv2AS9ChQMCiOYBFt1xAupv1QCqeF8C+t0CAC2CngJoXtkB3zS0AtRELQFnJhwE855MAqDIYAfNNQ0BukOUBKk2+AJ2orIDUhQLAhcqwAGSn6MBtuhvAE3lFQFGNY8AG0wiAPaILwPaJ7YBW+DJAROODgFFtvEDonb1AAltagGqtfcBTS/uA1PSsAHUa4sAJyYLAEgVlgBIgkUAuk2bAo2FFQJGb6wC4So7A7EA1wUggPEC6fwNAbhPCAJtHkkD9Y29AqrP2gFKmkUBifYxA5ogZAB9SmkDWVU9ASLlsQM9fcEBmFa8AUl41AC+e/YChtEmAZY6LAFcRdYBDQxYA/uZpgH8z3ADO05TAeJ8bgC0YPwBD3UhAqPcUgEoARsHJKSmAaNjqQY7kEYDvqYSBGr6QgLEQTIEALMSA+xoAQMqmSMBT2+oAG6vqAApaS0D2g7NAaPpjAIqAXYA6UPDALJSnwF3V3oD0+5aAY8jfAIYjKQA+9csAoRGawFk41ACW6k3ANcqMQBytFUBDugbBavVGQI9sHsGHoUYA9+/PgRcRpkCtCpoARa/4AHHyIwD+OolAoI5jQDDONAB/YJGAx+t8AEc3McAbmRzAYPl+QDk6d8BJNjRArGx0QGkLaUC32FyAIlhqAPg3qwApQ0xAdLrzAH7BBwCRaCXAOi+NAJS+F0BK9dNBa6vswGfMkIEeDDQAj6p0QP/0cgA4LssBUiiUgAJsI8DEkzBAQo7pwEYK5oAHL6+AI28gQDo68sD6QBtATVBnwA8WOgBeP2WAvvpgwHGbikBU01HAccWOwJp/fIBFAzPA+xCvQBaxsoB4ax/ADUWygA45oQA7lW3BGy+KgLyRK4FbOSaAMixegUioLcBsDBVA1naqQH3mE4Eyf5uAvMzKwCOYkEBPpEWAEZqXQDoimsBbrM9AdKB2gHy0VwAI1rZAbaPagFhZdkDcfrdAazMBgA8lqMASawsA+5uUAHsTJkCoIz5AJXo5QCFHygBm6R3BHAz1gKA5AIGPiLzAmrj9AOtasgBU5lGBTEjEAL5StgC671CAZn5DQDmsgQB3CnuAHbjeQFdV4wC/XdcAEnv9gJ0V4AAE9ORA7Au/ADlW/YBRYD3AclNNgEICwkBmGCmANnWrQGFwAIBAM8AAL2uawGMhmQAi8HzAbZmqwLqmjMEjQV7ATuoWQHZDlwBEtYFAdOn/gIrBsoCdxLsAfxwuAO334sAKLF3ArV7WgGvpbAA903CABvqeADnANYBOiceAH1jkQGDREQBjd74AJl70gNtf5gB5CHWAYfdxQCJYQIADI/MAVApvABzT4IBSwOEBJevuwF7jQoHfMCzAQpnxgSUBi0C2lW7BeUSsgFHtpgEAsa4AW1w4AFhoeYA/mMmAzmfxQCXQtsAO0WPAbhw+QB3iC8BeoKEAKhHXwFxsCgB6LmtAM9ddQFEnWwBZQWTAjBhIQBZQW8C9h6jAXvZ3QFm+tgAs65LAjg3EgDjBewF5NWtAMlt2gEx6e8CHTeeBRiyagKab7wBXn6MAsQf7gFN8BAA1fIZASZHqADNul0CMNOMAdoAtAOFdqUAoJOGA226IwHG8yoA85J3AIbrowEE8YcBwC7BAma0TwHgBLgC8XaCAJKHsAHqbx4AMkLVAihgewJ4XioDsb/DAS2CKgR0VAgB6DHWAu16bQIFR1kB7NN7AvQNMAJ2lA4AchxWA0rtGQGQ5RACgGQ1AYWWeAKnnTIAF0hoA98xDgDsexYDlrmXAalQuAGGthQAKWRlAZkhEABMmm8BVs7qAb+gpAKke10B7tekAkIRrwGoCzsDnSk9A0e8DgPCBokBFZMdAxNnAwP0guMDeSiAAs8vGAIiJCAAmLq3A0TKFADDhcMA3jP3AKmrXgG3AKABP80SAZxTDwHFOvkC+lluATEKWAIyK9gAYvLGAfWXcQCr7MIBxR/HAeRRJgEpOxQA6mjmBJddDgP08pIG1KnwAe9mbAaep+wCmdq8BJXpygEaE/oFAUeFAZwMPwGRt8YAaHhzA4H79wAR1KcDPXuEAfZkvQCb35gAj8UhAJs7LAGWXfABfwNXAV5HzwGnVQEBu5h0AwkXFwCJw10BNmJhAPAAqAOTvH8Ac2uXBEv9qwJZhMAEkRY2At9CNgbkuuUBJrbEAJT7ggFAg2wCfwGgApYxpwLG/pQB+gaDALv+gQFUUj4Ashc6Af2EBQCk1ScAhvySAiQ1UQGIhlIAzafuAV0ttAODKKEA/m9wATZL2QCz5t0B616/ARbzMAHKkcsBFHYqA3SN/QL9AN4EKvsyAjWp6gVPRNAAlMvzApAHhwAG/gAE+7l/Ak8IgQMlI0gB0iTcASgaWQCoQMUCAt7vAQFT1wKzn2kAOnPCALp0agHl99sDgHbBAMqutwGmoUgAyWuTAuyISgDp5moBaW+oAEDgHgEB5QMAQJevA8Hu5AH9+tQAu+15AkL7YAHFHgsCtl/MBMxZigI/3SUF/t8eA7Iw0wPwyFoBptFgAziC3QAucsgDPLhCADe2GAJttiEAq77oA3FeHwAS3QgAL+f+AP9wUwB2D9cBrBkoAr/BHwHtFZIDqsF2AWTqNQKC1HAARsBrBQfQGwK02Q8H5ZXoAovsfgSPCccBC0+1ApK2ygESbbYDMNThAkqjywCv6ZQAGnAzAMHBCQEOh/kAluOCAMwA2wEY8s0A7tB1AxX0cAAa5SIAJVC8ASUtzgLvWuEBHAMvAyngTAC686cAIIQPAQQzfQCLhxgA8/DbBKvlhQH11jIE5gvPA71+UwWzo6oB9DgYBbGk0wECEMoBYjl2AY2DWQIgMxgA85VbA/w0DgAjqUMCMB5YAbIbJAOkjLcAOr2XAFgfAABLqUIAQmXHARfYxwF5xBoBDU/LAu/iUQFdHAoDUsHwAcvBgwNdD1YAxyidBDLB0QAA8rEAZrn3AJ5tdAQlh1sA36+VBNtCAQFVPOgEGGAlAeF6ogHXu6gBnZ0uADirogDo8GUBehYJADMJFQM0Ge4B2B7oAnyplAAN6GYAlAklAKVhjQHkgykA3g/zA/0SEQAGPO0BagNxADuEvQBccB4AVtDVBC9UswO5eecGGdhtAaHdawZH78MB+R85B5OHWQG4F3MFAqOdAf9v+gAZObsBoGCkAC8Q8wAMjfsCQuq4ASgSoQCvBmABn6w0AhewtwGzwVUBfHmJAZYycgPbyzwBzu8FAQAmawE27l4CRZheANXcTQF4EUUBQqS+A8rqUQAmMSUCPJB8AohOMQam9zACXqT8BGiphwL85IYEP6ZLAlFJFAPO0goA6mqWA10iWgH9nzkC24VjAIuTtAIXF7kAKTkeA7xhTAAuu98D36wlASE+XwHnkPAATWp+Aj+YWwAdYpsA4vs1AenTBQOPy94BkbDdBgPnGAKyes0EIwGGA3tGlwZf5PwArIEXAi9a0QGV4FIBVIYeAt7ELgBnceoBLWV5Aid8+gGGLfICCPmoAYtsgwOOo6sAMq3HA1fejgHIX54AjsCjAQZ1hwBvfBYA7AxBAkMmQQHirv4A9PUmAPAy0AOgP/oAKdHvBHkjEwINIeYGAJ9xAmkUfwPjzWAAidKuArPUkAFYYpoBIliLApSicAFBbsUA8SWpAEI4gwEJyVMChP27AbBwLQLD+wAAxPqXA+3o1gGW0c0AHPB2AEdMUwHsY1sAKvqDAWASQAF13iMAcdbLAXl3uANBEyQAuUD5BJFZiwCGPocFZ+llArtUGgQw+YECz9ZLA86CTQFyr+sAqwKJAZyRugE39YcBmVa1AWQ69gFsxzwDUcyGAdYx5gGM5cAB3cH7A1CIDwGglaIDFicdAQZfSwK+Ud4A8VFaA2oxyQHz050A3oyVAUDbOAK89loBnzudBS/bNAJhItcAHBG7Aa6pGARbT6EB68jCBZKP6gDl4QcFxKgOAuszNQH9eK4AxQaoA8l1qwCjFc4AclVaAQ4pCgPBE2MAQTfYAqGSdAAfztQDP5IdAZ2egwFkpYIBqxeBA3w1CQEOwRIBGjELAbSuyQGHyQ4BUROVBNpiTwIpY48GXgAwAcT5UwZmlU8B6m6IAlGALAM/KSQCV9MKArt5uwBihscAq7yzAtEL7gFBe4ICM+o9ADBxFwIFVngBdrL1AFeByQDyjdEAynJVAJQWoQBnwzAAGTGrA4lDggC2SXoCkxiCANPlmgAgm54AQWk9BLDCCQGlWVYFNVO7APkodQNsA9cDM5IsBT4vswDC2AMGDFSIAoixDQNH87oBdBF9A9I60wFcT98AWlj1AYrRbwNF3i8ACvZPA8XZsgDQ4QsBTn6zAT0rfgBnlCMAgQilAvTwlAA9M44AUdCGAA+JcwPSd+wBjPX4AwGGiAHlizoFn6T+AHJVjQMwprYBj0ZUBVS2BwItNV0ECKahASSisgMsuLwAkhwsAqhaMQB4svEBDnt/AQbxxwG9QjIBxY9lArzzhwF6GBgCSmFXAHb7mgHtNpwAq5LPA4LE9gGHQHEBl+g5APDacwAxPRsBLYFJAfypGwEnhAoFWcnBA/p58AG6zikCKsZhBJBktwDM2FACq5ZBAvnlxAJne0kBTGhgAoG0CABoezkA3MrlAWX50wBWDugBtU7RAO/hpABXDSADd0kRAYVD6QBT/rUAt+xwATBAgwHw2PMDQMHiAM7xZAJjhqYB7crFBDYNUQIffGYDJ+SxAnW1HwXmoIYBdrvKBP+NPAN+Jr0DpcmWALx4GgE2uKwADPLMAoRC5gAiJh8BuHBQACAzpQK+8zcAOkmSApqnzQFkaJgDxP7PAawT9wDuCsoA75fyAF47JwHvHWYDCVyaAeRU2wOggVAA0FrMBe/brgGdZpEFNLJMAzJsqAVS3msC0iRtBHU6OAIHHRYE7KDHAJfRnQCJRy8Aj1YgAMbyAgDUMIgBXKy6AOaXaQFgv+UAilC/Au/YggFPKwYCp8QxAP0SWwGQSXkAPZInAT9oGAG3pXACfetiAFDVYgN6PFcBP4z1Ad94rQMNxoYBzjzvAubqXAMg7hMDo3GOAbB3JgKfK6YC7ltpAlg9wgEZBEQAD4szAKSEagEhdC4Cp1/FAInUFwBInDoAiXBFApVpmgHsyZ0AF9SaAYdS4wLhO90BXpXAAFF2NAEgK9cBDpNLAViceQINEk8AgNCLAZfaPgGbWAgB0rhiAxKvewNlU+UA3EF0BZX6BAFbjtwDIfdCAbnhswKWUZcARyjsA4k/PgAGT/ADtrm1AHYyGwA/48AAe2M6ATLgmwER4d8C2+BNAQ0sewGNgK8A+NTIAJY7twGSYR0Alsy1AP0lRwCRVXcAh8i6BAGA+QFSGHwEDVePAqcz9QF8l+cBz/DFAXy+uQIvOvYEE+noAn0SYgMM/h8B9LGCA2uOIwCrffICiwwiAaShogDOzWUA9xkiAWSROQAnRjkAdszLAfEAogCl9B4AxnTiAIBvmQGLNrYBPHoPAZo6OQE2MsYAhdMdA2qKpwGsa8cDbKHBAFlI8gPNc1kB+f6OBq/KXgNPWTIEBmlCAxn+/wLKQBcBTt5sAyb5SwDxfDIA75iFAN3xaQCTl2IA1aF5AvExiQDpJfkCKbcbALh35gPYIKMBz/vkAYk+gwFOQAkCXTBxABGKMgLA/xYA5BLFAUM3aAIPzV8DLyVCAjacPwU/UkoBxzVHAu5DfQIZ4N4A34ldAQvgygMI3IQAxibrAWaNVgA8K1EBiBwaAOkkCALO8pQApKI/ADMu4AFfME8DCK/iAN4DwQMuoOgB/l1pAg0q5gAailIB0Cv0ABsnJgNh0H8BLZW2AwT60QK6PBwCMBnaAah0zQN2EngCm3STA4M1bQEMCsoEbVOnAp3biQMFA4IBMaceAzufLwGAgJ0CXQO9AAOmRABT39cAllrCAQ+oQQDQUzMDzKtCATW7PAGYZi0BdprhAPD3iABkxbIDikffActSEAEpzioBicDdA9d79AHZ2rkDurrvAfusoAPCNBYCj661BrlkcwHSTrADGgfBApPVaANZyQoBT3tCARYhugABB2MCHc4KAOXqBQA1HtIAigjcAkY3pwBI4VYBdr68AP7BZQGr+awBXZ63AlwCbAGvXUwDSGNPAUlAgQL1LkEAUPF/BvSXZgMqNdACOmbqApmvpANX8iACbiYBBP62vgNxsA8GpzyBAmft8QBaTD8APkp4A3nDbgB3BLIA3vLSAIIhLgKbKCkAp5JwATGjbwF5sOsATM8OAQIZxgEp69UAVSTWATFcbQHHGB4Cp+zDAJEnfAHsw5UARyS4A0JVqgElIxoCgnxEAe6bIwM1yaQCwxZ1By8PzQIX4B0FfXGQAnUVtgDLn40A34dNALDmsAG95dcDYiW1ATIVigMYvVkBMDClApct9wCqbN4AUMoFABtFZwLLFoEBs/w+AtEBWwGRbv4D2qIcAN/81QE7CCEAuxD0AIHTMAJqoNAAcDvRAG1N2AIhFbkD9GM4B7GLEwO3HTIDU1kTAkr6YgPgKsgBv9nNA9EQpwBjhF8BK+Y5AP4LywNivD8BdsH7Ak9pNgDVtb0Bt0VwAc+rpQMubbQBelOlAJKiNAGZCwQDluNaAZGJYQI86SkBSyo3B2qk7AKXRP4ECYyDAQlqTwLynokCQrJCArB7xgEOPiIExFgqAZVfsQOXAMYBlP5xA+BaowF82fcAEhHgAIBCeAK/GQkBMd3NADHURgDW/6QAAtEJAN002wKr4PQBXTjOAfKzAgEeW6QB5i6KAbzm3AA5Lz0BbwudBLBbmAAc5mIEYFd+AsVZkQOmT2sC+E2gAR3p5gGVFVYGOgvBAIQlJAK4lvMB49RTAayXtADJqZsA9DzqAI7rBAFD2jwAwHFLAXTzzwFBrJsAUR6cAU9IIQIR520BjWsVAnwahAGvEDsDlck6AM6pyQDQeeIAFawOA5U9XgE3OZwDjDyRASxslQPtkZsB0FUfAr8M0gJiYl0GlhCXAs653ACN6ywBn6wVAkYaHwEMQF0CGzjGALE++AG2CPEApmWUA01RhQFu3tcBvKmBAecHYQAxcDwB2OX7AHdsigAnE3sCgjHrAIRUkQCC5pQBBkq7AAX1NgG42/EFEcLkA+/KZgRoccoAm+tPBBQJsgGbAe8Ex5Q9AnP30gMw3YcAOr0IASMuCQBRQQUDM565AXx0LgNJjA0B0VysApIXRwDG4P0Ccmy0AZA6MALasRgBm/88AZqT8gD9hlcANUvlADDD3gMerzIBidJ4A88j3gER+LMBAgplA5vC+AOdzGUBZ/7FA04+BAKxrGUBYJL7AS4KnAACiaUBcwTnAPLXAQATIx0DKqFPADuV9gH7QrAAyCEDA09ujgHDoREB5DhCAXovkQKDBKQAQ66sABn9cgBXYVcB+txUAGBbyAMkfTsAAEF2BKA08QHsrAYDr7//AQBBggLevuYAZf3nA5EjbQL5HU0FMAATAmhamwEWViAB2dVBAG9dfwA8XakDB3+2ABG6DgL8ifYB1BkwAkvuAAH4XEYDYuCLALgJ/wEHpNAAzYPGAVfWxwCC1l8A3ZXeABcmqwLEbtUAGHOMBtWxdgBgNEIFdJ7tAg1AtgMtP64BnV++A+DNsQEqBY4Dq2PUAfS7kwAdM5kB43QYAh1lzwAT9pYDhecFAH2G4gFNQWIA7IIhAwRuPgAybH8DBnEWAJEUUwLBoecBgrU8ANnRsQHklNQCAoO4AHWxuwEcDh8BsGZQBDFUlwF8HzYHE52FARKziwHg6BoCIXWqA6b8qwFIjc4CgPojAEhP7AHc5RQBKMqtA2JM7gHFFuADa8bDASONYAHsnjsBaWRXAG7iAgDQ6t4Aml13AUlwpANCWwIBFJEhA2XWiQGu5mcCovamAF33dAKm4BwByQI5BarOVAJ65BEDGnh3AnYLkwWzL+EBZ8i5AqQCcgJMTtQALZqxARjEeQJRnbYAWhC+AQyTxQBf75gDCutHAFaSdwOrhtYAPIPEAKHhgQAMgngCXsgzAGnn0gM5CZQBKqjdA3vtjgDG0zICLfVnAKT4VACYRtABtHWxBEVPuQDzSiAElJzPAsTEoQX0Ne8CDl32AorwMQHDWCQHoCZ7AG3InQGuTGcBrKkiAtcBqwFxMxEAiOTCAG6WOAJp9p8AE7hPA5VN8AGbUKIAADWpARyXVgBEXhAAXAduAmF1lQH4TeYD/AqMANZ8XAIidusARjA5BRU1pgK3kD0Hsf/CANb4PQY5bvYAeRVRBqQD5ABqQBoDROiGAfLcNQIt3FUAcZX3A2CzZwG9fwsAh9G2AF80gQGqkM4BecjMA6dkkgApkJUCRTwoAHo0sQP102UBre0IAAczeAATH60Afu+cAY69ywDEgFgB1oXiAx19rQHIbDIEemQ7A/yjAwXclLUD1Ig5Bty0iQHOWDYDGyH7AUPWNAHS0GQAUapeAJEoNQDgb+cCIhz0AeHHwwLtEeYA2dmkAqid3QDHLqIBx8+jAWtzogEOYLsBdTxMALifmADR50cCKaS6AbmZMwLcq7YBj46tBOovwQAHixABX6RAAQ/dpgTaxRACgx0sA2NFdQE761gGJlGtAke+PQO6WJ0A5wsXAO11pADhqN8DmXJ0AaKY8gEYIKoAfWJxAqcTTAD+nNwCmjQFABNvoQNGWvwBrG7wAArGeQH8//ADQXvSAN3C1wJ4oxEBuwdjBL0xtgJyCYUB6BqKA9NEhAQrd3oBsmIzBJRaagJGMuYDCZl2A55GGQClV80AN4rqAO4eYQBxm88AYpl/ACJr2wJ0cqwBS7T/AvE5swHKIqwCN6IxAVID/wNw3b0BuxnkAg9YWQFGHMYCFRGVAfJ5/gNqymMB9s0OBdsvmQJqiScFYDHCAZQzxQK5OgsDaSvoBccGDgG0hUEG2+SrAWg+5wHj6rMBIb3UAvO7+QC+DVABglkBAN+FrQAJ3sYBQX9KAKfYXQGIqMYBQpEAAERmLgGsWpoA2IBLA58oMwCeERsBfPAxAOzKsAOWfMABE8G+AF+2PQCjk3wD/qUzAxooEQbVYE4CVZHaAh4kygFVCQUAbynIAe1sYQA5PiwAdbgPAS3xdACYAdwDnKW8APoPgwE8LH0BQNz7A0oyuAA1WoAD5lDCAYeBfwEVErsBLDqhA0aTIgCu+QsCIo0dAO9EsQNybjoA276xAVf1pgG9MfcDkVO4AawOJweQ12gCjd94BJTImwHTz5EBELXZAq0gVwP+I7UAd9+hAcjfXgFFBroDv0NVATGpmACQGnsBN/OzAhNEiAAUjLwC/NAFAcdzhwErrOUBm2i7AJf7pwA0hxcAl5lIAJPFawKTngUB24/OBH2ZiQFXmMUGBUSnAvufpQPuTjYBFz83AyXeXgLstwwHzMzSAgAn9gIdSucAh2wdAbNzAAB1dnQBhAb8AZCBoQFpQ40AUiXiA+3i5AHM1oECoXtkAbh56gAtbOcAQgg4A4OIgACs4EICrp28AObf4gLx20UApQ53BVGiOAByexQEoWdVATDvYwaah9cCbv+nAibE1gCQJk8B+ah9ApthnAMWNNsBlRaQACyVpQEnf7cAxE3pAXWB0gOph+YB1XfGAOnwIwDqNAcDdGYwARTMmgOyiLEBFgIDAZWCWQH7EZ8BRjwaAJBrEQC0vjwBJbY7A21HNgPEEoEDlOBXA90VmAOJFrYB+ZzNAOwt0AFOlPIBZUbRAlROrgBlkKwBl4jtAb/CiABxUH0BmASNAJuWNQPDdPUA73JJAhJSEQF8feoDJzS/ACrSngOahKUAsgUqAUBcKAEjVU0DseR2AIlCYAJy4kIAW/BFApZvUAKmruwD4mxrAbvyQQe1Uf8COM61Ay4itQPT8J4BR0tfApwoGANl0lEAq8fkA5kiKQDjr0sAFe/DAIrlXwFMwDEAdXtXAePhggBqPj8DAcarAP4kDQKQus4AlP/0AyIApgAeltsBXOTUAFzGPAI9hcgBtik7BHzubQGzo+4Fi3pSAggWWAPEnS8BmF45BFcetgJToVUEsZJ8ApOmBwMU0N8AnLbyAJt5uQBTnK4CmRB2AblT6AHfOnkBHBdYACN9fwGqBZUCowyCAZrEHQChYIgAByMdAaIl+wADLvID/9i8ADmu4gHO6QIAJruIBnm9CQHIdX8DuSTMAOcZ2ARPTmkAE4aBA5PLRAKMUX0C96XIAdaQhwCXN6YBJetbABUumgDf/pYDIpm0AXywHQErYh4B13rmA+igDAA5uQwC73EHAQQJEAIZW2wAbcbLAAiTKACBhuQDe7ooAXFihAKlhBcAUEUsBAjy7gG3NTsEg4FmAzIg8waR38gBelOzAoaQyQGMJTgFljzjAVpJnAHLrLsAUJcvA12J5wEjvzsD4NG1AUnX1QIFdrMBmDbBATIA5wBonUgBjOOaAbXiEAJf4VwBchSqAgX6TgD4S60DNFkGAf+zdgBIrQEALQjOBa2F3wK4PoUD1QtiAsQf0ASqp/QBFee1AZbauQL2qWEBpYv3ARx4lQFn+DMAPEUcAhizxAB8B9oCOWtRALjpnAP7SiQAdrxDAI1fNQHLXqUCLT01AM47cwMu7PoBSQUgAYGa7gFpIOIAebs9AQKm8QJCqqwBCtiyAxbJ/AL8bvMEx305AmzAYAMzc+4CJXnzA8g4IQLBdoIESmAZAZce5gImP/0AJC36A/oB7wCg1FwBLdHtAPMhVwLsVMkB0xKdAtNjfwHZYhACiqzvAKjJggOOwakB7ZfBAddoKQDvPaUCAQPyABbLsQKwzBYAgoHVAh4LKQP+nnkCnxlyAaFQyASclwsCmYZOAdg2/AAwZ4UEaNzFAv2oTQI0sxcAGHnwAf8uYAFqPIcCYc35AT75dwN3O9MBcbQ3AlpV7QCC1E0BOEkxAFbGlgBd0aAARc22A/NaKwAUJLAAenTdADOnJwHnAT8BDcWGBALRIgOFO8oEpmROAi7fTAS4PD4CsaZ7AYQMoQM7risEwkWQAH8vvwEiLE4AOeo0Af8WKAH1XpIAU+SAADxO4AP/X9IBmK/sAJ8VSQC0c8QCguFqAP+nhgCfCHABd0TCA6/ExgF1MKgDXKkBAHDIZgFKGP4AAI0EBow+PwKCs7sDTJybAXZWpASp0JIBz4WaA5ObOgOgeOgG+tWbAt4NKgBeMoMAs6pwAIxTlwE2d1QBjCPvAZgtQwHsrycANpdnA50qQQGx74cCVTXLAJVhLwLXIxEBRQNGAWckWgEnGq0AuDANAKPb2QNQBgEByqpsBufQXQBkyfkCVSQjAdCaHgXiyfsBAb2nAmM5AwIMgCkExGRLApbM6wOQrjsAePiVA1Q34QBy0jUCxsx3AA73SgE/+4EAQ2iXAYeCUABPWTcDdOadARhgjwDVkQUARfF4AZXzXwFxKhQAg0gCAJo1FANIPm0AsWaYBCgMzAF5JgsF+QqRAs59lAT19N4BKCBVBW/VfgKh+VYFRsZ/AVEJFQFiJwQBy0ctAUtviQDqO+cAIDBfAcsfcgEdxLUBMvGnAlxtjgBokC0A6wy1ATNwpABM/soBrQ6iAD3rkwEqQLkC6H3ZAPNYpwJJMQgAdsxCBHvWewIl3XYFkXDsAHJisQSWWccCVsVwBLiVoQIrYKUE97MUA7zb2AInPg0A846NAOXjzgGryiMDdLDhAVFuJgEq9Q4BE1NhADGrCgDfd3gAGeg9ANTwkwMDczgBkBHvAskR+wH4EvUDYnXvALgEswP17TMBEu+JA6VwpgFQvCEHt/qOATW7rQTPcMkC9SvkAWi4WAHTNMQDMnVsAf51mwAuWw8BVg6QA1bjzABTGlMBn0zjAJ8b1QEYl2wAdZCzAojRUgAmnwoAc4XJAN+2nAFuxF0BODzpAAWnaQGZxaQAYCK6AZKFJQHcY74A7qZUAxORqwLBxfsCXk6FAfv48wPgXYMDuYbEA9eZqgITdp4CiwF2AlaeDwEt0ykBkgFkAnB0TAHSf2wBZw8wAMEQZgFFM18BaoCdAImr6QBafJABaqG2AK9M7AHIjawBojpoAOm0NAHv/Q4DoXH+ASXvigIzLqYA3mUhAoK6nAJu0D4De16gAR6s/gRvrjgDumMbB0GK+wJ8OoAFm5iuAbIM9wP7VJ4AUsUOAqvIUwEkJy4Bas+nABi9IgCDspAAztUEAKHi0gA1M2kDYC27AU243wOvHfsAT6BWA3MlsgBSTdUBUlSNAeFl1AGvWMcB9V73Bat2bQGlub4Ag7V4Alb+XQOF8EkBH/WPA4qiZwOxYhIC2MxwAIDfeAM0CvMApoyWAH1QyAENbdsDWtoBAfv8LwJsnHQBcjF/AcxX0wGBytkDGVX5AQ31hgFMWakB8S3mADtirAFxSYQCTZsxAZ1+VAAxrysB/bVUA5xnIwBowW0DQt2aAMmsAQYGolgApQEdB3ub5QEdmtwFZu9cAskBbQPJxgEAXgKOASQ2LADr4p4DqfvWAbhNCQBhSvIA26OVA+8jdgHfclgCv8cDAGolGAPIoXYBYFljAeA6ZwFkx5MC3TxjAOoZOwE0hxsAUwNbBqbY6wLk6IgEZzyBAi2o7gQmv0MCSqMvBI5hYgM22KgFp+n8ASNvFgNbVCsAGshXAVv9mADKOEYAjghNAFAKrwH8x0wAFm5SA4ABwgALgD0BVw6RAfzevgEPSK4AVaNWAjljLAEsGLwCGc0PABPl0gL3Q8MAPUe4BJnHJQOV83kDJTNLAchVggIrQfoCOJPzApErOwFYHDUEIFQYA7MzEgK8RlMAC5yzAWKGdwCeb28Ad5pJAcc/jAIsDQ0BmcACAlBIKgAuoLkCK3AGAJLXlQEasGgARBxXAewymQGygPoCzcG/AaVciQI0KO8AvwHMAqetIwKM8y0BJDJtAw3ywgPin3oBr6/KAkU5SAIn3zgEz6I6AaRiXQAPbwwAHghMA4N/9gEs8mcARbUPAQnRHgADs3kA8ejaAXvHWAEC0soBvIJRAV1l0AFnJC0ATMEYAV8a8QGkorsAJHKMAMpCBQMkOJMAhQvzAX9V6AH5h9QFuLFxAlncSwNE+JICMW8yBFsWUALzJHMGoWRSAQbBBgF/PSQA/UMeAkDsqgGgEdcCPq+MADd/BABPcOkAbaAoAI9TBwEuGu4D2KmMAU1evQP/kr4Bkke6AmlNfwHonekBh1ftAc8N7AGbbSQBoWTaALSjEgK9bgkBET97A7GItAOke3sDjrxRBkXwbAEYcAsD4tozAacy6gNxT2wBHhNzA7bwYwDjV48DR9n4AWWpXwGBlZUA7oUMAePMIwC9cxoBZgjqAHBYjwGQ+Q4A8J6sAmNwdwDCjZkCJzhTAXiwLgAqNUwBi7+aBFrRXAKsDRAFBEjiAcv+lQRPuM8AZAl6AnVlqwH7ywACn882AiVI+QE4jA0BCUBrAlplNAHgtfgBi/+EAOaREQDpOBcAdwHxA9SplwFjYwkCuA+/AaxnbQGuDfsBsVgHAho7RAEJIQID92E7ABoekgGwkwoATHnPBbtYGAK4Xv4GcTfJAhcyRgR3NQYCjUKSBOPi+QFnwN4BrUTbAqK4JAOOZokBnAsXAH0tYgDrXeECN3CgAUV08wGZ+TcBgCcRAfFQ9ABXRRUBXuRJAU1CQQPB4+cAPZJXA6ybFwFvdNsC1yYLAYK6hQBe1LsAUS9bBMv+rwHdEtcCrERsAeLkTwMl3dUAo+OWBh2+EgKfswsBClpeAdyuWACj0+UBxog0AIJf3QGLvOcCinGAAXSr7AIw3BQBOhSrA+NtvAAB4SACwhCuAOP+iAGHJ2kAlk3OA9Hu4gA31IQC7jl8AKrCXQP4EPcBGJc+BwiXCgJOi7IDd/LKAhnb1QQ9fSMBjwJsB+QhUwFQLdgB4D4RAMPZfQBimZkBsrBqAoJdigFsPiQDsXkgAXf8RgDc+CUAzFhnAYDc+wHZ4wcBajHGATs4awBjcu4A3MxeAUm7AQBZmiIATtmlAQ3D+QMI5v0Buof1BBn8BwFTzRsFhQJwAiSeIATmW+0BvqrMA5cH3gJswDEEwKaSAegTtQNojjQBZhAbAf3IpQDD2QQDM72QAXqboAJWgjYBTXg9Aw04KQAZKX0DVqj1ANalRgDUqQYB2tPCAkddpAHEIWcDKo6NAIPhrAD0aRwAMUThAIhUDQGBOSgGiU04AFSWNQQ1X50Cjw2xAl5zugJ0F3YD86bxAQu6hwCyassBYNpdACv9LQCkmAQAi3bvAGABGALqmdMBp24UAzHvsABfKegAwfo1AP6gbwKHeikBYGxDANeYFwGL0dQAKr2jAMoqMgNpar0Bq0TZA+g6dQLk3PMFxAMEAiR4NgYCnIYBIz2rBqOIZAHT6A4EWa4KAsXGQQMLA0AAdHFzA/dnCADnfRIDnxzFAB64IwHfSfkBehQuAoY4JQGaDeUBd6EiAfQ9SQDNfXAAiWiGANn2HgHsjo8AQZ9mAWukvgDbda0BIiV4AsdFUAAffNoCSRugAbmaxwNGx/wAaFGfBRDIJwLSPcABGu5bAJTZDAA7W9UBClG3A4DmegFxy5EBd7RCAUeKtADglWoAd1JoA8+MKwBiCbYDzGWGARFlJgBfxaYByvGTAD7QkQGE9vsAAqkOAA33uACOB/4AEcgXA1fN3wJagTQDFLoeAo7k0gX26vgB5UUfAq+6hwHtzTQBi08rAv6v2QIf80MA8m/pACwjCQHiclEBBEcMASVpvwAHdTIBUE8QAD9EQQGdJG4DTPEDAeEt+wGOGc4AeHvRARz+7gEEgH4DWt7XAaEPvwBW8EkAdLlRBirxowLT29IDb6KbAs5ldgSnSDgDwgU0BEes8gF9Fp0HkGA7AaJ5mAKLEF8Aw/7IAlGWogB3K5ECy6xOAaXgnwBoE+0B9H7QA+E71QB12cUAmEjtANwfFwINWucBu9RAATxl9gFUGFYAAbFtAJJTIAFLtsAAZPHgALntGwG3ZVIF6iVNAfyGEwTn9noCO2qzAMMLDAJsQusBfXE7Aj0opACvaPAAAi+7AzEMjQDCi7UDhvpoAGFc3gPYlckByvF2A06XQwBnjtoDlPXvAIoqyAJPJWEBe3CnAyOKVwGBHZMD8FdOActhEwGx0RYB0eN/AmJ3UwPSGcYBELOzApBNrAZXmQ4D2L2nBGrpOwMhIfMCK3BwA6F/TwHMrwoAKBWKAmd05ADHX4kDhL6oAZGl6gG3YycAt9w2Av7ehQCP23kCPu8GAOFmNgP6EvYABCKBAYckgwDOMjsBD2G3AKvYhwNkmCsBg/tbBCWRXwIhzCYGsIxTAxeB8wNLkCUCaSQaBnSQrANCuuUDaqHVAS6jRAOUqv0AuxEPANqgpQGqI/YBYA0TAKXLdQDWa8AB83uxAWQDaACy8mED+kyCAdJNKgH6T0YBPvRQAWll9gA9iDoB7lvVAA47YgOmVE0A64MuAjivxQG4PrgES0DPAKyv0AKuSiUCiRvTApN9wgAKWVEEp8tlAxjV0QHr9TYAHiPiAwh+RgDifV4Cm3UUATj4cAHmMEABo1ymAeDW5gEReI8ANwgrAfoB9QFqYqUASmtqAjQENgFZspYBA3h7AfMFWQFy+j0B65lSBUwPEQI47loBX9/mAus0LwZllKQBeM8kBREQuQNJFEoEugtlAi4wgQMV79IBTOyBA25NzAE8SGEDxtn7ASnXzACFkckBOOaSAetkxgCSSSMCa8YUAbVP0gNRZ4gA9mywACIRPAESSnICp6pOAZzvFAOUKagAJ3kcBE6zhgPleYcDrdFiAfJ6vgCrps0C03QwBBxsQgGh3rYBDncVAsIn+QP93+QBtqXGAIW+MAB80G0Ddq9VAQjReQEwq70BwkeGAYjbMwG2W40CMJ9IACN29QNvuuMBOokfAIksowByZzwCB9WWAKIKcQPBaEgAyYN0A7FPXALK+tUCXMG9AYH/IgbSvJcChxEUAxNlUwPSzqYE5O5JAZdKAwOnV9cAm7yFA6WBSQDwT4UDsdNRAcpIowLAqKUADqTHAh3/zAAuSFsBpkpmAccqAAPBceMBQRfQAOXYZAEX7xoACuk+AXoKsgEaJK4BZNvHAS2jvgIPqCoEpTnGAxoaGgR9pecC+mxkAzzleQE5dooATM8RAg0icAJYEKgAJdBpAyLJ1wEnamUCBe9yAChn4gL1f24BPqc6AITwjgAFnlgDgEmeAV1ZkgDmNpIACC2tAE+pAQBzuvcAVECDAEPg/QPOvUAAmhxRBSy4NgNV1OAD/19JAYAh6wUzQlAD+a6bAwOzJQLppF0GW6/9AMZFVwPfai4AYx3SAD68cgEr6ggAqa/3ARZtiQPkticAwKVeAvRl2QCsWGAAxF5jAWnuCwI0fvMAXgFlAy2TAgDJfHwDjAzaAA2mnQEw++0BiPp8A2mUkgG1DcoEGz2nAtiYCALbgi0Bx+b/BTZBVwFcv2EGcPsOAg1pXAEaz40AGM8NAhQyMAG5lHQD0ivhACUiogKj0ioBQxdgA7XWCAH1dYkDQcMyAEsMUwJPjKQACaUkAeRu4wDxEVoBGTTUAAbfDAOK8zkA5nBLBfW3vwHUv0UD5Q+OAgDDxAOJqy8BPz9qBQ+p1gHOrjgFV0mFA6OFjACxDhkBkrg1AwnjoQF32PQDSE3pAJ3uiwE7QekARvvYASm4mQENy3AAkpP9AFdlbQEsUoUB85Y1A12Y6AE6XScDV5PcAU1RDQEgL/wBjRNyA1xrJwN0ENMFuHfRAeLbfwJXaewBoW4XAyOmbgFa7N0DQep0Am8T9AIJ6RoAILcGAgG/8gDanDUCKDxGAafsbwB5uX4B7Y7PAzZ+NADcgdACT8ykAUIXkALZKGwBfsqkAMshAwEBngAAJWC8Ab8xSgBtBAAAXKcKAlrahwHKQq0DlcLiAsj9BgOtZnkCzL9uBDTCBAJQKC0CImaPAQxsxgMPG+gB+0e6AbBucgCOA3UBcU2OABOcxQFcL/wANegWATYS6wAuI70D69SBAAJg0ALH7scBOq+kA5Er5wDC2TQDAt8MAIo2sgJU688A6M8iBDA0MgGlcVkDCS3YAT2tHARupfYCdXNbA39UPAKmkMsEVg3zABYe5AGxcZIBgKrmAvuZgQGQ4SsARucFAXlpfgJV9pQBbSWaAtADWwAxkT4A5BClATbd+QKx0lsAU5LiAkSSugBd0mgCDxmtAOe6JgC9eowB6A1wA2huXQD7SKoEvxffARcDygXgXeQCmJPHAmyqFgL3ZfYDsXwMAZ/+ZgI2BEEAfda0ALdgkwAtdRcCg7/5AI+wywKHtzYBkeqxAJJlVgEZe48BIdGYAMBaKQJSD30B1KxSANepkAAQDSIAINFkAVMS+QHFEewBxrrmBDCgsAFudmED7GjrAk47XAJE+QsBIqxKBRJ2RALdfKUDs0IjAUOu9gArSm8BfZBWA+PqWwDy1RgCRCzrAdu0IwAI+AcBZS9cA+/NZgFx5qsBH7nJAcH2RgN5EbsAhkbHA5QDlgF0P2cAQWh7AdM2EwEGjVgAQIbzA4c1ZwKoG7QEsDEYAm42pwTCPdcBHgFsATwqRgC5A6IDwZUoAfZ/JgK9dyYBPHcIAWCh2wEpy90BsfKkAfSfCgB0xAAABV3NAn9/swBq7fYDlKLZAVYlFAKL7sAACQnBAGEB4gAdJgoAAIg/AeRI0gIlhlwBO9rQBWckVAMKBcED8a89Ab6pLgWyk5MDb76LBnusHwICS/wC1iQPAq4bGAH/RZUBbYF2AMtd+QCKiUACJUYGAJl03gChSnsAwWNPA3U7XgE9DCsBkrGdAC6TvwAQ/yYACzMfATw6YgFuwk0Bmlv0AIwokAGtCvsAuNEyAmuCTgDktFoErQf6Ah6uPAQoqx4Cc2NSB3TBiwG6rcYC2W84Arl72AD5njQANLRdA8gJWwE3LaYCg5vLATnobgA001kB/ACiAQlXtwB+iCwBXnr1AFW8qwGTXMYAAAhoAB5frgDd5jQB9/frAYiuNQMiFcwBNOPWBedSwgALMOMDqUm4AcX7/AIrcCICgmWDB0aouwKDh30DiWhhAe64qAPyaFQBhtjiA4qQ7QC8iZYBUDiMAVWppwPBThkB2xG0AxANwQBiidQDjOCXADH0rwDBY68BEmOaAf9BPgGb0jcD8fQDAfkOlQCeWNkBis+GBvnoHAItnPsDqji4Ae4z6gSNioMBGP7zAQrJwgI+YUsE0e+iAsDIHwF11vMAGEfeAjUo6AFLt28Cjw5XAdVPiAPXxNQAhBuMAoIF/QB8bBMDG9dLAEzeNwLotj8ARKu/AjNv3gEJaU0DT6rrAI8YWAMs53kAboHgBTz2VAL8LtsD7kwhAjCUEgLlJUUCQoYWAo2bXgIendMC1CoeA/Hj9wL7sA0BJgAfAvD0/wGpLQoC/N75AN5yhAD/LwYBs6OzAVRelwFZ0VIC5DSpAdTsAAHWOOQBhneXA2/JwQBToDUCBZdCABKiEQDpYVsAcAVOBbR4NQF0Xz8H63W5AL9+iAOPd+kCtjlhBS7JuwGmpXcFLGR+AhViBgKQll8BdzaYANFiaACPbx4Ct5T5AOvYLgD4ypQBOF8WAPLhowDW9+gDRqsTAWb0MQNTZ10BQ3n0AVLgDQApTysD+M6nAdY0FQK/IBYB5G88BGRKJgEVW1QCHBwNA8Tn1wLzmsgC3ontBNKEDgJeQM4DED73AdaDeQFdF00Azcw0AlC9iAC024oBjxJeAMwrjAK7r9sAb2KPA5Y/ogHAMkcCEpI1AJItUwKxUu4BD4VUA+HGXQHIYRQDd3YjAXEy5wOh5ZwBwBoMBHEncwHN1IYExNmgAXOBXgLG19sBSt/5Bfx0tQPm12gD44L2AaZ1VgAOBQgA7x09Ae1XhQF8kokCy6jfAC6o9QCaaRYA3NShA2pFGAF22rUD8FTGAYF60wOMCJkBvbF2AGBZsgD/EDACeWBpAXQ26AMhfmkBuUOmAOg0igHSkwwEGDYHAisP1wYx7C0CvUSBAWqT4QIbXS0C640PARE9oQDcc8AA7JEYAm6oqQDgOj8DfqS8AFLqSwHgnoYA0URuAdmm2QAz4aYBu8GPAQ8HWAMJzYwAdcCcARE4JgAbfGwBq9c3AV791ACbh6gB0LKZBphESgLnPWACaIQ7AiBMxwG9sIIBCGgZBknGZgHoAXAEa9wUA1/mRgCMwoUBOJ6kApEGUAGoxGEBVbeCAEae3gE77eoBXxkaA+evYQELefgCVyPCANu0/AJJCOMAw+NJAbhuoQEw6aQBgDUvAFIOeQPAvjoAHa51A4MXIAInCoYFFTMZA+4LsANtOZICdI/vBZxldgE1VEwEzLgSAS8ESANNcFUBwDJCAV0QNAEHaYYADG1IATmc+wCQI8wALKB1AjFrwgDuQ6UDbm6iAJ5TKAJL1uoAOtjNA6pgkwEn43IBsOPxAEb5twGIVIsBKXr3Ao4JdQGwrokGR/ePAuu5fgM9GfcBLEA4A6D0BgIhOTgFaMpTAm2T0AAGZwoBSYpBA2BQZAHVriEDMYZKAW2XggJuVKwAVMdLAvc7cAH117IBCbdfAO4bCAKpzdwAw+WHAGJM7QHhWxoBUtsnAeC+xwHZyHkBPrMIA4tBzgKxz1cC+fwuAWdZbgH9vZ4DjtaeA5/1NgMzt1wBFcjCAX8hcQHRAf8A62orA6Y06ACd5d0AMx4ZAPrdGwFBk1cBTnvEAEHE3wFMLBEBVfFEAMq3+QNA1NQBCCGaAUc7UACvwjsDjEgJAGSg9ADm0DgAKBlLBk7CwgASA8gCn59zAoOP9wFvXTkDOO0LAYbehwN4o2wBeyu+Aei9zgJPtkgBz/bgARE8CQChzyYAjW1bANgP0wOHTm4AYqNoAxRQeQGasrcBf48EAGg8UgLVEA0BX+4hAZ6U5gF+gT4DMv/SAT2N7AKcN+ABcif0AMC8+gHjTDUEYVRRA6vLPQKSMjcBy+u/BDPF9AJXK9MCGr93ALznmgBCUaEAXMGgAfrjeAB7N+IAuBFIAIWoCgIVh5wBKBlnAy/KOgCnlVEDu4bvAOu1vQLYi7wBSTBSAC7a5QC9/fsAMuUMAdKNvwGA9BkBlud6AlUvvQGDtxcDJLKWATKJ/QTHTh8CFWkyBIE8AAKDo1sGFee7Aq1P7wCdZqQBv1IUARi1ZwHvCeoAAXukAYTpAAPJ8vIAPLr1APEQxwHNdJ4Cvn1bAd9WzwB5JecB4gnGAw6Z7wF46NkCSnBSAF8MOQIy1mkBgdxhBcZiJAKb0QwCCdQ0Ati0NwbSqugB1xRUA5z6hwCdY38G/80pApUkRgE2xMkBVnQAAuqrlgAbo+oAyoe0ANBfAAJ6nF0Atz5LAInrtgDM4f8D1YvSAQFzCAMcDG8ANJwBAP0V+wEkpR8CC4LTAGoSNQIpY5oADtk9AtcLXAHHxXACkibHACT8eAJqqU0CAHufB81LZgKir8QEKwHwAHi6sAIMYkwB7HzxA+eSvAHHYOAAzB8pANDIDQAV4WABrpzEAPfQfgAruPQCAatRAFVzngA2QC0BEopyAIdHzQDjL5MB2udCAP3RHAD0D60B8w52Bg6W0AO3FjIHVHDPAUpx1wU+kisBA+ETBuEXPgEN/9YCLAjNAUTFlwLRUtcB9Pj3A3/4RgDh91cAWnhGANX1XAANheIAL7UFAVyjaQEGHoUC57I9AeWVGAMRMZ4A5GQ9AnPz+wFMS1wBUduTAUuj/gKM1fYAwiWYAmAsZALIJTIF0/Q5Aq2rtwf3SnACpZweBN3dYQHyXUkC+mVkA9jZXQP9irsBjb40AzrLsQHHXjQAc3KeAaSYaAF+Y+IBdZ30AWvIEACuWuUAeQZYAJwgXQJ88dMBDe2dA6SaFQG34BYD+RiYAXBNHwD3qxcB2rHMAzOJkQHBtnIE3+qVAglvZwXIgQQC7Y5OBDMGKANs1aUCO8/9AivXRQBgYQABMC3KAHh5FgHqizABxi0iAbUyGwGD0lsBLTaAAK97aQHGjU4CQvTvAfQ2ZwJNJvIBAVz5AvquVwGKP5AAGGwbASFmEgEiFpgAL+V2AjGPYwKPqZUFdR6YArEIeQEInxICWWXmA4AddwBEJAsF57c3AgT/YAOgKcEBPoveAA+z8wD/ZA8DUTWHAIk5lQFj8KoBFebkAjC0UgEqUisAbvXZAMd9PQAu/TQAjcXbANOfwQA3eWkCthSBAKl3qgPKsosBdCi2A6sNygFAspQEB88rAHo1fwVJoTAC4taABlQL8wFjVgcF9ESGAT0rFQGYVF4BvTz6Au526AHViCUBcUxrAVxoZAGQzhcBbZaaAeRnuQDaMTIChk2LAbgBTgAAoZQBYB3pA86UlQGfqAAAW4CrAQUcEwIKb/cAFLuWA4nolQJ0PkQDPti8AerqIAYbOaABGAzxBag8vwIfg40D7J97AUvFXgJz/gMBW7NhAnhhXAGpcA4AFZX4APjjAwBQYG0AS8BKAQxa4gGOakQB0HJ/AXEq/wJJGkoB9rOWAniMPACTRsgD1SihAaC8yQOMQYcB33P8AD4vygKzlf8CgTftAqQRugMJqcICm23aA2+MewFngN8CsI5sAWYl2wN/TRIBbmwXAVvASwCu9RYDA+w+ASpAmQHjrf4A7XqEAX9ZugF7UoAC+1SuAFqzsQHz1lcBZjyiA8+CDgEKgosAzoHbAV3ZnQPu5uYBYXOfAqNrXwIy2gIB2H3GAYvKgAYJX0QDNQldAq2ZBgPKrGAERKBuAsImMQIaUNUAdn1yAEZGQwEOjkkDgnq5AfIUMgKB7SgA0p+MAcWXQQFUmUIAw35aABDu7AF2u2YBAhiFA7pF5gA4xVwB1UVeAU+K5QHOB+YAy2/mBVrpdwEIWQcFAWIBApNKhQcx9rQB47FwBTm9bAHBy+0GE9HDApMKIwFWneIAH6OLAjcHSwE9WnQAtTypAIqi1AJQpx8AzVpwAyBw4wBAl3UBseBJAa2Q2QPlzE8BFU3oA3FO6gDgOX4CCDGNAPKTpQFotowBlIQMBXpEfwLgVycF+mwIAsXBjwF5h88BqxZGBDFEdAFkrygH9mnpAqbLBwBuxdoA1/4aAqfi/QAfj2AAC2cpALeBywJj90oB1H6EANKTLADH6hsBlC+1AJtbngE2aa8BAU6RAmWaXwCAz38CM3zsAYFURwDd89MAharPAN5qxwC3VF4GWsg4AYm2cwWNYJIChIjkBGASlgI2+0IEi2YEAspnlwAeE/gBMrjPAMrGWQA3xeECqF/5AUFBRAO76n4Apt9kAXDv9AB9F8IAOie2APQsGAKuRLMBl3aaAbCiggDZcswCrH5OASDeHgMjAlsB747zBAjr1wICq5cFF9f1AacvpAbvks8CRIG0BEPzcQKPNUgC+i0OAhduqABERE8BbUZfAq1bkAEgzl8DiCkHARK7mQIi/3ABCJG5AjGdJQD4bzEBZgi+AenzqQE8VRcASie9AHQx7wCt1dIALqFsAZ6WJQDEeLkBD2IGA5jDPgFg5kcHZD1MAhnU7AOjYRACxTuSBKIXxAA4GD0EtGLBAvuT5QNhvRgBLTbOA+lS9gC3ZyYBbT7MAArw4ACSFnUBjZp4AEXUIwDQY3YBef8DAUcGwgB1EcUBfA8XAJpPmQDWXsUDuDeTAT3+TgJ+UpkAbmY/A2tSoQFou9QFT4onADz/XQNHDLoA0vsfBb2nkAPiLBMCf0PoANb5awKHkVYBgy6wAL274wHPFowA2dN0ADJRugKK+h8AHkDGAYebZACgzhcCuqLTAQ+8PwD+0DEAVVS/APHA8gGYfpEB6qKiAeVh2AFAh34Aq5TfBTMAKwMaJ70FP4juAK/EuQBi4tUDfZ/0BeGvPAKf6Y4Fs/PPATKYWQEfZRUAkBmkAoq/0QBbGXkAIJMFACe6ewM+c+YBXKfGA47V3AGznBMDGEJ6ANag2QMBLT4BaU+SAjKJYwFWZOcDrpHoAWS4AQOtCX0APyWhASRyjQEv3o4D9LqaAAWu3QI+cpsBhjegBU8fhwJ9+rMF69otAgEckQEQk0kA+b2EARG9wAHejsYDRxQPAfk17QIOCxIAG9NxAtRrOAGbk5IDX34wABfBbQElol4Ax535AheAuwHMMbICXKQqASp36wFYt+0Bx9IBA2r+KgLlCmMDoQDiANvtWwSAsssCzzJfAs3QXwP1v1kCbepPAZI98wAUenAB9fa5AmYEewDpY+YB21v8AcbeFgOy9ekB0vHqAG/6wAFVVIgAZToyAYKtnAJ2LTMBdekQAvFa1gBen9sBAwPqAWFMXAJPNuYA8uPnBjMY3wFwOHYBFIQBAarS7AQ38Z4BuXMTBwblrgAwLAAFcXKmAfNI4gPMWfQAieNLAfitOABKePYCdgMLAVB4xgOHemIBkfHdAW3CTgHM8UYB1sipAWC+LwMuZ64BYlxIAnXptAHAI+kCGeUgAd38xgDMK0cBtFSsBIVmvgJu7mEG5CjmAuLNQAbGDOEAphneAHFFMwGOnxgEprhKAgrgdAKd0OkAwXR+A9MLhQEVOowBzCQzAeceKwDrRrUBPziSAqgSVAHPAQ0DxzKwATPV9QKn0WEAv0c3ACJOnADokDoBuUq9ALqOlQI/RX8BjsuTB66XvwKH58sGobaJAKF++wLoIEIARM9CBB0cJQJccmAB/lz3ASyrRQDKdwsBu3YyAf9TiAFGUhoARuMCACDreQG1KZoAR4blAsn/JAApmAUAmj9JASG2fAB53ZYBGczVASmsVwBanZIDbIIUAEdryAPyZr0A7sKRBixYdQIHzuMEvm79AWyAFAaEVTMDh7FwBdciFgOBENADeJWqAl8TFwGmUB8BcPB6AOiz+gBEbrQC0ap3AN9spAPOT+kBGuXiAtBiUQFPRAcAg7lkAKodogMQomsBOBULAWTItQF+QaYBpYbMAGinqAABpE8AbIc7BUUygAFldw0C4gaHAqGOsweeZN4CGuDbBZ1dwwHpjYkAEBh9A9vOLwNgEWIBc24MA19zTQBb4+gD9/5PAVvlBgJXxosAzkuBAPpNzgGN9HsBikXcACCXBgGDpxYB7ESnAsa9lgCjq4oDMrwGAV4diQKT4rMAomvQA4UfUgGWZS0DgMrhAt9IkwQvipcBwkDOAuzangJpHYkC/L3pAWcPEQPBYf8Asi2pAsXhmwAnMHUDhmpzAGEmtQCWL0EBUoLlAvUmgQBJ75oCWmN/AKFvIQPt2fIBgrnDA9S/ngEoltoAhKmDAFlU/AGrRoABffjLAgAytAF7TFUF+m9QAmJC7wOZ7bYB3H6FBkjMYwFAk3cDYjinAzz4lQNzm+QB7CsOAkSJCwEV+vEBW3qPAcz58wDUGjwBL7awATAXvwHLeZgCLErVAT1aEgL0o+YBuGp0A1IjnwAMIQIDTyI+ABBXrgOsZVUAyiRRBp5FzAE/4bsEOc5eAlWQLwDlVvUCPpG+ASUFJwJs+xoEiJPqAKJ5kQOPdM4BxOi5A7a+jAFIDP4DihTyAala7wNgQrsB9LWHAt2INAD1BTMCyi9OAJhl2ABJF30A/mAhAevSSQEq0VgBB4FtAHpo5AKp8ssA38yHA8kc6QFABn8EnpBHAmOMXwRNlg0C+mt2AbY6fQEAJmwDjL3RAfWafQFxo1sBeE++A4XvbAFLL/gAo+TvABFvCgBYlUsB1uvvAKefGAEcl2wDatG8AOnnYwIbypQBrSOKA20YRAEBRbUAa2ZSAGbtBwBcJO0ByqJTATfKBgOF6ocDF/reAEFeqAL0+NIBpmzJAv6hbwLMCP4AiA10AmSwhAMq134BsIWCA51PlABD4CUBDM4VAT0ibgHtaK8BT4RvA42uSABU5bQCaLOMAED4DwPoihAA9UN7Atl51AE+X9oB1YWJAY62UgMvHAsA4XKNAdGvTAObtZYHuOUDA6KdbwXmvYsAd8q+A9lqQAFD6z8GXhqsAbsvCwHXEvsBUFRZAEQ6gABecQUBXIHQAWAPUwIIHLwA7wmkADzNmADAo2IDtxI8ANm2iwBtO3gBA8D7AKnS8AEkrFwCk9P1AbJBNAD9DXMApq7OBXG8lQHsWq0EKsfAAVdscQQzI0wAQhmUB9sEBwOV8XIDvdHoAk8yxwCXltUBEUokATUoBwATh0EDGaxFAK7tVQBjXykAAzgQACegsQHIatoCuERUAVq6PQJCj40BDPSmA2JyxgDHbqMDwBK6AHzv9gFuRBYA3OouBdM8awJoKmkFDeaYAgYFgwSMaJoB1AMGBILkogGyZBwF5ntVA7sO3wH9YOYAJpiVAWKJegDWzQMD4ZizAQWFiQCeRYwBcKKaA7PzrAEIvXMDji7cAdSG4QN9HUUAvCuJAfJGCQBazP8D5qqTABc4EwI3fZ0BCrPaA062/QEl1L8FKOt8AGCXHASGlL4AzfknBjJgiAHTLIgDQtGDA/yCFwPagBQBxYF2AGxlCwCyBZIBPgdkAbTsXgIbGqQATBZwA3dmTwDKwOUByLDXAClA9APNuE4Apy0/AaAjAAE6DI4DywmQAdpe5QF6G3AAqmltAz/QSgH6fzcFAeLGAitM0QSWmE0B0RcuBcirRQEr0+cEvSXgAeLEPgOotd4BIdMRAHfxxQHkI5gBFUUoAbHioQCUs8EA28L+ASjOMwHnXPoBQ5mqABWU8QCqRVIBeBLnA1tyAwC4PuYA4clXAZFgogO08twAmrvdBeE+qgE3ftkFdA3jAbIs7wScjZsBj91TBOrR0AAqEaUB+1GFAnz1yQJg0xgBUtamAJokCQH3L38AWtuMAaDZJgLTkz8BQVSUAc8DAQDThlkBf056Ad+bAQNRiEoAspzQA7kZMQHdA9IB5Za+AVSiNAMoVI0BNntUBlsRlgB3ExwFHxbXARsXzAON8TQD4jR9BBxMzwDXp/oGraTmAjfPaQFtu/UBoCzcASllgAGmEF4AXdZrAXVIAAJPPeoBeK99AIup+wBOJ5MC+cQxAaSzbgLeRrsBFY59AZqzigF1sCoBCq6ZAJxcZgCoDaEBaRAgBPnFtAHKoywFViAkAqCZFAd5/A8CGONQBDtYjgIQFskBms1NAyc/LwAIeo0AgBe2AssnEwEDcB0DFiSMAdHqdAI0Mj8BeKtoA5/bXgBXUg4C5ioFAKWLfwJVTiYAgjxCAsoeLQEtxHoB+TWiAYePZwLW0nIA1AegAqiYKgNtLfYEjYOHAYJHzAci4gsC/xvyA+CK1QH2LtgC9AO3Amz8SgHOGjABzDb2A9LGJAF4IzIANNjKASWLgQLxSZQAQ+eNAykvzABOdBkBBOG/AQWT5AA6WLEAeqXlA/tTyQHfp2ABsbieAfFpswH4xvAAckLLAf4kLwIsGHMHdT7+AMThugJ6jawCGVUpA+FvtwDV55cEAzsHAe6KlABCkyEBHvaNA9CNdAFncB8AWKGsAFPX5gIub5cALSY0AYQtzACKgG0C6HWGAfK+rQLw7PAAUn/sAiffoQFttuEDeq7vAIfykQEz0ZoAgwNzAtik/AE2nEUFU17/AedJLQUTE9QBX8U7Al/7IQIlx0kBQKz3AXV0OAPjERIAPopnAfblpAHzdskCVSCfAWwiiQFV07oACsHBAnnCsQB67mYDodqrAGzZoQGeqiIAsC+bAbXkCwEHnAAAEEtdAM5i/wE6miMA+fK4BkF1QgPk5XsEyCpuAoXksgK5bHYDOBOaA1GpPgNwj3MF7sQyAa0wwQOSAlQBlYaTAl7oSQBt4zQCvokKACjMHgJLNGEBo+t+AP58vABKthUBeR0jAfAeBwJU2tYBBlSWAlAbdQGfn5gCQRjdAeIKPAGNh2YAvb2WAXWzXAKDFogDd8ccAhSBTwa0CUEC2aOpBPWTxgFqJpABTq/NAcMF+gIuWB0Boy/MAyo3BgGChs8Cc2TWAGCMSwFq3JAAwyAcAaxRBQG0szQDJFTLAKpwrgALBFsARfQbAXWDXAAhmK8Di5lrAfqHKwJWigQBs+qTAniYVAPLZZsFnAkZAkdqEQJrmQABvOW6BMAIsAGtldEE7YIdAunWfgE94mYAOaMEAcZvMwEsT04Bc9IKAdkJGQOdi8YB0lK7Ak+FUwCKgeYB84WGASeIEABNa08BtlVcAbHMygCjR5MDl0W+AKwzvAH60qwBwPJxBVhZGgM+Qm8GcpgqAqAnGwM1UP4CadFzBWZ8YQLc5mIDHucGArLAeAIO2csBe55PAHCR9wBc+jABo7XBASQvjgKPvaUBLZLwAAZLgAApncgCVnnVAAFx7AAFLfoAkAxSAB9s5wDh73cDpge9AbrkhANtvSIASyzMAaI0xQJNvPEGNxSNAvOSLwXNZDMCfGuUAhrDTQKX/VoFBo+QATMlHwAidyYBBsV2AJm80wCXFHQC9EE0AbP9bgEvsdEAoWMRA3XeygBqs/wBezZ+AZA5vwA3unkACvOKAM3T5QF8nPECk5y5AeITvAN7KSABDCLOAhA5UwLLFiUDKWBiAnZmuAEDvhwCbVLaA8fMwAHIkXYEdMySAnEgYgHAwnkAaqH4Ae1YfAAX1BoAzataAfcw2AGNJeYBe8sAAp2oHgHD+BUAcLsHAUqF7wNJ4/MB+ZNGANZ4ogCnCbMDFZ4SANpN0QFhbVEB4SGzAzg0OQFArNID+EfRAY2p7gSdvZkBrf5nAmEhDgKMTOYDcIs0AQ861ACo18kB98zXAd9EoAE4mrcCLud5AGqmiQBRiIoApSszAOeLPQA5XzsCdWIZAZY/7AFevvoBqLlyAQX6OgFKaWEB19+GAHFjowGAPnAAPWqTBKLDCgIgzbYE1Q6uAYAm5wM0tt8AYiqfA/YNKAK70rEFBRUAA/89lAKILYEBWBp0An0mcgD7MvICeIaAAcv5pwKk69cAyrHzAIWNPgDwgr4Bbq//AAAUkgEl0nkBBieCAI76VAGMyM8ACV9oAQr0rgCG6H4AlAF7Ag/BlQHn6e8F1EZwAft0oALx3twBzFXjBAa5OgJ19z8Fc02xAT71yAI+EiUBajXoAjHd0wCi2wcCAV4rALY+tgKfTsgBhoyqAOu45ACvNYoCTzpNAZfJAgE/xCIABR64AKuwmgB5O84AJmMnAKxQTQL/hZcApyHxAl393wErcvwEa345A8coDQcl5RsBJu8XAZd5MwOXlvgECequAXb2BALH9SYARaHyARCylgBxOIIAqx9pABpYbAMwKmoA+6lCAEVdlQABOf4ApBlvAFq8WgPLBMUAKNUyAdRghAFXirQC45J8Abf29wBBdVYB/WbSAv15JAKIcwMHOhjYAIYSHQQ64mECr45HBAbRoQC9VDMGmfpIANVU6wMs3uAA7pSPA6kqNQFNp3UAugAoAXyxZwNE4UIA4wdYAUusBgCWLeMBECRGATECCQOKwRYAj7fnAtlFMgDsOKEB1YMqAIqRLAKH5SgBHj8jAzyR9QFkwAIC56dxApdoJgF5udoAeYvTAnbwIwJAvdkCurOiAaC75gA++A4BO05hAP/3owHgO1sDakc6AfAvIQEydewA27E/AvNaswAQwtcDvEMyARaHgQBovSUBuDnCACM+5wHb+GwADOeyAI9QWwGDXWUBkCcCAf/6sgAFEewCiiAuAsu8JgbzczQDvXFJAr5sRQEVRfUBF8uyAJdjqgBB+G8AJWyZAz8lRQAAWD4CWJSQAb5E4AHxJzUAKcvtA5B+wgHKKv0DGGOXAGH93wFKczEBBa9IAzqwywB8t/kB5ORjAIEMzwKnwMMBubAQBpbqqwJMJVUDIHiHAY3C4wEf1joC1Lt9A+cuPAG9dCoClrITATM+7QLL7MEAwug8AKwinQG8ELgCZgNfAYzpJAIoGQsBFMOmAHb1LQBD1ZUDngwSAbqk4wGgGQUADE7DASvF4QAwjikCw5s8Ad7HEgGRiJwA/HWpApDi7gLuF2sEbLW8AeVwMQJIqu0B5rfjA0/cFALBa38Ffs1lAC40xQHSqyQBVwNaAzeXjQBgu/8DKU7IAP5GRgH0fagAzESKAXzXRgBmQsgCEDTkAHXcjwLK+HsAOBKuA7mXpAEy6NABoOQrAfgdGQFEvj8A1AUQAGcAAAAuBAAACQAAAAAAAAAEAAAABAAAAE0AAABWZWMgaXMgc2l6ZWQgY29uc2VydmF0aXZlbHkAAJgQABsAAADZDBAAYQAAAAEBAAAZAAAATgAAABQAAAAEAAAATwAAAEludmFsaWQgVVRGONkMEABhAAAAfwAAACQAAAAAAAJBQkNERUZHSElKS0xNTk9QUVJTVFVWV1hZWmFiY2RlZmdoaWprbG1ub3BxcnN0dXZ3eHl6MDEyMzQ1Njc4OS1f////////////////////////////////////////////////////////////Pv//NDU2Nzg5Ojs8Pf////////8AAQIDBAUGBwgJCgsMDQ4PEBESExQVFhcYGf////8//xobHB0eHyAhIiMkJSYnKCkqKywtLi8wMTIz/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////3N0cnVjdCBQZXJtaXNzaW9uc3N0cnVjdCBDbGllbnRCdW5kbGVQAAAADAAAAAQAAABRAAAAAAAAAAQAAAAEAAAAUgAAAEZyb21VdGY4RXJyb3JieXRlc2Vycm9yaW52YWxpZCBidW5kbGUgcHJlZml4aW52YWxpZCBidW5kbGUgZW5jb2RpbmdidW5kbGUgY2hlY2tzdW0gbWlzbWF0Y2hpbnZhbGlkIGZyYW1lZnJhbWUgaXMgdG9vIGxhcmdldW5zdXBwb3J0ZWQgcHJvdG9jb2wgdmVyc2lvbmludmFsaWQgaWRlbnRpZmllcgAAAAAEAAAABAAAAFMAAAAAAAAABAAAAAQAAABUAAAAVXRmOEVycm9ydmFsaWRfdXBfdG9lcnJvcl9sZW5Ob25lU29tZW51bGwgcG9pbnRlciBwYXNzZWQgdG8gcnVzdHJlY3Vyc2l2ZSB1c2Ugb2YgYW4gb2JqZWN0IGRldGVjdGVkIHdoaWNoIHdvdWxkIGxlYWQgdG8gdW5zYWZlIGFsaWFzaW5nIGluIHJ1c3QAwQkQAGcAAACEAAAAEQAAAMEJEABnAAAAkgAAABEAAAA7DxAAWQAAAB4DAAAfAAAAOw8QAFkAAAA7AwAADAAAADsPEABZAAAAQgMAABIAAAA7DxAAWQAAAGYDAAAhAAAAOw8QAFkAAADEAgAACgAAADsPEABZAAAA8gIAACgAAAA7DxAAWQAAAPICAAA0AAAAOw8QAFkAAADyAgAADAAAADsPEABZAAAA4gIAABcAAABn5glqha5nu3Lzbjw69U+lf1IOUYxoBZur2YMfGc3gWzAxMjM0NTY3ODlhYmNkZWY7DxAAWQAAABsBAAAPAAAAbWlkID4gbGVuY2FsbGVkIGBSZXN1bHQ6OnVud3JhcCgpYCBvbiBhbiBgRXJyYCB2YWx1ZQAAAAAEAAAABAAAAFcAAAA7DxAAWQAAABECAAARAAAAaW5zdWZmaWNpZW50IGNhcGFjaXR5AAAAhJwQABUAAAAAAAAABAAAAAQAAABXAAAAdXV1dXV1dXVidG51ZnJ1dXV1dXV1dXV1dXV1dXV1dXUAACIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAxMjM0NTY3ODlhYmNkZWbkDRAAYAAAAAACAAATAAAA5A0QAGAAAAAFAgAAMwAAAOQNEABgAAAACQIAAD4AAADkDRAAYAAAAA8CAAA6AAAAEQgQAE8AAAA+BgAAFAAAABEIEABPAAAAPgYAACEAAAARCBAATwAAADIGAAAUAAAAEQgQAE8AAAAyBgAAIQAAAG51bGxhc3NlcnRpb24gZmFpbGVkOiBzZWxmLmlzX2NoYXJfYm91bmRhcnkobmV3X2xlbinkDRAAYAAAALMBAAAaAAAA5A0QAGAAAACrAQAAPQAAAOQNEABgAAAApgEAAEUAAAAAAAAAAADwPwAAAAAAACRAAAAAAAAAWUAAAAAAAECPQAAAAAAAiMNAAAAAAABq+EAAAAAAgIQuQQAAAADQEmNBAAAAAITXl0EAAAAAZc3NQQAAACBfoAJCAAAA6HZIN0IAAACilBptQgAAQOWcMKJCAACQHsS81kIAADQm9WsMQwCA4Dd5w0FDAKDYhVc0dkMAyE5nbcGrQwA9kWDkWOFDQIy1eB2vFURQ7+LW5BpLRJLVTQbP8IBE9krhxwIttUS0ndl5Q3jqRJECKCwqiyBFNQMyt/StVEUChP7kcdmJRYESHy/nJ8BFIdfm+uAx9EXqjKA5WT4pRiSwCIjvjV9GF24FtbW4k0acyUYi46bIRgN82Oqb0P5Ggk3HcmFCM0fjIHnP+RJoRxtpV0O4F55HsaEWKtPO0kcdSpz0h4IHSKVcw/EpYz1I5xkaN/pdckhhoODEePWmSHnIGPbWstxITH3PWcbvEUmeXEPwt2tGScYzVOylBnxJXKC0syeEsUlzyKGgMeXlSY86ygh+XhtKmmR+xQ4bUUrA/d120mGFSjB9lRRHurpKPm7dbGy08ErOyRSIh+EkS0H8GWrpGVpLqT1Q4jFQkEsTTeRaPmTES1dgnfFNfflLbbgEbqHcL0xE88Lk5OljTBWw8x1e5JhMG5xwpXUdz0yRYWaHaXIDTfX5P+kDTzhNcviP48Ribk1H+zkOu/2iTRl6yNEpvddNn5g6RnSsDU5kn+SryItCTj3H3da6LndODDmVjGn6rE6nQ933gRziTpGU1HWioxZPtblJE4tMTE8RFA7s1q+BTxaZEafMG7ZPW//V0L+i60+Zv4Xit0UhUH8vJ9sll1VQX/vwUe/8ilAbnTaTFd7AUGJEBPiaFfVQe1UFtgFbKlFtVcMR4XhgUcgqNFYZl5RRejXBq9+8yVFswVjLCxYAUsfxLr6OGzRSOa66bXIiaVLHWSkJD2ufUh3YuWXpotNSJE4ov6OLCFOtYfKujK4+Uwx9V+0XLXNTT1yt6F34p1Njs9hidfbdUx5wx10JuhJUJUw5tYtoR1Qun4eirkJ9VH3DlCWtSbJUXPT5bhjc5lRzcbiKHpMcVehGsxbz21FVohhg3O9ShlXKHnjTq+e7VT8TK2TLcPFVDtg1Pf7MJVYSToPMPUBbVssQ0p8mCJFW/pTGRzBKxVY9OrhZvJz6VmYkE7j1oTBXgO0XJnPKZFfg6J3vD/2ZV4yxwvUpPtBX710zc7RNBFhrNQCQIWE5WMVCAPRpuW9YuymAOOLTo1gqNKDG2sjYWDVBSHgR+w5ZwSgt6+pcQ1nxcvilJTR4Wa2Pdg8vQa5ZzBmqab3o4lk/oBTE7KIXWk/IGfWni01aMh0w+Uh3glp+JHw3GxW3Wp4tWwVi2uxagvxYQ30IIlujOy+UnIpWW4wKO7lDLYxbl+bEU0qcwVs9ILboXAP2W02o4yI0hCtcMEnOlaAyYVx820G7SH+VXFtSEuoa38pceXNL0nDLAF1XUN4GTf40XW3klUjgPWpdxK5dLaxmoF11GrU4V4DUXRJh4gZtoAleq3xNJEQEQF7W22AtVQV0XswSuXiqBqlef1fnFlVI316vllAuNY0TX1u85HmCcEhfcutdGKOMfl8nszrv5RezX/FfCWvf3edf7bfLRVfVHWD0Up+LVqVSYLEnhy6sTodgnfEoOlcivWACl1mEdjXyYMP8byXUwiZh9PvLLolzXGF4fT+9NciRYdZcjyxDOsZhDDSz99PI+2GHANB6hF0xYqkAhJnltGVi1ADl/x4im2KEIO9fU/XQYqXo6jeoMgVjz6LlRVJ/OmPBha9rk49wYzJnm0Z4s6Rj/kBCWFbg2WOfaCn3NSwQZMbC83RDN0RkeLMwUhRFeWRW4LxmWZavZDYMNuD3veNkQ49D2HWtGGUUc1RO09hOZezH9BCER4Nl6PkxFWUZuGVheH5avh/uZT0Lj/jW0yJmDM6ytsyIV2aPgV/k/2qNZvmwu+7fYsJmOJ1q6pf79maGRAXlfbosZ9RKI6+O9GFniR3sWrJxlmfrJKfxHg7MZxN3CFfTiAFo15TKLAjrNWgNOv03ymVraEhE/mKeH6FoWtW9+4Vn1WixSq16Z8EKaa9OrKzguEBpWmLX1xjndGnxOs0N3yCqadZEoGiLVOBpDFbIQq5pFGqPa3rTGYRJanMGWUgg5X9qCKQ3LTTvs2oKjYU4AevoakzwpobBJR9rMFYo9Jh3U2u7azIxf1WIa6oGf/3ear5rKmRvXssC82s1PQs2fsMnbIIMjsNdtF1s0cc4mrqQkmzG+cZA6TTHbDe4+JAjAv1sI3ObOlYhMm3rT0LJq6lmbebjkrsWVJxtcM47NY600W0MworCsSEGbo9yLTMeqjtumWf831JKcW5/gfuX55ylbt9h+n0hBNtuLH287pTiEG92nGsqOhtFb5SDBrUIYnpvPRIkcUV9sG/MFm3Nlpzkb39cyIC8wxlwzzl90FUaUHBDiJxE6yCEcFSqwxUmKblw6ZQ0m29z73AR3QDBJagjcVYUQTEvklhxa1mR/bq2jnHj13reNDLDcdyNGRbC/vdxU/Gfm3L+LXLU9kOhB79icon0lInJbpdyqzH663tKzXILX3xzjU4Cc812W9Aw4jZzgVRyBL2abHPQdMcituChcwRSeavjWNZzhqZXlhzvC3QUyPbdcXVBdBh6dFXO0nV0npjR6oFHq3Rj/8IysQzhdDy/c3/dTxV1C69Q39SjSnVnbZILZaaAdcAId07+z7R18coU4v0D6nXW/kytfkIgdow+oFgeU1R2L07I7uVniXa7YXpq38G/dhV9jKIr2fN2Wpwvi3bPKHdwg/stVANfdyYyvZwUYpN3sH7sw5k6yHdcnuc0QEn+d/nCECHI7TJ4uPNUKTqpZ3ilMKqziJOdeGdeSnA1fNJ4AfZczEIbB3mCM3R/E+I8eTGgqC9MDXJ5PciSO5+QpnlNencKxzTceXCsimb8oBF6jFctgDsJRnpvrThgiot7emVsI3w2N7F6f0csGwSF5XpeWfchReYae9uXOjXrz1B70j2JAuYDhXtGjSuD30S6e0w4+7ELa/B7XwZ6ns6FJHz2hxhGQqdZfPpUz2uJCJB8OCrDxqsKxHzH9HO4Vg35fPjxkGasUC99O5cawGuSY30KPSGwBneYfUyMKVzIlM59sPeZOf0cA36cdQCIPOQ3fgOTAKpL3W1+4ltASk+qon7actAc41TXfpCPBOQbKg1/utmCblE6Qn8pkCPK5ch2fzN0rDwfe6x/oMjrhfPM4X////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8AAAEAAgADAAQABQAGAAcACAAJAP//////////////////CgALAAwADQAOAA8A/////////////////////////////////////////////////////////////////////woACwAMAA0ADgAPAP///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wAAEAAgADAAQABQAGAAcACAAJAA//////////////////+gALAAwADQAOAA8AD/////////////////////////////////////////////////////////////////////oACwAMAA0ADgAPAA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////IGF0IGxpbmUgAAAAmgYQAGEAAAD3AQAAIQAAAJoGEABhAAAA+wEAAAwAAACaBhAAYQAAAAICAAAhAAAAmgYQAGEAAAALAgAAKgAAAJoGEABhAAAADwIAACwAAACaBhAAYQAAABQCAAAJAAAARU9GIHdoaWxlIHBhcnNpbmcgYSBsaXN0RU9GIHdoaWxlIHBhcnNpbmcgYW4gb2JqZWN0RU9GIHdoaWxlIHBhcnNpbmcgYSBzdHJpbmdFT0Ygd2hpbGUgcGFyc2luZyBhIHZhbHVlZXhwZWN0ZWQgYDpgZXhwZWN0ZWQgYCxgIG9yIGBdYGV4cGVjdGVkIGAsYCBvciBgfWBleHBlY3RlZCBpZGVudGV4cGVjdGVkIHZhbHVlZXhwZWN0ZWQgYCJgaW52YWxpZCBlc2NhcGVpbnZhbGlkIG51bWJlcm51bWJlciBvdXQgb2YgcmFuZ2VpbnZhbGlkIHVuaWNvZGUgY29kZSBwb2ludGNvbnRyb2wgY2hhcmFjdGVyIChcdTAwMDAtXHUwMDFGKSBmb3VuZCB3aGlsZSBwYXJzaW5nIGEgc3RyaW5na2V5IG11c3QgYmUgYSBzdHJpbmdpbnZhbGlkIHZhbHVlOiBleHBlY3RlZCBrZXkgdG8gYmUgYSBudW1iZXIgaW4gcXVvdGVzZmxvYXQga2V5IG11c3QgYmUgZmluaXRlIChnb3QgTmFOIG9yICsvLWluZilsb25lIGxlYWRpbmcgc3Vycm9nYXRlIGluIGhleCBlc2NhcGV0cmFpbGluZyBjb21tYXRyYWlsaW5nIGNoYXJhY3RlcnN1bmV4cGVjdGVkIGVuZCBvZiBoZXggZXNjYXBlcmVjdXJzaW9uIGxpbWl0IGV4Y2VlZGVk5A0QAGAAAABcAgAAEwAAAOQNEABgAAAAbgIAABkAAABpbmYtaW5mTmFOAAARCBAATwAAAL8EAAAkAAAAMDAwMTAyMDMwNDA1MDYwNzA4MDkxMDExMTIxMzE0MTUxNjE3MTgxOTIwMjEyMjIzMjQyNTI2MjcyODI5MzAzMTMyMzMzNDM1MzYzNzM4Mzk0MDQxNDI0MzQ0NDU0NjQ3NDg0OTUwNTE1MjUzNTQ1NTU2NTc1ODU5NjA2MTYyNjM2NDY1NjY2NzY4Njk3MDcxNzI3Mzc0NzU3Njc3Nzg3OTgwODE4MjgzODQ4NTg2ODc4ODg5OTA5MTkyOTM5NDk1OTY5Nzk4OTmHDhAAWAAAAEsBAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAVlLTMyNAAFAGUtMzIzAAUAZS0zMjIABQBlLTMyMQAFAGUtMzIwAAUAZS0zMTkABQBlLTMxOAAFAGUtMzE3AAUAZS0zMTYABQBlLTMxNQAFAGUtMzE0AAUAZS0zMTMABQBlLTMxMgAFAGUtMzExAAUAZS0zMTAABQBlLTMwOQAFAGUtMzA4AAUAZS0zMDcABQBlLTMwNgAFAGUtMzA1AAUAZS0zMDQABQBlLTMwMwAFAGUtMzAyAAUAZS0zMDEABQBlLTMwMAAFAGUtMjk5AAUAZS0yOTgABQBlLTI5NwAFAGUtMjk2AAUAZS0yOTUABQBlLTI5NAAFAGUtMjkzAAUAZS0yOTIABQBlLTI5MQAFAGUtMjkwAAUAZS0yODkABQBlLTI4OAAFAGUtMjg3AAUAZS0yODYABQBlLTI4NQAFAGUtMjg0AAUAZS0yODMABQBlLTI4MgAFAGUtMjgxAAUAZS0yODAABQBlLTI3OQAFAGUtMjc4AAUAZS0yNzcABQBlLTI3NgAFAGUtMjc1AAUAZS0yNzQABQBlLTI3MwAFAGUtMjcyAAUAZS0yNzEABQBlLTI3MAAFAGUtMjY5AAUAZS0yNjgABQBlLTI2NwAFAGUtMjY2AAUAZS0yNjUABQBlLTI2NAAFAGUtMjYzAAUAZS0yNjIABQBlLTI2MQAFAGUtMjYwAAUAZS0yNTkABQBlLTI1OAAFAGUtMjU3AAUAZS0yNTYABQBlLTI1NQAFAGUtMjU0AAUAZS0yNTMABQBlLTI1MgAFAGUtMjUxAAUAZS0yNTAABQBlLTI0OQAFAGUtMjQ4AAUAZS0yNDcABQBlLTI0NgAFAGUtMjQ1AAUAZS0yNDQABQBlLTI0MwAFAGUtMjQyAAUAZS0yNDEABQBlLTI0MAAFAGUtMjM5AAUAZS0yMzgABQBlLTIzNwAFAGUtMjM2AAUAZS0yMzUABQBlLTIzNAAFAGUtMjMzAAUAZS0yMzIABQBlLTIzMQAFAGUtMjMwAAUAZS0yMjkABQBlLTIyOAAFAGUtMjI3AAUAZS0yMjYABQBlLTIyNQAFAGUtMjI0AAUAZS0yMjMABQBlLTIyMgAFAGUtMjIxAAUAZS0yMjAABQBlLTIxOQAFAGUtMjE4AAUAZS0yMTcABQBlLTIxNgAFAGUtMjE1AAUAZS0yMTQABQBlLTIxMwAFAGUtMjEyAAUAZS0yMTEABQBlLTIxMAAFAGUtMjA5AAUAZS0yMDgABQBlLTIwNwAFAGUtMjA2AAUAZS0yMDUABQBlLTIwNAAFAGUtMjAzAAUAZS0yMDIABQBlLTIwMQAFAGUtMjAwAAUAZS0xOTkABQBlLTE5OAAFAGUtMTk3AAUAZS0xOTYABQBlLTE5NQAFAGUtMTk0AAUAZS0xOTMABQBlLTE5MgAFAGUtMTkxAAUAZS0xOTAABQBlLTE4OQAFAGUtMTg4AAUAZS0xODcABQBlLTE4NgAFAGUtMTg1AAUAZS0xODQABQBlLTE4MwAFAGUtMTgyAAUAZS0xODEABQBlLTE4MAAFAGUtMTc5AAUAZS0xNzgABQBlLTE3NwAFAGUtMTc2AAUAZS0xNzUABQBlLTE3NAAFAGUtMTczAAUAZS0xNzIABQBlLTE3MQAFAGUtMTcwAAUAZS0xNjkABQBlLTE2OAAFAGUtMTY3AAUAZS0xNjYABQBlLTE2NQAFAGUtMTY0AAUAZS0xNjMABQBlLTE2MgAFAGUtMTYxAAUAZS0xNjAABQBlLTE1OQAFAGUtMTU4AAUAZS0xNTcABQBlLTE1NgAFAGUtMTU1AAUAZS0xNTQABQBlLTE1MwAFAGUtMTUyAAUAZS0xNTEABQBlLTE1MAAFAGUtMTQ5AAUAZS0xNDgABQBlLTE0NwAFAGUtMTQ2AAUAZS0xNDUABQBlLTE0NAAFAGUtMTQzAAUAZS0xNDIABQBlLTE0MQAFAGUtMTQwAAUAZS0xMzkABQBlLTEzOAAFAGUtMTM3AAUAZS0xMzYABQBlLTEzNQAFAGUtMTM0AAUAZS0xMzMABQBlLTEzMgAFAGUtMTMxAAUAZS0xMzAABQBlLTEyOQAFAGUtMTI4AAUAZS0xMjcABQBlLTEyNgAFAGUtMTI1AAUAZS0xMjQABQBlLTEyMwAFAGUtMTIyAAUAZS0xMjEABQBlLTEyMAAFAGUtMTE5AAUAZS0xMTgABQBlLTExNwAFAGUtMTE2AAUAZS0xMTUABQBlLTExNAAFAGUtMTEzAAUAZS0xMTIABQBlLTExMQAFAGUtMTEwAAUAZS0xMDkABQBlLTEwOAAFAGUtMTA3AAUAZS0xMDYABQBlLTEwNQAFAGUtMTA0AAUAZS0xMDMABQBlLTEwMgAFAGUtMTAxAAUAZS0xMDAABQBlLTk5AAAEAGUtOTgAAAQAZS05NwAABABlLTk2AAAEAGUtOTUAAAQAZS05NAAABABlLTkzAAAEAGUtOTIAAAQAZS05MQAABABlLTkwAAAEAGUtODkAAAQAZS04OAAABABlLTg3AAAEAGUtODYAAAQAZS04NQAABABlLTg0AAAEAGUtODMAAAQAZS04MgAABABlLTgxAAAEAGUtODAAAAQAZS03OQAABABlLTc4AAAEAGUtNzcAAAQAZS03NgAABABlLTc1AAAEAGUtNzQAAAQAZS03MwAABABlLTcyAAAEAGUtNzEAAAQAZS03MAAABABlLTY5AAAEAGUtNjgAAAQAZS02NwAABABlLTY2AAAEAGUtNjUAAAQAZS02NAAABABlLTYzAAAEAGUtNjIAAAQAZS02MQAABABlLTYwAAAEAGUtNTkAAAQAZS01OAAABABlLTU3AAAEAGUtNTYAAAQAZS01NQAABABlLTU0AAAEAGUtNTMAAAQAZS01MgAABABlLTUxAAAEAGUtNTAAAAQAZS00OQAABABlLTQ4AAAEAGUtNDcAAAQAZS00NgAABABlLTQ1AAAEAGUtNDQAAAQAZS00MwAABABlLTQyAAAEAGUtNDEAAAQAZS00MAAABABlLTM5AAAEAGUtMzgAAAQAZS0zNwAABABlLTM2AAAEAGUtMzUAAAQAZS0zNAAABABlLTMzAAAEAGUtMzIAAAQAZS0zMQAABABlLTMwAAAEAGUtMjkAAAQAZS0yOAAABABlLTI3AAAEAGUtMjYAAAQAZS0yNQAABABlLTI0AAAEAGUtMjMAAAQAZS0yMgAABABlLTIxAAAEAGUtMjAAAAQAZS0xOQAABABlLTE4AAAEAGUtMTcAAAQAZS0xNgAABABlLTE1AAAEAGUtMTQAAAQAZS0xMwAABABlLTEyAAAEAGUtMTEAAAQAZS0xMAAABABlLTkAAAADAGUtOAAAAAMAZS03AAAAAwBlLTYAAAADAGUtNQAAAAMAZS00AAAAAwBlLTMAAAADAGUtMgAAAAMAZS0xAAAAAwBlKzAAAAADAGUrMQAAAAMAZSsyAAAAAwBlKzMAAAADAGUrNAAAAAMAZSs1AAAAAwBlKzYAAAADAGUrNwAAAAMAZSs4AAAAAwBlKzkAAAADAGUrMTAAAAQAZSsxMQAABABlKzEyAAAEAGUrMTMAAAQAZSsxNAAABABlKzE1AAAEAGUrMTYAAAQAZSsxNwAABABlKzE4AAAEAGUrMTkAAAQAZSsyMAAABABlKzIxAAAEAGUrMjIAAAQAZSsyMwAABABlKzI0AAAEAGUrMjUAAAQAZSsyNgAABABlKzI3AAAEAGUrMjgAAAQAZSsyOQAABABlKzMwAAAEAGUrMzEAAAQAZSszMgAABABlKzMzAAAEAGUrMzQAAAQAZSszNQAABABlKzM2AAAEAGUrMzcAAAQAZSszOAAABABlKzM5AAAEAGUrNDAAAAQAZSs0MQAABABlKzQyAAAEAGUrNDMAAAQAZSs0NAAABABlKzQ1AAAEAGUrNDYAAAQAZSs0NwAABABlKzQ4AAAEAGUrNDkAAAQAZSs1MAAABABlKzUxAAAEAGUrNTIAAAQAZSs1MwAABABlKzU0AAAEAGUrNTUAAAQAZSs1NgAABABlKzU3AAAEAGUrNTgAAAQAZSs1OQAABABlKzYwAAAEAGUrNjEAAAQAZSs2MgAABABlKzYzAAAEAGUrNjQAAAQAZSs2NQAABABlKzY2AAAEAGUrNjcAAAQAZSs2OAAABABlKzY5AAAEAGUrNzAAAAQAZSs3MQAABABlKzcyAAAEAGUrNzMAAAQAZSs3NAAABABlKzc1AAAEAGUrNzYAAAQAZSs3NwAABABlKzc4AAAEAGUrNzkAAAQAZSs4MAAABABlKzgxAAAEAGUrODIAAAQAZSs4MwAABABlKzg0AAAEAGUrODUAAAQAZSs4NgAABABlKzg3AAAEAGUrODgAAAQAZSs4OQAABABlKzkwAAAEAGUrOTEAAAQAZSs5MgAABABlKzkzAAAEAGUrOTQAAAQAZSs5NQAABABlKzk2AAAEAGUrOTcAAAQAZSs5OAAABABlKzk5AAAEAGUrMTAwAAUAZSsxMDEABQBlKzEwMgAFAGUrMTAzAAUAZSsxMDQABQBlKzEwNQAFAGUrMTA2AAUAZSsxMDcABQBlKzEwOAAFAGUrMTA5AAUAZSsxMTAABQBlKzExMQAFAGUrMTEyAAUAZSsxMTMABQBlKzExNAAFAGUrMTE1AAUAZSsxMTYABQBlKzExNwAFAGUrMTE4AAUAZSsxMTkABQBlKzEyMAAFAGUrMTIxAAUAZSsxMjIABQBlKzEyMwAFAGUrMTI0AAUAZSsxMjUABQBlKzEyNgAFAGUrMTI3AAUAZSsxMjgABQBlKzEyOQAFAGUrMTMwAAUAZSsxMzEABQBlKzEzMgAFAGUrMTMzAAUAZSsxMzQABQBlKzEzNQAFAGUrMTM2AAUAZSsxMzcABQBlKzEzOAAFAGUrMTM5AAUAZSsxNDAABQBlKzE0MQAFAGUrMTQyAAUAZSsxNDMABQBlKzE0NAAFAGUrMTQ1AAUAZSsxNDYABQBlKzE0NwAFAGUrMTQ4AAUAZSsxNDkABQBlKzE1MAAFAGUrMTUxAAUAZSsxNTIABQBlKzE1MwAFAGUrMTU0AAUAZSsxNTUABQBlKzE1NgAFAGUrMTU3AAUAZSsxNTgABQBlKzE1OQAFAGUrMTYwAAUAZSsxNjEABQBlKzE2MgAFAGUrMTYzAAUAZSsxNjQABQBlKzE2NQAFAGUrMTY2AAUAZSsxNjcABQBlKzE2OAAFAGUrMTY5AAUAZSsxNzAABQBlKzE3MQAFAGUrMTcyAAUAZSsxNzMABQBlKzE3NAAFAGUrMTc1AAUAZSsxNzYABQBlKzE3NwAFAGUrMTc4AAUAZSsxNzkABQBlKzE4MAAFAGUrMTgxAAUAZSsxODIABQBlKzE4MwAFAGUrMTg0AAUAZSsxODUABQBlKzE4NgAFAGUrMTg3AAUAZSsxODgABQBlKzE4OQAFAGUrMTkwAAUAZSsxOTEABQBlKzE5MgAFAGUrMTkzAAUAZSsxOTQABQBlKzE5NQAFAGUrMTk2AAUAZSsxOTcABQBlKzE5OAAFAGUrMTk5AAUAZSsyMDAABQBlKzIwMQAFAGUrMjAyAAUAZSsyMDMABQBlKzIwNAAFAGUrMjA1AAUAZSsyMDYABQBlKzIwNwAFAGUrMjA4AAUAZSsyMDkABQBlKzIxMAAFAGUrMjExAAUAZSsyMTIABQBlKzIxMwAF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ZWFtIGRpZCBub3QAAA4EEABIAAAAjwIAAA4AAABFcnJvcgBwAAcALQEBAQIBAgEBSAswFRABZQcCBgICAQQjAR4bWws6CQkBGAQBCQEDAQUrAzsJKhgBIDcBAQEECAQBAwcKAh0BOgEBAQIECAEJAQoCGgECAjkBBAIEAgIDAwEeAgMBCwI5AQQFAQIEARQCFgYBAToBAQIBBAgBBwMKAh4BOwEBAQwBCQEoAQMBNwEBAwUDAQQHAgsCHQE6AQICAQEDAwEEBwILAhwCOQIBAQIECAEJAQoCHQFIAQQBAgMBAQgBUQECBwwIYgECCQsHSQIbAQEBAQE3DgEFAQIFCwEkCQFmBAEGAQICAhkCBAMQBA0BAgIGAQ8BAAMABBwDHQIeAkACAQcIAQILCQEtAwEBdQIiAXYDBAIJAQYD2wICAToBAQcBAQEBAggGCgIBMC4CDBQEMAoEAyYJDAIgBAIGOAEBAgMBAQU4CAICmAMBDQEHBAEGAQMCxkAAAcMhAAONAWAgAAZpAgAEAQogAlACAAEDAQQBGQIFAZcCGhINASYIGQsBASwDMAECBAICAgEkAUMGAgICAgwBCAEvATMBAQMCAgUCAQEqAggB7gECAQQBAAEAEBAQAAIAAeIBlQUAAwECBQQoAwQBpQIABEEFAAJNBkYLMQR7ATYPKQECAgoDMQQCAgcBPQMkBQEIPgEMAjQJAQEIBAIBXwMCBAYBAgGdAQMIFQI5AgEBAQEMAQkBDgcDBUMBAgYBAQIBAQMEAwEBDgJVCAIDAQEXAVEBAgYBAQIBAQIBAusBAgQGAgECGwJVCAIBAQJqAQEBAghlAQEBAgQBBQAJAQL1AQoEBAGQBAICBAEgCigGAgQIAQkGAgMuDQECxgEBAwEByQcBBgEBUhYCBwECAQJ6BgMBAQIBBwEBSAIDAQEBAAILAjQFBQMXAQABBg8ADAMDAAU7BwABPwRRAQsCAAIALgIXAAUDBggIAgceBJQDADcEMggBDgEWBQEPAAcBEQIHAQIBBWQBoAcAAT0EAAT+AvMBAgEHAgUBAAdtBwBggPAAMDEyMzQ1Njc4OWFiY2RlZgAAAAAEAAAABAAAAIMAAAAAAAAABAAAAAQAAACEAAAAYXNzZXJ0aW9uIGZhaWxlZDogcGFydHMubGVuKCkgPj0gNGFzc2VydGlvbiBmYWlsZWQ6IGJ1Zi5sZW4oKSA+PSBNQVhfU0lHX0RJR0lUUy0rTmFOaW5mMDAuYXNzZXJ0aW9uIGZhaWxlZDogYnVmLmxlbigpID49IG1heGxlbgCMDRAAVwAAAIsCAAANAAAAIHsgLCA6ICB7CiwKKCgKCn0pLF1lbnRpdHkgbm90IGZvdW5kcGVybWlzc2lvbiBkZW5pZWRjb25uZWN0aW9uIHJlZnVzZWRjb25uZWN0aW9uIHJlc2V0aG9zdCB1bnJlYWNoYWJsZW5ldHdvcmsgdW5yZWFjaGFibGVjb25uZWN0aW9uIGFib3J0ZWRub3QgY29ubmVjdGVkYWRkcmVzcyBpbiB1c2VhZGRyZXNzIG5vdCBhdmFpbGFibGVuZXR3b3JrIGRvd25icm9rZW4gcGlwZWVudGl0eSBhbHJlYWR5IGV4aXN0c29wZXJhdGlvbiB3b3VsZCBibG9ja25vdCBhIGRpcmVjdG9yeWlzIGEgZGlyZWN0b3J5ZGlyZWN0b3J5IG5vdCBlbXB0eXJlYWQtb25seSBmaWxlc3lzdGVtIG9yIHN0b3JhZ2UgbWVkaXVtZmlsZXN5c3RlbSBsb29wIG9yIGluZGlyZWN0aW9uIGxpbWl0IChlLmcuIHN5bWxpbmsgbG9vcClzdGFsZSBuZXR3b3JrIGZpbGUgaGFuZGxlaW52YWxpZCBpbnB1dCBwYXJhbWV0ZXJpbnZhbGlkIGRhdGF0aW1lZCBvdXR3cml0ZSB6ZXJvbm8gc3RvcmFnZSBzcGFjZXNlZWsgb24gdW5zZWVrYWJsZSBmaWxlcXVvdGEgZXhjZWVkZWRmaWxlIHRvbyBsYXJnZXJlc291cmNlIGJ1c3lleGVjdXRhYmxlIGZpbGUgYnVzeWRlYWRsb2NrY3Jvc3MtZGV2aWNlIGxpbmsgb3IgcmVuYW1ldG9vIG1hbnkgbGlua3NpbnZhbGlkIGZpbGVuYW1lYXJndW1lbnQgbGlzdCB0b28gbG9uZ29wZXJhdGlvbiBpbnRlcnJ1cHRlZHVuc3VwcG9ydGVkdW5leHBlY3RlZCBlbmQgb2YgZmlsZW91dCBvZiBtZW1vcnlpbiBwcm9ncmVzc290aGVyIGVycm9ydW5jYXRlZ29yaXplZCBlcnJvcgAAAL4EEABVAAAALgAAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBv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");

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
