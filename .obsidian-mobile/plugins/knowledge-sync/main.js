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
function compress_pack(data) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_export2);
    const len0 = WASM_VECTOR_LEN;
    wasm.compress_pack(retptr, ptr0, len0);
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
function decompress_pack(data, maximum) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_export2);
    const len0 = WASM_VECTOR_LEN;
    wasm.decompress_pack(retptr, ptr0, len0, maximum);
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
var knowledge_sync_crypto_bg_default = __toBinary("AGFzbQEAAAABmgIfYAAAYAF/AGABfwF/YAJ/fwBgAn9/AX9gA39/fwBgA39/fwF/YAR/f39/AGAEf39/fwF/YAV/f39/fwBgBX9/f39/AX9gBn9/f39/fwBgBn9/f39/fwF/YAd/f39/f39/AGAHf39/f39/fwF/YAh/f39/f39/fwBgC39/f39/f39/f39/AGALf39/f39/f39/f38Bf2AMf39/f39/f39/f39/AGARf39/f39/f39/f39/f39/f38AYAl/f39/f39+fn4AYAR/f39+AGAFf39/fn8AYAd/f39+f39/AX9gBH9/fn8AYAl/f35/f39/f38AYAR/f35+AGAIf35/f39/f38Bf2AFf35+fn4AYAR/fH9/AX9gAnx/AX8CiAIEHS4va25vd2xlZGdlX3N5bmNfY3J5cHRvX2JnLmpzGl9fd2JpbmRnZW5fb2JqZWN0X2Ryb3BfcmVmAAEdLi9rbm93bGVkZ2Vfc3luY19jcnlwdG9fYmcuanMmX193YmdfZ2V0UmFuZG9tVmFsdWVzXzNmNDRiNzAwMzk1MDYyZTUAAx0uL2tub3dsZWRnZV9zeW5jX2NyeXB0b19iZy5qcydfX3diZ19fX3diaW5kZ2VuX3Rocm93XzM0NGY0MmQzMjExYzQ3NjUAAx0uL2tub3dsZWRnZV9zeW5jX2NyeXB0b19iZy5qcxxfX3diZ19FcnJvcl85MmIyOWIwNTQ4ZjhiNzQ2AAQDkwSRBAUFDxoHAwcHEAgJFgIDDwMJBQcTAwUFBQUFCgsCAg0NCxkeAwcFDQYJAwUDCwUHGwUEDQkGBhcFCwUEBQMJBAMGBwgdCQMFGQMBAhULBgUbDQUFAQEFHQwDAwMFBQMBAw4WBQYFDQMFBwMNBwQEBgMWCAEBBQMNBgEGBQYBAgkEDQEEBQUDAgIFBQMDBQwWFgMFBQkDBAcDBQsVFgQEBgcFBQUUBwMDAg0NEhIHAgMNFgUDEhIIAwcHBwcLAwsHBAcFAwQECgcIBgQHBAUFBBYWBAQEBQQEBQULCgUPBQIEBAYEAgIFBwcFAQEGBQUFCQ0HBQUFBAMJCgsEBAUCAgsKFREJDgUECwsLCwEFAQEDBAkJCQkLBAIHBwcCBAMCAgQEBQEFAwQEBxwBBQMWAwQECAcBAwUHBAQEBAQGBgEBBgMDAQQBGAUJBQYGBAQBBgEDAwUFBAQEBgQFBAMEBAQFBQUFBAQCBAcDBAQEAwMDBwEBBAQFBQQEBAYFBAsLCgQBGgQEAwgBAgMBAQMFAQMDAwMDBAQEBAEBAQEBAQEBAwEEAQMFBAQDAwMDAgUDAwYJBAQEBAQIAwMDAwMDAwMDAwMEAQQEBAQEAwQEBAQEBgUDBgYDBgAGAQEGAgQEBAQDBAMEBAMAAAQEBAMDAwQEBgQEBAQEBAEDAwMBAwQBAQMDAQIEAAICAgICAgAFBQAEBwFwAZgBmAEFAwEAEgYZA38BQYCAwAALfwBBnNvEAAt/AEHA28QACwelBBYGbWVtb3J5AgAeX193YmdfY2xpZW50Y3J5cHRvc2Vzc2lvbl9mcmVlAMYBEGJhc2U2NHVybF9lbmNvZGUAqAITY2h1bmtfbWFuaWZlc3RfanNvbgAwG2NsaWVudGNyeXB0b3Nlc3Npb25fZGVjcnlwdAC7ARtjbGllbnRjcnlwdG9zZXNzaW9uX2VuY3J5cHQAvAEXY2xpZW50Y3J5cHRvc2Vzc2lvbl9uZXcAgAIiY2xpZW50Y3J5cHRvc2Vzc2lvbl9yZWFkX2hhbmRzaGFrZQC9ASNjbGllbnRjcnlwdG9zZXNzaW9uX3dyaXRlX2hhbmRzaGFrZQC+AQ1jb21wcmVzc19wYWNrAMUBFGNyZWF0ZV9jbGllbnRfYnVuZGxlAAwPZGVjb21wcmVzc19wYWNrAMQBFmRlc2NyaWJlX2NsaWVudF9idW5kbGUAnAEKaGFzaF9ieXRlcwDpAR5yaW5nX2NvcmVfMF8xN18xNF9fYm5fbXVsX21vbnQAwQEPX19hYm9ydF9oYW5kbGVyAwEVX19pbnN0YW5jZV90ZXJtaW5hdGVkAwIRX193YmluZGdlbl9leHBvcnQAyAMfX193YmluZGdlbl9hZGRfdG9fc3RhY2tfcG9pbnRlcgDgAxJfX3diaW5kZ2VuX2V4cG9ydDIA/QISX193YmluZGdlbl9leHBvcnQzALEDEl9fd2JpbmRnZW5fZXhwb3J0NACKAwmqAgEAQQELlwG4A7kDzwG6A/sD+wKfA+sCzQP3A/kD+AP6A54DvgLiAocD0AKgA84C1QHUA+EDqwOEA/0DrAO8A5IEoQPSA9ED/gOtA70DkwTkA5cB5gPGA68CpAG5Ar4DiwT4AfUBrgO/A4MCtgLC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IAEgDEEBajYC7IAEIAEgBUEBaiIQNgLkgAQgASABKALwgARBf2oiDDYC8IAEIAggAS8B6IAEaiIVIBUtAABBAXY6AAACQCAMDQAgASAQNgLogAQgAUEINgLwgAQgASAFQQJqNgLkgAQLQQEhBSABKAI4IANBAXRqIgMgAy8BAEEBajsBAEEAIRMLAkAgCyAFTw0AQdzKwABBL0GMy8AAEKkDAAsgBSAPaiEPIAEgASgCXCAFaiIDQYCAAiADQYCAAkkbNgJcIAsgBWshCyABKALkgAQhAwJAAkAgASgC7IAEIgVBgPgBSw0AIANB+P8DTQ0CDAELIANB+P8DSw0AIANB8wBsQQd2IAVJDQELIAEgDzYCWCABIAs2AlQgASAWNgIkIARBGGogASACQQAQFgJAIAQoAhhBAUcNACABIBM2AhQgASAXNgIQIAEgGDoANwwCCyAEKAIcIgNFDQALIAEgEzYCFCABIBc2AhAgASAYOgA3IANBAEoNAwsgACABKAIoNgIIIAAgASgCJDYCBCAAIAEoAgA2AgAMBAsgASAPNgJYIAEgCzYCVCABIBY2AiQgASAYOgA3IAEgEzYCFCABIBc2AhAMAQsgASAINgJYIAEgCTYCVCABIAU2AiQgASAKNgLsgAQLIAIoAhAhAyABLQAJQTBxRQ0AAkAgASgCJCIFIANLDQAgASgCICELIARBJjYCKCAEIAs2AiwgBEEoaiAGIAUQ/wIgASAEKAIsNgIgDAELQQAgBSADQbzKwAAQygEACwJAIAEtADYiBUUNACADIAEoAiRHDQAgASgCVCABKAIccg0AIAQgASACIAUQFgJAIAQoAgBBAUcNACABQX82AgAgAEF/NgIAIAAgASkCJDcCBAwCCwJAIAQoAgRBAEgNACABIAEtADYiA0EERjoANSADQQNHDQEgASgCREEAQYCABPwLACABKAJAQQBBgIAE/AsAIAFBADYCXAwBCyAAIAEoAig2AgggACABKAIkNgIEIAAgASgCADYCAAwBCyAAIAIgARDYASABIAAoAgA2AgALIARBMGokAAuxNwELfyABLQAMIQIQigRB+ABBBBDiAyEDAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIAIOJgABAgMEBQYHCAkKCwwNDg8REhMUFRYXGBkaGx0eHyAhIiQlJicoAAsgA0UNfxCKBEEBIQRBFEEBEOIDIgJFDSggA0ECNgIIIAMgAjYCBCADQQo2AgAgAkGAgIgINgAADHwLIANFDXoQigRBASEEQRRBARDiAyICRQ0oIANBBDYCCCADIAI2AgQgA0EKNgIAIAJCgICIiJCAgIEDNwAADHsLIANFDXgQigRBASEEQRRBARDiAyICRQ0oIANBAzYCCCADIAI2AgQgA0EKNgIAIAJBAC8AjOpAOwAEIAJBACgAiOpANgAAQZDnwAAhBUEBIQYMVwsgA0UNdhCKBEEUQQEQ4gMiAkUNKCADQQE2AgggAyACNgIEIANBCjYCAEEAIQYgAkEAOwAAEIoEQRRBARDiAyICRQ0oQQIhBCADQQI2AhQgAyACNgIQIANBCjYCDCACQYCACDYAAAx1CyADRQ1zEIoEQRRBARDiAyICRQ0oQQIhBCADQQI2AgggAyACNgIEIANBCjYCACACQYCAiAg2AAAQigRBFEEBEOIDIgJFDSggA0ECNgIUIAMgAjYCECADQQo2AgwgAkGAgAg2AAAMcQsgA0UNbxCKBEEUQQEQ4gMiAkUNKCADQQE2AgggAyACNgIEIANBCjYCAEEAIQYgAkEAOwAAEIoEQRRBARDiAyICRQ0oIANBBDYCFCADIAI2AhAgA0EKNgIMIAJCgICIgJCAgIEBNwAAQQEhBUECIQRBACEHDHgLIANFDW0QigRBFEEBEOIDIgJFDSggA0EBNgIIIAMgAjYCBCADQQo2AgAgAkEAOwAAEIoEQRRBARDiAyICRQ0oIANBAjYCFCADIAI2AhAgA0EKNgIMIAJBgIAINgAAEIoEQQEhBUEUQQEQ4gMiAkUNKCADQQI2AiAgAyACNgIcIANBCjYCGCACQYGAiBA2AAAMbAsgA0UNahCKBEEUQQEQ4gMiAkUNKCADQQI2AgggAyACNgIEIANBCjYCACACQYCAiAg2AAAQigRBFEEBEOIDIgJFDSggA0ECNgIUIAMgAjYCECADQQo2AgwgAkGAgAg2AAAQigRBASEGQRRBARDiAyICRQ0oIANBAjYCICADIAI2AhwgA0EKNgIYIAJBgYCIEDYAAAwbCyADRQ1oEIoEQRRBARDiAyICRQ0oIANBATYCCCADIAI2AgQgA0EKNgIAIAJBADsAABCKBEEUQQEQ4gMiAkUNKCADQQQ2AhQgAyACNgIQIANBCjYCDCACQoCAiICQgICBATcAABCKBEEBIQVBFEEBEOIDIgJFDSggA0ECNgIgIAMgAjYCHCADQQo2AhggAkGBgIgQNgAADGoLIANFDWYQigRBFEEBEOIDIgJFDSggA0EBNgIIIAMgAjYCBCADQQo2AgBBACEGIAJBADsAABCKBEEUQQEQ4gMiAkUNKCADQQM2AhQgAyACNgIQIANBCjYCDCACQQAvAJLqQDsABCACQQAoAI7qQDYAAAxlCyADRQ1jEIoEQRRBARDiAyICRQ0oIANBAzYCCCADIAI2AgQgA0EKNgIAIAJBAC8AjOpAOwAEIAJBACgAiOpANgAAEIoEQRRBARDiAyICRQ0oIANBAzYCFCADIAI2AhAgA0EKNgIMIAJBAC8AkupAOwAEIAJBACgAjupANgAADBELIANFDWEQigRBFEEBEOIDIgJFDSggA0EBNgIIIAMgAjYCBCADQQo2AgBBACEGIAJBADsAABCKBEEUQQEQ4gMiAkUNKCADQQU2AhQgAyACNgIQIANBCjYCDCACQQAvAJzqQDsACCACQQApAJTqQDcAAAxjCyADRQ1fEIoEQRRBARDiAyICRQ0oQQIhBCADQQI2AgggAyACNgIEIANBCjYCACACQYCABDYAABCKBEEUQQEQ4gMiAkUNKCADQQM2AhQgAyACNgIQIANBCjYCDEEAIQYgAkEALwCS6kA7AAQgAkEAKACO6kA2AAAMbAsgA0UNXRCKBEEUQQEQ4gMiAkUNKCADQQQ2AgggAyACNgIEIANBCjYCACACQoCAiIiQgICBAzcAABCKBEEUQQEQ4gMiAkUNKCADQQM2AhQgAyACNgIQIANBCjYCDEEAIQcgAkEALwCS6kA7AAQgAkEAKACO6kA2AAAMAgsgA0UNWxCKBEEUQQEQ4gMiAkUNKEECIQQgA0ECNgIIIAMgAjYCBCADQQo2AgAgAkGAgAQ2AAAQigRBFEEBEOIDIgJFDSggA0EFNgIUIAMgAjYCECADQQo2AgxBACEGIAJBAC8AnOpAOwAIIAJBACkAlOpANwAADGoLIANFDVkQigRBFEEBEOIDIgJFDSggA0EBNgIIIAMgAjYCBCADQQo2AgBBACEHIAJBADsAABCKBEEUQQEQ4gMiAkUNKCADQQM2AhQgAyACNgIQIANBCjYCDCACQQAvAKLqQDsABCACQQAoAJ7qQDYAAAtBASEGQZDnwAAhBUECIQQMbQsgA0UNVhCKBEEUQQEQ4gMiAkUNJyADQQE2AgggAyACNgIEIANBCjYCACACQQA7AAAQigRBFEEBEOIDIgJFDSdBAyEEIANBAzYCFCADIAI2AhAgA0EKNgIMIAJBAC8AqOpAOwAEIAJBACgApOpANgAAEIoEQQEhBUEUQQEQ4gMiAkUNJyADQQE2AiAgAyACNgIcIANBCjYCGCACQYICOwAAQQAhBkEAIQcMbAsgA0UNVBCKBEEUQQEQ4gMiAkUNJyADQQE2AgggAyACNgIEIANBCjYCACACQQA7AAAQigRBFEEBEOIDIgJFDScgA0ECNgIUIAMgAjYCECADQQo2AgwgAkGAgAg2AAAQigRBFEEBEOIDIgJFDScgA0EBNgIgIAMgAjYCHCADQQo2AhggAkEBOwAAEIoEQRRBARDiAyICRQ0nQQEhBSADQQE2AiwgAyACNgIoIANBCjYCJCACQYIEOwAADFMLIANFDVEQigRBFEEBEOIDIgJFDScgA0ECNgIIIAMgAjYCBCADQQo2AgAgAkGAgIgINgAAEIoEQRRBARDiAyICRQ0nIANBAjYCFCADIAI2AhAgA0EKNgIMIAJBgIAINgAAEIoEQRRBARDiAyICRQ0nIANBATYCICADIAI2AhwgA0EKNgIYIAJBATsAABCKBEEUQQEQ4gMiAkUNJ0EBIQYgA0EBNgIsIAMgAjYCKCADQQo2AiQgAkGCBDsAAAxQCyADRQ1OEIoEQRRBARDiAyICRQ0nIANBATYCCCADIAI2AgQgA0EKNgIAIAJBADsAABCKBEEUQQEQ4gMiAkUNJ0EDIQQgA0EDNgIUIAMgAjYCECADQQo2AgwgAkEALwCi6kA7AAQgAkEAKACe6kA2AAAQigRBASEGQRRBARDiAyICRQ0nIANBAjYCICADIAI2AhwgA0EKNgIYIAJBgYCIEDYAAAxiCyADRQ1MEIoEQRRBARDiAyICRQ0nIANBATYCCCADIAI2AgQgA0EKNgIAIAJBADsAABCKBEEUQQEQ4gMiAkUNJyADQQM2AhQgAyACNgIQIANBCjYCDCACQQAvAKLqQDsABCACQQAoAJ7qQDYAABCKBEEUQQEQ4gMiAkUNJyADQQE2AiAgAyACNgIcIANBCjYCGCACQQE7AAAQigRBFEEBEOIDIgJFDSdBASEGIANBATYCLCADIAI2AiggA0EKNgIkIAJBggQ7AAAMTgsgA0UNShCKBEEUQQEQ4gMiAkUNJyADQQE2AgggAyACNgIEIANBCjYCACACQQA7AAAQigRBFEEBEOIDIgJFDScgA0EENgIUIAMgAjYCECADQQo2AgwgAkKAgIiAkICAgQE3AAAQigRBFEEBEOIDIgJFDScgA0EBNgIgIAMgAjYCHCADQQo2AhggAkEBOwAAEIoEQRRBARDiAyICRQ0nQQEhBSADQQE2AiwgAyACNgIoIANBCjYCJCACQYIEOwAADE8LIANFDUgQigRBFEEBEOIDIgJFDScgA0EBNgIIIAMgAjYCBCADQQo2AgAgAkEAOwAAEIoEQRRBARDiAyICRQ0nQQMhBCADQQM2AhQgAyACNgIQIANBCjYCDCACQQAvAKjqQDsABCACQQAoAKTqQDYAABCKBEEBIQVBFEEBEOIDIgJFDScgA0EDNgIgIAMgAjYCHCADQQo2AhhBACEGIAJBAC8ArupAOwAEIAJBACgAqupANgAAQQAhBwxmCyADRQ1GEIoEQRRBARDiAyICRQ0nIANBATYCCCADIAI2AgQgA0EKNgIAIAJBADsAABCKBEEUQQEQ4gMiAkUNJyADQQM2AhQgAyACNgIQIANBCjYCDCACQQAvAKjqQDsABCACQQAoAKTqQDYAABCKBEEUQQEQ4gMiAkUNJyADQQI2AiAgAyACNgIcIANBCjYCGCACQYKCBDYAABCKBEEUQQEQ4gMiAkUNJ0EBIQUgA0EBNgIsIAMgAjYCKCADQQo2AiQgAkGCBDsAAAxNCyADRQ1EEIoEQRRBARDiAyICRQ0nIANBATYCCCADIAI2AgQgA0EKNgIAIAJBADsAABCKBEEUQQEQ4gMiAkUNJyADQQI2AhQgAyACNgIQIANBCjYCDCACQYCACDYAABCKBEEBIQVBFEEBEOIDIgJFDScgA0EBNgIgIAMgAjYCHCADQQo2AhggAkGCBDsAAAxDCyADRQ1BEIoEQRRBARDiAyICRQ0nIANBAjYCCCADIAI2AgQgA0EKNgIAIAJBgICICDYAABCKBEEUQQEQ4gMiAkUNJyADQQI2AhQgAyACNgIQIANBCjYCDCACQYCACDYAABCKBEEBIQZBFEEBEOIDIgJFDScgA0EBNgIgIAMgAjYCHCADQQo2AhggAkGCBDsAAEGQ58AAIQVBAyEEDD8LIANFDT8QigRBFEEBEOIDIgJFDScgA0EBNgIIIAMgAjYCBCADQQo2AgAgAkEAOwAAEIoEQRRBARDiAyICRQ0nIANBBDYCFCADIAI2AhAgA0EKNgIMIAJCgICIgKDAgIEBNwAAC0GQ58AAIQVBASEGQQIhBAw9CyADRQ07EIoEQRRBARDiAyICRQ0mIANBATYCCCADIAI2AgQgA0EKNgIAIAJBADsAABCKBEEUQQEQ4gMiAkUNJkEDIQQgA0EDNgIUIAMgAjYCECADQQo2AgwgAkEALwCi6kA7AAQgAkEAKACe6kA2AAAQigRBASEGQRRBARDiAyICRQ0mIANBATYCICADIAI2AhwgA0EKNgIYIAJBggQ7AABBkOfAACEFDDwLIANFDTkQigRBFEEBEOIDIgJFDSYgA0EBNgIIIAMgAjYCBCADQQo2AgAgAkEAOwAAEIoEQRRBARDiAyICRQ0mIANBBDYCFCADIAI2AhAgA0EKNgIMIAJCgICIgJCAgIEBNwAAEIoEQQEhBUEUQQEQ4gMiAkUNJiADQQE2AiAgAyACNgIcIANBCjYCGCACQYIEOwAADD4LIANFDTcQigRBFEEBEOIDIgJFDSYgA0EBNgIIIAMgAjYCBCADQQo2AgAgAkEAOwAAEIoEQRRBARDiAyICRQ0mIANBBDYCFCADIAI2AhAgA0EKNgIMIAJCgICIgKDAwAA3AAAQigRBASEFQRRBARDiAyICRQ0mIANBATYCICADIAI2AhwgA0EKNgIYIAJBggI7AAAMPQsgA0UNNRCKBEEUQQEQ4gMiAkUNJiADQQE2AgggAyACNgIEIANBCjYCACACQQA7AAAQigRBFEEBEOIDIgJFDSZBAyEEIANBAzYCFCADIAI2AhAgA0EKNgIMIAJBAC8AqOpAOwAEIAJBACgApOpANgAAEIoEQQEhBUEUQQEQ4gMiAkUNJiADQQI2AiAgAyACNgIcIANBCjYCGCACQYKEiAg2AABBkOfAACEIQQAhBkEBIQcMXgsgA0UNMxCKBEEUQQEQ4gMiAkUNJiADQQI2AgggAyACNgIEIANBCjYCACACQYCABDYAABCKBEEUQQEQ4gMiAkUNJiADQQI2AhQgAyACNgIQIANBCjYCDCACQYCACDYAABCKBEEBIQVBFEEBEOIDIgJFDSYgA0EBNgIgIAMgAjYCHCADQQo2AhggAkGCBDsAAAxRCyADRQ0xEIoEQRRBARDiAyICRQ0mIANBAzYCCCADIAI2AgQgA0EKNgIAIAJBAC8AtOpAOwAEIAJBACgAsOpANgAAEIoEQRRBARDiAyICRQ0mIANBAjYCFCADIAI2AhAgA0EKNgIMIAJBgIAINgAAEIoEQQEhBkEUQQEQ4gMiAkUNJiADQQE2AiAgAyACNgIcIANBCjYCGCACQYIEOwAAC0EAIQdBkOfAACEFQQMhBAxaCyADRQ0uEIoEQRRBARDiAyICRQ0lQQIhBCADQQI2AgggAyACNgIEIANBCjYCACACQYCABDYAABCKBEEUQQEQ4gMiAkUNJSADQQQ2AhQgAyACNgIQIANBCjYCDCACQoCAiICgwICBATcAAAxRCyADRQ0sEIoEQRRBARDiAyICRQ0lIANBAjYCCCADIAI2AgQgA0EKNgIAIAJBgIAENgAAEIoEQRRBARDiAyICRQ0lQQMhBCADQQM2AhQgAyACNgIQIANBCjYCDEEAIQcgAkEALwCi6kA7AAQgAkEAKACe6kA2AAAQigRBASEGQRRBARDiAyICRQ0lIANBATYCICADIAI2AhwgA0EKNgIYIAJBggQ7AABBkOfAACEFDFgLIANFDSoQigRBFEEBEOIDIgJFDSUgA0ECNgIIIAMgAjYCBCADQQo2AgAgAkGAgAQ2AAAQigRBFEEBEOIDIgJFDSUgA0EENgIUIAMgAjYCECADQQo2AgwgAkKAgIiAkICAgQE3AAAQigRBASEFQRRBARDiAyICRQ0lIANBATYCICADIAI2AhwgA0EKNgIYIAJBggQ7AAAMTAsgA0UNKBCKBEEUQQEQ4gMiAkUNJSADQQI2AgggAyACNgIEIANBCjYCACACQYCABDYAABCKBEEUQQEQ4gMiAkUNJSADQQQ2AhQgAyACNgIQIANBCjYCDCACQoCAiICgwMAANwAAEIoEQQEhBUEUQQEQ4gMiAkUNJSADQQE2AiAgAyACNgIcIANBCjYCGCACQYICOwAADEsLIANFDSYQigRBFEEBEOIDIgJFDSUgA0ECNgIIIAMgAjYCBCADQQo2AgAgAkGAgAQ2AAAQigRBFEEBEOIDIgJFDSVBAyEEIANBAzYCFCADIAI2AhAgA0EKNgIMQQAhBiACQQAvAKjqQDsABCACQQAoAKTqQDYAABCKBEEBIQVBFEEBEOIDIgJFDSUgA0ECNgIgIAMgAjYCHCADQQo2AhggAkGChIgINgAAQQAhBwxVC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EBQRQQqAMAC0EEQfgAEKgDAAtBBEH4ABCoAwALQQRB+AAQqAMAC0EEQfgAEKgDAAtBBEH4ABCoAwALQQRB+AAQqAMAC0EEQfgAEKgDAAtBBEH4ABCoAwALQQRB+AAQqAMAC0EEQfgAEKgDAAtBBEH4ABCoAwALQQEhB0GQ58AAIQgMJAtBBEH4ABCoAwALQQRB+AAQqAMAC0GQ58AAIQhBACEGQQMhBEEBIQcMIQtBBEH4ABCoAwALQQRB+AAQqAMAC0EEQfgAEKgDAAtBBEH4ABCoAwALQQRB+AAQqAMAC0EEQfgAEKgDAAtBACEHQZDnwAAhBUEEIQQMGQtBBEH4ABCoAwALQQAhBkEEIQRBACEHDBcLQQRB+AAQqAMAC0EEQfgAEKgDAAtBBEH4ABCoAwALQQRB+AAQqAMAC0EEQfgAEKgDAAtBBEH4ABCoAwALQQRB+AAQqAMAC0EEQfgAEKgDAAtBkOfAACEIQQEhBUECIQRBASEHDA8LQQRB+AAQqAMAC0EEQfgAEKgDAAtBBEH4ABCoAwALQQAhBkEDIQRBACEHDAoLQQRB+AAQqAMAC0EEQfgAEKgDAAtBASEGC0EAIQdBkOfAACEFDAYLQQRB+AAQqAMAC0EBIQVBACEHDAQLQQRB+AAQqAMAC0EEQfgAEKgDAAtBBEH4ABCoAwALQQAhB0GQ58AAIQVBASEGC0EBIQgLAkACQCABKAIIIglFDQAgASgCBCICIAlBAXRqIQoDQAJAIAItAABFDQBBCSEBDAMLAkAgAkEBai0AACIJIAlBAEdrIgEgBEkNAEEHIQEMAwsgAyABQQxsaiEBAkACQCAJQf8BcQ0AAkAgASgCCCIJIAEoAgBHDQAgARDDAgsgASgCBCELAkAgCUUNACAJQQF0IgxFDQAgC0ECaiALIAz8CgAACyALQQM7AAAgASAJQQFqNgIIDAELAkAgASgCCCILIAEoAgBHDQAgARDDAgsgASgCBCALQQF0aiIMIAk6AAEgDEEDOgAAIAEgC0EBajYCCAsgAkECaiICIApHDQALCyAAIAY2AhggACAFNgIUIAAgBzYCECAAIAg2AgwgACAENgIIIAAgAzYCBCAAQQo2AgAPCyAAIAE6AAVBACEBIABBADoABCAAQX82AgAgBEEMbCELA0ACQCADIAFqIgIoAgAiCUUNACACQQRqKAIAIAlBAXRBARDVAwsgCyABQQxqIgFHDQALIANB+ABBBBDVAw8LQQRB+AAQqAMAC70mAiV/AX4gACABKAA8IgQgASgAOCIFIAEoABwiBiAAKAIcIgcgACgCDCIIaiABKAAYIglqIgpqIAMgCnNBmZqD3wVzQRB3IgtBuuq/qnpqIgwgB3NBFHciDWoiDmogASgABCIDIAAoAhAiDyAAKAIAIhBqIAEoAAAiB2oiCmogCiAAKQMgIimnc0H/pLmIBXNBEHciCkHnzKfQBmoiESAPc0EUdyISaiITIApzQRh3IhQgEWoiFSASc0EZdyIWaiISaiASIAEoABQiCiAAKAIYIhcgACgCCCIYaiABKAAQIhFqIhlqIAIgGXNBq7OP/AFzQRB3IgJB8ua74wNqIhkgF3NBFHciGmoiGyACc0EYdyIcc0EQdyIdIAEoAAwiAiAAKAIUIhcgACgCBCIeaiABKAAIIhJqIh9qIB8gKUIgiKdzQYzRldh5c0EQdyIfQYXdntt7aiIgIBdzQRR3IiFqIiIgH3NBGHciHyAgaiIgaiIjIBZzQRR3IiRqIiUgASgANCIWaiABKAAwIhcgG2ogDiALc0EYdyIOIAxqIhsgDXNBGXciC2oiDCAWaiAMIB9zQRB3IgwgFWoiDSALc0EUdyILaiIVIAxzQRh3Ih8gDWoiJiALc0EZdyInaiINIAlqIA0gASgAICILIBNqICAgIXNBGXciE2oiICABKAAkIgxqICAgDnNBEHciDiAcIBlqIhlqIhwgE3NBFHciE2oiICAOc0EYdyIOc0EQdyIhIAEoACgiDSAiaiAZIBpzQRl3IhlqIhogASgALCIBaiAaIBRzQRB3IhQgG2oiGiAZc0EUdyIZaiIbIBRzQRh3IhQgGmoiGmoiIiAnc0EUdyInaiIoIApqICAgBWogJSAdc0EYdyIdICNqIiAgJHNBGXciI2oiJCANaiAkIBRzQRB3IhQgJmoiJCAjc0EUdyIjaiIlIBRzQRh3IhQgJGoiJCAjc0EZdyIjaiImIAJqICYgFSAMaiAaIBlzQRl3IhVqIhkgBGogGSAdc0EQdyIZIA4gHGoiDmoiGiAVc0EUdyIVaiIcIBlzQRh3IhlzQRB3Ih0gGyARaiAOIBNzQRl3Ig5qIhMgC2ogEyAfc0EQdyITICBqIhsgDnNBFHciDmoiHyATc0EYdyITIBtqIhtqIiAgI3NBFHciI2oiJiAEaiAcIAFqICggIXNBGHciHCAiaiIhICdzQRl3IiJqIicgBmogJyATc0EQdyITICRqIiQgInNBFHciImoiJyATc0EYdyITICRqIiQgInNBGXciImoiKCAWaiAoICUgA2ogGyAOc0EZdyIOaiIbIBdqIBsgHHNBEHciGyAZIBpqIhlqIhogDnNBFHciDmoiHCAbc0EYdyIbc0EQdyIlIB8gB2ogGSAVc0EZdyIVaiIZIBJqIBkgFHNBEHciFCAhaiIZIBVzQRR3IhVqIh8gFHNBGHciFCAZaiIZaiIhICJzQRR3IiJqIiggDGogHCABaiAmIB1zQRh3IhwgIGoiHSAjc0EZdyIgaiIjIAtqICMgFHNBEHciFCAkaiIjICBzQRR3IiBqIiQgFHNBGHciFCAjaiIjICBzQRl3IiBqIiYgEWogJiAnIApqIBkgFXNBGXciFWoiGSASaiAZIBxzQRB3IhkgGyAaaiIaaiIbIBVzQRR3IhVqIhwgGXNBGHciGXNBEHciJiAfIBdqIBogDnNBGXciDmoiGiAHaiAaIBNzQRB3IhMgHWoiGiAOc0EUdyIOaiIdIBNzQRh3IhMgGmoiGmoiHyAgc0EUdyIgaiInIAFqIBwgBmogKCAlc0EYdyIcICFqIiEgInNBGXciImoiJSADaiAlIBNzQRB3IhMgI2oiIyAic0EUdyIiaiIlIBNzQRh3IhMgI2oiIyAic0EZdyIiaiIoIAVqICggJCANaiAaIA5zQRl3Ig5qIhogBWogGiAcc0EQdyIaIBkgG2oiGWoiGyAOc0EUdyIOaiIcIBpzQRh3IhpzQRB3IiQgHSACaiAZIBVzQRl3IhVqIhkgCWogGSAUc0EQdyIUICFqIhkgFXNBFHciFWoiHSAUc0EYdyIUIBlqIhlqIiEgInNBFHciImoiKCAEaiAcIAZqICcgJnNBGHciHCAfaiIfICBzQRl3IiBqIiYgDGogJiAUc0EQdyIUICNqIiMgIHNBFHciIGoiJiAUc0EYdyIUICNqIiMgIHNBGXciIGoiJyALaiAnICUgFmogGSAVc0EZdyIVaiIZIBdqIBkgHHNBEHciGSAaIBtqIhpqIhsgFXNBFHciFWoiHCAZc0EYdyIZc0EQdyIlIB0gAmogGiAOc0EZdyIOaiIaIANqIBogE3NBEHciEyAfaiIaIA5zQRR3Ig5qIh0gE3NBGHciEyAaaiIaaiIfICBzQRR3IiBqIicgDWogHCARaiAoICRzQRh3IhwgIWoiISAic0EZdyIiaiIkIAdqICQgE3NBEHciEyAjaiIjICJzQRR3IiJqIiQgE3NBGHciEyAjaiIjICJzQRl3IiJqIiggBGogKCAmIBJqIBogDnNBGXciDmoiGiAJaiAaIBxzQRB3IhogGSAbaiIZaiIbIA5zQRR3Ig5qIhwgGnNBGHciGnNBEHciJiAdIApqIBkgFXNBGXciFWoiGSANaiAZIBRzQRB3IhQgIWoiGSAVc0EUdyIVaiIdIBRzQRh3IhQgGWoiGWoiISAic0EUdyIiaiIoIAJqIBwgDGogJyAlc0EYdyIcIB9qIh8gIHNBGXciIGoiJSAHaiAlIBRzQRB3IhQgI2oiIyAgc0EUdyIgaiIlIBRzQRh3IhQgI2oiIyAgc0EZdyIgaiInIBZqICcgJCASaiAZIBVzQRl3IhVqIhkgEWogGSAcc0EQdyIZIBogG2oiGmoiGyAVc0EUdyIVaiIcIBlzQRh3IhlzQRB3IiQgHSAKaiAaIA5zQRl3Ig5qIhogBmogGiATc0EQdyITIB9qIhogDnNBFHciDmoiHSATc0EYdyITIBpqIhpqIh8gIHNBFHciIGoiJyALaiAcIAlqICggJnNBGHciHCAhaiIhICJzQRl3IiJqIiYgC2ogJiATc0EQdyITICNqIiMgInNBFHciImoiJiATc0EYdyITICNqIiMgInNBGXciImoiKCACaiAoICUgBWogGiAOc0EZdyIOaiIaIANqIBogHHNBEHciGiAZIBtqIhlqIhsgDnNBFHciDmoiHCAac0EYdyIac0EQdyIlIB0gAWogGSAVc0EZdyIVaiIZIBdqIBkgFHNBEHciFCAhaiIZIBVzQRR3IhVqIh0gFHNBGHciFCAZaiIZaiIhICJzQRR3IiJqIiggA2ogHCASaiAnICRzQRh3IhwgH2oiHyAgc0EZdyIgaiIkIBdqICQgFHNBEHciFCAjaiIjICBzQRR3IiBqIiQgFHNBGHciFCAjaiIjICBzQRl3IiBqIicgDGogJyAmIAdqIBkgFXNBGXciFWoiGSABaiAZIBxzQRB3IhkgGiAbaiIaaiIbIBVzQRR3IhVqIhwgGXNBGHciGXNBEHciJiAdIAlqIBogDnNBGXciDmoiGiANaiAaIBNzQRB3IhMgH2oiGiAOc0EUdyIOaiIdIBNzQRh3IhMgGmoiGmoiHyAgc0EUdyIgaiInIBFqIBwgBGogKCAlc0EYdyIcICFqIiEgInNBGXciImoiJSAFaiAlIBNzQRB3IhMgI2oiIyAic0EUdyIiaiIlIBNzQRh3IhMgI2oiIyAic0EZdyIiaiIoIA1qICggJCARaiAaIA5zQRl3Ig5qIhogFmogGiAcc0EQdyIaIBkgG2oiGWoiGyAOc0EUdyIOaiIcIBpzQRh3IhpzQRB3IiQgHSAGaiAZIBVzQRl3IhVqIhkgCmogGSAUc0EQdyIUICFqIhkgFXNBFHciFWoiHSAUc0EYdyIUIBlqIhlqIiEgInNBFHciImoiKCALaiAcIBdqICcgJnNBGHciHCAfaiIfICBzQRl3IiBqIiYgCmogJiAUc0EQdyIUICNqIiMgIHNBFHciIGoiJiAUc0EYdyIUICNqIiMgIHNBGXciIGoiJyABaiAnICUgBWogGSAVc0EZdyIVaiIZIBZqIBkgHHNBEHciGSAaIBtqIhpqIhsgFXNBFHciFWoiHCAZc0EYdyIZc0EQdyIlIB0gA2ogGiAOc0EZdyIOaiIaIARqIBogE3NBEHciEyAfaiIaIA5zQRR3Ig5qIh0gE3NBGHciEyAaaiIaaiIfICBzQRR3IiBqIicgAmogHCAMaiAoICRzQRh3IhwgIWoiISAic0EZdyIiaiIkIBJqICQgE3NBEHciEyAjaiIjICJzQRR3IiJqIiQgE3NBGHciEyAjaiIjICJzQRl3IiJqIiggDGogKCAmIAdqIBogDnNBGXciDmoiGiAGaiAaIBxzQRB3IhogGSAbaiIZaiIbIA5zQRR3Ig5qIhwgGnNBGHciGnNBEHciJiAdIAlqIBkgFXNBGXciFWoiGSACaiAZIBRzQRB3IhQgIWoiGSAVc0EUdyIVaiIdIBRzQRh3IhQgGWoiGWoiISAic0EUdyIiaiIoIBJqIBwgFmogJyAlc0EYdyIcIB9qIh8gIHNBGXciIGoiJSABaiAlIBRzQRB3IhQgI2oiIyAgc0EUdyIgaiIlIBRzQRh3IhQgI2oiIyAgc0EZdyIgaiInIA1qICcgJCAXaiAZIBVzQRl3IhVqIhkgA2ogGSAcc0EQdyIZIBogG2oiGmoiGyAVc0EUdyIVaiIcIBlzQRh3IhlzQRB3IiQgHSAGaiAaIA5zQRl3Ig5qIhogBWogGiATc0EQdyITIB9qIhogDnNBFHciDmoiHSATc0EYdyITIBpqIhpqIh8gIHNBFHciIGoiJyAHaiAcIAtqICggJnNBGHciHCAhaiIhICJzQRl3IiJqIiYgCWogJiATc0EQdyITICNqIiMgInNBFHciImoiJiATc0EYdyITICNqIiMgInNBGXciImoiKCALaiAoICUgCmogGiAOc0EZdyIOaiIaIAdqIBogHHNBEHciGiAZIBtqIhlqIhsgDnNBFHciDmoiHCAac0EYdyIac0EQdyIlIB0gBGogGSAVc0EZdyIVaiIZIBFqIBkgFHNBEHciFCAhaiIZIBVzQRR3IhVqIh0gFHNBGHciFCAZaiIZaiIhICJzQRR3IiJqIiggDWogHCAJaiAnICRzQRh3IhwgH2oiHyAgc0EZdyIgaiIkIARqICQgFHNBEHciFCAjaiIjICBzQRR3IiBqIiQgFHNBGHciFCAjaiIjICBzQRl3IiBqIicgCmogJyAmIAFqIBkgFXNBGXciFWoiGSACaiAZIBxzQRB3IhkgGiAbaiIaaiIbIBVzQRR3IhVqIhwgGXNBGHciGXNBEHciJiAdIAVqIBogDnNBGXciDmoiGiAMaiAaIBNzQRB3IhMgH2oiGiAOc0EUdyIOaiIdIBNzQRh3IhMgGmoiGmoiHyAgc0EUdyIgaiInIANqIBwgA2ogKCAlc0EYdyIDICFqIhwgInNBGXciIWoiIiARaiAiIBNzQRB3IhMgI2oiIiAhc0EUdyIhaiIjIBNzQRh3IhMgImoiIiAhc0EZdyIhaiIlIApqICUgJCAXaiAaIA5zQRl3IgpqIg4gEmogDiADc0EQdyIDIBkgG2oiDmoiGSAKc0EUdyIKaiIaIANzQRh3IgNzQRB3IhsgHSAWaiAOIBVzQRl3Ig5qIhUgBmogFSAUc0EQdyIUIBxqIhUgDnNBFHciDmoiHCAUc0EYdyIUIBVqIhVqIh0gIXNBFHciIWoiJCAWaiAaIA1qICcgJnNBGHciFiAfaiINICBzQRl3IhpqIh8gEmogHyAUc0EQdyISICJqIhQgGnNBFHciGmoiHyASc0EYdyISIBRqIhQgGnNBGXciGmoiICAHaiAgICMgBmogFSAOc0EZdyIGaiIHIAlqIAcgFnNBEHciCSADIBlqIgNqIgcgBnNBFHciBmoiFiAJc0EYdyIJc0EQdyIOIBwgC2ogAyAKc0EZdyIDaiIKIBFqIAogE3NBEHciCiANaiIRIANzQRR3IgNqIgsgCnNBGHciCiARaiIRaiINIBpzQRR3IhNqIhUgCHMgCyAMaiAJIAdqIgkgBnNBGXciBmoiByAFaiAHIBJzQRB3IgUgJCAbc0EYdyIHIB1qIhJqIgsgBnNBFHciBmoiDCAFc0EYdyIFIAtqIgtzNgIMIAAgGCAXIBYgAmogEiAhc0EZdyICaiISaiASIApzQRB3IgogFGoiEiACc0EUdyICaiIWcyABIB8gBGogESADc0EZdyIEaiIDaiADIAdzQRB3IgEgCWoiCSAEc0EUdyIEaiIDIAFzQRh3IgEgCWoiCXM2AgggACAMIB5zIBUgDnNBGHciByANaiIRczYCBCAAIAMgEHMgFiAKc0EYdyIDIBJqIgpzNgIAIAAgACgCFCAJIARzQRl3cyADczYCFCAAIAAoAhggCyAGc0EZd3MgB3M2AhggACAAKAIcIAogAnNBGXdzIAFzNgIcIAAgDyARIBNzQRl3cyAFczYCEAvqLQIffwR+IwBBoAprIgQkAAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCABKQMAIiNCAFENACABKQMIIiRCAFENASABKQMQIiVCAFENAiAlICN8IiYgJVQNAyAjICRUDQQgA0EQTQ0FIAEsABohBSABLgEYIQEgBCAjPgIAIAQgI0IgiCIjPgIEIARBAUECICNQGzYCoAEgBEEIakEAQZgB/AsAIAQgJD4CpAEgBCAkQiCIIiM+AqgBIARBAUECICNQGzYCxAIgBEGkAWpBCGpBAEGYAfwLACAEICU+AsgCIAQgJUIgiCIjPgLMAiAEQQFBAiAjUBs2AugDIARByAJqQQhqQQBBmAH8CwAgBEHwA2pBAEGcAfwLACAEQQE2AuwDIARBATYCjAUgAawgJkJ/fHl9QsKawegEfkKAoc2gtAJ8QiCIpyIGwSEHAkACQCABQQBIDQAgBCABEHAaIARBpAFqIAEQcBogBEHIAmogARBwGgwBCyAEQewDakEAIAFrwRBwGgsCQAJAIAdBf0oNACAEQQAgB2tB//8DcSIBEDUaIARBpAFqIAEQNRogBEHIAmogARA1GgwBCyAEQewDaiAGQf//AXEQNRoLIARB/AhqIARBpAH8CgAAIAQoAugDIgggBCgCnAoiASAIIAFLGyIJQShLDQYCQAJAIAkNAEEAIQkMAQtBACEKQQAhCwJAAkAgCUEBRg0AIAlBAXEhDCAJQT5xIQ1BACELIARB/AhqIQEgBEHIAmohBkEAIQoDQCABIAYoAgAiDiABKAIAaiIPIApBAXFqIhA2AgAgAUEEaiIKIAZBBGooAgAiESAKKAIAaiIKIA8gDkkgECAPSXJqIg82AgAgCiARSSAPIApJciEKIAZBCGohBiABQQhqIQEgDSALQQJqIgtHDQALIAxFDQELIARB/AhqIAtBAnQiAWoiBiAEQcgCaiABaigCACIPIAYoAgBqIgEgCmoiBjYCACABIA9JIAYgAUlyIQoLIApFDQAgCUEoRg0IIARB/AhqIAlBAnRqQQE2AgAgCUEBaiEJCyAEIAk2ApwKIAkgBCgCjAUiEiAJIBJLGyIBQSlPDQggAUECdCEBIARB/AhqQXxqIQ8CQANAAkAgAQ0AQQAhAQwCCyAPIAFqIQYgAUF8aiIBIARB7ANqaigCACIKIAYoAgAiBkYNAAsgCiAGSyAKIAZJayEBCwJAAkAgASAFSA0AAkACQAJAAkACQCAEKAKgASIKQShLDQACQCAKDQBBACEKDAULIApBAnQiDkF8aiIBQQJ2QQFqIgZBA3EhCyABQQxPDQFCACEjIAQhAQwCC0EAIApBKEHwr8QAEMoBAAsgBkH8////B3EhBkIAISMgBCEBA0AgASABNQIAQgp+ICN8IiM+AgAgAUEEaiIPIA81AgBCCn4gI0IgiHwiIz4CACABQQhqIg8gDzUCAEIKfiAjQiCIfCIjPgIAIAFBDGoiDyAPNQIAQgp+ICNCIIh8IiM+AgAgI0IgiCEjIAFBEGohASAGQXxqIgYNAAsgC0UNAQsgC0ECdCEGA0AgASABNQIAQgp+ICN8IiM+AgAgAUEEaiEBICNCIIghIyAGQXxqIgYNAAsLICNQDQAgCkEoRg0MIAQgDmogI6c2AgAgCkEBaiEKCyAEIAo2AqABAkACQAJAAkACQCAEKALEAiIKQShLDQBBACELQQAhASAKRQ0EIApBAnQiEEF8aiIBQQJ2QQFqIgZBA3EhDiABQQxPDQFCACEjIARBpAFqIQEMAgtBACAKQShB8K/EABDKAQALIAZB/P///wdxIQZCACEjIARBpAFqIQEDQCABIAE1AgBCCn4gI3wiIz4CACABQQRqIg8gDzUCAEIKfiAjQiCIfCIjPgIAIAFBCGoiDyAPNQIAQgp+ICNCIIh8IiM+AgAgAUEMaiIPIA81AgBCCn4gI0IgiHwiIz4CACAjQiCIISMgAUEQaiEBIAZBfGoiBg0ACyAORQ0BCyAOQQJ0IQYDQCABIAE1AgBCCn4gI3wiIz4CACABQQRqIQEgI0IgiCEjIAZBfGoiBg0ACwsCQCAjUEUNACAKIQEMAQsgCkEoRg0NIARBpAFqIBBqICOnNgIAIApBAWohAQsgBCABNgLEAgJAIAhFDQAgCEECdCILQXxqIgFBAnZBAWoiBkEDcSEKAkACQAJAIAFBDE8NAEIAISMgBEHIAmohAQwBCyAGQfz///8HcSEGQgAhIyAEQcgCaiEBA0AgASABNQIAQgp+ICN8IiM+AgAgAUEEaiIPIA81AgBCCn4gI0IgiHwiIz4CACABQQhqIg8gDzUCAEIKfiAjQiCIfCIjPgIAIAFBDGoiDyAPNQIAQgp+ICNCIIh8IiM+AgAgI0IgiCEjIAFBEGohASAGQXxqIgYNAAsgCkUNAQsgCkECdCEGA0AgASABNQIAQgp+ICN8IiM+AgAgAUEEaiEBICNCIIghIyAGQXxqIgYNAAsLAkAgI1BFDQAgBCAINgLoAwwDCyAIQShGDQ4gBEHIAmogC2ogI6c2AgAgCEEBaiELCyAEIAs2AugDDAELIAdBAWohBwsgBEGQBWogBEHsA2pBpAH8CgAAIARBkAVqQQEQcCETIARBtAZqIARB7ANqQaQB/AoAACAEQbQGakECEHAhFCAEQdgHaiAEQewDakGkAfwKAAACQAJAAkACQCAEQdgHakEDEHAiFSgCoAEiFiAEKAKgASIKIBYgCksbIhdBKEsNACAEQewDakF8aiEMIARB/AhqQXxqIRggBEGQBWpBfGohCCAEQbQGakF8aiEJIARB2AdqQXxqIQ0gEygCoAEhGSAUKAKgASEaQQAhGwNAIBshHCAXQQJ0IQECQAJAA0AgAUUNASANIAFqIQYgAUF8aiIBIARqKAIAIg8gBigCACIGRg0AC0EAIR0gDyAGSQ0BCwJAIBdFDQBBASEKQQAhCwJAAkAgF0EBRg0AIBdBAXEhHiAXQT5xIR9BACELQQEhCiAEIQEgBEHYB2ohBgNAIAEgASgCACIOIAYoAgBBf3NqIg8gCkEBcWoiEDYCACABQQRqIgogCigCACIRIAZBBGooAgBBf3NqIgogDyAOSSAQIA9JcmoiDzYCACAKIBFJIA8gCklyIQogBkEIaiEGIAFBCGohASAfIAtBAmoiC0cNAAsgHkUNAQsgBCALQQJ0IgFqIgYgBigCACIGIBUgAWooAgBBf3NqIgEgCmoiDzYCACABIAZJIA8gAUlyIQoLIApFDRMLIAQgFzYCoAFBCCEdIBchCgsgGiAKIBogCksbIhdBKU8NEiAXQQJ0IQECQAJAA0AgAUUNASAJIAFqIQYgAUF8aiIBIARqKAIAIg8gBigCACIGRg0ACyAPIAZPDQAgCiEXDAELAkAgF0UNAEEBIQpBACELAkACQCAXQQFGDQAgF0EBcSEeIBdBPnEhH0EAIQtBASEKIAQhASAEQbQGaiEGA0AgASABKAIAIg4gBigCAEF/c2oiDyAKQQFxaiIQNgIAIAFBBGoiCiAKKAIAIhEgBkEEaigCAEF/c2oiCiAPIA5JIBAgD0lyaiIPNgIAIAogEUkgDyAKSXIhCiAGQQhqIQYgAUEIaiEBIB8gC0ECaiILRw0ACyAeRQ0BCyAEIAtBAnQiAWoiBiAGKAIAIgYgFCABaigCAEF/c2oiASAKaiIPNgIAIAEgBkkgDyABSXIhCgsgCkUNFQsgBCAXNgKgASAdQQRyIR0LIBkgFyAZIBdLGyIeQSlPDRQgHkECdCEBAkACQANAIAFFDQEgCCABaiEGIAFBfGoiASAEaigCACIPIAYoAgAiBkYNAAsgDyAGTw0AIBchHgwBCwJAIB5FDQBBASEKQQAhCwJAAkAgHkEBRg0AIB5BAXEhFyAeQT5xIR9BACELQQEhCiAEIQEgBEGQBWohBgNAIAEgASgCACIOIAYoAgBBf3NqIg8gCkEBcWoiEDYCACABQQRqIgogCigCACIRIAZBBGooAgBBf3NqIgogDyAOSSAQIA9JcmoiDzYCACAKIBFJIA8gCklyIQogBkEIaiEGIAFBCGohASAfIAtBAmoiC0cNAAsgF0UNAQsgBCALQQJ0IgFqIgYgBigCACIGIBMgAWooAgBBf3NqIgEgCmoiDzYCACABIAZJIA8gAUlyIQoLIApFDRcLIAQgHjYCoAEgHUECaiEdCyASIB4gEiAeSxsiF0EpTw0WIBdBAnQhAQJAAkADQCABRQ0BIAFBfGoiASAEaigCACIGIAEgBEHsA2pqKAIAIg9GDQALIAYgD08NACAeIRcMAQsCQCAXRQ0AQQEhCkEAIQsCQAJAIBdBAUYNACAXQQFxIR4gF0E+cSEfQQAhC0EBIQogBCEBIARB7ANqIQYDQCABIAEoAgAiDiAGKAIAQX9zaiIPIApBAXFqIhA2AgAgAUEEaiIKIAooAgAiESAGQQRqKAIAQX9zaiIKIA8gDkkgECAPSXJqIg82AgAgCiARSSAPIApJciEKIAZBCGohBiABQQhqIQEgHyALQQJqIgtHDQALIB5FDQELIAQgC0ECdCIBaiIGIAYoAgAiBiAEQewDaiABaigCAEF/c2oiASAKaiIPNgIAIAEgBkkgDyABSXIhCgsgCkUNGQsgBCAXNgKgASAdQQFqIR0LIBwgA0YNHCACIBxqIB1BMGo6AAAgBCgCxAIiICAXICAgF0sbIgFBKU8NGCAcQQFqIRsgAUECdCEBAkADQAJAIAENAEEAISEMAgsgAUF8aiIBIARqKAIAIgYgASAEQaQBamooAgAiD0YNAAsgBiAPSyAGIA9JayEhCyAEQfwIaiAEQaQB/AoAACAEKALoAyIdIAQoApwKIgEgHSABSxsiHkEoSw0ZAkACQCAeDQBBACEeDAELQQAhCkEAIQsCQAJAIB5BAUYNACAeQQFxISIgHkE+cSEfQQAhCyAEQfwIaiEBIARByAJqIQZBACEKA0AgASAGKAIAIg4gASgCAGoiDyAKQQFxaiIQNgIAIAFBBGoiCiAGQQRqKAIAIhEgCigCAGoiCiAPIA5JIBAgD0lyaiIPNgIAIAogEUkgDyAKSXIhCiAGQQhqIQYgAUEIaiEBIB8gC0ECaiILRw0ACyAiRQ0BCyAEQfwIaiALQQJ0IgFqIgYgBEHIAmogAWooAgAiDyAGKAIAaiIBIApqIgY2AgAgASAPSSAGIAFJciEKCyAKRQ0AIB5BKEYNGyAEQfwIaiAeQQJ0akEBNgIAIB5BAWohHgsgBCAeNgKcCiAeIBIgHiASSxsiAUEpTw0bIAFBAnQhAQJAA0ACQCABDQBBACEBDAILIBggAWohBiAMIAFqIQ8gAUF8aiEBIA8oAgAiDyAGKAIAIgZGDQALIA8gBksgDyAGSWshAQsgISAFSA0CIAEgBUgNA0EAIQtBACEKAkAgF0UNACAXQQJ0Ig5BfGoiAUECdkEBaiIGQQNxIQoCQAJAAkAgAUEMTw0AQgAhIyAEIQEMAQsgBkH8////B3EhBkIAISMgBCEBA0AgASABNQIAQgp+ICN8IiM+AgAgAUEEaiIPIA81AgBCCn4gI0IgiHwiIz4CACABQQhqIg8gDzUCAEIKfiAjQiCIfCIjPgIAIAFBDGoiDyAPNQIAQgp+ICNCIIh8IiM+AgAgI0IgiCEjIAFBEGohASAGQXxqIgYNAAsgCkUNAQsgCkECdCEGA0AgASABNQIAQgp+ICN8IiM+AgAgAUEEaiEBICNCIIghIyAGQXxqIgYNAAsLAkAgI1BFDQAgFyEKDAELIBdBKEYNHiAEIA5qICOnNgIAIBdBAWohCgsgBCAKNgKgAQJAICBFDQAgIEECdCIOQXxqIgFBAnZBAWoiBkEDcSELAkACQAJAIAFBDE8NAEIAISMgBEGkAWohAQwBCyAGQfz///8HcSEGQgAhIyAEQaQBaiEBA0AgASABNQIAQgp+ICN8IiM+AgAgAUEEaiIPIA81AgBCCn4gI0IgiHwiIz4CACABQQhqIg8gDzUCAEIKfiAjQiCIfCIjPgIAIAFBDGoiDyAPNQIAQgp+ICNCIIh8IiM+AgAgI0IgiCEjIAFBEGohASAGQXxqIgYNAAsgC0UNAQsgC0ECdCEGA0AgASABNQIAQgp+ICN8IiM+AgAgAUEEaiEBICNCIIghIyAGQXxqIgYNAAsLAkAgI1BFDQAgICELDAELICBBKEYNHyAEQaQBaiAOaiAjpzYCACAgQQFqIQsLIAQgCzYCxAICQAJAIB0NAEEAIR0MAQsgHUECdCIOQXxqIgFBAnZBAWoiBkEDcSELAkACQAJAIAFBDE8NAEIAISMgBEHIAmohAQwBCyAGQfz///8HcSEGQgAhIyAEQcgCaiEBA0AgASABNQIAQgp+ICN8IiM+AgAgAUEEaiIPIA81AgBCCn4gI0IgiHwiIz4CACABQQhqIg8gDzUCAEIKfiAjQiCIfCIjPgIAIAFBDGoiDyAPNQIAQgp+ICNCIIh8IiM+AgAgI0IgiCEjIAFBEGohASAGQXxqIgYNAAsgC0UNAQsgC0ECdCEGA0AgASABNQIAQgp+ICN8IiM+AgAgAUEEaiEBICNCIIghIyAGQXxqIgYNAAsLICNQDQAgHUEoRg0gIARByAJqIA5qICOnNgIAIB1BAWohHQsgBCAdNgLoAyAWIAogFiAKSxsiF0EpSQ0ACwtBACAXQShB8K/EABDKAQALIAEgBU4NASAEQQEQcBogEiAEKAKgASIBIBIgAUsbIgFBKU8NHSABQQJ0IQEgBEF8aiEKIARB7ANqQXxqIQsDQCABRQ0BIAsgAWohBiAKIAFqIQ8gAUF8aiEBIA8oAgAiDyAGKAIAIgZGDQALIA8gBkkNAQsgAiAbaiELQX8hBiAcIQECQANAIAFBf0YNASAGQQFqIQYgAiABaiEPIAFBf2oiCiEBIA8tAABBOUYNAAsgAiAKaiIPQQFqIgEgAS0AAEEBajoAACAGRQ0BIA9BAmpBMCAG/AsADAELIAJBMToAAAJAIBxFDQAgAkEBakEwIBz8CwALIBsgA08NHSALQTA6AAAgB0EBaiEHIBxBAmohGwsgGyADTQ0dQQAgGyADQYzUxAAQygEAC0HgzcQAQRxBrNPEABCpAwALQaDPxABBHUG808QAEKkDAAtB0M/EAEEcQczTxAAQqQMAC0HE0cQAQTZBrNTEABCpAwALQfzQxABBN0Gc1MQAEKkDAAtBtqjEAEEtQdzTxAAQqQMAC0EAIAlBKEHwr8QAEMoBAAtBKEEoQfCvxAAQ1wIAC0EAIAFBKEHwr8QAEMoBAAtBKEEoQfCvxAAQ1wIAC0EoQShB8K/EABDXAgALQShBKEHwr8QAENcCAAtB06/EAEEaQfCvxAAQqQMAC0EAIBdBKEHwr8QAEMoBAAtB06/EAEEaQfCvxAAQqQMAC0EAIB5BKEHwr8QAEMoBAAtB06/EAEEaQfCvxAAQqQMAC0EAIBdBKEHwr8QAEMoBAAtB06/EAEEaQfCvxAAQqQMAC0EAIAFBKEHwr8QAEMoBAAtBACAeQShB8K/EABDKAQALQShBKEHwr8QAENcCAAtBACABQShB8K/EABDKAQALIAMgA0Hs08QAENcCAAtBKEEoQfCvxAAQ1wIAC0EoQShB8K/EABDXAgALQShBKEHwr8QAENcCAAtBACABQShB8K/EABDKAQALIBsgA0H808QAENcCAAsgACAHOwEIIAAgGzYCBCAAIAI2AgAgBEGgCmokAAvkMgITfwF+IwBBsANrIgskACALQfABahB8AkACQAJAAkACQCALKALwASIMQX9HDQAgCyALLQD0AToAhAMgC0EANgKYAyALQoCAgIAQNwKQAyALQai4wAA2AtACIAtCoICAgAY3AtQCIAsgC0GQA2o2AswCIAtBhANqIAtBzAJqEKoCDQEgCygCkAMhDSALKAKUAyIOIAsoApgDEIIEIQ8CQCANRQ0AIA4gDUEBENUDC0F/IQ4MBAsgCygChAIhECALKAKAAiERIAsoAvwBIRIgCygC+AEhEyALKAL0ASEUQQAhDyALQQA2AoQCIAsgCjYCgAIgCyAJNgL8ASALQYABOgCIAiALQQA2AvgBIAtCgICAgBA3AvABIAtB/AFqIRUCQCAKRQ0AA0AgCSAPai0AACIOQXdqIg1BF0sNA0EBIA10QZOAgARxRQ0DIAogD0EBaiIPRw0ACyALIAo2AoQCCyALQQU2AswCIAtBCGogFRDWAiALQcwCaiALKAIIIAsoAgwQ/gIhDwwCC0HQuMAAQTcgC0GvA2pBwLjAAEGIucAAEMwCAAsCQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCAOQdsARg0AIA5B+wBGDQEgCyAPNgKEAiALQfABaiALQa8DakHQscAAEDkgC0HwAWoQ2QIhDwwQCyALQf8AOgCIAkEBIRYgCyAPQQFqNgKEAiALQQE6AJQDIAsgC0HwAWo2ApADIAtBzAJqIAtBkANqEI4BAkAgCy0AzAJBAUcNACALKALQAiENDAgLIAstAM0CIg9BAkYNAiALQcwCaiALQZADahCOASALLQDMAg0GIAstAM0CIg1BAkYNASALQcwCaiALQZADahCOASALLQDMAg0GAkAgCy0AzQIiDkECRg0AIA1BEHQgD0EIdHIgDkEYdHIhFgwIC0EBIRZBAkH8sMAAEMgCIQ0MBwsgC0H/ADoAiAIgCyAPQQFqIg82AoQCIA8gCk8NAyAKIRZBAiEXQQIhGEECIRlBASEaA0AgCygC/AEhDgJAA0AgDiAPai0AACIbQXdqIg1BF0sNAUEBIA10QZOAgARxRQ0BIBYgD0EBaiIPRw0ACyALIBY2AoQCDAULAkACQAJAAkACQAJAIBtB/QBHDQAgCyAPNgKEAiAZQf8BcUECRg0BIBhB/wFxQQJGDQIgF0H/AXFBAkYNAyAZQf8BcUEIdCAYQf8BcUEQdHIgF0EYdHIhFgwLCyALIA82AoQCAkAgGkEBcQ0AIBtBLEcNBCALIA9BAWoiDzYChAICQCAPIBZPDQADQCAOIA9qLQAAIhtBd2oiDUEZSw0LAkBBASANdEGTgIAEcQ0AIA1BGUcNDAwICyAWIA9BAWoiD0cNAAsgCyAWNgKEAgsgC0EFNgLMAiALQdgBaiAVENYCIAtBzAJqIAsoAtgBIAsoAtwBEP4CIQ1BASEWDAsLIBtBIkYNBCALQRE2AswCIAtByAFqIBUQ1gIgC0HMAmogCygCyAEgCygCzAEQ/gIhDUEBIRYMCgtBASEWQbivwABBBxDpAiENDAkLQQEhFkG/r8AAQQQQ6QIhDQwIC0EBIRZBw6/AAEEEEOkCIQ0MBwsgC0EINgLMAiALQegBaiAVENYCIAtBzAJqIAsoAugBIAsoAuwBEP4CIQ1BASEWDAYLIAtBADYC+AEgCyAPQQFqNgKEAiALQcwCaiAVIAtB8AFqEH4gCygC0AIhDQJAAkACQAJAAkACQAJAAkACQAJAAkAgCygCzAIiD0ECRg0AIAsoAtQCIQ4CQAJAIA9BAUcNAAJAIA5BfGoOBAAGBgUGCyANKAAAQfDqseMGRg0HIA0oAABB8OrNwwZGDQEMBQsCQCAOQXxqDgQABQUDBQsgDSgAAEHw6rHjBkYNBiANKAAAQfDqzcMGRw0ECyAXQf8BcUECRg0EQQEhFkHDr8AAQQQQ6AIhDQwQC0EBIRYMDwsgDSgAAEHw5L2jB3MgDUEDaigAAEH0yo2jB3NyDQEMBwsgDSgAAEHw5L2jB3MgDUEDaigAAEH0yo2jB3NyRQ0GCwJAIAtB8AFqEIICIg1FDQBBASEWDA0LIAtBADYC+AEgCygChAIiDyALKAKAAiIOTw0EQQAhHCALKAL8ASENA0ACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIA0gD2oiFi0AACIbQXdqDiUBAQgIAQgICAgICAgICAgICAgICAgICAEIBQgICAgICAgICAgHAAsgG0Glf2oOIQUHBwcHBwcHBwcHAwcHBwcHBwcBBwcHBwcCBwcHBwcHBQcLIA4gD0EBaiIPRw0MIAsgDjYChAIMEQsgCyAPQQFqIg02AoQCIA0gDk8NBiALIA9BAmoiGzYChAICQCAWQQFqLQAAQfUARw0AIBsgDSAOIA0gDksbIg1GDQcgCyAPQQNqIg42AoQCIBZBAmotAABB7ABHDQAgDiANRg0HIAsgD0EEajYChAIgFkEDai0AAEHsAEYNCgsgC0EJNgLMAiALQaABaiAVEPICIAtBzAJqIAsoAqABIAsoAqQBEP4CIQ1BASEWDBgLIAsgD0EBaiINNgKEAiANIA5PDQYgCyAPQQJqIhs2AoQCAkAgFkEBai0AAEHyAEcNACAbIA0gDiANIA5LGyINRg0HIAsgD0EDaiIONgKEAiAWQQJqLQAAQfUARw0AIA4gDUYNByALIA9BBGo2AoQCIBZBA2otAABB5QBGDQkLIAtBCTYCzAIgC0GwAWogFRDyAiALQcwCaiALKAKwASALKAK0ARD+AiENQQEhFgwXCyALIA9BAWoiDTYChAIgDSAOTw0GIAsgD0ECaiIbNgKEAgJAIBZBAWotAABB4QBHDQAgGyANIA4gDSAOSxsiDUYNByALIA9BA2oiDjYChAIgFkECai0AAEHsAEcNACAOIA1GDQcgCyAPQQRqIg42AoQCIBZBA2otAABB8wBHDQAgDiANRg0HIAsgD0EFajYChAIgFkEEai0AAEHlAEYNCAsgC0EJNgLMAiALQcABaiAVEPICIAtBzAJqIAsoAsABIAsoAsQBEP4CIQ1BASEWDBYLQQEhFiALIA9BAWo2AoQCIBUQiAQiDUUNBgwVCyALIA82AoQCAkAgCygC8AEgCygC+AEiD2sgHEEBcSINTw0AIAtB8AFqIA8gDUEBQQEQlQIgCygC+AEhDwsCQCANRQ0AIAsoAvQBIA9qIBo6AAAgD0EBaiEPCyALIA82AvgBIAsgCygChAJBAWo2AoQCQQAhHQwGC0EBIRYgCyAPQQFqNgKEAiALQfABahCLASINDRMMBAsgCyAPNgKEAgJAIBtBUGpB/wFxQQpJDQAgC0EKNgLMAiALQZABaiAVENYCIAtBzAJqIAsoApABIAsoApQBEP4CIQ1BASEWDBMLIAtB8AFqEIsBIg1FDQNBASEWDBILIAtBBTYCzAIgC0GYAWogFRDyAiALQcwCaiALKAKYASALKAKcARD+AiENQQEhFgwRCyALQQU2AswCIAtBqAFqIBUQ8gIgC0HMAmogCygCqAEgCygCrAEQ/gIhDUEBIRYMEAsgC0EFNgLMAiALQbgBaiAVEPICIAtBzAJqIAsoArgBIAsoArwBEP4CIQ1BASEWDA8LQQEhHQJAIBxBAXFFDQAgGiEbDAELIAsoAvgBIg9FDQggCyAPQX9qIg82AvgBIAsoAvQBIA9qLQAAIRsLAkAgCygChAIiDyALKAKAAiIOSQ0AIBshGgwFCyALKAL0ASEcIAsoAvwBIQ0gCygC+AEhFiAbIRoCQAJAA0ACQAJAAkACQAJAAkACQCANIA9qLQAAIhtBd2oOJAICAQECAQEBAQEBAQEBAQEBAQEBAQEBAgEBAQEBAQEBAQEBAwALIBtB3QBGDQQgG0H9AEYNAwsgCyAPNgKEAgwGCyAOIA9BAWoiD0cNBCALIA42AoQCDAsLIAsgDzYChAIgHUEBcUUNBSALIA9BAWoiDzYChAIMBQsgCyAPNgKEAiAaQf8BcUH7AEYNAQwDCyALIA82AoQCIBpB/wFxQdsARw0CCyALIA9BAWoiDzYChAIgFkUNCiALIBZBf2oiFjYC+AEgHCAWai0AACEaQQEhHSAPIA5JDQAMBwsLIB1BAXENBAsCQCAaQf8BcUH7AEcNAAJAIA8gDk8NAANAAkACQCANIA9qLQAAQXdqIhtBGUsNAEEBIBt0QZOAgARxDQEgG0EZRw0AQQEhFiALIA9BAWo2AoQCIBUQiAQiDQ0SAkACQAJAIAsoAoQCIg8gCygCgAIiDk8NACALKAL8ASENA0ACQCANIA9qLQAAQXdqDjIAAAMDAAMDAwMDAwMDAwMDAwMDAwMDAwADAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBAMLIA4gD0EBaiIPRw0ACyALIA42AoQCCyALQQM2AswCIAtB8ABqIBUQ1gIgC0HMAmogCygCcCALKAJ0EP4CIQ0MFAsgCyAPNgKEAiALQQY2AswCIAtB6ABqIBUQ1gIgC0HMAmogCygCaCALKAJsEP4CIQ0MEwsgCyAPQQFqIg82AoQCDAQLIAsgDzYChAIgC0ERNgLMAiALQdgAaiAVENYCIAtBzAJqIAsoAlggCygCXBD+AiENQQEhFgwRCyAOIA9BAWoiD0cNAAsgCyAONgKEAgsgC0EDNgLMAiALQeAAaiAVENYCIAtBzAJqIAsoAmAgCygCZBD+AiENQQEhFgwOC0EBIRwgDyAOSQ0ADAULCwJAAkAgC0HwAWoQggIiDQ0AIAtBzAJqIAtB8AFqEF0gCy0AzAJBAUcNASALKALQAiENC0EBIRYMDAsgCy0AzQIhFwwFCwJAIBhB/wFxQQJGDQBBASEWQb+vwABBBBDoAiENDAsLAkACQCALQfABahCCAiINDQAgC0HMAmogC0HwAWoQXSALLQDMAkEBRw0BIAsoAtACIQ0LQQEhFgwLCyALLQDNAiEYDAQLQQchDwJAIBpB/wFxIg1B2wBGDQACQCANQfsARg0AQYSzwABBKEG8s8AAEKkDAAtBCCEPCyALIA82AswCIAtB0ABqIBUQ1gIgC0HMAmogCygCUCALKAJUEP4CIQ1BASEWDAkLQQIhDwJAAkAgGkH/AXEiDUHbAEYNACANQfsARw0BQQMhDwsgCyAPNgLMAiALQYABaiAVENYCIAtBzAJqIAsoAoABIAsoAoQBEP4CIQ1BASEWDAkLQYSzwABBKEGss8AAEKkDAAsgC0EFNgLMAiALQfgAaiAVENYCIAtBzAJqIAsoAnggCygCfBD+AiENQQEhFgwHCwJAIBlB/wFxQQJGDQBBASEWQbivwABBBxDoAiENDAcLAkACQCALQfABahCCAiINDQAgC0HMAmogC0HwAWoQXSALLQDMAkEBRw0BIAsoAtACIQ0LQQEhFgwHCyALLQDNAiEZC0EAIRogCygChAIiDyALKAKAAiIWSQ0ADAQLC0EBIRZBAUH8sMAAEMgCIQ0MBQtBASEWQQBB/LDAABDIAiENDAQLAkAgG0H9AEYNACALIA82AoQCIAtBETYCzAIgC0HQAWogFRDWAiALQcwCaiALKALQASALKALUARD+AiENQQEhFgwCCyALIA82AoQCIAtBFTYCzAIgC0HgAWogFRDWAiALQcwCaiALKALgASALKALkARD+AiENQQEhFgwBCyALQQM2AswCIAtBiAFqIBUQ1gIgC0HMAmogCygCiAEgCygCjAEQ/gIhDUEBIRYLIAsgCy0AiAJBAWo6AIgCAkACQAJAAkACQAJAIAsoAoQCIg8gCygCgAIiDk8NACALKAL8ASEbA0ACQCAbIA9qLQAAIhpBd2oOJAAABAQABAQEBAQEBAQEBAQEBAQEBAQEAAQEBAQEBAQEBAQEBQMLIA4gD0EBaiIPRw0ACyALIA42AoQCCyALQQM2AswCIAtBwABqIBUQ1gIgC0HMAmogCygCQCALKAJEEP4CIRoMAwsgGkH9AEYNAwsgCyAPNgKEAiALQRY2AswCIAtBOGogFRDWAiALQcwCaiALKAI4IAsoAjwQ/gIhGgwBCyALIA82AoQCIAtBFTYCzAIgC0HIAGogFRDWAiALQcwCaiALKAJIIAsoAkwQ/gIhGgsgFkEBcUUNCQwICyALIA9BAWoiDzYChAIgDSEaIBZBAXENCAwCCyALKALQAiENQQEhFgsgCyALLQCIAkEBajoAiAICQAJAAkACQAJAIAsoAoQCIg8gCygCgAIiDk8NACALKAL8ASEbA0ACQCAbIA9qLQAAIhpBd2oOJAAABAQABAQEBAQEBAQEBAQEBAQEBAQEAAQEBAQEBAQEBAQEBQMLIA4gD0EBaiIPRw0ACyALIA42AoQCCyALQQI2AswCIAtBGGogFRDWAiALQcwCaiALKAIYIAsoAhwQ/gIhGgwICyAaQd0ARg0CCyALIA82AoQCIAtBFjYCzAIgC0EQaiAVENYCIAtBzAJqIAsoAhAgCygCFBD+AiEaDAYLIAsgD0EBaiIPNgKEAiAPIA5PDQQDQCAbIA9qLQAAIhBBd2oiGkEXSw0DQQEgGnRBk4CABHFFDQMgDiAPQQFqIg9HDQALIA4hDwwDCyALIA9BAWoiDzYChAIgDSEaIBZBAXENBgsCQAJAAkACQCAPIA5PDQADQCAbIA9qLQAAQXdqIg1BF0sNAkEBIA10QZOAgARxRQ0CIA4gD0EBaiIPRw0ACyALIA42AoQCCwJAIAsoAvABIg9FDQAgCygC9AEgD0EBENUDC0EBIQ9BASENIAINAQwCCyALIA82AoQCIAtBFjYCzAIgC0EgaiAVENYCIAtBzAJqIAsoAiAgCygCJBD+AiEPDAgLEIoEAkAgAkEBEOIDIg1FDQAgAkUNASANIAEgAvwKAAAMAQtBASACEKgDAAsgC0GQA2ogFCATEPIBIAtBzAJqIBEgEBDyAQJAIAZFDQAQigQCQCAGQQEQ4gMiDw0AQQEgBhCoAwALIAZFDQAgDyAFIAb8CgAAC0EBIRtBASEOAkAgCEUNABCKBAJAIAhBARDiAyIODQBBASAIEKgDAAsgCEUNACAOIAcgCPwKAAALAkAgBEUNABCKBAJAIARBARDiAyIbDQBBASAEEKgDAAsgBEUNACAbIAMgBPwKAAALIAsgFkEIdiIWOwG+AiALQcACaiAWQRB2OgAAIAtBATsBvAIgC0GBgAQ2ArgCIAsgAjYC+AEgCyANNgL0ASALIAI2AvABIAsgCykCkAM3AvwBIAsgCygCmAM2AoQCIAsgCykCzAI3AogCIAsgCygC1AI2ApACIAsgBDYCtAIgCyAbNgKwAiALIAQ2AqwCIAsgCDYCqAIgCyAONgKkAiALIAg2AqACIAsgBjYCnAIgCyAPNgKYAiALIAY2ApQCIAtBDjYCyAIgC0H8s8AANgLEAiALQYQDaiALQfABahBzIAsoAogDIRsCQAJAAkAgCygChAMiFkF/Rw0AIAsgGzYC+AIgC0EANgKYAyALQoCAgIAQNwKQAyALQai4wAA2AtACIAtCoICAgAY3AtQCIAsgC0GQA2o2AswCIAtB+AJqIAtBzAJqEKsCRQ0BQdC4wABBNyALQa8DakHAuMAAQYi5wAAQzAIACyALQcwCaiAbIAsoAowDIg8QayALQfgCaiAbIA8Q8AEgC0GEA2ogC0HMAmpBCBDwASALQQStQiCGIh4gC0GEA2qthDcDoAMgCyAeIAtB+AJqrYQ3A5gDIAtBAa1CIIYgC0HEAmqthDcDkAMgC0HsAmpBgIDAACALQZADahCmAQJAIAsoAoQDIg9FDQAgCygCiAMgD0EBENUDCwJAIAsoAvgCIg9FDQAgCygC/AIgD0EBENUDCyALKALsAiEOIAsoAvACIQ8gCygC9AIhDSAWRQ0BIBsgFkEBENUDDAELIAspApADIR4gCygCmAMhDyAbEK4CIAsgDzYC1AIgCyAeNwLMAiALQcwCahCbAiEPQX8hDgsgC0HwAWoQpwICQCASRQ0AIBEgEkEBENUDCyAMRQ0HIBQgDEEBENUDDAcLIBBB3QBHDQAgCyAPNgKEAiALQRU2AswCIAtBMGogFRDWAiALQcwCaiALKAIwIAsoAjQQ/gIhGgwCCyALIA82AoQCCyALQRY2AswCIAtBKGogFRDWAiALQcwCaiALKAIoIAsoAiwQ/gIhGgsgFkEBcUUNAQsgGhCuAiANIRoLIBogC0HwAWoQ2QIhDwsCQCALKALwASINRQ0AIAsoAvQBIA1BARDVAwsgDxCfAiEPAkAgEkUNACARIBJBARDVAwtBfyEOAkAgDA0ADAELIBQgDEEBENUDCwJAIApFDQAgCSAKQQEQ1QMLAkAgCEUNACAHIAhBARDVAwsCQCAGRQ0AIAUgBkEBENUDCwJAIARFDQAgAyAEQQEQ1QMLAkAgAkUNACABIAJBARDVAwsCQAJAAkAgDkF/Rw0AQQEhDkEAIRtBACENDAELIA8hGwJAIA4gDU0NAAJAIA0NAEEBIRsgDyAOQQEQ1QMMAQsgDyAOQQEgDRC7AyIbRQ0CC0EAIQ9BACEOCyAAIA42AgwgACAPNgIIIAAgDTYCBCAAIBs2AgAgC0GwA2okAA8LQQEgDRCoAwALsyoCE38CfiMAQZAFayIEJAACQAJAAkACQCADDQAgAEEBOwGABEEAIQUgAEEAQaACQQ9BABAUIABBAUEgQQ9BABAUQQAhBgJAIAAtAJ0dDQBBASEGIAAtAJwdDQACQCAALQCbHUUNAEECIQYMAQsCQCAALQCaHUUNAEEDIQYMAQsCQCAALQCZHUUNAEEEIQYMAQsCQCAALQCYHUUNAEEFIQYMAQsCQCAALQCXHUUNAEEGIQYMAQsCQCAALQCWHUUNAEEHIQYMAQsCQCAALQCVHUUNAEEIIQYMAQsCQCAALQCUHUUNAEEJIQYMAQsCQCAALQCTHUUNAEEKIQYMAQsCQCAALQCSHUUNAEELIQYMAQsCQCAALQCRHUUNAEEMIQYMAQsCQCAALQCQHUUNAEENIQYMAQsCQCAALQCPHUUNAEEOIQYMAQsCQCAALQCOHUUNAEEPIQYMAQsCQCAALQCNHUUNAEEQIQYMAQsCQCAALQCMHUUNAEERIQYMAQsCQCAALQCLHUUNAEESIQYMAQsCQCAALQCKHUUNAEETIQYMAQsCQCAALQCJHUUNAEEUIQYMAQsCQCAALQCIHUUNAEEVIQYMAQsCQCAALQCHHUUNAEEWIQYMAQsCQCAALQCGHUUNAEEXIQYMAQsCQCAALQCFHUUNAEEYIQYMAQsCQCAALQCEHUUNAEEZIQYMAQsCQCAALQCDHUUNAEEaIQYMAQsCQCAALQCCHUUNAEEbIQYMAQtBHEEdIAAtAIEdGyEGC0GeAiAGayEDAkAgAC0AvR0NAAJAIAAtALwdRQ0AQQEhBQwBCwJAIAAtALsdRQ0AQQIhBQwBCwJAIAAtALodRQ0AQQMhBQwBCwJAIAAtALkdRQ0AQQQhBQwBCwJAIAAtALgdRQ0AQQUhBQwBCwJAIAAtALcdRQ0AQQYhBQwBCwJAIAAtALYdRQ0AQQchBQwBCwJAIAAtALUdRQ0AQQghBQwBCwJAIAAtALQdRQ0AQQkhBQwBCwJAIAAtALMdRQ0AQQohBQwBCwJAIAAtALIdRQ0AQQshBQwBCwJAIAAtALEdRQ0AQQwhBQwBCwJAIAAtALAdRQ0AQQ0hBQwBCwJAIAAtAK8dRQ0AQQ4hBQwBCwJAIAAtAK4dRQ0AQQ8hBQwBCwJAIAAtAK0dRQ0AQRAhBQwBCwJAIAAtAKwdRQ0AQREhBQwBCwJAIAAtAKsdRQ0AQRIhBQwBCwJAIAAtAKodRQ0AQRMhBQwBCwJAIAAtAKkdRQ0AQRQhBQwBCwJAIAAtAKgdRQ0AQRUhBQwBCwJAIAAtAKcdRQ0AQRYhBQwBCwJAIAAtAKYdRQ0AQRchBQwBCwJAIAAtAKUdRQ0AQRghBQwBCwJAIAAtAKQdRQ0AQRkhBQwBCwJAIAAtAKMdRQ0AQRohBQwBCwJAIAAtAKIdRQ0AQRshBQwBC0EcQR0gAC0AoR0bIQULQQAhByAEQcQCakEAQcAC/AsAIARBBGogA2ohCAJAIAZBImoiCUUNACAIQQAgCfwLAAsCQCADRQ0AIARBBGogAEGAG2ogA/wKAAALAkBBHiAFayIDRQ0AIAggAEGgHWogA/wKAAALIABCADcBngkgAEIANwGYCSAAQgA3AZAJIABCADcBiAkgAEIANwGACSAAQYAJaiEKIAUgBmpBxH1qIQsgBEEEaiEJQf8BIQhBACEDQQAhDAJAAkACQAJAA0AgCCENAkACQAJAAkAgCS0AACIIDQACQCAMQf//A3EiDg0AIAchDQwCCwJAIA5BA0kNACAAIAAvAaAJQQFqOwGgCSAHQb4CSw0GIARBxAJqIAdqIg0gDEF9ajoAASANQRA6AAAgB0ECaiENDAILIAogDUH/AXFBAXRqIg8gDy8BACAMajsBACAEIA06AIYFIAQgDToAhQUgBCANOgCEBSAHIA5qIg0gB0kNBSANQcECTw0FIA5FDQEgBEHEAmogB2ogBEGEBWogDvwKAAAMAQsCQAJAIAMNACAHIQ4MAQsCQAJAAkAgA0EDSQ0AIANBC0kNASAAIAAvAaQJQQFqOwGkCSAHQb4CSw0IIARBxAJqIAdqIg4gA0F1ajoAASAOQRI6AAAMAgsgCiAKLwEAIANqOwEAIAMgB2oiDiADSQ0HIA5BwAJLDQcgA0UNAiAEQcQCaiAHakEAIAP8CwAMAgsgACAALwGiCUEBajsBogkgB0G+AksNBiAEQcQCaiAHaiIOIANBfWo6AAEgDkEROgAACyAHQQJqIQ4LAkACQAJAIAggDUH/AXEiA0cNACAMQQFqIgxB//8DcUEGRg0BQQAhAyAOIQcMBQsCQCAMQf//A3EiBw0AIA4hAwwCCwJAIAdBA0kNACAAIAAvAaAJQQFqOwGgCSAOQb4CSw0HIARBxAJqIA5qIgMgDEF9ajoAASADQRA6AAAgDkECaiEDDAILIAogA0EBdGoiAyADLwEAIAxqOwEAIAQgDToAhgUgBCANOgCFBSAEIA06AIQFIA4gB2oiAyAOSQ0GIANBwQJPDQYgB0UNASAEQcQCaiAOaiAEQYQFaiAH/AoAAAwBCyAAIAAvAaAJQQFqOwGgCSAOQb4CSw0FIARBxAJqIA5qQZAGOwAAIA5BAmohBwwCCyAKIAhBAXRqIgcgBy8BAEEBajsBACADQb8CSw0EIARBxAJqIANqIAg6AAAgA0EBaiEHDAELAkAgA0EBaiIDQYoBRg0AQQAhDCANIQcMAgsgACAALwGkCUEBajsBpAkgDUG+AksNAyAEQcQCaiANakGS/gE7AAAgDUECaiEHC0EAIQxBACEDCyAJQQFqIQkgC0EBaiILDQALAkACQCAMQf//A3EiCQ0AAkAgAw0AIAchDwwCCwJAIANBA0kNAAJAIANBC0kNACAAIAAvAaQJQQFqOwGkCSAHQb4CSw0EIARBxAJqIAdqIgggA0F1ajoAASAIQRI6AAAgB0ECaiEPDAMLIAAgAC8BoglBAWo7AaIJIAdBvgJLDQMgBEHEAmogB2oiCCADQX1qOgABIAhBEToAACAHQQJqIQ8MAgsgCiAKLwEAIANqOwEAIAcgA2oiDyAHSQ0CIA9BwAJLDQIgA0UNASAEQcQCaiAHakEAIAP8CwAMAQsCQCAJQQNJDQAgACAALwGgCUEBajsBoAkgB0G+AksNAiAEQcQCaiAHaiIDIAxBfWo6AAEgA0EQOgAAIAdBAmohDwwBCyAKIAhBAXRqIgMgAy8BACAMajsBACAEIAg6AIYFIAQgCDoAhQUgBCAIOgCEBSAHIAxB//8DcSIDaiIPIAdJDQEgD0HBAk8NASADRQ0AIARBxAJqIAdqIARBhAVqIAP8CgAAC0ETIQsgAEECQRNBB0EAEBQgASABKAIQIgNBDGoiCDYCEEECIAN0IAEoAgxyQR0gBmsgA0ECanRyQR0gBWsgA0EHanRyIQkCQCAALQDPHw0AAkAgAC0AwR9FDQBBEiELDAELAkAgAC0Azh9FDQBBESELDAELAkAgAC0Awh9FDQBBECELDAELAkAgAC0AzR9FDQBBDyELDAELAkAgAC0Awx9FDQBBDiELDAELAkAgAC0AzB9FDQBBDSELDAELAkAgAC0AxB9FDQBBDCELDAELAkAgAC0Ayx9FDQBBCyELDAELAkAgAC0AxR9FDQBBCiELDAELAkAgAC0Ayh9FDQBBCSELDAELAkAgAC0Axh9FDQBBCCELDAELAkAgAC0AyR9FDQBBByELDAELAkAgAC0Axx9FDQBBBiELDAELQQVBBCAALQDIHxshCwsgASAJIAtBfGogCHRyIgc2AgwCQAJAIANBEGoiCUEHSw0AIAEoAgghCCABKAIAIQ0gASgCBCEFDAELIAEoAggiAyABKAIEIgUgAyAFSxshDiABKAIAIQ0DQCAOIANGDQMgASAHQQh2Igw2AgwgASADQQFqIgg2AgggDSADaiAHOgAAIAghAyAMIQcgCUF4aiIJQQdLDQALIAwhBwsgAEHAH2ohBiABIAk2AhBBACEDA0AgBiADQe68wABqLQAAai0AACIMQQhPDQMgASAMIAl0IAdyIgw2AgwgCUEDaiEOAkACQCAJQQVPDQAgDCEHIA4hCQwBCyAIIAVPDQUgASAMQQh2Igc2AgwgASAIQQFqIg42AgggDSAIaiAMOgAAIAlBe2ohCSAOIQgLIAEgCTYCECALIANBAWoiA0YNBgwACwtBAiEJDAYLIAEgCTYCECAOIAVBkL/AABDXAgALQdC+wABBMEGAv8AAEKkDAAsgASAONgIQIAggBUGQv8AAENcCAAsgAEGAG2pBCEGQAfwLACAAQZAcakEJQfAA/AsAIABCh46cuPDgwYMHNwGQHSAAQoeOnLjw4MGDBzcBiB0gAEKHjpy48ODBgwc3AYAdIABChYqUqNCgwYIFNwGgHSAAQoiQoMCAgYKECDcBmB0gAEKFipSo0KDBggU3AagdIABChYqUqNCgwYIFNwGwHSAAQoWKlKjQoMGCBTcBuB0gAEEAQaACQQ9BARAUIABBAUEgQQ9BARAUIAFBASABKAIQIgN0IAEoAgxyIgg2AgwCQAJAAkAgA0ECaiIJQQhPDQAgCCEHDAELIAEoAggiAyABKAIEIgsgAyALSxshDSABKAIAIQ4DQCANIANGDQIgASAIQQh2Igc2AgwgASADQQFqIgw2AgggDiADaiAIOgAAIAwhAyAHIQggCUF4aiIJQQdLDQALCyABIAk2AhAMAgsgASAJNgIQIA0gC0GQv8AAENcCAAsgD0UNACAAQcAWaiEQIAEoAgghA0EAIQsDQAJAAkACQAJAAkACQAJAIAtBvwJLDQAgBEHEAmogC2otAAAiCkETTw0BIBAgCkEBdGovAQAiCCAGIApqLQAAIg52DQIgASAIIAl0IAdyIgw2AgwCQAJAIAkgDmoiCUEITw0AIAMhCCAMIQcMAQsgAyAFIAMgBUsbIQ4DQCAOIANGDQUgASAMQQh2Igc2AgwgASADQQFqIgg2AgggDSADaiAMOgAAIAghAyAHIQwgCUF4aiIJQQdLDQALCyALQQFqIQwgASAJNgIQAkAgCkEPSw0AIAghAyAMIQsMBwsCQCALQb8CRg0AIARBxAJqIAxqLQAAIQMgBEEHNgKMBSAEQoKAgIAwNwKEBSADIARBhAVqIApBAnRqQUBqKAIAIg52DQUgASADIAl0IAdyIgw2AgwCQAJAIA4gCWoiCUEITw0AIAghAyAMIQcMAQsgCCAFIAggBUsbIQ4DQCAOIAhGDQggASAMQQh2Igc2AgwgASAIQQFqIgM2AgggDSAIaiAMOgAAIAMhCCAHIQwgCUF4aiIJQQdLDQALCyABIAk2AhAgC0ECaiELDAcLQcACQcACQfzAwAAQ1wIACyALQcACQbDAwAAQ1wIAC0HAwMAAQStB7MDAABCpAwALQdC+wABBMEGAv8AAEKkDAAsgASAJNgIQIA4gBUGQv8AAENcCAAtB0L7AAEEwQYC/wAAQqQMACyABIAk2AhAgDiAFQZC/wAAQ1wIACyALIA9JDQALCyAHrSEXAkAgAigCgIAEIgNFDQAgA0GAgAQgA0GAgARJGyEGIABBoB1qIRAgAEGAEmohESAAQYAbaiELIABBwA1qIQogASgCCCEDIAEoAgAhBSABKAIEIQ5BASEIQQAhBwNAAkACQCAIQQFGDQAgByEMDAELIAdBAWohDCACIAdqLQAAQYACciEICwJAAkACQAJAAkACQCAIQQFxRQ0AIAIgDEECakH//wNxai0AACIHQQh0IAIgDEEBakH//wNxai0AAHIhDSALIAIgDEH//wNxai0AACIPLQCMyEBBH3FBgAJyIhJqLQAAIRMgDy0AgMxAIhRBB3FBAnQoArzLQCEVIAogEkEBdGozAQAhGCAHQQJJDQIgB8BBAEgNASAHQZDOwABqIRIgB0GMw8AAaiEWDAQLIAxBAWohByAIQQF2IRIgCSALIAIgDEH//wNxai0AACIPai0AAGohDSAKIA9BAXRqMwEAIAmthiAXhCEXAkAgCEECcUUNACASIQgMBQsCQCAHIAZJDQAgEiEIDAULIAxBAmohCSAIQQJ2IRIgDSALIAIgB0H//wNxai0AACIHai0AAGohDyAKIAdBAXRqMwEAIA2thiAXhCEXIAhBBHENAiAJIAZPDQIgDEEDaiEHIAhBA3YhCCAPIAsgAiAJQf//A3FqLQAAIglqLQAAaiENIAogCUEBdGozAQAgD62GIBeEIRcMBAsgB0GAAUGAzsAAENcCAAsgDUGQz8AAaiESIA1BjMTAAGohFgwBCyAPIQ0gCSEHIBIhCAwBCyAMQQNqIQcgCEEBdiEIIBggCa2GIBUgD3GtIAkgE2oiCa2GhCARIBYtAAAiDEEBdGozAQAgCSAUaiIJrYaEIBItAAAiD0EPcUECdCgCvMtAIA1xrSAJIBAgDGotAABqIgmthoQgF4QhFyAJIA9qIQ0LIANBCGohCQJAIANBd0sNACAJIA5LDQAgBSADaiAXNwAAQQIhCSANQQN2IgwgA2oiAyAMSQ0DIAMgDksNAyABIAM2AgggDUEHcSEJIBcgDUE4ca2IIRcgByAGSQ0BDAILCyADIAkgDkGgv8AAEMoBAAsCQAJAIAkNAEEAIQhBACEHDAELIAEoAgghDCABKAIAIQ4gASgCBCEKQQAhB0EAIQgCQAJAA0AgCUEQIAlBEEkbIgtBAnQoArzLQCAXp3EiAyALdg0BIAMgB3QgCHIhCAJAIAcgC2oiB0EISQ0AIAwgCiAMIApLGyENIAwhAwNAIA0gA0YNBCABIANBAWoiDDYCCCAOIANqIAg6AAAgCEEIdiEIIAwhAyAHQXhqIgdBB0sNAAsLIBcgC62IIRcgCSALayIJRQ0DDAALC0HQvsAAQTBBgL/AABCpAwALIAEgBzYCECANIApBkL/AABDXAgALAkACQCAALwHAESIDIAAtAIAdIgl2DQAgASADIAd0IAhyIgg2AgwCQCAHIAlqIglBCEkNACABKAIIIgMgASgCBCIAIAMgAEsbIQ0gASgCACEOA0AgDSADRg0DIAEgCEEIdiIHNgIMIAEgA0EBaiIMNgIIIA4gA2ogCDoAACAMIQMgByEIIAlBeGoiCUEHSw0ACwsgASAJNgIQQQEhCQwCC0HQvsAAQTBBgL/AABCpAwALIAEgCTYCECANIABBkL/AABDXAgALIARBkAVqJAAgCQupJgIcfwN+IwBBwAZrIgUkAAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgASkDACIhQgBRDQAgASkDCCIiQgBRDQEgASkDECIjQgBRDQIgIyAhQn+FVg0DICEgIlQNBCABLgEYIQEgBSAhPgIMIAUgIUIgiCIiPgIQIAVBAUECICJQGzYCrAEgBUEUakEAQZgB/AsAIAVBtAFqQQBBnAH8CwAgBUEBNgKwASAFQQE2AtACIAGsICFCf3x5fULCmsHoBH5CgKHNoLQCfEIgiKciBsEhBwJAAkAgAUEASA0AIAVBDGogARBwGgwBCyAFQbABakEAIAFrwRBwGgsCQAJAIAdBf0oNACAFQQxqQQAgB2tB//8DcRA1GgwBCyAFQbABaiAGQf//AXEQNRoLIAVBnAVqIAVBsAFqQaQB/AoAACADIQgCQCADQQpJDQAgBUGcBWpBeGohCSADIQgDQAJAAkACQAJAIAUoArwGIgFBKEsNACABRQ0DIAFBAnQiAUF8aiIGDQEgBUGcBWogAWohAUIAISEMAgtBACABQShB8K/EABDKAQALIAZBAnZBAWoiBkEBcSEKIAkgAWohASAGQf7///8HcSEGQgAhIQNAIAFBBGoiCyAhQiCGIAs1AgCEIiFCgJTr3AOAIiI+AgAgASAhICJCgJTr3AN+fUIghiABNQIAhCIhQoCU69wDgCIiPgIAICEgIkKAlOvcA359ISEgAUF4aiEBIAZBfmoiBg0ACyAKRQ0BIAFBCGohAQsgAUF8aiIBICFCIIYgATUCAIRCgJTr3AOAPgIACyAIQXdqIghBCUsNAAsLIAhBAnQoArzUREEBdCIGRQ0FAkACQAJAAkACQCAFKAK8BiIBQShLDQACQCABDQBBACEBDAULIAatISEgAUECdCIBQXxqIgYNASAFQZwFaiABaiEBQgAhIgwCC0EAIAFBKEHwr8QAEMoBAAsgBkECdkEBaiIGQQFxIQggBkH+////B3EhBiABIAVBnAVqakF4aiEBQgAhIgNAIAFBBGoiCyAiQiCGIAs1AgCEIiIgIYAiIz4CACABICIgIyAhfn1CIIYgATUCAIQiIiAhgCIjPgIAICIgIyAhfn0hIiABQXhqIQEgBkF+aiIGDQALIAhFDQEgAUEIaiEBCyABQXxqIgEgIkIghiABNQIAhCAhgD4CAAsgBSgCvAYhAQsgBSgCrAEiDCABIAwgAUsbIg1BKEsNBgJAAkAgDQ0AQQAhDQwBC0EAIQhBACEKAkACQCANQQFGDQAgDUEBcSEOIA1BPnEhD0EAIQogBUGcBWohASAFQQxqIQZBACEIA0AgASAGKAIAIgkgASgCAGoiCyAIQQFxaiIQNgIAIAFBBGoiCCAGQQRqKAIAIhEgCCgCAGoiCCALIAlJIBAgC0lyaiILNgIAIAggEUkgCyAISXIhCCAGQQhqIQYgAUEIaiEBIA8gCkECaiIKRw0ACyAORQ0BCyAFQZwFaiAKQQJ0IgFqIgYgBUEMaiABaigCACILIAYoAgBqIgEgCGoiBjYCACABIAtJIAYgAUlyIQgLIAhFDQAgDUEoRg0IIAVBnAVqIA1BAnRqQQE2AgAgDUEBaiENCyAFIA02ArwGIAUoAtACIhIgDSASIA1LGyIBQSlPDQggAUECdCEBIAVBnAVqQXxqIQYCQAJAA0AgAUUNASAGIAFqKAIAIgsgAUF8aiIBIAVBsAFqaigCACIIRg0ACyALIAhPDQACQCAMDQBBACEMIAVBADYCrAEMAgsgDEECdCIKQXxqIgFBAnZBAWoiBkEDcSEIAkACQAJAIAFBDE8NAEIAISEgBUEMaiEBDAELIAZB/P///wdxIQZCACEhIAVBDGohAQNAIAEgATUCAEIKfiAhfCIhPgIAIAFBBGoiCyALNQIAQgp+ICFCIIh8IiE+AgAgAUEIaiILIAs1AgBCCn4gIUIgiHwiIT4CACABQQxqIgsgCzUCAEIKfiAhQiCIfCIhPgIAICFCIIghISABQRBqIQEgBkF8aiIGDQALIAhFDQELIAhBAnQhBgNAIAEgATUCAEIKfiAhfCIhPgIAIAFBBGohASAhQiCIISEgBkF8aiIGDQALCwJAICFQDQAgDEEoRg0MIAVBDGogCmogIac2AgAgDEEBaiEMCyAFIAw2AqwBDAELIAdBAWohBwtBACETQQEhEAJAIAfBIgEgBMEiBkgiFEUNAEEAIQkMFgtBACEJIAcgBGvBIAMgASAGayADSRsiFUUNFSAFQdQCaiAFQbABakGkAfwKAAAgBUHUAmpBARBwIRYgBUH4A2ogBUGwAWpBpAH8CgAAIAVB+ANqQQIQcCEXIAVBnAVqIAVBsAFqQaQB/AoAACAFQbABakF8aiEOIAVB1AJqQXxqIQQgBUH4A2pBfGohDSAFQZwFakF8aiEPIAVBnAVqQQMQcCEYIBYoAqABIRkgFygCoAEhGiAYKAKgASEbQQAhHCAFKAKsASEMAkACQANAIBwhHSAMQSlPDQ0gHUEBaiEcIAxBAnQhC0EAIQEDQCALIAFGDQMgBUEMaiABaiEGIAFBBGohASAGKAIARQ0ACyAbIAwgGyAMSxsiHkEpTw0OIB5BAnQhAQJAAkADQCABRQ0BIA8gAWohBiABQXxqIgEgBUEMamooAgAiCyAGKAIAIgZGDQALQQAhHyALIAZJDQELQQEhCEEAIQoCQAJAIB5BAUYNACAeQQFxISAgHkE+cSEMQQAhCkEBIQggBUEMaiEBIAVBnAVqIQYDQCABIAEoAgAiCSAGKAIAQX9zaiILIAhBAXFqIhA2AgAgAUEEaiIIIAgoAgAiESAGQQRqKAIAQX9zaiIIIAsgCUkgECALSXJqIgs2AgAgCCARSSALIAhJciEIIAZBCGohBiABQQhqIQEgDCAKQQJqIgpHDQALICBFDQELIAVBDGogCkECdCIBaiIGIAYoAgAiBiAYIAFqKAIAQX9zaiIBIAhqIgs2AgAgASAGSSALIAFJciEICyAIRQ0QIAUgHjYCrAFBCCEfIB4hDAsgGiAMIBogDEsbIh5BKU8NECAeQQJ0IQECQAJAA0AgAUUNASANIAFqIQYgAUF8aiIBIAVBDGpqKAIAIgsgBigCACIGRg0ACyALIAZPDQAgDCEeDAELAkAgHkUNAEEBIQhBACEKAkACQCAeQQFGDQAgHkEBcSEgIB5BPnEhDEEAIQpBASEIIAVBDGohASAFQfgDaiEGA0AgASABKAIAIgkgBigCAEF/c2oiCyAIQQFxaiIQNgIAIAFBBGoiCCAIKAIAIhEgBkEEaigCAEF/c2oiCCALIAlJIBAgC0lyaiILNgIAIAggEUkgCyAISXIhCCAGQQhqIQYgAUEIaiEBIAwgCkECaiIKRw0ACyAgRQ0BCyAFQQxqIApBAnQiAWoiBiAGKAIAIgYgFyABaigCAEF/c2oiASAIaiILNgIAIAEgBkkgCyABSXIhCAsgCEUNEwsgBSAeNgKsASAfQQRyIR8LIBkgHiAZIB5LGyIgQSlPDRIgIEECdCEBAkACQANAIAFFDQEgBCABaiEGIAFBfGoiASAFQQxqaigCACILIAYoAgAiBkYNAAsgCyAGTw0AIB4hIAwBCwJAICBFDQBBASEIQQAhCgJAAkAgIEEBRg0AICBBAXEhHiAgQT5xIQxBACEKQQEhCCAFQQxqIQEgBUHUAmohBgNAIAEgASgCACIJIAYoAgBBf3NqIgsgCEEBcWoiEDYCACABQQRqIgggCCgCACIRIAZBBGooAgBBf3NqIgggCyAJSSAQIAtJcmoiCzYCACAIIBFJIAsgCElyIQggBkEIaiEGIAFBCGohASAMIApBAmoiCkcNAAsgHkUNAQsgBUEMaiAKQQJ0IgFqIgYgBigCACIGIBYgAWooAgBBf3NqIgEgCGoiCzYCACABIAZJIAsgAUlyIQgLIAhFDRULIAUgIDYCrAEgH0ECaiEfCyASICAgEiAgSxsiDEEpTw0UIAxBAnQhAQJAAkADQCABRQ0BIA4gAWohBiABQXxqIgEgBUEMamooAgAiCyAGKAIAIgZGDQALIAsgBk8NACAgIQwMAQsCQCAMRQ0AQQEhCEEAIQoCQAJAIAxBAUYNACAMQQFxISAgDEE+cSEeQQAhCkEBIQggBUEMaiEBIAVBsAFqIQYDQCABIAEoAgAiCSAGKAIAQX9zaiILIAhBAXFqIhA2AgAgAUEEaiIIIAgoAgAiESAGQQRqKAIAQX9zaiIIIAsgCUkgECALSXJqIgs2AgAgCCARSSALIAhJciEIIAZBCGohBiABQQhqIQEgHiAKQQJqIgpHDQALICBFDQELIAVBDGogCkECdCIBaiIGIAYoAgAiBiAFQbABaiABaigCAEF/c2oiASAIaiILNgIAIAEgBkkgCyABSXIhCAsgCEUNFwsgBSAMNgKsASAfQQFqIR8LIB0gA0YNASACIB1qIB9BMGo6AAACQAJAIAwNAEEAIQwMAQsgDEECdCIKQXxqIgFBAnZBAWoiBkEDcSEIAkACQAJAIAFBDE8NAEIAISEgBUEMaiEBDAELIAZB/P///wdxIQZCACEhIAVBDGohAQNAIAEgATUCAEIKfiAhfCIhPgIAIAFBBGoiCyALNQIAQgp+ICFCIIh8IiE+AgAgAUEIaiILIAs1AgBCCn4gIUIgiHwiIT4CACABQQxqIgsgCzUCAEIKfiAhQiCIfCIhPgIAICFCIIghISABQRBqIQEgBkF8aiIGDQALIAhFDQELIAhBAnQhBgNAIAEgATUCAEIKfiAhfCIhPgIAIAFBBGohASAhQiCIISEgBkF8aiIGDQALCyAhUA0AIAxBKEYNFyAFQQxqIApqICGnNgIAIAxBAWohDAsgBSAMNgKsASAcIBVHDQALQQAhECAVIQkMFwsgAyADQezSxAAQ1wIACyAVIANLDRQCQCAVIB1GDQAgFSAdayIBRQ0AIAIgHWpBMCAB/AsACyAAIAc7AQggACAVNgIEDBYLQeDNxABBHEGM0sQAEKkDAAtBoM/EAEEdQZzSxAAQqQMAC0HQz8QAQRxBrNLEABCpAwALQcTRxABBNkGc08QAEKkDAAtB/NDEAEE3QYzTxAAQqQMAC0G4r8QAQRtB8K/EABCpAwALQQAgDUEoQfCvxAAQygEAC0EoQShB8K/EABDXAgALQQAgAUEoQfCvxAAQygEAC0EoQShB8K/EABDXAgALQQAgDEEoQfCvxAAQygEAC0EAIB5BKEHwr8QAEMoBAAtB06/EAEEaQfCvxAAQqQMAC0EAIB5BKEHwr8QAEMoBAAtB06/EAEEaQfCvxAAQqQMAC0EAICBBKEHwr8QAEMoBAAtB06/EAEEaQfCvxAAQqQMAC0EAIAxBKEHwr8QAEMoBAAtB06/EAEEaQfCvxAAQqQMAC0EoQShB8K/EABDXAgALIB0gFSADQfzSxAAQygEACwJAAkACQAJAAkACQAJAAkAgEkUNACASQQJ0IgpBfGoiAUECdkEBaiIGQQNxIQgCQAJAAkAgAUEMTw0AQgAhISAFQbABaiEBDAELIAZB/P///wdxIQZCACEhIAVBsAFqIQEDQCABIAE1AgBCBX4gIXwiIT4CACABQQRqIgsgCzUCAEIFfiAhQiCIfCIhPgIAIAFBCGoiCyALNQIAQgV+ICFCIIh8IiE+AgAgAUEMaiILIAs1AgBCBX4gIUIgiHwiIT4CACAhQiCIISEgAUEQaiEBIAZBfGoiBg0ACyAIRQ0BCyAIQQJ0IQYDQCABIAE1AgBCBX4gIXwiIT4CACABQQRqIQEgIUIgiCEhIAZBfGoiBg0ACwsCQCAhUEUNACASIRMMAQsgEkEoRg0BIAVBsAFqIApqICGnNgIAIBJBAWohEwsgBSATNgLQAiATIAwgEyAMSxsiAUEpTw0BIAFBAnQhASAFQQxqQXxqIQggBUGwAWpBfGohCgJAAkADQCABRQ0BIAogAWohBiAIIAFqIQsgAUF8aiEBIAsoAgAiCyAGKAIAIgZGDQALIAsgBksgCyAGSWtB/wFxDgIAAQYLQQAhASAQDQYgCUF/aiIBIANPDQMgAiABai0AAEEBcUUNBQsgCSADSw0DIAIgCWohCEEAIQEgAiEGAkADQCAJIAFGDQEgAUEBaiEBIAZBf2oiBiAJaiILLQAAQTlGDQALIAsgCy0AAEEBajoAACABQX9qIgFFDQUgC0EBakEwIAH8CwAMBQtBMSEBAkAgEA0AIAJBMToAAEEwIQEgCUF/aiIGRQ0AIAJBAWpBMCAG/AsACyAHQQFqIQcgFA0EIAkgA08NBCAIIAE6AAAgCUEBaiEJDAQLQShBKEHwr8QAENcCAAtBACABQShB8K/EABDKAQALIAEgA0G80sQAENcCAAtBACAJIANBzNLEABDKAQALIAkgA0sNASAJIQELIAAgBzsBCCAAIAE2AgQMAQtBACAJIANB3NLEABDKAQALIAAgAjYCACAFQcAGaiQAC4kbASB/IAAgACgCBCABKAAIIgVqIAAoAhQiBmoiByABKAAMIghqIAcgA0IgiKdzQRB3IglBhd2e23tqIgogBnNBFHciC2oiDCABKAAoIgZqIAAoAgggASgAECIHaiAAKAIYIg1qIg4gASgAFCIPaiAOIAJB/wFxc0EQdyICQfLmu+MDaiIOIA1zQRR3Ig1qIhAgAnNBGHciESAOaiISIA1zQRl3IhNqIhQgASgALCICaiAUIAAoAgAgASgAACINaiAAKAIQIhVqIhYgASgABCIOaiAWIAOnc0EQdyIWQefMp9AGaiIXIBVzQRR3IhhqIhkgFnNBGHciFnNBEHciGiAAKAIMIAEoABgiFGogACgCHCIbaiIcIAEoABwiFWogHCAEQf8BcXNBEHciBEG66r+qemoiHCAbc0EUdyIbaiIdIARzQRh3Ih4gHGoiHGoiHyATc0EUdyITaiIgIAhqIBkgASgAICIEaiAMIAlzQRh3IgwgCmoiGSALc0EZdyIKaiILIAEoACQiCWogCyAec0EQdyILIBJqIhIgCnNBFHciCmoiHiALc0EYdyIhIBJqIhIgCnNBGXciImoiIyAGaiAjIBAgASgAMCIKaiAcIBtzQRl3IhBqIhsgASgANCILaiAbIAxzQRB3IgwgFiAXaiIWaiIXIBBzQRR3IhBqIhsgDHNBGHciHHNBEHciIyAdIAEoADgiDGogFiAYc0EZdyIWaiIYIAEoADwiAWogGCARc0EQdyIRIBlqIhggFnNBFHciFmoiGSARc0EYdyIRIBhqIhhqIh0gInNBFHciImoiJCAKaiAbIBVqICAgGnNBGHciGiAfaiIbIBNzQRl3IhNqIh8gDWogHyARc0EQdyIRIBJqIhIgE3NBFHciE2oiHyARc0EYdyIRIBJqIhIgE3NBGXciE2oiICAPaiAgIB4gBWogGCAWc0EZdyIWaiIYIBRqIBggGnNBEHciGCAcIBdqIhdqIhogFnNBFHciFmoiHCAYc0EYdyIYc0EQdyIeIBkgB2ogFyAQc0EZdyIQaiIXIAtqIBcgIXNBEHciFyAbaiIZIBBzQRR3IhBqIhsgF3NBGHciFyAZaiIZaiIgIBNzQRR3IhNqIiEgBmogHCAOaiAkICNzQRh3IhwgHWoiHSAic0EZdyIiaiIjIAJqICMgF3NBEHciFyASaiISICJzQRR3IiJqIiMgF3NBGHciFyASaiISICJzQRl3IiJqIiQgCmogJCAfIAlqIBkgEHNBGXciEGoiGSAMaiAZIBxzQRB3IhkgGCAaaiIYaiIaIBBzQRR3IhBqIhwgGXNBGHciGXNBEHciHyAbIAFqIBggFnNBGXciFmoiGCAEaiAYIBFzQRB3IhEgHWoiGCAWc0EUdyIWaiIbIBFzQRh3IhEgGGoiGGoiHSAic0EUdyIiaiIkIAlqIBwgC2ogISAec0EYdyIcICBqIh4gE3NBGXciE2oiICAFaiAgIBFzQRB3IhEgEmoiEiATc0EUdyITaiIgIBFzQRh3IhEgEmoiEiATc0EZdyITaiIhIA1qICEgIyAIaiAYIBZzQRl3IhZqIhggB2ogGCAcc0EQdyIYIBkgGmoiGWoiGiAWc0EUdyIWaiIcIBhzQRh3IhhzQRB3IiEgGyAVaiAZIBBzQRl3IhBqIhkgDGogGSAXc0EQdyIXIB5qIhkgEHNBFHciEGoiGyAXc0EYdyIXIBlqIhlqIh4gE3NBFHciE2oiIyAKaiAcIBRqICQgH3NBGHciHCAdaiIdICJzQRl3Ih9qIiIgD2ogIiAXc0EQdyIXIBJqIhIgH3NBFHciH2oiIiAXc0EYdyIXIBJqIhIgH3NBGXciH2oiJCAJaiAkICAgAmogGSAQc0EZdyIQaiIZIAFqIBkgHHNBEHciGSAYIBpqIhhqIhogEHNBFHciEGoiHCAZc0EYdyIZc0EQdyIgIBsgBGogGCAWc0EZdyIWaiIYIA5qIBggEXNBEHciESAdaiIYIBZzQRR3IhZqIhsgEXNBGHciESAYaiIYaiIdIB9zQRR3Ih9qIiQgAmogHCAMaiAjICFzQRh3IhwgHmoiHiATc0EZdyITaiIhIAhqICEgEXNBEHciESASaiISIBNzQRR3IhNqIiEgEXNBGHciESASaiISIBNzQRl3IhNqIiMgBWogIyAiIAZqIBggFnNBGXciFmoiGCAVaiAYIBxzQRB3IhggGSAaaiIZaiIaIBZzQRR3IhZqIhwgGHNBGHciGHNBEHciIiAbIAtqIBkgEHNBGXciEGoiGSABaiAZIBdzQRB3IhcgHmoiGSAQc0EUdyIQaiIbIBdzQRh3IhcgGWoiGWoiHiATc0EUdyITaiIjIAlqIBwgB2ogJCAgc0EYdyIcIB1qIh0gH3NBGXciH2oiICANaiAgIBdzQRB3IhcgEmoiEiAfc0EUdyIfaiIgIBdzQRh3IhcgEmoiEiAfc0EZdyIfaiIkIAJqICQgISAPaiAZIBBzQRl3IhBqIhkgBGogGSAcc0EQdyIZIBggGmoiGGoiGiAQc0EUdyIQaiIcIBlzQRh3IhlzQRB3IiEgGyAOaiAYIBZzQRl3IhZqIhggFGogGCARc0EQdyIRIB1qIhggFnNBFHciFmoiGyARc0EYdyIRIBhqIhhqIh0gH3NBFHciH2oiJCAPaiAcIAFqICMgInNBGHciHCAeaiIeIBNzQRl3IhNqIiIgBmogIiARc0EQdyIRIBJqIhIgE3NBFHciE2oiIiARc0EYdyIRIBJqIhIgE3NBGXciE2oiIyAIaiAjICAgCmogGCAWc0EZdyIWaiIYIAtqIBggHHNBEHciGCAZIBpqIhlqIhogFnNBFHciFmoiHCAYc0EYdyIYc0EQdyIgIBsgDGogGSAQc0EZdyIQaiIZIARqIBkgF3NBEHciFyAeaiIZIBBzQRR3IhBqIhsgF3NBGHciFyAZaiIZaiIeIBNzQRR3IhNqIiMgAmogHCAVaiAkICFzQRh3IhwgHWoiHSAfc0EZdyIfaiIhIAVqICEgF3NBEHciFyASaiISIB9zQRR3Ih9qIiEgF3NBGHciFyASaiISIB9zQRl3Ih9qIiQgD2ogJCAiIA1qIBkgEHNBGXciEGoiGSAOaiAZIBxzQRB3IhkgGCAaaiIYaiIaIBBzQRR3IhBqIhwgGXNBGHciGXNBEHciIiAbIBRqIBggFnNBGXciFmoiGCAHaiAYIBFzQRB3IhEgHWoiGCAWc0EUdyIWaiIbIBFzQRh3IhEgGGoiGGoiHSAfc0EUdyIfaiIkIA1qIBwgBGogIyAgc0EYdyIcIB5qIh4gE3NBGXciE2oiICAKaiAgIBFzQRB3IhEgEmoiEiATc0EUdyITaiIgIBFzQRh3IhEgEmoiEiATc0EZdyITaiIjIAZqICMgISAJaiAYIBZzQRl3IhZqIhggDGogGCAcc0EQdyIYIBkgGmoiGWoiGiAWc0EUdyIWaiIcIBhzQRh3IhhzQRB3IiEgGyABaiAZIBBzQRl3IhBqIhkgDmogGSAXc0EQdyIXIB5qIhkgEHNBFHciEGoiGyAXc0EYdyIXIBlqIhlqIh4gE3NBFHciE2oiIyAPaiAcIAtqICQgInNBGHciDyAdaiIcIB9zQRl3Ih1qIh8gCGogHyAXc0EQdyIXIBJqIhIgHXNBFHciHWoiHyAXc0EYdyIXIBJqIhIgHXNBGXciHWoiIiANaiAiICAgBWogGSAQc0EZdyINaiIQIBRqIBAgD3NBEHciDyAYIBpqIhBqIhggDXNBFHciDWoiGSAPc0EYdyIPc0EQdyIaIBsgB2ogECAWc0EZdyIQaiIWIBVqIBYgEXNBEHciESAcaiIWIBBzQRR3IhBqIhsgEXNBGHciESAWaiIWaiIcIB1zQRR3Ih1qIiAgBWogGSAOaiAjICFzQRh3IgUgHmoiDiATc0EZdyITaiIZIAlqIBkgEXNBEHciCSASaiIRIBNzQRR3IhJqIhMgCXNBGHciCSARaiIRIBJzQRl3IhJqIhkgCmogGSAfIAJqIBYgEHNBGXciAmoiCiABaiAKIAVzQRB3IgEgDyAYaiIFaiIPIAJzQRR3IgJqIgogAXNBGHciAXNBEHciECAbIARqIAUgDXNBGXciBWoiDSAUaiANIBdzQRB3Ig0gDmoiDiAFc0EUdyIFaiIUIA1zQRh3Ig0gDmoiDmoiBCASc0EUdyISaiIWIBBzQRh3IhAgBGoiBCAUIBVqIAEgD2oiASACc0EZdyIPaiICIAtqIAIgCXNBEHciAiAgIBpzQRh3IhQgHGoiFWoiCSAPc0EUdyIPaiILczYCDCAAIAYgCiAMaiAVIB1zQRl3IhVqIgpqIAogDXNBEHciBiARaiINIBVzQRR3IhVqIgogBnNBGHciBiANaiINIAcgEyAIaiAOIAVzQRl3IgVqIghqIAggFHNBEHciCCABaiIBIAVzQRR3IgVqIgdzNgIIIAAgCyACc0EYdyICIAlqIg4gFnM2AgQgACAHIAhzQRh3IgggAWoiASAKczYCACAAIAEgBXNBGXcgBnM2AhwgACAEIBJzQRl3IAJzNgIYIAAgDSAVc0EZdyAIczYCFCAAIA4gD3NBGXcgEHM2AhAL0iQCCX8BfiMAQRBrIgEkAAJAAkACQAJAIABB9QFJDQACQCAAQcz/e00NAEEAIQAMBAsgAEELaiICQXhxIQNBACgC/N5EIgRFDQJBHyEFIABB9f//B08NASADQSYgAkEIdmciAGt2QQFxIABBAXRrQT5qIQUMAQsCQAJAAkACQAJAAkBBACgC+N5EIgZBECAAQQtqQfgDcSAAQQtJGyIDQQN2IgJ2IgBBA3FFDQAgAEF/c0EBcSACaiIHQQN0IgNB8NzEAGoiACADQfjcxABqKAIAIgIoAggiCEYNASAIIAA2AgwgACAINgIIDAILIANBACgCgN9ETQ0GIAANAkEAKAL83kQiAEUNBiAAaEECdEHg28QAaigCACIIKAIEQXhxIANrIQIgCCEGA0ACQCAIKAIQIgANACAIKAIUIgANACAGKAIYIQUCQAJAAkAgBigCDCIAIAZHDQAgBkEUQRAgBigCFCIAG2ooAgAiCA0BQQAhAAwCCyAGKAIIIgggADYCDCAAIAg2AggMAQsgBkEUaiAGQRBqIAAbIQcDQCAHIQkgCCIAQRRqIABBEGogACgCFCIIGyEHIABBFEEQIAgbaigCACIIDQALIAlBADYCAAsgBUUNBgJAAkAgBiAGKAIcQQJ0QeDbxABqIggoAgBGDQACQCAFKAIQIAZGDQAgBSAANgIUIAANAgwJCyAFIAA2AhAgAA0BDAgLIAggADYCACAARQ0GCyAAIAU2AhgCQCAGKAIQIghFDQAgACAINgIQIAggADYCGAsgBigCFCIIRQ0GIAAgCDYCFCAIIAA2AhgMBgsgACgCBEF4cSADayIIIAIgCCACSSIIGyECIAAgBiAIGyEGIAAhCAwACwtBACAGQX4gB3dxNgL43kQLIAJBCGohACACIANBA3I2AgQgAiADaiIDIAMoAgRBAXI2AgQMBQsCQAJAIAAgAnRBAiACdCIAQQAgAGtycWgiCUEDdCICQfDcxABqIgggAkH43MQAaigCACIAKAIIIgdGDQAgByAINgIMIAggBzYCCAwBC0EAIAZBfiAJd3E2AvjeRAsgACADQQNyNgIEIAAgA2oiBiACIANrIghBAXI2AgQgACACaiAINgIAAkBBACgCgN9EIgJFDQBBACgCiN9EIQMCQAJAQQAoAvjeRCIHQQEgAkEDdnQiCXENAEEAIAcgCXI2AvjeRCACQXhxQfDcxABqIgIhBwwBCyACQXhxIgJB8NzEAGohByACQfjcxABqKAIAIQILIAcgAzYCCCACIAM2AgwgAyAHNgIMIAMgAjYCCAsgAEEIaiEAQQAgBjYCiN9EQQAgCDYCgN9EDAQLQQBBACgC/N5EQX4gBigCHHdxNgL83kQLAkACQAJAIAJBEEkNACAGIANBA3I2AgQgBiADaiIIIAJBAXI2AgQgCCACaiACNgIAQQAoAoDfRCIHRQ0BQQAoAojfRCEAAkACQEEAKAL43kQiCUEBIAdBA3Z0IgVxDQBBACAJIAVyNgL43kQgB0F4cUHw3MQAaiIHIQkMAQsgB0F4cSIHQfDcxABqIQkgB0H43MQAaigCACEHCyAJIAA2AgggByAANgIMIAAgCTYCDCAAIAc2AggMAQsgBiACIANqIgBBA3I2AgQgBiAAaiIAIAAoAgRBAXI2AgQMAQtBACAINgKI30RBACACNgKA30QLIAZBCGoiAEUNAQwCC0EAIANrIQICQAJAAkACQCAFQQJ0QeDbxABqKAIAIgYNAEEAIQhBACEADAELQQAhCCADQQBBGSAFQQF2ayAFQR9GG3QhB0EAIQADQAJAIAYiBigCBEF4cSIJIANJDQAgCSADayIJIAJPDQAgBiEIIAkhAiAJDQBBACECIAYhACAGIQgMAwsgBigCFCIJIAAgCSAGIAdBHXZBBHFqKAIQIgZHGyAAIAkbIQAgB0EBdCEHIAYNAAsLAkAgACAIcg0AQQAhCEECIAV0IgBBACAAa3IgBHEiAEUNAyAAaEECdEHg28QAaigCACEACyAARQ0BCwNAIAAoAgRBeHEiBiADayIHIAIgByACSSIJGyEFIAYgA0khByAAIAggCRshCQJAIAAoAhAiBg0AIAAoAhQhBgsgAiAFIAcbIQIgCCAJIAcbIQggBiEAIAYNAAsLIAhFDQACQEEAKAKA30QiACADSQ0AIAIgACADa08NAQsgCCgCGCEFAkACQAJAIAgoAgwiACAIRw0AIAhBFEEQIAgoAhQiABtqKAIAIgYNAUEAIQAMAgsgCCgCCCIGIAA2AgwgACAGNgIIDAELIAhBFGogCEEQaiAAGyEHA0AgByEJIAYiAEEUaiAAQRBqIAAoAhQiBhshByAAQRRBECAGG2ooAgAiBg0ACyAJQQA2AgALAkAgBUUNAAJAAkACQCAIIAgoAhxBAnRB4NvEAGoiBigCAEYNAAJAIAUoAhAgCEYNACAFIAA2AhQgAA0CDAQLIAUgADYCECAADQEMAwsgBiAANgIAIABFDQELIAAgBTYCGAJAIAgoAhAiBkUNACAAIAY2AhAgBiAANgIYCyAIKAIUIgZFDQEgACAGNgIUIAYgADYCGAwBC0EAQQAoAvzeREF+IAgoAhx3cTYC/N5ECwJAAkAgAkEQSQ0AIAggA0EDcjYCBCAIIANqIgAgAkEBcjYCBCAAIAJqIAI2AgACQCACQYACSQ0AIAAgAhDAAQwCCwJAAkBBACgC+N5EIgZBASACQQN2dCIHcQ0AQQAgBiAHcjYC+N5EIAJB+AFxQfDcxABqIgIhBgwBCyACQfgBcSICQfDcxABqIQYgAkH43MQAaigCACECCyAGIAA2AgggAiAANgIMIAAgBjYCDCAAIAI2AggMAQsgCCACIANqIgBBA3I2AgQgCCAAaiIAIAAoAgRBAXI2AgQLIAhBCGoiAA0BCwJAAkACQAJAAkACQEEAKAKA30QiACADTw0AAkBBACgChN9EIgAgA0sNACABQQRqQaTfxAAgA0GvgARqQYCAfHEQkAICQCABKAIEIgYNAEEAIQAMCAsgASgCDCEFQQBBACgCkN9EIAEoAggiCWoiADYCkN9EQQAgAEEAKAKU30QiAiAAIAJLGzYClN9EAkACQAJAQQAoAozfRCICRQ0AQeDcxAAhAANAIAYgACgCACIIIAAoAgQiB2pGDQIgACgCCCIADQAMAwsLAkACQEEAKAKc30QiAEUNACAGIABPDQELQQAgBjYCnN9EC0EAQf8fNgKg30RBACAFNgLs3ERBACAJNgLk3ERBACAGNgLg3ERBAEHw3MQANgL83ERBAEH43MQANgKE3URBAEHw3MQANgL43ERBAEGA3cQANgKM3URBAEH43MQANgKA3URBAEGI3cQANgKU3URBAEGA3cQANgKI3URBAEGQ3cQANgKc3URBAEGI3cQANgKQ3URBAEGY3cQANgKk3URBAEGQ3cQANgKY3URBAEGg3cQANgKs3URBAEGY3cQANgKg3URBAEGo3cQANgK03URBAEGg3cQANgKo3URBAEGw3cQANgK83URBAEGo3cQANgKw3URBAEGw3cQANgK43URBAEG43cQANgLE3URBAEG43cQANgLA3URBAEHA3cQANgLM3URBAEHA3cQANgLI3URBAEHI3cQANgLU3URBAEHI3cQANgLQ3URBAEHQ3cQANgLc3URBAEHQ3cQANgLY3URBAEHY3cQANgLk3URBAEHY3cQANgLg3URBAEHg3cQANgLs3URBAEHg3cQANgLo3URBAEHo3cQANgL03URBAEHo3cQANgLw3URBAEHw3cQANgL83URBAEH43cQANgKE3kRBAEHw3cQANgL43URBAEGA3sQANgKM3kRBAEH43cQANgKA3kRBAEGI3sQANgKU3kRBAEGA3sQANgKI3kRBAEGQ3sQANgKc3kRBAEGI3sQANgKQ3kRBAEGY3sQANgKk3kRBAEGQ3sQANgKY3kRBAEGg3sQANgKs3kRBAEGY3sQANgKg3kRBAEGo3sQANgK03kRBAEGg3sQANgKo3kRBAEGw3sQANgK83kRBAEGo3sQANgKw3kRBAEG43sQANgLE3kRBAEGw3sQANgK43kRBAEHA3sQANgLM3kRBAEG43sQANgLA3kRBAEHI3sQANgLU3kRBAEHA3sQANgLI3kRBAEHQ3sQANgLc3kRBAEHI3sQANgLQ3kRBAEHY3sQANgLk3kRBAEHQ3sQANgLY3kRBAEHg3sQANgLs3kRBAEHY3sQANgLg3kRBAEHo3sQANgL03kRBAEHg3sQANgLo3kRBACAGQQ9qQXhxIgBBeGoiAjYCjN9EQQBB6N7EADYC8N5EQQAgBiAAayAJQVhqIgBqQQhqIgg2AoTfRCACIAhBAXI2AgQgBiAAakEoNgIEQQBBgICAATYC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AyAGIAdqNgJUIAMgBCAFajYCUCADQfgAaiABIAFBKGoQlQEgA0GABWogAxBeIAMgAykDuAUgAykDsAUgAykDqAUgAykDoAUiIkIaiHwiI0IZiHwiJEIaiHwiJUIZiCADKQPABXwiJkIaiCADKQPIBXwiJ0IZiEITfiADKQOABSIoQv///x+DfCIpp0H///8fcSIMNgKgASADIClCGoggAykDiAUgKEIaiHwiKEL///8Pg3wiKT4CpAEgAyADKQOYBSADKQOQBSAoQhmIfCIoQhqIfCIqQhmIICJC////H4N8IiKnQf///x9xIg02ArABIAMgIkIaiCAjQv///w+DfCIiPgK0ASADICqnQf///w9xIg42AqwBIAMgJ6dB////D3EiDzYCxAEgAyAop0H///8fcSIQNgKoASADICanQf///x9xIhE2AsABIAMgJadB////D3EiEjYCvAEgAyAkp0H///8fcSITNgK4ASADQYAFaiADQShqEF4gAykDqAUhIyADIAMpA5gFIAMpA5AFIAMpA4gFIAMpA4AFIiRCGoh8IiVCGYh8IiZCGoh8IidCGYggAykDoAUiKEL///8fg3wiKqdB////H3EiBDYC2AEgAyADKQOwBSAjIChCGoh8IiNCGYh8IiinQf///x9xIgU2AuABIAMgAykDuAUgKEIaiHwiKEIZiCADKQPABXwiK0IaiCADKQPIBXwiLEIZiEITfiAkQv///x+DfCIkQhqIICVC////D4N8IiWnIhY2AswBIAMgKkIaiCAjQv///w+DfCIjpyIXNgLcASADICSnQf///x9xIgY2AsgBIAMgJ6dB////D3EiBzYC1AEgAyAsp0H///8PcSIINgLsASADICanQf///x9xIgk2AtABIAMgK6dB////H3EiCjYC6AEgAyAop0H///8PcSILNgLkASADICIgI30gDSAEa0Hw////A2qtIiJCGoh8QvD///8BfCIjQhmIIBMgBWtB8P///wNqrXwiJKdB////H3E2AogCIAMgJEIaiCASIAtrQfD///8Baq18IiSnQf///w9xNgKMAiADICRCGYggESAKa0Hw////A2qtfCIkp0H///8fcTYCkAIgAyApICV9IAwgBmtB0P3//wNqrSIlQhqIfELw////AXwiJkIZiCAQIAlrQfD///8Daq18IienQf///x9xNgL4ASADICRCGoggDyAIa0Hw////AWqtfCIkp0H///8PcTYClAIgAyAnQhqIIA4gB2tB8P///wFqrXwiJ6dB////D3E2AvwBIAMgJ0IZiCAiQv///x+DfCIiQhqIICNC////D4N8PgKEAiADICKnQf///x9xNgKAAiADICRCGYhCE34gJUL///8fg3wiIkIaiCAmQv///w+DfD4C9AEgAyAip0H///8fcTYC8AEgA0GYAmogAyADQfgAahAxIANBwAJqIANBKGogA0HQAGoQMSADKAKYAiEMIAMoAsACIQ0gAygCnAIhDiADKALEAiEPIAMoAqACIRAgAygCyAIhESADKAKkAiESIAMoAswCIRMgAygCqAIhFCADKALQAiEVIAMoAqwCIRggAygC1AIhGSADKAKwAiEaIAMoAtgCIRsgAygCtAIhHCADKALcAiEdIAMoArgCIR4gAygC4AIhHyADIAMoAuQCIiAgAygCvAIiIWo2AowDIAMgHyAeajYCiAMgAyAdIBxqNgKEAyADIBsgGmo2AoADIAMgGSAYajYC/AIgAyAVIBRqNgL4AiADIBMgEmo2AvQCIAMgESAQajYC8AIgAyAPIA5qNgLsAiADIA0gDGo2AugCIAMgFCAVa0Hw////A2qtIiJCGoggGCAZa0Hw////AWqtfCIjQhmIIBogG2tB8P///wNqrXwiJKdB////H3E2AqgDIAMgDCANa0HQ/f//A2qtIiVCGoggDiAPa0Hw////AWqtfCImQhmIIBAgEWtB8P///wNqrXwiJ6dB////H3E2ApgDIAMgJEIaiCAcIB1rQfD///8Baq18IiSnQf///w9xNgKsAyADICdCGoggEiATa0Hw////AWqtfCInp0H///8PcTYCnAMgAyAkQhmIIB4gH2tB8P///wNqrXwiJKdB////H3E2ArADIAMgJ0IZiCAiQv///x+DfCIiQhqIICNC////D4N8PgKkAyADICKnQf///x9xNgKgAyADICRCGoggISAga0Hw////AWqtfCIip0H///8PcTYCtAMgAyAiQhmIQhN+ICVC////H4N8IiJCGoggJkL///8Pg3w+ApQDIAMgIqdB////H3E2ApADIANBgAVqIANB6AJqEF4gAykDmAUhJCADKQOQBSElIAMpA4gFISYgAykDgAUhIiADKQPIBSEnIAMpA8AFISggAykDuAUhKSADKQOwBSEqIAMpA6gFISsgAykDoAUhIyADQYAFaiADQZADahBeIAMgAykDsAUgAykDqAUgAykDoAUiLEIaiHwiLUIZiHwiLqdB////H3E2AtADIAMgAykDkAUgAykDiAUgAykDgAUiL0IaiHwiMEIZiHwiMadB////H3E2AsADIAMgAykDuAUgLkIaiHwiLqdB////D3E2AtQDIAMgAykDmAUgMUIaiHwiMadB////D3E2AsQDIAMgLkIZiCADKQPABXwiLqdB////H3E2AtgDIAMgMUIZiCAsQv///x+DfCIsQhqIIC1C////D4N8PgLMAyADICynQf///x9xNgLIAyADIC5CGoggAykDyAV8IiynQf///w9xNgLcAyADICxCGYhCE34gL0L///8fg3wiLEIaiCAwQv///w+DfD4CvAMgAyAsp0H///8fcTYCuAMgA0HgA2pB6PPAACADQfABahAxIANBiARqIANBoAFqIANByAFqEDEgAyADKAKEBCAIajYC1AQgAyADKAKABCAKajYC0AQgAyADKAL8AyALajYCzAQgAyADKAL4AyAFajYCyAQgAyADKAL0AyAXajYCxAQgAyADKALwAyAEajYCwAQgAyADKALsAyAHajYCvAQgAyADKALoAyAJajYCuAQgAyADKALkAyAWajYCtAQgAyADKALgAyAGajYCsAQgA0HYBGogA0HwAWogA0GwBGoQMSADQYAFaiACIANBuANqEDEgACADKQKoBDcCICAAIAMpAqAENwIYIAAgAykCmAQ3AhAgACADKQKQBDcCCCAAIAMpAogENwIAIAAgAykC2AQ3AiggACADKQLgBDcCMCAAIAMpAugENwI4IAAgAykC8AQ3AkAgACADKQL4BDcCSCABICcgKCApICogKyAjQhqIfCIrQhmIfCIqQhqIfCIpQhmIfCIoQhqIfCInp0H///8PcTYCJCABICinQf///x9xNgIgIAEgKadB////D3E2AhwgASAqp0H///8fcTYCGCABICQgJSAmICJCGoh8IiZCGYh8IiVCGoh8IiRCGYggI0L///8fg3wiI0IaiCArQv///w+DfD4CFCABICOnQf///x9xNgIQIAEgJKdB////D3E2AgwgASAlp0H///8fcTYCCCABICdCGYhCE34gIkL///8fg3wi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KiACKQNwISsgAikDaCEsIAIpA2AhLSACKQNYIS4gAikDUCEvIAJBMGogAUHQAGoQXiACKQN4ITAgAikDcCExIAIpA2ghMiACKQNgITMgAikDSCE0IAIpA0AhNSACKQMwITYgAikDOCE3IAIpA1AhOCACKQNYITkgASgCKCEDIAEoAgAhBCABKAIsIQUgASgCBCEGIAEoAjAhByABKAIIIQggASgCNCEJIAEoAgwhCiABKAI4IQsgASgCECEMIAEoAjwhDSABKAIUIQ4gASgCQCEPIAEoAhghECABKAJEIREgASgCHCESIAEoAkghEyABKAIgIRQgAiABKAJMIAEoAiRqNgIsIAIgEyAUajYCKCACIBEgEmo2AiQgAiAPIBBqNgIgIAIgDSAOajYCHCACIAsgDGo2AhggAiAJIApqNgIUIAIgByAIajYCECACIAUgBmo2AgwgAiADIARqNgIIIAJBMGogAkEIahBeIAIpA3ghOiACKQNwITsgAikDaCE8IAIpA2AhPSACKQNYIT4gAikDSCE/IAIpA0AhQCACKQM4IUEgAikDMCFCIAIpA1AhQyAAICogKyAsIC0gLiAvQhqIfCIuQhmIfCItQhqIfCIsQhmIfCIrQhqIfCIqp0H///8PcSIBICAgISAiICMgJCAlQhqIfCIkQhmIfCIjQhqIfCIiQhmIfCIhQhqIfCIgp0H///8PcSIDaiIENgJMIAAgK6dB////H3EiBSAhp0H///8fcSIGaiIHNgJIIAAgLKdB////D3EiCCAip0H///8PcSIJaiIKNgJEIAAgLadB////H3EiCyAjp0H///8fcSIMaiINNgJAIAAgJiAnICggKUIaiHwiIUIZiHwiIkIaiHwiI0IZiCAvQv///x+DfCIvQhqIIC5C////D4N8IianIBwgHSAeIB9CGoh8Ih5CGYh8Ih1CGoh8IhxCGYggJUL///8fg3wiJUIaiCAkQv///w+DfCIkp2oiDjYCPCAAIC+nQf///x9xIg8gJadB////H3EiEGoiETYCOCAAICOnQf///w9xIhIgHKdB////D3EiE2oiFDYCNCAAICKnQf///x9xIhUgHadB////H3EiFmoiFzYCMCAAICpCGYhCE34gKUL///8fg3wiJadB////H3EiGCAgQhmIQhN+IB9C////H4N8Ih+nQf///x9xIhlqIho2AiggACAlQhqIICFC////D4N8IiWnIB9CGoggHkL///8Pg3wiH6dqIhs2AiwgACAmICR9IA8gEGtB8P///wNqrSIpQhqIfELw////AXwiL0IZiCALIAxrQfD///8Daq18IhynQf///x9xIgs2AmggACAcQhqIIAggCWtB8P///wFqrXwiHKdB////D3EiCDYCbCAAIBxCGYggBSAGa0Hw////A2qtfCIcp0H///8fcSIFNgJwIAAgJSAffSAYIBlrQdD9//8Daq0iH0IaiHxC8P///wF8IiVCGYggFSAWa0Hw////A2qtfCIdp0H///8fcSIGNgJYIAAgHEIaiCABIANrQfD///8Baq18IhynQf///w9xIgE2AnQgACAdQhqIIBIgE2tB8P///wFqrXwiHadB////D3EiAzYCXCAAIB1CGYggKUL///8fg3wiKUIaiCAvQv///w+DfCIvPgJkIAAgKadB////H3EiCTYCYCAAIBxCGYhCE34gH0L///8fg3wiH0IaiCAlQv///w+DfCIlPgJUIAAgH6dB////H3EiDDYCUCAAID8gQCBBIEJCGoh8Ih9CGYh8IilCGoh8IhxCGYggQ0L///8fg3wiHadB////H3EgEWtB8P///wNqrSIeQhqIIB1CGoggPiBDQhqIfCJDQv///w+DfKcgDmtB8P///wFqrXwiHUIZiCA9IENCGYh8IkOnQf///x9xIA1rQfD///8Daq18IiCnQf///x9xNgIYIAAgIEIaiCA8IENCGoh8IkOnQf///w9xIAprQfD///8Baq18IiCnQf///w9xNgIcIAAgIEIZiCA7IENCGYh8IkOnQf///x9xIAdrQfD///8Daq18IiCnQf///x9xNgIgIAAgOiBDQhqIfCJDQhmIQhN+IEJC////H4N8IkKnQf///x9xIBprQdD9//8Daq0iIUIaiCBCQhqIIB9C////D4N8pyAba0Hw////AWqtfCIfQhmIICmnQf///x9xIBdrQfD///8Daq18IimnQf///x9xNgIIIAAgIEIaiCBDp0H///8PcSAEa0Hw////AWqtfCJCp0H///8PcTYCJCAAIClCGoggHKdB////D3EgFGtB8P///wFqrXwiKadB////D3E2AgwgACA5QgGGIDhCAYYiQ0IaiHwiHEL///8PgyA3QgGGIDZCAYYiIEIaiHwiIkIZiCA1QgGGfCIjQhqIIDRCAYZ8IiRCGYggQ0L+//8fg3wiQ0IaiHwgL30gQ6dB////H3EgCWtB8P///wNqrSIvQhqIfELw////AXwiQ0IZiCAcQhmIIDNCAYZ8IhynQf///x9xIAtrQfD///8Daq18IianQf///x9xNgKQASAAICJC////D4MgJX0gHEIaiCAyQgGGfCIlQhmIIDFCAYZ8IhxCGoggMEIBhnwiIkIZiEITfiAgQv7//x+DfCIgQhqIfCAgp0H///8fcSAMa0HQ/f//A2qtIiBCGoh8QvD///8BfCInQhmIICOnQf///x9xIAZrQfD///8Daq18IiOnQf///x9xNgKAASAAIClCGYggHkL///8fg3wiKUIaiCAdQv///w+DfD4CFCAAICmnQf///x9xNgIQIAAgQkIZiEITfiAhQv///x+DfCIpQhqIIB9C////D4N8PgIEIAAgKadB////H3E2AgAgACAmQhqIICWnQf///w9xIAhrQfD///8Baq18Ih+nQf///w9xNgKUASAAICNCGoggJKdB////D3EgA2tB8P///wFqrXwiJadB////D3E2AoQBIAAgH0IZiCAcp0H///8fcSAFa0Hw////A2qtfCIfp0H///8fcTYCmAEgACAlQhmIIC9C////H4N8IiVCGoggQ0L///8Pg3w+AowBIAAgJadB////H3E2AogBIAAgH0IaiCAip0H///8PcSABa0Hw////AWqtfCIfp0H///8PcTYCnAEgACAfQhmIQhN+ICBC////H4N8Ih9CGoggJ0L///8Pg3w+AnwgACAfp0H///8fcTYCeCACQYABaiQAC5gXARF/IwBBsAtrIgMkAAJAAkACQAJAAkACQAJAAkACQCABKAIoRQ0AIAEoAjgNBCABLQAYIQQgAg0BDAILIAEtABghBAJAIAINAEEAIQVBAiEGIARBH0sNBUEBIAR0QcikiIh4cUUNBSABKAI4DQQMAgtBACEFQQIhBiAEQRBLDQRBASAEdEG5gAZxRQ0EIAEoAjgNAwsgBEH/AXFBI08NAkEBIQVCl8ny8PAAIAStQv8Bg4inQQFxRQ0CDAELIARB/wFxIgRBHksNAUEBIAR0QYScgPgHcUUNAUEBIQULQQIhBgwBCyADQcAAaiABKAIgIAEoAiQoAgwRAwAgAygCQCIFDQFBAyEFQQEhBgsgACAFOgAFIAAgBjoABCAAQX82AgACQCABKAIAIgBFDQAgASgCBCAAQQEQ1QMLIAEoAgwiAEUNASABKAIQIABBAXRBARDVAwwBCyADKAJEIQQgA0E4aiABKAIgIAFBHWoiByABKAIkKAIYEQUAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgAygCOCIIRQ0AIAMoAjwhBiADQTBqIAEoAiAgAUEeaiABKAIkKAIUEQUAIAMoAjAiCUUNASADKAI0IQogA0EoaiABKAIgIAFBHGoiCyABKAIkKAIQEQUAIAMoAigiDEUNAiADKAIsIQ0gA0EgaiABKAIgIAsgASgCJCgCEBEFACADKAIgIg5FDQMgAygCJCELIANBGGogASgCICAHIAEoAiQoAhgRBQAgAygCGCIPRQ0EIAMoAhwhECADQRBqIAEoAiAgByABKAIkKAIYEQUAIAMoAhAiB0UNBSADKAIUIREgA0EIaiAPIBAoAgwRAwAgAygCCCESIAMoAgwhEyADIAcgESgCDBEDAAJAIBMgAygCBEcNACASIAMoAgAgExDcAkUNCAsCQCARKAIAIgJFDQAgByACEQEACwJAIBEoAgQiAkUNACAHIAIgESgCCBDVAwsCQCAQKAIAIgJFDQAgDyACEQEACwJAIBAoAgQiAkUNACAPIAIgECgCCBDVAwsgAEF/NgIAIABBgQQ7AQQgCCAGEI0DDAYLIABBfzYCACAAQYEKOwEEIAQoAgAiAEUNDiAFIAARAQAMDgsgAEF/NgIAIABBgQw7AQQgBigCACIARQ0LIAggABEBAAwLCyAAQX82AgAgAEGBCDsBBAJAIAooAgAiAEUNACAJIAARAQALIAooAgQiAEUNCSAJIAAgCigCCBDVAwwJCyAAQX82AgAgAEGBCDsBBAJAIA0oAgAiAEUNACAMIAARAQALQQEhACANKAIEIgJFDQcMBgsgAEF/NgIAIABBgQo7AQQCQCALKAIAIgBFDQAgDiAAEQEAC0EBIQAgCygCBCICRQ0EDAMLIABBfzYCACAAQYEKOwEEIA8gEBCNAwsCQCALKAIAIgBFDQAgDiAAEQEACyAHRSEAIAsoAgQiAg0BDAILAkACQCABKAIoIhMNAEEAIRMMAQsgDCATIAEoAiwgDSgCGBEFAEEBIRMLIAMgEzoAUCADIA02AkwgAyAMNgJIAkAgASgCMCINRQ0AIA4gDSABKAI0IAsoAhgRBQALIANBADoAXCADIAs2AlggAyAONgJUIANCADcDkAEgA0IANwOIASADQgA3A4ABIANCADcDeCADQgA3A3AgA0IANwNoIANCADcDYAJAAkACQCABKAI4IgxFDQAgASgCPCINQTlJDQFBACANQThBgOfAABDKAQALIANBADoA0AEgA0IANwPIASADQgA3A8ABIANCADcDuAEgA0IANwOwASADQgA3A6gBIANCADcDoAEgA0IANwOYAQwBCwJAIA1FDQAgA0HgAGogDCAN/AoAAAsgA0EBOgCYASADIAMpA5ABNwDJASADIAMpA4gBNwDBASADIAMpA4ABNwC5ASADIAMpA3g3ALEBIAMgAykDcDcAqQEgAyADKQNoNwChASADIAMpA2A3AJkBCyADQQA6AJACIANCADcDiAIgA0IANwOAAiADQgA3A/gBIANCADcD8AEgA0IANwPoASADQgA3A+ABIANCADcD2AEgA0EAOgC/BCADQQA6AJ4EIANBADoA/QMgA0EAOgDcAyADQQA6ALsDIANBADoAmgMgA0EAOgD5AiADQQA6ANgCIANBADoAtwIgA0EAOgCWAgJAIAEoAkAiDUUNACADQQE6AJYCIAMgDSkAADcAlwIgAyANKQAINwCfAiADIA0pABA3AKcCIAMgDSkAGDcArwILAkAgASgCRCINRQ0AIANBAToAtwIgAyANKQAANwC4AiADIA0pAAg3AMACIAMgDSkAEDcAyAIgAyANKQAYNwDQAgsCQCABKAJIIg1FDQAgA0EBOgDYAiADIA0pAAA3ANkCIAMgDSkACDcA4QIgAyANKQAQNwDpAiADIA0pABg3APECCwJAIAEoAkwiDUUNACADQQE6APkCIAMgDSkAADcA+gIgAyANKQAINwCCAyADIA0pABA3AIoDIAMgDSkAGDcAkgMLAkAgASgCUCINRQ0AIANBAToAmgMgAyANKQAANwCbAyADIA0pAAg3AKMDIAMgDSkAEDcAqwMgAyANKQAYNwCzAwsCQCABKAJUIg1FDQAgA0EBOgC7AyADIA0pAAA3ALwDIAMgDSkACDcAxAMgAyANKQAQNwDMAyADIA0pABg3ANQDCwJAIAEoAlgiDUUNACADQQE6ANwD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aigCAHM2AgQgAyADKAIIIAJB6ANqKAIAczYCCCADIAMoAgwgAkHsA2ooAgBzNgIMIAMgAygCECACQfADaigCAHM2AhAgAyADKAIUIAJB9ANqKAIAczYCFCADIAMoAhggAkH4A2ooAgBzNgIYIAMgAygCHCACQfwDaigCAHM2AhwgAxBiIAMgAygCACIEQRh3IgYgBHMiB0EQdyACQYAEaigCAHMgBnMgAygCHCIEQRh3IgYgBHMiBHM2AgAgAyADKAIIIghBGHciCSAIcyIIQRB3IAJBiARqKAIAcyADKAIEIgpBGHciCyAKcyIKcyAJczYCCCADIApBEHcgAkGEBGooAgBzIAdzIAtzIARzNgIEIAMgAygCDCIHQRh3IgkgB3MiB0EQdyACQYwEaigCAHMgCHMgCXMgBHM2AgwgAyADKAIQIghBGHciCSAIcyIIQRB3IAJBkARqKAIAcyAHcyAJcyAEczYCECADIAMoAhgiB0EYdyIJIAdzIgcgBEEQd3MgBnMiBDYCHCADIAMoAhQiBkEYdyIKIAZzIgZBEHcgAkGUBGooAgBzIAhzIApzNgIUIAMgB0EQdyACQZgEaigCAHMgBnMgCXM2AhggAkGcBGooAgAgBHMhAiAFQYABaiEFDAALC68TAit/BX4jAEGgA2siAyQAIANBCGogARCJASADQQApAtDzQCIuNwNQIANBACkCyPNAIi83A0ggA0EAKQLA80AiMDcDQCADQQApArjzQCIxNwM4IANBACkCsPNAIjI3AzAgA0IANwNYIANCADcDYCADQgA3A2ggA0IANwNwIANCADcDeCADIAMpAig3A6ABIAMgAykCIDcDmAEgAyADKQIYNwOQASADIAMpAhA3A4gBIAMgAykCCDcDgAEgAyAyNwOoASADIDE3A7ABIAMgMDcDuAEgAyAvNwPAASADIC43A8gBIANBADoA1wEgA0EBNgLcAiADQoCAgICAIDcC1AIgAyACNgLQAiADQdgAaiEEQQEhAUEAIQUCQAJAA0ACQAJAIAENACADKALUAiADKALYAiIBTw0DIAMgAUF/aiICNgLYAiACQQN2IQYgAUGBAk8NBCADKALQAiAGai0AACACQQdxdkEBcSECDAELIANBADYC3AIgA0HQAmogARD+AUH/AXEiAkECRg0CCyACIAVzELADIQEgAygCgAEhBSADKAIwIQYgAygChAEhByADKAI0IQggAygCiAEhCSADKAI4IQogAygCjAEhCyADKAI8IQwgAygCkAEhDSADKAJAIQ4gAygClAEhDyADKAJEIRAgAygCmAEhESADKAJIIRIgAygCnAEhEyADKAJMIRQgAygCoAEhFSADKAJQIRYgAygCpAEhFyADKAJUIRggAygCqAEhGSADKAJYIRogAygCrAEhGyADKAJcIRwgAygCsAEhHSADKAJgIR4gAygCtAEhHyADKAJkISAgAygCuAEhISADKAJoISIgAygCvAEhIyADKAJsISQgAygCwAEhJSADKAJwISYgAygCxAEhJyADKAJ0ISggAygCyAEhKSADKAJ4ISogAyADKALMASIrIAMoAnwiLHNBACABQf8BcWsiAXEiLSAsczYCfCADICogKSAqcyABcSIsczYCeCADICggJyAocyABcSIqczYCdCADICYgJSAmcyABcSIoczYCcCADICQgIyAkcyABcSImczYCbCADICIgISAicyABcSIkczYCaCADICAgHyAgcyABcSIiczYCZCADIB4gHSAecyABcSIgczYCYCADIBwgGyAccyABcSIeczYCXCADIBogGSAacyABcSIcczYCWCADIBggFyAYcyABcSIaczYCVCADIBYgFSAWcyABcSIYczYCUCADIBQgEyAUcyABcSIWczYCTCADIBIgESAScyABcSIUczYCSCADIBAgDyAQcyABcSISczYCRCADIA4gDSAOcyABcSIQczYCQCADIAwgCyAMcyABcSIOczYCPCADIAogCSAKcyABcSIMczYCOCADIAggByAIcyABcSIKczYCNCADIAYgBSAGcyABcSIBczYCMCADIC0gK3M2AswBIAMgLCApczYCyAEgAyAqICdzNgLEASADICggJXM2AsABIAMgJiAjczYCvAEgAyAkICFzNgK4ASADICIgH3M2ArQBIAMgICAdczYCsAEgAyAeIBtzNgKsASADIBwgGXM2AqgBIAMgGiAXczYCpAEgAyAYIBVzNgKgASADIBYgE3M2ApwBIAMgFCARczYCmAEgAyASIA9zNgKUASADIBAgDXM2ApABIAMgDiALczYCjAEgAyAMIAlzNgKIASADIAogB3M2AoQBIAMgASAFczYCgAEgA0EwaiADQYABaiADQQhqEBUgAyACOgDXASADKALcAiEBIAIhBQwACwsgBRCwAyEBIAMoAoABIQIgAygCMCEFIAMoAoQBIQYgAygCNCEHIAMoAogBIQggAygCOCEJIAMoAowBIQogAygCPCELIAMoApABIQwgAygCQCENIAMoApQBIQ4gAygCRCEPIAMoApgBIRAgAygCSCERIAMoApwBIRIgAygCTCETIAMoAqABIRQgAygCUCEVIAMoAqQBIRYgAygCVCEXIAMoAqgBIRggAygCWCEZIAMoAqwBIRogAygCXCEbIAMoArABIRwgAygCYCEdIAMoArQBIR4gAygCZCEfIAMoArgBISAgAygCaCEhIAMoArwBISIgAygCbCEjIAMoAsABISQgAygCcCElIAMoAsQBISYgAygCdCEnIAMoAsgBISggAygCeCEpIAMgAygCzAEiKiADKAJ8IitzQQAgAUH/AXFrIgFxIiwgK3M2AnwgAyApICggKXMgAXEiK3M2AnggAyAnICYgJ3MgAXEiKXM2AnQgAyAlICQgJXMgAXEiJ3M2AnAgAyAjICIgI3MgAXEiJXM2AmwgAyAhICAgIXMgAXEiI3M2AmggAyAfIB4gH3MgAXEiIXM2AmQgAyAdIBwgHXMgAXEiH3M2AmAgAyAbIBogG3MgAXEiHXM2AlwgAyAZIBggGXMgAXEiG3M2AlggAyAXIBYgF3MgAXEiGXM2AlQgAyAVIBQgFXMgAXEiF3M2AlAgAyATIBIgE3MgAXEiFXM2AkwgAyARIBAgEXMgAXEiE3M2AkggAyAPIA4gD3MgAXEiEXM2AkQgAyANIAwgDXMgAXEiD3M2AkAgAyALIAogC3MgAXEiDXM2AjwgAyAJIAggCXMgAXEiC3M2AjggAyAHIAYgB3MgAXEiCXM2AjQgAyAFIAIgBXMgAXEiAXM2AjAgAyAsICpzNgLMASADICsgKHM2AsgBIAMgKSAmczYCxAEgAyAnICRzNgLAASADICUgInM2ArwBIAMgIyAgczYCuAEgAyAhIB5zNgK0ASADIB8gHHM2ArABIAMgHSAaczYCrAEgAyAbIBhzNgKoASADIBkgFnM2AqQBIAMgFyAUczYCoAEgAyAVIBJzNgKcASADIBMgEHM2ApgBIAMgESAOczYClAEgAyAPIAxzNgKQASADIA0gCnM2AowBIAMgCyAIczYCiAEgAyAJIAZzNgKEASADIAEgAnM2AoABIANBADoA1wEgAyADQdcBajYC0AIgA0HQAmohASADQdcBahCABCADQdACaiAEEC8gAyADKQLwAjcDoAIgAyADKQLoAjcDmAIgAyADKQLgAjcDkAIgAyADKQLYAjcDiAIgAyADKQLQAjcDgAIgAyADKQKYAzcDyAIgAyADKQKQAzcDwAIgAyADKQKIAzcDuAIgAyADKQKAAzcDsAIgAyADKQL4AjcDqAIgA0HQAmogA0GAAmpBBRBgIANB2AFqIANB0AJqIANBqAJqEDEgA0HQAmogA0EwaiADQdgBahAxIAAgA0HQAmoQTCADQaADaiQADwsgBkEgQdjzwAAQ1wIAC4YQASh/IwBB0AFrIgMkACAAKAIwIgRBf3MhBQJAAkACQAJAIAAtAIABIgZFDQACQCACQcAAIAZrIgdB/wFxIghNDQAgAiAIa0E/akEGdiAFSw0CCwJAIAIgB0kNACAHQQNxIQlBACEIAkACQCAGQT9zQQNJDQAgACAGaiEKIAdB/ABxIQtBACEIA0AgASAIaiIFIAogCGoiDEHAAGotAAAgBS0AAHM6AAAgBUEBaiINIAxBwQBqLQAAIA0tAABzOgAAIAVBAmoiDSAMQcIAai0AACANLQAAczoAACAFQQNqIgUgDEHDAGotAAAgBS0AAHM6AAAgCyAIQQRqIghHDQALIAlFDQELIAEgCGohBSAIIAZqIABqQcAAaiEIA0AgBSAILQAAIAUtAABzOgAAIAVBAWohBSAIQQFqIQggCUF/aiIJDQALCyACIAdrIQIgASAHaiEBDAMLAkAgAkUNACACQQNxIQlBACEIAkAgAkEESQ0AIAAgBmohCiACQfz///8HcSELQQAhCANAIAEgCGoiBSAKIAhqIgxBwABqLQAAIAUtAABzOgAAIAVBAWoiDSAMQcEAai0AACANLQAAczoAACAFQQJqIg0gDEHCAGotAAAgDS0AAHM6AAAgBUEDaiIFIAxBwwBqLQAAIAUtAABzOgAAIAsgCEEEaiIIRw0ACyAJRQ0BCyABIAhqIQUgCCAGaiAAakHAAGohCANAIAUgCC0AACAFLQAAczoAACAFQQFqIQUgCEEBaiEIIAlBf2oiCQ0ACwsgBiACaiEODAMLIAJBP2pBBnYgBU0NAQtB8OPAAEErIANBzwFqQeDjwABBgO/AABDMAgALIAJBP3EhDgJAIAJBBnYiD0UNACAAKAI8IRAgACgCOCERIAAoAjQhEiAAKAIsIRMgACgCKCEUIAAoAiQhFSAAKAIgIRYgACgCHCEXIAAoAhghGCAAKAIUIRkgACgCECEaIAAoAgwhGyAAKAIIIRwgACgCBCEdIAAoAgAhHkEAIR8DQEEKISAgHiENIBohBSAEIQogFiELIB0hBiAZIQggEiEHIBUhISAcISIgGCEMIBEhIyAUISQgGyElIBchCSAQISYgEyEnA0AgJiAJICVqIiVzQRB3IiYgJ2oiJyAJc0EMdyIJICVqIiggCiAFIA1qIg1zQRB3IgogC2oiCyAFc0EMdyIFIA1qIg0gCnNBCHciCiALaiILIAVzQQd3IgVqIiUgIyAMICJqIiJzQRB3IiMgJGoiJCAMc0EMdyIMICJqIiIgI3NBCHciKXNBEHciIyAHIAggBmoiBnNBEHciByAhaiIhIAhzQQx3IgggBmoiBiAHc0EIdyIHICFqIipqIiEgBXNBDHciBSAlaiIlICNzQQh3IiMgIWoiISAFc0EHdyEFICggJnNBCHciJiAnaiInIAlzQQd3IgkgImoiIiAHc0EQdyIHIAtqIgsgCXNBDHciCSAiaiIiIAdzQQh3IgcgC2oiCyAJc0EHdyEJICkgJGoiJCAMc0EHdyIMIAZqIgYgCnNBEHciCiAnaiInIAxzQQx3IgwgBmoiBiAKc0EIdyIKICdqIicgDHNBB3chDCAmICogCHNBB3ciCCANaiINc0EQdyImICRqIiQgCHNBDHciCCANaiINICZzQQh3IiYgJGoiJCAIc0EHdyEIICBBf2oiIA0ACyADICYgEGo2AkQgAyAjIBFqNgJAIAMgByASajYCPCADIAogBGo2AjggAyAnIBNqNgI0IAMgJCAUajYCMCADICEgFWo2AiwgAyALIBZqNgIoIAMgCSAXajYCJCADIAwgGGo2AiAgAyAIIBlqNgIcIAMgBSAaajYCGCADICUgG2o2AhQgAyAiIBxqNgIQIAMgBiAdajYCDCADIA0gHmo2AgggAyABIB9BBnRqIg0pADg3A4ABIAMgDSkAMDcDeCADIA0pACg3A3AgAyANKQAgNwNoIAMgDSkAGDcDYCADIA0pABA3A1ggAyANKQAINwNQIAMgDSkAADcDSCADQgA3A8ABIANCADcDuAEgA0IANwOwASADQgA3A6gBIANCADcDoAEgA0IANwOYASADQgA3A5ABIANCADcDiAFBACEFA0AgA0GIAWogBWoiCCADQQhqIAVqIgwtAAAgA0HIAGogBWoiCS0AAHM6AAAgCEEBaiAMQQFqLQAAIAlBAWotAABzOgAAIAVBAmoiBUHAAEcNAAsgDSADKQPAATcAOCANIAMpA7gBNwAwIA0gAykDsAE3ACggDSADKQOoATcAICANIAMpA6ABNwAYIA0gAykDmAE3ABAgDSADKQOQATcACCANIAMpA4gBNwAAIARBAWohBCAPIB9BAWoiH0cNAAsgACAENgIwCyAORQ0AIAJBwP///wdxIQYgACAAQcAAahBJIAJBA3EhCUEAIQgCQCAOQQRJDQAgASAGaiEKIAJBPHEhC0EAIQgDQCAKIAhqIgUgACAIaiIMQcAAai0AACAFLQAAczoAACAFQQFqIg0gDEHBAGotAAAgDS0AAHM6AAAgBUECaiINIAxBwgBqLQAAIA0tAABzOgAAIAVBA2oiBSAMQcMAai0AACAFLQAAczoAACALIAhBBGoiCEcNAAsgCUUNAQsgASAIIAZqaiEFIAggAGpBwABqIQgDQCAFIAgtAAAgBS0AAHM6AAAgBUEBaiEFIAhBAWohCCAJQX9qIgkNAAsLIAAgDjoAgAEgA0HQAWokAAunDgIJfwN+QQAhBQJAAkAgAkEbTw0AQQAhBgwBC0EAIAJBZmoiByAHIAJLGyEIIABBA2ohB0EAIQVBACEJA0ACQCAFQRpqIAJNDQAgBSACQX5qIgcgB0EYcGtBGmogAkGUncQAEMoBAAsCQCAJQSBqIgYgBEsNACADIAlqIgkgByABIAVqIgopAAAiDkI4hiIPQjqIp2otAAA6AAAgCUEEaiAHIA5CgICA+A+DQgiGIhBCIoinai0AADoAACAJQQFqIAcgDyAOQoD+A4NCKIaEIg9CNIinQT9xai0AADoAACAJQQJqIAcgDyAOQoCA/AeDQhiGIBCEhCIPQi6Ip0E/cWotAAA6AAAgCUEDaiAHIA9CKIinQT9xai0AADoAACAJQQZqIAcgDkIIiEKAgID4D4MgDkIYiEKAgPwHg4QgDkIoiEKA/gODIA5COIiEhCIOpyILQRZ2QT9xai0AADoAACAJQQdqIAcgC0EQdkE/cWotAAA6AAAgCUEFaiAHIA8gDoRCHIinQT9xai0AADoAACAJQQhqIAcgCkEGaikAACIOQjiGIg9COoinai0AADoAACAJQQlqIAcgDyAOQoD+A4NCKIaEIg9CNIinQT9xai0AADoAACAJQQpqIAcgDyAOQoCA/AeDQhiGIA5CgICA+A+DQgiGIhCEhCIPQi6Ip0E/cWotAAA6AAAgCUELaiAHIA9CKIinQT9xai0AADoAACAJQQxqIAcgEEIiiKdqLQAAOgAAIAlBDWogByAPIA5CCIhCgICA+A+DIA5CGIhCgID8B4OEIA5CKIhCgP4DgyAOQjiIhIQiDoRCHIinQT9xai0AADoAACAJQQ5qIAcgDqciC0EWdkE/cWotAAA6AAAgCUEPaiAHIAtBEHZBP3FqLQAAOgAAIAlBEGogByAKQQxqKQAAIg5COIYiD0I6iKdqLQAAOgAAIAlBEWogByAPIA5CgP4Dg0IohoQiD0I0iKdBP3FqLQAAOgAAIAlBEmogByAPIA5CgID8B4NCGIYgDkKAgID4D4NCCIYiEISEIg9CLoinQT9xai0AADoAACAJQRNqIAcgD0IoiKdBP3FqLQAAOgAAIAlBFGogByAQQiKIp2otAAA6AAAgCUEWaiAHIA5CCIhCgICA+A+DIA5CGIhCgID8B4OEIA5CKIhCgP4DgyAOQjiIhIQiDqciC0EWdkE/cWotAAA6AAAgCUEXaiAHIAtBEHZBP3FqLQAAOgAAIAlBFWogByAPIA6EQhyIp0E/cWotAAA6AAAgCUEYaiAHIApBEmopAAAiDkI4hiIPQjqIp2otAAA6AAAgCUEZaiAHIA8gDkKA/gODQiiGhCIPQjSIp0E/cWotAAA6AAAgCUEaaiAHIA8gDkKAgPwHg0IYhiAOQoCAgPgPg0IIhiIQhIQiD0IuiKdBP3FqLQAAOgAAIAlBG2ogByAPQiiIp0E/cWotAAA6AAAgCUEcaiAHIBBCIoinai0AADoAACAJQR1qIAcgDyAOQgiIQoCAgPgPgyAOQhiIQoCA/AeDhCAOQiiIQoD+A4MgDkI4iISEIg6EQhyIp0E/cWotAAA6AAAgCUEeaiAHIA6nIgpBFnZBP3FqLQAAOgAAIAlBH2ogByAKQRB2QT9xai0AADoAACAGIQkgBUEYaiIFIAhLDQIMAQsLIAkgCUEgaiAEQYSdxAAQygEACwJAAkACQAJAAkACQAJAAkACQAJAIAUgAiACQQNwIgxrIg1JDQAgBiELDAELIABBA2ohBwNAAkAgBUEDaiIKIAJNDQAgBSAFQQNqIAJB9JzEABDKAQALIAZBBGoiCyAESw0CIAMgBmoiCSAHIAEgBWoiBS0AACIGQQJ2ai0AADoAACAJQQNqIAcgBUECai0AACIIQT9xai0AADoAACAJQQJqIAcgBUEBai0AACIFQQJ0IAhBBnZyQT9xai0AADoAACAJQQFqIAcgBkEEdCAFQQR2QQ9xckE/cWotAAA6AAAgCyEGIAohBSAKIA1JDQALCyAMQX9qDgIBAgQLIAYgBkEEaiAEQeScxAAQygEACwJAIAsgBE8NAEECIQkgAyALaiAAIAEgDWotAAAiBUH8AXFBAnZqLQADOgAAAkAgC0EBaiIHIARPDQAgBUEEdEEwcSEFDAMLIAcgBEHUnMQAENcCAAsgCyAEQcScxAAQ1wIACyALIARPDQIgAyALaiAAQQNqIgkgASANaiIFLQAAIgZB/AFxQQJ2ai0AADoAACALQQFqIgcgBE8NAyADIAdqIAkgBkEEdCAFLQABIgVBBHZBD3FyQT9xai0AADoAACALQQJqIgcgBE8NBCAFQQJ0QTxxIQVBAyEJCyADIAdqIAAgBWotAAM6AAAgCyAJaiELCyALDwsgCyAEQZScxAAQ1wIACyAHIARBpJzEABDXAgALIAcgBEG0nMQAENcCAAuKEQESfyMAQYADayIGJAAgBkEnaiABQcAAaiIHQYEB/AoAAAJAAkACQCABLQDmBQ0AIABBAjoAAiAAQYEGOwEADAELAkAgASgCpAIiCCABKAKIAkkNACAAQQU6AAIgAEGBBjsBAAwBCwJAAkAgASgChAIgCEEMbGoiCCgCCCIJDQBBACEIDAELIAgoAgQiCiAJQQF0aiELIAFBwQBqIQwgAUGBAWohDSABQSBqIQ4gAUGoAmohDyAGQeABakHAAGohECAGQagBakECaiERIAZB4AFqQQJqIRJBACEIA0ACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCAKLQAADgQBAgAEAQsgCi0AASETIAZCADcDkAIgBkIANwOIAiAGQgA3A4ACIAZCADcD+AEgBkIANwPwASAGQgA3A+gBIAZCADcD4AEgAS0A5QUhFEGsBSEVQZgCIQkCQAJAAkACQAJAAkAgEw4EBQABAwULIBRBAXENAQwDCyAUQQFxDQILQfMEIRUMAgtB8wQhFQtBjAIhCQtBACEUQQMhEwJAIAEgCWoiCS0ACEUNACABIBVqIhUtAABBAUcNACAGQSBqIAkoAgAgFUEBakE4IAZB4AFqQTggCSgCBCgCKBELACAGLQAgIhNB/wFGDQMgBi0AISEUCyAAIBQ6AAIgACATOgABIABBAToAAAwRCyABKAKYAiABKAKcAigCEBECACAIaiAFSw0DAkAgAS0A8gQNACAGQRBqIAEoApgCIAEoAvgBIAEoAvwBIAEoApwCKAIcEQcAIAYtABAiCUH/AUcNBQsgBkEIaiABKAKYAiABKAKcAigCIBEDACAGKAIMIhQgCGoiFiAUSQ0FIBYgBUsNBSAGKAIIIRcCQCAURQ0AIAQgCGogFyAU/AoAAAsgASgCOCIIIAEoAjwiFSgCFBECACEJIAggFSgCGBEBACAJQcEATw0GIAggDCAJIBUoAhwiFREFACAIIBcgFCAVEQUAIAEoAjggDEHAACABKAI8KAIgEQUAAkAgASgCFCIJRQ0AIAEoAhAhCCAJQQF0QX5qIQkCQANAIAgtAAAiE0EBRw0BIAhBAmohCCAJIRUgCUF+aiEJIBUNAAsLIBMNACABKAI4IgkgASgCPCIVKAIUEQIAIQggBkHgAWpBAEGAAfwLACAIQcEATw0IIAkgDSAIIBcgFEECIAZB4AFqQcAAIBBBwABBAUEAIBUoAigREgAgDSAGKQDgATcAACANIAYpAOgBNwAIIA0gBikA8AE3ABAgDSAGKQD4ATcAGCANIAYpAIACNwAgIA0gBikAiAI3ACggDSAGKQCQAjcAMCANIAYpAJgCNwA4IAYgECkAGDcDwAEgBiAQKQAQNwO4ASAGIBApAAg3A7ABIAYgECkAADcDqAEgASgCICAGQagBaiABKAIkKAIQEQMAIAFBAToAQCABQQE6ADAgAUIANwMoCyABQQE6AKACIBYhCAwNCwJAIAEtAJQCDQAgAEEAOgACIABBgQY7AQAMEAsgASgCjAIgASgCkAIoAhARAgAgCGogBUsNByAGQRhqIAEoAowCIAEoApACKAIgEQMAIAUgCEkNCCAGQeABaiAOIAYoAhggBigCHCAEIAhqIAUgCGsQvwECQCAGLQDgAUUNACAGLwDhASEIIABBAToAACAAIAg7AAEMEAsgBigC5AEgCGohCAwMCyARIBIpAAA3AAAgESASKQAINwAIIBEgEikAEDcAECARIBIpABg3ABggESASKQAgNwAgIBEgEikAKDcAKCARIBIpAC43AC4gBiAGLwHgATsAqAEgASgCjAIgASgCkAIoAiwRAgAiFUE5Tw0IIAEoAjgiEyABKAI8IhQoAhQRAgAhCSAGQeABakEAQYAB/AsAIAlBwQBPDQkgEyANIAkgBkGoAWogFUECIAZB4AFqQcAAIBBBwABBAUEAIBQoAigREgAgDSAGKQDgATcAACANIAYpAOgBNwAIIA0gBikA8AE3ABAgDSAGKQD4ATcAGCANIAYpAIACNwAgIA0gBikAiAI3ACggDSAGKQCQAjcAMCANIAYpAJgCNwA4IAYgECkAGDcD+AIgBiAQKQAQNwPwAiAGIBApAAg3A+gCIAYgECkAADcD4AIgASgCICAGQeACaiABKAIkKAIQEQMAIAFBAToAQCABQQE6ADAgAUIANwMoDAsLAkAgCi0AASIJQQpJDQAgCUEKQZzlwAAQ1wIACyAPIAlBIWxqIgktAAANCSAAQQE6AAIgAEGBBjsBAAwNCyAAQYEIOwEADAwLIAYtABEhCCAAIAk6AAEgAEEBOgAAIAAgCDoAAgwLCyAIIBYgBUHs5MAAEMoBAAtBACAJQcAAQYTowAAQygEAC0EAIAhBwABB9OfAABDKAQALIABBgQg7AQAMBwsgCCAFIAVB/OTAABDKAQALQQAgFUE4QYzlwAAQygEAC0EAIAlBwABB9OfAABDKAQALIAYgCSkAGTcD+AEgBiAJKQARNwPwASAGIAkpAAk3A+gBIAYgCSkAATcD4AEgDiAGQeABahC2AQsgCkECaiIKIAtHDQALCwJAAkACQCADIAhqQRBqIAVLDQAgBSAISQ0BIAZB4AFqIAFBIGoiCSACIAMgBCAIaiAFIAhrEL8BIAYtAOABRQ0CIAYvAOEBIQggAEEBOgAAIAAgCDsAAQwDCyAAQYEIOwEADAILIAggBSAFQazlwAAQygEACwJAIAYoAuQBIAhqIghB//8DSw0AAkAgASgCpAIgASgCiAJBf2pHDQAgCSABQcgBaiABQeABahDsAQsgAEEAOgAAIAAgCDYCBCABQQA6AOYFIAEgASgCpAJBAWo2AqQCDAILIABBgQg7AQALIAcgBkEnakGBAfwKAAALIAZBgANqJAALtRABCn8jAEGAAWsiASQAAkAgABCBAiICDQAgAEEANgIIAkAgACgCFCICIAAoAhAiA08NACAAQQxqIQQgACgCDCEFQQAhBgNAQQAgA2shByACQQVqIQICQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAA0ACQAJAIAUgAmoiCEF7ai0AACIJQXdqDiUBAQkJAQkJCQkJCQkJCQkJCQkJCQkJCQEJCAkJCQkJCQkJCQkGAAsgCUGlf2oOIQYICAgICAgICAgIBAgICAgICAgCCAgICAgDCAgICAgIBggLIAAgAkF8ajYCFCAHIAJBAWoiAmpBBUcNAAwQCwsgACACQXxqIgU2AhQgBSADTw0HIAAgAkF9aiIJNgIUAkAgCEF8ai0AAEH1AEcNACAJIAUgAyAFIANLGyIFRg0IIAAgAkF+aiIDNgIUIAhBfWotAABB7ABHDQAgAyAFRg0IIAAgAkF/ajYCFCAIQX5qLQAAQewARg0MCyABQQk2AnQgAUHIAGogBBDxAiABQfQAaiABKAJIIAEoAkwQ/gIhAgwPCyAAIAJBfGoiBTYCFCAFIANPDQcgACACQX1qIgk2AhQCQCAIQXxqLQAAQfIARw0AIAkgBSADIAUgA0sbIgVGDQggACACQX5qIgM2AhQgCEF9ai0AAEH1AEcNACADIAVGDQggACACQX9qNgIUIAhBfmotAABB5QBGDQsLIAFBCTYCdCABQdgAaiAEEPECIAFB9ABqIAEoAlggASgCXBD+AiECDA4LIAAgAkF8aiIFNgIUIAUgA08NByAAIAJBfWoiCTYCFAJAIAhBfGotAABB4QBHDQAgCSAFIAMgBSADSxsiBUYNCCAAIAJBfmoiAzYCFCAIQX1qLQAAQewARw0AIAMgBUYNCCAAIAJBf2oiAzYCFCAIQX5qLQAAQfMARw0AIAMgBUYNCCAAIAI2AhQgCEF/ai0AAEHlAEYNCgsgAUEJNgJ0IAFB6ABqIAQQ8QIgAUH0AGogASgCaCABKAJsEP4CIQIMDQsgACACQXxqNgIUDAMLAkAgACgCACAAKAIIIgJrIAZBAXEiBU8NACAAIAIgBUEBQQEQlQIgACgCCCECCwJAIAVFDQAgACgCBCACaiAKOgAAIAJBAWohAgsgACACNgIIIAAgACgCFEEBajYCFEEAIQcMCAsgACACQXxqNgIUIAQQgQEiAg0KDAYLIAlBUGpB/wFxQQpPDQQLIAAQigEiAkUNBAwICyABQQU2AnQgAUHAAGogBBDxAiABQfQAaiABKAJAIAEoAkQQ/gIhAgwHCyABQQU2AnQgAUHQAGogBBDxAiABQfQAaiABKAJQIAEoAlQQ/gIhAgwGCyABQQU2AnQgAUHgAGogBBDxAiABQfQAaiABKAJgIAEoAmQQ/gIhAgwFCyABQQo2AnQgAUE4aiAEENUCIAFB9ABqIAEoAjggASgCPBD+AiECDAQLQQEhBwJAIAZBAXFFDQAgCiEJDAELAkAgACgCCCICDQBBACECDAQLIAAgAkF/aiICNgIIIAAoAgQgAmotAAAhCQsCQAJAAkACQAJAAkACQCAAKAIUIgIgACgCECIDSQ0AIAkhCgwBCyAAKAIEIQYgACgCDCEFIAAoAAghCCAJIQoDQAJAAkACQAJAAkAgBSACai0AACIJQXdqDiQBAQcHAQcHBwcHBwcHBwcHBwcHBwcHBwEHBwcHBwcHBwcHBwIACyAJQd0ARg0CIAlB/QBHDQYgCkH/AXFB+wBGDQMMBgsgACACQQFqIgI2AhQgAyACRw0DDAQLIAdBAXFFDQUgACACQQFqIgI2AhQMBQsgCkH/AXFB2wBHDQMLIAAgAkEBaiICNgIUAkAgCA0AQQAhAgwKCyAAIAhBf2oiCDYCCCAGIAhqLQAAIQpBASEHIAIgA0kNAAsLQQIhAgJAAkAgCkH/AXEiAEHbAEYNACAAQfsARw0BQQMhAgsgASACNgJ0IAFBMGogBBDVAiABQfQAaiABKAIwIAEoAjQQ/gIhAgwIC0GEs8AAQShBrLPAABCpAwALIAdBAXFFDQBBByECIApB/wFxIgBB2wBGDQIgAEH7AEYNAUGEs8AAQShBvLPAABCpAwALIApB/wFxQfsARw0CAkAgAiADTw0AA0ACQAJAIAUgAmotAABBd2oiCUEZSw0AQQEgCXRBk4CABHENASAJQRlHDQAgACACQQFqNgIUIAQQgQEiAg0JAkACQAJAIAAoAhQiAiAAKAIQIgNPDQAgBCgCACEFA0ACQCAFIAJqLQAAQXdqDjIAAAMDAAMDAwMDAwMDAwMDAwMDAwMDAwADAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBAMLIAAgAkEBaiICNgIUIAMgAkcNAAsLIAFBAzYCdCABQSBqIAQQ1QIgAUH0AGogASgCICABKAIkEP4CIQIMCwsgAUEGNgJ0IAFBGGogBBDVAiABQfQAaiABKAIYIAEoAhwQ/gIhAgwKCyAAIAJBAWoiAjYCFAwGCyABQRE2AnQgAUEIaiAEENUCIAFB9ABqIAEoAgggASgCDBD+AiECDAgLIAAgAkEBaiICNgIUIAMgAkcNAAsLIAFBAzYCdCABQRBqIAQQ1QIgAUH0AGogASgCECABKAIUEP4CIQIMBQtBCCECCyABIAI2AnQgASAEENUCIAFB9ABqIAEoAgAgASgCBBD+AiECDAMLQQEhBiACIANJDQALCyABQQU2AnQgAUEoaiAAQQxqENUCIAFB9ABqIAEoAiggASgCLBD+AiECCyABQYABaiQAIAILmg4CDX8BfiMAQdAAayIBJAAgAUEQaiAAKAIEIgIgACgCCCIDQYCNwwBBCRAsAkACQAJAIAEoAhANAEEAIQQCQCABLQAeDQAgAS0AHSEFAkACQCABKAIYIgRFDQAgASgCQCEGAkACQCAEIAEoAkQiB0kNACAEIAdGDQEMBwsgBiAEaiwAAEFASA0GCwJAIAYgBGoiCEF/aiwAACIJQX9KDQACQAJAIAhBfmotAAAiCsAiC0G/f0wNACAKQR9xIQgMAQsCQAJAIAhBfWotAAAiCsAiDEG/f0wNACAKQQ9xIQgMAQsgCEF8ai0AAEEHcUEGdCAMQT9xciEICyAIQQZ0IAtBP3FyIQgLIAhBBnQgCUE/cXIhCQsgBUEBcQ0BAkACQCAJQYABTw0AQX8hBQwBCwJAIAlBgBBPDQBBfiEFDAELQX1BfCAJQYCABEkbIQULAkAgBSAEaiIEDQBBACEEDAILAkACQCAEIAdJDQAgBCAHRw0HDAELIAYgBGosAABBQEgNBgsgBiAEaiIFQX9qLAAAQX9KDQEgBUF+aiwAAEG/f0oaDAELQQAhBCAFQQFxRQ0BCyABIAQ2AghBASEECyABIAQ2AgQMAQsgAUEYaiEEIAEoAkwhByABKAJIIQkgASgCRCEGIAEoAkAhBQJAIAEoAjRBf0YNACABQQRqIAQgBSAGIAkgB0EAEIQBDAELIAFBBGogBCAFIAYgCSAHQQEQhAELAkACQAJAAkACQAJAIAEoAgRBAUcNACABKAIIIgpBCWoiCSEEA0ACQCAERQ0AAkAgBCADSQ0AIAMgBEYNAQwICyACIARqLAAAQUBIDQcLAkACQAJAIAMgBEcNACADIQcMAQsgAiAEai0AAEFQakH/AXFBCkkNASAEIQcLIARFDQMCQAJAIAMgB0sNACADIAdHDQEMBQsgAiAHaiwAAEG/f0oNBAsgAiADIAcgA0GcjcMAELUDAAsgBEEBaiEEDAALC0EAIQYMAQtBACEGIAMgB2tBCEkNACACIAdqIggpAABCoMa949aum7cgUg0AIAdBCGoiDCEFAkACQAJAAkADQAJAIAVFDQACQCAFIANJDQAgAyAFRg0BDAkLIAIgBWosAABBQEgNCAsCQAJAAkACQCADIAVHDQAgAyEFDAELIAIgBWotAABBUGpB/wFxQQpJDQEgBSADSQ0ICyAHIAlJDQMgCUUNASACIAlqLAAAQb9/Sg0BDAMLIAVBAWohBQwBCwsCQCAERQ0AIAgsAABBQEgNAQsgAiAJaiEEAkACQAJAIAcgCWsiCw4CBwABCyAELQAAIg1BVWoOAwcBBwELIAQtAAAhDQsgBCANQf8BcUErRiIJaiEEIAsgCWsiCEEJSQ0BQQAhCQNAIAhFDQMgCa1CCn4iDkIgiKcNBCAELQAAQVBqIgtBCUsNBCAEQQFqIQQgCEF/aiEIIAsgDqdqIgkgC08NAAwECwsgAiADIAkgB0G8jcMAELUDAAsCQCAIDQBBACEJDAELQQAhCQNAIAQtAABBUGoiC0EJSw0CIARBAWohBCALIAlBCmxqIQkgCEF/aiIIDQALCwJAAkAgDCAFSw0AAkAgDEUNAAJAIAMgDEsNACAFIANGDQMMAgsgBSADRw0BIAIgDGosAABBQEgNAQwCCyAFIANGDQELIAIgAyAMIAVBzI3DABC1AwALIAIgDGohBAJAAkACQCADIAxrIgUOAgQAAQsgBC0AACILQVVqDgMEAQQBCyAELQAAIQsLQQAhCEF/QQAgC0H/AXFBK0YiBhshCyAEIAZqIQQCQAJAIAUgBmsiBUEJSQ0AIAcgC2tBCGohBQNAIAMgBUYNAkEAIQYgCK1CCn4iDkIgiKcNBCAELQAAQVBqIgdBCUsNBCAFQQFqIQUgBEEBaiEEIAcgDqdqIgggB0kNBAwACwsCQCAFDQBBACEIDAELIAcgC2tBCGohBUEAIQZBACEIA0AgBC0AAEFQaiIHQQlLDQMgBEEBaiEEIAcgCEEKbGohCCADIAVBAWoiBUcNAAsLQQEhBiAKIANLDQICQCAKDQAgCiEDDAMLAkAgCiADSQ0AIAohAwwDCyAKIQMgAiAKaiwAAEG/f0oNAkH48MIAQTBB3I3DABCpAwALQQAhBgwBCwsCQAJAAkACQCAAKAIAIgQgA0sNACACIQUMAQsCQCADDQBBASEFIAIgBEEBENUDDAELIAIgBEEBIAMQuwMiBUUNAQsQigRBFEEEEOIDIgRFDQEgBCADNgIIIAQgBTYCBCAEQQA2AgAgBCAIQQAgBhs2AhAgBCAJQQAgBhs2AgwgAUHQAGokACAEDwtBASADEKgDAAtBBEEUEPIDAAsgAiADIAUgA0GsjcMAELUDAAsgAiADIAQgA0GMjcMAELUDAAsgBiAHQQAgBEHMksMAELUDAAv9DgEHfyMAQdADayIHJAACQAJAAkACQCACQcEATw0AIAdBNkGAAfwLACAHQYABakHcAEGAAfwLAAJAIAJFDQBBACEIAkAgAkEBRg0AIAJBAXEhCSACQf4AcSEKQQAhCANAIAcgCGoiAiACLQAAIAEgCGoiCy0AACIMczoAACAHQYABaiAIaiINIAwgDS0AAHM6AAAgAkEBaiICIAItAAAgC0EBai0AACICczoAACANQQFqIg0gAiANLQAAczoAACAKIAhBAmoiCEcNAAsgCUUNAQsgByAIaiICIAItAAAgASAIai0AACICczoAACAHQYABaiAIaiIIIAIgCC0AAHM6AAALIAdBwAJqQQFBAEEBQQBBAEEgELMBIAdBwAJqQShqQQBBwQD8CwAgACAHQcACakHwAPwKAAAgAEEoaiENAkACQCAALQBoIghFDQACQEHAACAIayICRQ0AIA0gCGogByAC/AoAAAsgACAAKQMgQsAAfDcDICAAIA1BAEEAEAogCEEGdiAIQT9xIghFayIKQQZ0IQwgByACaiEBIAhBwAAgCBshCwJAIApFDQAgDCECIAEhCANAIAAgACkDIELAAHw3AyAgACAIQQBBABAKIAhBwABqIQggAkFAaiICDQALCyALRQ0BIA0gASAMaiAL/AoAAAwBCyANIAhqIgggBykAODcAOCAIIAcpADA3ADAgCCAHKQAoNwAoIAggBykAIDcAICAIIAcpABg3ABggCCAHKQAQNwAQIAggBykACDcACCAIIAcpAAA3AABBwAAhCwsgACALOgBoIA0gC2ohAgJAAkAgBEHAACALayIITQ0AAkAgCEUNACACIAMgCPwKAAALIAAgACkDIELAAHw3AyAgACANQQBBABAKIAQgCGsiAkEGdiACQT9xIgJFayIKQQZ0IQwgAyAIaiEBIAJBwAAgAhshCwJAIApFDQAgDCECIAEhCANAIAAgACkDIELAAHw3AyAgACAIQQBBABAKIAhBwABqIQggAkFAaiICDQALCyALRQ0BIA0gASAMaiAL/AoAAAwBCwJAIARFDQAgAiADIAT8CgAACyAEIAtqIQsLIAdCADcAuAIgB0IANwCwAiAHQgA3AKgCIAdCADcAoAIgACAAKQMgIAutfDcDICAHQgA3A9gCIAdCADcD0AIgB0IANwPIAiAHQgA3A8ACAkAgC0HAAEYNAEHAACALayIIRQ0AIA0gC2pBACAI/AsACyAAQQA6AGggACANQQAgB0HAAmoQ7AIgByAHKQPYAjcDmAIgByAHKQPQAjcDkAIgByAHKQPIAjcDiAIgByAHKQPAAjcDgAIgB0HAAmpBAUEAQQFBAEEAQSAQswEgACAHKQPgAjcDICAAIAcpA9gCNwMYIAAgBykD0AI3AxAgACAHKQPIAjcDCCAAIAcpA8ACNwMAIABBADoAaCAHQcACakEBQQBBAUEAQQBBIBCzASAHQegCakEAQcEA/AsAIAAgB0HAAmpB8AD8CgAAIAAtAGgiCEUNAQJAQcAAIAhrIgJFDQAgDSAIaiAHQYABaiAC/AoAAAsgACAAKQMgQsAAfDcDICAAIA1BAEEAEAogCEEGdiAIQT9xIghFayIKQQZ0IQwgB0GAAWogAmohASAIQcAAIAgbIQsCQCAKRQ0AIAwhAiABIQgDQCAAIAApAyBCwAB8NwMgIAAgCEEAQQAQCiAIQcAAaiEIIAJBQGoiAg0ACwsCQCALRQ0AIA0gASAMaiAL/AoAAAsgACALOgBoIAtBIU8NAiANIAtqIgggBykDmAI3ABggCCAHKQOQAjcAECAIIAcpA4gCNwAIIAggBykDgAI3AAAgC0EgaiEIDAMLQbTvwABBzQBB3O/AABD5AgALIA0gCGoiCCAHKQC4ATcAOCAIIAcpALABNwAwIAggBykAqAE3ACggCCAHKQCgATcAICAIIAcpAJgBNwAYIAggBykAkAE3ABAgCCAHKQCIATcACCAIIAcpAIABNwAAQcAAIQsgAEHAADoAaAsCQEHAACALayICRQ0AIA0gC2ogB0GAAmogAvwKAAALIAAgACkDIELAAHw3AyAgACANQQBBABAKIAtBYGoiCEUNACANIAdBgAJqIAJqIAhBQHFqIAj8CgAACyAAIAApAyAgCK18NwMgIAdCADcD2AIgB0IANwPQAiAHQgA3A8gCIAdCADcDwAICQCAIQcAARg0AQcAAIAhrIgJFDQAgDSAIakEAIAL8CwALIABBADoAaCAAIA1BACAHQcACahDsAiAHIAcpA9gCNwPIAyAHIAcpA9ACNwPAAyAHIAcpA8gCNwO4AyAHIAcpA8ACNwOwAyAHQcACakEBQQBBAUEAQQBBIBCzASAAIAcpA+ACNwMgIAAgBykD2AI3AxggACAHKQPQAjcDECAAIAcpA8gCNwMIIAAgBykDwAI3AwAgAEEAOgBoAkAgBkEfTQ0AIAUgBykDyAM3ABggBSAHKQPAAzcAECAFIAcpA7gDNwAIIAUgBykDsAM3AAAgB0HQA2okAA8LQQBBICAGQaDswAAQygEAC5APAQd/IwBB0ARrIgckAAJAAkACQAJAIAJBgQFPDQAgB0E2QYAB/AsAIAdBgAFqQdwAQYAB/AsAAkAgAkUNAEEAIQgCQCACQQFGDQAgAkEBcSEJIAJB/gFxIQpBACEIA0AgByAIaiICIAItAAAgASAIaiILLQAAIgxzOgAAIAdBgAFqIAhqIg0gDCANLQAAczoAACACQQFqIgIgAi0AACALQQFqLQAAIgJzOgAAIA1BAWoiDSACIA0tAABzOgAAIAogCEECaiIIRw0ACyAJRQ0BCyAHIAhqIgIgAi0AACABIAhqLQAAIgJzOgAAIAdBgAFqIAhqIgggAiAILQAAczoAAAsgB0HAAmpBAUEAQQFBAEEAQcAAEK0BIAdBwAJqQcgAakEAQYEB/AsAIAAgB0HAAmpB0AH8CgAAIABByABqIQ0CQAJAIAAtAMgBIghFDQACQEGAASAIayICRQ0AIA0gCGogByAC/AoAAAsgACAAKQNAQoABfDcDQCAAIA1CAEIAEAcgCEEHdiAIQf8AcSIIRWsiCkEHdCEMIAcgAmohASAIQYABIAgbIQsCQCAKRQ0AIAwhAiABIQgDQCAAIAApA0BCgAF8NwNAIAAgCEIAQgAQByAIQYABaiEIIAJBgH9qIgINAAsLIAtFDQEgDSABIAxqIAv8CgAADAELQYABIQsgDSAIaiAHQYAB/AoAAAsgACALOgDIASANIAtqIQICQAJAIARBgAEgC2siCE0NAAJAIAhFDQAgAiADIAj8CgAACyAAIAApA0BCgAF8NwNAIAAgDUIAQgAQByAEIAhrIgJBB3YgAkH/AHEiAkVrIgpBB3QhDCADIAhqIQEgAkGAASACGyELAkAgCkUNACAMIQIgASEIA0AgACAAKQNAQoABfDcDQCAAIAhCAEIAEAcgCEGAAWohCCACQYB/aiICDQALCyALRQ0BIA0gASAMaiAL/AoAAAwBCwJAIARFDQAgAiADIAT8CgAACyAEIAtqIQsLIAAgACkDQCALrXw3A0AgB0IANwP4AiAHQgA3A/ACIAdCADcD6AIgB0IANwPgAiAHQgA3A9gCIAdCADcD0AIgB0IANwPIAiAHQgA3A8ACAkAgC0GAAUYNAEGAASALayIIRQ0AIA0gC2pBACAI/AsACyAAQQA6AMgBIAAgDUIAIAdBwAJqEMoCIAcgBykD+AI3A7gCIAcgBykD8AI3A7ACIAcgBykD6AI3A6gCIAcgBykD4AI3A6ACIAcgBykD2AI3A5gCIAcgBykD0AI3A5ACIAcgBykDyAI3A4gCIAcgBykDwAI3A4ACIAdBwAJqQQFBAEEBQQBBAEHAABCtASAAIAdBwAJqQcgA/AoAACAAQQA6AMgBIAdBwAJqQQFBAEEBQQBBAEHAABCtASAHQcACakHIAGpBAEGBAfwLACAAIAdBwAJqQdAB/AoAACAALQDIASIIRQ0BAkBBgAEgCGsiAkUNACANIAhqIAdBgAFqIAL8CgAACyAAIAApA0BCgAF8NwNAIAAgDUIAQgAQByAIQQd2IAhB/wBxIghFayIKQQd0IQwgB0GAAWogAmohASAIQYABIAgbIQsCQCAKRQ0AIAwhAiABIQgDQCAAIAApA0BCgAF8NwNAIAAgCEIAQgAQByAIQYABaiEIIAJBgH9qIgINAAsLAkAgC0UNACANIAEgDGogC/wKAAALIAAgCzoAyAEgC0HBAE8NAiANIAtqIgggBykDuAI3ADggCCAHKQOwAjcAMCAIIAcpA6gCNwAoIAggBykDoAI3ACAgCCAHKQOYAjcAGCAIIAcpA5ACNwAQIAggBykDiAI3AAggCCAHKQOAAjcAACALQcAAaiEIDAMLQbTvwABBzQBB3O/AABD5AgALQYABIQsgDSAIaiAHQYABakGAAfwKAAAgAEGAAToAyAELAkBBgAEgC2siAkUNACANIAtqIAdBgAJqIAL8CgAACyAAIAApA0BCgAF8NwNAIAAgDUIAQgAQByALQUBqIghFDQAgDSAHQYACaiACaiAIQYB/cWogCPwKAAALIAAgACkDQCAIrXw3A0AgB0IANwP4AiAHQgA3A/ACIAdCADcD6AIgB0IANwPgAiAHQgA3A9gCIAdCADcD0AIgB0IANwPIAiAHQgA3A8ACAkAgCEGAAUYNAEGAASAIayICRQ0AIA0gCGpBACAC/AsACyAAQQA6AMgBIAAgDUIAIAdBwAJqEMoCIAcgBykD+AI3A8gEIAcgBykD8AI3A8AEIAcgBykD6AI3A7gEIAcgBykD4AI3A7AEIAcgBykD2AI3A6gEIAcgBykD0AI3A6AEIAcgBykDyAI3A5gEIAcgBykDwAI3A5AEIAdBwAJqQQFBAEEBQQBBAEHAABCtASAAIAdBwAJqQcgA/AoAACAAQQA6AMgBAkAgBkE/TQ0AIAUgBykDyAQ3ADggBSAHKQPABDcAMCAFIAcpA7gENwAoIAUgBykDsAQ3ACAgBSAHKQOoBDcAGCAFIAcpA6AENwAQIAUgBykDmAQ3AAggBSAHKQOQBDcAACAHQdAEaiQADwtBAEHAACAGQZDswAAQygEAC9kPARZ/IwBB4AJrIgYkACAGQQdqIAFBwABqIgdBgQH8CgAAAkACQAJAIANB//8DSw0AAkAgAS0A5gUNAAJAIAEoAqQCIgggASgCiAIiCU8NACABKAKYAiABKAKcAigCEBECACEKAkAgASgCpAIiCyABKAKIAiIMTw0AAkAgASgChAIgC0EMbGoiCygCCCIMRQ0AIAsoAgQiDSAMQQF0aiEOIAFBwQBqIQ8gAUGtBWohECABQfQEaiERIApBEGohEiABQYEBaiETIAFBIGohFCABQagCaiEVIAZBwAFqQcAAaiEWIAZBiAFqQQJqIRcgBkHAAWpBAmohGCAKQTlJIRkDQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCANLQAADgQBAgAEAQsgDS0AASEaIAZCADcD8AEgBkIANwPoASAGQgA3A+ABIAZCADcD2AEgBkIANwPQASAGQgA3A8gBIAZCADcDwAEgAS0A5QUhG0GsBSEMQZgCIQsCQAJAAkACQAJAAkAgGg4EBQABAwULIBtBAXENAQwDCyAbQQFxDQILQfMEIQwMAgtB8wQhDAtBjAIhCwtBACEbQQMhGgJAIAEgC2oiCy0ACEUNACABIAxqIgwtAABBAUcNACAGIAsoAgAgDEEBakE4IAZBwAFqQTggCygCBCgCKBELACAGLQAAIhpB/wFGDQMgBi0AASEbCyAAIBs6AAIgACAaOgABIABBAToAAAwUCyADIApJDQMgGUUNBAJAIApFDQAgECACIAr8CgAACyABKAI4IgsgASgCPCIaKAIUEQIAIQwgCyAaKAIYEQEAIAxBwQBPDQUgCyAPIAwgGigCHCIaEQUAIAsgECAKIBoRBQAgASgCOCAPQcAAIAEoAjwoAiARBQACQCABKAIUIgxFDQAgASgCECELIAxBAXRBfmohDAJAA0AgCy0AACIbQQFHDQEgC0ECaiELIAwhGiAMQX5qIQwgGg0ACwsgGw0AIAEoAjgiDCABKAI8IhooAhQRAgAhCyAGQcABakEAQYAB/AsAIAtBwQBPDQcgDCATIAsgECAKQQIgBkHAAWpBwAAgFkHAAEEBQQAgGigCKBESACATIAYpAMABNwAAIBMgBikAyAE3AAggEyAGKQDQATcAECATIAYpANgBNwAYIBMgBikA4AE3ACAgEyAGKQDoATcAKCATIAYpAPABNwAwIBMgBikA+AE3ADggBiAWKQAYNwOgASAGIBYpABA3A5gBIAYgFikACDcDkAEgBiAWKQAANwOIASABKAIgIAZBiAFqIAEoAiQoAhARAwAgAUEBOgBAIAFBAToAMCABQgA3AygLIAIgCmohAiADIAprIQMgAUEBOgCsBQwMCwJAAkAgBy0AAA0AIAohCyADIApPDQEgAEGBCDsBAAwUCyASIQsgAyASSQ0HCyAZRQ0HIAZBwAFqIBQgAiALIBEgChCdAQJAIAYtAMABQQFHDQAgBi8AwQEhCyAAQQE6AAAgACALOwABDBMLIAMgC2shAyACIAtqIQIgAUEBOgDzBAwLCyAXIBgpAAA3AAAgFyAYKQAINwAIIBcgGCkAEDcAECAXIBgpABg3ABggFyAYKQAgNwAgIBcgGCkAKDcAKCAXIBgpAC43AC4gBiAGLwHAATsAiAEgASgCjAIgASgCkAIoAiwRAgAiDEE5Tw0HIAEoAjgiGiABKAI8IhsoAhQRAgAhCyAGQcABakEAQYAB/AsAIAtBwQBPDQggGiATIAsgBkGIAWogDEECIAZBwAFqQcAAIBZBwABBAUEAIBsoAigREgAgEyAGKQDAATcAACATIAYpAMgBNwAIIBMgBikA0AE3ABAgEyAGKQDYATcAGCATIAYpAOABNwAgIBMgBikA6AE3ACggEyAGKQDwATcAMCATIAYpAPgBNwA4IAYgFikAGDcD2AIgBiAWKQAQNwPQAiAGIBYpAAg3A8gCIAYgFikAADcDwAIgASgCICAGQcACaiABKAIkKAIQEQMAIAFBAToAQCABQQE6ADAgAUIANwMoDAoLAkAgDS0AASILQQpJDQAgC0EKQdzkwAAQ1wIACyAVIAtBIWxqIgstAAANCCAAQQE6AAIgAEGBBjsBAAwQCyAAQYEIOwEADA8LQQAgCkE4QazkwAAQygEAC0EAIAxBwABBhOjAABDKAQALQQAgC0HAAEH058AAEMoBAAsgAEGBCDsBAAwLC0EAIApBOEG85MAAEMoBAAtBACAMQThBzOTAABDKAQALQQAgC0HAAEH058AAEMoBAAsgBiALKQAZNwPYASAGIAspABE3A9ABIAYgCykACTcDyAEgBiALKQABNwPAASAUIAZBwAFqELYBCyANQQJqIg0gDkcNAAsLIAZBwAFqIAFBIGoiCyACIAMgBCAFEJ0BAkAgBi0AwAFFDQAgBi8AwQEhCyAAQQE6AAAgACALOwABDAULAkAgCCAJQX9qRw0AIAsgAUHIAWogAUHgAWoQ7AELIABBADoAACABQQE6AOYFIAEgASgCpAJBAWo2AqQCIABBcEEAIAEtAEAbIANqNgIEDAULIAsgDEGc5MAAENcCAAsgAEEFOgACIABBgQY7AQAMAgsgAEEDOgACIABBgQY7AQAMAQsgAEGBCDsBAAsgByAGQQdqQYEB/AoAAAsgBkHgAmokAAvXDwEFfyMAQaADayIJJAAgBkFwaiEKAkACQCAGQQ9NDQAgCiAISw0BAkAgCkUNACAHIAUgCvwKAAALIAkgASkAGDcDGCAJIAEpABA3AxAgCSABKQAINwMIIAkgASkAADcDACAJQgA3A6ACIAkgAjcDmAIgCUEANgKUAiAJQgA3A6gCIAlCADcDsAIgCUIANwO4AiAJQgA3A8ACIAlCADcDyAIgCUIANwPQAiAJQgA3A9gCIAlBACkCvOhANwPwAiAJQQApArToQDcD6AIgCSABKQAANwP4AiAJIAEpAAg3A4ADIAkgASkAEDcDiAMgCSABKQAYNwOQAyAJQQA2ApACIAlBADoA4AIgCSAJKQOQAzcDiAIgCSAJKQOIAzcDgAIgCSAJKQOAAzcD+AEgCSAJKQP4AjcD8AEgCSAJKQPwAjcD6AEgCSAJKQPoAjcD4AEgCUIANwOAAyAJQgA3A/gCIAlCADcD8AIgCUIANwPoAiAJQeABaiAJQegCakEgEB0gCUEkaiAJQegCahC4AiAJQQA6AOgCIAlBADoA6QIgCUEAOgDqAiAJQQA6AOsCIAlBADoA7AIgCUEAOgDtAiAJQQA6AO4CIAlBADoA7wIgCUEAOgDwAiAJQQA6APECIAlBADoA8gIgCUEAOgDzAiAJQQA6APQCIAlBADoA9QIgCUEAOgD2AiAJQQA6APcCIAlBADoA+AIgCUEAOgD5AiAJQQA6APoCIAlBADoA+wIgCUEAOgD8AiAJQQA6AP0CIAlBADoA/gIgCUEAOgD/AiAJQQA6AIADIAlBADoAgQMgCUEAOgCCAyAJQQA6AIMDIAlBADoAhAMgCUEAOgCFAyAJQQA6AIYDIAlBADoAhwMgCUEgNgKcAyAJIAlB6AJqNgKYAyAJQZgDaiEBIAlB6AJqEIAEIAlBADoA4AIgCUEBNgKQAiAJQdwAaiILIAlB4AFqQYQB/AoAACAEQQ9xIQwgBEHw////B3EhDQJAIARBEEkNACANIQggAyEBA0AgCUEkaiABEOcDIAFBEGohASAIQXBqIggNAAsLAkAgDEUNAAJAQRAgDGsiAUUNACAJQeABaiAMakEAIAH8CwALAkAgDEUNACAJQeABaiADIA1qIAz8CgAACyAJQSRqIAlB4AFqEOcDCyAGQQ9xIQwgCkHw////B3EhAwJAIAZBIEkNACADIQggByEBA0AgCUEkaiABEOcDIAFBEGohASAIQXBqIggNAAsLIAUgCmohAQJAIAxFDQACQEEQIAxrIghFDQAgCUHgAWogDGpBACAI/AsACwJAIAxFDQAgCUHgAWogByADaiAM/AoAAAsgCUEkaiAJQeABahDnAwsgCSAKrTcD6AEgCSAErTcD4AEgCUEkaiAJQeABahDnAyAJIAkpAlQ3A5ACIAkgCSkCTDcDiAIgCSAJKQJENwOAAiAJIAkpAjw3A/gBIAkgCSkCNDcD8AEgCSAJKQIsNwPoASAJIAkpAiQ3A+ABIAlB6AJqIAlB4AFqEKkBQQEhCAJAAkAgCS0A6AIgAS0AAEYQsAMgCS0A6QIgAS0AAUYQsANxIAktAOoCIAEtAAJGELADcSAJLQDrAiABLQADRhCwA3EgCS0A7AIgAS0ABEYQsANxIAktAO0CIAEtAAVGELADcSAJLQDuAiABLQAGRhCwA3EgCS0A7wIgAS0AB0YQsANxIAktAPACIAEtAAhGELADcSAJLQDxAiABLQAJRhCwA3EgCS0A8gIgAS0ACkYQsANxIAktAPMCIAEtAAtGELADcSAJLQD0AiABLQAMRhCwA3EgCS0A9QIgAS0ADUYQsANxIAktAPYCIAEtAA5GELADcSAJLQD3AiABLQAPRhCwA3FBAXEQsANB/wFxDQAgCUEkahBNIABBBjoAASAJQQA6AAAgCUEAOgABIAlBADoAAiAJQQA6AAMgCUEAOgAEIAlBADoABSAJQQA6AAYgCUEAOgAHIAlBADoACCAJQQA6AAkgCUEAOgAKIAlBADoACyAJQQA6AAwgCUEAOgANIAlBADoADiAJQQA6AA8gCUEAOgAQIAlBADoAESAJQQA6ABIgCUEAOgATIAlBADoAFCAJQQA6ABUgCUEAOgAWIAlBADoAFyAJQQA6ABggCUEAOgAZIAlBADoAGiAJQQA6ABsgCUEAOgAcIAlBADoAHSAJQQA6AB4gCUEAOgAfIAlBIDYCKCAJIAk2AiQgCUEkaiEBIAkQgAQMAQsgCyAHIAoQHSAJQSRqEE1BACEIIAlBADoAACAJQQA6AAEgCUEAOgACIAlBADoAAyAJQQA6AAQgCUEAOgAFIAlBADoABiAJQQA6AAcgCUEAOgAIIAlBADoACSAJQQA6AAogCUEAOgALIAlBADoADCAJQQA6AA0gCUEAOgAOIAlBADoADyAJQQA6ABAgCUEAOgARIAlBADoAEiAJQQA6ABMgCUEAOgAUIAlBADoAFSAJQQA6ABYgCUEAOgAXIAlBADoAGCAJQQA6ABkgCUEAOgAaIAlBADoAGyAJQQA6ABwgCUEAOgAdIAlBADoAHiAJQQA6AB8gCUEgNgIoIAkgCTYCJCAJQSRqIQEgCRCABCAAIAo2AgQLIAAgCDoAACAJQaADaiQADwtBACAKIAZByOrAABDKAQALQQAgCiAIQbjqwAAQygEAC4IOAgd/BH4jAEGwAWsiAiQAIAFBLToAACAAvSIJQv////////8HgyEKIAEgCUI/iKdqIQMCQAJAAkACQAJAAkAgCUI0iEL/D4MiC0IAUg0AIApQDQIgAkEwaiAKQgWGIgpCAELC2ODx3oOL+3xCABCtAiACQSBqIApCAEK1r/vsvcCnucYAQgAQrQIgAkEQaiACKQMoIgogAikDMHwiCyAKVK0gAikDOHwiDEI6hiALQgaIhCIKQgBCCkIAEK0CQbx9IQECQEIAQgBCAiACKQMYIAIpAxAiC0KGgICAgICAgIB/fCALVK18IApCgICAgICAgIDAAFEbIAlCAYNCkZa43Pfg4p4/hSIJIApWGyAJIApCf4VWIgQbIAxCBoggBK18Qgp+fCIJQv//mabqr+MBVg0AQbx9IQEDQCABQX9qIQEgCUIKfiIJQoCAmqbqr+MBUw0ACwsgAiAJQgBCmrPmzJmz5swZQgAQrQIgAikDCCIKQnZ+IAl8IglCAFIhBSAJpyEGDAELIApCgICAgICAgAiEIQwgC6ciBEHNd2oiBUGFohNsIQECQAJAIApCAFINACACQfAAakHIBCABQYCAeGpBFHUiAUEBdGtBA3QiBCkDwMxDIgpCACAMIAFBf3NB66QNbEEQdiAFaiIFQQdqrYYiCUIAEK0CIAJB4ABqIAQpA8jMQ0IAIAlCABCtAiACQdAAaiACKQNoIgkgAikDcHwiCyAJVK0gAikDeHwiDEI6hiALQgaIhCIJQgBCCkIAEK0CIAJBwABqIAkgCkEAIAVrrYgiCkIBiCILfUIAQgpCABCtAiAKIAlCf4VWIgUgCSALVHIhBCAMQgaIIAWtfCEKIAIpA1ggAikDUCIJQv///////////wB8IAlUrXynIgUgAikDSCACKQNAQgBSrXynIgYgBSAGSxshBgwBCyACQaABaiAMIAQtAMCUQyIErYYiCkIAQcgEIAFBFHUiAUEBdGtBA3QiBSkDwMxDIgxCABCtAiACQZABaiAKQgAgBSkDyMxDQgAQrQIgAkGAAWogAikDmAEiCiACKQOgAXwiCyAKVK0gAikDqAF8IgpCOoYgC0IGiIQiC0IAQgpCABCtAiAMQQcgBGutiCAJQn+FQgGDfCIJIAtCf4VWIgUgCSALVnIhBCAKQgaIIAWtfCEKQQIgAikDiAEgAikDgAEiCUKGgICAgICAgIB/fCAJVK18pyALQoCAgICAgICAwABRGyEGCyAEQQFzIQULIApCgMLXL4AiDEL/////D4MiCUK78bY0fkIoiELwsf//D34gCXwiCUL7KH5CE4hC/4CAgPAPg0Kc/wN+IAl8IglC5wB+QgqIQo+AvIDwgcAHg0L2AX4gCXwiCUI4hiAJQoD+A4NCKIaEIAlCgID8B4NCGIYgCUKAgID4D4NCCIaEhCAJQgiIQoCAgPgPgyAJQhiIQoCA/AeDhCAJQiiIQoD+A4MgCUI4iISEhCELIAEgCkL//5mm6q/jAVYiBGpBD2ohASAKIAxCgMLXL359IglCAFINAUHGACALQgGGQgGEeadrQQN2IQdCsODAgYOGjJgwIQkMAgsgA0EwOgACIANBsNwAOwAAIANBA2ohAQwCCyAJQrvxtjR+QiiIQvCx//8PfiAJfCIJQvsofkITiEL/gICA8A+DQpz/A34gCXwiCULnAH5CCohCj4C8gPCBwAeDQvYBfiAJfCIJQjiGIAlCgP4Dg0IohoQgCUKAgPwHg0IYhiAJQoCAgPgPg0IIhoSEIAlCCIhCgICA+A+DIAlCGIhCgID8B4OEIAlCKIhCgP4DgyAJQjiIhISEIgxCsODAgYOGjJgwfCEJQcYAIAxCAYZCAYR5p2tBA3ZBCGohBwsgAyAEaiIIIAk3AAggCCALQrDgwIGDhoyYMHw3AAAgA0ERQRAgCkL//5mm6q/jAVYbaiAGQTBqOgAAQREgByAFGyAEaiIFQX9qIQQCQCABQQVqQRVJDQAgAy0AASEFIANBLjoAASADIAU6AAAgAyAEaiAEQQFLaiIDIAFBA3RB4LjDAGopAwAiCT4AACADQQRqIAlCIIg8AAAgAyAJQjCIp2ohAQwBCwJAAkAgBUF+aiABTA0AIANBAWohBiABQX9KDQEgA0EBIAFrIgFqIQUCQCAERQ0AIAUgBiAE/AoAAAsCQCABRQ0AIANBMCAB/AsACyADQS46AAEgBSAEaiEBDAILAkAgBEUNACADIANBAWogBPwKAAALAkAgAUEDaiIFIARrIgZFDQAgAyAEakEwIAb8CwALIAMgAWpBAWpBLjoAACADIAVqIQEMAQsCQCABQQFqIgFFDQAgAyAGIAH8CgAACyADIAFqQS46AAAgAyAFaiEBCyACQbABaiQAIAELxQ0CTH8BfiMAQcAAayICJAAgASgCCCIDQQFxIQQgASgCBCEFIAEoAgAhBiAAKAIAIQcCQCADQQF2IghFDQAgACgCFCEBIAAoAgwhCSAAKAIIIQogACgCBCELIAAoAhAhDEEAIQ0DQCAAIAFBAmoiDjYCFCACIAk2AgggAiAKNgIEIAIgCzYCACACIAk2AhggAiAKNgIUIAIgCzYCECACIAwgAWoiAUH/gfwHcUEIeCABQRh4Qf+B/AdxcjYCDCACIAFBAWoiAUH/gfwHcUEIeCABQRh4Qf+B/AdxcjYCHCACQSBqIAcgAhAbIAItACAhDyACLQAhIRAgAi0AIiERIAItACMhEiACLQAkIRMgAi0AJSEUIAItACYhFSACLQAnIRYgAi0AKCEXIAItACkhGCACLQAqIRkgAi0AKyEaIAItACwhGyACLQAtIRwgAi0ALiEdIAItAC8hHiACLQAwIR8gAi0AMSEgIAItADIhISACLQAzISIgAi0ANCEjIAItADUhJCACLQA2ISUgAi0ANyEmIAItADghJyACLQA5ISggAi0AOiEpIAItADshKiACLQA8ISsgAi0APSEsIAItAD4hLSAGIA1qIgEtAAAhLiABQQFqLQAAIS8gAUECai0AACEwIAFBA2otAAAhMSABQQRqLQAAITIgAUEFai0AACEzIAFBBmotAAAhNCABQQdqLQAAITUgAUEIai0AACE2IAFBCWotAAAhNyABQQpqLQAAITggAUELai0AACE5IAFBDGotAAAhOiABQQ1qLQAAITsgAUEOai0AACE8IAFBD2otAAAhPSABQRBqLQAAIT4gAUERai0AACE/IAFBEmotAAAhQCABQRNqLQAAIUEgAUEUai0AACFCIAFBFWotAAAhQyABQRZqLQAAIUQgAUEXai0AACFFIAFBGGotAAAhRiABQRlqLQAAIUcgAUEaai0AACFIIAFBG2otAAAhSSABQRxqLQAAIUogAUEdai0AACFLIAFBHmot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AgAhBCABKAIoIQUgASgCBCEGIAEoAiwhByABKAIIIQggASgCMCEJIAEoAgwhCiABKAI0IQsgASgCECEMIAEoAjghDSABKAIUIQ4gASgCPCEPIAEoAhghECABKAJAIREgASgCHCESIAEoAkQhEyABKAIgIRQgASgCSCEVIAMgASgCJCABKAJMajYCLCADIBQgFWo2AiggAyASIBNqNgIkIAMgECARajYCICADIA4gD2o2AhwgAyAMIA1qNgIYIAMgCiALajYCFCADIAggCWo2AhAgAyAGIAdqNgIMIAMgBCAFajYCCCADQTBqIAFBKGogARCVASADQdgAaiADQQhqIAIQMSADQYABaiADQTBqIAJBKGoQMSADQagBaiABQfgAaiACQdAAahAxIAEoAlAhFiABKAJUIRcgASgCWCEYIAEoAlwhGSABKAJgIRogASgCZCEbIAEoAmghHCABKAJsIR0gASgCcCEeIAEoAnQhHyADKAKoASEBIAMoAqwBIQIgAygCsAEhBCADKAK0ASEFIAMoArgBIQYgAygCvAEhByADKALAASEIIAMoAsQBIQkgAygCyAEhCiADKALMASELIAMoAoABIQwgAygCWCENIAMoAoQBIQ4gAygCXCEPIAMoAogBIRAgAygCYCERIAMoAowBIRIgAygCZCETIAMoApABIRQgAygCaCEVIAMoApQBISAgAygCbCEhIAMoApgBISIgAygCcCEjIAMoApwBISQgAygCdCElIAMoAqABISYgAygCeCEnIAAgAygCpAEiKCADKAJ8IilqNgJMIAAgJiAnajYCSCAAICQgJWo2AkQgACAiICNqNgJAIAAgICAhajYCPCAAIBQgFWo2AjggACASIBNqNgI0IAAgECARajYCMCAAIA4gD2o2AiwgACAMIA1qNgIoIAAgCyAfQQF0Ih9qNgJ0IAAgCiAeQQF0Ih5qNgJwIAAgCSAdQQF0Ih1qNgJsIAAgCCAcQQF0IhxqNgJoIAAgByAbQQF0IhtqNgJkIAAgBiAaQQF0IhpqNgJgIAAgBSAZQQF0IhlqNgJcIAAgBCAYQQF0IhhqNgJYIAAgAiAXQQF0IhdqNgJUIAAgASAWQQF0IhZqNgJQIAAgFSAUa0Hw////A2qtIipCGoggISAga0Hw////AWqtfCIrQhmIICMgImtB8P///wNqrXwiLKdB////H3E2AhggACANIAxrQdD9//8Daq0iLUIaiCAPIA5rQfD///8Baq18Ii5CGYggESAQa0Hw////A2qtfCIvp0H///8fcTYCCCAAIBogBmtB8P///wNqrSIwQhqIIBsgB2tB8P///wFqrXwiMUIZiCAcIAhrQfD///8Daq18IjKnQf///x9xNgKQASAAIBYgAWtB0P3//wNqrSIzQhqIIBcgAmtB8P///wFqrXwiNEIZiCAYIARrQfD///8Daq18IjWnQf///x9xNgKAASAAICxCGoggJSAka0Hw////AWqtfCIsp0H///8PcTYCHCAAIC9CGoggEyASa0Hw////AWqtfCIvp0H///8PcTYCDCAAIDJCGoggHSAJa0Hw////AWqtfCIyp0H///8PcTYClAEgACA1QhqIIBkgBWtB8P///wFqrXwiNadB////D3E2AoQBIAAgLEIZiCAnICZrQfD///8Daq18IiynQf///x9xNgIgIAAgL0IZiCAqQv///x+DfCIqQhqIICtC////D4N8PgIUIAAgKqdB////H3E2AhAgACAyQhmIIB4gCmtB8P///wNqrXwiKqdB////H3E2ApgBIAAgNUIZiCAwQv///x+DfCIrQhqIIDFC////D4N8PgKMASAAICunQf///x9xNgKIASAAICxCGoggKSAoa0Hw////AWqtfCIrp0H///8PcTYCJCAAICpCGoggHyALa0Hw////AWqtfCIqp0H///8PcTYCnAEgACArQhmIQhN+IC1C////H4N8IitCGoggLkL///8Pg3w+AgQgACArp0H///8fcTYCACAAICpCGYhCE34gM0L///8fg3wiKkIaiCA0Qv///w+DfD4CfCAAICqnQf///x9xNgJ4IANB0AFqJAALwgwCAX8GfiMAQaAGayICJAAgAkHQBWogARBeIAIgAikDgAYgAikD+AUgAikD8AUiA0IaiHwiBEIZiHwiBadB////H3E2AhggAiACKQPgBSACKQPYBSACKQPQBSIGQhqIfCIHQhmIfCIIp0H///8fcTYCCCACIAIpA4gGIAVCGoh8IgWnQf///w9xNgIcIAIgAikD6AUgCEIaiHwiCKdB////D3E2AgwgAiAFQhmIIAIpA5AGfCIFp0H///8fcTYCICACIAhCGYggA0L///8fg3wiA0IaiCAEQv///w+DfD4CFCACIAOnQf///x9xNgIQIAIgBUIaiCACKQOYBnwiA6dB////D3E2AiQgAiADQhmIQhN+IAZC////H4N8IgNCGoggB0L///8Pg3w+AgQgAiADp0H///8fcTYCACACQdAFaiACEF4gAiACKQOABiACKQP4BSACKQPwBSIDQhqIfCIEQhmIfCIFp0H///8fcTYCwAUgAiACKQPgBSACKQPYBSACKQPQBSIGQhqIfCIHQhmIfCIIp0H///8fcTYCsAUgAiACKQOIBiAFQhqIfCIFp0H///8PcTYCxAUgAiACKQPoBSAIQhqIfCIIp0H///8PcTYCtAUgAiAFQhmIIAIpA5AGfCIFp0H///8fcTYCyAUgAiAIQhmIIANC////H4N8IgNCGoggBEL///8Pg3w+ArwFIAIgA6dB////H3E2ArgFIAIgBUIaiCACKQOYBnwiA6dB////D3E2AswFIAIgA0IZiEITfiAGQv///x+DfCIDQhqIIAdC////D4N8PgKsBSACIAOnQf///x9xNgKoBSACQdAFaiACQagFahBeIAIgAikDgAYgAikD+AUgAikD8AUiA0IaiHwiBEIZiHwiBadB////H3E2AkAgAiACKQPgBSACKQPYBSACKQPQBSIGQhqIfCIHQhmIfCIIp0H///8fcTYCMCACIAIpA4gGIAVCGoh8IgWnQf///w9xNgJEIAIgAikD6AUgCEIaiHwiCKdB////D3E2AjQgAiAFQhmIIAIpA5AGfCIFp0H///8fcTYCSCACIAhCGYggA0L///8fg3wiA0IaiCAEQv///w+DfD4CPCACIAOnQf///x9xNgI4IAIgBUIaiCACKQOYBnwiA6dB////D3E2AkwgAiADQhmIQhN+IAZC////H4N8IgNCGoggB0L///8Pg3w+AiwgAiADp0H///8fcTYCKCACQdAAaiABIAJBKGoQMSACQfgAaiACIAJB0ABqEDEgAkHQBWogAkH4AGoQXiACIAIpA4AGIAIpA/gFIAIpA/AFIgNCGoh8IgRCGYh8IgWnQf///x9xNgK4ASACIAIpA+AFIAIpA9gFIAIpA9AFIgZCGoh8IgdCGYh8IginQf///x9xNgKoASACIAIpA4gGIAVCGoh8IgWnQf///w9xNgK8ASACIAIpA+gFIAhCGoh8IginQf///w9xNgKsASACIAVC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cSIHIAFPDQogCEECaiABTw0OIAZBAmogACAHai0AADoAACAGQQNqIAAgCmotAAA6AAAgAyAJQQRqIglqIgcgC0kNAAsgAiAJaiECIAchAwwOCyADQX9qIgIgAU8NASAJIANJDQIgCSABSw0CAkAgCEUNACAAIANqIAAgAmotAAAgCPwLAAsgCUF/aiECIAkhAwwNCyADIAtPDQwgAUF8aiEJA0AgAkEDaiABTw0JIAJBfE8NCiADIAlLDQsgACADaiAAIAJqKAAANgAAIAJBBGohAiADQQRqIgMgC08NDQwACwsgAiABQdjVwAAQ1wIACyADIAkgAUHo1cAAEMoBAAtB+NXAAEEvQajWwAAQqQMAC0G41sAAQcgAQYDXwAAQqQMACyANIAFBkNfAABDXAgALIA0gAUGg18AAENcCAAsgCEEBaiABQbDXwAAQ1wIACyAHIAFBwNfAABDXAgALQQAgAkEDaiABQcDbwAAQygEACyACIAJBBGogAUHQ28AAEMoBAAtBwLzAAEErQZDbwAAQ+QIACyAIQQJqIAFB0NfAABDXAgALAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIARBA3EOBA4AAQIOCyACIAVxIgcgAUkNCiAHIAFB4NfAABDXAgALIANBAWoiCSABTw0BIAJBAWogBXEiByABTw0CIAIgBXEiAiABTw0DIAMgAUkNCiADIAFBqNnAABDXAgALIANBAmoiCSABTw0DIAJBAmogBXEiByABTw0EIAIgBXEiBiABTw0FIAMgAU8NBiAAIANqIAAgBmotAAA6AAAgAkEBaiAFcSICIAFPDQcgA0EBaiIDIAFJDQkgAyABQYDbwAAQ1wIAC0GA2MAAQS9BsNjAABCpAwALQcDYwABByABBiNnAABCpAwALIAIgAUGY2cAAENcCAAtBuNnAAEEvQejZwAAQqQMAC0H42cAAQcgAQcDawAAQqQMACyAGIAFB0NrAABDXAgALIAMgAUHg2sAAENcCAAsgAiABQfDawAAQ1wIACwJAIAMgAU8NACADIQkMAgsgAyABQfDXwAAQ1wIACyAAIANqIAAgAmotAAA6AAALIAAgCWogACAHai0AADoAAAsLyQkCB38BfiMAQeAHayIDJAAgA0HAAWogASACEHgCQAJAIAMoAsABIgJBf0cNACADIANBxAFqIgIoAgg2AhAgAyACKQIANwMIIANBCGoQmwIhAiAAQX02AgAgACACNgIEDAELIAMoAsQBIQEgA0EIakEIaiADQcABakEIakHMAPwKAAAgAyABNgIMIAMgAjYCCCADQcABaiADKAIYIAMoAhwQ4QECQAJAAkAgAygCwAFBAUcNACADIAMoAswBNgKwByADIAMpAsQBNwOoByADQagHahCbAiECIABBfTYCACAAIAI2AgQMAQsgAygCzAEhBCADKALIASECIAMoAsQBIQUgA0HAAWogAygCJCADKAIoEOEBAkACQCADKALAAUEBRw0AIAMgAygCzAE2ArAHIAMgAykCxAE3A6gHIANBqAdqEJsCIQEgAEF9NgIAIAAgATYCBAwBCyADKALIASEGIAMoAsQBIQcCQAJAIARBIEYNACADQQU6AM8HIANBADYC2AcgA0KAgICAEDcC0AcgA0GouMAANgKsByADQqCAgIAGNwKwByADIANB0AdqNgKoByADQc8HaiADQagHahCqAg0EIAMoAtAHIQEgAygC1AciCCADKALYBxCCBCEEAkAgAUUNACAIIAFBARDVAwsgAEF9NgIAIAAgBDYCBAwBCyADKALMASEEIAMgAi0AADoAqAcgAyACKQAYNwDAByADIAIpABE3ALkHIAMgAikACTcAsQcgAyACKQABNwCpByADQcEBaiADQagHahDgAiADQagHahCHBCADIAMvAMEBOwFgIAMgAy0AwwE6AGIgAyADLQDgASIIOgC4ASADIAMpANgBIgo3A7ABIAMgAykAyAE3A4ABIAMgAykA0AE3A4gBIAMgCjcDkAEgAyAIOgCYASADKADEASEIIAMgAy0AmAE6AH8gAyADKQOQATcAdyADIAMpA4gBNwBvIAMgAykDgAE3AGcgAyAINgBjAkAgBEEgRw0AIAMpAWAgBikAAIUgA0HgAGpBCGopAQAgBkEIaikAAIWEIANB4ABqQRBqKQEAIAZBEGopAACFIANB4ABqQRhqKQEAIAZBGGopAACFhIRCAFINACADQcABaiABIAMoAhAQ4QECQCADKALAAUUNACADIAMoAswBNgKwByADIAMpAsQBNwOoByADQagHahCbAiEBIABBfTYCACAAIAE2AgQMAgsgAygCxAEhASADQcABaiACQSAgAygCyAEiBCADKALMARCCAQJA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OgCHASAAQQA6AIgBIABBADoAiQEgAEEAOgCKASAAQQA6AIsBIABBADoAjAEgAEEAOgCNASAAQQA6AI4BIABBADoAjwEgAEEAOgCQASAAQQA6AJEBIABBADoAkgEgAEEAOgCTASAAQQA6AJQBIABBADoAlQEgAEEAOgCWASAAQQA6AJcBIABBADoAmAEgAEEAOgCZASAAQQA6AJoBIABBADoAmwEgAEEAOgCcASAAQQA6AJ0BIABBADoAngEgAEEAOgCfASAAQQA6AKABIABBADoAoQEgAEEAOgCiASAAQQA6AKMBIABBADoApAEgAEEAOgClASAAQQA6AKYBIABBADoApwEgAEEAOgCoASAAQQA6AKkBIABBADoAqgEgAEEAOgCrASAAQQA6AKwBIABBADoArQEgAEEAOgCuASAAQQA6AK8BIABBADoAsAEgAEEAOgCxASAAQQA6ALIBIABBADoAswEgAEEAOgC0ASAAQQA6ALUBIABBADoAtgEgAEEAOgC3ASABIABB+ABqIgI2AgggAUHAADYCDCABQQhqIQMgAhCABCAAQQA6ALgBIAEgAEG4AWoiAjYCCCACEIAEIABBADYCOCABIABBOGoiAjYCCCACEIAEIABBADYCPCABIABBPGoiAjYCCCACEIAEIABBADYCQCABIABBwABqIgI2AgggAhCABCAAQQA2AkQgASAAQcQAaiICNgIIIAIQgAQgAEEANgJIIAEgAEHIAGoiAjYCCCACEIAEIABBADYCTCABIABBzABqIgI2AgggAhCABCAAQQA2AlAgASAAQdAAaiICNgIIIAIQgAQgAEEANgJUIAEgAEHUAGoiAjYCCCACEIAEIABBADYCWCABIABB2ABqIgI2AgggAhCABCAAQQA2AlwgASAAQdwAaiICNgIIIAIQgAQgAEEANgJgIAEgAEHgAGoiAjYCCCACEIAEIABBADYCZCABIABB5ABqIgI2AgggAhCABCAAQQA2AmggASAAQegAaiICNgIIIAIQgAQgAEEANgJsIAEgAEHsAGoiAjYCCCACEIAEIABBADYCcCABIABB8ABqIgI2AgggAhCABCAAQQA2AnQgASAAQfQAaiIANgIIIAAQgAQgAUEQaiQAC9AGAQZ/AkACQCAAQSBPDQBBACEBDAELAkAgAEH/AE8NAEEBIQEMAQsCQAJAAkAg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BUYNCCALQQRqIQkgCkEBaiEHIAEoAgAhDCABQQRqIg0hASAMRQ0ACyAMrSEPQgAhECACIQwgCiEBIAAhCQNAIAFBKE8NBCALIBAgCzUCAHwgCTUCACAPfnwiED4CACAQQiCIIRAgC0EEaiELIAFBAWohASAJQQRqIQkgDEF8aiIMDQALIAQhCwJAIBBQDQAgCiAEaiILQShPDQMgAyALQQJ0aiAQpzYCACAGIQsLIAggCyAKaiILIAggC0sbIQggDSEBDAALC0EAIQhBACELA0AgASAFRg0GIAtBAWohCyABKAIAIQkgAUEEaiIHIQEgCUUNACAIIAtBf2oiASAIIAFLGyEIIAchAQwACwsgC0EoQfCvxAAQ1wIACyABQShB8K/EABDXAgALIARBKU8NASACQQFqIQ4gAkECdCEGIAAgBEECdGohDUEAIQogACEJQQAhCAJAA0AgAyAKQQJ0aiEHA0AgCiEMIAchCyAJIA1GDQUgC0EEaiEHIAxBAWohCiAJKAIAIQUgCUEEaiIEIQkgBUUNAAsgBa0hD0IAIRAgBiEFIAwhCSABIQcDQCAJQShPDQIgCyAQIAs1AgB8IAc1AgAgD358IhA+AgAgEEIgiCEQIAtBBGohCyAJQQFqIQkgB0EEaiEHIAVBfGoiBQ0ACyACIQsCQAJAIBBQDQAgDCACaiILQShPDQEgAyALQQJ0aiAQpzYCACAOIQsLIAggCyAMaiILIAggC0sbIQggBCEJDAELCyALQShB8K/EABDXAgALIAlBKEHwr8QAENcCAAtBACAEQShB8K/EABDKAQALQQAgBEEoQfCvxAAQygEACyAAIANBoAH8CgAAIAAgCDYCoAEgA0GgAWokACAAC+cGAgp/Bn4jAEHwAWsiAyQAIANCADcDcCADQgA3A2ggA0IANwNgIANCADcDWCADQgA3A1AgA0EAKQLQ80AiDTcDICADQQApAsjzQCIONwMYIANBACkCwPNAIg83AxAgA0EAKQK480AiEDcDCCADQQApArDzQCIRNwMAIAMgETcDKCADIBA3AzAgAyAPNwM4IAMgDjcDQCADIA03A0ggAyABIALAIgJBB3UiBCACaiAEcyICQQFGELADEFUgAyABQfgAaiACQQJGELADEFUgAyABQfABaiACQQNGELADEFUgAyABQegCaiACQQRGELADEFUgAyABQeADaiACQQVGELADEFUgAyABQdgEaiACQQZGELADEFUgAyABQdAFaiACQQdGELADEFUgAyABQcgGaiACQQhGELADEFUgBEEBcRCwAyEBIAMgAykDSDcDmAEgAyADKQNANwOQASADIAMpAzg3A4gBIAMgAykDMDcDgAEgAyADKQMoNwN4IAMoAnQhAiADKAJwIQQgAygCbCEFIAMoAlwhBiADKAJoIQcgAygCZCEIIAMoAmAhCSADKAJYIQogAygCVCELIAMoAlAhDCADIAMpAyA3A8ABIAMgAykDGDcDuAEgAyADKQMQNwOwASADIAMpAwg3A6gBIAMgAykDADcDoAEgA0HQ/f//AyAMa60iDUIaiEHw////ASALa618Ig5CGYhB8P///wMgCmutfCIPp0H///8fcTYC0AEgA0Hw////AyAJa60iEEIaiEHw////ASAIa618IhFCGYhB8P///wMgB2utfCISp0H///8fcTYC4AEgAyAPQhqIQfD///8BIAZrrXwiD6dB////D3E2AtQBIAMgEkIaiEHw////ASAFa618IhKnQf///w9xNgLkASADIA9CGYggEEL///8fg3wiD6dB////H3E2AtgBIAMgEkIZiEHw////AyAEa618IhCnQf///x9xNgLoASADIA9CGoggEUL///8Pg3w+AtwBIAMgEEIaiEHw////ASACa618Ig+nQf///w9xNgLsASADIA9CGYhCE34gDUL///8fg3wiDadB////H3E2AsgBIAMgDUIaiCAOQv///w+DfD4CzAEgAyADQfgAaiABEFUgACADQfgA/AoAACADQfABaiQAC94GAQt/IwBBsAhrIggkACAIIAApABg3A5AIIAggACkAEDcDiAggCCAAKQAINwOACCAIIAApAAA3A/gHIAhBiARqIAhB+AdqEBMgCEEIaiAIQYgEahC6AQJAAkAgByAFSQ0AAkAgBUUNACAGIAQgBfwKAAALIAhCADcCkAggCEIANwKICCAIQYCAgAg2AoQIIAhBADYC+AcgCCABQjiGIAFCgP4Dg0IohoQgAUKAgPwHg0IYhiABQoCAgPgPg0IIhoSEIAFCCIhCgICA+A+DIAFCGIhCgID8B4OEIAFCKIhCgP4DgyABQjiIhISEIgE3AvwHIAhBiARqIAhBCGogCEH4B2oQGyAIIAgpApAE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AggPCwJAAkBBACgC6NxEIgANAEH/HyEBDAELQQAhAQNAIAFBAWohASAAKAIIIgANAAsgAUH/HyABQf8fSxshAQtBACABNgKg30QgBCACTQ0AQQBBfzYCmN9ECwvxBQEGfyMAQSBrIgMkAAJAAkACQAJAAkACQANAIAEoAgghBCABQQEQYyABKAIIIgUgASgCBCIGRg0BIAUgBk8NAgJAIAEoAgAiByAFai0AACIIQdwARg0AAkAgCEEiRg0AIAEgBUEBajYCCCADQRA2AhQgACABIANBFGoQ5gIMCAsCQAJAIAIoAggiCEUNACAFIARPDQEgBCAFIAZBlPDCABDKAQALAkACQCAFIARJDQAgASAFQQFqNgIIIANBCGogByAEaiAFIARrEF8CQCADKAIIDQAgAygCECEFIAMoAgwhAQwKCyADQQ82AhQgAyABIANBFGoQ5wIgAygCACIBRQ0BIAMoAgQhBQwJCyAEIAUgBkGE8MIAEMoBAAsgACADKAIENgIEIABBAjYCAAwICwJAAkACQCAFIARrIgYgAigCACAIa00NACACIAggBkEBQQEQlgIgAigCCCEIDAELIAUgBEYNAQsgBkUNACACKAIEIAhqIAcgBGogBvwKAAALIAEgBUEBajYCCCACIAggBmoiBTYCCCADQQhqIAIoAgQgBRBfAkACQCADKAIIDQAgAygCECEFIAMoAgwhAQwBCyADQQ82AhQgAyABIANBFGoQ5wIgAygCACIBRQ0FIAMoAgQhBQsgACAFNgIIIAAgATYCBCAAQQE2AgAMBwsgBSAESQ0EAkACQAJAIAUgBGsiBiACKAIAIAIoAggiCGtNDQAgAiAIIAZBAUEBEJYCIAIoAgghCAwBCyAFIARGDQELIAZFDQAgAigCBCAIaiAHIARqIAb8CgAACyABIAVBAWo2AgggAiAIIAZqNgIIIAFBASACEH0iBUUNAAsgAEECNgIAIAAgBTYCBAwFCyADQQQ2AhQgACABIANBFGoQ5gIMBAsgBSAGQfTvwgAQ1wIACyAAIAMoAgQ2AgQgAEECNgIADAILIAQgBSAGQaTwwgAQygEACyAAIAU2AgggACABNgIEIABBADYCAAsgA0EgaiQAC5UGAgV/BX4jAEGAAWsiBCQAIAG9IglC/////////weDIgpCgICAgICAgAiEIAlCAYZC/v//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QQJJDQAgAkF/aiECA0AgA0EwaiADQQhqEF4gAyADKQNgIAMpA1ggAykDUCIEQhqIfCIFQhmIfCIGp0H///8fcTYCICADIAMpA0AgAykDOCADKQMwIgdCGoh8IghCGYh8IgmnQf///x9xNgIQIAMgAykDaCAGQhqIfCIGp0H///8PcTYCJCADIAMpA0ggCUIaiHwiCadB////D3E2AhQgAyAGQhmIIAMpA3B8IganQf///x9xNgIoIAMgCUIZiCAEQv///x+DfCIEQhqIIAVC////D4N8PgIcIAMgBKdB////H3E2AhggAyAGQhqIIAMpA3h8IgSnQf///w9xNgIsIAMgBEIZiEITfiAHQv///x+DfCIEQhqIIAhC////D4N8PgIMIAMgBKdB////H3E2AgggAkF/aiICDQALCyAAIAMpAig3AiAgACADKQIgNwIYIAAgAykCGDcCECAAIAMpAhA3AgggACADKQIINwIAIANBgAFqJAALzwUBCn8jAEEwayICJAAgAkEoaiABKAIgIgMgASgCJCIEKAIMEQMAAkACQAJAAkACQAJAIAIoAigiBUUNACACKAIsIQYgAkEgaiADIAFBHGogBCgCEBEFAAJAAkACQCACKAIgIgFFDQBBACEHIAEgAigCJCIEKAIUEQIAIgNBAEgNBAJAAkAgAw0AQQEhCAwBCxCKBEEBIQcgA0EBEOMDIghFDQULQQAhCSABIAQoAhARAgAiB0EASA0FAkACQCAHDQBBASEKDAELEIoEQQEhCSAHQQEQ4wMiCkUNBgsgAkEYaiABIAUgBiAEKAIcEQcAIAItABgiCUH/AUYNAiACLQAZIQsgACAJOgAEIABBfzYCACAAIAs6AAUCQCAHRQ0AIAogB0EBENUDCwJAIANFDQAgCCADQQEQ1QMLAkAgBCgCACIARQ0AIAEgABEBAAsgBCgCBCIARQ0BIAEgACAEKAIIENUDDAELIABBfzYCACAAQYEIOwEECwJAIAYoAgAiAUUNACAFIAERAQALIAYoAgQiAUUNBiAFIAEgBigCCBDVAwwGCyACQRBqIAEgBCgCJBEDACADIAIoAhQiCUcNAwJAIANFDQAgCCACKAIQIAP8CgAACyACQQhqIAEgBCgCIBEDACAHIAIoAgwiCUcNBAJAIAdFDQAgCiACKAIIIAf8CgAACyAAIAc2AhQgACAKNgIQIAAgBzYCDCAAIAM2AgggACAINgIEIAAgAzYCAAJAIAQoAgAiAEUNACABIAARAQALAkAgBCgCBCIARQ0AIAEgACAEKAIIENUDCwJAIAYoAgAiAUUNACAFIAERAQALIAYoAgQiAUUNBSAFIAEgBigCCBDVAwwFCyAAQX82AgAgAEGBBjsBBAwECyAHIAMQqAMACyAJIAcQqAMACyADIAlBxObAABDYAgALIAcgCUHU5sAAENgCAAsgAkEwaiQAC6YEARp/IAAgACgCHCIBIAAoAgQiAnMiAyAAKAIQIgQgACgCCCIFcyIGcyIHIAAoAgxzIgggACgCGCIJcyIKIAEgBHMiC3MiDCAJIAAoAhRzIg1zIg4gDSAAKAIAIglzIg8gAnMiECAPcXMgDiADcSIRcyADcyAIIAVzIgIgDXMiDSAMcyISIAZxIAwgC3EiE3MiCHMiFCAKIAIgCXMiFSAQIAEgBXMiBXMiFnFzIAIgB3EiCnMgCHMiF3EiCCAPIARzIhggCXEgBXMgDXMgCnMgDSAFcSATcyIEcyIKcyAOIAwgCXMiGSAPIAFzIhpxcyARcyABcyAEcyIEIBRzcSIRIAhzIARxIhMgBCAIcyIBcyABIBcgCnMiCHEgCnMiAXEgCHMiCCATIBRzIhQgESAEcyIEcyIKcyIRIAEgBHMiE3MiFyAGcSATIAtxIgZzIgsgCiAWcXMiFiAUIAdxcyIHIBcgEnEgCCABcyISIA5xIg4gCCAPcXMiD3MiFyATIAxxcyIMczYCHCAAIBEgBXEgBnMgDHMgESANcSAUIAJxIgIgBCAJcXMiDXMgEiADcSIDcyAXcyIFIAEgGnFzIgZzNgIUIAAgCiAVcSACcyAPcyAHcyIJNgIQIAAgFiAEIBhxcyAGczYCCCAAIAsgCCAQcXMgDSABIBlxcyAOcyIBcyIPIAVzNgIEIAAgDyADczYCACAAIAkgDHM2AhggACAJIAFzNgIMC8gFAgd/AX4CQAJAAkACQCAAKAIIIgIgACgCBCIDRg0AAkAgAiADTw0AIAAoAgAiBCACai0AACIFQSJGDQEgBUHcAEYNAQJAIAENACAAIAJBAWoiBTYCCCADIAVrIQYgAyAFTQ0FIAQgBWohBwJAIAZBA0sNACAGIQEgByECA0AgAi0AACIDQSJGDQYgA0HcAEYNBiACQQFqIQIgAUF/aiIBDQAMBwsLIAYhASAHIQICQEGAgoQIIAcoAAAiCEGixIiRAnNrIAhyQYCBgoR4cUGAgYKEeEcNACAGIQEgByECQYCChAggCEHcuPHiBXNrIAhyQYCBgoR4cUGAgYKEeEcNACAEIANqIQEgB0EEIAdBA3FrIgRqIQIgBCAFaiADQXxqSg0EIAFBfGohBANAQYCChAggAigCACIDQaLEiJECc2sgA3JBgIGChHhxQYCBgoR4Rw0FQYCChAggA0HcuPHiBXNrIANyQYCBgoR4cUGAgYKEeEcNBSACQQRqIgIgBE0NAAwFCwsDQCACLQAAIgNBIkYNBSADQdwARg0FIAJBAWohAiABQX9qIgENAAwGCwsgBUEgSQ0BIARBAWohBUEAIAMgAkEBaiIEayIGQfj///8HcWshAwNAAkAgAw0AIAAgBkF4cSAEajYCCCAAENICDAMLIAUgAmohASACQQhqIQIgA0EIaiEDIAEpAAAiCUJ/hSAJQqLEiJGixIiRIoVC//379+/fv/9+fCAJQuC///79+/fvX3yEIAlC3Ljx4sWLl67cAIVC//379+/fv/9+fISDQoCBgoSIkKDAgH+DIglQDQALIAAgCXqnQQN2IAJqQXlqNgIIDwsgAiADQajxwgAQ1wIACw8LIAIgAU8NAQNAIAItAAAiA0EiRg0BIANB3ABGDQEgAkEBaiICIAFHDQAMAgsLIAIgB2shBgsgACAGIAVqNgIIC9oEAgV/AX5BACEHAkAgBUUNACABIAVHDQAgBUEBdCADRw0AIAVBAnQhCCAGKAIAIQcgAiEBIAUhBkEAIQMDQCABIAhqIgkgASAEIAEoAgAgB2wgBRC1AiADaiIKIAkoAgAiCWoiCzYCACALIAlNIAMgCnJBAEdxIQMgAUEEaiEBIAZBf2oiBg0ACyAAIAIgBUECdGoiCDUCACAENQIAfSIMPgIAIAxCIIghDAJAIAVBAkkNAEEBIQEgBUF/aiIGQQFxIQICQCAFQQJGDQAgBkF+cSEHQQAhAUEAIQYDQCAAIAFqIglBBGogCCABaiIKQQRqNQIAIAxCAYMgBCABaiILQQRqNQIAfH0iDD4CACAJQQhqIApBCGo1AgAgDEIgiEIBgyALQQhqNQIAfH0iDD4CACAMQiCIIQwgAUEIaiEBIAcgBkECaiIGRw0ACyAGQQFqIQELIAJFDQAgACABQQJ0IgFqIAggAWo1AgAgDEIBgyAEIAFqNQIAfH0iDD4CACAMQiCIIQwLQQEhByAFQQFxIQIgAyAMp0EBcWshBiAGQX9zIQpBACEJAkAgBUEBRg0AIAVBfnEhBCAAIQEgCCEDQQAhCQNAIAEgBiADKAIAcSABKAIAIApxcjYCACADQQA2AgAgAUEEaiILIAYgA0EEaiIFKAIAcSALKAIAIApxcjYCACAFQQA2AgAgAUEIaiEBIANBCGohAyAEIAlBAmoiCUcNAAsLIAJFDQAgACAJQQJ0IgFqIgMgBiAIIAFqIgEoAgBxIAMoAgAgCnFyNgIAIAFBADYCAAsgBwuRBQIHfwJ8IwBBEGsiBSQAQQEhBiABIAEoAhQiB0EBaiIINgIUAkAgCCABKAIQIglPDQBBASEGAkACQCABKAIMIAhqLQAAQVVqDgMBAgACC0EAIQYLIAEgB0ECaiIINgIUCwJAAkACQCAIIAlPDQAgASAIQQFqIgc2AhQCQCABKAIMIgogCGotAABBUGpB/wFxIghBCkkNACAFQQ02AgQgASAFQQRqEPcCIQcgAEEBNgIAIAAgBzYCBAwDCyAHIAlPDQEDQCAKIAdqLQAAQVBqQf8BcSILQQpPDQIgASAHQQFqIgc2AhQCQAJAIAhBy5mz5gBMDQAgCEHMmbPmAEcNASALQQdLDQELIAhBCmwgC2ohCCAJIAdHDQEMAwsLIAAgASACIANQIAYQlwIMAgsgBUEFNgIEIAEgBUEEahD3AiEHIABBATYCACAAIAc2AgQMAQsCQAJAIAYNACAEIAhrIgdBH3VBgICAgHhzIAcgCEEASiAHIARIcxshBwwBCyAEIAhqIgdBH3VBgICAgHhzIAcgCEEASCAHIARIcxshBwsgA7ohDAJAAkACQAJAAkACQCAHIAdBH3UiCHMgCGsiCEG1AkkNAANAIAxEAAAAAAAAAABhDQUgB0F/Sg0CIAxEoMjrhfPM4X+jIQwgB0G0AmoiByAHQR91IghzIAhrIghBtQJPDQALCyAIQQN0KwPY8UIhDSAHQX9KDQEgDCANoyEMDAMLIAVBDjYCBCAAIAEgBUEEahD3AjYCBAwBCyAMIA2iIgyZRAAAAAAAAPB/Yg0BIAVBDjYCBCAAIAEgBUEEahD3AjYCBAtBASEHDAELIAAgDCAMmiACGzkDCEEAIQcLIAAgBzYCAAsgBUEQaiQAC+cFAQJ/IwBBIGsiAyQAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIAEOKAIBAQEBAQEBAQMFAQEEAQEBAQEBAQEBAQEBAQEBAQEBAQEIAQEBAQcACyABQdwARg0FCyABQYAGSQ0HIAJBAXFFDQcgARCxAUUNByADQQA6AA4gA0EAOwEMIAMgAUEUdi0A5KdEOgAPIAMgAUEEdkEPcS0A5KdEOgATIAMgAUEIdkEPcS0A5KdEOgASIAMgAUEMdkEPcS0A5KdEOgARIAMgAUEQdkEPcS0A5KdEOgAQIANBDGogAUEBcmdBAnYiAmoiBEH7ADoAACAEQX9qQfUAOgAAIANBDGogAkF+aiICakHcADoAACAAIAMpAQw3AAAgA0H9ADoAFSADIAFBD3EtAOSnRDoAFCAAIAMvARQ7AAgMCAsgAEIANwECIABB3OAAOwEADAoLIABCADcBAiAAQdzoATsBAAwJCyAAQgA3AQIgAEHc5AE7AQAMCAsgAEIANwECIABB3NwBOwEADAcLIABCADcBAiAAQdy4ATsBAAwGCyACQYACcUUNASAAQgA3AQIgAEHczgA7AQAMBQsgAkH///8HcUGAgARPDQMLIAEQTg0BIANBADoAGCADQQA7ARYgAyABQRR2LQDkp0Q6ABkgAyABQQR2QQ9xLQDkp0Q6AB0gAyABQQh2QQ9xLQDkp0Q6ABwgAyABQQx2QQ9xLQDkp0Q6ABsgAyABQRB2QQ9xLQDkp0Q6ABogA0EWaiABQQFyZ0ECdiICaiIEQfsAOgAAIARBf2pB9QA6AAAgA0EWaiACQX5qIgJqQdwAOgAAIAAgAykBFjcAACADQf0AOgAfIAMgAUEPcS0A5KdEOgAeIAAgAy8BHjsACAtBCiEBDAMLIAAgATYCAEGBASEBQYABIQIMAgsgAEIANwECIABB3MQAOwEAC0ECIQFBACECCyAAIAE6AA0gACACOgAMIANBIGokAAv6BAEHfwJAAkAgACgCCCIDQYCAgMABcUUNAAJAAkACQAJAAkAgA0GAgICAAXFFDQAgAC8BDiIEDQFBACECDAILAkAgAkEQSQ0AIAEgAhBCIQUMBAsCQCACDQBBACEFDAQLIAJBA3EhBkEAIQdBACEFAkAgAkEESQ0AIAJBDHEhBEEAIQVBACEHA0AgBSABIAdqIggsAABBv39KaiAIQQFqLAAAQb9/SmogCEECaiwAAEG/f0pqIAhBA2osAABBv39KaiEFIAQgB0EEaiIHRw0ACyAGRQ0ECyABIAdqIQgDQCAFIAgsAABBv39KaiEFIAhBAWohCCAGQX9qIgYNAAwECwsgASACaiEHQQAhAiABIQggBCEGA0AgCCIFIAdGDQICQAJAIAUsAAAiCEF/TA0AIAVBAWohCAwBCwJAIAhBYE8NACAFQQJqIQgMAQsgBUEEQQMgCEFvSxtqIQgLIAggBWsgAmohAiAGQX9qIgYNAAsLQQAhBgsgBCAGayEFCyAFIAAvAQwiCE8NACAIIAVrIQlBACEFQQAhBAJAAkACQCADQR12QQNxDgQCAAECAgsgCSEEDAELIAlB/v8DcUEBdiEECyADQf///wBxIQcgACgCBCEGIAAoAgAhAAJAA0AgBUH//wNxIARB//8DcU8NAUEBIQggBUEBaiEFIAAgByAGKAIQEQQADQMMAAsLQQEhCCAAIAEgAiAGKAIMEQYADQFBACEFIAkgBGtB//8DcSECA0AgBUH//wNxIgQgAkkhCCAEIAJPDQIgBUEBaiEFIAAgByAGKAIQEQQADQIMAAsLIAAoAgAgASACIAAoAgQoAgwRBgAhCAsgCAuUBQIJfwN+IwBBwABrIgMkACAAQShqIgQgAC0AaCIFaiIGQYABOgAAIAWtIgxCO4YgACkDICINQgmGIg4gDEIDhoQiDEKA/gODQiiGhCAMQoCA/AeDQhiGIAxCgICA+A+DQgiGhIQgDUIBhkKAgID4D4MgDUIPiEKAgPwHg4QgDUIfiEKA/gODIA5COIiEhIQhDQJAAkACQCAFQT9GDQACQCAFQT9zIgdFDQAgBkEBakEAIAf8CwALIAVBOHNBB0sNAQsgACAEQQEQBSADQgA3AzAgA0IANwMoIANCADcDICADQgA3AxggA0IANwMQIANCADcDCCADQgA3AwAgAyANNwM4IAAgA0EBEAUMAQsgACANNwNgIAAgBEEBEAULIABBADoAaCAAQgA3AyAgACgCBCEFIAAoAgAhBCAAQQApA5DrQDcDACAAKAIMIQYgACgCCCEHIABBACkDmOtANwMIIAAoAhQhCCAAKAIQIQkgAEEAKQOg60A3AxAgACgCHCEKIAAoAhghCyAAQQApA6jrQDcDGAJAIAJBH0sNAEEAQSAgAkGw68AAEMoBAAsgASAKQf+B/AdxQQh4IApBGHhB/4H8B3FyNgAcIAEgC0H/gfwHcUEIeCALQRh4Qf+B/AdxcjYAGCABIAhB/4H8B3FBCHggCEEYeEH/gfwHcXI2ABQgASAJQf+B/AdxQQh4IAlBGHhB/4H8B3FyNgAQIAEgBkH/gfwHcUEIeCAGQRh4Qf+B/AdxcjYADCABIAdB/4H8B3FBCHggB0EYeEH/gfwHcXI2AAggASAFQf+B/AdxQQh4IAVBGHhB/4H8B3FyNgAEIAEgBEH/gfwHcUEIeCAEQRh4Qf+B/AdxcjYAACADQcAAaiQAC68FAQd/IwBBwAJrIgckAAJAIAJBwQBPDQAgB0E2QYAB/AsAIAdBgAFqQdwAQYAB/AsAAkAgAkUNAEEAIQgCQCACQQFGDQAgAkEBcSEJIAJB/gBxIQpBACEIA0AgByAIaiICIAItAAAgASAIaiILLQAAIgxzOgAAIAdBgAFqIAhqIg0gDCANLQAAczoAACACQQFqIgIgAi0AACALQQFqLQAAIgJzOgAAIA1BAWoiDSACIA0tAABzOgAAIAogCEECaiIIRw0ACyAJRQ0BCyAHIAhqIgIgAi0AACABIAhqLQAAIgJzOgAAIAdBgAFqIAhqIgggAiAILQAAczoAAAsgAEEAKQOo60A3AxggAEEAKQOg60A3AxAgAEEAKQOY60A3AwggAEEAKQOQ60A3AwAgAEEoaiIIQQBBwQD8CwAgAEIBNwMgIAAgB0EBEAUgAEEAOgBoAkACQCAEQcAASQ0AIAAgACkDICAEQQZ2IgKtfDcDICAAIAMgAhAFAkAgBEE/cSICDQAgAiEEDAILIAggAyAEQcD///8HcWogAvwKAAAgAiEEDAELIARFDQAgCCADIAT8CgAACyAAIAQ6AGggB0IANwO4AiAHQgA3A7ACIAdCADcDqAIgB0IANwOgAiAHQgA3A5gCIAdCADcDkAIgB0IANwOIAiAHQgA3A4ACIAAgB0GAAmpBwAAQaCAAQQApA6jrQDcDGCAAQQApA6DrQDcDECAAQQApA5jrQDcDCCAAQQApA5DrQDcDACAAQShqQQBBwQD8CwAgAEIBNwMgIAAgB0GAAWpBARAFIABBIDoAaCAIIAcpA5gCNwAYIAggBykDkAI3ABAgCCAHKQOIAjcACCAIIAcpA4ACNwAAIAAgBSAGEGggB0HAAmokAA8LQbTvwABBzQBB3O/AABD5AgALtQUBCX8CQCABKAKkAiICIAEoAogCRg0AIABBAjoAbiAAQYMIOwEAIAEQhQEPCyABKAKMAiIDIAEoApACIgQoAiwRAgAhBSAAIAEpA/ABNwMoIAAgASkD6AE3AyAgACABKQPgATcDGCAAIAEpA9gBNwMQIAAgASkD0AE3AwggACABKQPIATcDACAAIAEpAPMENwA1IAAgASkA+wQ3AD0gACABKQCDBTcARSAAIAEpAIsFNwBNIAAgASkAkwU3AFUgACABKQCbBTcAXSAAIAEpAKMFNwBlIAAgAS0AqwU6AG0gASgCACEGIAEoAgQhByABKAIMIQggASgCECEJIAEtABghCiAAIAU2AjAgACAKOgA0IAAgAS0A5QU6AG4CQCAGRQ0AIAcgBkEBENUDCwJAIAhFDQAgCSAIQQF0QQEQ1QMLIAEoAvgBIQYCQCABKAL8ASIAKAIAIghFDQAgBiAIEQEACwJAIAAoAgQiCEUNACAGIAggACgCCBDVAwsgASgCICEGAkAgASgCJCIAKAIAIghFDQAgBiAIEQEACwJAIAAoAgQiCEUNACAGIAggACgCCBDVAwsgASgCOCEGAkAgASgCPCIAKAIAIghFDQAgBiAIEQEACwJAIAAoAgQiCEUNACAGIAggACgCCBDVAwsCQCAEKAIAIgBFDQAgAyAAEQEACwJAIAQoAgQiAEUNACADIAAgBCgCCBDVAwsgASgCmAIhBAJAIAEoApwCIgAoAgAiBkUNACAEIAYRAQALAkAgACgCBCIGRQ0AIAQgBiAAKAIIENUDCyABKAKEAiEGAkAgAkUNACAGIQADQAJAIAAoAgAiBEUNACAAQQRqKAIAIARBAXRBARDVAwsgAEEMaiEAIAJBf2oiAg0ACwsCQCABKAKAAiIARQ0AIAYgAEEMbEEEENUDCwvrBQECfyMAQeABayIDJAACQAJAAkAgAkGBCEkNACADQgA3A6gBIANCADcDoAEgA0IANwOYASADQgA3A5ABIANCADcDiAEgA0IANwOAASADQgA3A3ggA0IANwNwQcAAIQQgASACQaDswgBCAEEAIANB8ABqQcAAEDpBA0YNAiADIAMpA6gBNwM4IAMgAykDoAE3AzAgAyADKQOYATcDKCADIAMpA5ABNwMgIAMgAykDiAE3AxggAyADKQOAATcDECADIAMpA3g3AwggAyADKQNwNwMAIANBACkCoOxCNwNAIANBACkCqOxCNwNIIANBACkCsOxCNwNQIANBACkCuOxCNwNYIANBwAA6AGggA0EEOgBpIANCADcDYEEMIQIMAQsgA0IANwOoASADQgA3A6ABIANCADcDmAEgA0IANwOQASADQgA3A4gBIANCADcDgAEgA0IANwN4IANCADcDcCADQgA3A9ABIANBADYA1wEgA0EAKQKg7EI3A7ABIANBACkCqOxCNwO4ASADQQApArDsQjcDwAEgA0EAKQK47EI3A8gBIANB8ABqIAEgAhCiASECIAMgAykDsAE3A0AgAyADKQO4ATcDSCADIAMpA8ABNwNQIAMgAykDyAE3A1ggAyACKQMANwMAIAMgAikDCDcDCCADIAIpAxA3AxAgAyACKQMYNwMYIAMgAikDIDcDICADIAIpAyg3AyggAyACKQMwNwMwIAMgAikDODcDOCADLQDaASECIAMtANkBIQEgAyADLQDYASIEOgBoIAMgAykD0AE3A2AgAyACIAFFciICQQJyOgBpIAJBCnIhAgsgAyADKQNYNwOIASADIAMpA1A3A4ABIAMgAykDSDcDeCADIAMpA0A3A3AgA0HwAGogAyAEQgAgAhAPIAAgAykDiAE3ABggACADKQOAATcAECAAIAMpA3g3AAggACADKQNwNwAAIANB4AFqJAAPC0EAQeAAQcAAQcDrwgAQygEAC/IEAgl/AX4jAEEgayIEJAACQAJAIANBB00NACACKAAAQcumjYoDRw0AAkACQCACKAAEIgVFDQAgBUH/gfwHcUEIeCAFQRh4Qf+B/AdxciIFQYGABEkNAQsgAEF/NgIAIABBAzoABAwCC0EAIQYgBEEANgIUIARCgICAgBA3AgwgBUEBIAVBAUsbIQcgAUEQaiEIQQEhCUEIIQoCQAJAAkACQANAAkACQCADIApBBGoiC0kNAAJAIAIgCmooAAAiBUH/gfwHcUEIeCAFQRh4Qf+B/AdxciIFQXBqQeHUA08NACADIAUgC2oiCk8NAgsgAEF/NgIAIABBAzoABAwGCyAAQX82AgAgAEEDOgAEDAULEIoEIAVBARDjAyIMRQ0BIAogC0kNAiAEQRhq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ACAFIARBDHdBj568+ABxIARBFHdB8OHDh39xcnMgB3MgAXM2AgQLtQQBCX8gACAAKAIYIgFBEndBg4aMGHEgAUEad0H8+fNncXIiAiABcyIDIAAoAhwiAUESd0GDhowYcSABQRp3Qfz582dxciIEIAFzIgFBDHdBj568+ABxIAFBFHdB8OHDh39xcnMgBHM2AhwgACAAKAIUIgRBEndBg4aMGHEgBEEad0H8+fNncXIiBSAEcyIEIANBDHdBj568+ABxIANBFHdB8OHDh39xcnMgAnM2AhggACAAKAIQIgNBEndBg4aMGHEgA0Ead0H8+fNncXIiBiADcyIDIARBDHdBj568+ABxIARBFHdB8OHDh39xcnMgBXM2AhQgACAAKAIEIgRBEndBg4aMGHEgBEEad0H8+fNncXIiByAEcyIEIAAoAggiAkESd0GDhowYcSACQRp3Qfz582dxciIFIAJzIgJBDHdBj568+ABxIAJBFHdB8OHDh39xcnMgBXM2AgggACAAKAIAIgVBEndBg4aMGHEgBUEad0H8+fNncXIiCCAFcyIFQQx3QY+evPgAcSAFQRR3QfDhw4d/cXIgCHMgAXM2AgAgACAAKAIMIghBEndBg4aMGHEgCEEad0H8+fNncXIiCSAIcyIIIANBDHdBj568+ABxIANBFHdB8OHDh39xcnMgBnMgAXM2AhAgACACIAhBDHdBj568+ABxIAhBFHdB8OHDh39xcnMgCXMgAXM2AgwgACAFIARBDHdBj568+ABxIARBFHdB8OHDh39xcnMgB3MgAXM2AgQL6QQBBX8jAEGAAWsiAyQAIANBDjYCGCADQfyzwAA2AhQgA0EBrUIghiADQRRqrYQ3A3AgA0EcakGKqcAAIANB8ABqEKYBIAMoAhwhBCADKAIgIQUCQAJAAkAgAiADKAIkIgZJDQAgBSABIAYQ3AJFDQELIABC/////4+AgICAfzcCACAERQ0BIAUgBEEBENUDDAELAkAgBEUNACAFIARBARDVAwsgASAGaiEFIAIgBmsiAiEEAkACQANAIANBCGpBLiAFIAQQsAEgAygCCEEBRw0BAkAgAygCDCIEIAJPDQAgBSAEai0AAEEuRg0DCyAEIAJNDQALCyAAQv////+fgICAgH83AgAMAQsgA0EcaiAFIAQQ0AECQCADKAIcIgZBf0YNACAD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IgggAiACQQpuIglBCmxrQTByOgAAAkAgB0UNACAIQX9qIAlBCnBBMHI6AAAgBUECRg0AIAhBfmogAkHkAG5BCnBBMHI6AAAgBUEDRg0AIAhBfWogAkHoB25BCnBBMHI6AAAgBUEERg0AIAhBfGogAkGQzgBuQTByOgAAIAVBBUYNACAIQXtqQTA6AAAgBUEGRg0AIAhBempBMDoAACAFQQdGDQAgCEF5akEwOgAACyAAIANBCGogBSABQQxqKAIAEQYARQ0BDAMLIABBuLDEACACIAFBDGooAgARBgANAgsgBEEMaiIEIAZHDQALQQAhAgwBC0EBIQILIANBEGokACACC/UEAgZ/AX4jAEHAA2siASQAIAFB0AJqQZiywABBIRA7AkACQAJAIAEoAtACIgJBf0YNACABIAEpANUCNwDFASABIAEpAN0CNwDNASABIAEpAOUCNwDVASABIAEoAOwCNgDcASABIAEtANQCOgDEASABIAI2AsABIAFB0AJqIAFBwAFqEMYCIAFB4AFqIAFB0AJqQbmywABBGhCeAiABKALgASICQX9HDQELIABBfzYCACAAQQA6AAQMAQsgAS0A5AEhAyABQThqQQVqIAFB4AFqQQVqQesA/AoAACABIAM6ADwgASACNgI4IAFBIGogAUE4ahBhAkAgASgCICIDQX9HDQAgAEF/NgIAIABBAToABAJAIAJFDQAgASgCPCACQQEQ1QMLAkAgASgCRCIARQ0AIAEoAkggAEEBdEEBENUDCyABKAJYIQICQCABKAJcIgAoAgAiA0UNACACIAMRAQALIAAoAgQiA0UNASACIAMgACgCCBDVAwwBCyABIAEpACUiBzcDCCABIAEpAC03AxAgASABKAA0NgAXIAEgBz4CqAEgASABKAALNgCrASABIAEpAA83A7ABIAEgASgAFzYCuAEgAS0AJCEEAkAgAkUNACABKAI8IAJBARDVAwsCQCABKAJEIgJFDQAgASgCSCACQQF0QQEQ1QMLIAEoAlghBQJAIAEoAlwiAigCACIGRQ0AIAUgBhEBAAsCQCACKAIEIgZFDQAgBSAGIAIoAggQ1QMLIAAgBDoABCAAIAM2AgAgACABKAKoATYABSAAIAEoAKsBNgAIIAAgASkDsAE3AgwgACABKAK4ATYCFAsgAUHAA2okAAuXBQECfyMAQSBrIgMkAAJAAkACQCAAKAIIIgQgACgCBE8NACAAIARBAWo2AgggAyAAKAIAIARqLQAAOgANDAELIANBBDYCFCADQQxqIAAgA0EUahDkAiADLQAMQQFHDQAgAygCECECDAELAkACQAJAAkACQAJAAkACQAJAAkACQCADLQANQV5qDlQCAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAABQAAAAYAAAAAAAAABwAAAAgACQEACyADQQw2AhQgACADQRRqEPgCIQIMCgsgACABIAIQKyECDAkLAkAgAigCCCIAIAIoAgBHDQAgAhDHAgsgAigCBCAAakEiOgAAIAIgAEEBajYCCAwHCwJAIAIoAggiACACKAIARw0AIAIQxwILIAIoAgQgAGpB3AA6AAAgAiAAQQFqNgIIDAYLAkAgAigCCCIAIAIoAgBHDQAgAhDHAgsgAigCBCAAakEvOgAAIAIgAEEBajYCCAwFCwJAIAIoAggiACACKAIARw0AIAIQxwILIAIoAgQgAGpBCDoAACACIABBAWo2AggMBAsCQCACKAIIIgAgAigCAEcNACACEMcCCyACKAIEIABqQQw6AAAgAiAAQQFqNgIIDAMLAkAgAigCCCIAIAIoAgBHDQAgAhDHAgsgAigCBCAAakEKOgAAIAIgAEEBajYCCAwCCwJAIAIoAggiACACKAIARw0AIAIQxwILIAIoAgQgAGpBDToAACACIABBAWo2AggMAQsCQCACKAIIIgAgAigCAEcNACACEMcCCyACKAIEIABqQQk6AAAgAiAAQQFqNgIIC0EAIQILIANBIGokACACC64EAQZ/IwBBEGsiAyQAAkACQAJAAkACQANAIAEoAgghBCABQQEQYyABKAIIIgUgASgCBCIGRg0BIAUgBk8NAgJAIAEoAgAiByAFai0AACIIQdwARg0AAkAgCEEiRg0AIAEgBUEBajYCCCADQRA2AgQgACABIANBBGoQ5gIMBgsCQAJAIAIoAggiCEUNACAFIARPDQEgBCAFIAZBlPDCABDKAQALIAUgBEkNByAAQQA2AgAgACAFIARrNgIIIAAgByAEajYCBCABIAVBAWo2AggMBgsCQAJAAkAgBSAEayIGIAIoAgAgCGtNDQAgAiAIIAZBAUEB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GCADIAI6ABcgACADQRBqELICCyADQSBqJAALxwMCA38NfiAAIAEoAANBAnZB////H3EgACgCKGqtIgYgACgCFCIDrSIHfiABKAAAQf///x9xIAAoAiRqrSIIIAAoAhgiBK0iCX58IAEoAAZBBHZB////H3EgACgCLGqtIgogADUCECILfnwgASgACUEGdiAAKAIwaq0iDCAAKAIgIgVBBWytIg1+fCAAKAI0QQBBgICACCACG2ogASgADEEIdmqtIg4gACgCHCIBQQVsrSIPfnwgBiALfiAIIAd+fCAKIA1+fCAMIA9+fCAOIARBBWytIhB+fCAGIA1+IAggC358IAogD358IAwgEH58IA4gA0EFbK1+fCIPQhqIQv////8Pg3wiEEIaiEL/////D4N8IhGnQf///x9xNgIsIAAgBiAJfiAIIAGtIhJ+fCAKIAd+fCAMIAt+fCAOIA1+fCARQhqIQv////8Pg3wiDadB////H3E2AjAgACAGIBJ+IAggBa1+fCAKIAl+fCAMIAd+fCAOIAt+fCANQhqIQv////8Pg3wiBqdB////H3E2AjQgACAGQhqIp0EFbCAPp0H///8fcWoiAUH///8fcTYCJCAAIAFBGnYgEKdB////H3FqNgIoC+UDAgF/GH4gATEACCEDIAExAAchBCABMQAJIQUgATEACyEGIAExAAohByABMQAVIQggATEAFCEJIAExABYhCiABMQAYIQsgATEAFyEMIAExABkhDSABMQAbIQ4gATEAGiEPIAExAAYhECABMQAFIREgATEABCESIAExAA8hEyABMQAOIRQgATEADSEVIAExAAwhFiABMQAfIRcgATEAHiEYIAExAB0hGSABMQAcIRogASgAACECIAAgASgAECIBQf///w9xNgIUIAAgAkH///8fcTYCACAAIBlCAoYgGkIGiIQgGEIKhoQgF0IShkKAgPAPg4Q+AiQgACAVQgKGIBZCBoiEIBRCCoaEIBNCEoaEPgIQIAAgEkIGhiACQRp2rYQgEUIOhoQgEEIWhkKAgIAOg4Q+AgQgACAOQgyGIA9CBIaEIA1CBIiEIBpCFIaEp0H///8fcTYCICAAIAtCDYYgDEIFhoQgCkIDiIQgDUIVhoSnQf///w9xNgIcIAAgCEIPhiAJQgeGhCABQRl2rYQgCkIXhoSnQf///x9xNgIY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IgNBAnENACACQQAoAozfREYNAiACQQAoAojfREYNBCACIANBeHEiAxCqASAAIAMgAWoiAUEBcjYCBCAAIAFqIAE2AgAgAEEAKAKI30RHDQFBACABNgKA30QPCyACIANBfnE2AgQgACABQQFyNgIEIAAgAWogATYCAAsCQCABQYACSQ0AIAAgARDAAQ8LAkACQEEAKAL43kQiAkEBIAFBA3Z0IgNxDQBBACACIANyNgL43kQgAUH4AXFB8NzEAGoiASECDAELIAFB+AFxIgFB8NzEAGohAiABQfjcxABqKAIAIQELIAIgADYCCCABIAA2AgwgACACNgIMIAAgATYCCA8LQQAgADYCjN9EQQBBACgChN9EIAFqIgE2AoTfRCAAIAFBAXI2AgQgAEEAKAKI30RHDQBBAEEANgKA30RBAEEANgKI30QLDwtBACAANgKI30RBAEEAKAKA30QgAWoiATYCgN9EIAAgAUEBcjYCBCAAIAFqIAE2AgAL/gMCBn8CfiMAQTBrIgMkACADQgA3AyAgA0IANwMYIANCADcDECADQgA3AwgCQAJAAkACQAJAAkACQAJAIAEpAzgiCVANAANAIANBKGogASADQQhqIAlCICAJQiBUG6cQqAECQAJAIAMtAChB/wFGDQAgAygCLCEEIAMoAighBQwBCyABKQM4IgkgAygCLCIErSIKVA0DIAEgCSAKfTcDOCAFQf8BciEFCwJAAkACQAJAAkAgBUH/AXEOBAgAAgMBCyAFQYD+A3FBgMYARw0HDAMLIARBIUkNB0EAIARBIEHIrsAAEMoBAAsgBC0ACEEjRg0BDAULIAQtAAhBI0cNBCAEKAIAIQYCQCAEQQRqKAIAIgcoAgAiCEUNACAGIAgRAQALAkAgBygCBCIIRQ0AIAYgCCAHKAIIENUDCyAEQQxBBBDVAwsgASkDOCIJUEUNAAsLIAJBCGohBSACKAIIIQEMAwtBpbnAAEHFAEHIucAAEPkCAAsgACAENgIEIAAgBTYCAAwECyACQQhqIQUCQCAEIAIoAgAgAigCCCIBa00NACACIAEgBEEBQQEQlQIgAigCCCEBDAILIAQNAQtBACEEDAELIARFDQAgAigCBCABaiADQQhqIAT8CgAACyAAIAQ2AgQgAEH/AToAACAFIAEgBGo2AgALIANBMGokAAvlAwEHfyMAQTBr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IAJBJGogAigCECACKAIUEP4CNgIEQQEhCQwBCwJAIAFB3QBHDQAgAkEVNgIkIAJBCGogBhDVAiAAIAJBJGogAigCCCACKAIMEP4CNgIEQQEhCQwBCyAAQQE6AAFBACEJCyAAIAk6AAAgAkEwaiQAC+EDAg5/Bn4gAigCJCEDIAEoAiQhBCACKAIgIQUgASgCICEGIAIoAgwhByABKAIMIQggAigCHCEJIAEoAhwhCiACKAIIIQsgASgCCCEMIAIoAgQhDSABKAIEIQ4gAigCACEPIAEoAgAhECAAIAEoAhAgAigCEGtB8P///wNqrSIRQhqIIAEoAhQgAigCFGtB8P///wFqrXwiEkIZiCABKAIYIAIoAhhrQfD///8Daq18IhOnQf///x9xNgIYIAAgECAPa0HQ/f//A2qtIhRCGoggDiANa0Hw////AWqtfCIVQhmIIAwgC2tB8P///wNqrXwiFqdB////H3E2AgggACATQhqIIAogCWtB8P///wFqrXwiE6dB////D3E2AhwgACAWQhqIIAggB2tB8P///wFqrXwiFqdB////D3E2AgwgACATQhmIIAYgBWtB8P///wNqrXwiE6dB////H3E2AiAgACAWQhmIIBFC////H4N8IhFCGoggEkL///8Pg3w+AhQgACARp0H///8fcTYCECAAIBNCGoggBCADa0Hw////AWqtfCIRp0H///8PcTYCJCAAIBFCGYhCE34gFEL///8fg3wiEUIaiCAVQv///w+DfD4CBCAAIBGnQf///x9xNgIAC5kDAQJ/AkACQAJAAkAgAkEHaiIDIAFPDQAgAkEPaiIEIAFPDQIgACAEQQJ0aiAAIANBAnRqKAIANgIAIAJBBmoiAyABTw0AIAJBDmoiBCABTw0CIAAgBEECdGogACADQQJ0aigCADYCACACQQVqIgMgAU8NACACQQ1qIgQgAU8NAiAAIARBAnRqIAAgA0ECdGooAgA2AgAgAkEEaiIDIAFPDQAgAkEMaiIEIAFPDQIgACAEQQJ0aiAAIANBAnRqKAIANgIAIAJBA2oiAyABTw0AIAJBC2oiBCABTw0CIAAgBEECdGogACADQQJ0aigCADYCACACQQJqIgMgAU8NACACQQpqIgQgAU8NAiAAIARBAnRqIAAgA0ECdGooAgA2AgAgAkEBaiIDIAFPDQAgAkEJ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wABqJAAPC0EAIAFBOGogAUE8akGM8MAAQc0AQbTwwAAQgQMAC7YBAQJ/IwBBwABrIgEkACABQgA3AzAgAUIANwMoIAFCADcDICABQgA3AxggAUIANwMQIAFCADcDCCABIABCf0EBQQBB7O/AAEEgIAFBCGpBMBAzIgI2AjggAUEwNgI8AkAgAkEwRw0AIAAgASkDIDcAGCAAIAEpAxg3ABAgACABKQMQNwAIIAAgASkDCDcAACABQcAAaiQADwtBACABQThqIAFBPGpBjPDAAEHNAEG08MAAEIEDAAuwAQEFfyMAQdAAayICJABBACEDAkADQCABLQAAIgRBBHYtAMDsQiEFIANBwABGDQEgAkEIaiADaiIGQQVqIARBD3EtAMDsQjoAACAGQQRqIAU6AAAgAUEBaiEBIANBAmoiA0HAAEcNAAsgAiADNgIIIAAgAkEIakHEAPwKAAAgAkHQAGokAA8LIAIgAzYCCCACIAU2AkxB6ezCAEErIAJBzABqQZTtwgBB0OzCABDMAgALvQEBAX8jAEEQayICJAACQAJAIAApAwBC////////////AINCgICAgICAgPj/AFMNACACQfEArUIghiAArYQ3AwggASgCACABKAIEQcGFwAAgAkEIahB1IQAMAQsgAkEAOgAEIAIgATYCACACQfEArUIghiAArYQ3AwgCQCACQYibxABBwYXAACACQQhqEHUNAAJAIAItAAQNACABQaCbxABBAhC0Aw0BC0EAIQAMAQtBASEACyACQRBqJAAgAAuYAQEBfyMAQRBrIgUkAAJAIAIgAWoiASACTw0AQQBBABCoAwALIAVBBGogACgCACICIAAoAgQgASACQQF0IgIgASACSxsiAkEIQQQgBEEBRhsiASACIAFLGyICIAMgBBCLAgJAIAUoAgRBAUcNACAFKAIIIAUoAgwQqAMACyAFKAIIIQQgACACNgIAIAAgBDYCBCAFQRBqJAALmAEBAX8jAEEQayIFJAACQCACIAFqIgEgAk8NAEEAQQAQqAMACyAFQQRqIAAoAgAiAiAAKAIEIAEgAkEBdCICIAEgAksbIgJBCEEEIARBAUYbIgEgAiABSxsiAiADIAQQjQICQCAFKAIEQQFHDQAgBSgCCCAFKAIMEKgDAAsgBSgCCCEEIAAgAjYCACAAIAQ2AgQgBUEQaiQAC60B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QQEQ1QMLC5ABAQN/IwBBEGsiAyQAIANBBGogASACEPABAkAgAkUNACABIAJBARDVAwsgAygCCCEBAkACQCADKAIEIgQgAygCDCICSw0AIAEhBQwBCwJAIAINAEEBIQUgASAEQQEQ1QMMAQsgASAEQQEgAhC7AyIFDQBBASACEKgDAAsgACACNgIEIAAgBTYCACADQRBqJAALlQEBAX8jAEEQayICJAAgAkEEaiABEJQBAkACQCACLQAEQQFHDQAgACACKAIINgIEIABBfjYCAAwBCwJAIAItAAUNACAAQX82AgAMAQsgAkEEaiABKAIAEJgBAkAgAigCBEF/Rw0AIAAgAigCCDYCBCAAQX42AgAMAQsgACACKAIMNgIIIAAgAikCBDcCAAsgAkEQaiQAC7MBAAJAAkACQAJAAkACQAJAAkACQAJAIAAtAAAOCgABAgMEBQYHCAkACyABQbC1wABBGBC0Aw8LIAFByLXAAEEWELQDDwsgAUHetcAAQR8QtAMPCyABQf21wABBFxC0Aw8LIAFBlLbAAEEcELQDDwsgAUGwtsAAQRIQtAMPCyABQcK2wABBFRC0Aw8LIAFB17bAAEEUELQDDwsgAUHrtsAAQRIQtAMPCyABQf22wABBLBC0Awt/AgF/AX4jAEEgayICJAACQAJAIAAoAgAiACgCDA0AIAAgARDDASEADAELIAJBA61CIIYiAyAAQRBqrYQ3AxggAiADIABBDGqthDcDECACQekArUIghiAArYQ3AwggASgCACABKAIEQY6BwAAgAkEIahB1IQALIAJBIGokACAAC4cBAAJAAkAgA0EATg0AQQEhAUEEIQJBACEDDAELAkACQAJAAkAgAUUNACACIAFBASADELsDIQEMAQsCQCADDQBBASEBDAILEIoEIANBARDiAyEBCyABDQBBASEBIABBATYCBAwBCyAAIAE2AgRBACEBC0EIIQILIAAgAmogAzYCACAAIAE2AgALbgEGfiAAIANC/////w+DIgUgAUL/////D4MiBn4iByADQiCIIgggBn4iBiAFIAFCIIgiCX58IgVCIIZ8Igo3AwAgACAIIAl+IAUgBlStQiCGIAVCIIiEfCAKIAdUrXwgBCABfiADIAJ+fHw3AwgLjAEBBH8CQAJAAkAgACgCAA4CAAECCyAAKAIIIgFFDQEgACgCBCAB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ACAAQX9qIQAgA0EEdiIDDQALIAFBAUG21sQAQQIgAkEIaiAAakEIakEAIABrEFshACACQRBqJAAgAAtrAQJ/IwBBEGsiAiQAIAAoAgAhA0EAIQADQCACQQhqIABqQQdqIANBD3EtALjWRDoAACAAQX9qIQAgA0EEdiIDDQALIAFBAUG21sQAQQIgAkEIaiAAakEIakEAIABrEFshACACQRBqJAAgAAttAQJ/IwBBEGsiAiQAIAAoAgghAyAAKAIEIQAgAkEEaiABEJQDAkAgA0UNAANAIAIgADYCDCACQQRqIAJBDGpB7K3AABDlARogAEEBaiEAIANBf2oiAw0ACwsgAkEEahCMAyEAIAJBEGokACAAC20BAn8jAEEQayICJAAgACgCCCEDIAAoAgQhACACQQRqIAEQlAMCQCADRQ0AA0AgAiAANgIMIAJBBGogAkEMakGg5MIAEOUBGiAAQQFqIQAgA0F/aiIDDQALCyACQQRqEIwDIQAgAkEQaiQAIAALbQEBfyMAQTBrIgMkACADIAI2AgwgAyABNgIIIAMgACkDCDcDGCADIAApAwA3AxAgA0HnAK1CIIYgA0EIaq2ENwMoIANB6ACtQiCGIANBEGqthDcDIEHVg8AAIANBIGoQpQIhACADQTBqJAAgAAttAQF/IwBBMGsiAyQAIAMgAjYCDCADIAE2AgggAyAAKQMINwMYIAMgACkDADcDECADQecArUIghiADQQhqrYQ3AyggA0HoAK1CIIYgA0EQaq2ENwMgQbaDwAAgA0EgahClAiEAIANBMGokACAAC20BA38jAEEQayIBJAAgAUEEaiAAKAIAIgIgACgCBCACQQF0IgJBBCACQQRLGyICQQRBFBCLAgJAIAEoAgRBAUcNACABKAIIIAEoAgwQqAMACyABKAIIIQMgACACNgIAIAAgAzYCBCABQRBqJAALbQEDfyMAQRBrIgEkACABQQRqIAAoAgAiAiAAKAIEIAJBAXQiAkEEIAJBBEsbIgJBAUECEIwCAkAgASgCBEEBRw0AIAEoAgggASgCDBCoAwALIAEoAgghAyAAIAI2AgAgACADNgIEIAFBEGokAAt/AwF/AX4BfCMAQRBrIgMkAAJAAkACQAJAIAAoAgAOAwABAgALIAArAwghBSADQQM6AAAgAyAFOQMIDAILIAApAwghBCADQQE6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AUcNACABQYCAgIB4IANrSw0AIAAgASADIAIQuwMiA0UNACADDwsACz8AIABBACkDqOtANwMYIABBACkDoOtANwMQIABBACkDmOtANwMIIABBACkDkOtANwMAIABBIGpBAEHJAPwLAAs5AQF/QQEhAQJAIAAtAAQNACAAKAIAIgEoAgBBt6nEAEEBIAEoAgQoAgwRBgAhAQsgACABOgAEIAELMQEBfwJAIAEoAgAiAkUNACAAIAIRAQALAkAgASgCBCICRQ0AIAAgAiABKAIIENUDCwssAQF/IABBGGogACAALQBuQQFxIgEbKAIAIABBHEEEIAEbaigCACgCHBEBAAssAQF/IAAgAEEYaiAALQBuQQFxIgEbKAIAIABBBEEcIAEbaigCACgCHBEBAAsxAQF/AkAgASgCACICRQ0AIAAgAhEBAAsCQCABKAIEIgJFDQAgACACIAEoAggQ1QMLCzQAIAEgAhABQQAoAqTbRCECQQAoAqjbRCEBQQBCADcCpNtEIAAgATYCBCAAIAJBAUY2AgALLQIBfwF+IwBBEGsiASQAIAApAgAhAiABIAA2AgwgASACNwIEIAFBBGoQhAQACywAIAEgAS0AAEH4AXE6AAAgASABLQAfQT9xQcAAcjoAHyAAQZD0wAAgARBWCzIBAX8gASgCAEHHs8QAQQEgASgCBCgCDBEGACECIABBADoABSAAIAI6AAQgACABNgIACyoAIAAgASkAGDcAGCAAIAEpABA3ABAgACABKQAINwAIIAAgASkAADcAAAskAQF/IwBBEGsiAiQAIAIgATYCDCACIAA2AgggAkEIahCDBAALIwBBAEECIAEbEKICIQEgAEIANwMIIABCADcDACAAIAE2AhALKAAgASgCACAALQAAQQJ0IgAoAszYRCAAKAKk10QgASgCBCgCDBEGAAsjAAJAIAAtAAANACABQcjWxABBBRBnDwsgAUHN1sQAQQQQZwscACAAKAIAIgBBBGooAgAgAEEIaigCACABEPUDCxwAIAAgAUEuRiAALQAEcjoABCAAKAIAIAEQtwMLHwEBfwJAIAAoAgAiAUEBSA0AIAAoAgQgAUEBENUDCwsfACAAKAIAIAAoAgRBACgCzNtEIgBB9QAgABsRAwAACx0BAX8CQCAAKAIAIgFFDQAgACgCBCABQQEQ1QMLCx0BAX8CQCAAKAIAIgFFDQAgACgCBCABQQEQ1QMLCx0BAX8CQCAAKAIAIgFFDQAgACgCBCABQQEQ1QMLCx0BAX8CQCAAKAIAIgFFDQAgACgCBCABQQEQ1QMLCx0BAX8CQCAAKAIAIgFFDQAgACgCBCABQQEQ1QMLCx0BAX8CQCAAKAIAIgFFDQAgACgCBCABQQEQ1QMLCxgAAkAgAEF/akF+Tw0AIAEgAEEBENUDCwsdAQF/AkAgACgCACIBRQ0AIAAoAgQgAUEBENUDCwsYAAJAIAFBCUkNACABIAAQoAEPCyAAEBALHQEBfwJAIAAoAgAiAUUNACAAKAIEIAFBARDVAwsLFgACQCAARQ0AIAAgARDyAwALENsDAAsSACAAIAFBAXRBAXIgAhD5AgALGAAgASgCACABKAIEIAAoAgAgACgCBBB1CxkAIAEoAgBBnLrAAEEZIAEoAgQoAgwRBgALGgAgAEEAKQKAvEA3AgggAEEAKQL4u0A3AgALGgAgAEEAKQKQvEA3AgggAEEAKQKIvEA3AgALEwAgAEEgNgIEIAAgAUEgajYCAAsWACAAIAEpAhg3AAggACABKQIQNwAACxUBAX8jAEEQayIBIAA6AA8gAS0ADwsTAAJAIAFFDQAgACABIAIQ1QMLCxoAIABBACkCjJ5ENwIIIABBACkChJ5ENwIACxoAIABBACkC/J1ENwIIIABBACkC9J1ENwIACxYAIAAoAgAgASACIAAoAgQoAgwRBgALDwAgACABIAIgAyAEEDcACxQAIAAoAgAgASAAKAIEKAIMEQQACxQAIAAoAgAgASAAKAIEKAIQEQQACxEAIAAoAgAgACgCBCABEPUDCxEAIAAoAgAgACgCBCABENcDCxEAIAAoAgQgACgCCCABEPUDCw0AIAAgASACIAMQRg8LEwAgAEEoNgIEIABB0LvAADYCAAsTACAAQSg2AgQgAEHQu8AANgIACxMAIABBBTYCBCAAQcDpwAA2AgALEAAgAEEgNgIEIAAgATYCAAsTACAAQQY2AgQgAEGu6MAANgIACxMAIABBCjYCBCAAQaTowAA2AgALEwAgAEEGNgIEIABBxOjAADYCAAsTACAAQQY2AgQgAEHK6MAANgIACxMAIABBBzYCBCAAQdfowAA2AgALEwAgAEEHNgIEIABB0OjAADYCAAsTACAAQfDswAA2AgQgAEEBNgIACxEAIAAoAgAgACgCBCABEPUDCxQAQQAgADYCqNtEQQBBATYCpNtECxEAIAAoAgAgACgCBCABEPUDCxEAIAAoAgAgACgCBCABENcDCxEAIAAoAgAgACgCBCABEPUDCxAAIAAoAgAgACgCBCABEEQLEQAgASAAKAIAIAAoAgQQtAMLEwAgAEHUn8QANgIEIAAgATYCAAsRACABIAAoAgAgACgCBBC0AwsRACAAKAIEIAAoAgggARD1AwsQACAAKAIEIAAoAgggARBECxEAIAAoAgQgACgCCCABEPUDCxAAIAEgACgCACAAKAIEEGcLDwAgAEGouMAAIAEgAhB1CwwAIAAgASACEMsCDwsQACAAIAFBAUHIusAAEPQCCw4AIAAgAiABKAIMEQQACw8AIABBiJvEACABIAIQdQsLACAAIAEQiQQaAAsPACAAQaSdxAAgASACEHULEgBBrKDEAEEjQcCgxAAQ+QIACw8AIABB0KDEACABIAIQdQsPAEHIscQAQSsgABCpAwALDwBBvMHEAEEzIAAQ+QIACw8AIABBoLDEACABIAIQdQsLACAAIwBqJAAjAAsOACABQZi5wABBBRC0AwsKACAAIAEQpgMPCwoAIAAgARDfAg8LDgAgAUGYusAAQQQQtAMLCgAgACABQQEQGQsOACABQfjqwABBERC0AwsLACAAIAFBABCIAQsOACABQdPnwgBBEhC0AwsOACABQeXnwgBBExC0AwsKACAAIAEQgQQACw0AQYXqwgBBGxDqAwALDgBBoOrCAEHPABDqAwALDgAgAUHzmsQAQQMQtAMLDgAgAUH2msQAQQkQtAMLDgAgAUH/msQAQQgQtAMLCgAgASAAEJYDAAsMACAAIAEpAgA3AwALCgAgASAAEPADAAsOACABQeChxABBBRC0AwsNACABQfTWxABBGBBnCwoAIAIgACABEGcLDgAgAUGQ28QAQQsQtAMLCQAgACABEO4DCwkAIAAgARDvAwsJACAAIAEQ6AMLCQAgACABEOkDCwkAIAAgARDtAwsJACAAQSgQ1gMLCQAgAEEANgIACwkAIABBADYCAAsIACAAIAEQagsIACAALQAAGgsIACAAIAEQAgsIACAAIAEQAwsIACAAEJ0DAAsIACAAELcCAAsLAEEAQQE6AKTfRAsJACAAQQA2AgALBgAgABBXCwcAIAAQgQELBgAQkQQACwMADwsEAEEgCwQAQSALBQBBwAALBQBBwAALBQBBgAELBQBBgAELAwAACwIACwIACwIACwu22wQCAEGAgMAAC5vbBMABOsABLsAAFnNsaWNlIGluZGV4IHN0YXJ0cyBhdCDADSBidXQgZW5kcyBhdCDAABVieXRlIHJhbmdlIHN0YXJ0cyBhdCDADSBidXQgZW5kcyBhdCDAACBpbmRleCBvdXQgb2YgYm91bmRzOiB0aGUgbGVuIGlzIMASIGJ1dCB0aGUgaW5kZXggaXMgwADACSBhdCBsaW5lIMAIIGNvbHVtbiDAABFzdGFydCBieXRlIGluZGV4IMAnIGlzIG91dCBvZiBib3VuZHMgZm9yIHN0cmluZyBvZiBsZW5ndGggwAAPZW5kIGJ5dGUgaW5kZXggwCcgaXMgb3V0IG9mIGJvdW5kcyBmb3Igc3RyaW5nIG9mIGxlbmd0aCDAABJyYW5nZSBzdGFydCBpbmRleCDAIiBvdXQgb2YgcmFuZ2UgZm9yIHNsaWNlIG9mIGxlbmd0aCDAABByYW5nZSBlbmQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAAHc3RyaW5nIMAAD2ludmFsaWQgbGVuZ3RoIMALLCBleHBlY3RlZCDAAA9pbnZhbGlkIHZhbHVlOiDACywgZXhwZWN0ZWQgwAAOaW52YWxpZCB0eXBlOiDACywgZXhwZWN0ZWQgwAAQYXNzZXJ0aW9uIGBsZWZ0IMAXIHJpZ2h0YCBmYWlsZWQKICBsZWZ0OiDACQogcmlnaHQ6IMAAEGFzc2VydGlvbiBgbGVmdCDAECByaWdodGAgZmFpbGVkOiDACQogIGxlZnQ6IMAJCiByaWdodDogwAAPQ2FwYWNpdHlFcnJvcjogwAAqaW50ZXJuYWwgZXJyb3I6IGVudGVyZWQgdW5yZWFjaGFibGUgY29kZTogwAAWc2VyaWFsaXphdGlvbiBmYWlsZWQ6IMAAwAI6IMAAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2YvcmluZy0wLjE3LjE0L3NyYy9hcml0aG1ldGljL21vbnRnb21lcnkucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2YvYmFzZTY0LTAuMjIuMS9zcmMvZW5naW5lL2dlbmVyYWxfcHVycG9zZS9kZWNvZGVfc3VmZml4LnJzAC9ydXN0Yy84YmFiMjZmNGY2OGUwZTI2ZjBiYjc5NjBiZTMzNGQ1YjUyMGVhNDUyL2xpYnJhcnkvY29yZS9zcmMvc2xpY2UvaW5kZXgucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZ3Jpc3UucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9hbGxvYy9zcmMvZm10LnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL3Nub3ctMC4xMC4wL3NyYy9yZXNvbHZlcnMvZGVmYXVsdC5ycwAvcnVzdGMvOGJhYjI2ZjRmNjhlMGUyNmYwYmI3OTYwYmUzMzRkNWI1MjBlYTQ1Mi9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZGl5X2Zsb2F0LnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL3Nub3ctMC4xMC4wL3NyYy9wYXJhbXMvcGF0dGVybnMucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2Yvc25vdy0wLjEwLjAvc3JjL3R5cGVzLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL2N1cnZlMjU1MTktZGFsZWstNC4xLjMvc3JjL2Vkd2FyZHMucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9zdGQvc3JjL3N5cy9zeW5jL3J3bG9jay9ub190aHJlYWRzLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL3NlcmRlX2pzb24tMS4wLjE1MS9zcmMvZXJyb3IucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9jb3JlL3NyYy9zbGljZS9tZW1jaHIucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2YvbWluaXpfb3hpZGUtMC44Ljkvc3JjL2luZmxhdGUvb3V0cHV0X2J1ZmZlci5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9zbm93LTAuMTAuMC9zcmMvYnVpbGRlci5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9mbGF0ZTItMS4xLjkvc3JjL2J1ZnJlYWRlci5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9jdXJ2ZTI1NTE5LWRhbGVrLTQuMS4zL3NyYy9zY2FsYXIucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2YvZmxhdGUyLTEuMS45L3NyYy96aW8ucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9jb3JlL3NyYy9zdHIvcGF0dGVybi5ycwAvcnVzdGMvOGJhYjI2ZjRmNjhlMGUyNmYwYmI3OTYwYmUzMzRkNWI1MjBlYTQ1Mi9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9zdHJhdGVneS9kcmFnb24ucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2JpZ251bS5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9taW5pel9veGlkZS0wLjguOS9zcmMvaW5mbGF0ZS9zdHJlYW0ucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2YvbWluaXpfb3hpZGUtMC44Ljkvc3JjL2RlZmxhdGUvc3RyZWFtLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL2NpcGhlci0wLjQuNC9zcmMvc3RyZWFtLnJzAC9ydXN0Yy84YmFiMjZmNGY2OGUwZTI2ZjBiYjc5NjBiZTMzNGQ1YjUyMGVhNDUyL2xpYnJhcnkvYWxsb2Mvc3JjL3N0cmluZy5ycwAvcnVzdGMvOGJhYjI2ZjRmNjhlMGUyNmYwYmI3OTYwYmUzMzRkNWI1MjBlYTQ1Mi9saWJyYXJ5L2NvcmUvc3JjL2lvL2JvcnJvd2VkX2J1Zi5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi93YXNtLWJpbmRnZW4tMC4yLjEyNi9zcmMvZXh0ZXJucmVmLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL3Nub3ctMC4xMC4wL3NyYy9oYW5kc2hha2VzdGF0ZS5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9zbm93LTAuMTAuMC9zcmMvc3ltbWV0cmljc3RhdGUucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2YvbWluaXpfb3hpZGUtMC44Ljkvc3JjL2luZmxhdGUvY29yZS5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9taW5pel9veGlkZS0wLjguOS9zcmMvZGVmbGF0ZS9jb3JlLnJzAC9ydXN0Yy84YmFiMjZmNGY2OGUwZTI2ZjBiYjc5NjBiZTMzNGQ1YjUyMGVhNDUyL2xpYnJhcnkvY29yZS9zcmMvdW5pY29kZS9wcmludGFibGUucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2YvYmFzZTY0LTAuMjIuMS9zcmMvZW5naW5lL2dlbmVyYWxfcHVycG9zZS9kZWNvZGUucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2Yvc2VyZGVfanNvbi0xLjAuMTUxL3NyYy9kZS5ycwAvcnVzdGMvOGJhYjI2ZjRmNjhlMGUyNmYwYmI3OTYwYmUzMzRkNWI1MjBlYTQ1Mi9saWJyYXJ5L2NvcmUvc3JjL2ZtdC9tb2QucnMAL3J1c3RjLzhiYWIyNmY0ZjY4ZTBlMjZmMGJiNzk2MGJlMzM0ZDViNTIwZWE0NTIvbGlicmFyeS9zdGQvc3JjL2lvL21vZC5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9iYXNlNjQtMC4yMi4xL3NyYy9lbmdpbmUvZ2VuZXJhbF9wdXJwb3NlL21vZC5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9iYXNlNjQtMC4yMi4xL3NyYy9lbmdpbmUvbW9kLnJzAC9ydXN0Yy84YmFiMjZmNGY2OGUwZTI2ZjBiYjc5NjBiZTMzNGQ1YjUyMGVhNDUyL2xpYnJhcnkvYWxsb2Mvc3JjL3Jhd192ZWMvbW9kLnJzAC9ydXN0Yy84YmFiMjZmNGY2OGUwZTI2ZjBiYjc5NjBiZTMzNGQ1YjUyMGVhNDUyL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9mbHQyZGVjL21vZC5ycwAvaG9tZS9ydW5uZXIvLmNhcmdvL3JlZ2lzdHJ5L3NyYy9pbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zi9taW5pel9veGlkZS0wLjguOS9zcmMvZGVmbGF0ZS9zdG9yZWQucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2Yvc2VyZGVfanNvbi0xLjAuMTUxL3NyYy9yZWFkLnJzAC9ydXN0L2RlcHMvZGxtYWxsb2MtMC4yLjEzL3NyYy9kbG1hbGxvYy5ycwBjcnlwdG8tY29yZS9zcmMvbGliLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL2l0b2EtMS4wLjE4L3NyYy9saWIucnMAL2hvbWUvcnVubmVyLy5jYXJnby9yZWdpc3RyeS9zcmMvaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2YvYmxha2UyLTAuMTAuNi9zcmMvbGliLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL2JsYWtlMy0xLjguNS9zcmMvbGliLnJzAC9ob21lL3J1bm5lci8uY2FyZ28vcmVnaXN0cnkvc3JjL2luZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmL2Flcy0wLjguNC9zcmMvc29mdC9maXhzbGljZTMyLnJzABBmbG9hdGluZyBwb2ludCBgwAFgAAtjaGFyYWN0ZXIgYMABYAAJaW50ZWdlciBgwAFgAAlib29sZWFuIGDAAWAAD21pc3NpbmcgZmllbGQgYMABYAARZHVwbGljYXRlIGZpZWxkIGDAAWAAwAE6ABFzdGFydCBieXRlIGluZGV4IMAmIGlzIG5vdCBhIGNoYXIgYm91bmRhcnk7IGl0IGlzIGluc2lkZSDACCAoYnl0ZXMgwAsgb2Ygc3RyaW5nKQAPZW5kIGJ5dGUgaW5kZXggwCYgaXMgbm90IGEgY2hhciBib3VuZGFyeTsgaXQgaXMgaW5zaWRlIMAIIChieXRlcyDACyBvZiBzdHJpbmcpACZjb3B5X2Zyb21fc2xpY2U6IHNvdXJjZSBzbGljZSBsZW5ndGggKMArKSBkb2VzIG5vdCBtYXRjaCBkZXN0aW5hdGlvbiBzbGljZSBsZW5ndGggKMABKQDACyAob3MgZXJyb3IgwAEpAAAAAkFCQ0RFRkdISUpLTE1OT1BRUlNUVVZXWFlaYWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXowMTIzNDU2Nzg5LV////////////////////////////////////////////////////////////8+//80NTY3ODk6Ozw9/////////wABAgMEBQYHCAkKCwwNDg8QERITFBUWFxgZ/////z//GhscHR4fICEiIyQlJicoKSorLC0uLzAxMjP/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AAAAAAAAAAABAAAABQAAAAAAAAAEAAAABAAAAAYAAABjb3JydXB0IGRlZmxhdGUgc3RyZWFtYXNzZXJ0aW9uIGZhaWxlZDogbiA8PSBpbml0X3VuZmlsbGVkAAAQDBAAUwAAABYBAAAJAAAA2g8QAEkAAACxAQAAMQAAAFZlYyBpcyBzaXplZCBjb25zZXJ2YXRpdmVseQBYFxAAGwAAAJYQEABhAAAAAQEAABkAAAAHAAAAFAAAAAQAAAAIAAAASW52YWxpZCBVVEY4lhAQAGEAAAB/AAAAJAAAAHByb3RlY3RwdWxscHVzaGJ1bmRsZV92ZXJzaW9ucHJvdG9jb2xfbWlucHJvdG9jb2xfbWF4c2VydmVyX3B1YmxpY19rZXljbGllbnRfcHJpdmF0ZV9rZXljbGllbnRfcHVibGljX2tleWRldmljZV9pZGRldmljZV9uYW1lcmVwb19pZHBlcm1pc3Npb25zb2Zmc2V0bGVuZ3RoaGFzaHN0cnVjdCBQZXJtaXNzaW9ucyB3aXRoIDMgZWxlbWVudHMAAABXGBAAIgAAAAAAAAAIAAAABAAAAAkAAABzdHJ1Y3QgQ2xpZW50QnVuZGxlIHdpdGggMTAgZWxlbWVudHOUGBAAJAAAAAAAAAAAAAAAAQAAAAoAAAAAAAAAAAAAAAEAAAALAAAAAAAAAAAAAAABAAAADAAAAAAAAAAAAAAAAQAAAA0AAABmYWxzZQAAAJcSEAAWAAAARAEAACEAAABOb2lzZV9JS18yNTUxOV9DaGFDaGFQb2x5X0JMQUtFMnNLbm93bGVkZ2UgU3luYyBwcm90b2NvbCB2MQAyCRAAWQAAAM0AAAAZAAAAlxIQABYAAADjAAAAKQAAADIJEABZAAAA9wAAACcAAABpbnRlcm5hbCBlcnJvcjogZW50ZXJlZCB1bnJlYWNoYWJsZSBjb2RlLw8QAF4AAACiBAAAIgAAAC8PEABeAAAAmAQAACYAAABoYW5kc2hha2UgdW5hdmFpbGFibGVoYW5kc2hha2UgYWxyZWFkeSBjb21wbGV0ZWRLU1lOQy1DTElFTlQtMWNsaWVudCBwdWJsaWMga2V5IGRvZXMgbm90IG1hdGNoIHByaXZhdGUga2V5dHJhbnNwb3J0IHVuYXZhaWxhYmxlW3JlZGFjdGVkXQAAAKsDEABPAAAA/AMAADMAAAAOAAAADAAAAAQAAAAPAAAAAAAAAAQAAAAEAAAAEAAAAEZyb21VdGY4RXJyb3JieXRlc2Vycm9yAGsIEABfAAAAYgAAABUAAABpbnZhbGlkIE5vaXNlIHBhcmFtZXRlcnNOb2lzZSBvcGVyYXRpb24gZmFpbGVkaGFuZHNoYWtlIGlzIGluIHRoZSB3cm9uZyBzdGF0ZWludmFsaWQgZW5jcnlwdGVkIGZyYW1lZW5jcnlwdGVkIGZyYW1lIGlzIHRvbyBsYXJnZWludmFsaWQga2V5IGxlbmd0aGludmFsaWQgY2xpZW50IGJ1bmRsZXNlcmlhbGl6YXRpb24gZmFpbGVkY29tcHJlc3Npb24gZmFpbGVkZGVjb21wcmVzc2VkIGRhdGEgZXhjZWVkcyB0aGUgcGVybWl0dGVkIHNpemVhdHRlbXB0ZWQgdG8gdGFrZSBvd25lcnNoaXAgb2YgUnVzdCB2YWx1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Dw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREQECAwQFBgcICQkKCgsLDAwNDQ0NDg4ODg8PDw8QEBAQERERERERERESEhISEhISEhMTExMTExMTFBQUFBQUFBQVFRUVFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFhYWFhcXFxcXFxcXFxcXFxcXFxcYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHB38DRAAZwAAABYIAAAiAAAA/A0QAGcAAADDBwAALQAAAPwNEABnAAAAvgcAAEgAAAD8DRAAZwAAAOwIAABIAAAA/A0QAGcAAAAVBwAAHgAAAGFzc2VydGlvbiBmYWlsZWQ6IGxvb2thaGVhZF9zaXplID49IGxlbl90b19tb3ZlAPwNEABnAAAAgwcAAAkAAAD8DRAAZwAAAD8HAAAuAAAA/A0QAGcAAAACBwAAHgAAAAAAAAABAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAAAAAAAAAAAAABAQEBAQEBAQICAgICAgICAgICAgICAgIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAPwNEABnAAAA9wUAABcAAAAAAAgICQkJCQoKCgoKCgoKCwsLCwsLCwsLCwsLCwsLCwwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQAAAAABAQEBAgICAgICAgIDAwMDAwMDAwMDAwMDAwMDBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcH/A0QAGcAAAB2CAAAMAAAAPwNEABnAAAAdQgAABcAAAAAAAEABgAgABAAIACAAAABAAIAA9wFAAChERAAaQAAADwAAAAeAAAAoREQAGkAAABfAAAACQAAAKEREABpAAAAKgAAAB4AAAD9ChAAaQAAAD0AAAAhAAAA/QoQAGkAAAA8AAAAGwAAAJQNEABnAAAAawYAABoAAACUDRAAZwAAAGsGAAA2AAAAlA0QAGcAAABeBgAAKAAAAJQNEABnAAAAcwcAAD4AAAAAAAAAAAAAAAEBAQECAgICAwMDAwQEBAQFBQUFAAAAAAMABAAFAAYABwAIAAkACgALAA0ADwARABMAFwAbAB8AIwArADMAOwBDAFMAYwBzAIMAowDDAOMAAgEAAgACAAKUDRAAZwAAANkHAABNAAAAlA0QAGcAAAARAgAAKAAAAJQNEABnAAAAIgQAABQAAACUDRAAZwAAACMEAAASAAAAYXNzZXJ0aW9uIGZhaWxlZDogb3V0X3BvcyArIDMgPCBvdXRfc2xpY2UubGVuKCkAlA0QAGcAAAA2BAAADQAAAGFzc2VydGlvbiBmYWlsZWQ6IChzb3VyY2VfcG9zICsgMykgJiBvdXRfYnVmX3NpemVfbWFzayA8IG91dF9zbGljZS5sZW4oKZQNEABnAAAANwQAAA0AAACUDRAAZwAAADkEAAAiAAAAlA0QAGcAAAA6BAAAJgAAAJQNEABnAAAAOgQAAA0AAACUDRAAZwAAADsEAAAmAAAAlA0QAGcAAAA7BAAADQAAAJQNEABnAAAARAQAACMAAACUDRAAZwAAAEQEAAAOAAAAYXNzZXJ0aW9uIGZhaWxlZDogb3V0X3BvcyArIDEgPCBvdXRfc2xpY2UubGVuKCkAlA0QAGcAAABGBAAADQAAAGFzc2VydGlvbiBmYWlsZWQ6IChzb3VyY2VfcG9zICsgMSkgJiBvdXRfYnVmX3NpemVfbWFzayA8IG91dF9zbGljZS5sZW4oKZQNEABnAAAARwQAAA0AAACUDRAAZwAAAEgEAAAiAAAAlA0QAGcAAABIBAAADQAAAGFzc2VydGlvbiBmYWlsZWQ6IG91dF9wb3MgKyAyIDwgb3V0X3NsaWNlLmxlbigpAJQNEABnAAAATAQAAA0AAABhc3NlcnRpb24gZmFpbGVkOiAoc291cmNlX3BvcyArIDIpICYgb3V0X2J1Zl9zaXplX21hc2sgPCBvdXRfc2xpY2UubGVuKCmUDRAAZwAAAE0EAAANAAAAlA0QAGcAAABOBAAAIgAAAJQNEABnAAAATgQAAA0AAACUDRAAZwAAAE8EAAAmAAAAlA0QAGcAAABPBAAADQAAAJQNEABnAAAALAQAABcAAACTChAAaQAAAEIBAAAcAAAAkwoQAGkAAAB2AQAAMAAAAKsDEABPAAAA+AMAADQAAACrAxAATwAAAAcEAAA3AAAAAAAAgABAAMAAIACgAGAA4AAQAJAAUADQADAAsABwAPAACACIAEgAyAAoAKgAaADoABgAmABYANgAOAC4AHgA+AAEAIQARADEACQApABkAOQAFACUAFQA1AA0ALQAdAD0AAwAjABMAMwALACsAGwA7AAcAJwAXADcADwAvAB8APwAAgCCAEIAwgAiAKIAYgDiABIAkgBSANIAMgCyAHIA8gAKAIoASgDKACoAqgBqAOoAGgCaAFoA2gA6ALoAegD6AAYAhgBGAMYAJgCmAGYA5gAWAJYAVgDWADYAtgB2APYADgCOAE4AzgAuAK4AbgDuAB4AngBeAN4APgC+AH4A/gABAIEAQQDBACEAoQBhAOEAEQCRAFEA0QAxALEAcQDxAAkAiQBJAMkAKQCpAGkA6QAZAJkAWQDZADkAuQB5APkABQCFAEUAxQAlAKUAZQDlABUAlQBVANUANQC1AHUA9QANAI0ATQDNAC0ArQBtAO0AHQCdAF0A3QA9AL0AfQD9AAMAgwBDAMMAIwCjAGMA4wATAJMAUwDTADMAswBzAPMACwCLAEsAywArAKsAawDrABsAmwBbANsAOwC7AHsA+wAHAIcARwDHACcApwBnAOcAFwCXAFcA1wA3ALcAdwD3AA8AjwBPAM8ALwCvAG8A7wAfAJ8AXwDfAD8AvwB/AP+AAICAgECAwIAggKCAYIDggBCAkIBQgNCAMICwgHCA8IAIgIiASIDIgCiAqIBogOiAGICYgFiA2IA4gLiAeID4gASAhIBEgMSAJICkgGSA5IAUgJSAVIDUgDSAtIB0gPSADICMgEyAzIAsgKyAbIDsgByAnIBcgNyAPIC8gHyA/IACgIKAQoDCgCKAooBigOKAEoCSgFKA0oAygLKAcoDygAqAioBKgMqAKoCqgGqA6oAagJqAWoDagDqAuoB6gPqABoCGgEaAxoAmgKaAZoDmgBaAloBWgNaANoC2gHaA9oAOgI6AToDOgC6AroBugO6AHoCegF6A3oA+gL6AfoD+gAGAgYBBgMGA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////Pv//NDU2Nzg5Ojs8Pf////////8AAQIDBAUGBwgJCgsMDQ4PEBESExQVFhcYGf////8//xobHB0eHyAhIiMkJSYnKCkqKywtLi8wMTIz/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////3N0cnVjdCBQZXJtaXNzaW9uc3N0cnVjdCBDbGllbnRCdW5kbGVfAAAADAAAAAQAAABgAAAAAAAAAAQAAAAEAAAAYQAAAEZyb21VdGY4RXJyb3JieXRlc2Vycm9yaW52YWxpZCBidW5kbGUgcHJlZml4aW52YWxpZCBidW5kbGUgZW5jb2RpbmdidW5kbGUgY2hlY2tzdW0gbWlzbWF0Y2hpbnZhbGlkIGZyYW1lZnJhbWUgaXMgdG9vIGxhcmdldW5zdXBwb3J0ZWQgcHJvdG9jb2wgdmVyc2lvbmludmFsaWQgaWRlbnRpZmllcgAAAAAEAAAABAAAAGIAAAAAAAAABAAAAAQAAABjAAAAVXRmOEVycm9ydmFsaWRfdXBfdG9lcnJvcl9sZW5Ob25lU29tZW51bGwgcG9pbnRlciBwYXNzZWQgdG8gcnVzdHJlY3Vyc2l2ZSB1c2Ugb2YgYW4gb2JqZWN0IGRldGVjdGVkIHdoaWNoIHdvdWxkIGxlYWQgdG8gdW5zYWZlIGFsaWFzaW5nIGluIHJ1c3QAZAwQAGcAAACEAAAAEQAAAGQMEABnAAAAkgAAABEAAABiExAAWQAAAB4DAAAfAAAAYhMQAFkAAAA7AwAADAAAAGITEABZAAAAQgMAABIAAABiExAAWQAAAGYDAAAhAAAAYhMQAFkAAADEAgAACgAAAGITEABZAAAA8gIAACgAAABiExAAWQAAAPICAAA0AAAAYhMQAFkAAADyAgAADAAAAGITEABZAAAA4gIAABcAAABn5glqha5nu3Lzbjw69U+lf1IOUYxoBZur2YMfGc3gWzAxMjM0NTY3ODlhYmNkZWZiExAAWQAAABsBAAAPAAAAbWlkID4gbGVuY2FsbGVkIGBSZXN1bHQ6OnVud3JhcCgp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U1R2L07I7uVniXa7YXpq38G/dhV9jKIr2fN2Wpwvi3bPKHdwg/stVANfdyYyvZwUYpN3sH7sw5k6yHdcnuc0QEn+d/nCECHI7TJ4uPNUKTqpZ3ilMKqziJOdeGdeSnA1fNJ4AfZczEIbB3mCM3R/E+I8eTGgqC9MDXJ5PciSO5+QpnlNencKxzTceXCsimb8oBF6jFctgDsJRnpvrThgiot7emVsI3w2N7F6f0csGwSF5XpeWfchReYae9uXOjXrz1B70j2JAuYDhXtGjSuD30S6e0w4+7ELa/B7XwZ6ns6FJHz2hxhGQqdZfPpUz2uJCJB8OCrDxqsKxHzH9HO4Vg35fPjxkGasUC99O5cawGuSY30KPSGwBneYfUyMKVzIlM59sPeZOf0cA36cdQCIPOQ3fgOTAKpL3W1+4ltASk+qon7actAc41TXfpCPBOQbKg1/utmCblE6Qn8pkCPK5ch2fzN0rDwfe6x/oMjrhfPM4X////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8AAAEAAgADAAQABQAGAAcACAAJAP//////////////////CgALAAwADQAOAA8A/////////////////////////////////////////////////////////////////////woACwAMAA0ADgAPAP///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wAAEAAgADAAQABQAGAAcACAAJAA//////////////////+gALAAwADQAOAA8AD/////////////////////////////////////////////////////////////////////oACwAMAA0ADgAPAA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////IGF0IGxpbmUgAAAA6gYQAGEAAAD3AQAAIQAAAOoGEABhAAAA+wEAAAwAAADqBhAAYQAAAAICAAAhAAAA6gYQAGEAAAALAgAAKgAAAOoGEABhAAAADwIAACwAAADqBhAAYQAAABQCAAAJAAAARU9GIHdoaWxlIHBhcnNpbmcgYSBsaXN0RU9GIHdoaWxlIHBhcnNpbmcgYW4gb2JqZWN0RU9GIHdoaWxlIHBhcnNpbmcgYSBzdHJpbmdFT0Ygd2hpbGUgcGFyc2luZyBhIHZhbHVlZXhwZWN0ZWQgYDpgZXhwZWN0ZWQgYCxgIG9yIGBdYGV4cGVjdGVkIGAsYCBvciBgfWBleHBlY3RlZCBpZGVudGV4cGVjdGVkIHZhbHVlZXhwZWN0ZWQgYCJgaW52YWxpZCBlc2NhcGVpbnZhbGlkIG51bWJlcm51bWJlciBvdXQgb2YgcmFuZ2VpbnZhbGlkIHVuaWNvZGUgY29kZSBwb2ludGNvbnRyb2wgY2hhcmFjdGVyIChcdTAwMDAtXHUwMDFGKSBmb3VuZCB3aGlsZSBwYXJzaW5nIGEgc3RyaW5na2V5IG11c3QgYmUgYSBzdHJpbmdpbnZhbGlkIHZhbHVlOiBleHBlY3RlZCBrZXkgdG8gYmUgYSBudW1iZXIgaW4gcXVvdGVzZmxvYXQga2V5IG11c3QgYmUgZmluaXRlIChnb3QgTmFOIG9yICsvLWluZilsb25lIGxlYWRpbmcgc3Vycm9nYXRlIGluIGhleCBlc2NhcGV0cmFpbGluZyBjb21tYXRyYWlsaW5nIGNoYXJhY3RlcnN1bmV4cGVjdGVkIGVuZCBvZiBoZXggZXNjYXBlcmVjdXJzaW9uIGxpbWl0IGV4Y2VlZGVkCxIQAGAAAABcAgAAEwAAAAsSEABgAAAAbgIAABkAAABpbmYtaW5mTmFOAACMCRAATwAAAL8EAAAkAAAAMDAwMTAyMDMwNDA1MDYwNzA4MDkxMDExMTIxMzE0MTUxNjE3MTgxOTIwMjEyMjIzMjQyNTI2MjcyODI5MzAzMTMyMzMzNDM1MzYzNzM4Mzk0MDQxNDI0MzQ0NDU0NjQ3NDg0OTUwNTE1MjUzNTQ1NTU2NTc1ODU5NjA2MTYyNjM2NDY1NjY2NzY4Njk3MDcxNzI3Mzc0NzU3Njc3Nzg3OTgwODE4MjgzODQ4NTg2ODc4ODg5OTA5MTkyOTM5NDk1OTY5Nzk4OTmuEhAAWAAAAEsBAAABAAAAAAAAAAAAAAAAAAAABQUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAVlLTMyNAAFAGUtMzIzAAUAZS0zMjIABQBlLTMyMQAFAGUtMzIwAAUAZS0zMTkABQBlLTMxOAAFAGUtMzE3AAUAZS0zMTYABQBlLTMxNQAFAGUtMzE0AAUAZS0zMTMABQBlLTMxMgAFAGUtMzExAAUAZS0zMTAABQBlLTMwOQAFAGUtMzA4AAUAZS0zMDcABQBlLTMwNgAFAGUtMzA1AAUAZS0zMDQABQBlLTMwMwAFAGUtMzAyAAUAZS0zMDEABQBlLTMwMAAFAGUtMjk5AAUAZS0yOTgABQBlLTI5NwAFAGUtMjk2AAUAZS0yOTUABQBlLTI5NAAFAGUtMjkzAAUAZS0yOTIABQBlLTI5MQAFAGUtMjkwAAUAZS0yODkABQBlLTI4OAAFAGUtMjg3AAUAZS0yODYABQBlLTI4NQAFAGUtMjg0AAUAZS0yODMABQBlLTI4MgAFAGUtMjgxAAUAZS0yODAABQBlLTI3OQAFAGUtMjc4AAUAZS0yNzcABQBlLTI3NgAFAGUtMjc1AAUAZS0yNzQABQBlLTI3MwAFAGUtMjcyAAUAZS0yNzEABQBlLTI3MAAFAGUtMjY5AAUAZS0yNjgABQBlLTI2NwAFAGUtMjY2AAUAZS0yNjUABQBlLTI2NAAFAGUtMjYzAAUAZS0yNjIABQBlLTI2MQAFAGUtMjYwAAUAZS0yNTkABQBlLTI1OAAFAGUtMjU3AAUAZS0yNTYABQBlLTI1NQAFAGUtMjU0AAUAZS0yNTMABQBlLTI1MgAFAGUtMjUxAAUAZS0yNTAABQBlLTI0OQAFAGUtMjQ4AAUAZS0yNDcABQBlLTI0NgAFAGUtMjQ1AAUAZS0yNDQABQBlLTI0MwAFAGUtMjQyAAUAZS0yNDEABQBlLTI0MAAFAGUtMjM5AAUAZS0yMzgABQBlLTIzNwAFAGUtMjM2AAUAZS0yMzUABQBlLTIzNAAFAGUtMjMzAAUAZS0yMzIABQBlLTIzMQAFAGUtMjMwAAUAZS0yMjkABQBlLTIyOAAFAGUtMjI3AAUAZS0yMjYABQBlLTIyNQAFAGUtMjI0AAUAZS0yMjMABQBlLTIyMgAFAGUtMjIxAAUAZS0yMjAABQBlLTIxOQAFAGUtMjE4AAUAZS0yMTcABQBlLTIxNgAFAGUtMjE1AAUAZS0yMTQABQBlLTIxMwAFAGUtMjEyAAUAZS0yMTEABQBlLTIxMAAFAGUtMjA5AAUAZS0yMDgABQBlLTIwNwAFAGUtMjA2AAUAZS0yMDUABQBlLTIwNAAFAGUtMjAzAAUAZS0yMDIABQBlLTIwMQAFAGUtMjAwAAUAZS0xOTkABQBlLTE5OAAFAGUtMTk3AAUAZS0xOTYABQBlLTE5NQAFAGUtMTk0AAUAZS0xOTMABQBlLTE5MgAFAGUtMTkxAAUAZS0xOTAABQBlLTE4OQAFAGUtMTg4AAUAZS0xODcABQBlLTE4NgAFAGUtMTg1AAUAZS0xODQABQBlLTE4MwAFAGUtMTgyAAUAZS0xODEABQBlLTE4MAAFAGUtMTc5AAUAZS0xNzgABQBlLTE3NwAFAGUtMTc2AAUAZS0xNzUABQBlLTE3NAAFAGUtMTczAAUAZS0xNzIABQBlLTE3MQAFAGUtMTcwAAUAZS0xNjkABQBlLTE2OAAFAGUtMTY3AAUAZS0xNjYABQBlLTE2NQAFAGUtMTY0AAUAZS0xNjMABQBlLTE2MgAFAGUtMTYxAAUAZS0xNjAABQBlLTE1OQAFAGUtMTU4AAUAZS0xNTcABQBlLTE1NgAFAGUtMTU1AAUAZS0xNTQABQBlLTE1MwAFAGUtMTUyAAUAZS0xNTEABQBlLTE1MAAFAGUtMTQ5AAUAZS0xNDgABQBlLTE0NwAFAGUtMTQ2AAUAZS0xNDUABQBlLTE0NAAFAGUtMTQzAAUAZS0xNDIABQBlLTE0MQAFAGUtMTQwAAUAZS0xMzkABQBlLTEzOAAFAGUtMTM3AAUAZS0xMzYABQBlLTEzNQAFAGUtMTM0AAUAZS0xMzMABQBlLTEzMgAFAGUtMTMxAAUAZS0xMzAABQBlLTEyOQAFAGUtMTI4AAUAZS0xMjcABQBlLTEyNgAFAGUtMTI1AAUAZS0xMjQABQBlLTEyMwAFAGUtMTIyAAUAZS0xMjEABQBlLTEyMAAFAGUtMTE5AAUAZS0xMTgABQBlLTExNwAFAGUtMTE2AAUAZS0xMTUABQBlLTExNAAFAGUtMTEzAAUAZS0xMTIABQBlLTExMQAFAGUtMTEwAAUAZS0xMDkABQBlLTEwOAAFAGUtMTA3AAUAZS0xMDYABQBlLTEwNQAFAGUtMTA0AAUAZS0xMDMABQBlLTEwMgAFAGUtMTAxAAUAZS0xMDAABQBlLTk5AAAEAGUtOTgAAAQAZS05NwAABABlLTk2AAAEAGUtOTUAAAQAZS05NAAABABlLTkzAAAEAGUtOTIAAAQAZS05MQAABABlLTkwAAAEAGUtODkAAAQAZS04OAAABABlLTg3AAAEAGUtODYAAAQAZS04NQAABABlLTg0AAAEAGUtODMAAAQAZS04MgAABABlLTgxAAAEAGUtODAAAAQAZS03OQAABABlLTc4AAAEAGUtNzcAAAQAZS03NgAABABlLTc1AAAEAGUtNzQAAAQAZS03MwAABABlLTcyAAAEAGUtNzEAAAQAZS03MAAABABlLTY5AAAEAGUtNjgAAAQAZS02NwAABABlLTY2AAAEAGUtNjUAAAQAZS02NAAABABlLTYzAAAEAGUtNjIAAAQAZS02MQAABABlLTYwAAAEAGUtNTkAAAQAZS01OAAABABlLTU3AAAEAGUtNTYAAAQAZS01NQAABABlLTU0AAAEAGUtNTMAAAQAZS01MgAABABlLTUxAAAEAGUtNTAAAAQAZS00OQAABABlLTQ4AAAEAGUtNDcAAAQAZS00NgAABABlLTQ1AAAEAGUtNDQAAAQAZS00MwAABABlLTQyAAAEAGUtNDEAAAQAZS00MAAABABlLTM5AAAEAGUtMzgAAAQAZS0zNwAABABlLTM2AAAEAGUtMzUAAAQAZS0zNAAABABlLTMzAAAEAGUtMzIAAAQAZS0zMQAABABlLTMwAAAEAGUtMjkAAAQAZS0yOAAABABlLTI3AAAEAGUtMjYAAAQAZS0yNQAABABlLTI0AAAEAGUtMjMAAAQAZS0yMgAABABlLTIxAAAEAGUtMjAAAAQAZS0xOQAABABlLTE4AAAEAGUtMTcAAAQAZS0xNgAABABlLTE1AAAEAGUtMTQAAAQAZS0xMwAABABlLTEyAAAEAGUtMTEAAAQAZS0xMAAABABlLTkAAAADAGUtOAAAAAMAZS03AAAAAwBlLTYAAAADAGUtNQAAAAMAZS00AAAAAwBlLTMAAAADAGUtMgAAAAMAZS0xAAAAAwBlKzAAAAADAGUrMQAAAAMAZSsyAAAAAwBlKzMAAAADAGUrNAAAAAMAZSs1AAAAAwBlKzYAAAADAGUrNwAAAAMAZSs4AAAAAwBlKzkAAAADAGUrMTAAAAQAZSsxMQAABABlKzEyAAAEAGUrMTMAAAQAZSsxNAAABABlKzE1AAAEAGUrMTYAAAQAZSsxNwAABABlKzE4AAAEAGUrMTkAAAQAZSsyMAAABABlKzIxAAAEAGUrMjIAAAQAZSsyMwAABABlKzI0AAAEAGUrMjUAAAQAZSsyNgAABABlKzI3AAAEAGUrMjgAAAQAZSsyOQAABABlKzMwAAAEAGUrMzEAAAQAZSszMgAABABlKzMzAAAEAGUrMzQAAAQAZSszNQAABABlKzM2AAAEAGUrMzcAAAQAZSszOAAABABlKzM5AAAEAGUrNDAAAAQAZSs0MQAABABlKzQyAAAEAGUrNDMAAAQAZSs0NAAABABlKzQ1AAAEAGUrNDYAAAQAZSs0NwAABABlKzQ4AAAEAGUrNDkAAAQAZSs1MAAABABlKzUxAAAEAGUrNTIAAAQAZSs1MwAABABlKzU0AAAEAGUrNTUAAAQAZSs1NgAABABlKzU3AAAEAGUrNTgAAAQAZSs1OQAABABlKzYwAAAEAGUrNjEAAAQAZSs2MgAABABlKzYzAAAEAGUrNjQAAAQAZSs2NQAABABlKzY2AAAEAGUrNjcAAAQAZSs2OAAABABlKzY5AAAEAGUrNzAAAAQAZSs3MQAABABlKzcyAAAEAGUrNzMAAAQAZSs3NAAABABlKzc1AAAEAGUrNzYAAAQAZSs3NwAABABlKzc4AAAEAGUrNzkAAAQAZSs4MAAABABlKzgxAAAEAGUrODIAAAQAZSs4MwAABABlKzg0AAAEAGUrODUAAAQAZSs4NgAABABlKzg3AAAEAGUrODgAAAQAZSs4OQAABABlKzkwAAAEAGUrOTEAAAQAZSs5MgAABABlKzkzAAAEAGUrOTQAAAQAZSs5NQAABABlKzk2AAAEAGUrOTcAAAQAZSs5OAAABABlKzk5AAAEAGUrMTAwAAUAZSsxMDEABQBlKzEwMgAFAGUrMTAzAAUAZSsxMDQABQBlKzEwNQAFAGUrMTA2AAUAZSsxMDcABQBlKzEwOAAFAGUrMTA5AAUAZSsxMTAABQBlKzExMQAFAGUrMTEyAAUAZSsxMTMABQBlKzExNAAFAGUrMTE1AAUAZSsxMTYABQBlKzExNwAFAGUrMTE4AAUAZSsxMTkABQBlKzEyMAAFAGUrMTIxAAUAZSsxMjIABQBlKzEyMwAFAGUrMTI0AAUAZSsxMjUABQBlKzEyNgAFAGUrMTI3AAUAZSsxMjgABQBlKzEyOQAFAGUrMTMwAAUAZSsxMzEABQBlKzEzMgAFAGUrMTMzAAUAZSsxMzQABQBlKzEzNQAFAGUrMTM2AAUAZSsxMzcABQBlKzEzOAAFAGUrMTM5AAUAZSsxNDAABQBlKzE0MQAFAGUrMTQyAAUAZSsxNDMABQBlKzE0NAAFAGUrMTQ1AAUAZSsxNDYABQBlKzE0NwAFAGUrMTQ4AAUAZSsxNDkABQBlKzE1MAAFAGUrMTUxAAUAZSsxNTIABQBlKzE1MwAFAGUrMTU0AAUAZSsxNTUABQBlKzE1NgAFAGUrMTU3AAUAZSsxNTgABQBlKzE1OQAFAGUrMTYwAAUAZSsxNjEABQBlKzE2MgAFAGUrMTYzAAUAZSsxNjQABQBlKzE2NQAFAGUrMTY2AAUAZSsxNjcABQBlKzE2OAAFAGUrMTY5AAUAZSsxNzAABQBlKzE3MQAFAGUrMTcyAAUAZSsxNzMABQBlKzE3NAAFAGUrMTc1AAUAZSsxNzYABQBlKzE3NwAFAGUrMTc4AAUAZSsxNzkABQBlKzE4MAAFAGUrMTgxAAUAZSsxODIABQBlKzE4MwAFAGUrMTg0AAUAZSsxODUABQBlKzE4NgAFAGUrMTg3AAUAZSsxODgABQBlKzE4OQAFAGUrMTkwAAUAZSsxOTEABQBlKzE5MgAFAGUrMTkzAAUAZSsxOTQABQBlKzE5NQAFAGUrMTk2AAUAZSsxOTcABQBlKzE5OAAFAGUrMTk5AAUAZSsyMDAABQBlKzIwMQAFAGUrMjAyAAUAZSsyMDMABQBlKzIwNAAFAGUrMjA1AAUAZSsyMDYABQBlKzIwNwAFAGUrMjA4AAUAZSsyMDkABQBlKzIxMAAFAGUrMjExAAUAZSsyMTIABQBlKzIxMwAFAGUrMjE0AAUAZSsyMTUABQBlKzIxNgAFAGUrMjE3AAUAZSsyMTgABQBlKzIxOQAFAGUrMjIwAAUAZSsyMjEABQBlKzIyMgAFAGUrMjIzAAUAZSsyMjQABQBlKzIyNQAFAGUrMjI2AAUAZSsyMjcABQBlKzIyOAAFAGUrMjI5AAUAZSsyMzAABQBlKzIzMQAFAGUrMjMyAAUAZSsyMzMABQBlKzIzNAAFAGUrMjM1AAUAZSsyMzYABQBlKzIzNwAFAGUrMjM4AAUAZSsyMzkABQBlKzI0MAAFAGUrMjQxAAUAZSsyNDIABQBlKzI0MwAFAGUrMjQ0AAUAZSsyNDUABQBlKzI0NgAFAGUrMjQ3AAUAZSsyNDgABQBlKzI0OQAFAGUrMjUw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cm9rZW4gcGlwZWVudGl0eSBhbHJlYWR5IGV4aXN0c29wZXJhdGlvbiB3b3VsZCBibG9ja25vdCBhIGRpcmVjdG9yeWlzIGEgZGlyZWN0b3J5ZGlyZWN0b3J5IG5vdCBlbXB0eXJlYWQtb25seSBmaWxlc3lzdGVtIG9yIHN0b3JhZ2UgbWVkaXVtZmlsZXN5c3RlbSBsb29wIG9yIGluZGlyZWN0aW9uIGxpbWl0IChlLmcuIHN5bWxpbmsgbG9vcClzdGFsZSBuZXR3b3JrIGZpbGUgaGFuZGxlaW52YWxpZCBpbnB1dCBwYXJhbWV0ZXJpbnZhbGlkIGRhdGF0aW1lZCBvdXR3cml0ZSB6ZXJvbm8gc3RvcmFnZSBzcGFjZXNlZWsgb24gdW5zZWVrYWJsZSBmaWxlcXVvdGEgZXhjZWVkZWRmaWxlIHRvbyBsYXJnZXJlc291cmNlIGJ1c3lleGVjdXRhYmxlIGZpbGUgYnVzeWRlYWRsb2NrY3Jvc3MtZGV2aWNlIGxpbmsgb3IgcmVuYW1ldG9vIG1hbnkgbGlua3NpbnZhbGlkIGZpbGVuYW1lYXJndW1lbnQgbGlzdCB0b28gbG9uZ29wZXJhdGlvbiBpbnRlcnJ1cHRlZHVuc3VwcG9ydGVkdW5leHBlY3RlZCBlbmQgb2YgZmlsZW91dCBvZiBtZW1vcnlpbiBwcm9ncmVzc290aGVyIGVycm9ydW5jYXRlZ29yaXplZCBlcnJvcgAAAA4FEABVAAAALgAAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBvdGhlciA+IDBhc3NlcnRpb24gZmFpbGVkOiBub2JvcnJvdyB9AEAKEABSAAAAhAEAAAEAAABhc3NlcnRpb24gZmFpbGVkOiBkaWdpdHMgPCA0MAAAAAAAAAAMAAAABAAAAJQAAACVAAAAlgAAADAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDCMCRAATwAAAGkGAAAVAAAAjAkQAE8AAACXBgAAFQAAAIwJEABPAAAAmAYAABUAAACMCRAATwAAAHYFAAAoAAAAjAkQAE8AAAB2BQAAEgAAAGNhbGxlZCBgT3B0aW9uOjp1bndyYXAoKWAgb24gYSBgTm9uZWAgdmFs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");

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
function compressPack(bytes) {
  return compress_pack(bytes);
}
function decompressPack(bytes, maximum) {
  return decompress_pack(bytes, maximum);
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
  progressHost = null;
  unsubscribeProgress = null;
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
    this.unsubscribeProgress = this.owner.onSyncProgress((progress) => this.renderProgress(progress));
    await this.refresh();
  }
  async onClose() {
    this.unsubscribeProgress?.();
    this.unsubscribeProgress = null;
    this.progressHost = null;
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
      this.progressHost = null;
      this.renderProgress(this.owner.syncProgress);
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
  renderProgress(progress) {
    if (!progress) {
      this.progressHost?.remove();
      this.progressHost = null;
      return;
    }
    if (!this.progressHost || !this.contentEl.contains(this.progressHost)) {
      this.progressHost = this.contentEl.createDiv({ cls: "knowledge-sync-progress" });
      const toolbar = this.contentEl.querySelector(".knowledge-sync-toolbar");
      if (toolbar) toolbar.after(this.progressHost);
    }
    const percent = Math.max(0, Math.min(100, progress.total > 0 ? progress.completed / progress.total * 100 : 0));
    this.progressHost.empty();
    const header = this.progressHost.createDiv({ cls: "knowledge-sync-progress__header" });
    header.createSpan({ text: progress.label });
    header.createSpan({ text: `${Math.round(percent)}%` });
    const track = this.progressHost.createDiv({ cls: "knowledge-sync-progress__track" });
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-label", progress.label);
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", "100");
    track.setAttribute("aria-valuenow", String(Math.round(percent)));
    track.createDiv({ cls: "knowledge-sync-progress__fill", attr: { style: `width:${percent.toFixed(2)}%` } });
    if (progress.detail) this.progressHost.createDiv({ text: progress.detail, cls: "knowledge-sync-progress__detail" });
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

// src/chunk-pack.ts
function buildChunkPacks(values, maximumBytes = 1024 * 1024, maximumChunks = 512) {
  if (maximumBytes <= 0 || maximumChunks <= 0) throw new Error("\u538B\u7F29\u5305\u9650\u5236\u65E0\u6548");
  const output = [];
  let current = [];
  let bytes = 0;
  for (const value of values) {
    if (value.ref.size < 0 || value.ref.size > maximumBytes) throw new Error("\u5355\u4E2A\u6570\u636E\u5757\u8D85\u8FC7\u538B\u7F29\u5305\u4E0A\u9650");
    if (current.length && (current.length >= maximumChunks || bytes + value.ref.size > maximumBytes)) {
      output.push(current);
      current = [];
      bytes = 0;
    }
    current.push(value);
    bytes += value.ref.size;
  }
  if (current.length) output.push(current);
  return output;
}
function concatenatePieces(pieces) {
  const total = pieces.reduce((sum, piece) => {
    if (piece.bytes.length !== piece.ref.size) throw new Error("\u6570\u636E\u5757\u957F\u5EA6\u4E0E\u6E05\u5355\u4E0D\u4E00\u81F4");
    return sum + piece.bytes.length;
  }, 0);
  const output = new Uint8Array(total);
  let offset = 0;
  for (const piece of pieces) {
    output.set(piece.bytes, offset);
    offset += piece.bytes.length;
  }
  return output;
}

// src/manifest-pack.ts
var encoder3 = new TextEncoder();
var decoder3 = new TextDecoder("utf-8", { fatal: true });
var MAX_MANIFEST_BYTES = 64 * 1024 * 1024;
function packManifest(manifest) {
  const raw = encoder3.encode(JSON.stringify(manifest));
  if (raw.length > MAX_MANIFEST_BYTES) throw new Error("\u4ED3\u5E93\u6E05\u5355\u8D85\u8FC7 64 MiB \u5B89\u5168\u4E0A\u9650");
  const compressed = compressPack(raw);
  return compressed.length < raw.length ? { compression: "zlib", uncompressedSize: raw.length, payload: compressed } : { compression: "none", uncompressedSize: raw.length, payload: raw };
}
function unpackManifest(payload, compression, uncompressedSize) {
  if (!Number.isSafeInteger(uncompressedSize) || uncompressedSize < 0 || uncompressedSize > MAX_MANIFEST_BYTES) {
    throw new Error("\u670D\u52A1\u5668\u8FD4\u56DE\u7684\u4ED3\u5E93\u6E05\u5355\u5927\u5C0F\u65E0\u6548");
  }
  const raw = compression === "zlib" ? decompressPack(payload, uncompressedSize) : payload;
  if (raw.length !== uncompressedSize) throw new Error("\u670D\u52A1\u5668\u8FD4\u56DE\u7684\u4ED3\u5E93\u6E05\u5355\u957F\u5EA6\u4E0D\u5339\u914D");
  const parsed = JSON.parse(decoder3.decode(raw));
  if (!Array.isArray(parsed)) throw new Error("\u670D\u52A1\u5668\u8FD4\u56DE\u7684\u4ED3\u5E93\u6E05\u5355\u683C\u5F0F\u65E0\u6548");
  return parsed;
}

// src/peer-manager.ts
var ANNOUNCE_INTERVAL_MS = 15e3;
var SIGNAL_POLL_INTERVAL_MS = 3e3;
var CONNECTION_TIMEOUT_MS = 8e3;
var REQUEST_TIMEOUT_MS = 8e3;
var MAX_OUTBOUND_PEERS = 2;
var MAX_INBOUND_PEERS = 4;
var MAX_CACHE_BYTES = 16 * 1024 * 1024;
var DATA_SEGMENT_BYTES = 32 * 1024;
var BUFFER_HIGH_WATER = 512 * 1024;
var PeerLink = class {
  constructor(connectionId, deviceName, pc, channel, token) {
    this.connectionId = connectionId;
    this.deviceName = deviceName;
    this.pc = pc;
    this.channel = channel;
    this.token = token;
    channel.binaryType = "arraybuffer";
    channel.onmessage = (event) => {
      void this.receive(event.data);
    };
    channel.onclose = () => this.fail(new Error("\u8BBE\u5907\u76F4\u8FDE\u5DF2\u5173\u95ED"));
    channel.onerror = () => this.fail(new Error("\u8BBE\u5907\u76F4\u8FDE\u4F20\u8F93\u5931\u8D25"));
  }
  connectionId;
  deviceName;
  pc;
  channel;
  token;
  pending = null;
  serial = Promise.resolve();
  closed = false;
  available() {
    return !this.closed && this.channel.readyState === "open";
  }
  request(chunk) {
    const run = this.serial.then(() => this.requestSerialized(chunk));
    this.serial = run.then(() => void 0, () => void 0);
    return run;
  }
  close() {
    if (this.closed) return;
    this.closed = true;
    this.fail(new Error("\u8BBE\u5907\u76F4\u8FDE\u5DF2\u7ED3\u675F"));
    this.channel.close();
    this.pc.close();
  }
  async requestSerialized(chunk) {
    if (!this.available()) throw new Error("\u8BBE\u5907\u76F4\u8FDE\u4E0D\u53EF\u7528");
    const id = randomId();
    const result = new Promise((resolve, reject) => {
      const timer = globalThis.setTimeout(() => {
        if (this.pending?.id === id) this.pending = null;
        reject(new Error("\u8BBE\u5907\u76F4\u8FDE\u8BFB\u53D6\u8D85\u65F6"));
      }, REQUEST_TIMEOUT_MS);
      this.pending = { id, hash: chunk.hash, size: chunk.size, parts: [], received: 0, resolve, reject, timer };
    });
    this.channel.send(JSON.stringify({ v: 1, type: "get", id, token: this.token, hash: chunk.hash, size: chunk.size }));
    return result;
  }
  async receive(data) {
    if (typeof data === "string") {
      let control;
      try {
        control = JSON.parse(data);
      } catch {
        this.fail(new Error("\u8BBE\u5907\u8FD4\u56DE\u4E86\u65E0\u6548\u63A7\u5236\u5E27"));
        return;
      }
      const pending2 = this.pending;
      if (!pending2 || control.id !== pending2.id) return;
      if (control.type === "error") {
        this.finishError(new Error(control.message));
        return;
      }
      if (control.type === "start") {
        if (control.hash !== pending2.hash || control.size !== pending2.size) this.finishError(new Error("\u8BBE\u5907\u8FD4\u56DE\u7684\u6570\u636E\u5757\u63CF\u8FF0\u4E0D\u4E00\u81F4"));
        return;
      }
      if (control.type === "end") {
        if (pending2.received !== pending2.size) {
          this.finishError(new Error("\u8BBE\u5907\u8FD4\u56DE\u7684\u6570\u636E\u5757\u957F\u5EA6\u4E0D\u4E00\u81F4"));
          return;
        }
        const bytes2 = concatenate(pending2.parts, pending2.received);
        if (hashBytes(bytes2) !== pending2.hash) {
          this.finishError(new Error("\u8BBE\u5907\u8FD4\u56DE\u7684\u6570\u636E\u5757\u54C8\u5E0C\u4E0D\u4E00\u81F4"));
          return;
        }
        globalThis.clearTimeout(pending2.timer);
        this.pending = null;
        pending2.resolve(bytes2);
      }
      return;
    }
    const pending = this.pending;
    if (!pending) return;
    const bytes = data instanceof ArrayBuffer ? new Uint8Array(data) : data instanceof Blob ? new Uint8Array(await data.arrayBuffer()) : null;
    if (!bytes || pending.received + bytes.length > pending.size) {
      this.finishError(new Error("\u8BBE\u5907\u8FD4\u56DE\u4E86\u8D8A\u754C\u6570\u636E\u5757"));
      return;
    }
    pending.parts.push(Uint8Array.from(bytes));
    pending.received += bytes.length;
  }
  finishError(error) {
    const pending = this.pending;
    if (!pending) return;
    globalThis.clearTimeout(pending.timer);
    this.pending = null;
    pending.reject(error);
  }
  fail(error) {
    this.closed = true;
    this.finishError(error);
  }
};
var PeerManager = class {
  constructor(transport, currentHead, readAuthoritativeChunk) {
    this.transport = transport;
    this.currentHead = currentHead;
    this.readAuthoritativeChunk = readAuthoritativeChunk;
  }
  transport;
  currentHead;
  readAuthoritativeChunk;
  timer = null;
  polling = false;
  stopped = true;
  lastAnnounce = 0;
  preparedHead = null;
  links = [];
  inbound = /* @__PURE__ */ new Set();
  answers = /* @__PURE__ */ new Map();
  answerWaiters = /* @__PURE__ */ new Map();
  cache = /* @__PURE__ */ new Map();
  cacheBytes = 0;
  nextLink = 0;
  supported() {
    return typeof globalThis.RTCPeerConnection === "function";
  }
  activeCount() {
    this.pruneLinks();
    return this.links.length;
  }
  sourceLabel() {
    return this.activeCount() ? `\u670D\u52A1\u5668 + ${this.links.length} \u53F0\u8BBE\u5907` : "\u670D\u52A1\u5668";
  }
  start() {
    if (!this.supported() || !this.stopped) return;
    this.stopped = false;
    void this.refresh();
  }
  stop() {
    this.stopped = true;
    if (this.timer !== null) globalThis.clearTimeout(this.timer);
    this.timer = null;
    this.closeLinks();
    for (const pc of this.inbound) pc.close();
    this.inbound.clear();
    this.cache.clear();
    this.cacheBytes = 0;
  }
  headChanged() {
    this.closeLinks();
    this.lastAnnounce = 0;
    if (!this.stopped) void this.refresh();
  }
  async prepare(head, bytes, chunks) {
    if (!head || !this.supported() || bytes < 512 * 1024 || chunks < 2) return 0;
    const features = await this.transport.negotiatedFeatures();
    if (!features.peer_chunks) return 0;
    if (this.preparedHead === head && this.activeCount()) return this.links.length;
    this.closeLinks();
    this.preparedHead = head;
    try {
      await this.announceAndPoll();
      const { response } = await this.transport.call({ op: "peer_candidates", head });
      if (response.result !== "peer_candidates") return 0;
      const attempts = response.peers.slice(0, MAX_OUTBOUND_PEERS).map((peer) => this.connect(peer.device_id, peer.device_name, head));
      const settled = await Promise.allSettled(attempts);
      this.links = settled.flatMap((result) => result.status === "fulfilled" ? [result.value] : []);
    } catch {
      this.closeLinks();
    }
    return this.activeCount();
  }
  async getChunk(chunk) {
    this.pruneLinks();
    if (!this.links.length) return null;
    const start = this.nextLink++;
    for (let offset = 0; offset < this.links.length; offset += 1) {
      const link = this.links[(start + offset) % this.links.length];
      try {
        return await link.request(chunk);
      } catch {
        link.close();
      }
    }
    this.pruneLinks();
    return null;
  }
  schedule() {
    if (this.stopped) return;
    if (this.timer !== null) globalThis.clearTimeout(this.timer);
    this.timer = globalThis.setTimeout(() => {
      void this.refresh();
    }, SIGNAL_POLL_INTERVAL_MS);
  }
  async refresh() {
    if (this.stopped || this.polling) {
      this.schedule();
      return;
    }
    this.polling = true;
    try {
      await this.announceAndPoll();
    } catch {
    } finally {
      this.polling = false;
      this.schedule();
    }
  }
  async announceAndPoll() {
    const features = await this.transport.negotiatedFeatures();
    if (!features.peer_chunks) return;
    const now = Date.now();
    if (now - this.lastAnnounce >= ANNOUNCE_INTERVAL_MS) {
      const head = this.currentHead();
      await this.transport.call({ op: "peer_announce", head, can_serve: Boolean(head) });
      this.lastAnnounce = now;
    }
    const { response } = await this.transport.call({ op: "peer_poll" });
    if (response.result !== "peer_signals") return;
    for (const signal of response.signals) {
      if (signal.expires_unix_ms <= Date.now()) continue;
      if (signal.kind === "answer") {
        const waiter = this.answerWaiters.get(signal.connection_id);
        if (waiter) waiter(signal.answer_sdp);
        else this.answers.set(signal.connection_id, signal.answer_sdp);
      } else {
        void this.acceptOffer(signal).catch(() => void 0);
      }
    }
  }
  async connect(deviceId, deviceName, head) {
    const pc = new RTCPeerConnection({ iceServers: [] });
    const channel = pc.createDataChannel("knowledge-sync", { ordered: true });
    const open = waitForChannel(channel, CONNECTION_TIMEOUT_MS);
    try {
      await pc.setLocalDescription(await pc.createOffer());
      const offerSdp = await completeLocalDescription(pc, CONNECTION_TIMEOUT_MS);
      const { response } = await this.transport.call({ op: "peer_offer", target_device_id: deviceId, head, offer_sdp: offerSdp });
      if (response.result !== "peer_offered") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u6388\u6743\u8BBE\u5907\u76F4\u8FDE");
      const answer = await this.waitForAnswer(response.connection_id);
      await pc.setRemoteDescription({ type: "answer", sdp: answer });
      await open;
      const link = new PeerLink(response.connection_id, deviceName, pc, channel, response.token);
      globalThis.setTimeout(() => link.close(), Math.max(1e3, response.expires_unix_ms - Date.now()));
      return link;
    } catch (error) {
      channel.close();
      pc.close();
      throw error;
    }
  }
  waitForAnswer(connectionId) {
    const existing = this.answers.get(connectionId);
    if (existing) {
      this.answers.delete(connectionId);
      return Promise.resolve(existing);
    }
    return new Promise((resolve, reject) => {
      const timer = globalThis.setTimeout(() => {
        this.answerWaiters.delete(connectionId);
        reject(new Error("\u8BBE\u5907\u76F4\u8FDE\u534F\u5546\u8D85\u65F6"));
      }, CONNECTION_TIMEOUT_MS);
      this.answerWaiters.set(connectionId, (answer) => {
        globalThis.clearTimeout(timer);
        this.answerWaiters.delete(connectionId);
        resolve(answer);
      });
      void this.pollUntilAnswered(connectionId);
    });
  }
  async pollUntilAnswered(connectionId) {
    const deadline = Date.now() + CONNECTION_TIMEOUT_MS;
    while (this.answerWaiters.has(connectionId) && Date.now() < deadline) {
      await delay(500);
      try {
        await this.announceAndPoll();
      } catch {
      }
    }
  }
  async acceptOffer(signal) {
    if (signal.head !== this.currentHead() || this.inbound.size >= MAX_INBOUND_PEERS) return;
    const pc = new RTCPeerConnection({ iceServers: [] });
    this.inbound.add(pc);
    const close = () => {
      pc.close();
      this.inbound.delete(pc);
    };
    pc.onconnectionstatechange = () => {
      if (["closed", "failed", "disconnected"].includes(pc.connectionState)) close();
    };
    pc.ondatachannel = (event) => this.serveChannel(event.channel, signal.token);
    try {
      await pc.setRemoteDescription({ type: "offer", sdp: signal.offer_sdp });
      await pc.setLocalDescription(await pc.createAnswer());
      const answerSdp = await completeLocalDescription(pc, CONNECTION_TIMEOUT_MS);
      const { response } = await this.transport.call({ op: "peer_answer", connection_id: signal.connection_id, answer_sdp: answerSdp });
      if (response.result !== "ack") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u786E\u8BA4\u8BBE\u5907\u76F4\u8FDE\u5E94\u7B54");
      globalThis.setTimeout(close, Math.max(1e3, signal.expires_unix_ms - Date.now()));
    } catch {
      close();
    }
  }
  serveChannel(channel, token) {
    channel.binaryType = "arraybuffer";
    let serving = false;
    channel.onmessage = (event) => {
      if (serving || typeof event.data !== "string") return;
      let request;
      try {
        request = JSON.parse(event.data);
      } catch {
        return;
      }
      if (request.v !== 1 || request.type !== "get" || request.token !== token || request.size < 0 || request.size > 512 * 1024) return;
      serving = true;
      void this.sendChunk(channel, request).finally(() => {
        serving = false;
      });
    };
  }
  async sendChunk(channel, request) {
    try {
      const bytes = await this.cachedChunk(request.hash, request.size);
      if (!bytes || bytes.length !== request.size || hashBytes(bytes) !== request.hash) throw new Error("\u6B64\u8BBE\u5907\u6CA1\u6709\u6240\u9700\u6570\u636E\u5757");
      channel.send(JSON.stringify({ v: 1, type: "start", id: request.id, hash: request.hash, size: bytes.length }));
      for (let offset = 0; offset < bytes.length; offset += DATA_SEGMENT_BYTES) {
        await waitForBuffer(channel);
        channel.send(Uint8Array.from(bytes.subarray(offset, offset + DATA_SEGMENT_BYTES)));
      }
      channel.send(JSON.stringify({ v: 1, type: "end", id: request.id }));
    } catch (error) {
      if (channel.readyState === "open") channel.send(JSON.stringify({ v: 1, type: "error", id: request.id, message: error instanceof Error ? error.message : "\u8BBE\u5907\u6570\u636E\u4E0D\u53EF\u7528" }));
    }
  }
  async cachedChunk(hash, size) {
    const cached = this.cache.get(hash);
    if (cached?.length === size) {
      this.cache.delete(hash);
      this.cache.set(hash, cached);
      return cached;
    }
    const bytes = await this.readAuthoritativeChunk(hash, size);
    if (!bytes || bytes.length !== size || hashBytes(bytes) !== hash) return null;
    while (this.cacheBytes + bytes.length > MAX_CACHE_BYTES && this.cache.size) {
      const oldest = this.cache.entries().next().value;
      if (!oldest) break;
      this.cache.delete(oldest[0]);
      this.cacheBytes -= oldest[1].length;
    }
    if (bytes.length <= MAX_CACHE_BYTES) {
      const copy = Uint8Array.from(bytes);
      this.cache.set(hash, copy);
      this.cacheBytes += copy.length;
    }
    return bytes;
  }
  pruneLinks() {
    this.links = this.links.filter((link) => link.available());
  }
  closeLinks() {
    for (const link of this.links) link.close();
    this.links = [];
    this.preparedHead = null;
  }
};
async function completeLocalDescription(pc, timeout) {
  if (pc.iceGatheringState !== "complete") {
    await new Promise((resolve) => {
      const timer = globalThis.setTimeout(resolve, timeout);
      const changed = () => {
        if (pc.iceGatheringState === "complete") {
          globalThis.clearTimeout(timer);
          pc.removeEventListener("icegatheringstatechange", changed);
          resolve();
        }
      };
      pc.addEventListener("icegatheringstatechange", changed);
    });
  }
  const sdp = pc.localDescription?.sdp;
  if (!sdp) throw new Error("\u8BBE\u5907\u6CA1\u6709\u751F\u6210\u53EF\u7528\u7684\u76F4\u8FDE\u63CF\u8FF0");
  return sdp;
}
function waitForChannel(channel, timeout) {
  if (channel.readyState === "open") return Promise.resolve();
  return new Promise((resolve, reject) => {
    const timer = globalThis.setTimeout(() => reject(new Error("\u8BBE\u5907\u76F4\u8FDE\u8D85\u65F6")), timeout);
    channel.addEventListener("open", () => {
      globalThis.clearTimeout(timer);
      resolve();
    }, { once: true });
    channel.addEventListener("error", () => {
      globalThis.clearTimeout(timer);
      reject(new Error("\u8BBE\u5907\u76F4\u8FDE\u5931\u8D25"));
    }, { once: true });
  });
}
async function waitForBuffer(channel) {
  while (channel.readyState === "open" && channel.bufferedAmount > BUFFER_HIGH_WATER) await delay(10);
  if (channel.readyState !== "open") throw new Error("\u8BBE\u5907\u76F4\u8FDE\u5DF2\u5173\u95ED");
}
function concatenate(parts, total) {
  const output = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    output.set(part, offset);
    offset += part.length;
  }
  return output;
}
function randomId() {
  const bytes = new Uint8Array(12);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function delay(milliseconds) {
  return new Promise((resolve) => globalThis.setTimeout(resolve, milliseconds));
}

// src/peer-lanes.ts
function usePeerLane(sequence, peerCount) {
  if (!Number.isSafeInteger(sequence) || sequence < 0) throw new Error("\u4F20\u8F93\u5E8F\u53F7\u65E0\u6548");
  if (!Number.isSafeInteger(peerCount) || peerCount < 0) throw new Error("\u8BBE\u5907\u901A\u9053\u6570\u91CF\u65E0\u6548");
  return peerCount > 0 && sequence % (peerCount + 1) !== 0;
}

// src/transport.ts
var import_obsidian4 = require("obsidian");

// src/flow-control.ts
var DEFAULT_FLOW_CONTROL = {
  requestsPerSecond: 24,
  burstRequests: 12,
  retryAfterMs: 250
};
var AdaptiveRequestPacer = class {
  constructor(clock = () => Date.now(), sleeper = (milliseconds) => new Promise((resolve) => globalThis.setTimeout(resolve, milliseconds))) {
    this.clock = clock;
    this.sleeper = sleeper;
    this.updatedAt = this.clock();
  }
  clock;
  sleeper;
  flow = { ...DEFAULT_FLOW_CONTROL };
  tokens = this.flow.burstRequests;
  updatedAt;
  blockedUntil = 0;
  update(flow) {
    this.refill(this.clock());
    this.flow = normalizeFlowControl({ ...this.flow, ...flow });
    this.tokens = Math.min(this.tokens, this.flow.burstRequests);
    return this.snapshot();
  }
  blockFor(milliseconds) {
    const wait = clampInteger(milliseconds, 0, 3e4, this.flow.retryAfterMs);
    this.blockedUntil = Math.max(this.blockedUntil, this.clock() + wait);
    this.tokens = 0;
  }
  snapshot() {
    return { ...this.flow };
  }
  async acquire() {
    for (; ; ) {
      const now = this.clock();
      this.refill(now);
      if (now < this.blockedUntil) {
        await this.sleeper(Math.max(1, Math.ceil(this.blockedUntil - now)));
        continue;
      }
      if (this.tokens >= 1) {
        this.tokens -= 1;
        return;
      }
      const wait = Math.max(1, Math.ceil((1 - this.tokens) * 1e3 / this.flow.requestsPerSecond));
      await this.sleeper(wait);
    }
  }
  refill(now) {
    const elapsed = Math.max(0, now - this.updatedAt);
    this.tokens = Math.min(this.flow.burstRequests, this.tokens + elapsed * this.flow.requestsPerSecond / 1e3);
    this.updatedAt = now;
  }
};
function flowControlFromHeaders(headers, fallback) {
  const normalized = Object.fromEntries(Object.entries(headers).map(([key, value]) => [key.toLowerCase(), value]));
  return normalizeFlowControl({
    requestsPerSecond: positiveNumber(normalized["x-knowledge-sync-rps"]) ?? fallback.requestsPerSecond,
    burstRequests: positiveNumber(normalized["x-knowledge-sync-burst"]) ?? fallback.burstRequests,
    retryAfterMs: positiveNumber(normalized["x-knowledge-sync-retry-ms"]) ?? retryAfterHeaderMilliseconds(normalized["retry-after"]) ?? fallback.retryAfterMs
  });
}
function retryDelayMilliseconds(attempt, serverDelayMs, random = Math.random()) {
  const exponential = Math.min(8e3, 250 * 2 ** Math.max(0, attempt));
  const base = Math.max(serverDelayMs, exponential);
  const jitter = 0.85 + Math.min(1, Math.max(0, random)) * 0.3;
  return Math.min(3e4, Math.max(25, Math.ceil(base * jitter)));
}
function normalizeFlowControl(flow) {
  return {
    requestsPerSecond: clampInteger(flow.requestsPerSecond, 1, 256, DEFAULT_FLOW_CONTROL.requestsPerSecond),
    burstRequests: clampInteger(flow.burstRequests, 1, 512, DEFAULT_FLOW_CONTROL.burstRequests),
    retryAfterMs: clampInteger(flow.retryAfterMs, 25, 3e4, DEFAULT_FLOW_CONTROL.retryAfterMs)
  };
}
function retryAfterHeaderMilliseconds(value) {
  if (!value) return void 0;
  const seconds = Number(value);
  if (Number.isFinite(seconds) && seconds >= 0) return Math.ceil(seconds * 1e3);
  const date = Date.parse(value);
  return Number.isFinite(date) ? Math.max(0, date - Date.now()) : void 0;
}
function positiveNumber(value) {
  if (value === void 0) return void 0;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : void 0;
}
function clampInteger(value, minimum, maximum, fallback) {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(maximum, Math.max(minimum, Math.round(value)));
}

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
  constructor(address, port, bundle, onRetry) {
    this.address = address;
    this.port = port;
    this.bundle = bundle;
    this.onRetry = onRetry;
  }
  address;
  port;
  bundle;
  onRetry;
  session = null;
  serial = Promise.resolve();
  bundleDescription = null;
  pacer = new AdaptiveRequestPacer();
  serverFeatures = disabledFeatures();
  async describeBundle() {
    await initializeCrypto();
    this.bundleDescription = describeClientBundle(this.bundle().trim());
    return this.bundleDescription;
  }
  clearSession() {
    this.session?.crypto.free();
    this.session = null;
    this.serverFeatures = disabledFeatures();
  }
  supportsChunkPacks() {
    return this.serverFeatures.chunk_packs;
  }
  supportsPeerChunks() {
    return this.serverFeatures.peer_chunks;
  }
  supportsCompressedManifests() {
    return this.serverFeatures.compressed_manifests;
  }
  async negotiatedFeatures() {
    const run = this.serial.then(async () => {
      await this.ensureConnected();
      return { ...this.serverFeatures };
    });
    this.serial = run.then(() => void 0, () => void 0);
    return run;
  }
  async call(kind, payload = new Uint8Array()) {
    const run = this.serial.then(() => this.callSerialized(kind, payload));
    this.serial = run.then(() => void 0, () => void 0);
    return run;
  }
  async testConnection() {
    const run = this.serial.then(() => this.testConnectionSerialized());
    this.serial = run.then(() => void 0, () => void 0);
    return run;
  }
  async testConnectionSerialized() {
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
    const hello = await this.post("/v1/hello", nonce, true);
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
      if (server.flow_control) {
        this.pacer.update({
          requestsPerSecond: server.flow_control.requests_per_second,
          burstRequests: server.flow_control.burst_requests,
          retryAfterMs: server.flow_control.retry_after_ms
        });
      }
      this.session = { id: server.session_id, repoId: server.repo_id, crypto, counter: 0n, expiresAt: server.expires_unix_ms };
      const negotiated = await this.send({ op: "negotiate", capabilities: detectCapabilities(server.limits.max_chunk_bytes) }, uuid());
      if (negotiated.response.result !== "negotiated" || negotiated.response.transport !== "http-binary" || negotiated.response.selected_protocol !== PROTOCOL_VERSION) {
        throw new SyncProtocolError("\u670D\u52A1\u5668\u6CA1\u6709\u534F\u5546\u51FA\u53D7\u652F\u6301\u7684\u5B89\u5168\u4F20\u8F93\u57FA\u7EBF", "negotiation_failed");
      }
      this.serverFeatures = normalizeFeatures(negotiated.response.features);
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
    const bytes = await this.post("/v1/sync", framed, true);
    const responseFrame = decodeSync(bytes);
    if (responseFrame.sessionId !== session.id || responseFrame.counter !== counter) throw new SyncProtocolError("\u670D\u52A1\u5668\u54CD\u5E94\u8BA1\u6570\u5668\u4E0D\u8FDE\u7EED", "replay_detected");
    const plain = session.crypto.decrypt(responseFrame.ciphertext);
    const decoded = decodePlain(plain);
    if (decoded.header.protocol !== PROTOCOL_VERSION || decoded.header.request_id !== requestId) throw new SyncProtocolError("\u670D\u52A1\u5668\u54CD\u5E94\u4E0E\u5F53\u524D\u8BF7\u6C42\u4E0D\u5339\u914D", "response_mismatch");
    session.counter += 1n;
    return { response: decoded.header, payload: decoded.payload };
  }
  async post(path, body, retryTransient = false) {
    const maximumAttempts = 7;
    let lastNetworkError;
    for (let attempt = 0; attempt < maximumAttempts; attempt += 1) {
      if (path === "/v1/sync") await this.pacer.acquire();
      let response;
      try {
        response = await (0, import_obsidian4.requestUrl)({
          url: `${this.baseUrl()}${path}`,
          method: "POST",
          contentType: "application/octet-stream",
          body: exactArrayBuffer(body),
          throw: false
        });
      } catch (error) {
        lastNetworkError = error;
        if (!retryTransient || attempt + 1 >= maximumAttempts) throw error;
        const flow2 = this.pacer.snapshot();
        const waitMs = retryDelayMilliseconds(attempt, flow2.retryAfterMs);
        this.pacer.blockFor(waitMs);
        this.onRetry?.({ ...flow2, attempt: attempt + 1, waitMs, reason: "network" });
        await delay2(waitMs);
        continue;
      }
      const flow = flowControlFromHeaders(response.headers, this.pacer.snapshot());
      this.pacer.update(flow);
      if (response.status === 429) {
        if (attempt + 1 >= maximumAttempts) {
          throw new SyncProtocolError("\u670D\u52A1\u5668\u6301\u7EED\u7E41\u5FD9\uFF0C\u5BA2\u6237\u7AEF\u5DF2\u81EA\u52A8\u91CD\u8BD5 7 \u6B21\uFF1B\u4E0A\u4F20\u961F\u5217\u5DF2\u4FDD\u7559\uFF0C\u5C06\u5728\u4E0B\u6B21\u4FDD\u62A4\u65F6\u7EE7\u7EED", "rate_limited", true);
        }
        const waitMs = retryDelayMilliseconds(attempt, flow.retryAfterMs);
        this.pacer.blockFor(waitMs);
        this.onRetry?.({ ...flow, attempt: attempt + 1, waitMs, reason: "rate_limited" });
        await delay2(waitMs);
        continue;
      }
      if (retryTransient && [408, 425, 500, 502, 503, 504].includes(response.status)) {
        if (attempt + 1 >= maximumAttempts) {
          throw new SyncProtocolError(`\u670D\u52A1\u5668\u8FDE\u7EED\u8FD4\u56DE HTTP ${response.status}\uFF1B\u4E0A\u4F20\u961F\u5217\u5DF2\u4FDD\u7559\uFF0C\u5C06\u81EA\u52A8\u7EE7\u7EED`, "http_error", true);
        }
        const waitMs = retryDelayMilliseconds(attempt, flow.retryAfterMs);
        this.pacer.blockFor(waitMs);
        this.onRetry?.({ ...flow, attempt: attempt + 1, waitMs, reason: "transient" });
        await delay2(waitMs);
        continue;
      }
      if (response.status === 401 && path === "/v1/handshake") {
        throw new SyncProtocolError("\u8BBE\u5907\u8EAB\u4EFD\u65E0\u6548\u3001\u5DF2\u64A4\u9500\u6216\u4E0E\u670D\u52A1\u5668\u4E0D\u5339\u914D", "client_rejected", false);
      }
      if (response.status === 401 || response.status === 409) throw new SyncProtocolError("\u540C\u6B65\u4F1A\u8BDD\u5DF2\u5931\u6548\uFF0C\u9700\u8981\u91CD\u65B0\u8BA4\u8BC1", "session_expired", true);
      if (response.status === 400) {
        throw new SyncProtocolError("\u670D\u52A1\u5668\u62D2\u7EDD\u4E86\u8BF7\u6C42\u683C\u5F0F\uFF08HTTP 400\uFF09\u3002\u8BF7\u786E\u8BA4\u5BA2\u6237\u7AEF\u4E0E\u670D\u52A1\u7AEF\u7248\u672C\u4E00\u81F4\uFF1B\u5BA2\u6237\u7AEF\u4E0D\u4F1A\u628A\u8BE5\u9519\u8BEF\u5F53\u4F5C\u7F51\u7EDC\u6296\u52A8\u53CD\u590D\u53D1\u9001", "bad_request", false);
      }
      if (response.status < 200 || response.status >= 300) throw new SyncProtocolError(`\u670D\u52A1\u5668\u8FD4\u56DE HTTP ${response.status}`, "http_error", response.status >= 500);
      return new Uint8Array(response.arrayBuffer);
    }
    throw lastNetworkError ?? new SyncProtocolError("\u540C\u6B65\u8BF7\u6C42\u672A\u5B8C\u6210", "network_error", true);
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
function disabledFeatures() {
  return { chunk_packs: false, peer_chunks: false, adaptive_flow: false, compressed_manifests: false };
}
function normalizeFeatures(features) {
  return {
    chunk_packs: features?.chunk_packs === true,
    peer_chunks: features?.peer_chunks === true,
    adaptive_flow: features?.adaptive_flow === true,
    compressed_manifests: features?.compressed_manifests === true
  };
}
function delay2(milliseconds) {
  return new Promise((resolve) => globalThis.setTimeout(resolve, milliseconds));
}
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
    max_recommended_concurrency: import_obsidian4.Platform.isMobile ? 1 : 2,
    web_rtc: typeof globalThis.RTCPeerConnection === "function"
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
      () => host.settings.clientBundle,
      (notice) => this.reportTransportRetry(notice)
    );
    this.vault = new VaultStore(host.app, host.settings);
    this.peers = new PeerManager(
      this.transport,
      () => this.host.settings.baseHead,
      (hash, size) => this.readAuthoritativeChunk(hash, size)
    );
  }
  host;
  transport;
  vault;
  peers;
  flushing = null;
  applyingRemote = false;
  generationChecked = false;
  activeProgress = null;
  downloadCompleted = 0;
  downloadTotal = 0;
  downloadChunkSequence = 0;
  expectedVaultEvents = /* @__PURE__ */ new Map();
  configured() {
    return Boolean(this.host.settings.serverAddress.trim() && this.host.settings.clientBundle.trim());
  }
  startPeerServices() {
    if (this.configured()) this.peers.start();
  }
  stopPeerServices() {
    this.peers.stop();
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
    const context = { completed: 0, total: Math.max(1, this.host.settings.queue.length) };
    this.reportProgress({ operation: "protect", label: "\u6B63\u5728\u4E0A\u4F20\u4FDD\u62A4\u5FEB\u7167", completed: 0, total: context.total });
    this.flushing = this.flushProtectionInternal(context).finally(() => {
      this.flushing = null;
      this.clearProgress("protect");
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
    this.reportProgress({ operation: "commit", label: "\u6B63\u5728\u51C6\u5907\u63D0\u4EA4\u6570\u636E", completed: 0, total: 1 });
    let response;
    try {
      await this.ensureManifestChunks(manifest, maximum, !commitAll);
      this.reportProgress({ operation: "commit", label: "\u6B63\u5728\u5EFA\u7ACB\u670D\u52A1\u5668\u7248\u672C", completed: 0.95, total: 1 });
      const expectedParent = this.host.settings.pendingHead ?? this.host.settings.baseHead;
      if ((await this.transport.negotiatedFeatures()).compressed_manifests) {
        const packed = packManifest(manifest);
        response = (await this.transport.call({
          op: "commit_packed",
          expected_parent: expectedParent,
          expected_pending: this.host.settings.pendingHead,
          message,
          author_name: this.host.settings.authorName,
          author_email: this.host.settings.authorEmail,
          compression: packed.compression,
          uncompressed_size: packed.uncompressedSize
        }, Uint8Array.from(packed.payload))).response;
      } else {
        response = (await this.transport.call({
          op: "commit",
          expected_parent: expectedParent,
          expected_pending: this.host.settings.pendingHead,
          message,
          author_name: this.host.settings.authorName,
          author_email: this.host.settings.authorEmail,
          manifest
        })).response;
      }
    } finally {
      this.clearProgress("commit");
    }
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
    this.peers.headChanged();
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
    const response = await this.snapshot(null);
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
    await this.preparePeerDownload(response.head, plan.remoteWrites);
    try {
      for (const entry of plan.remoteWrites) operations.push({ path: entry.path, next: await this.downloadFile(entry) });
    } finally {
      this.finishPeerDownload();
    }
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
    this.peers.headChanged();
    await this.vault.pruneRecovery();
    this.host.setSyncState("\u5DF2\u4FDD\u62A4", response.head ? shortOid(response.head) : "\u7A7A\u4ED3\u5E93");
    return { head: response.head, changed: operations.length, localOnly: plan.localOnlyChanges.length };
  }
  async initialPull() {
    this.requireConfigured();
    if (this.host.settings.pendingHead) throw new Error("\u9996\u6B21\u4E0B\u8F7D\u524D\u5B58\u5728\u672A\u53D1\u5E03\u63D0\u4EA4");
    const maximum = detectCapabilities().max_recommended_chunk_size;
    const localManifest = await this.vault.buildManifest(maximum);
    const response = await this.snapshot(null);
    const remoteManifest = response.manifest.filter((entry) => this.vault.allows(entry.path));
    const serverEmpty = response.head === null && remoteManifest.length === 0;
    const localMap = mapManifest(localManifest);
    const operations = [];
    if (!serverEmpty) {
      const downloads = remoteManifest.filter((entry) => localMap.get(entry.path)?.content_hash !== entry.content_hash);
      await this.preparePeerDownload(response.head, downloads);
      try {
        for (const entry of downloads) operations.push({ path: entry.path, next: await this.downloadFile(entry) });
      } finally {
        this.finishPeerDownload();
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
    this.peers.headChanged();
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
    const remoteMap = mapManifest(remoteManifest);
    const peerDownloads = [
      ...plan.remoteWrites,
      ...plan.conflicts.flatMap((path) => {
        const choice = resolutions[path];
        const entry = remoteMap.get(path);
        return choice !== "local" && entry ? [entry] : [];
      })
    ];
    await this.preparePeerDownload(pending.head, peerDownloads);
    let localCount = 0;
    let remoteCount = 0;
    let bothCount = 0;
    try {
      for (const entry of plan.remoteWrites) operations.push({ path: entry.path, next: await this.downloadFile(entry) });
      for (const path of plan.remoteDeletes) operations.push({ path, next: null });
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
    } finally {
      this.finishPeerDownload();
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
    this.peers.headChanged();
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
    if ((await this.transport.negotiatedFeatures()).compressed_manifests) {
      const { response: response2, payload } = await this.transport.call({ op: "snapshot_packed", head });
      if (response2.result !== "snapshot_packed") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u538B\u7F29\u4ED3\u5E93\u5FEB\u7167");
      return {
        head: response2.head,
        manifest: unpackManifest(payload, response2.compression, response2.uncompressed_size)
      };
    }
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
  async flushProtectionInternal(context) {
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
    context.total = Math.max(context.total, context.completed + this.host.settings.queue.length);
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
      const batchPieces = /* @__PURE__ */ new Map();
      for (const queued of batch) {
        const fileIndex = context.completed;
        this.reportProgress({
          operation: "protect",
          label: "\u6B63\u5728\u4E0A\u4F20\u4FDD\u62A4\u5FEB\u7167",
          completed: fileIndex,
          total: context.total,
          detail: queued.path
        });
        if (queued.kind === "delete" || !await this.vault.exists(queued.path)) {
          changes.push({ path: queued.path, kind: "delete", file: null });
          context.completed += 1;
          continue;
        }
        const described = await this.vault.describeWithPieces(queued.path, maximum);
        for (const piece of described.pieces) batchPieces.set(piece.ref.hash, piece);
        changes.push({ path: queued.path, kind: "put", file: described.entry });
        context.completed += 1;
      }
      await this.uploadPieces([...batchPieces.values()], void 0, (completed, total, wireBytes, rawBytes) => {
        const ratio = formatCompressionRatio(wireBytes, rawBytes);
        this.reportProgress({
          operation: "protect",
          label: "\u6B63\u5728\u4E0A\u4F20\u538B\u7F29\u4FDD\u62A4\u5305",
          completed: context.completed - batch.length + (total ? completed / total * batch.length : batch.length),
          total: context.total,
          detail: `${completed}/${total || 0} \u5757 \xB7 \u5DF2\u53D1\u9001 ${formatBytes(wireBytes)} \xB7 \u538B\u7F29\u540E ${ratio}`
        });
      });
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
      if (this.host.settings.queue.length) await this.flushProtectionInternal(context);
      else this.host.setSyncState(this.host.settings.pendingHead ? "\u5F85 Push" : "\u5DF2\u4FDD\u62A4", this.host.settings.pendingHead ? shortOid(this.host.settings.pendingHead) : new Date(response.protected_unix_ms).toLocaleTimeString());
    } catch (error) {
      this.host.setSyncState(error instanceof SyncProtocolError && error.code === "merge_conflict" ? "\u51B2\u7A81" : "\u79BB\u7EBF", error instanceof Error ? error.message : String(error));
      await this.host.saveSettings();
      throw error;
    }
  }
  async ensureManifestChunks(manifest, maximum, stagedSource = false) {
    const unique = new Map(manifest.flatMap((entry) => entry.chunks).map((chunk) => [chunk.hash, chunk]));
    const query = [...unique.values()];
    const missing = /* @__PURE__ */ new Set();
    for (const group of groups(query, 500)) {
      const { response } = await this.transport.call({ op: "query_chunks", chunks: group });
      if (response.result !== "missing_chunks") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u5206\u5757\u72B6\u6001");
      for (const hash of response.hashes) missing.add(hash);
    }
    if (!missing.size) return;
    const totalMissing = missing.size;
    const pieces = /* @__PURE__ */ new Map();
    for (const entry of manifest) {
      if (!entry.chunks.some((chunk) => missing.has(chunk.hash))) continue;
      const described = stagedSource && this.host.settings.stagedEntries[entry.path]?.kind === "put" ? await this.vault.describeStagedWithPieces(entry.path, maximum) : await this.vault.describeWithPieces(entry.path, maximum);
      if (described.entry.content_hash !== entry.content_hash) throw new Error(`\u63D0\u4EA4\u524D\u6587\u4EF6\u518D\u6B21\u53D1\u751F\u53D8\u5316\uFF1A${entry.path}`);
      for (const piece of described.pieces) if (missing.has(piece.ref.hash)) pieces.set(piece.ref.hash, piece);
    }
    if (pieces.size !== missing.size) throw new Error("\u65E0\u6CD5\u4ECE\u5F53\u524D\u5DE5\u4F5C\u533A\u91CD\u5EFA\u5168\u90E8\u63D0\u4EA4\u6570\u636E\u5757");
    await this.uploadPieces([...pieces.values()], missing, (completed, _total, wireBytes, rawBytes) => {
      const ratio = formatCompressionRatio(wireBytes, rawBytes);
      this.reportProgress({
        operation: "commit",
        label: "\u6B63\u5728\u4E0A\u4F20\u538B\u7F29\u63D0\u4EA4\u5305",
        completed,
        total: totalMissing,
        detail: `${completed}/${totalMissing} \u5757 \xB7 \u5DF2\u53D1\u9001 ${formatBytes(wireBytes)} \xB7 \u538B\u7F29\u540E ${ratio}`
      });
    });
  }
  async uploadPieces(pieces, knownMissing, onProgress) {
    if (!pieces.length) return;
    const unique = new Map(pieces.map((piece) => [piece.ref.hash, piece]));
    let missing = knownMissing;
    if (!missing) {
      missing = /* @__PURE__ */ new Set();
      for (const group of groups([...unique.values()].map((piece) => piece.ref), 1e3)) {
        const { response } = await this.transport.call({ op: "query_chunks", chunks: group });
        if (response.result !== "missing_chunks") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u8FD4\u56DE\u5206\u5757\u72B6\u6001");
        for (const hash of response.hashes) missing.add(hash);
      }
    }
    const upload = [...unique.values()].filter((piece) => missing.has(piece.ref.hash));
    let completed = 0;
    let wireBytes = 0;
    let rawBytes = 0;
    onProgress?.(completed, upload.length, wireBytes, rawBytes);
    if (!this.transport.supportsChunkPacks()) {
      for (const piece of upload) {
        const result = await this.transport.call({ op: "put_chunk", chunk: piece.ref }, Uint8Array.from(piece.bytes));
        if (result.response.result !== "ack") throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u786E\u8BA4\u6570\u636E\u5757");
        missing.delete(piece.ref.hash);
        completed += 1;
        wireBytes += piece.bytes.length;
        rawBytes += piece.bytes.length;
        onProgress?.(completed, upload.length, wireBytes, rawBytes);
      }
      return;
    }
    for (const pack of buildChunkPacks(upload)) {
      const raw = concatenatePieces(pack);
      const compressed = compressPack(raw);
      const useCompression = compressed.length < raw.length;
      const payload = useCompression ? compressed : raw;
      const result = await this.transport.call({
        op: "put_chunk_pack",
        chunks: pack.map((piece) => piece.ref),
        compression: useCompression ? "zlib" : "none",
        uncompressed_size: raw.length
      }, Uint8Array.from(payload));
      if (result.response.result !== "chunks_stored" || result.response.chunks !== pack.length) {
        throw new Error("\u670D\u52A1\u5668\u6CA1\u6709\u786E\u8BA4\u538B\u7F29\u6570\u636E\u5305");
      }
      for (const piece of pack) missing.delete(piece.ref.hash);
      completed += pack.length;
      wireBytes += payload.length;
      rawBytes += raw.length;
      onProgress?.(completed, upload.length, wireBytes, rawBytes);
    }
  }
  reportProgress(progress) {
    this.activeProgress = progress;
    this.host.setSyncProgress(progress);
  }
  clearProgress(operation) {
    if (this.activeProgress?.operation !== operation) return;
    this.activeProgress = null;
    this.host.setSyncProgress(null);
  }
  reportTransportRetry(notice) {
    if (!this.activeProgress) return;
    const reason = notice.reason === "rate_limited" ? "\u670D\u52A1\u5668\u6B63\u5728\u9650\u6D41" : notice.reason === "network" ? "\u7F51\u7EDC\u6682\u65F6\u4E0D\u53EF\u7528" : "\u670D\u52A1\u5668\u6682\u65F6\u5FD9\u788C";
    this.reportProgress({
      ...this.activeProgress,
      detail: `${reason}\uFF0C${(notice.waitMs / 1e3).toFixed(1)} \u79D2\u540E\u81EA\u52A8\u7EE7\u7EED \xB7 \u5EFA\u8BAE ${notice.requestsPerSecond} \u8BF7\u6C42/\u79D2`
    });
  }
  async downloadFile(entry) {
    const peerCount = this.peers.activeCount();
    const parts = await Promise.all(entry.chunks.map(async (chunk) => {
      const sequence = this.downloadChunkSequence;
      this.downloadChunkSequence += 1;
      let payload = null;
      if (usePeerLane(sequence, peerCount)) payload = await this.peers.getChunk(chunk);
      if (!payload) {
        const result = await this.transport.call({ op: "get_chunk", hash: chunk.hash });
        if (result.response.result !== "chunk" || result.response.hash !== chunk.hash || result.response.size !== chunk.size || result.payload.length !== chunk.size) {
          throw new Error(`\u670D\u52A1\u5668\u8FD4\u56DE\u7684\u6570\u636E\u5757\u65E0\u6548\uFF1A${entry.path}`);
        }
        payload = result.payload;
      }
      if (hashBytes(payload) !== chunk.hash) throw new Error(`\u4E0B\u8F7D\u7684\u6570\u636E\u5757\u6821\u9A8C\u5931\u8D25\uFF1A${entry.path}`);
      this.downloadCompleted += payload.length;
      if (this.downloadTotal) this.reportProgress({
        operation: "pull",
        label: "\u6B63\u5728\u540C\u6B65\u65B0\u5185\u5BB9",
        completed: this.downloadCompleted,
        total: this.downloadTotal,
        detail: `\u4F20\u8F93\u6765\u6E90\uFF1A${this.peers.sourceLabel()} \xB7 ${formatBytes(this.downloadCompleted)}/${formatBytes(this.downloadTotal)}`
      });
      return payload;
    }));
    const total = parts.reduce((sum, part) => sum + part.length, 0);
    const bytes = new Uint8Array(total);
    let offset = 0;
    for (const part of parts) {
      bytes.set(part, offset);
      offset += part.length;
    }
    this.vault.verifyBytes(entry, bytes);
    return bytes;
  }
  async preparePeerDownload(head, entries) {
    const chunks = new Map(entries.flatMap((entry) => entry.chunks).map((chunk) => [chunk.hash, chunk]));
    this.downloadCompleted = 0;
    this.downloadTotal = [...chunks.values()].reduce((sum, chunk) => sum + chunk.size, 0);
    this.downloadChunkSequence = 0;
    if (!this.downloadTotal) return;
    this.reportProgress({ operation: "pull", label: "\u6B63\u5728\u9009\u62E9\u4F20\u8F93\u6765\u6E90", completed: 0, total: this.downloadTotal, detail: "\u670D\u52A1\u5668" });
    await this.peers.prepare(head, this.downloadTotal, chunks.size);
    this.reportProgress({ operation: "pull", label: "\u6B63\u5728\u540C\u6B65\u65B0\u5185\u5BB9", completed: 0, total: this.downloadTotal, detail: `\u4F20\u8F93\u6765\u6E90\uFF1A${this.peers.sourceLabel()}` });
  }
  finishPeerDownload() {
    this.downloadCompleted = 0;
    this.downloadTotal = 0;
    this.downloadChunkSequence = 0;
    this.clearProgress("pull");
  }
  async readAuthoritativeChunk(hash, size) {
    const maximum = detectCapabilities().max_recommended_chunk_size;
    for (const entry of this.host.settings.baseManifest) {
      if (!entry.chunks.some((chunk) => chunk.hash === hash && chunk.size === size)) continue;
      if (!await this.vault.exists(entry.path)) continue;
      try {
        const described = await this.vault.describeWithPieces(entry.path, maximum);
        const piece = described.pieces.find((candidate) => candidate.ref.hash === hash && candidate.ref.size === size);
        if (piece) return piece.bytes;
      } catch {
      }
    }
    return null;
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
function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KiB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MiB`;
}
function formatCompressionRatio(wireBytes, rawBytes) {
  if (!rawBytes) return "100%";
  const ratio = wireBytes / rawBytes * 100;
  if (wireBytes > 0 && ratio < 1) return "<1%";
  return `${Math.round(ratio)}%`;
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
  syncProgress = null;
  syncState = "\u672A\u914D\u7F6E";
  syncDetail;
  progressListeners = /* @__PURE__ */ new Set();
  flushTimer = null;
  saveChain = Promise.resolve();
  pairingModal = null;
  eventsSinceProtectionScan = 0;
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
      if (this.engine.configured()) {
        this.engine.startPeerServices();
        void this.scanAndProtect(false);
      } else window.setTimeout(() => {
        void this.openPairing();
      }, 250);
    };
    if (this.app.workspace.layoutReady) start();
    else this.app.workspace.onLayoutReady(start);
  }
  onunload() {
    if (this.flushTimer !== null) window.clearTimeout(this.flushTimer);
    this.pairingModal?.close();
    this.engine?.stopPeerServices();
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
    this.engine?.stopPeerServices();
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
      const result = await this.engine.initialPull();
      this.engine.startPeerServices();
      return result;
    } catch (error) {
      this.engine.startPeerServices();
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
    this.syncState = state;
    this.syncDetail = detail;
    this.renderSyncStatus();
  }
  setSyncProgress(progress) {
    this.syncProgress = progress;
    this.renderSyncStatus();
    for (const listener of this.progressListeners) listener(progress);
  }
  onSyncProgress(listener) {
    this.progressListeners.add(listener);
    listener(this.syncProgress);
    return () => this.progressListeners.delete(listener);
  }
  renderSyncStatus() {
    if (!this.statusBar) return;
    this.statusBar.empty();
    this.statusBar.dataset.state = this.syncState;
    const progress = this.syncProgress;
    const percent = progress ? Math.max(0, Math.min(100, progress.total > 0 ? progress.completed / progress.total * 100 : 0)) : 0;
    this.statusBar.createSpan({
      cls: "knowledge-sync-status__label",
      text: progress ? `KS \xB7 ${progress.label} \xB7 ${Math.round(percent)}%` : this.syncDetail ? `KS \xB7 ${this.syncState} \xB7 ${truncate(this.syncDetail, 24)}` : `KS \xB7 ${this.syncState}`
    });
    if (progress) {
      const track = this.statusBar.createDiv({ cls: "knowledge-sync-status__track" });
      track.setAttribute("role", "progressbar");
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", "100");
      track.setAttribute("aria-valuenow", String(Math.round(percent)));
      track.createDiv({ cls: "knowledge-sync-status__fill", attr: { style: `width:${percent.toFixed(2)}%` } });
    }
    const description = progress?.detail ?? this.syncDetail;
    this.statusBar.setAttribute("aria-label", description ? `${progress?.label ?? this.syncState}\uFF1A${description}` : progress?.label ?? this.syncState);
    this.statusBar.title = description ?? progress?.label ?? this.syncState;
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
    this.addCommand({ id: "protect-now", name: "\u7ACB\u5373\u4FDD\u62A4\u5F85\u4E0A\u4F20\u53D8\u5316", callback: () => this.runVisible(() => this.protectDetectedChanges(), "\u4FDD\u62A4\u5B8C\u6210") });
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
    this.eventsSinceProtectionScan += 1;
    await this.engine.enqueue(path, kind);
    this.scheduleProtection();
  }
  scheduleProtection() {
    if (this.flushTimer !== null) window.clearTimeout(this.flushTimer);
    this.flushTimer = window.setTimeout(() => {
      this.flushTimer = null;
      void this.engine.flushProtection().then(async () => {
        if (this.eventsSinceProtectionScan >= 16) {
          this.eventsSinceProtectionScan = 0;
          if (await this.engine.scanForChanges()) await this.engine.flushProtection();
        }
        await this.refreshVersionViews();
      }).catch(() => void 0);
    }, this.settings.protectionDebounceMs);
  }
  async protectDetectedChanges() {
    await this.engine.scanForChanges();
    await this.engine.flushProtection();
    this.eventsSinceProtectionScan = 0;
  }
  async scanAndProtect(showNotice) {
    if (!this.engine.configured()) return;
    const count2 = await this.engine.scanForChanges();
    if (count2) await this.engine.flushProtection();
    this.eventsSinceProtectionScan = 0;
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
