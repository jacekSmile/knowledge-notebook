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
var knowledge_sync_crypto_bg_default = __toBinary("AGFzbQEAAAABmgIfYAAAYAF/AGABfwF/YAJ/fwBgAn9/AX9gA39/fwBgA39/fwF/YAR/f39/AGAEf39/fwF/YAV/f39/fwBgBX9/f39/AX9gBn9/f39/fwBgBn9/f39/fwF/YAd/f39/f39/AGAHf39/f39/fwF/YAh/f39/f39/fwBgC39/f39/f39/f39/AGALf39/f39/f39/f38Bf2AMf39/f39/f39/f39/AGARf39/f39/f39/f39/f39/f38AYAl/f39/f39+fn4AYAR/f39+AGAFf39/fn8AYAd/f39+f39/AX9gBH9/fn8AYAl/f35/f39/f38AYAR/f35+AGAIf35/f39/f38Bf2AFf35+fn4AYAR/fH9/AX9gAnx/AX8CiAIEHS4va25vd2xlZGdlX3N5bmNfY3J5cHRvX2JnLmpzGl9fd2JpbmRnZW5fb2JqZWN0X2Ryb3BfcmVmAAEdLi9rbm93bGVkZ2Vfc3luY19jcnlwdG9fYmcuanMmX193YmdfZ2V0UmFuZG9tVmFsdWVzXzNmNDRiNzAwMzk1MDYyZTUAAx0uL2tub3dsZWRnZV9zeW5jX2NyeXB0b19iZy5qcydfX3diZ19fX3diaW5kZ2VuX3Rocm93XzM0NGY0MmQzMjExYzQ3NjUAAx0uL2tub3dsZWRnZV9zeW5jX2NyeXB0b19iZy5qcxxfX3diZ19FcnJvcl85MmIyOWIwNTQ4ZjhiNzQ2AAQDkgSQBAUFDxoHAwcHEAgJFgIDDwMJBQcTBQMFBQUFCgsCAg0NCxkeAwcFDQkGCQMDBQsHBRsFBA0GBhcFCwUEBQMJBAMGBwgdCQMFAxkBAhULBgUbDQUFAQEFHQwDAwMFBQMOAQMWBQYFDQMFBwMEDQcEBgMWCAEBAwUNBgEFBgYBAgkEDQEEBQUDAgIFBQUDAwwWFgMFBQkDBAcFCxUWBAQGBxQFBQMFBwMDAg0NEhIHAgMNFgUDEhIIAwcHBwcLAwsHBAcFAwQEBAoHCAYEBwQFBAQFBAQWFgUEBQULCgUPBQIEBAYEAgIFAQcHBQEGBQUFDQcFBQUEAwkKCwQEBQICCwoVEQkJDgUECwsLCwEBAQMECQkJCQsEAgcHBwIEAwIEAgQFAQUDBAQHHAEFAxYDBAQIBwEDBQcEBAQEBAYGAQEGAwMBBQQBGAUJBQYGBAQBBgEDAwUFBAQEBgQFBAMEBAQFBQUFBAQCBAcDBAQEAwMDBwEBBAQFBAQEBgUECwsKBAEaBAQDCAECAwMFAQEBAwMDAwMEBAQBAQEBAQEBAQMBBAEDBQQDAwQDAwIFAwMGCQQEBAQECAMDAwMDAwMDAwMDBAEEBAQEBAQDBAQEBAQGBQMGBgMGAAYBAQYCBAQEBAMEAwQEAAMABAQEAwMDBAQGBAQEBAQEAwMBAwEDBAEBAwMBAgQAAgICAgICAAUFAAQHAXABmQGZAQUDAQASBhkDfwFBgIDAAAt/AEG848QAC38AQeDjxAALB6UEFgZtZW1vcnkCAB5fX3diZ19jbGllbnRjcnlwdG9zZXNzaW9uX2ZyZWUAxgEQYmFzZTY0dXJsX2VuY29kZQCnAhNjaHVua19tYW5pZmVzdF9qc29uADEbY2xpZW50Y3J5cHRvc2Vzc2lvbl9kZWNyeXB0ALsBG2NsaWVudGNyeXB0b3Nlc3Npb25fZW5jcnlwdAC8ARdjbGllbnRjcnlwdG9zZXNzaW9uX25ldwD/ASJjbGllbnRjcnlwdG9zZXNzaW9uX3JlYWRfaGFuZHNoYWtlAL0BI2NsaWVudGNyeXB0b3Nlc3Npb25fd3JpdGVfaGFuZHNoYWtlAL4BDWNvbXByZXNzX3BhY2sAxQEUY3JlYXRlX2NsaWVudF9idW5kbGUADA9kZWNvbXByZXNzX3BhY2sAxAEWZGVzY3JpYmVfY2xpZW50X2J1bmRsZQCbAQpoYXNoX2J5dGVzAOkBHnJpbmdfY29yZV8wXzE3XzE0X19ibl9tdWxfbW9udADBAQ9fX2Fib3J0X2hhbmRsZXIDARVfX2luc3RhbmNlX3Rlcm1pbmF0ZWQDAhFfX3diaW5kZ2VuX2V4cG9ydADGAx9fX3diaW5kZ2VuX2FkZF90b19zdGFja19wb2ludGVyAN8DEl9fd2JpbmRnZW5fZXhwb3J0MgD8AhJfX3diaW5kZ2VuX2V4cG9ydDMArwMSX193YmluZGdlbl9leHBvcnQ0AIkDCawCAQBBAQuYAbcDuAPQAbYDnQO9AuIChgPQAvYDywOcA84C0gHTA+AD+gKeA+sC9wP6A/kD+AOfA9ED0AP7A6kDugORBKsDgwP8A6oDuwOSBOMDlwHEA64CpAG4AuUDvAOKBPcB9AGsA70DggK1Ar4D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IANqNgLsgAQgASABKAJcIANqIhVBgIACIBVBgIACSRs2AlwgCyADayELIAMgFGohFCADIAxqQf//AXEhDCAFQfn/A0kNACABIBQ2AlggASALNgJUIARBEGogASACQQAQFgJAIAQoAhBBAUcNACABQX82AgAgASAWNgIkDAgLAkAgBCgCFCIDDQAgASgCWCEUIAEoAlQhCwwBCyABIBY2AiQgA0EASg0KDAcLIAtBA0sNAAsLQQAhDyALRQ0AA0AgEyABKALkgAQiA0H//wNxaiABKAI8IAxqLQAAIgU6AAAgASABKALsgARBAWo2AuyABCABIANBAWoiETYC5IAEIAEgASgC8IAEQX9qIhU2AvCABCATIAEvAeiABGoiECAQLQAAQQF2OgAAAkAgFQ0AIAEgETYC6IAEIAFBCDYC8IAEIAEgA0ECajYC5IAECyABKAI4IAVBAXRqIgMgAy8BAEEBajsBACABIAEoAlxBAWoiA0GAgAIgA0GAgAJJGzYCXCALQX9qIQsgFEEBaiEUAkACQCABKALkgARB+f8DSQ0AIAEgFDYCWCABIAs2AlQgBEEIaiABIAJBABAWIAQoAghBAXENASAEKAIMIgMNBCABKAJYIRQgASgCVCELCyAMQQFqQf//AXEhDCALRQ0CDAELCwsgASAWNgIkIAFBfzYCAAwDCyABIBY2AiQgA0EATA0CDAULIAEgFDYCWCABIA82AlQgASAWNgIkDAQLIAFB5ABqIQggAUE8aiEUIAEoAhQhEyABKAIQIRcgAS0ANyEYIAEoAlghDyABKAJUIQsgAigCECEHQQAhFgNAAkAgByAWSw0AIAEtADZFDQMgC0UNAwtBggIgC2siAyAHIBZrIgUgAyAFSRshDAJAAkACQAJAAkAgASgCXCALakECSQ0AIAwNAQsCQCAMIBZqIg0gDEkNACANIAdNDQILIBYgDSAHQdDRwAAQywEACwJAIAwgFmoiECAMSQ0AIBAgB00NAgsgFiAQIAdBsNLAABDLAQALAkAgDEUNACAGIBZqIRAgCyAPaiERQQAhAwNAIBQoAgAgESADaiIWQf//AXEiBWogECADai0AACIVOgAAAkAgBUGBAk8NACAUKAIAIAVqIBU6AICAAgsCQCALIANqIAEoAlxqQQFqQQJNDQAgASgCQCAWQX5qIgVB//8BcSISQQF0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AABBAXY6AAACQCAMDQAgASAQNgLogAQgAUEINgLwgAQgASAFQQJqNgLkgAQLQQEhBSABKAI4IANBAXRqIgMgAy8BAEEBajsBAEEAIRMLAkAgCyAFTw0AQeDRwABBL0GQ0sAAEKcDAAsgBSAPaiEPIAEgASgCXCAFaiIDQYCAAiADQYCAAkkbNgJcIAsgBWshCyABKALkgAQhAwJAAkAgASgC7IAEIgVBgPgBSw0AIANB+P8DTQ0CDAELIANB+P8DSw0AIANB8wBsQQd2IAVJDQELIAEgDzYCWCABIAs2AlQgASAWNgIkIARBGGogASACQQAQFgJAIAQoAhhBAUcNACABIBM2AhQgASAXNgIQIAEgGDoANwwCCyAEKAIcIgNFDQALIAEgEzYCFCABIBc2AhAgASAYOgA3IANBAEoNAwsgACABKAIoNgIIIAAgASgCJDYCBCAAIAEoAgA2AgAMBAsgASAPNgJYIAEgCzYCVCABIBY2AiQgASAYOgA3IAEgEzYCFCABIBc2AhAMAQsgASAINgJYIAEgCTYCVCABIAU2AiQgASAKNgLsgAQLIAIoAhAhAyABLQAJQTBxRQ0AAkAgASgCJCIFIANLDQAgASgCICELIARBJjYCKCAEIAs2AiwgBEEoaiAGIAUQ/gIgASAEKAIsNgIgDAELQQAgBSADQcDRwAAQywEACwJAIAEtADYiBUUNACADIAEoAiRHDQAgASgCVCABKAIccg0AIAQgASACIAUQFgJAIAQoAgBBAUcNACABQX82AgAgAEF/NgIAIAAgASkCJDcCBAwCCwJAIAQoAgRBAEgNACABIAEtADYiA0EERjoANSADQQNHDQEgASgCREEAQYCABPwLACABKAJAQQBBgIAE/AsAIAFBADYCXAwBCyAAIAEoAig2AgggACABKAIkNgIEIAAgASgCADYCAAwBCyAAIAIgARDZASABIAAoAgA2AgALIARBMGokAAu1NwELfyABLQAMIQIQiQRB+ABBBBDhAyEDAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAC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ACAFNgKM5URBACAJNgKE5URBACAGNgKA5URBAEGQ5cQANgKc5URBAEGY5cQANgKk5URBAEGQ5cQANgKY5URBAEGg5cQANgKs5URBAEGY5cQANgKg5URBAEGo5cQANgK05URBAEGg5cQANgKo5URBAEGw5cQANgK85URBAEGo5cQANgKw5URBAEG45cQANgLE5URBAEGw5cQANgK45URBAEHA5cQANgLM5URBAEG45cQANgLA5URBAEHI5cQANgLU5URBAEHA5cQANgLI5URBAEHQ5cQANgLc5URBAEHI5cQANgLQ5URBAEHQ5cQANgLY5URBAEHY5cQANgLk5URBAEHY5cQANgLg5URBAEHg5cQANgLs5URBAEHg5cQANgLo5URBAEHo5cQANgL05URBAEHo5cQANgLw5URBAEHw5cQANgL85URBAEHw5cQANgL45URBAEH45cQANgKE5kRBAEH45cQANgKA5kRBAEGA5sQANgKM5kRBAEGA5sQANgKI5kRBAEGI5sQANgKU5kRBAEGI5sQANgKQ5kRBAEGQ5sQANgKc5kRBAEGY5sQANgKk5kRBAEGQ5sQANgKY5kRBAEGg5sQANgKs5kRBAEGY5sQANgKg5kRBAEGo5sQANgK05kRBAEGg5sQANgKo5kRBAEGw5sQANgK85kRBAEGo5sQANgKw5kRBAEG45sQANgLE5kRBAEGw5sQANgK45kRBAEHA5sQANgLM5kRBAEG45sQANgLA5kRBAEHI5sQANgLU5kRBAEHA5sQANgLI5kRBAEHQ5sQANgLc5kRBAEHI5sQANgLQ5kRBAEHY5sQANgLk5kRBAEHQ5sQANgLY5kRBAEHg5sQANgLs5kRBAEHY5sQANgLg5kRBAEHo5sQANgL05kRBAEHg5sQANgLo5kRBAEHw5sQANgL85kRBAEHo5sQANgLw5kRBAEH45sQANgKE50RBAEHw5sQANgL45kRBAEGA58QANgKM50RBAEH45sQANgKA50RBAEGI58QANgKU50RBAEGA58QANgKI50RBACAGQQ9qQXhxIgBBeGoiAjYCrOdEQQBBiOfEADYCkOdEQQAgBiAAayAJQVhqIgBqQQhqIgg2AqTnRCACIAhBAXI2AgQgBiAAakEoNgIEQQBBgICAATYCuOdEDAgLIAIgBk8NACAIIAJLDQAgACgCDCIIQQFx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AigCdEF/czYCdCACIAIoAnhBf3M2AnggAiACKAKAAUF/czYCgAEgAiACKAKEAUF/czYChAEgAiACKAKUAUF/czYClAEgAiACKAKYAUF/czYCmAEgAiACKAKgAUF/czYCoAEgAiACKAKkAUF/czYCpAEgAiACKAK0AUF/czYCtAEgAiACKAK4AUF/czYCuAEgAiACKALAAUF/czYCwAEgAiACKALEAUF/czYCxAEgAiACKALUAUF/czYC1AEgAiACKALYAUF/czYC2AEgAiACKALgAUF/czYC4AEgAiACKALkAUF/czYC5AEgAiACKAL0AUF/czYC9AEgAiACKAL4AUF/czYC+AEgAiACKAKAAkF/czYCgAIgAiACKAKEAkF/czYChAIgAiACKAKUAkF/czYClAIgAiACKAKYAkF/czYCmAIgAiACKAKgAkF/czYCoAIgAiACKAKkAkF/czYCpAIgAiACKAK0AkF/czYCtAIgAiACKAK4AkF/czYCuAIgAiACKALAAkF/czYCwAIgAiACKALEAkF/czYCxAIgAiACKALUAkF/czYC1AIgAiACKALYAkF/czYC2AIgAiACKALgAkF/czYC4AIgAiACKALkAkF/czYC5AIgAiACKAL0AkF/czYC9AIgAiACKAL4AkF/czYC+AIgAiACKAKAA0F/czYCgAMgAiACKAKEA0F/czYChAMgAiACKAKUA0F/czYClAMgAiACKAKYA0F/czYCmAMgAiACKAKgA0F/czYCoAMgAiACKAKkA0F/czYCpAMgAiACKAK0A0F/czYCtAMgAiACKAK4A0F/czYCuAMgAiACKALAA0F/czYCwAMgAiACKALEA0F/czYCxAMgAiACKALUA0F/czYC1AMgAiACKALYA0F/czYC2AMgACACQeAD/AoAACACQeADaiQADwsgAkH4ACAEEJYBIAFB4ABqIgcQYyAHIAcoAgBBf3M2AgAgAUHkAGoiByAHKAIAQX9zNgIAIAFB9ABqIgcgBygCAEF/czYCACABQfgAaiIBIAEoAgBBf3M2AgAgAkH4ACAEQQhqIgRBEEEGEEEgA0HAAGohAyAGQcQAaiEGDAALC+gaAQt/IwBB0CtrIgUkAEEAIQYgBUEMakEAQYQB/AsAIAVCADcDyAEgBUIANwPAASAFQgA3A7gBIAVCADcDsAEgBUIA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IABBKGoQlQEgAyABKQIAIhg3A1ggAyABKQIIIhk3A2AgAyABKQIgNwN4IAMgASkCGDcDcCADIAEpAhA3A2ggAyAYpyABKAIoajYCWCADIBmnIAEoAjBqNgJgIAMgAygCXCABKAIsajYCXCADIAMoAmQgASgCNGo2AmQgAyADKAJoIAEoAjhqNgJoIAMgAygCbCABKAI8ajYCbCADIAMoAnAgASgCQGo2AnAgAyADKAJ0IAEoAkRqNgJ0IAMgAygCeCABKAJIajYCeCADIAMoAnwgASgCTGo2AnwgA0GAAWogASABQShqEJUBIANB4ARqIANBCGoQXiADIAMpA5gFIAMpA5AFIAMpA4gFIAMpA4AFIhhCGoh8IhlCGYh8IhpCGoh8IhtCGYggAykDoAV8IhxCGoggAykDqAV8Ih1CGYhCE34gAykD4AQiHkL///8fg3wiH6dB////H3EiBDYCqAEgAyAfQhqIIAMpA+gEIB5CGoh8Ih5C////D4N8Ih8+AqwBIAMgAykD+AQgAykD8AQgHkIZiHwiHkIaiHwiIEIZiCAYQv///x+DfCIYp0H///8fcSIFNgK4ASADIBhCGoggGUL///8Pg3wiGD4CvAEgAyAgp0H///8PcSIGNgK0ASADIB2nQf///w9xIgc2AswBIAMgHqdB////H3EiCDYCsAEgAyAcp0H///8fcSIJNgLIASADIBunQf///w9xIgo2AsQBIAMgGqdB////H3EiCzYCwAEgA0HgBGogA0EwahBeIAMpA4gFIRkgAyADKQP4BCADKQPwBCADKQPoBCADKQPgBCIaQhqIfCIbQhmIfCIcQhqIfCIdQhmIIAMpA4AFIh5C////H4N8IiCnQf///x9xIgw2AuABIAMgAykDkAUgGSAeQhqIfCIZQhmIfCIep0H///8fcSINNgLoASADICBCGoggGUL///8Pg3wiGaciDjYC5AEgAyADKQOYBSAeQhqIfCIeQhmIIAMpA6AFfCIgQhqIIAMpA6gFfCIhQhmIQhN+IBpC////H4N8IhpCGoggG0L///8Pg3wiG6ciDzYC1AEgAyAap0H///8fcSIQNgLQASADIB2nQf///w9xIhE2AtwBIAMgIadB////D3EiEjYC9AEgAyAcp0H///8fcSITNgLYASADICCnQf///x9xIhQ2AvABIAMgHqdB////D3EiFTYC7AEgAyAYIBl9IAUgDGtB8P///wNqrSIYQhqIfELw////AXwiGUIZiCALIA1rQfD///8Daq18IhqnQf///x9xNgKQAiADIBpCGoggCiAVa0Hw////AWqtfCIap0H///8PcTYClAIgAyAaQhmIIAkgFGtB8P///wNqrXwiGqdB////H3E2ApgCIAMgHyAbfSAEIBBrQdD9//8Daq0iG0IaiHxC8P///wF8IhxCGYggCCATa0Hw////A2qtfCIdp0H///8fcTYCgAIgAyAaQhqIIAcgEmtB8P///wFqrXwiGqdB////D3E2ApwCIAMgHUIaiCAGIBFrQfD///8Baq18Ih2nQf///w9xNgKEAiADIB1CGYggGEL///8fg3wiGEIaiCAZQv///w+DfD4CjAIgAyAYp0H///8fcTYCiAIgAyAaQhmIQhN+IBtC////H4N8IhhCGoggHEL///8Pg3w+AvwBIAMgGKdB////H3E2AvgBIANBoAJqIANBCGogA0GAAWoQMyADQcgCaiADQTBqIANB2ABqEDMgAyADKQKgAiIYNwPwAiADIAMpAqgCIhk3A/gCIAMgAykCwAI3A5ADIAMgAykCuAI3A4gDIAMgAykCsAI3A4ADIAMgGKcgAygCyAIiBGo2AvACIAMgGacgAygC0AIiBWo2AvgCIAMgAygC9AIgAygCzAIiBmo2AvQCIAMgAygC/AIgAygC1AIiB2o2AvwCIAMgAygCgAMgAygC2AIiCGo2AoADIAMgAygChAMgAygC3AIiCWo2AoQDIAMgAygCiAMgAygC4AIiCmo2AogDIAMgAygCjAMgAygC5AIiC2o2AowDIAMgAygCkAMgAygC6AIiFmo2ApADIAMgAygClAMgAygC7AIiF2o2ApQDIAMgAygCsAIgCGtB8P///wNqrSIYQhqIIAMoArQCIAlrQfD///8Baq18IhlCGYggAygCuAIgCmtB8P///wNqrXwiGqdB////H3E2ArADIAMgAygCoAIgBGtB0P3//wNqrSIbQhqIIAMoAqQCIAZrQfD///8Baq18IhxCGYggAygCqAIgBWtB8P///wNqrXwiHadB////H3E2AqADIAMgGkIaiCADKAK8AiALa0Hw////AWqtfCIap0H///8PcTYCtAMgAyAdQhqIIAMoAqwCIAdrQfD///8Baq18Ih2nQf///w9xNgKkAyADIBpCGYggAygCwAIgFmtB8P///wNqrXwiGqdB////H3E2ArgDIAMgHUIZiCAYQv///x+DfCIYQhqIIBlC////D4N8PgKsAyADIBinQf///x9xNgKoAyADIBpCGoggAygCxAIgF2tB8P///wFqrXwiGKdB////D3E2ArwDIAMgGEIZiEITfiAbQv///x+DfCIYQhqIIBxC////D4N8PgKcAyADIBinQf///x9xNgKYAyADQeAEaiADQfACahBeIAMpA/gEIRogAykD8AQhGyADKQPoBCEcIAMpA+AEIRggAykDqAUhHSADKQOgBSEeIAMpA5gFIR8gAykDkAUhICADKQOIBSEhIAMpA4AFIRkgA0HgBGogA0GYA2oQXiADIAMpA5AFIAMpA4gFIAMpA4AFIiJCGoh8IiNCGYh8IiSnQf///x9xNgLYAyADIAMpA/AEIAMpA+gEIAMpA+AEIiVCGoh8IiZCGYh8IienQf///x9xNgLIAyADIAMpA5gFICRCGoh8IiSnQf///w9xNgLcAyADIAMpA/gEICdCGoh8IienQf///w9xNgLMAyADICRCGYggAykDoAV8IiSnQf///x9xNgLgAyADICdCGYggIkL///8fg3wiIkIaiCAjQv///w+DfD4C1AMgAyAip0H///8fcTYC0AMgAyAkQhqIIAMpA6gFfCIip0H///8PcTYC5AMgAyAiQhmIQhN+ICVC////H4N8IiJCGoggJkL///8Pg3w+AsQDIAMgIqdB////H3E2AsADIANB4ARqQeT8wAAgA0H4AWoQMyADQegDaiADQagBaiADQdABahAzIAMgAygC4AQgEGo2AuAEIAMgAygC5AQgD2o2AuQEIAMgAygC6AQgE2o2AugEIAMgAygC7AQgEWo2AuwEIAMgAygC8AQgDGo2AvAEIAMgAygC9AQgDmo2AvQEIAMgAygC+AQgDWo2AvgEIAMgAygC/AQgFWo2AvwEIAMgAygCgAUgFGo2AoAFIAMgAygChAUgEmo2AoQFIANBkARqIANB+AFqIANB4ARqEDMgA0G4BGogAiADQcADahAzIAAgAykCiAQ3AiAgACADKQKABDcCGCAAIAMpAvgDNwIQIAAgAykC8AM3AgggACADKQLoAzcCACAAIAMpApAENwIoIAAgAykCmAQ3AjAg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AkAgECgCBCICRQ0AIA8gAiAQKAIIENQDCyAAQYCAgIB4NgIAIABBgQQ7AQQgCCAGEIwDDAYLIABBgICAgHg2AgAgAEGBCjsBBCAEKAIAIgBFDQ4gBSAAEQEADA4LIABBgICAgHg2AgAgAEGBDDsBBCAGKAIAIgBFDQsgCCAAEQEADAsLIABBgICAgHg2AgAgAEGBCDsBBAJAIAooAgAiAEUNACAJIAARAQALIAooAgQiAEUNCSAJIAAgCigCCBDUAwwJCyAAQYCAgIB4NgIAIABBgQg7AQQCQCANKAIAIgBFDQAgDCAAEQEAC0EBIQAgDSgCBCICRQ0HDAYLIABBgICAgHg2AgAgAEGBCjsBBAJAIAsoAgAiAEUNACAOIAARAQALQQEhACALKAIEIgJFDQQMAwsgAEGAgICAeDYCACAAQYEKOwEEIA8gEBCMAwsCQCALKAIAIgBFDQAgDiAAEQEACyAHRSEAIAsoAgQiAg0BDAILAkACQCABKAIoIhMNAEEAIRMMAQsgDCATIAEoAiwgDSgCGBEFAEEBIRMLIAMgEzoAUCADIA02AkwgAyAMNgJIAkAgASgCMCINRQ0AIA4gDSABKAI0IAsoAhgRBQALIANBADoAXCADIAs2AlggAyAONgJUIANCADcDkAEgA0IANwOIASADQgA3A4ABIANCADcDeCADQgA3A3AgA0IANwNoIANCADcDYAJAAkACQCABKAI4IgxFDQAgASgCPCINQTlJDQFBACANQThByPLAABDLAQALIANBADoA0AEgA0IANwPIASADQgA3A8ABIANCADcDuAEgA0IANwOwASADQgA3A6gBIANCADcDoAEgA0IANwOYAQwBCwJAIA1FDQAgA0HgAGogDCAN/AoAAAsgA0EBOgCYASADIAMpA5ABNwDJASADIAMpA4gBNwDBASADIAMpA4ABNwC5ASADIAMpA3g3ALEBIAMgAykDcDcAqQEgAyADKQNoNwChASADIAMpA2A3AJkBCyADQQA6AJACIANCADcDiAIgA0IANwOAAiADQgA3A/gBIANCADcD8AEgA0IANwPoASADQgA3A+ABIANCADcD2AEgA0EAOgC/BCADQQA6AJ4EIANBADoA/QMgA0EAOgDcAyADQQA6ALsDIANBADoAmgMgA0EAOgD5AiADQQA6ANgCIANBADoAtwIgA0EAOgCWAgJAIAEoAkAiDUUNACADQQE6AJYCIAMgDSkAADcAlwIgAyANKQAINwCfAiADIA0pABA3AKcCIAMgDSkAGDcArwILAkAgASgCRCINRQ0AIANBAToAtwIgAyANKQAANwC4AiADIA0pAAg3AMACIAMgDSkAEDcAyAIgAyANKQAYNwDQAgsCQCABKAJIIg1FDQAgA0EBOgDYAiADIA0pAAA3ANkCIAMgDSkACDcA4QIgAyANKQAQNwDpAiADIA0pABg3APECCwJAIAEoAkwiDUUNACADQQE6APkCIAMgDSkAADcA+gIgAyANKQAINwCCAyADIA0pABA3AIoDIAMgDSkAGDcAkgMLAkAgASgCUCINRQ0AIANBAToAmgMgAyANKQAANwCbAyADIA0pAAg3AKMDIAMgDSkAEDcAqwMgAyANKQAYNwCzAwsCQCABKAJUIg1FDQAgA0EBOgC7AyADIA0pAAA3ALwDIAMgDSkACDcAxAMgAyANKQAQNwDMAyADIA0pABg3ANQDCwJAIAEoAlgiDUUNACADQQE6ANwDIAMgDSkAADcA3QMgAyANKQAINwDlAyADIA0pABA3AO0DIAMgDSkAGDcA9QMLAkAgASgCXCINRQ0AIANBAToA/QMgAyANKQAANwD+AyADIA0pAAg3AIYEIAMgDSkAEDcAjgQgAyANKQAYNwCWBAsCQCABKAJgIg1FDQAgA0EBOgCeBCADIA0pAAA3AJ8EIAMgDSkACDcApwQgAyANKQAQNwCvBCADIA0pABg3ALcECwJAIAEoAmQiDUUNACADQQE6AL8EIAMgDSkAADcAwAQgAyANKQAINwDIBCADIA0pABA3ANAEIAMgDSkAGDcA2AQLIANBADoA2AogA0IANwPQCiADIAY2AswKIAMgCDYCyAogASgCMCEIIAMgASkCGDcD+AogAyABKQIQNwPwCiADIAEpAgg3A+gKIAMgASkCADcD4AogASgCaCEGIAEoAmwhDSADQQA6AKgLIANCADcDoAsgAyARNgKcCyADIAc2ApgLIANBADoAkAsgA0IANwOICyADIBA2AoQLIAMgDzYCgAsgA0HgBGogBSAEIANByApqIAkgCiADQcgAaiADQdQAaiAIQQBHIANBmAFqIANB2AFqIAIgA0HgCmogA0GWAmogBkEBIAYbIA1BACAGGyADQYALahAXIAMtAOUEIQQgAy0A5AQhAgJAIAMoAuAEIgVBgICAgHhGDQAgAEEGaiADQeAEakEGckHiBfwKAAAgASgCICABKAIkEI0DIAAgBDoABSAAIAI6AAQgACAFNgIADAoLIAAgBDoABSAAIAI6AAQgAEGAgICAeDYCAAwICyAOIAIgCygCCBDUAwsCQCANKAIAIgJFDQAgDCACEQEACyANKAIEIgJFDQELIAwgAiANKAIIENQDCwJAIAooAgAiAkUNACAJIAIRAQALAkAgCigCBCICRQ0AIAkgAiAKKAIIENQDIABFDQMMAQsgAEUNAgsgBigCACIARQ0AIAggABEBAAsgBigCBCIARQ0AIAggACAGKAIIENQDCyAEKAIAIgBFDQAgBSAAEQEACwJAIAQoAgQiAEUNACAFIAAgBCgCCBDUAwsCQCABKAIAIgBFDQAgASgCBCAAQQEQ1AMLIAEoAgwiAEUNACABKAIQIABBAXRBARDUAwsgASgCICEAAkAgASgCJCIBKAIAIgRFDQAgACAEEQEACyABKAIEIgRFDQAgACAEIAEoAggQ1AMLIANBsAtqJAALgRQCGH8qfiMAQYABayICJAAgAkEwaiABEF4gAikDeCEaIAIpA3AhGyACKQNoIRwgAikDYCEdIAIpA1ghHiACKQNIIR8gAikDQCEgIAIpAzghISACKQMwISIgAikDUCEjIAJBMGogAUEoahBeIAIpA3ghJCACKQNwISUgAikDaCEmIAIpA2AhJyACKQNYISggAikDSCEpIAIpA0AhKiACKQM4ISsgAikDMCEsIAIpA1AhLSACQTBqIAFB0ABqEF4gAikDeCEuIAIpA3AhLyACKQNoITAgAikDYCExIAIpA0ghMiACKQNAITMgAikDMCE0IAIpAzghNSACKQNQITYgAikDWCE3IAIgASkCACI4NwMIIAIgASkCCCI5NwMQIAIgASkCIDcDKCACIAEpAhg3AyAgAiABKQIQNwMYIAIgOKcgASgCKGo2AgggAiA5pyABKAIwajYCECACIAIoAgwgASgCLGo2AgwgAiACKAIUIAEoAjRqNgIUIAIgAigCGCABKAI4ajYCGCACIAIoAhwgASgCPGo2AhwgAiACKAIgIAEoAkBqNgIgIAIgAigCJCABKAJEajYCJCACIAIoAiggASgCSGo2AiggAiACKAIsIAEoAkxqNgIsIAJBMGogAkEIahBeIAIpA3ghOiACKQNwITsgAikDaCE8IAIpA2AhPSACKQNYIT4gAikDSCE/IAIpA0AhQCACKQM4IUEgAikDMCE4IAIpA1AhOSAAICkgKiArICxCGoh8IitCGYh8IipCGoh8IilCGYggLUL///8fg3wiQkIaiCAoIC1CGoh8Ii1C////D4N8IiggHyAgICEgIkIaiHwiIUIZiHwiIEIaiHwiH0IZiCAjQv///x+DfCJDQhqIIB4gI0IaiHwiI0L///8Pg3wiHn0gQqdB////H3EiASBDp0H///8fcSIDa0Hw////A2qtIkJCGoh8QvD///8BfCJDQhmIICcgLUIZiHwiLadB////H3EiBCAdICNCGYh8IiOnQf///x9xIgVrQfD///8Daq18Ih1CGoggJiAtQhqIfCItp0H///8PcSIGIBwgI0IaiHwiI6dB////D3EiB2tB8P///wFqrXwiHEIZiCAlIC1CGYh8Ii2nQf///x9xIgggGyAjQhmIfCIjp0H///8fcSIJa0Hw////A2qtfCIbQhqIICQgLUIaiHwiLadB////D3EiCiAaICNCGoh8IiOnQf///w9xIgtrQfD///8Baq18IhqnQf///w9xIgw2AnQgACAbp0H///8fcSINNgJwIAAgHKdB////D3EiDjYCbCAAIB2nQf///x9xIg82AmggACAtQhmIQhN+ICxC////H4N8IixCGoggK0L///8Pg3wiLSAjQhmIQhN+ICJC////H4N8IiJCGoggIUL///8Pg3wiI30gLKdB////H3EiECAip0H///8fcSIRa0HQ/f//A2qtIiJCGoh8QvD///8BfCIsQhmIICqnQf///x9xIhIgIKdB////H3EiE2tB8P///wNqrXwiG0IaiCApp0H///8PcSIUIB+nQf///w9xIhVrQfD///8Baq18IhxCGYggQkL///8fg3wiHUIaiCBDQv///w+DfCIfPgJkIAAgHadB////H3EiFjYCYCAAIBynQf///w9xIhc2AlwgACAbp0H///8fcSIYNgJYIAAgGkIZiEITfiAiQv///x+DfCIiQhqIICxC////D4N8Iiw+AlQgACAip0H///8fcSIZNgJQIAAgCiALaiIKNgJMIAAgCCAJaiIINgJIIAAgBiAHaiIGNgJEIAAgBCAFaiIENgJAIAAgKKcgHqdqIgU2AjwgACABIANqIgE2AjggACAUIBVqIgM2AjQgACASIBNqIgc2AjAgACAtpyAjp2oiCTYCLCAAIBAgEWoiCzYCKCAAIDdCAYYgNkIBhiIiQhqIfCIjQv///w+DIDVCAYYgNEIBhiItQhqIfCIaQhmIIDNCAYZ8IhtCGoggMkIBhnwiHEIZiCAiQv7//x+DfCIiQhqIfCAffSAip0H///8fcSAWa0Hw////A2qtIiJCGoh8QvD///8BfCIdQhmIICNCGYggMUIBhnwiI6dB////H3EgD2tB8P///wNqrXwiHqdB////H3E2ApABIAAgGkL///8PgyAsfSAjQhqIIDBCAYZ8IiNCGYggL0IBhnwiLEIaiCAuQgGGfCIaQhmIQhN+IC1C/v//H4N8Ii1CGoh8IC2nQf///x9xIBlrQdD9//8Daq0iLUIaiHxC8P///wF8Ih9CGYggG6dB////H3EgGGtB8P///wNqrXwiG6dB////H3E2AoABIAAgHkIaiCAjp0H///8PcSAOa0Hw////AWqtfCIjp0H///8PcTYClAEgACAbQhqIIBynQf///w9xIBdrQfD///8Baq18IhunQf///w9xNgKEASAAICNCGYggLKdB////H3EgDWtB8P///wNqrXwiI6dB////H3E2ApgBIAAgG0IZiCAiQv///x+DfCIiQhqIIB1C////D4N8PgKMASAAICKnQf///x9xNgKIASAAICNCGoggGqdB////D3EgDGtB8P///wFqrXwiIqdB////D3E2ApwBIAAgIkIZiEITfiAtQv///x+DfCIiQhqIIB9C////D4N8PgJ8IAAgIqdB////H3E2AnggACA/IEAgQSA4QhqIfCIiQhmIfCIjQhqIfCIsQhmIIDlC////H4N8Ii2nQf///x9xIAFrQfD///8Daq0iGkIaiCAtQhqIID4gOUIaiHwiLUL///8Pg3ynIAVrQfD///8Baq18IjlCGYggPSAtQhmIfCItp0H///8fcSAEa0Hw////A2qtfCIbp0H///8fcTYCGCAAIBtCGoggPCAtQhqIfCItp0H///8PcSAGa0Hw////AWqtfCIbp0H///8PcTYCHCAAIBtCGYggOyAtQhmIfCItp0H///8fcSAIa0Hw////A2qtfCIbp0H///8fcTYCICAAIDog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ADcDeCADIAMpAig3A6ABIAMgAykCIDcDmAEgAyADKQIYNwOQASADIAMpAhA3A4gBIAMgAykCCDcDgAEgAyAyNwOoASADIDE3A7ABIAMgMDcDuAEgAyAvNwPAASADIC43A8gBIANBADoA1wEgA0EBNgLcAiADQoCAgICAIDcC1AIgAyACNgLQAiADQdgAaiEEQQEhAUEAIQUCQAJAA0ACQAJAIAENACADKALUAiADKALYAiIBTw0DIAMgAUF/aiICNgLYAiACQQN2IQYgAUGBAk8NBCADKALQAiAGai0AACACQQdxdkEBcSECDAELIANBADYC3AIgA0HQAmogARD9AUH/AXEiAkECRg0CCyACIAVzEK4DIQEgAygCgAEhBSADKAIwIQYgAygChAEhByADKAI0IQggAygCiAEhCSADKAI4IQogAygCjAEhCyADKAI8IQwgAygCkAEhDSADKAJAIQ4gAygClAEhDyADKAJEIRAgAygCmAEhESADKAJIIRIgAygCnAEhEyADKAJMIRQgAygCoAEhFSADKAJQIRYgAygCpAEhFyADKAJUIRggAygCqAEhGSADKAJYIRogAygCrAEhGyADKAJcIRwgAygCsAEhHSADKAJgIR4gAygCtAEhHyADKAJkISAgAygCuAEhISADKAJoISIgAygCvAEhIyADKAJsISQgAygCwAEhJSADKAJwISYgAygCxAEhJyADKAJ0ISggAygCyAEhKSADKAJ4ISogAyADKALMASIrIAMoAnwiLHNBACABQf8BcWsiAXEiLSAsczYCfCADICogKSAqcyABcSIsczYCeCADICggJyAocyABcSIqczYCdCADICYgJSAmcyABcSIoczYCcCADICQgIyAkcyABcSImczYCbCADICIgISAicyABcSIkczYCaCADICAgHyAgcyABcSIiczYCZCADIB4gHSAecyABcSIgczYCYCADIBwgGyAccyABcSIeczYCXCADIBogGSAacyABcSIcczYCWCADIBggFyAYcyABcSIaczYCVCADIBYgFSAWcyABcSIYczYCUCADIBQgEyAUcyABcSIWczYCTCADIBIgESAScyABcSIUczYCSCADIBAgDyAQcyABcSISczYCRCADIA4gDSAOcyABcSIQczYCQCADIAwgCyAMcyABcSIOczYCPCADIAogCSAKcyABcSIMczYCOCADIAggByAIcyABcSIKczYCNCADIAYgBSAGcyABcSIBczYCMCADIC0gK3M2AswBIAMgLCApczYCyAEgAyAqICdzNgLEASADICggJXM2AsABIAMgJiAjczYCvAEgAyAkICFzNgK4ASADICIgH3M2ArQBIAMgICAdczYCsAEgAyAeIBtzNgKsASADIBwgGXM2AqgBIAMgGiAXczYCpAEgAyAYIBVzNgKgASADIBYgE3M2ApwBIAMgFCARczYCmAEgAyASIA9zNgKUASADIBAgDXM2ApABIAMgDiALczYCjAEgAyAMIAlzNgKIASADIAogB3M2AoQBIAMgASAFczYCgAEgA0EwaiADQYABaiADQQhqEBUgAyACOgDXASADKALcAiEBIAIhBQwACwsgBRCuAyEBIAMoAoABIQIgAygCMCEFIAMoAoQBIQYgAygCNCEHIAMoAogBIQggAygCOCEJIAMoAowBIQogAygCPCELIAMoApABIQwgAygCQCENIAMoApQBIQ4gAygCRCEPIAMoApgBIRAgAygCSCERIAMoApwBIRIgAygCTCETIAMoAqABIRQgAygCUCEVIAMoAqQBIRYgAygCVCEXIAMoAqgBIRggAygCWCEZIAMoAqwBIRogAygCXCEbIAMoArABIRwgAygCYCEdIAMoArQBIR4gAygCZCEfIAMoArgBISAgAygCaCEhIAMoArwBISIgAygCbCEjIAMoAsABISQgAygCcCElIAMoAsQBISYgAygCdCEnIAMoAsgBISggAygCeCEpIAMgAygCzAEiKiADKAJ8IitzQQAgAUH/AXFrIgFxIiwgK3M2AnwgAyApICggKXMgAXEiK3M2AnggAyAnICYgJ3MgAXEiKXM2AnQgAyAlICQgJXMgAXEiJ3M2AnAgAyAjICIgI3MgAXEiJXM2AmwgAyAhICAgIXMgAXEiI3M2AmggAyAfIB4gH3MgAXEiIXM2AmQgAyAdIBwgHXMgAXEiH3M2AmAgAyAbIBogG3MgAXEiHXM2AlwgAyAZIBggGXMgAXEiG3M2AlggAyAXIBYgF3MgAXEiGXM2AlQgAyAVIBQgFXMgAXEiF3M2AlAgAyATIBIgE3MgAXEiFXM2AkwgAyARIBAgEXMgAXEiE3M2AkggAyAPIA4gD3MgAXEiEXM2AkQgAyANIAwgDXMgAXEiD3M2AkAgAyALIAogC3MgAXEiDXM2AjwgAyAJIAggCXMgAXEiC3M2AjggAyAHIAYgB3MgAXEiCXM2AjQgAyAFIAIgBXMgAXEiAXM2AjAgAyAsICpzNgLMASADICsgKHM2AsgBIAMgKSAmczYCxAEgAyAnICRzNgLAASADICUgInM2ArwBIAMgIyAgczYCuAEgAyAhIB5zNgK0ASADIB8gHHM2ArABIAMgHSAaczYCrAEgAyAbIBhzNgKoASADIBkgFnM2AqQBIAMgFyAUczYCoAEgAyAVIBJzNgKcASADIBMgEHM2ApgBIAMgESAOczYClAEgAyAPIAxzNgKQASADIA0gCnM2AowBIAMgCyAIczYCiAEgAyAJIAZzNgKEASADIAEgAnM2AoABIANBADoA1wEgAyADQdcBajYC0AIgA0HQAmohASADQdcBahD/AyADQdACaiAEEC8gAyADKQLwAjcDoAIgAyADKQLoAjcDmAIgAyADKQLgAjcDkAIgAyADKQLYAjcDiAIgAyADKQLQAjcDgAIgAyADKQKYAzcDyAIgAyADKQKQAzcDwAIgAyADKQKIAzcDuAIgAyADKQKAAzcDsAIgAyADKQL4AjcDqAIgA0HQAmogA0GAAmpBBRBgIANB2AFqIANB0AJqIANBqAJqEDMgA0HQAmogA0EwaiADQdgBahAzIAAgA0HQAmoQSyADQaADaiQADwsgBkEgQYz9wAAQ1wIAC4YQASh/IwBB0AFrIgMkACAAKAIwIgRBf3MhBQJAAkACQAJAIAAtAIABIgZFDQACQCACQcAAIAZrIgdB/wFxIghNDQAgAiAIa0E/akEGdiAFSw0CCwJAIAIgB0kNACAHQQNxIQlBACEIAkACQCAGQT9zQQNJDQAgACAGaiEKIAdB/ABxIQtBACEIA0AgASAIaiIFIAogCGoiDEHAAGotAAAgBS0AAHM6AAAgBUEBaiINIAxBwQBqLQAAIA0tAABzOgAAIAVBAmoiDSAMQcIAai0AACANLQAAczoAACAFQQNqIgUgDEHDAGotAAAgBS0AAHM6AAAgCyAIQQRqIghHDQALIAlFDQELIAEgCGohBSAIIAZqIABqQcAAaiEIA0AgBSAILQAAIAUtAABzOgAAIAVBAWohBSAIQQFqIQggCUF/aiIJDQALCyACIAdrIQIgASAHaiEBDAMLAkAgAkUNACACQQNxIQlBACEIAkAgAkEESQ0AIAAgBmohCiACQfz///8HcSELQQAhCANAIAEgCGoiBSAKIAhqIgxBwABqLQAAIAUtAABzOgAAIAVBAWoiDSAMQcEAai0AACANLQAAczoAACAFQQJqIg0gDEHCAGotAAAgDS0AAHM6AAAgBUEDaiIFIAxBwwBqLQAAIAUtAABzOgAAIAsgCEEEaiIIRw0ACyAJRQ0BCyABIAhqIQUgCCAGaiAAakHAAGohCANAIAUgCC0AACAFLQAAczoAACAFQQFqIQUgCEEBaiEIIAlBf2oiCQ0ACwsgBiACaiEODAMLIAJBP2pBBnYgBU0NAQtB0PPAAEErIANBzwFqQcDzwABB/PPAABDMAgALIAJBP3EhDgJAIAJBBnYiD0UNACAAKAI8IRAgACgCOCERIAAoAjQhEiAAKAIsIRMgACgCKCEUIAAoAiQhFSAAKAIgIRYgACgCHCEXIAAoAhghGCAAKAIUIRkgACgCECEaIAAoAgwhGyAAKAIIIRwgACgCBCEdIAAoAgAhHkEAIR8DQEEKISAgHiENIBohBSAEIQogFiELIB0hBiAZIQggEiEHIBUhISAcISIgGCEMIBEhIyAUISQgGyElIBchCSAQISYgEyEnA0AgJiAJICVqIiVzQRB3IiYgJ2oiJyAJc0EMdyIJICVqIiggCiAFIA1qIg1zQRB3IgogC2oiCyAFc0EMdyIFIA1qIg0gCnNBCHciCiALaiILIAVzQQd3IgVqIiUgIyAMICJqIiJzQRB3IiMgJGoiJCAMc0EMdyIMICJqIiIgI3NBCHciKXNBEHciIyAHIAggBmoiBnNBEHciByAhaiIhIAhzQQx3IgggBmoiBiAHc0EIdyIHICFqIipqIiEgBXNBDHciBSAlaiIlICNzQQh3IiMgIWoiISAFc0EHdyEFICggJnNBCHciJiAnaiInIAlzQQd3IgkgImoiIiAHc0EQdyIHIAtqIgsgCXNBDHciCSAiaiIiIAdzQQh3IgcgC2oiCyAJc0EHdyEJICkgJGoiJCAMc0EHdyIMIAZqIgYgCnNBEHciCiAnaiInIAxzQQx3IgwgBmoiBiAKc0EIdyIKICdqIicgDHNBB3chDCAmICogCHNBB3ciCCANaiINc0EQdyImICRqIiQgCHNBDHciCCANaiINICZzQQh3IiYgJGoiJCAIc0EHdyEIICBBf2oiIA0ACyADICYgEGo2AkQgAyAjIBFqNgJAIAMgByASajYCPCADIAogBGo2AjggAyAnIBNqNgI0IAMgJCAUajYCMCADICEgFWo2AiwgAyALIBZqNgIoIAMgCSAXajYCJCADIAwgGGo2AiAgAyAIIBlqNgIcIAMgBSAaajYCGCADICUgG2o2AhQgAyAiIBxqNgIQIAMgBiAdajYCDCADIA0gHmo2AgggAyABIB9BBnRqIg0pADg3A4ABIAMgDSkAMDcDeCADIA0pACg3A3AgAyANKQAgNwNoIAMgDSkAGDcDYCADIA0pABA3A1ggAyANKQAINwNQIAMgDSkAADcDSCADQgA3A8ABIANCADcDuAEgA0IANwOwASADQgA3A6gBIANCADcDoAEgA0IANwOYASADQgA3A5ABIANCADcDiAFBACEFA0AgA0GIAWogBWoiCCADQQhqIAVqIgwtAAAgA0HIAGogBWoiCS0AAHM6AAAgCEEBaiAMQQFqLQAAIAlBAWotAABzOgAAIAVBAmoiBUHAAEcNAAsgDSADKQPAATcAOCANIAMpA7gBNwAwIA0gAykDsAE3ACggDSADKQOoATcAICANIAMpA6ABNwAYIA0gAykDmAE3ABAgDSADKQOQATcACCANIAMpA4gBNwAAIARBAWohBCAPIB9BAWoiH0cNAAsgACAENgIwCyAORQ0AIAJBwP///wdxIQYgACAAQcAAahBJIAJBA3EhCUEAIQgCQCAOQQRJDQAgASAGaiEKIAJBPHEhC0EAIQgDQCAKIAhqIgUgACAIaiIMQcAAai0AACAFLQAAczoAACAFQQFqIg0gDEHBAGotAAAgDS0AAHM6AAAgBUECaiINIAxBwgBqLQAAIA0tAABzOgAAIAVBA2oiBSAMQcMAai0AACAFLQAAczoAACALIAhBBGoiCEcNAAsgCUUNAQsgASAIIAZqaiEFIAggAGpBwABqIQgDQCAFIAgtAAAgBS0AAHM6AAAgBUEBaiEFIAhBAWohCCAJQX9qIgkNAAsLIAAgDjoAgAEgA0HQAWokAAunDgIJfwN+QQAhBQJAAkAgAkEbTw0AQQAhBgwBC0EAIAJBZmoiByAHIAJLGyEIIABBA2ohB0EAIQVBACEJA0ACQCAFQRpqIAJNDQAgBSACQX5qIgcgB0EYcGtBGmogAkGUpsQAEMsBAAsCQCAJQSBqIgYgBEsNACADIAlqIgkgByABIAVqIgopAAAiDkI4hiIPQjqIp2otAAA6AAAgCUEEaiAHIA5CgICA+A+DQgiGIhBCIoinai0AADoAACAJQQFqIAcgDyAOQoD+A4NCKIaEIg9CNIinQT9xai0AADoAACAJQQJqIAcgDyAOQoCA/AeDQhiGIBCEhCIPQi6Ip0E/cWotAAA6AAAgCUEDaiAHIA9CKIinQT9xai0AADoAACAJQQZqIAcgDkIIiEKAgID4D4MgDkIYiEKAgPwHg4QgDkIoiEKA/gODIA5COIiEhCIOpyILQRZ2QT9xai0AADoAACAJQQdqIAcgC0EQdkE/cWotAAA6AAAgCUEFaiAHIA8gDoRCHIinQT9xai0AADoAACAJQQhqIAcgCkEGaikAACIOQjiGIg9COoinai0AADoAACAJQQlqIAcgDyAOQoD+A4NCKIaEIg9CNIinQT9xai0AADoAACAJQQpqIAcgDyAOQoCA/AeDQhiGIA5CgICA+A+DQgiGIhCEhCIPQi6Ip0E/cWotAAA6AAAgCUELaiAHIA9CKIinQT9xai0AADoAACAJQQxqIAcgEEIiiKdqLQAAOgAAIAlBDWogByAPIA5CCIhCgICA+A+DIA5CGIhCgID8B4OEIA5CKIhCgP4DgyAOQjiIhIQiDoRCHIinQT9xai0AADoAACAJQQ5qIAcgDqciC0EWdkE/cWotAAA6AAAgCUEPaiAHIAtBEHZBP3FqLQAAOgAAIAlBEGogByAKQQxqKQAAIg5COIYiD0I6iKdqLQAAOgAAIAlBEWogByAPIA5CgP4Dg0IohoQiD0I0iKdBP3FqLQAAOgAAIAlBEmogByAPIA5CgID8B4NCGIYgDkKAgID4D4NCCIYiEISEIg9CLoinQT9xai0AADoAACAJQRNqIAcgD0IoiKdBP3FqLQAAOgAAIAlBFGogByAQQiKIp2otAAA6AAAgCUEWaiAHIA5CCIhCgICA+A+DIA5CGIhCgID8B4OEIA5CKIhCgP4DgyAOQjiIhIQiDqciC0EWdkE/cWotAAA6AAAgCUEXaiAHIAtBEHZBP3FqLQAAOgAAIAlBFWogByAPIA6EQhyIp0E/cWotAAA6AAAgCUEYaiAHIApBEmopAAAiDkI4hiIPQjqIp2otAAA6AAAgCUEZaiAHIA8gDkKA/gODQiiGhCIPQjSIp0E/cWotAAA6AAAgCUEaaiAHIA8gDkKAgPwHg0IYhiAOQoCAgPgPg0IIhiIQhIQiD0IuiKdBP3FqLQAAOgAAIAlBG2ogByAPQiiIp0E/cWotAAA6AAAgCUEcaiAHIBBCIoinai0AADoAACAJQR1qIAcgDyAOQgiIQoCAgPgPgyAOQhiIQoCA/AeDhCAOQiiIQoD+A4MgDkI4iISEIg6EQhyIp0E/cWotAAA6AAAgCUEeaiAHIA6nIgpBFnZBP3FqLQAAOgAAIAlBH2ogByAKQRB2QT9xai0AADoAACAGIQkgBUEYaiIFIAhLDQIMAQsLIAkgCUEgaiAEQYSmxAAQywEACwJAAkACQAJAAkACQAJAAkACQAJAIAUgAiACQQNwIgxrIg1JDQAgBiELDAELIABBA2ohBwNAAkAgBUEDaiIKIAJNDQAgBSAFQQNqIAJB9KXEABDLAQALIAZBBGoiCyAESw0CIAMgBmoiCSAHIAEgBWoiBS0AACIGQQJ2ai0AADoAACAJQQNqIAcgBUECai0AACIIQT9xai0AADoAACAJQQJqIAcgBUEBai0AACIFQQJ0IAhBBnZyQT9xai0AADoAACAJQQFqIAcgBkEEdCAFQQR2QQ9xckE/cWotAAA6AAAgCyEGIAohBSAKIA1JDQALCyAMQX9qDgIBAgQLIAYgBkEEaiAEQeSlxAAQywEACwJAIAsgBE8NAEECIQkgAyALaiAAIAEgDWotAAAiBUH8AXFBAnZqLQADOgAAAkAgC0EBaiIHIARPDQAgBUEEdEEwcSEFDAMLIAcgBEHUpcQAENcCAAsgCyAEQcSlxAAQ1wIACyALIARPDQIgAyALaiAAQQNqIgkgASANaiIFLQAAIgZB/AFxQQJ2ai0AADoAACALQQFqIgcgBE8NAyADIAdqIAkgBkEEdCAFLQABIgVBBHZBD3FyQT9xai0AADoAACALQQJqIgcgBE8NBCAFQQJ0QTxxIQVBAyEJCyADIAdqIAAgBWotAAM6AAAgCyAJaiELCyALDwsgCyAEQZSlxAAQ1wIACyAHIARBpKXEABDXAgALIAcgBEG0pcQAENcCAAuIEQESfyMAQYADayIGJAAgBkEnaiABQcAAaiIHQYEB/AoAAAJAAkACQCABLQDmBQ0AIABBAjoAAiAAQYEGOwEADAELAkAgASgCpAIiCCABKAKIAkkNACAAQQU6AAIgAEGBBjsBAAwBCwJAAkAgASgChAIgCEEMbGoiCCgCCCIJDQBBACEIDAELIAgoAgQiCiAJQQF0aiELIAFBwQBqIQwgAUGBAWohDSABQSBqIQ4gAUGoAmohDyAGQeABakHAAGohECAGQagBakECaiERIAZB4AFqQQJqIRJBACEIA0ACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCAKLQAADgQBAgAEAQsgCi0AASETIAZCADcDkAIgBkIANwOIAiAGQgA3A4ACIAZCADcD+AEgBkIANwPwASAGQgA3A+gBIAZCADcD4AEgAS0A5QUhFEGsBSEVQZgCIQkCQAJAAkACQAJAAkAgEw4EBQABAwULIBRBAXENAQwDCyAUQQFxDQILQfMEIRUMAgtB8wQhFQtBjAIhCQtBACEUQQMhEwJAIAEgCWoiCS0ACEUNACABIBVqIhUtAABBAUcNACAGQSBqIAkoAgAgFUEBakE4IAZB4AFqQTggCSgCBCgCKBELACAGLQAgIhNBCEYNAyAGLQAhIRQLIAAgFDoAAiAAIBM6AAEgAEEBOgAADBELIAEoApgCIAEoApwCKAIQEQIAIAhqIAVLDQMCQCABLQDyBA0AIAZBEGogASgCmAIgASgC+AEgASgC/AEgASgCnAIoAhwRBwAgBi0AECIJQQhHDQULIAZBCGogASgCmAIgASgCnAIoAiARAwAgBigCDCIUIAhqIhYgFEkNBSAWIAVLDQUgBigCCCEXAkAgFEUNACAEIAhqIBcgFPwKAAALIAEoAjgiCCABKAI8IhUoAhQRAgAhCSAIIBUoAhgRAQAgCUHBAE8NBiAIIAwgCSAVKAIcIhURBQAgCCAXIBQgFREFACABKAI4IAxBwAAgASgCPCgCIBEFAAJAIAEoAhQiCUUNACABKAIQIQggCUEBdEF+aiEJAkADQCAILQAAIhNBAUcNASAIQQJqIQggCSEVIAlBfmohCSAVDQALCyATDQAgASgCOCIJIAEoAjwiFSgCFBECACEIIAZB4AFqQQBBgAH8CwAgCEHBAE8NCCAJIA0gCCAXIBRBAiAGQeABakHAACAQQcAAQQFBACAVKAIoERIAIA0gBikA4AE3AAAgDSAGKQDoATcACCANIAYpAPABNwAQIA0gBikA+AE3ABggDSAGKQCAAjcAICANIAYpAIgCNwAoIA0gBikAkAI3ADAgDSAGKQCYAjcAOCAGIBApABg3A8ABIAYgECkAEDcDuAEgBiAQKQAINwOwASAGIBApAAA3A6gBIAEoAiAgBkGoAWogASgCJCgCEBEDACABQQE6AEAgAUEBOgAwIAFCADcDKAsgAUEBOgCgAiAWIQgMDQsCQCABLQCUAg0AIABBADoAAiAAQYEGOwEADBALIAEoAowCIAEoApACKAIQEQIAIAhqIAVLDQcgBkEYaiABKAKMAiABKAKQAigCIBEDACAFIAhJDQggBkHgAWogDiAGKAIYIAYoAhwgBCAIaiAFIAhrEL8BAkAgBi0A4AFFDQAgBi8A4QEhCCAAQQE6AAAgACAIOwABDBALIAYoAuQBIAhqIQgMDAsgESASKQAANwAAIBEgEikACDcACCARIBIpABA3ABAgESASKQAYNwAYIBEgEikAIDcAICARIBIpACg3ACggESASKQAuNwAuIAYgBi8B4AE7AKgBIAEoAowCIAEoApACKAIsEQIAIhVBOU8NCCABKAI4IhMgASgCPCIUKAIUEQIAIQkgBkHgAWpBAEGAAfwLACAJQcEATw0JIBMgDSAJIAZBqAFqIBVBAiAGQeABakHAACAQQcAAQQFBACAUKAIoERIAIA0gBikA4AE3AAAgDSAGKQDoATcACCANIAYpAPABNwAQIA0gBikA+AE3ABggDSAGKQCAAjcAICANIAYpAIgCNwAoIA0gBikAkAI3ADAgDSAGKQCYAjcAOCAGIBApABg3A/gCIAYgECkAEDcD8AIgBiAQKQAINwPoAiAGIBApAAA3A+ACIAEoAiAgBkHgAmogASgCJCgCEBEDACABQQE6AEAgAUEBOgAwIAFCADcDKAwLCwJAIAotAAEiCUEKSQ0AIAlBCkGg7sAAENcCAAsgDyAJQSFsaiIJLQAADQkgAEEBOgACIABBgQY7AQAMDQsgAEGBCDsBAAwMCyAGLQARIQggACAJOgABIABBAToAACAAIAg6AAIMCwsgCCAWIAVB8O3AABDLAQALQQAgCUHAAEG48MAAEMsBAAtBACAIQcAAQajwwAAQywEACyAAQYEIOwEADAcLIAggBSAFQYDuwAAQywEAC0EAIBVBOEGQ7sAAEMsBAAtBACAJQcAAQajwwAAQywEACyAGIAkpABk3A/gBIAYgCSkAETcD8AEgBiAJKQAJNwPoASAGIAkpAAE3A+ABIA4gBkHgAWoQtgELIApBAmoiCiALRw0ACwsCQAJAAkAgAyAIakEQaiAFSw0AIAUgCEkNASAGQeABaiABQSBqIgkgAiADIAQgCGogBSAIaxC/ASAGLQDgAUUNAiAGLwDhASEIIABBAToAACAAIAg7AAEMAwsgAEGBCDsBAAwCCyAIIAUgBUGw7sAAEMsBAAsCQCAGKALkASAIaiIIQf//A0sNAAJAIAEoAqQCIAEoAogCQX9qRw0AIAkgAUHIAWogAUHgAWoQ7QELIABBADoAACAAIAg2AgQgAUEAOgDmBSABIAEoAqQCQQFqNgKkAgwCCyAAQYEIOwEACyAHIAZBJ2pBgQH8CgAACyAGQYADaiQAC7UQAQp/IwBBgAFrIgEkAAJAIAAQgAIiAg0AIABBADYCCAJAIAAoAhQiAiAAKAIQIgNPDQAgAEEMaiEEIAAoAgwhBUEAIQYDQEEAIANrIQcgAkEFaiECAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQANAAkACQCAFIAJqIghBe2otAAAiCUF3ag4lAQEJCQEJCQkJCQkJCQkJCQkJCQkJCQkBCQgJCQkJCQkJCQkJBgALIAlBpX9qDiEGCAgICAgICAgICAQICAgICAgIAggICAgIAwgICAgICAYICyAAIAJBfGo2AhQgByACQQFqIgJqQQVHDQAMEAsLIAAgAkF8aiIFNgIUIAUgA08NByAAIAJBfWoiCTYCFAJAIAhBfGotAABB9QBHDQAgCSAFIAMgBSADSxsiBUYNCCAAIAJBfmoiAzYCFCAIQX1qLQAAQewARw0AIAMgBUYNCCAAIAJBf2o2AhQgCEF+ai0AAEHsAEYNDAsgAUEJNgJ0IAFByABqIAQQ8gIgAUH0AGogASgCSCABKAJMEP0CIQIMDwsgACACQXxqIgU2AhQgBSADTw0HIAAgAkF9aiIJNgIUAkAgCEF8ai0AAEHyAEcNACAJIAUgAyAFIANLGyIFRg0IIAAgAkF+aiIDNgIUIAhBfWotAABB9QBHDQAgAyAFRg0IIAAgAkF/ajYCFCAIQX5qLQAAQeUARg0LCyABQQk2AnQgAUHYAGogBBDyAiABQfQAaiABKAJYIAEoAlwQ/QIhAgwOCyAAIAJBfGoiBTYCFCAFIANPDQcgACACQX1qIgk2AhQCQCAIQXxqLQAAQeEARw0AIAkgBSADIAUgA0sbIgVGDQggACACQX5qIgM2AhQgCEF9ai0AAEHsAEcNACADIAVGDQggACACQX9qIgM2AhQgCEF+ai0AAEHzAEcNACADIAVGDQggACACNgIUIAhBf2otAABB5QBGDQoLIAFBCTYCdCABQegAaiAEEPICIAFB9ABqIAEoAmggASgCbBD9AiECDA0LIAAgAkF8ajYCFAwDCwJAIAAoAgAgACgCCCICayAGQQFxIgVPDQAgACACIAVBAUEBEJQCIAAoAgghAgsCQCAFRQ0AIAAoAgQgAmogCjoAACACQQFqIQILIAAgAjYCCCAAIAAoAhRBAWo2AhRBACEHDAgLIAAgAkF8ajYCFCAEEIEBIgINCgwGCyAJQVBqQf8BcUEKTw0ECyAAEIoBIgJFDQQMCAsgAUEFNgJ0IAFBwABqIAQQ8gIgAUH0AGogASgCQCABKAJEEP0CIQIMBwsgAUEFNgJ0IAFB0ABqIAQQ8gIgAUH0AGogASgCUCABKAJUEP0CIQIMBgsgAUEFNgJ0IAFB4ABqIAQQ8gIgAUH0AGogASgCYCABKAJkEP0CIQIMBQsgAUEKNgJ0IAFBOGogBBDWAiABQfQAaiABKAI4IAEoAjwQ/QIhAgwEC0EBIQcCQCAGQQFxRQ0AIAohCQwBCwJAIAAoAggiAg0AQQAhAgwECyAAIAJBf2oiAjYCCCAAKAIEIAJqLQAAIQkLAkACQAJAAkACQAJAAkAgACgCFCICIAAoAhAiA0kNACAJIQoMAQsgACgCBCEGIAAoAgwhBSAAKAAIIQggCSEKA0ACQAJAAkACQAJAIAUgAmotAAAiCUF3ag4kAQEHBwEHBwcHBwcHBwcHBwcHBwcHBwcBBwcHBwcHBwcHBwcCAAsgCUHdAEYNAiAJQf0ARw0GIApB/wFxQfsARg0DDAYLIAAgAkEBaiICNgIUIAMgAkcNAwwECyAHQQFxRQ0FIAAgAkEBaiICNgIUDAULIApB/wFxQdsARw0DCyAAIAJBAWoiAjYCFAJAIAgNAEEAIQIMCgsgACAIQX9qIgg2AgggBiAIai0AACEKQQEhByACIANJDQALC0ECIQICQAJAIApB/wFxIgBB2wBGDQAgAEH7AEcNAUEDIQILIAEgAjYCdCABQTBqIAQQ1gIgAUH0AGogASgCMCABKAI0EP0CIQIMCAtBoLXAAEEoQci1wAAQpwMACyAHQQFxRQ0AQQchAiAKQf8BcSIAQdsARg0CIABB+wBGDQFBoLXAAEEoQdi1wAAQpwMACyAKQf8BcUH7AEcNAgJAIAIgA08NAANAAkACQCAFIAJqLQAAQXdqIglBGUsNAEEBIAl0QZOAgARxDQEgCUEZRw0AIAAgAkEBajYCFCAEEIEBIgINCQJAAkACQCAAKAIUIgIgACgCECIDTw0AIAQoAgAhBQNAAkAgBSACai0AAEF3ag4yAAADAwADAwMDAwMDAwMDAwMDAwMDAwMAAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwQDCyAAIAJBAWoiAjYCFCADIAJHDQALCyABQQM2AnQgAUEgaiAEENYCIAFB9ABqIAEoAiAgASgCJBD9AiECDAsLIAFBBjYCdCABQRhqIAQQ1gIgAUH0AGogASgCGCABKAIcEP0CIQIMCgsgACACQQFqIgI2AhQMBgsgAUERNgJ0IAFBCGogBBDWAiABQfQAaiABKAIIIAEoAgwQ/QIhAgwICyAAIAJBAWoiAjYCFCADIAJHDQALCyABQQM2AnQgAUEQaiAEENYCIAFB9ABqIAEoAhAgASgCFBD9AiECDAULQQghAgsgASACNgJ0IAEgBBDWAiABQfQAaiABKAIAIAEoAgQQ/QIhAgwDC0EBIQYgAiADSQ0ACwsgAUEFNgJ0IAFBKGogAEEMahDWAiABQfQAaiABKAIoIAEoAiwQ/QIhAgsgAUGAAWokACACC5oOAg1/AX4jAEHQAGsiASQAIAFBEGogACgCBCICIAAoAggiA0HUlcMAQQkQLQJAAkACQCABKAIQDQBBACEEAkAgAS0AHg0AIAEtAB0hBQJAAkAgASgCGCIERQ0AIAEoAkAhBgJAAkAgBCABKAJEIgdJDQAgBCAHRg0BDAcLIAYgBGosAABBQEgNBgsCQCAGIARqIghBf2osAAAiCUF/Sg0AAkACQCAIQX5qLQAAIgrAIgtBv39MDQAgCkEfcSEIDAELAkACQCAIQX1qLQAAIgrAIgxBv39MDQAgCkEPcSEIDAELIAhBfGotAABBB3FBBnQgDEE/cXIhCAsgCEEGdCALQT9xciEICyAIQQZ0IAlBP3FyIQkLIAVBAXENAQJAAkAgCUGAAU8NAEF/IQUMAQsCQCAJQYAQTw0AQX4hBQwBC0F9QXwgCUGAgARJGyEFCwJAIAUgBGoiBA0AQQAhBAwCCwJAAkAgBCAHSQ0AIAQgB0cNBwwBCyAGIARqLAAAQUBIDQYLIAYgBGoiBUF/aiwAAEF/Sg0BIAVBfmosAABBv39KGgwBC0EAIQQgBUEBcUUNAQsgASAENgIIQQEhBAsgASAENgIEDAELIAFBGGohBCABKAJMIQcgASgCSCEJIAEoAkQhBiABKAJAIQUCQCABKAI0QX9GDQAgAUEEaiAEIAUgBiAJIAdBABCEAQwBCyABQQRqIAQgBSAGIAkgB0EBEIQBCwJAAkACQAJAAkACQCABKAIEQQFHDQAgASgCCCIKQQlqIgkhBANAAkAgBEUNAAJAIAQgA0kNACADIARGDQEMCAsgAiAEaiwAAEFASA0HCwJAAkACQCADIARHDQAgAyEHDAELIAIgBGotAABBUGpB/wFxQQpJDQEgBCEHCyAERQ0DAkACQCADIAdLDQAgAyAHRw0BDAULIAIgB2osAABBv39KDQQLIAIgAyAHIANB8JXDABCzAwALIARBAWohBAwACwtBACEGDAELQQAhBiADIAdrQQhJDQAgAiAHaiIIKQAAQqDGvePWrpu3IFINACAHQQhqIgwhBQJAAkACQAJAA0ACQCAFRQ0AAkAgBSADSQ0AIAMgBUYNAQwJCyACIAVqLAAAQUBIDQgLAkACQAJAAkAgAyAFRw0AIAMhBQwBCyACIAVqLQAAQVBqQf8BcUEKSQ0BIAUgA0kNCAsgByAJSQ0DIAlFDQEgAiAJaiwAAEG/f0oNAQwDCyAFQQFqIQUMAQsLAkAgBEUNACAILAAAQUBIDQELIAIgCWohBAJAAkACQCAHIAlrIgsOAgcAAQsgBC0AACINQVVqDgMHAQcBCyAELQAAIQ0LIAQgDUH/AXFBK0YiCWohBCALIAlrIghBCUkNAUEAIQkDQCAIRQ0DIAmtQgp+Ig5CIIinDQQgBC0AAEFQaiILQQlLDQQgBEEBaiEEIAhBf2ohCCALIA6naiIJIAtPDQAMBAsLIAIgAyAJIAdBkJbDABCzAwALAkAgCA0AQQAhCQwBC0EAIQkDQCAELQAAQVBqIgtBCUsNAiAEQQFqIQQgCyAJQQpsaiEJIAhBf2oiCA0ACwsCQAJAIAwgBUsNAAJAIAxFDQACQCADIAxLDQAgBSADRg0DDAILIAUgA0cNASACIAxqLAAAQUBIDQEMAgsgBSADRg0BCyACIAMgDCAFQaCWwwAQswMACyACIAxqIQQCQAJAAkAgAyAMayIFDgIEAAELIAQtAAAiC0FVag4DBAEEAQsgBC0AACELC0EAIQhBf0EAIAtB/wFxQStGIgYbIQsgBCAGaiEEAkACQCAFIAZrIgVBCUkNACAHIAtrQQhqIQUDQCADIAVGDQJBACEGIAitQgp+Ig5CIIinDQQgBC0AAEFQaiIHQQlLDQQgBUEBaiEFIARBAWohBCAHIA6naiIIIAdJDQQMAAsLAkAgBQ0AQQAhCAwBCyAHIAtrQQhqIQVBACEGQQAhCANAIAQtAABBUGoiB0EJSw0DIARBAWohBCAHIAhBCmxqIQggAyAFQQFqIgVHDQALC0EBIQYgCiADSw0CAkAgCg0AIAohAwwDCwJAIAogA0kNACAKIQMMAwsgCiEDIAIgCmosAABBv39KDQJB9PjCAEEwQbCWwwAQpwMAC0EAIQYMAQsLAkACQAJAAkAgACgCACIEIANLDQAgAiEFDAELAkAgAw0AQQEhBSACIARBARDUAwwBCyACIARBASADELkDIgVFDQELEIkEQRRBBBDhAyIERQ0BIAQgAzYCCCAEIAU2AgQgBEEANgIAIAQgCEEAIAYbNgIQIAQgCUEAIAYbNgIMIAFB0ABqJAAgBA8LQQEgAxCmAwALQQRBFBDxAwALIAIgAyAFIANBgJbDABCzAwALIAIgAyAEIANB4JXDABCzAwALIAYgB0EAIARBpPnCABCzAwAL/Q4BB38jAEHQA2siByQAAkACQAJAAkAgAkHBAE8NACAHQTZBgAH8CwAgB0GAAWpB3ABBgAH8CwACQCACRQ0AQQAhCAJAIAJBAUYNACACQQFxIQkgAkH+AHEhCkEAIQgDQCAHIAhqIgIgAi0AACABIAhqIgstAAAiDHM6AAAgB0GAAWogCGoiDSAMIA0tAABzOgAAIAJBAWoiAiACLQAAIAtBAWotAAAiAnM6AAAgDUEBaiINIAIgDS0AAHM6AAAgCiAIQQJqIghHDQALIAlFDQELIAcgCGoiAiACLQAAIAEgCGotAAAiAnM6AAAgB0GAAWogCGoiCCACIAgtAABzOgAACyAHQcACakEBQQBBAUEAQQBBIBCzASAHQcACakEoakEAQcEA/AsAIAAgB0HAAmpB8AD8CgAAIABBKGohDQJAAkAgAC0AaCIIRQ0AAkBBwAAgCGsiAkUNACANIAhqIAcgAvwKAAALIAAgACkDIELAAHw3AyAgACANQQBBABAKIAhBBnYgCEE/cSIIRWsiCkEGdCEMIAcgAmohASAIQcAAIAgbIQsCQCAKRQ0AIAwhAiABIQgDQCAAIAApAyBCwAB8NwMgIAAgCEEAQQAQCiAIQcAAaiEIIAJBQGoiAg0ACwsgC0UNASANIAEgDGogC/wKAAAMAQsgDSAIaiIIIAcpADg3ADggCCAHKQAwNwAwIAggBykAKDcAKCAIIAcpACA3ACAgCCAHKQAYNwAYIAggBykAEDcAECAIIAcpAAg3AAggCCAHKQAANwAAQcAAIQsLIAAgCzoAaCANIAtqIQICQAJAIARBwAAgC2siCE0NAAJAIAhFDQAgAiADIAj8CgAACyAAIAApAyBCwAB8NwMgIAAgDUEAQQAQCiAEIAhrIgJBBnYgAkE/cSICRWsiCkEGdCEMIAMgCGohASACQcAAIAIbIQsCQCAKRQ0AIAwhAiABIQgDQCAAIAApAyBCwAB8NwMgIAAgCEEAQQAQCiAIQcAAaiEIIAJBQGoiAg0ACwsgC0UNASANIAEgDGogC/wKAAAMAQsCQCAERQ0AIAIgAyAE/AoAAAsgBCALaiELCyAHQgA3ALgCIAdCADcAsAIgB0IANwCoAiAHQgA3AKACIAAgACkDICALrXw3AyAgB0IANwPYAiAHQgA3A9ACIAdCADcDyAIgB0IANwPAAgJAIAtBwABGDQBBwAAgC2siCEUNACANIAtqQQAgCPwLAAsgAEEAOgBoIAAgDUEAIAdBwAJqEOwCIAcgBykD2AI3A5gCIAcgBykD0AI3A5ACIAcgBykDyAI3A4gCIAcgBykDwAI3A4ACIAdBwAJqQQFBAEEBQQBBAEEgELMBIAAgBykD4AI3AyAgACAHKQPYAjcDGCAAIAcpA9ACNwMQIAAgBykDyAI3AwggACAHKQPAAjcDACAAQQA6AGggB0HAAmpBAUEAQQFBAEEAQSAQswEgB0HoAmpBAEHBAPwLACAAIAdBwAJqQfAA/AoAACAALQBoIghFDQECQEHAACAIayICRQ0AIA0gCGogB0GAAWogAvwKAAALIAAgACkDIELAAHw3AyAgACANQQBBABAKIAhBBnYgCEE/cSIIRWsiCkEGdCEMIAdBgAFqIAJqIQEgCEHAACAIGyELAkAgCkUNACAMIQIgASEIA0AgACAAKQMgQsAAfDcDICAAIAhBAEEAEAogCEHAAGohCCACQUBqIgINAAsLAkAgC0UNACANIAEgDGogC/wKAAALIAAgCzoAaCALQSFPDQIgDSALaiIIIAcpA5gCNwAYIAggBykDkAI3ABAgCCAHKQOIAjcACCAIIAcpA4ACNwAAIAtBIGohCAwDC0H88MAAQc0AQaTxwAAQ+QIACyANIAhqIgggBykAuAE3ADggCCAHKQCwATcAMCAIIAcpAKgBNwAoIAggBykAoAE3ACAgCCAHKQCYATcAGCAIIAcpAJABNwAQIAggBykAiAE3AAggCCAHKQCAATcAAEHAACELIABBwAA6AGgLAkBBwAAgC2siAkUNACANIAtqIAdBgAJqIAL8CgAACyAAIAApAyBCwAB8NwMgIAAgDUEAQQAQCiALQWBqIghFDQAgDSAHQYACaiACaiAIQUBxaiAI/AoAAAsgACAAKQMgIAitfDcDICAHQgA3A9gCIAdCADcD0AIgB0IANwPIAiAHQgA3A8ACAkAgCEHAAEYNAEHAACAIayICRQ0AIA0gCGpBACAC/AsACyAAQQA6AGggACANQQAgB0HAAmoQ7AIgByAHKQPYAjcDyAMgByAHKQPQAjcDwAMgByAHKQPIAjcDuAMgByAHKQPAAjcDsAMgB0HAAmpBAUEAQQFBAEEAQSAQswEgACAHKQPgAjcDICAAIAcpA9gCNwMYIAAgBykD0AI3AxAgACAHKQPIAjcDCCAAIAcpA8ACNwMAIABBADoAaAJAIAZBH00NACAFIAcpA8gDNwAYIAUgBykDwAM3ABAgBSAHKQO4AzcACCAFIAcpA7ADNwAAIAdB0ANqJAAPC0EAQSAgBkHw9cAAEMsBAAuQDwEHfyMAQdAEayIHJAACQAJAAkACQCACQYEBTw0AIAdBNkGAAfwLACAHQYABakHcAEGAAfwLAAJAIAJFDQBBACEIAkAgAkEBRg0AIAJBAXEhCSACQf4BcSEKQQAhCANAIAcgCGoiAiACLQAAIAEgCGoiCy0AACIMczoAACAHQYABaiAIaiINIAwgDS0AAHM6AAAgAkEBaiICIAItAAAgC0EBai0AACICczoAACANQQFqIg0gAiANLQAAczoAACAKIAhBAmoiCEcNAAsgCUUNAQsgByAIaiICIAItAAAgASAIai0AACICczoAACAHQYABaiAIaiIIIAIgCC0AAHM6AAALIAdBwAJqQQFBAEEBQQBBAEHAABCtASAHQcACakHIAGpBAEGBAfwLACAAIAdBwAJqQdAB/AoAACAAQcgAaiENAkACQCAALQDIASIIRQ0AAkBBgAEgCGsiAkUNACANIAhqIAcgAvwKAAALIAAgACkDQEKAAXw3A0AgACANQgBCABAHIAhBB3YgCEH/AHEiCEVrIgpBB3QhDCAHIAJqIQEgCEGAASAIGyELAkAgCkUNACAMIQIgASEIA0AgACAAKQNAQoABfDcDQCAAIAhCAEIAEAcgCEGAAWohCCACQYB/aiICDQALCyALRQ0BIA0gASAMaiAL/AoAAAwBC0GAASELIA0gCGogB0GAAfwKAAALIAAgCzoAyAEgDSALaiECAkACQCAEQYABIAtrIghNDQACQCAIRQ0AIAIgAyAI/AoAAAsgACAAKQNAQoABfDcDQCAAIA1CAEIAEAcgBCAIayICQQd2IAJB/wBxIgJFayIKQQd0IQwgAyAIaiEBIAJBgAEgAhshCwJAIApFDQAgDCECIAEhCANAIAAgACkDQEKAAXw3A0AgACAIQgBCABAHIAhBgAFqIQggAkGAf2oiAg0ACwsgC0UNASANIAEgDGogC/wKAAAMAQsCQCAERQ0AIAIgAyAE/AoAAAsgBCALaiELCyAAIAApA0AgC618NwNAIAdCADcD+AIgB0IANwPwAiAHQgA3A+gCIAdCADcD4AIgB0IANwPYAiAHQgA3A9ACIAdCADcDyAIgB0IANwPAAgJAIAtBgAFGDQBBgAEgC2siCEUNACANIAtqQQAgCPwLAAsgAEEAOgDIASAAIA1CACAHQcACahDKAiAHIAcpA/gCNwO4AiAHIAcpA/ACNwOwAiAHIAcpA+gCNwOoAiAHIAcpA+ACNwOgAiAHIAcpA9gCNwOYAiAHIAcpA9ACNwOQAiAHIAcpA8gCNwOIAiAHIAcpA8ACNwOAAiAHQcACakEBQQBBAUEAQQBBwAAQrQEgACAHQcACakHIAPwKAAAgAEEAOgDIASAHQcACakEBQQBBAUEAQQBBwAAQrQEgB0HAAmpByABqQQBBgQH8CwAgACAHQcACakHQAfwKAAAgAC0AyAEiCEUNAQJAQYABIAhrIgJFDQAgDSAIaiAHQYABaiAC/AoAAAsgACAAKQNAQoABfDcDQCAAIA1CAEIAEAcgCEEHdiAIQf8AcSIIRWsiCkEHdCEMIAdBgAFqIAJqIQEgCEGAASAIGyELAkAgCkUNACAMIQIgASEIA0AgACAAKQNAQoABfDcDQCAAIAhCAEIAEAcgCEGAAWohCCACQYB/aiICDQALCwJAIAtFDQAgDSABIAxqIAv8CgAACyAAIAs6AMgBIAtBwQBPDQIgDSALaiIIIAcpA7gCNwA4IAggBykDsAI3ADAgCCAHKQOoAjcAKCAIIAcpA6ACNwAgIAggBykDmAI3ABggCCAHKQOQAjcAECAIIAcpA4gCNwAIIAggBykDgAI3AAAgC0HAAGohCAwDC0H88MAAQc0AQaTxwAAQ+QIAC0GAASELIA0gCGogB0GAAWpBgAH8CgAAIABBgAE6AMgBCwJAQYABIAtrIgJFDQAgDSALaiAHQYACaiAC/AoAAAsgACAAKQNAQoABfDcDQCAAIA1CAEIAEAcgC0FAaiIIRQ0AIA0gB0GAAmogAmogCEGAf3FqIAj8CgAACyAAIAApA0AgCK18NwNAIAdCADcD+AIgB0IANwPwAiAHQgA3A+gCIAdCADcD4AIgB0IANwPYAiAHQgA3A9ACIAdCADcDyAIgB0IANwPAAgJAIAhBgAFGDQBBgAEgCGsiAkUNACANIAhqQQAgAvwLAAsgAEEAOgDIASAAIA1CACAHQcACahDKAiAHIAcpA/gCNwPIBCAHIAcpA/ACNwPABCAHIAcpA+gCNwO4BCAHIAcpA+ACNwOwBCAHIAcpA9gCNwOoBCAHIAcpA9ACNwOgBCAHIAcpA8gCNwOYBCAHIAcpA8ACNwOQBCAHQcACakEBQQBBAUEAQQBBwAAQrQEgACAHQcACakHIAPwKAAAgAEEAOgDIAQJAIAZBP00NACAFIAcpA8gENwA4IAUgBykDwAQ3ADAgBSAHKQO4BDcAKCAFIAcpA7AENwAgIAUgBykDqAQ3ABggBSAHKQOgBDcAECAFIAcpA5gENwAIIAUgBykDkAQ3AAAgB0HQBGokAA8LQQBBwAAgBkHg9cAAEMsBAAvYDwEWfyMAQeACayIGJAAgBkEHaiABQcAAaiIHQYEB/AoAAAJAAkACQCADQf//A0sNAAJAIAEtAOYFDQACQCABKAKkAiIIIAEoAogCIglPDQAgASgCmAIgASgCnAIoAhARAgAhCgJAIAEoAqQCIgsgASgCiAIiDE8NAAJAIAEoAoQCIAtBDGxqIgsoAggiDEUNACALKAIEIg0gDEEBdGohDiABQcEAaiEPIAFBrQVqIRAgAUH0BGohESAKQRBqIRIgAUGBAWohEyABQSBqIRQgAUGoAmohFSAGQcABakHAAGohFiAGQYgBakECaiEXIAZBwAFqQQJqIRggCkE5SSEZA0ACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgDS0AAA4EAQIABAELIA0tAAEhGiAGQgA3A/ABIAZCADcD6AEgBkIANwPgASAGQgA3A9gBIAZCADcD0AEgBkIANwPIASAGQgA3A8ABIAEtAOUFIRtBrAUhDEGYAiELAkACQAJAAkACQAJAIBoOBAUAAQMFCyAbQQFxDQEMAwsgG0EBcQ0CC0HzBCEMDAILQfMEIQwLQYwCIQsLQQAhG0EDIRoCQCABIAtqIgstAAhFDQAgASAMaiIMLQAAQQFHDQAgBiALKAIAIAxBAWpBOCAGQcABakE4IAsoAgQoAigRCwAgBi0AACIaQQhGDQMgBi0AASEbCyAAIBs6AAIgACAaOgABIABBAToAAAwUCyADIApJDQMgGUUNBAJAIApFDQAgECACIAr8CgAACyABKAI4IgsgASgCPCIaKAIUEQIAIQwgCyAaKAIYEQEAIAxBwQBPDQUgCyAPIAwgGigCHCIaEQUAIAsgECAKIBoRBQAgASgCOCAPQcAAIAEoAjwoAiARBQACQCABKAIUIgxFDQAgASgCECELIAxBAXRBfmohDAJAA0AgCy0AACIbQQFHDQEgC0ECaiELIAwhGiAMQX5qIQwgGg0ACwsgGw0AIAEoAjgiDCABKAI8IhooAhQRAgAhCyAGQcABakEAQYAB/AsAIAtBwQBPDQcgDCATIAsgECAKQQIgBkHAAWpBwAAgFkHAAEEBQQAgGigCKBESACATIAYpAMABNwAAIBMgBikAyAE3AAggEyAGKQDQATcAECATIAYpANgBNwAYIBMgBikA4AE3ACAgEyAGKQDoATcAKCATIAYpAPABNwAwIBMgBikA+AE3ADggBiAWKQAYNwOgASAGIBYpABA3A5gBIAYgFikACDcDkAEgBiAWKQAANwOIASABKAIgIAZBiAFqIAEoAiQoAhARAwAgAUEBOgBAIAFBAToAMCABQgA3AygLIAIgCmohAiADIAprIQMgAUEBOgCsBQwMCwJAAkAgBy0AAA0AIAohCyADIApPDQEgAEGBCDsBAAwUCyASIQsgAyASSQ0HCyAZRQ0HIAZBwAFqIBQgAiALIBEgChCcAQJAIAYtAMABQQFHDQAgBi8AwQEhCyAAQQE6AAAgACALOwABDBMLIAMgC2shAyACIAtqIQIgAUEBOgDzBAwLCyAXIBgpAAA3AAAgFyAYKQAINwAIIBcgGCkAEDcAECAXIBgpABg3ABggFyAYKQAgNwAgIBcgGCkAKDcAKCAXIBgpAC43AC4gBiAGLwHAATsAiAEgASgCjAIgASgCkAIoAiwRAgAiDEE5Tw0HIAEoAjgiGiABKAI8IhsoAhQRAgAhCyAGQcABakEAQYAB/AsAIAtBwQBPDQggGiATIAsgBkGIAWogDEECIAZBwAFqQcAAIBZBwABBAUEAIBsoAigREgAgEyAGKQDAATcAACATIAYpAMgBNwAIIBMgBikA0AE3ABAgEyAGKQDYATcAGCATIAYpAOABNwAgIBMgBikA6AE3ACggEyAGKQDwATcAMCATIAYpAPgBNwA4IAYgFikAGDcD2AIgBiAWKQAQNwPQAiAGIBYpAAg3A8gCIAYgFikAADcDwAIgASgCICAGQcACaiABKAIkKAIQEQMAIAFBAToAQCABQQE6ADAgAUIANwMoDAoLAkAgDS0AASILQQpJDQAgC0EKQeDtwAAQ1wIACyAVIAtBIWxqIgstAAANCCAAQQE6AAIgAEGBBjsBAAwQCyAAQYEIOwEADA8LQQAgCkE4QbDtwAAQywEAC0EAIAxBwABBuPDAABDLAQALQQAgC0HAAEGo8MAAEMsBAAsgAEGBCDsBAAwLC0EAIApBOEHA7cAAEMsBAAtBACAMQThB0O3AABDLAQALQQAgC0HAAEGo8MAAEMsBAAsgBiALKQAZNwPYASAGIAspABE3A9ABIAYgCykACTcDyAEgBiALKQABNwPAASAUIAZBwAFqELYBCyANQQJqIg0gDkcNAAsLIAZBwAFqIAFBIGoiCyACIAMgBCAFEJwBAkAgBi0AwAFFDQAgBi8AwQEhCyAAQQE6AAAgACALOwABDAULAkAgCCAJQX9qRw0AIAsgAUHIAWogAUHgAWoQ7QELIABBADoAACABQQE6AOYFIAEgASgCpAJBAWo2AqQCIABBcEEAIAEtAEAbIANqNgIEDAULIAsgDEGg7cAAENcCAAsgAEEFOgACIABBgQY7AQAMAgsgAEEDOgACIABBgQY7AQAMAQsgAEGBCDsBAAsgByAGQQdqQYEB/AoAAAsgBkHgAmokAAvXDwEFfyMAQaADayIJJAAgBkFwaiEKAkACQCAGQQ9NDQAgCiAISw0BAkAgCkUNACAHIAUgCvwKAAALIAkgASkAGDcDGCAJIAEpABA3AxAgCSABKQAINwMIIAkgASkAADcDACAJQgA3A6ACIAkgAjcDmAIgCUEANgKUAiAJQgA3A6gCIAlCADcDsAIgCUIANwO4AiAJQgA3A8ACIAlCADcDyAIgCUIANwPQAiAJQgA3A9gCIAlBACkC0PRANwPwAiAJQQApAsj0QDcD6AIgCSABKQAANwP4AiAJIAEpAAg3A4ADIAkgASkAEDcDiAMgCSABKQAYNwOQAyAJQQA2ApACIAlBADoA4AIgCSAJKQOQAzcDiAIgCSAJKQOIAzcDgAIgCSAJKQOAAzcD+AEgCSAJKQP4AjcD8AEgCSAJKQPwAjcD6AEgCSAJKQPoAjcD4AEgCUIANwOAAyAJQgA3A/gCIAlCADcD8AIgCUIANwPoAiAJQeABaiAJQegCakEgEB0gCUEkaiAJQegCahC3AiAJQQA6AOgCIAlBADoA6QIgCUEAOgDqAiAJQQA6AOsCIAlBADoA7AIgCUEAOgDtAiAJQQA6AO4CIAlBADoA7wIgCUEAOgDwAiAJQQA6APECIAlBADoA8gIgCUEAOgDzAiAJQQA6APQCIAlBADoA9QIgCUEAOgD2AiAJQQA6APcCIAlBADoA+AIgCUEAOgD5AiAJQQA6APoCIAlBADoA+wIgCUEAOgD8AiAJQQA6AP0CIAlBADoA/gIgCUEAOgD/AiAJQQA6AIADIAlBADoAgQMgCUEAOgCCAyAJQQA6AIMDIAlBADoAhAMgCUEAOgCFAyAJQQA6AIYDIAlBADoAhwMgCUEgNgKcAyAJIAlB6AJqNgKYAyAJQZgDaiEBIAlB6AJqEP8DIAlBADoA4AIgCUEBNgKQAiAJQdwAaiILIAlB4AFqQYQB/AoAACAEQQ9xIQwgBEHw////B3EhDQJAIARBEEkNACANIQggAyEBA0AgCUEkaiABEOYDIAFBEGohASAIQXBqIggNAAsLAkAgDEUNAAJAQRAgDGsiAUUNACAJQeABaiAMakEAIAH8CwALAkAgDEUNACAJQeABaiADIA1qIAz8CgAACyAJQSRqIAlB4AFqEOYDCyAGQQ9xIQwgCkHw////B3EhAwJAIAZBIEkNACADIQggByEBA0AgCUEkaiABEOYDIAFBEGohASAIQXBqIggNAAsLIAUgCmohAQJAIAxFDQACQEEQIAxrIghFDQAgCUHgAWogDGpBACAI/AsACwJAIAxFDQAgCUHgAWogByADaiAM/AoAAAsgCUEkaiAJQeABahDmAwsgCSAKrTcD6AEgCSAErTcD4AEgCUEkaiAJQeABahDmAyAJIAkpAlQ3A5ACIAkgCSkCTDcDiAIgCSAJKQJENwOAAiAJIAkpAjw3A/gBIAkgCSkCNDcD8AEgCSAJKQIsNwPoASAJIAkpAiQ3A+ABIAlB6AJqIAlB4AFqEKkBQQEhCAJAAkAgCS0A6AIgAS0AAEYQrgMgCS0A6QIgAS0AAUYQrgNxIAktAOoCIAEtAAJGEK4DcSAJLQDrAiABLQADRhCuA3EgCS0A7AIgAS0ABEYQrgNxIAktAO0CIAEtAAVGEK4DcSAJLQDuAiABLQAGRhCuA3EgCS0A7wIgAS0AB0YQrgNxIAktAPACIAEtAAhGEK4DcSAJLQDxAiABLQAJRhCuA3EgCS0A8gIgAS0ACkYQrgNxIAktAPMCIAEtAAtGEK4DcSAJLQD0AiABLQAMRhCuA3EgCS0A9QIgAS0ADUYQrgNxIAktAPYCIAEtAA5GEK4DcSAJLQD3AiABLQAPRhCuA3FBAXEQrgNB/wFxDQAgCUEkahBNIABBBjoAASAJQQA6AAAgCUEAOgABIAlBADoAAiAJQQA6AAMgCUEAOgAEIAlBADoABSAJQQA6AAYgCUEAOgAHIAlBADoACCAJQQA6AAkgCUEAOgAKIAlBADoACyAJQQA6AAwgCUEAOgANIAlBADoADiAJQQA6AA8gCUEAOgAQIAlBADoAESAJQQA6ABIgCUEAOgATIAlBADoAFCAJQQA6ABUgCUEAOgAWIAlBADoAFyAJQQA6ABggCUEAOgAZIAlBADoAGiAJQQA6ABsgCUEAOgAcIAlBADoAHSAJQQA6AB4gCUEAOgAfIAlBIDYCKCAJIAk2AiQgCUEkaiEBIAkQ/wMMAQsgCyAHIAoQHSAJQSRqEE1BACEIIAlBADoAACAJQQA6AAEgCUEAOgACIAlBADoAAyAJQQA6AAQgCUEAOgAFIAlBADoABiAJQQA6AAcgCUEAOgAIIAlBADoACSAJQQA6AAogCUEAOgALIAlBADoADCAJQQA6AA0gCUEAOgAOIAlBADoADyAJQQA6ABAgCUEAOgARIAlBADoAEiAJQQA6ABMgCUEAOgAUIAlBADoAFSAJQQA6ABYgCUEAOgAXIAlBADoAGCAJQQA6ABkgCUEAOgAaIAlBADoAGyAJQQA6ABwgCUEAOgAdIAlBADoAHiAJQQA6AB8gCUEgNgIoIAkgCTYCJCAJQSRqIQEgCRD/AyAAIAo2AgQLIAAgCDoAACAJQaADaiQADwtBACAKIAZB0PbAABDLAQALQQAgCiAIQcD2wAAQywEAC4IOAgd/BH4jAEGwAWsiAiQAIAFBLToAACAAvSIJQv////////8HgyEKIAEgCUI/iKdqIQMCQAJAAkACQAJAAkAgCUI0iEL/D4MiC0IAUg0AIApQDQIgAkEwaiAKQgWGIgpCAELC2ODx3oOL+3xCABCsAiACQSBqIApCAEK1r/vsvcCnucYAQgAQrAIgAkEQaiACKQMoIgogAikDMHwiCyAKVK0gAikDOHwiDEI6hiALQgaIhCIKQgBCCkIAEKwCQbx9IQECQEIAQgBCAiACKQMYIAIpAxAiC0KGgICAgICAgIB/fCALVK18IApCgICAgICAgIDAAFEbIAlCAYNCkZa43Pfg4p4/hSIJIApWGyAJIApCf4VWIgQbIAxCBoggBK18Qgp+fCIJQv//mabqr+MBVg0AQbx9IQEDQCABQX9qIQEgCUIKfiIJQoCAmqbqr+MBUw0ACwsgAiAJQgBCmrPmzJmz5swZQgAQrAIgAikDCCIKQnZ+IAl8IglCAFIhBSAJpyEGDAELIApCgICAgICAgAiEIQwgC6ciBEHNd2oiBUGFohNsIQECQAJAIApCAFINACACQfAAakHIBCABQYCAeGpBFHUiAUEBdGtBA3QiBCkDwNVDIgpCACAMIAFBf3NB66QNbEEQdiAFaiIFQQdqrYYiCUIAEKwCIAJB4ABqIAQpA8jVQ0IAIAlCABCsAiACQdAAaiACKQNoIgkgAikDcHwiCyAJVK0gAikDeHwiDEI6hiALQgaIhCIJQgBCCkIAEKwCIAJBwABqIAkgCkEAIAVrrYgiCkIBiCILfUIAQgpCABCsAiAKIAlCf4VWIgUgCSALVHIhBCAMQgaIIAWtfCEKIAIpA1ggAikDUCIJQv///////////wB8IAlUrXynIgUgAikDSCACKQNAQgBSrXynIgYgBSAGSxshBgwBCyACQaABaiAMIAQtAMCdQyIErYYiCkIAQcgEIAFBFHUiAUEBdGtBA3QiBSkDwNVDIgxCABCsAiACQZABaiAKQgAgBSkDyNVDQgAQrAIgAkGAAWogAikDmAEiCiACKQOgAXwiCyAKVK0gAikDqAF8IgpCOoYgC0IGiIQiC0IAQgpCABCsAiAMQQcgBGutiCAJQn+FQgGDfCIJIAtCf4VWIgUgCSALVnIhBCAKQgaIIAWtfCEKQQIgAikDiAEgAikDgAEiCUKGgICAgICAgIB/fCAJVK18pyALQoCAgICAgICAwABRGyEGCyAEQQFzIQULIApCgMLXL4AiDEL/////D4MiCUK78bY0fkIoiELwsf//D34gCXwiCUL7KH5CE4hC/4CAgPAPg0Kc/wN+IAl8IglC5wB+QgqIQo+AvIDwgcAHg0L2AX4gCXwiCUI4hiAJQoD+A4NCKIaEIAlCgID8B4NCGIYgCUKAgID4D4NCCIaEhCAJQgiIQoCAgPgPgyAJQhiIQoCA/AeDhCAJQiiIQoD+A4MgCUI4iISEhCELIAEgCkL//5mm6q/jAVYiBGpBD2ohASAKIAxCgMLXL359IglCAFINAUHGACALQgGGQgGEeadrQQN2IQdCsODAgYOGjJgwIQkMAgsgA0EwOgACIANBsNwAOwAAIANBA2ohAQwCCyAJQrvxtjR+QiiIQvCx//8PfiAJfCIJQvsofkITiEL/gICA8A+DQpz/A34gCXwiCULnAH5CCohCj4C8gPCBwAeDQvYBfiAJfCIJQjiGIAlCgP4Dg0IohoQgCUKAgPwHg0IYhiAJQoCAgPgPg0IIhoSEIAlCCIhCgICA+A+DIAlCGIhCgID8B4OEIAlCKIhCgP4DgyAJQjiIhISEIgxCsODAgYOGjJgwfCEJQcYAIAxCAYZCAYR5p2tBA3ZBCGohBwsgAyAEaiIIIAk3AAggCCALQrDgwIGDhoyYMHw3AAAgA0ERQRAgCkL//5mm6q/jAVYbaiAGQTBqOgAAQREgByAFGyAEaiIFQX9qIQQCQCABQQVqQRVJDQAgAy0AASEFIANBLjoAASADIAU6AAAgAyAEaiAEQQFLaiIDIAFBA3RB4MHDAGopAwAiCT4AACADQQRqIAlCIIg8AAAgAyAJQjCIp2ohAQwBCwJAAkAgBUF+aiABTA0AIANBAWohBiABQX9KDQEgA0EBIAFrIgFqIQUCQCAERQ0AIAUgBiAE/AoAAAsCQCABRQ0AIANBMCAB/AsACyADQS46AAEgBSAEaiEBDAILAkAgBEUNACADIANBAWogBPwKAAALAkAgAUEDaiIFIARrIgZFDQAgAyAEakEwIAb8CwALIAMgAWpBAWpBLjoAACADIAVqIQEMAQsCQCABQQFqIgFFDQAgAyAGIAH8CgAACyADIAFqQS46AAAgAyAFaiEBCyACQbABaiQAIAELxQ0CTH8BfiMAQcAAayICJAAgASgCCCIDQQFxIQQgASgCBCEFIAEoAgAhBiAAKAIAIQcCQCADQQF2IghFDQAgACgCFCEBIAAoAgwhCSAAKAIIIQogACgCBCELIAAoAhAhDEEAIQ0DQCAAIAFBAmoiDjYCFCACIAk2AgggAiAKNgIEIAIgCzYCACACIAk2AhggAiAKNgIUIAIgCzYCECACIAwgAWoiAUH/gfwHcUEIeCABQRh4Qf+B/AdxcjYCDCACIAFBAWoiAUH/gfwHcUEIeCABQRh4Qf+B/AdxcjYCHCACQSBqIAcgAhAbIAItACAhDyACLQAhIRAgAi0AIiERIAItACMhEiACLQAkIRMgAi0AJSEUIAItACYhFSACLQAnIRYgAi0AKCEXIAItACkhGCACLQAqIRkgAi0AKyEaIAItACwhGyACLQAtIRwgAi0ALiEdIAItAC8hHiACLQAwIR8gAi0AMSEgIAItADIhISACLQAzISIgAi0ANCEjIAItADUhJCACLQA2ISUgAi0ANyEmIAItADghJyACLQA5ISggAi0AOiEpIAItADshKiACLQA8ISsgAi0APSEsIAItAD4hLSAGIA1qIgEtAAAhLiABQQFqLQAAIS8gAUECai0AACEwIAFBA2otAAAhMSABQQRqLQAAITIgAUEFai0AACEzIAFBBmotAAAhNCABQQdqLQAAITUgAUEIai0AACE2IAFBCWotAAAhNyABQQpqLQAAITggAUELai0AACE5IAFBDGotAAAhOiABQQ1qLQAAITsgAUEOai0AACE8IAFBD2otAAAhPSABQRBqLQAAIT4gAUERai0AACE/IAFBEmotAAAhQCABQRNqLQAAIUEgAUEUai0AACFCIAFBFWotAAAhQyABQRZqLQAAIUQgAUEXai0AACFFIAFBGGotAAAhRiABQRlqLQAAIUcgAUEaai0AACFIIAFBG2otAAAhSSABQRxqLQAAIUogAUEdai0AACFLIAFBHmotAAAhTCAFIA1qIk1BH2ogAUEfai0AACACLQA/czoAACBNQR5qIEwgLXM6AAAgTUEdaiBLICxzOgAAIE1BHGogSiArczoAACBNQRtqIEkgKnM6AAAgTUEaaiBIIClzOgAAIE1BGWogRyAoczoAACBNQRhqIEYgJ3M6AAAgTUEXaiBFICZzOgAAIE1BFmogRCAlczoAACBNQRVqIEMgJHM6AAAgTUEUaiBCICNzOgAAIE1BE2ogQSAiczoAACBNQRJqIEAgIXM6AAAgTUERaiA/ICBzOgAAIE1BEGogPiAfczoAACBNQQ9qID0gHnM6AAAgTUEOaiA8IB1zOgAAIE1BDWogOyAcczoAACBNQQxqIDogG3M6AAAgTUELaiA5IBpzOgAAIE1BCmogOCAZczoAACBNQQlqIDcgGHM6AAAgTUEIaiA2IBdzOgAAIE1BB2ogNSAWczoAACBNQQZqIDQgFXM6AAAgTUEFaiAzIBRzOgAAIE1BBGogMiATczoAACBNQQNqIDEgEnM6AAAgTUECaiAwIBFzOgAAIE1BAWogLyAQczoAACBNIC4gD3M6AAAgDUEgaiENIA4hASAIQX9qIggNAAsLAkAgBEUNACAAIAAoAhQiAUEBajYCFCAAKAIQIU0gACkCBCFOIAAoAgwhDSACQgA3AhggAkIANwIQIAIgDTYCCCACIE43AgAgAiBNIAFqIgFB/4H8B3FBCHggAUEYeEH/gfwHcXI2AgwgAkEgaiAHIAIQGyACLQAgIQ0gAi0AISEIIAItACIhCSACLQAjIQogAi0AJCELIAItACUhDiACLQAmIQ8gAi0AJyEQIAItACghESACLQApIRIgAi0AKiETIAItACshFCACLQAsIRUgAi0ALSEWIAItAC4hFyAGIANB/v///wBxQQR0Ik1qIgEtAAAhGCABLQABIRkgAS0AAiEaIAEtAAMhGyABLQAEIRwgAS0ABSEdIAEtAAYhHiABLQAHIR8gAS0ACCEgIAEtAAkhISABLQAKISIgAS0ACyEjIAEtAAwhJCABLQANISUgAS0ADiEmIAUgTWoiTSABLQAPIAItAC9zOgAPIE0gJiAXczoADiBNICUgFnM6AA0gTSAkIBVzOgAMIE0gIyAUczoACyBNICIgE3M6AAogTSAhIBJzOgAJIE0gICARczoACCBNIB8gEHM6AAcgTSAeIA9zOgAGIE0gHSAOczoABSBNIBwgC3M6AAQgTSAbIApzOgADIE0gGiAJczoAAiBNIBkgCHM6AAEgTSAYIA1zOgAACyACQcAAaiQAC5ENAgh/En4jAEHQAGsiBCQAAkACQAJAAkACQAJAAkACQAJAAkACQAJAIAEpAwAiDEIAUQ0AIAEpAwgiDUIAUQ0BIAEpAxAiDkIAUQ0CIA4gDHwiDyAOVA0DIAwgDVQNBCADQRBNDQUgD0KAgICAgICAgCBaDQYgBCABLwEYIgE7AUAgBCAMIA19Ig03AzggBCANIA95Ig6GIhAgDogiETcDSCARIA1SDQcgBCABOwFAIAQgDDcDOCAEIAwgDoYiESAOiCINNwNIIA0gDFINCEGgfyABIA6nayIFa8FB0ABsQbCnBWpBzhBtIgFB0ABLDQogBEEgaiABQQR0IgEpA8DORCIMQgAgDyAOhkIAEKwCIARBEGogDEIAIBBCABCsAiAEIAxCACARQgAQrAJCAUEAIAUgAS8ByM5EamsiBa0iDIYiEkJ/fCETIAQpAxBCP4chFCAEKQMAQj+IIRUgBCkDCCEWIAEvAcrORCEBIAVBP3EhBiAEKQMYIRcCQCAEKQMoIhggBCkDIEI/iCIZfCIaQgF8IhsgDIinIgdBkM4ASQ0AIAdBwIQ9SQ0KAkAgB0GAwtcvSQ0AQQhBCSAHQYCU69wDSSIFGyEIQYDC1y9BgJTr3AMgBRshBQwNC0EGQQcgB0GAreIESSIFGyEIQcCEPUGAreIEIAUbIQUMDAsCQCAHQeQASQ0AQQJBAyAHQegHSSIFGyEIQeQAQegHIAUbIQUMDAtBCkEBIAdBCUsiCBshBQwLC0HQ2MQAQRxBgNrEABCnAwALQZDaxABBHUGw2sQAEKcDAAtBwNrEAEEcQdzaxAAQpwMAC0G03MQAQTZB7NzEABCnAwALQezbxABBN0Gk3MQAEKcDAAtBkrnEAEEtQezaxAAQpwMAC0H82sQAQS1BrNvEABCnAwALQQAgBEHIAGogBEE4akEAIAFBlLrEABCBAwALQQAgBEHIAGogBEE4akEAIAFBlLrEABCBAwALQQRBBSAHQaCNBkkiBRshCEGQzgBBoI0GIAUbIQUMAQsgAUHRAEHA2cQAENcCAAsgGyATgyEMIBUgFnwhHCAGrSEOIAggAWtBAWohCSAUIBd9IBt8QgF8IhEgE4MhDUEAIQECQAJAAkACQAJAAkACQAJAAkACQANAIAcgBW4hBiADIAFGDQMgAiABaiIKIAZBMGoiCzoAACARIAcgBiAFbGsiB60gDoYiECAMfCIPVg0CAkAgCCABRw0AIAFBAWohAUIBIQ8DQCANIRAgDyERIAEgA08NBiACIAFqIAxCCn4iDCAOiKdBMGoiBToAACABQQFqIQEgEUIKfiEPIBBCCn4iDSAMIBODIgxYDQALIA0gDH0iFSASVCEHIA8gGyAcfX4iDiAPfCEUIAwgDiAPfSITWg0IIBUgEloNAgwICyABQQFqIQEgBUEKSSEGIAVBCm4hBSAGRQ0AC0G828QAEN0DAAsgAiABakF/aiEGIBIgE30hHEIAIAx9IQ4gEEIKfiASfSEbA0ACQCAMIBJ8Ig8gE1QNACATIA58IBwgDHxaDQBBACEHDAcLIAYgBUF/aiIFOgAAIBsgDnwiECASVCEHIA8gE1oNByAOIBJ9IQ4gDyEMIBAgElQNBwwACwsgESAPfSITIAWtIA6GIg5UIQUgGyAcfSINQgF8IR0gDyANQn98IhJaDQIgEyAOVA0CIBogHH0gECAMfH0hHCAaIBR8IBd9IAwgDnwiDCAQfH1CAnwhGyAMIBV8IBZ8IBl9IBh9IBB8IRBCACEMA0ACQCAPIA58Ig0gElQNACAcIAx8IBBaDQBBACEFDAQLIAogC0F/aiILOgAAIBsgDHwiEyAOVCEFIA0gEloNBCAQIA58IRAgDCAOfSEMIA0hDyATIA5UDQQMAAsLIAMgA0HM28QAENcCAAsgASADQdzbxAAQ1wIACyAPIQ0LAkAgHSANWA0AIAUNAAJAIA0gDnwiDCAdVA0AIB0gDX0gDCAdfVQNAQsgAEEANgIADAQLAkACQCANQgJUDQAgDSARQnx8WA0BCyAAQQA2AgAMBAsgACAJOwEIIAAgAUEBajYCBAwCCyAMIQ8LAkAgFCAPWA0AIAcNAAJAIA8gEnwiDCAUVA0AIBQgD30gDCAUfVQNAQsgAEEANgIADAILAkACQCARQhR+IA9WDQAgDyANIBFCWH58WA0BCyAAQQA2AgAMAgsgACAJOwEIIAAgATYCBAsgACACNgIACyAEQdAAaiQAC6wNARh/IwBBkAFrIgMkACABQeTRAGohBCABQYAEaiEFIAFBgM8AaiEGIAFBoNEAaiEHIAFBgDZqIQggAUHt0QBqIQkgA0EwakHEAGohCiADQTBqQQRqIQsgA0EQakEgaiEMIAEtAOtRIQ0CQAJAA0BBoAIhDiAGIQ8CQAJAAkACQAJAIA1B/wFxIhAOAwEAAgMLQSAhDiAHIQ8LIANCADcDKCADQgA3AyAgA0IANwMYIANCADcDECADQTBqQQBBxAD8CwAgASAQQYAZbCINaiERIAUgDWohEkGAcCENA0AgESANaiITQYgUakKehviY4OOAjwM3AgAgE0GAFGpCnob4mODjgI8DNwIAIA1BEGoiDQ0ACyASQYAQakEAQYAJ/AsADAILIANCADcDKCADQgA3AyAgA0IANwMYIANCADcDECADQTBqQQBBxAD8CwBBgHAhDQNAIAEgDWoiE0GIxgBqQp6G+Jjg44CPAzcCACATQYDGAGpCnob4mODjgI8DNwIAIA1BEGoiDQ0AC0ETIQ4gCSEPIAghEgwBC0EDIQ0MAwtBHCEUAkAgDiAEIBBBAXRqLwEAIhVPDQBBAyENDAMLAkAgFUUNACAVIRMgDyENA0ACQCANLQAAIhFBD00NAEEDIQ0MBQsgA0EQaiARQQF0aiIRIBEvAQBBAWo7AQAgDUEBaiENIBNBf2oiEw0ACwtBASENIANBATYCjAEgA0KAgICAgAI3AoQBIAMgCjYCgAEgAyALNgJ8IAMgDDYCeCADIANBEGo2AnRBACEWQQAhDgNAAkACQCANDQBBACENIAMoAoQBIhMgAygCiAFPDQEgAyATQQFqNgKEASADKAJ8IBNBAnRqIREgAygCdCATQQF0aiENDAELIANBADYCjAEgA0EIaiADQfQAaiANEPUBIAMoAgwhESADKAIIIQ0LAkAgDUUNACARIA4gDS8BACINakEBdCIONgIAIA0gFmohFiADKAKMASENDAELCwJAIA5BgIAERg0AQQEhDSAQQQJGDQMgFkH//wNxQQFLDQMLAkAgFUUNACASQYAQaiEXQf//AyEYQQAhEANAIBAiEUEBaiEQAkAgDyARai0AAEEPcSINRQ0AIANBMGogDUECdGoiEyATKAIAIhNBAWo2AgACQAJAIBNBf0EgIA1rdnEiE0GABEkNACATQQh0IBNBgP4DcUEIdnIiE0EEdkGPHnEgE0GPHnFBBHRyIhNBAnZBs+YAcSATQbPmAHFBAnRyIhNBAXZB1aoBcSATQdWqAXFBAXRyIRMMAQsgE0EBdC8B0N5AIRMLIBNB//8DcUEQIA1rdiETAkAgDUELTw0AIBNB/wdLDQEgDUEJdCARciERQQEgDXQiDkEBdCEWIBIgE0EBdGohDQNAIA0gETsBACANIBZqIQ0gEyAOaiITQYAISQ0ADAILCwJAAkAgEiATQf8HcUEBdGoiFi8BACIOQZ4GRg0AIBghGQwBCyAWIBg7AQAgGEF+aiEZIBghDgsCQAJAIA1BC0cNACATQQl2IRYgGSEYDAELQQohFAJAIBNBCnYiFkEBcSAOQX9zakH//wNxIg5BvwRNDQBBAyENDAcLAkACQCAXIA5BAXRqIhgvAQAiDkUNACAZIRgMAQsgGCAZOwEAIBlBfmohGCAZIQ4LIA1BDUkNAAJAIBNBC3YiFkEBcSAOQX9zakH//wNxIg5BvwRNDQBBAyENDAcLAkACQCAXIA5BAXRqIhkvAQAiDkUNACAYIRkMAQsgGSAYOwEAIBhBfmohGSAYIQ4LAkAgDUENRw0AIBkhGAwBCwJAIBNBDHYiFkEBcSAOQX9zakH//wNxIg5BvwRNDQBBAyENDAcLAkACQCAXIA5BAXRqIhgvAQAiDkUNACAZIRoMAQsgGCAZOwEAIBlBfmohGiAZIQ4LAkAgDUEPRg0AIBohGAwBCwJAIBNBDXYiFkEBcSAOQX9zakH//wNxIg1BvwRNDQBBAyENDAcLAkAgFyANQQF0aiINLwEAIg5FDQAgGiEYDAELIA0gGjsBACAaQX5qIRggGiEOCwJAIBZBAXZBAXEgDkF/c2pB//8DcSINQb8ETQ0AQQohFEEDIQ0MBgsgFyANQQF0aiAROwEAIBAgFUkNAQwCCyAQIBVHDQALCwJAAkAgAS0A61EiDQ4DAQADAAsgASANQX9qIg06AOtRDAELCyACQQA2AgxBASENQQwhFAwBCyACQQA2AgxBASENQQohFAsgACAUOgABIAAgDToAACADQZABaiQAC7IMARN/IAUtABAhByAFKAIMIQggBSgCCCEJIAUoAgQhCiAFKAIAIQtBDCEMQQAhDQJAIAMoAgQiDiADKAIIIg9rQYMCSQ0AIAIoAgQiEEEOSQ0AIAFBgC1qIREgAUGAHWohEiABQYAUaiETIAFBgARqIRQgAygCACEVIAIoAgAhFiAEQQRxQQBHIRcDQCAWIQgCQAJAA0ACQAJAIApBDk0NACAKIQQMAQsgAiAQQX5qIhA2AgQgAiAIQQJqIhY2AgAgCkEQciEEIAgvAAAgCnQgC3IhCyAWIQgLAkACQCAUIAtB/wdxQQF0ai4BACIBQX9KDQBBCiEKA0ACQCALIAp2QQFxIAFBf3NqIgFBwARJDQBB//8BIQEgCkEBakH/AXEhDQwDCyAKQQFqIQogEyABQQF0ai4BACIBQQBIDQALIApB/wFxIQ0MAQsgAUEJdiENCyAEIA1rIQogCyANdiELAkACQAJAIAFBgAJxDQACQAJAIApBDk0NACAKIRgMAQsgAiAQQX5qIhA2AgQgAiAIQQJqIhY2AgAgCkEQciEYIAgvAAAgCnQgC3IhCyAWIQgLAkACQCAUIAtB/wdxQQF0ai4BACINQX9KDQBBCiEKA0ACQCALIAp2QQFxIA1Bf3NqIg1BwARJDQBB//8BIQ0gCkEBakH/AXEhBAwDCyAKQQFqIQogEyANQQF0ai4BACINQQBIDQALIApB/wFxIQQMAQsgDUEJdiEECyAPIA5PDQEgGCAEayEKIAsgBHYhCyADIA9BAWoiBDYCCCAVIA9qIAE6AAAgDUGAAnFFDQIgBCEPIA0hAQtBgAIhCEEAIQ0gAUH/A3EiBEGAAkcNBEEUIQwMBgsgDyAOQYzcwAAQ1wIACyAEIA5PDQEgAyAPQQJqIg82AgggFSAEaiANOgAAQQAhDQJAIA4gD2tBgwJPDQAgASEIDAULIBBBDk8NAAsgASEIDAMLIAQgDkGM3MAAENcCAAsCQCAEQZ0CTQ0AQSEhDEH/ASENIAQhCAwCCyABQX9qQR9xIgFBAXRBjN3AAGohCAJAAkAgCkEOTQ0AIBYhGCAKIQQMAQsgAiAQQX5qIhA2AgQgAiAWQQJqIhg2AgAgCkEQciEEIBYvAAAgCnQgC3IhCwsgAS0A7NxAIQcgCC8BACEIAkACQCABQWRqQWxPDQAgGCEZDAELIAsgB3YhCiALQX8gB3RBf3NxIAhqIQgCQCAEIAdrIgtBDk0NACAYIRkgCyEEIAohCwwBCyACIBBBfmoiEDYCBCACIBhBAmoiGTYCACALQRByIQQgGC8AACALdCAKciELCwJAAkAgEiALQf8HcUEBdGouAQAiAUF/Sg0AQQohCgNAAkAgCyAKdkEBcSABQX9zaiIBQcAESQ0AQf//ASEBIApBAWpB/wFxIRYMAwsgCkEBaiEKIBEgAUEBdGouAQAiAUEASA0ACyAKQf8BcSEWDAELIAFBCXYhFgsgBCAWayEKIAsgFnYhCwJAIAFB/wNxIgRBHU0NAEEiIQxB/wEhDQwCCyABQf8BcSIBQQF2IhYgFkEAR2shByAEQQF0LwHs3UAhCQJAAkAgAUEETw0AIBkhFgwBCwJAAkACQCAKQQ9JDQAgGSEWIAohGCALIQEMAQsgEEEBTQ0BIAIgEEF+aiIQNgIEIAIgGUECaiIWNgIAIApBEHIhGCAZLwAAIAp0IAtyIQELIBggB0H/AXEiBGshCiABIAR2IQsgAUF/IAR0QX9zcSAJaiEJDAELQQBBAiAQQcDewAAQywEACwJAIAkgDksNACAXIA8gCUlxDQAgDyAJayAGcSEBAkACQCAIQQNHDQAgD0F8Sw0BIA9BA2ogDksNASABQQJqIAZxIgQgDk8NASABIA5PDQEgAUEBaiAGcSIZIA5PDQEgFSAPaiIYIBUgAWotAAA6AAAgGCAVIBlqLQAAOgABIBggFSAEai0AADoAAgwBCyAVIA4gASAPIAggBhA8CyADIA8gCGoiDzYCCCAOIA9rQYMCSQ0CIBBBDUsNAQwCCwtB/wEhDUEeIQwLIAUgBzoAECAFIAg2AgwgBSAJNgIIIAUgCjYCBCAFIAs2AgAgACAMOgABIAAgDToAAAv2CwIDfwF+IwBB0ABrIgUkACAFIAM2AgggBSACNgIEAkACQAJAAkAgAUGBAkkNAEH9ASEGA0ACQAJAIAAgBmoiB0EDaiwAAEG/f0oNACAHQQJqLAAAQb9/TA0BIAZBAmohBgwFCyAGQQNqIQYMBAsgB0EBaiwAAEG/f0oNAiAHLAAAQb9/Sg0DIAZBfGoiBkF9Rw0AC0EAIQYMAgsgBSABNgIQIAUgADYCDEEAIQdBASEGDAILIAZBAWohBgsgBSAANgIMIAUgBjYCEEEFQQAgBiABSSIGGyEHQbS8xABBASAGGyEGCyAFIAc2AhggBSAGNgIUAkACQAJAAkACQAJAAkACQCACIAFLDQAgAyABSw0BIAIgA0sNAiACRQ0EIAIgAU8NBCAAIAJqLAAAQb9/Sg0EIAIhBwJAA0AgACAHaiwAAEG/f0oNASAHQX9qIgcNAAtBACEHCwNAIAAgAmosAABBv39KDQQgASACQQFqIgJHDQALIAEhAgwDCyAFQY8BrUIghiIIIAVBFGqthDcDOCAFIAggBUEMaq2ENwMwIAVBA61CIIYgBUEEaq2ENwMoQaqAwAAgBUEoaiAEEPkCAAsgBUGPAa1CIIYiCCAFQRRqrYQ3AzggBSAIIAVBDGqthDcDMCAFQQOtQiCGIAVBCGqthDcDKEHZgMAAIAVBKGogBBD5AgALIAVBjwGtQiCGIgggBUEUaq2ENwNAIAUgCCAFQQxqrYQ3AzggBUEDrUIghiIIIAVBCGqthDcDMCAFIAggBUEEaq2ENwMoQYCAwAAgBUEoaiAEEPkCAAsgBSAHNgIcIAUgAjYCIAJAIAcgAksNAAJAIAdFDQACQCAHIAFJDQAgByABRg0BDAILIAAgB2osAABBQEgNAQsCQAJAIAIgAUkNACACIAFHDQIMAQsgACACaiwAAEG/f0wNAQsgByACRg0CAkACQCAAIAdqIgAsAAAiB0F/TA0AIAdB/wFxIQcMAQsgAC0AAUE/cSEGIAdBH3EhAwJAIAdBX0sNACADQQZ0IAZyIQcMAQsgBkEGdCAALQACQT9xciEGAkAgB0FwTw0AIAYgA0EMdHIhBwwBCyAGQQZ0IAAtAANBP3FyIANBEnRBgIDwAHFyIQcLIAUgBzYCJCAFQY8BrUIghiIIIAVBFGqthDcDSCAFIAggBUEMaq2ENwNAIAVBkAGtQiCGIAVBHGqthDcDOCAFQZEBrUIghiAFQSRqrYQ3AzAgBUEDrUIghiAFQQRqrYQ3AyhBhoHAACAFQShqIAQQ+QIACyAAIAEgByACIAQQswMACyADRQ0CIAMgAU8NAiAAIANqLAAAQb9/Sg0CIAMhBwJAA0AgACAHaiwAAEG/f0oNASAHQX9qIgcNAAtBACEHCwJAA0AgACADaiwAAEG/f0oNASABIANBAWoiA0cNAAsgASEDCyAFIAc2AhwgBSADNgIgIAcgA0sNAQJAIAdFDQACQCAHIAFJDQAgByABRg0BDAMLIAAgB2osAABBQEgNAgsCQAJAIAMgAUkNACADIAFHDQMMAQsgACADaiwAAEG/f0wNAgsgByADRg0AAkACQCAAIAdqIgAsAAAiB0F/TA0AIAdB/wFxIQcMAQsgAC0AAUE/cSEGIAdBH3EhAwJAIAdBX0sNACADQQZ0IAZyIQcMAQsgBkEGdCAALQACQT9xciEGAkAgB0FwTw0AIAYgA0EMdHIhBwwBCyAGQQZ0IAAtAANBP3FyIANBEnRBgIDwAHFyIQcLIAUgBzYCJCAFQY8BrUIghiIIIAVBFGqthDcDSCAFIAggBUEMaq2ENwNAIAVBkAGtQiCGIAVBHGqthDcDOCAFQZEBrUIghiAFQSRqrYQ3AzAgBUEDrUIghiAFQQhqrYQ3AyhB14HAACAFQShqIAQQ+QIACyAEENwDAAsgACABIAcgAyAEELMDAAsgBUGPAa1CIIYiCCAFQRRqrYQ3AzggBSAIIAVBDGqthDcDMCAFQQOtQiCGIAVBCGqthDcDKEHZgMAAIAVBKGogBBD5AgAL9gwBB38jAEEgayIDJAACQAJAAkACQCAAKAIEIgQgACgCCCIFSQ0AAkACQCAEIAVrQQNLDQAgACAENgIIIANBBDYCFCADQQxqIAAgA0EUahDlAiAEIQYMAQsgACAFQQRqIgY2AggCQCAAKAIAIAVqIgUtAAFBAXQvAeSMQyAFLQAAQQF0LwHkkENywUEIdCAFLQACQQF0LgHkkENyIAUtAANBAXQuAeSMQ3IiBUEASA0AIANBADsBDCADIAU7AQ4MAQsgA0EMNgIUIANBDGogACADQRRqEOUCCwJAIAMvAQxBAUcNACADKAIQIQAMBAsgAy8BDiEFAkACQAJAAkACQAJAAkACQAJAAkACQCABRQ0AIAVBgHhxQf//A3FBgLgDRg0BCyAFQYDIAGpB//8DcUGA+ANPDQEgBSEHDAILIANBFDYCFCAAIANBFGoQ+AIhAAwMCyAAKAIAIQgDQAJAAkAgBiAETw0AIAggBmotAAAhBwwBCyADQQQ2AhQgA0EMaiAAIANBFGoQ5AICQCADLQAMQQFHDQAgAygCECEADA4LIAMtAA0hBwsgB0H/AXFB3ABHDQUgACAGQQFqIgc2AggCQAJAIAcgBE8NACAIIAdqLQAAIQcMAQsgA0EENgIUIANBDGogACADQRRqEOQCIAMtAAwNDCADLQANIQcLIAdB/wFxQfUARw0EIAAgBkECaiIHNgIIIAQgB0kNCgJAAkAgBCAHa0EDSw0AIAAgBDYCCCADQQQ2AhQgA0EMaiAAIANBFGoQ5QIgBCEGDAELIAAgBkEGaiIGNgIIAkAgCCAHaiIHLQABQQF0LwHkjEMgBy0AAEEBdC8B5JBDcsFBCHQgBy0AAkEBdC4B5JBDciAHLQADQQF0LgHkjENyIgdBAEgNACADQQA7AQwgAyAHOwEODAELIANBDDYCFCADQQxqIAAgA0EUahDlAgsCQCADLwEMRQ0AIAMoAhAhAAwNCyADLwEOIgdBgMAAakH//wNxQf/3A0sNAiABDQMCQCACKAIAIAIoAggiCWtBA0sNACACIAlBBEEBQQEQlQIgAigCCCEJCyACIAlBA2o2AgggAigCBCAJaiIJQe0BOgAAIAlBAmogBUE/cUGAAXI6AAAgCSAFQQZ2QS9xQYABcjoAASAHIQUgB0GAyABqQf//A3FBgPgDTw0ACwsgB0H//wNxQYABSQ0GAkAgAigCACACKAIIIgZrQQNLDQAgAiAGQQRBAUEBEJUCIAIoAgghBgsgAigCBCAGaiEAIAdB//8DcUGAEE8NBCAHQQZ2QUByIQVBAiEEDAULIAVBgNAAakH//wNxQQp0IAdBgMgAakH//wNxciIEQYCABGohBgJAIAIoAgAgAigCCCIAa0EDSw0AIAIgAEEEQQFBARCVAiACKAIIIQALIAIgAEEEajYCCCACKAIEIABqIgAgBkESdkHwAXI6AAAgAEEDaiAHQT9xQYABcjoAACAAIARBBnZBP3FBgAFyOgACIAAgBkEMdkE/cUGAAXI6AAFBACEADAkLIANBFDYCFCAAIANBFGoQ+AIhAAwICwJAIAENAAJAIAIoAgAgAigCCCIGa0EDSw0AIAIgBkEEQQFBARCVAiACKAIIIQYLIAIgBkEDajYCCCACKAIEIAZqIgZB7QE6AAAgBkECaiAFQT9xQYABcjoAACAGIAVBBnZBL3FBgAFyOgABIABBACACEH4hAAwICyAAIAZBAmo2AgggA0EXNgIUIAAgA0EUahD4AiEADAcLAkAgAQ0AAkAgAigCACACKAIIIgBrQQNLDQAgAiAAQQRBAUEBEJUCIAIoAgghAAsgAiAAQQNqNgIIIAIoAgQgAGoiAEHtAToAACAAQQJqIAVBP3FBgAFyOgAAIAAgBUEGdkEvcUGAAXI6AAFBACEADAcLIAAgBkEBajYCCCADQRc2AhQgACADQRRqEPgCIQAMBgsgACAHQQZ2QT9xQYABcjoAASAHQYDgA3FBDHZBYHIhBUEDIQQLIAAgBToAACACIAQgBmo2AgggACAEakF/aiAHQT9xQYABcjoAAEEAIQAMBAsCQCACKAIIIgAgAigCAEcNACACEMYCCyACKAIEIABqIAc6AAAgAiAAQQFqNgIIQQAhAAwDCyAFIAQgBEHQm8MAEMsBAAsgByAEIARB0JvDABDLAQALIAMoAhAhAAsgA0EgaiQAIAAL2wsCC38BfgJAIAQNACAAQQA2AjwgACADNgI4IAAgAjYCNCAAIAE2AjAgAEEAOgAOIABBgQI7AQwgACACNgIIIABCADcDAA8LQQEhBUEAIQZBACEHQQEhCAJAIARBAUYNAEEBIQlBASEKQQAhC0EBIQVBACEGA0ACQAJAIAYgC2oiDCAETw0AAkAgAyAJai0AAEH/AXEiCSADIAxqLQAAIgxJDQACQCAJIAxGDQBBASEFQQAhCyAKIQYgCkEBaiEKDAMLQQAgC0EBaiIJIAkgBUYiDBshCyAJQQAgDBsgCmohCgwCCyAKIAtqQQFqIgogBmshBUEAIQsMAQsgDCAEQeS7xAAQ1wIACyAKIAtqIgkgBEkNAAtBASEJQQEhCkEAIQtBASEIQQAhBwNAAkACQAJAIAcgC2oiDCAETw0AIAMgCWotAABB/wFxIgkgAyAMai0AACIMSw0BAkAgCSAMRg0AQQEhCEEAIQsgCiEHIApBAWohCgwDC0EAIAtBAWoiCSAJIAhGIgwbIQsgCUEAIAwbIApqIQoMAgsgDCAEQeS7xAAQ1wIACyAKIAtqQQFqIgogB2shCEEAIQsLIAogC2oiCSAESQ0ACwsCQAJAAkACQAJAAkAgBCAGIAcgBiAHSyILGyINSQ0AIAUgCCALGyIKIA1qIgsgCkkNASALIARLDQECQAJAIAMgAyAKaiANENwCRQ0AIARBA3EhCgJAAkACQCAEQX9qQQNPDQBCACEQQQAhCQwBCyAEQXxxIQxCACEQQQAhCQNAQgEgAyAJaiILQQNqMQAAhkIBIAtBAmoxAACGQgEgC0EBajEAAIZCASALMQAAhiAQhISEhCEQIAwgCUEEaiIJRw0ACyAKRQ0BCyADIAlqIQsDQEIBIAsxAACGIBCEIRAgC0EBaiELIApBf2oiCg0ACwsgBCANayILIA0gCyANSxtBAWohCkF/IQsgDSEHQX8hCQwBCyAEQX9qIQdBASEGQQAhC0EBIQxBACEIAkADQCAMIgkgC2oiDiAETw0BIAQgC2sgCUF/c2oiDCAETw0IIAcgCyAIamsiBSAETw0HAkACQAJAIAMgDGotAABB/wFxIgwgAyAFai0AACIFSQ0AIAwgBUYNASAJQQFqIQxBACELQQEhBiAJIQgMAgsgDkEBaiIMIAhrIQZBACELDAELQQAgC0EBaiIMIAwgBkYiBRshCyAMQQAgBRsgCWohDAsgBiAKRw0ACwtBASEGQQAhC0EBIQxBACEOAkADQCAMIgkgC2oiDyAETw0BIAQgC2sgCUF/c2oiDCAETw0FIAcgCyAOamsiBSAETw0GAkACQAJAIAMgDGotAABB/wFxIgwgAyAFai0AACIFSw0AIAwgBUYNASAJQQFqIQxBACELQQEhBiAJIQ4MAgsgD0EBaiIMIA5rIQZBACELDAELQQAgC0EBaiIMIAwgBkYiBRshCyAMQQAgBRsgCWohDAsgBiAKRw0ACwsgBCAOIAggDiAISxtrIQcCQAJAIAoNAEIAIRBBACEKDAELIApBA3EhCQJAAkAgCkEETw0AQgAhEEEAIQwMAQsgCkF8cSEGQgAhEEEAIQwDQEIBIAMgDGoiC0EDajEAAIZCASALQQJqMQAAhkIBIAtBAWoxAACGQgEgCzEAAIYgEISEhIQhECAGIAxBBGoiDEcNAAsgCUUNAQsgAyAMaiELA0BCASALMQAAhiAQhCEQIAtBAWohCyAJQX9qIgkNAAsLQQAhCyAEIQkLIAAgBDYCPCAAIAM2AjggACACNgI0IAAgATYCMCAAIAk2AiggACALNgIkIAAgAjYCICAAQQA2AhwgACAKNgIYIAAgBzYCFCAAIA02AhAgACAQNwMIIABBATYCAA8LQQAgDSAEQaS8xAAQywEACyAKIAsgBEGUvMQAEMsBAAsgDCAEQfS7xAAQ1wIACyAFIARBhLzEABDXAgALIAUgBEGEvMQAENcCAAsgDCAEQfS7xAAQ1wIAC/wMAQl/IwBBMGsiAiQAAkACQAJAAkAgASgCFCIDIAEoAhAiBE8NACABQQxqIQUgASgCDCEGA0AgBiADai0AACIHQXdqIghBF0sNAkEBIAh0QZOAgARxRQ0CIAEgA0EBaiIDNgIUIAQgA0cNAAsLIAJBBTYCICACIAFBDGoQ1gIgACACQSBqIAIoAgAgAigCBBD9AjYCBAwBCwJAAkACQAJAAkACQCAHQdsARg0AIAdB+wBGDQEgACABIAJBL2pB+MLAABA4IAEQ2QI2AgQMBgsgASABLQAYQX9qIgg6ABgCQCAIQf8BcUUNAEEBIQcgASADQQFqNgIUIAJBAToAHCACIAE2AhggAkEgaiACQRhqEJQBAkAgAi0AIEEBRw0AIAIoAiQhCAwECwJAAkACQAJAAkAgAi0AIUEBRw0AIAJBIGogAigCGBBdQQEhBwJAIAItACBBAUcNACACKAIkIQgMCQsgAi0AISEDIAJBIGogAkEYahCUASACLQAgQQFGDQdBASEHIAItACFBAUcNAiACQSBqIAIoAhgQXUEBIQcgAi0AIEEBRw0BIAIoAiQhCAwIC0EBIQdBAEHgtsAAEMgCIQgMBwsgAi0AISEIIAJBIGogAkEYahCUASACLQAgQQFGDQVBASEHIAItACFBAUcNAiACQSBqIAIoAhgQXUEBIQcgAi0AIEEBRw0BIAIoAiQhCAwGC0EBQeC2wAAQyAIhCAwFCyAIQRB0IANBCHRyIAItACFBGHRyIQcMBAtBAkHgtsAAEMgCIQgMAwsgAkEYNgIgIAJBCGogBRDWAiAAIAJBIGogAigCCCACKAIMEP0CNgIEDAULIAEgAS0AGEF/aiIIOgAYAkAgCEH/AXFFDQBBASEHIAEgA0EBajYCFCACQQE6ABwgAiABNgIYIAJBIGogAkEYahB4AkACQCACLQAgDQBBAiEJQQIhCkECIQUDQAJAAkACQCACLQAhQQFHDQAgAigCGCIDQQA2AgggAyADKAIUQQFqNgIUIAJBIGogA0EMaiADEFkgAigCJCEIAkACQAJAAkACQAJAIAIoAiAiBkECRg0AIAIoAighBAJAAkAgBkEBRw0AAkAgBEF8ag4EAAoKBQoLIAgoAABB8Oqx4wZGDQYgCCgAAEHw6s3DBkYNAQwJCwJAIARBfGoOBAAJCQMJCyAIKAAAQfDqseMGRg0FIAgoAABB8OrNwwZHDQgLIAlB/wFxQQJGDQVBASEHQbe2wABBBBDpAiEIDAsLQQEhBwwKCyAIKAAAQfDkvaMHcyAIQQNqKAAAQfTKjaMHc3JFDQEMBQsgCCgAAEHw5L2jB3MgCEEDaigAAEH0yo2jB3NyDQQLAkAgBUH/AXFBAkYNAEEBIQdBrLbAAEEHEOkCIQgMCAsCQAJAIAMQgAIiCA0AIAJBIGogAxBdIAItACBBAUcNASACKAIkIQgLQQEhBwwICyACLQAhIQUMBAsCQCAKQf8BcUECRg0AQQEhB0GztsAAQQQQ6QIhCAwHCwJAAkAgAxCAAiIIDQAgAkEgaiADEF0gAi0AIEEBRw0BIAIoAiQhCAtBASEHDAcLIAItACEhCgwDCwJAAkAgAxCAAiIIDQAgAkEgaiADEF0gAi0AIEEBRw0BIAIoAiQhCAtBASEHDAYLIAItACEhCQwCCwJAAkAgBUH/AXFBAkYNACAKQf8BcUECRg0BAkAgCUH/AXFBAkYNACAKQf8BcUEQdCAFQf8BcUEIdHIgCUEYdHIhBwwHC0EBIQdBt7bAAEEEEOgCIQgMBgtBASEHQay2wABBBxDoAiEIDAULQQEhB0GztsAAQQQQ6AIhCAwECyADECAiCEUNAEEBIQcMAwsgAkEgaiACQRhqEHggAi0AIEUNAAsLIAIoAiQhCAsgASABLQAYQQFqOgAYIAEQ4gEhAwJAIAdBAXENACADDQUMBAsCQCADRQ0AIAMQrQILIAghAwwECyACQRg2AiAgAkEQaiAFENYCIAAgAkEgaiACKAIQIAIoAhQQ/QI2AgQMBAsgAigCJCEIQQEhBwsgASABLQAYQQFqOgAYIAEQqwEhAwJAIAdBAXENACADRQ0BDAILAkAgAw0AIAghAwwCCyADEK0CIAghAwwBCyAAQQNqIAdBGHY6AAAgACAHQQh2OwABQQAhAwwCCyAAIAMgARDZAjYCBAtBASEDCyAAIAM6AAAgAkEwaiQAC8IMAgF/Bn4jAEGgBmsiAiQAIAJB0AVqIAEQXiACIAIpA4AGIAIpA/gFIAIpA/AFIgNCGoh8IgRCGYh8IgWnQf///x9xNgIYIAIgAikD4AUgAikD2AUgAikD0AUiBkIaiHwiB0IZiHwiCKdB////H3E2AgggAiACKQOIBiAFQhqIfCIFp0H///8PcTYCHCACIAIpA+gFIAhCGoh8IginQf///w9xNgIMIAIgBUIZiCACKQOQBnwiBadB////H3E2AiAgAiAIQhmIIANC////H4N8IgNCGoggBEL///8Pg3w+AhQgAiADp0H///8fcTYCECACIAVCGoggAikDmAZ8IgOnQf///w9xNgIkIAIgA0IZiEITfiAGQv///x+DfCIDQhqIIAdC////D4N8PgIEIAIgA6dB////H3E2AgAgAkHQBWogAhBeIAIgAikDgAYgAikD+AUgAikD8AUiA0IaiHwiBEIZiHwiBadB////H3E2AsAFIAIgAikD4AUgAikD2AUgAikD0AUiBkIaiHwiB0IZiHwiCKdB////H3E2ArAFIAIgAikDiAYgBUIaiHwiBadB////D3E2AsQFIAIgAikD6AUgCEIaiHwiCKdB////D3E2ArQFIAIgBUIZiCACKQOQBnwiBadB////H3E2AsgFIAIgCEIZiCADQv///x+DfCIDQhqIIARC////D4N8PgK8BSACIAOnQf///x9xNgK4BSACIAVCGoggAikDmAZ8IgOnQf///w9xNgLMBSACIANCGYhCE34gBkL///8fg3wiA0IaiCAHQv///w+DfD4CrAUgAiADp0H///8fcTYCqAUgAkHQBWogAkGoBWoQXiACIAIpA4AGIAIpA/gFIAIpA/AFIgNCGoh8IgRCGYh8IgWnQf///x9xNgJAIAIgAikD4AUgAikD2AUgAikD0AUiBkIaiHwiB0IZiHwiCKdB////H3E2AjAgAiACKQOIBiAFQhqIfCIFp0H///8PcTYCRCACIAIpA+gFIAhCGoh8IginQf///w9xNgI0IAIgBUIZiCACKQOQBnwiBadB////H3E2AkggAiAIQhmIIANC////H4N8IgNCGoggBEL///8Pg3w+AjwgAiADp0H///8fcTYCOCACIAVCGoggAikDmAZ8IgOnQf///w9xNgJMIAIgA0IZiEITfiAGQv///x+DfCIDQhqIIAdC////D4N8PgIsIAIgA6dB////H3E2AiggAkHQAGogASACQShqEDMgAkH4AGogAiACQdAAahAzIAJB0AVqIAJB+ABqEF4gAiACKQOABiACKQP4BSACKQPwBSIDQhqIfCIEQhmIfCIFp0H///8fcTYCuAEgAiACKQPgBSACKQPYBSACKQPQBSIGQhqIfCIHQhmIfCIIp0H///8fcTYCqAEgAiACKQOIBiAFQhqIfCIFp0H///8PcTYCvAEgAiACKQPoBSAIQhqIfCIIp0H///8PcTYCrAEgAiAFQhmIIAIpA5AGfCIFp0H///8fcTYCwAEgAiAIQhmIIANC////H4N8IgNCGoggBEL///8Pg3w+ArQBIAIgA6dB////H3E2ArABIAIgBUIaiCACKQOYBnwiA6dB////D3E2AsQBIAIgA0IZiEITfiAGQv///x+DfCIDQhqIIAdC////D4N8PgKkASACIAOnQf///x9xNgKgASACQcgBaiACQdAAaiACQaABahAzIAJB8AFqIAJByAFqQQUQYCACQZgCaiACQfABaiACQcgBahAzIAJBwAJqIAJBmAJqQQoQYCACQegCaiACQcACaiACQZgCahAzIAJBkANqIAJB6AJqQRQQYCACQbgDaiACQZADaiACQegCahAzIAJB4ANqIAJBuANqQQoQYCACQYgEaiACQeADaiACQZgCahAzIAJBsARqIAJBiARqQTIQYCACQdgEaiACQbAEaiACQYgEahAzIAJBgAVqIAJB2ARqQeQAEGAgAkGoBWogAkGABWogAkHYBGoQMyACQdAFaiACQagFakEyEGAgACACQdAFaiACQYgEahAzIAAgAikCmAE3AkggACACKQKQATcCQCAAIAIpAogBNwI4IAAgAikCgAE3AjAgACACKQJ4NwIoIAJBoAZqJAALpgwCJ38MfiMAQdABayIDJAAgAyABKQIoIio3AwggAyABKQIwIis3AxAgAyABKQJINwMoIAMgASkCQDcDICADIAEpAjg3AxggAyAqpyABKAIAajYCCCADICunIAEoAghqNgIQIAMgAygCDCABKAIEajYCDCADIAMoAhQgASgCDGo2AhQgAyADKAIYIAEoAhBqNgIYIAMgAygCHCABKAIUajYCHCADIAMoAiAgASgCGGo2AiAgAyADKAIkIAEoAhxqNgIkIAMgAygCKCABKAIgajYCKCADIAMoAiwgASgCJGo2AiwgA0EwaiABQShqIAEQlQEgA0HYAGogA0EIaiACEDMgA0GAAWogA0EwaiACQShqEDMgA0GoAWogAUH4AGogAkHQAGoQMyABKAJQIQQgASgCVCEFIAEoAlghBiABKAJcIQcgASgCYCEIIAEoAmQhCSABKAJoIQogASgCbCELIAEoAnAhDCABKAJ0IQ0gAygCqAEhASADKAKsASECIAMoArABIQ4gAygCtAEhDyADKAK4ASEQIAMoArwBIREgAygCwAEhEiADKALEASETIAMoAsgBIRQgAygCzAEhFSADKAKAASEWIAMoAlghFyADKAKEASEYIAMoAlwhGSADKAKIASEaIAMoAmAhGyADKAKMASEcIAMoAmQhHSADKAKQASEeIAMoAmghHyADKAKUASEgIAMoAmwhISADKAKYASEiIAMoAnAhIyADKAKcASEkIAMoAnQhJSADKAKgASEmIAMoAnghJyAAIAMoAnwiKCADKAKkASIpajYCTCAAICcgJmo2AkggACAlICRqNgJEIAAgIyAiajYCQCAAICEgIGo2AjwgACAfIB5qNgI4IAAgHSAcajYCNCAAIBsgGmo2AjAgACAZIBhqNgIsIAAgFyAWajYCKCAAIBUgDUEBdCINajYCdCAAIBQgDEEBdCIMajYCcCAAIBMgC0EBdCILajYCbCAAIBIgCkEBdCIKajYCaCAAIBEgCUEBdCIJajYCZCAAIBAgCEEBdCIIajYCYCAAIA8gB0EBdCIHajYCXCAAIA4gBkEBdCIGajYCWCAAIAIgBUEBdCIFajYCVCAAIAEgBEEBdCIEajYCUCAAIB8gHmtB8P///wNqrSIqQhqIICEgIGtB8P///wFqrXwiK0IZiCAjICJrQfD///8Daq18IiynQf///x9xNgIYIAAgFyAWa0HQ/f//A2qtIi1CGoggGSAYa0Hw////AWqtfCIuQhmIIBsgGmtB8P///wNqrXwiL6dB////H3E2AgggACAIIBBrQfD///8Daq0iMEIaiCAJIBFrQfD///8Baq18IjFCGYggCiASa0Hw////A2qtfCIyp0H///8fcTYCkAEgACAEIAFrQdD9//8Daq0iM0IaiCAFIAJrQfD///8Baq18IjRCGYggBiAOa0Hw////A2qtfCI1p0H///8fcTYCgAEgACAsQhqIICUgJGtB8P///wFqrXwiLKdB////D3E2AhwgACAvQhqIIB0gHGtB8P///wFqrXwiL6dB////D3E2AgwgACAyQhqIIAsgE2tB8P///wFqrXwiMqdB////D3E2ApQBIAAgNUIaiCAHIA9rQfD///8Baq18IjWnQf///w9xNgKEASAAICxCGYggJyAma0Hw////A2qtfCIsp0H///8fcTYCICAAIC9CGYggKkL///8fg3wiKkIaiCArQv///w+DfD4CFCAAICqnQf///x9xNgIQIAAgMkIZiCAMIBRrQfD///8Daq18IiqnQf///x9xNgKYASAAIDVCGYggMEL///8fg3wiK0IaiCAxQv///w+DfD4CjAEgACArp0H///8fcTYCiAEgACAsQhqIICggKWtB8P///wFqrXwiK6dB////D3E2AiQgACAqQhqIIA0gFWtB8P///wFqrXwiKqdB////D3E2ApwBIAAgK0IZiEITfiAtQv///x+DfCIrQhqIIC5C////D4N8PgIEIAAgK6dB////H3E2AgAgACAqQhmIQhN+IDNC////H4N8IipCGoggNEL///8Pg3w+AnwgACAqp0H///8fcTYCeCADQdABaiQAC4cMAQh/IwBBMGsiBiQAIAYgASACIAMgBCAFEFACQAJAAkACQAJAIAYoAgAiB0GAgICAeEcNACAGIAYtAAQ6AA8gBkEANgIYIAZCgICAgBA3AhAgBkH4vcAANgIgIAZCoICAgAY3AiQgBiAGQRBqNgIcIAZBD2ogBkEcahCpAg0CIAYoAhAhBSAGKAIUIgQgBigCGBCBBCEIAkAgBUUNACAEIAVBARDUAwtBgICAgHghCQwBCyAGKAIIIQQgBigCBCEKEIkEQYABQQEQ4QMiCEUNAiAGIAg2AiAgBkGAATYCHCAIQdsAOgAAIAYgBkEcajYCAAJAAkAgBA0AIAhB3QA6AAFBAiELQYABIQkMAQsgCEH7ADoAASAGQQI2AiQgBkEBOgAUIAYgBjYCEAJAAkAgBkEQakHEuMAAIAooAgwQzQEiCA0AIAZBEGpByrjAACAKKAIQEM0BIggNACAGKAIQIgMoAgAhBSAKKAIIIQsgCigCBCEJAkAgBi0AFEEBRg0AAkAgBSgCACAFKAIIIghHDQAgBSAIQQFBAUEBEJQCIAUoAgghCAsgBSAIQQFqNgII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fnwgCa0iJiAjfnwgDK0iJyALQRNsrSIofnwgGCATfnwgISAHrSIpfnwgHCARfnwgHiAVfnwgICAXfnwgIiAbfnwgECAVfiASIBF+fCAUIBd+fCAWIBt+fCAYIB1+fCAaIAZBE2ytIip+fCAcIB9+fCAeICF+fCAgICN+fCAiICh+fCIrQhqIfCIsQhmIfCItp0H///8fcTYCGCAAIBAgF34gEiAVfnwgFCAbfnwgFiAqfnwgGCAffnwgGiAEQRNsrSIufnwgHCAhfnwgHiAjfnwgICAofnwgIiAOQRNsrSIvfnwgKSAofiAkICN+fCAmIC9+fCAnIA9BE2ytIjB+fCAYIBV+fCAhICV+fCAcIBd+fCAeIBt+fCAgICp+fCAiIC5+fCAQIBt+IBIgF358IBQgKn58IBYgLn58IBogCEETbK1+fCAhIBh+fCAcICN+fCAeICh+fCAgIC9+fCAiIDB+fCIwQhqIfCIxQhmIfCIyp0H///8fcTYCCCAAICQgHX4gJSAZfnwgKSAffnwgJyAjfnwgGCANrSIufnwgISAmfnwgHCATfnwgHiARfnwgICAVfnwgIiAXfnwgLUIaiHwiLadB////D3E2AhwgACApICN+ICUgH358ICYgKH58ICcgL358IBggEX58ICEgJH58IBwgFX58IB4gF358ICAgG358ICIgKn58IDJCGoh8IiOnQf///w9xNgIMIAAgECATfiASIC5+fCAUIBF+fCAWIBV+fCAYIAKtIht+fCAaIBd+fCAcIBl+fCAeIB1+fCAgIB9+fCAiICF+fCAtQhmIfCIXp0H///8fcTYCICAAICNCGYggK0L///8fg3wiI0IaiCAsQv///w+DfD4CFCAAICOnQf///x9xNgIQIAAgJCAZfiAlIBt+fCApIB1+fCAmIB9+fCAYIAqtfnwgISAnfnwgHCAufnwgHiATfnwgICARfnwgIiAVfnwgF0IaiHwiGKdB////D3E2AiQgACAYQhmIQhN+IDBC////H4N8IhhCGoggMUL///8Pg3w+AgQgACAYp0H///8fcTYCAAvJCwEEfyMAQZADayIIJAACQAJAIAcgBUkNAAJAIAVFDQAgBiAEIAX8CgAACyAIIAApABg3AxggCCAAKQAQNwMQIAggACkACDcDCCAIIAApAAA3AwAgCEIANwOgAiAIIAE3A5gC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IAMgCSABQfDmwAAQywEAC0GA58AAQS9BsOfAABCnAwALQcDnwABByABBiOjAABCnAwALIA0gAUGY6MAAENcCAAsgDSABQajowAAQ1wIACyAIQQFqIAFBuOjAABDXAgALIAcgAUHI6MAAENcCAAtBACACQQNqIAFBwMXAABDLAQALIAIgAkEEaiABQdDFwAAQywEAC0HI7MAAQStBmOzAABD5AgALIAhBAmogAUHY6MAAENcCAAsCQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgBEEDcQ4EDgABAg4LIAIgBXEiByABSQ0KIAcgAUHo6MAAENcCAAsgA0EBaiIJIAFPDQEgAkEBaiAFcSIHIAFPDQIgAiAFcSICIAFPDQMgAyABSQ0KIAMgAUGw6sAAENcCAAsgA0ECaiIJIAFPDQMgAkECaiAFcSIHIAFPDQQgAiAFcSIGIAFPDQUgAyABTw0GIAAgA2ogACAGai0AADoAACACQQFqIAVxIgIgAU8NByADQQFqIgMgAUkNCSADIAFBiOzAABDXAgALQYjpwABBL0G46cAAEKcDAAtByOnAAEHIAEGQ6sAAEKcDAAsgAiABQaDqwAAQ1wIAC0HA6sAAQS9B8OrAABCnAwALQYDrwABByABByOvAABCnAwALIAYgAUHY68AAENcCAAsgAyABQejrwAAQ1wIACyACIAFB+OvAABDXAgALAkAgAyABTw0AIAMhCQwCCyADIAFB+OjAABDXAgALIAAgA2ogACACai0AADoAAAsgACAJaiAAIAdqLQAAOgAACwv2CQIHfwF+IwBBkAhrIgMkACADQbgBaiABIAIQeSADQbwBaiECAkACQCADKAK4ASIBQYCAgIB4Rw0AIAMgAigCCDYCqAcgAyACKQIANwOgByADQaAHahCaAiECIABBgoCAgHg2AgAgACACNgIEDAELIAMoArwBIQQgA0EEakEIaiADQbgBakEIakHMAPwKAAAgAyAENgIIIAMgATYCBCADQbgBaiADKAIUIAMoAhgQ4QECQAJAAkAgAygCuAFBAUcNACADIAIoAgg2ArgHIAMgAikCADcDsAcgA0GwB2oQmgIhAiAAQYKAgIB4NgIAIAAgAjYCBAwBCyADKALEASEFIAMoAsABIQIgAygCvAEhASADQbgBaiADKAIgIAMoAiQQ4QECQAJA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BiADKAJoIQcgAygCZCEIIAMoAmAhCSADKAJYIQogAygCVCELIAMoAlAhDCADIAMpAyA3A8ABIAMgAykDGDcDuAEgAyADKQMQNwOwASADIAMpAwg3A6gBIAMgAykDADcDoAEgA0HQ/f//AyAMa60iDUIaiEHw////ASALa618Ig5CGYhB8P///wMgCmutfCIPp0H///8fcTYC0AEgA0Hw////AyAJa60iEEIaiEHw////ASAIa618IhFCGYhB8P///wMgB2utfCISp0H///8fcTYC4AEgAyAPQhqIQfD///8BIAZrrXwiD6dB////D3E2AtQBIAMgEkIaiEHw////ASAFa618IhKnQf///w9xNgLkASADIA9CGYggEEL///8fg3wiD6dB////H3E2AtgBIAMgEkIZiEHw////AyAEa618IhCnQf///x9xNgLoASADIA9CGoggEUL///8Pg3w+AtwBIAMgEEIaiEHw////ASACa618Ig+nQf///w9xNgLsASADIA9CGYhCE34gDUL///8fg3wiDadB////H3E2AsgBIAMgDUIaiCAOQv///w+DfD4CzAEgAyADQfgAaiABEFUgACADQfgA/AoAACADQfABaiQAC94GAQt/IwBBwAhrIggkACAIIAApABg3A6gIIAggACkAEDcDoAggCCAAKQAINwOYCCAIIAApAAA3A5AIIAhBiARqIAhBkAhqEBMgCEEIaiAIQYgEahC6AQJAAkAgByAFSQ0AAkAgBUUNACAGIAQgBfwKAAALIAhCADcCqAggCEIANwKgCCAIQYCAgAg2ApwIIAhBADYCkAggCCABQjiGIAFCgP4Dg0IohoQgAUKAgPwHg0IYhiABQoCAgPgPg0IIhoSEIAFCCIhCgICA+A+DIAFCGIhCgID8B4OEIAFCKIhCgP4DgyABQjiIhISEIgE3ApQIIAhBiARqIAhBCGogCEGQCGoQGyAIIAgpApAENwOICCAIIAgpAogENwOACCAIQoGAgIAQNwL4ByAIIAE3AvAHIAhBADYC7AcgCCAIQQhqNgLoByAGIQQgBSEAAkAgBUERSQ0AIAggBjYClAggCCAGNgKQCCAIIAVBBHY2ApgIIAVBD3EhACAGIAVB8P///wdxaiEEIAhB6AdqIAhBkAhqECcLAkAgAEUNAAJAQQBBECAAayAAQQ9LGyIJRQ0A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IAAgASgCUCAAKAJQIgNzIAJxIANzNgJQIAAgASgCVCAAKAJUIgNzIAJxIANzNgJUIAAgASgCWCAAKAJYIgNzIAJxIANzNgJYIAAgASgCXCAAKAJcIgNzIAJxIANzNgJcIAAgASgCYCAAKAJgIgNzIAJxIANzNgJgIAAgASgCZCAAKAJkIgNzIAJxIANzNgJkIAAgASgCaCAAKAJoIgNzIAJxIANzNgJoIAAgASgCbCAAKAJsIgNzIAJxIANzNgJsIAAgASgCcCAAKAJwIgNzIAJxIANzNgJwIAAgASgCdCAAKAJ0IgFzIAJxIAFzNgJ0C5YGAgh/BX4jAEGgBWsiAyQAIANBCGogAhBDIANCADcDaCADQgA3A2AgA0IANwNYIANCADcDUCADQgA3A0hBACECIANBACkCrPxAIgs3A3AgA0EAKQK0/EAiDDcDeCADQQApArz8QCINNwOAASADQQApAsT8QCIONwOIASADQQApAsz8QCIPNwOQASADIAs3A5gBIAMgDDcDoAEgAyANNwOoASADIA43A7ABIAMgDzcDuAEgA0IANwPgASADQgA3A9gBIANCADcD0AEgA0IANwPIASADQgA3A8ABIANB6AFqQfgAaiEEIANB6AFqQdAAaiEFIANB6AFqQShqIQYgA0GIA2pB0ABqIQcgA0GIA2pBKGohCCADQYgDakH4AGohCQJAAkADQAJAAkAgAkHAAEYNACACQQFxDQEgAkEBaiECDAILIANBiANqIANByABqQQQQpQEgA0HIAGogA0GIA2pBoAH8CgAAIANB6AFqQfgAaiEEIANB6AFqQdAAaiEFIANB6AFqQShqIQYgA0GIA2pB0ABqIQcgA0GIA2pBKGohCCADQYgDakH4AGohCUEAIQIDQAJAAkAgAkHAAEYNACACQQFxRQ0BIAJBAWohAgwCCyAAIANByABqQaAB/AoAACADQaAFaiQADwsgAkEBdiEKIAJBwABPDQMgA0GoBGogASAKQcAHbGogA0EIaiACai0AABBSIANBiANqIANByABqIANBqARqEDAgA0HoAWogA0GIA2ogCRAzIAYgCCAHEDMgBSAHIAkQMyAEIANBiANqIAgQMyADQcgAaiADQegBakGgAfwKAAAgAkEBaiECDAALCyACQQF2IQogAkHAAE8NAiADQagEaiABIApBwAdsaiAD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AgAiByAFai0AACIIQdwARg0AAkAgCEEiRg0AIAEgBUEBajYCCCADQRA2AhQgACABIANBFGoQ5gIMCAsCQAJAIAIoAggiCEUNACAFIARPDQEgBCAFIAZBlJXDABDLAQALAkACQCAFIARJDQAgASAFQQFqNgIIIANBCGogByAEaiAFIARrEF8CQCADKAIIDQAgAygCECEFIAMoAgwhAQwKCyADQQ82AhQgAyABIANBFGoQ5wIgAygCACIBRQ0BIAMoAgQhBQwJCyAEIAUgBkGElcMAEMsBAAsgACADKAIENgIEIABBAjYCAAwICwJAAkACQCAFIARrIgYgAigCACAIa00NACACIAggBkEBQQEQlQIgAigCCCEIDAELIAUgBEYNAQsgBkUNACACKAIEIAhqIAcgBGogBvwKAAALIAEgBUEBajYCCCACIAggBmoiBTYCCCADQQhqIAIoAgQgBRBfAkACQCADKAIIDQAgAygCECEFIAMoAgwhAQwBCyADQQ82AhQgAyABIANBFGoQ5wIgAygCACIBRQ0FIAMoAgQhBQsgACAFNgIIIAAgATYCBCAAQQE2AgAMBwsgBSAESQ0EAkACQAJAIAUgBGsiBiACKAIAIAIoAggiCGtNDQAgAiAIIAZBAUEBEJUCIAIoAgghCAwBCyAFIARGDQELIAZFDQAgAigCBCAIaiAHIARqIAb8CgAACyABIAVBAWo2AgggAiAIIAZqNgIIIAFBASACEH4iBUUNAAsgAEECNgIAIAAgBTYCBAwFCyADQQQ2AhQgACABIANBFGoQ5gIMBAsgBSAGQfSUwwAQ1wIACyAAIAMoAgQ2AgQgAEECNgIADAILIAQgBSAGQaSVwwAQywEACyAAIAU2AgggACABNgIEIABBADYCAAsgA0EgaiQAC5UGAgV/BX4jAEGAAWsiBCQAIAG9IglC/////////weDIgpCgICAgICAgAiEIAlCAYZC/v///////w+DIAlCNIinQf8PcSIFGyILQgGDIQxBAiEGAkACQAJAAkACQCAKUCIHQQJBAyAHG0EEIAlCgICAgICAgPj/AIMiClAbIApCgICAgICAgPj/AFEbDgUEAAECAwQLQQMhBgwDC0EEIQYMAgsgBUHNd2ohCCAMp0EBcyEGQgEhDQwBC0KAgICAgICAICALQgGGIAtCgICAgICAgAhRIggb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LAAAIQgCQAJAAkAgBkGgfmoODgACAgICAgICAgICAgIBAgsgCEFgcUGgf0YNAwwECyAIQZ9/Sg0DDAILAkAgB0EfakH/AXFBDEkNACAHQX5xQW5HDQMgCEFASA0CDAMLIAhBQEgNAQwCCyABIAhqLAAAIQgCQAJAAkACQCAGQZB+ag4FAQAAAAIACyAHQQ9qQf8BcUECSw0EIAhBQEgNAgwECyAIQfAAakH/AXFBMEkNAQwDCyAIQY9/Sg0CCwJAIANBAmoiBiACSQ0AQgAhCQwCCwJAIAEgBmosAABBv39MDQBCgICAgJDAACEJDAILQgAhCSADQQNqIgYgAk8NASABIAZqLAAAQUBIDQJCgICAgJDgACEJDAELQgAhCSADQQJqIgYgAk8NACABIAZqLAAAQb9/TA0BQoCAgICQwAAhCQsgACAJIAOthDcCBCAAQQE2AgAPCyAGQQFqIQMMAgsgA0EBaiEDDAELIAMgAk8NAANAIAEgA2osAABBAEgNASACIANBAWoiA0cNAAwDCwsgAyACSQ0ACwsgACACNgIIIAAgATYCBCAAQQA2AgALqgUCAX8GfiMAQYABayIDJAAgA0EwaiABEF4gAyADKQNgIAMpA1ggAykDUCIEQhqIfCIFQhmIfCIGp0H///8fcTYCICADIAMpA0AgAykDOCADKQMwIgdCGoh8IghCGYh8IgmnQf///x9xNgIQIAMgAykDaCAGQhqIfCIGp0H///8PcTYCJCADIAMpA0ggCUIaiHwiCadB////D3E2AhQgAyAGQhmIIAMpA3B8IganQf///x9xNgIoIAMgCUIZiCAEQv///x+DfCIEQhqIIAVC////D4N8PgIcIAMgBKdB////H3E2AhggAyAGQhqIIAMpA3h8IgSnQf///w9xNgIsIAMgBEIZiEITfiAHQv///x+DfCIEQhqIIAhC////D4N8PgIMIAMgBKdB////H3E2AggCQCACQQJJDQAgAkF/aiECA0AgA0EwaiADQQhqEF4gAyADKQNgIAMpA1ggAykDUCIEQhqIfCIFQhmIfCIGp0H///8fcTYCICADIAMpA0AgAykDOCADKQMwIgdCGoh8IghCGYh8IgmnQf///x9xNgIQIAMgAykDaCAGQhqIfCIGp0H///8PcTYCJCADIAMpA0ggCUIaiHwiCadB////D3E2AhQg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EkIDhjwAQCAHIBJCBYg8AEEgB0EAOwBNIAcgEkINiDwAQiAHIAStIhNCHYg8AEwgByASQhWIPABDIAcgE0IViDwASyAHIBJCHYg8AEQgByATQg2IPABKIAdBADoARSAHIBNCBYg8AEkgByATQgOGPABIIAdBADsARiAHIAdBwABqELECIAcgBykDADcDICAHIAcpAwg3AyggByAHKQMQNwMwIAcgBykDGDcDOCAHQcAAaiAHQSBqEK0DIActAE8hASAHLQBOIQQgBy0ATSEGIActAEwhAyAHLQBLIQUgBy0ASiEIIActAEkhCSAHLQBIIQogBy0ARyELIActAEYhDCAHLQBFIQ0gBy0ARCEOIActAEMhDyAHLQBCIRAgBy0AQSERIAAgBy0AQCACLQAPczoADyAAIBEgAi0ADnM6AA4gACAQIAItAA1zOgANIAAgDyACLQAMczoADCAAIA4gAi0AC3M6AAsgACANIAItAApzOgAKIAAgDCACLQAJczoACSAAIAsgAi0ACHM6AAggACAKIAItAAdzOgAHIAAgCSACLQAGczoABiAAIAggAi0ABXM6AAUgACAFIAItAARzOgAEIAAgAyACLQADczoAAyAAIAYgAi0AAnM6AAIgACAEIAItAAFzOgABIAAgASACLQAAczoAACAHQdAAaiQAC6YEAQd/IwBBEGsiAyQAAkACQAJAIAIoAgQiBEUNACAAIAIoAgAgBCABKAIMEQYADQELAkAgAigCDCIFDQBBACECDAILIAIoAggiBCAFQQxsaiEGA0ACQAJAAkACQAJAAkACQAJAIAQvAQAOAwABAgALIAQoAgQiAkHBAEkNAiABQQxqKAIAIQUDQCAAQaS7xABBwAAgBREGAA0JIAJBQGoiAkHAAEsNAAwGCwsgBC8BAiECIANBADoADCADQQA2AgggAg0CQQEhBQwDCyAAIAQoAgQgBCgCCCABQQxqKAIAEQYARQ0EDAYLIAINAgwDCyACQfb/F2ogAkGc/x9qcSACQZj4N2ogAkHwsR9qcXNBEXZBAWohBQsgA0EIaiAFQX9qIgdqIgggAiACQQpuIglBCmxrQTByOgAAAkAgB0UNACAIQX9qIAlBCnBBMHI6AAAgBUECRg0AIAhBfmogAkHkAG5BCnBBMHI6AAAgBUEDRg0AIAhBfWogAkHoB25BCnBBMHI6AAAgBUEERg0AIAhBfGogAkGQzgBuQTByOgAAIAVBBUYNACAIQXtqQTA6AAAgBUEGRg0AIAhBempBMDoAACAFQQdGDQAgCEF5akEwOgAACyAAIANBCGogBSABQQxqKAIAEQYARQ0BDAMLIABBpLvEACACIAFBDGooAgARBgANAgsgBEEMaiIEIAZHDQALQQAhAgwBC0EBIQILIANBEGokACACC4kFAgZ/AX4jAEHAA2siASQAIAFB0AJqQaC8wABBIRA7AkACQAJAIAEoAtACIgJBgICAgHhGDQAgASABKQDVAjcAxQEgASABKQDdAjcAzQEgASABKQDlAjcA1QEgASABKADsAjYA3AEgASABLQDUAjoAxAEgASACNgLAASABQdACaiABQcABahDFAiABQeABaiABQdACakHBvMAAQRoQnQIgASgC4AEiAkGAgICAeEcNAQsgAEGAgICAeDYCACAAQQA6AAQMAQsgAS0A5AEhAyABQThqQQVqIAFB4AFqQQVqQesA/AoAACABIAM6ADwgASACNgI4IAFBIGogAUE4ahBhAkAgASgCICIDQYCAgIB4Rw0AIABBgICAgHg2AgAgAEEBOgAEAkAgAkUNACABKAI8IAJBARDUAwsCQCABKAJEIgBFDQAgASgCSCAAQQF0QQEQ1AMLIAEoAlghAgJAIAEoAlwiACgCACIDRQ0AIAIgAxEBAAsgACgCBCIDRQ0BIAIgAyAAKAIIENQDDAELIAEgASkAJSIHNwMIIAEgASkALTcDECABIAEoADQ2ABcgASAHPgKoASABIAEoAAs2AKsBIAEgASkADzcDsAEgASABKAAXNgK4ASABLQAkIQQCQCACRQ0AIAEoAjwgAkEBENQDCwJAIAEoAkQiAkUNACABKAJIIAJBAXRBARDUAwsgASgCWCEFAkAgASgCXCICKAIAIgZFDQAgBSAGEQEACwJAIAIoAgQiBkUNACAFIAYgAigCCBDUAwsgACAEOgAEIAAgAzYCACAAIAEoAqgBNgAFIAAgASgAqwE2AAggACABKQOwATcCDCAAIAEoArgBNgIUCyABQcADaiQAC64EAQZ/IwBBEGsiAyQAAkACQAJAAkACQANAIAEoAgghBCABQQEQZCABKAIIIgUgASgCBCIGRg0BIAUgBk8NAgJAIAEoAgAiByAFai0AACIIQdwARg0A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JAALxwMCA38NfiAAIAEoAANBAnZB////H3EgACgCKGqtIgYgACgCFCIDrSIHfiABKAAAQf///x9xIAAoAiRqrSIIIAAoAhgiBK0iCX58IAEoAAZBBHZB////H3EgACgCLGqtIgogADUCECILfnwgASgACUEGdiAAKAIwaq0iDCAAKAIgIgVBBWytIg1+fCAAKAI0QQBBgICACCACG2ogASgADEEIdmqtIg4gACgCHCIBQQVsrSIPfnwgBiALfiAIIAd+fCAKIA1+fCAMIA9+fCAOIARBBWytIhB+fCAGIA1+IAggC358IAogD358IAwgEH58IA4gA0EFbK1+fCIPQhqIQv////8Pg3wiEEIaiEL/////D4N8IhGnQf///x9xNgIsIAAgBiAJfiAIIAGtIhJ+fCAKIAd+fCAMIAt+fCAOIA1+fCARQhqIQv////8Pg3wiDadB////H3E2AjAgACAGIBJ+IAggBa1+fCAKIAl+fCAMIAd+fCAOIAt+fCANQhqIQv////8Pg3wiBqdB////H3E2AjQgACAGQhqIp0EFbCAPp0H///8fcWoiAUH///8fcTYCJCAAIAFBGnYgEKdB////H3FqNgIoC+UDAgF/GH4gATEACCEDIAExAAchBCABMQAJIQUgATEACyEGIAExAAohByABMQAVIQggATEAFCEJIAExABYhCiABMQAYIQsgATEAFyEMIAExABkhDSABMQAbIQ4gATEAGiEPIAExAAYhECABMQAFIREgATEABCESIAExAA8hEyABMQAOIRQgATEADSEVIAExAAwhFiABMQAfIRcgATEAHiEYIAExAB0hGSABMQAcIRogASgAACECIAAgASgAECIBQf///w9xNgIUIAAgAkH///8fcTYCACAAIBlCAoYgGkIGiIQgGEIKhoQgF0IShkKAgPAPg4Q+AiQgACAVQgKGIBZCBoiEIBRCCoaEIBNCEoaEPgIQIAAgEkIGhiACQRp2rYQgEUIOhoQgEEIWhkKAgIAOg4Q+AgQgACAOQgyGIA9CBIaEIA1CBIiEIBpCFIaEp0H///8fcTYCICAAIAtCDYYgDEIFhoQgCkIDiIQgDUIVhoSnQf///w9xNgIcIAAgCEIPhiAJQgeGhCABQRl2rYQgCkIXhoSnQf///x9xNgIYIAAgBkILhiAHQgOGhCAFQgWIhCAWQhOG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FBD9AjYCBEEBIQkMAQsCQCABQd0ARw0AIAJBFTYCJCACQQhqIAYQ1gIgACACQSRqIAIoAgggAigCDBD9AjYCBEEBIQkMAQsgAEEBOgABQQAhCQsgACAJOgAAIAJBMGokAAvhAwIOfwZ+IAIoAiQhAyABKAIkIQQgAigCICEFIAEoAiAhBiACKAIMIQcgASgCDCEIIAIoAhwhCSABKAIcIQogAigCCCELIAEoAgghDCACKAIEIQ0gASgCBCEOIAIoAgAhDyABKAIAIRAgACABKAIQIAIoAhBrQfD///8Daq0iEUIaiCABKAIUIAIoAhRrQfD///8Baq18IhJCGYggASgCGCACKAIYa0Hw////A2qtfCITp0H///8fcTYCGCAAIBAgD2tB0P3//wNqrSIUQhqIIA4gDWtB8P///wFqrXwiFUIZiCAMIAtrQfD///8Daq18IhanQf///x9xNgIIIAAgE0IaiCAKIAlrQfD///8Baq18IhOnQf///w9xNgIcIAAgFkIaiCAIIAdrQfD///8Baq18IhanQf///w9xNgIMIAAgE0IZiCAGIAVrQfD///8Daq18IhOnQf///x9xNgIgIAAgFkIZiCARQv///x+DfCIRQhqIIBJC////D4N8PgIUIAAgEadB////H3E2AhAgACATQhqIIAQgA2tB8P///wFqrXwiEadB////D3E2AiQgACARQhmIQhN+IBRC////H4N8IhFCGoggFUL///8Pg3w+AgQgACARp0H///8fcTYCAAuZAwECfwJAAkACQAJAIAJBB2oiAyABTw0AIAJBD2oiBCABTw0CIAAgBEECdGogACADQQJ0aigCADYCACACQQZqIgMgAU8NACACQQ5qIgQgAU8NAiAAIARBAnRqIAAgA0ECdGooAgA2AgAgAkEFaiIDIAFPDQAgAkENaiIEIAFPDQIgACAEQQJ0aiAAIANBAnRqKAIANgIAIAJBBGoiAyABTw0AIAJBDGoiBCABTw0CIAAgBEECdGogACADQQJ0aigCADYCACACQQNqIgMgAU8NACACQQtqIgQgAU8NAiAAIARBAnRqIAAgA0ECdGooAgA2AgAgAkECaiIDIAFPDQAgAkEKaiIEIAFPDQIgACAEQQJ0aiAAIANBAnRqKAIANgIAIAJBAWoiAyABTw0AIAJBCWoiBCABTw0CIAAgBEEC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AjA3A9gBIAMgASkCKDcD0AEgAyABKQJQNwP4ASADIAEpAlg3A4ACIAMgASkCYDcDiAIgAyABKQJoNwOQAiADIAEpAnA3A5gCIAMgASkCIDcDyAEgAyABKQIYNwPAASADIAEpAhA3A7gBIAMgASkCCDcDsAEgAyABKQIANwOoAQJAIAJBf2oiAUUNACADQaACakHQAGohBCADQaACakEoaiEFIANBCGpB0ABqIQIgA0EIakEoaiEGIANBCGpB+ABqIQcDQCADQQhqIANBqAFqEBkgA0GgAmogA0EIaiAHEDMgBSAGIAIQMyAEIAIgBxAzIANBqAFqIANBoAJqQfgA/AoAACABQX9qIgENAAsLIANBoAJqIANBqAFqEBkgACADQaACaiADQaACakH4AGoiARAzIABBKGogA0GgAmpBKGoiAiADQaACakHQAGoiBxAzIABB0ABqIAcgARAzIABB+ABqIANBoAJqIAIQMyADQcADaiQAC8MDAgF/An4jAEGgAmsiAiQAIAIgASkCUCIDNwMIIAIgASkCWCIENwMQIAIgASkCcDcDKCACIAEpAmg3AyAgAiABKQJgNwMYIAIgA6cgASgCKGo2AgggAiAEpyABKAIwajYCECACIAIoAgwgASgCLGo2AgwgAiACKAIUIAEoAjRqNgIUIAIgAigCGCABKAI4ajYCGCACIAIoAhwgASgCPGo2AhwgAiACKAIgIAEoAkBqNgIgIAIgAigCJCABKAJEajYCJCACIAIoAiggASgCSGo2AiggAiACKAIsIAEoAkxqNgIsIAJBMGogAUHQAGogAUEoahCVASACQdABaiACQTBqEC8gAiACKQLwATcDoAEgAiACKQLoATcDmAEgAiACKQLgATcDkAEgAiACKQLYATcDiAEgAiACKQLQATcDgAEgAiACKQKYAjcDyAEgAiACKQKQAjcDwAEgAiACKQKIAjcDuAEgAiACKQKAAjcDsAEgAiACKQL4ATcDqAEgAkHQAWogAkGAAWpBBRBgIAJB2ABqIAJB0AFqIAJBqAFqEDMgAkHQAWogAkEIaiACQdgAahAzIAAgAkHQAWoQSyACQaACaiQAC4UDAQZ/IwBBEGsiAyQAAkACQAJAAkACQAJAAkAgAkEBcUUNACACQQF2IQQMAQsgAS0AACIERQ0BQQAhBSABIQZBACEHA0AgBkEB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C4wDAQR/IwBBkAFrIgMkACAAIAApA0AgAC0AyAEiBK18NwNAIANCADcDgAEgA0IANwN4IANCADcDcCADQgA3A2ggA0IANwNgIANCADcDWCADQgA3A1AgA0IANwNIIABByABqIQUCQCAEQYABRg0AQYABIARrIgZFDQAgBSAEakEAIAb8CwALIABBADoAyAEgACAFQgAgA0HIAGoQygIgAyADKQOAATcDQCADIAMpA3g3AzggAyADKQNwNwMwIAMgAykDaDcDKCADIAMpA2A3AyAgAyADKQNYNwMYIAMgAykDUDcDECADIAMpA0g3AwggA0HIAGpBAUEAQQFBAEEAQcAAEK0BIAAgA0HIAGpByAD8CgAAIABBADoAyAECQCACQT9LDQBBAEHAACACQeD1wAAQywEACyABIAMpA0A3ADggASADKQM4NwAwIAEgAykDMDcAKCABIAMpAyg3ACAgASADKQMgNwAYIAEgAykDGDcAECABIAMpAxA3AAggASADKQMINwAAIANBkAFqJAALjgMBB38jAEHgAWsiAiQAIAAoAhgiAyAAKAIcIgQoAhQiBRECACEGIAJBAEHAAfwLAAJAAkAgBkHBAE8NACADIABB4QBqIAYgAUEgQQMgAkHAACACQcAAaiIHQcAAIAJBgAFqIghBwAAgBCgCKBESACAAIAIpADg3AJkBIAAgAikAMDcAkQEgACACKQAoNwCJASAAIAIpACA3AIEBIAAgAikAGDcAeSAAIAIpABA3AHEgACACKQAINwBpIAAgAikAADcAYSADIAURAgAhASADIAQoAhgRAQAgAUHBAE8NASADIABBIWoiBSABIAQoAhwiBBEFACADIAcgBiAEEQUAIAAoAhggBUHAACAAKAIcKAIgEQUAIAIgCCkAGDcD2AEgAiAIKQAQNwPQASACIAgpAAg3A8gBIAIgCCkAADcDwAEgACgCACACQcABaiAAKAIEKAIQEQMAIABBAToAECAAQgA3AwggAkHgAWokAA8LQQAgBkHAAEHY78AAEMsBAAtBACABQcAAQbjwwAAQywEAC4ADAQF/IwBB0AFrIgwkACAMQgA3AzggDEIANwMwIAxCADcDKCAMQgA3AyAgDEIANwMYIAxCADcDECAMQgA3AwggDEIANwMAIAAgASACIAMgBCAMQcAAEGkgACAMQcAAQdjwwABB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LQAQQQRGDQNBgYCAgHghAUEBIQcgBEUNASAGIAVBARDUAwwBCyADKAIUIQIgACAGNgIIIAAgBTYCBCAFIAIgBSACSRshAUEAIQdBDCECCyAAIAc2AgAgACACaiABNgIAIANBIGokAA8LQQEgBRCmAwALIANB2gCtQiCGQbDxwgCthDcDGEH+hcAAIANBGGpBuPHCABD5AgALogIBBn8jAEEwayIBJAACQAJAAkACQAJAAkAgACgCFCICIAAoAhAiA08NACAAQQxqIQQgACgCDCEFA0ACQCAFIAJqLQAAIgZBd2oOJAAABAQABAQEBAQEBAQEBAQEBAQEBAQEAAQEBAQEBAQEBAQEBgMLIAAgAkEBaiICNgIUIAMgAkcNAAsLIAFBAzYCJCABQRBqIABBDGoQ1gIgAUEkaiABKAIQIAEoAhQQ/QIhAgwECyAGQf0ARg0BCyABQRY2AiQgAUEIaiAEENYCIAFBJGogASgCCCABKAIMEP0CIQIMAgsgACACQQFqNgIUQQAhAgwBCyABQRU2AiQgAUEYaiAEENYCIAFBJGogASgCGCABKAIcEP0CIQILIAFBMGokACACC/YBAQJ/IwBBEGsiAiQAIAAoAgAhAAJAAkACQCABKAIIIgNBgICAEHENACADQYCAgCBxDQEgACABENABIQAMAgsgACgCACEDQQAhAANAIAJBCGogAGpBB2ogA0EPcS0AwLhEOgAAIABBf2ohACADQQR2IgMNAAsgAUEBQabhxABBAiACQQhqIABqQQhqQQAgAGsQWyEADAELIAAoAgAhA0EAIQADQCACQQhqIABqQQdqIANBD3EtAKjhRDoAACAAQX9qIQAgA0EEdiIDDQALIAFBAUGm4cQAQQIgAkEIaiAAakEIakEAIABrEFshAAsgAkEQaiQAIAALnAIDA38BfgF8IwBBMGsiAiQAAkACQAJAAkAgAC0AAEF9ag4FAQAAAAIACyACIAApAwg3AxggAiAAKQMANwMQIAJBEGogARCDASEADAILAkACQCAAKwMIIga9IgVC////////////AINC//////////f/AFUNACAGIAJBEGoQJiACQRBqayEAIAJBEGohAwwBC0HAlsMAQcOWwwAgBUJ/VSIAG0HHlsMAIAVC/////////weDUCIEGyEDQQNBBCAAG0EDIAQbIQALIAIgADYCDCACIAM2AgggAkHqAK1CIIYgAkEIaq2ENwMoIAEoAgAgASgCBEGqssAAIAJBKGoQdSEADAELIAFB4IzDAEEEELIDIQALIAJBMGokACAAC5ICAQR/IwBBIGsiAyQAQQEhBAJAIAAtAAQNACAALQAFIQUCQAJAIAAoAgAiBi0ACkGAAXENAEEBIQQgBUEBcUUNASAGKAIAQYO6xABBAiAGKAIEKAIMEQYARQ0BDAILQQEhBAJAIAVBAXENACAGKAIAQY+6xABBASAGKAIEKAIMEQYADQILQQEhBCADQQE6AA8gA0GMu8QANgIUIAMgBikCADcCACADIAYpAgg3AhggAyADQQ9qNgIIIAMgAzYCECABIANBEGogAigCDBEEAA0BIAMoAhBBirrEAEECIAMoAhQoAgwRBgAhBAwBCyABIAYgAigCDBEEACEECyAAQQE6AAUgACAEOgAEIANBIGokACAAC/QBAgJ/AX4jAEEQayICJAAgACgCACEAAkACQAJAIAEoAggiA0GAgIAQcQ0AIANBgICAIHENASAAIAEQzgEhAAwCCyAAKQMAIQRBACEAA0AgAiAAakEPaiAEp0EPcS0AwLhEOgAAIABBf2ohACAEQgSIIgRCAFINAAsgAUEBQabhxABBAiACIABqQRBqQQAgAGsQWyEADAELIAApAwAhBEEAIQADQCACIABqQQ9qIASnQQ9xLQCo4UQ6AAAgAEF/aiEAIARCBIgiBEIAUg0ACyABQQFBpuHEAEECIAIgAGpBEGpBACAAaxBbIQALIAJBEGokACAAC+4BAQZ/IwBBIGsiASQAIAAgACgCFCICQQFqIgM2AhQgAEEMaiEEAkAgAyAAKAIQIgVPDQACQCAEKAIAIANqLQAAQVVqDgMAAQABCyAAIAJBAmoiAzYCFAsCQAJAIAMgBU8NACAAIANBAWoiAjYCFCAAKAIMIgYgA2otAABBUGpB/wFxQQlLDQBBACEDIAIgBU8NAQNAIAYgAmotAABBUGpB/wFxQQlLDQIgACACQQFqIgI2AhQgBSACRw0ADAILCyABQQ02AhQgAUEIaiAEEPECIAFBFGogASgCCCABKAIMEP0CIQMLIAFBIGokACADC+4BAQZ/IwBBIGsiASQAIAAgACgCFCICQQFqIgM2AhQgAEEMaiEEAkAgAyAAKAIQIgVPDQACQCAEKAIAIANqLQAAQVVqDgMAAQABCyAAIAJBAmoiAzYCFAsCQAJAIAMgBU8NACAAIANBAWoiAjYCFCAAKAIMIgYgA2otAABBUGpB/wFxQQlLDQBBACEDIAIgBU8NAQNAIAYgAmotAABBUGpB/wFxQQlLDQIgACACQQFqIgI2AhQgBSACRw0ADAILCyABQQ02AhQgAUEIaiAEEPICIAFBFGogASgCCCABKAIMEP0CIQMLIAFBIGokACADC5ACAQR/IwBBkAFrIgMkACADQdAAaiABIAIQayADQQxqIANB0ABqEJICIANBADYCeCADQoCAgIAQNwJwIANB+L3AADYCgAEgA0KggICABjcChAEgAyADQfAAajYCfAJAAkAgA0EQaiADKAIMIANB/ABqEPQDDQAgAygCeCEEIAMoAnQhBSADKAJwIQYCQCACRQ0AIAEgAkEBENQDCwJAAkAgBiAESw0AIAUhAgwBCwJAIAQNAEEBIQIgBSAGQQEQ1AMMAQsgBSAGQQEgBBC5AyICRQ0CCyAAIAQ2AgQgACACNgIAIANBkAFqJAAPC0GgvsAAQTcgA0GPAWpBkL7AAEHYvsAAEMwCAAtBASAEEKYDAAuXAgEFfyMAQRBrIgEkAAJAIAAoAhhBgICAgHhGDQAgAUEIaiAAELIBAkAgAS0ACEEDRw0AIAEoAgwiAigCACEDAkAgAkEEaigCACIEKAIAIgVFDQAgAyAFEQEACwJAIAQoAgQiBUUNACADIAUgBCgCCBDUAwsgAkEMQQQQ1AMLIAAoAhgiAkGAgICAeHJBgICAgHhGDQAgACgCHCACQQEQ1AMLIAAoAhAiAigCBEHMmQVBARDUAyACKAI4QeAhQQIQ1AMgAigCPEGCggJBARDUAyACKAJAQYCABEECENQDIAIoAkRBgIAEQQIQ1AMgAkH0gARBBBDUAwJAIAAoAiQiAkUNACAAKAIoIAJBARDUAwsgAUEQaiQAC54CAQF/IwBBMGsiBCQAAkACQAJAIAEtAOYGQQJGDQAgBCABQegFaiACIAMQbCAEKAIAQYCAgIB4Rg0BIAAgBCgCCDYCCCAAIAQpAgA3AgAMAgtBgbzAAEEVEIEEIQEgAEGAgICAeDYCACAAIAE2AgQMAQsgBCAELQAEOgAPIARBADYCGCAEQoCAgIAQNwIQIARB+L3AADYCICAEQqCAgIAGNwIkIAQgBEEQajYCHAJAIARBD2ogBEEcahCpAg0AIAQoAhAhASAEKAIUIgIgBCgCGBCBBCEDAkAgAUUNACACIAFBARDUAwsgAEGAgICAeDYCACAAIAM2AgQMAQtBoL7AAEE3IARBL2pBkL7AAEHYvsAAEMwCAAsgBEEwaiQAC54CAQF/IwBBMGsiBCQAAkACQAJAIAEtAOYGQQJGDQAgBCABQegFaiACIAMQRSAEKAIAQYCAgIB4Rg0BIAAgBCgCCDYCCCAAIAQpAgA3AgAMAgtBgbzAAEEVEIEEIQEgAEGAgICAeDYCACAAIAE2AgQMAQsgBCAELQAEOgAPIARBADYCGCAEQoCAgIAQNwIQIARB+L3AADYCICAEQqCAgIAGNwIkIAQgBEEQajYCHAJAIARBD2ogBEEcahCpAg0AIAQoAhAhASAEKAIUIgIgBCgCGBCBBCEDAkAgAUUNACACIAFBARDUAwsgAEGAgICAeDYCACAAIAM2AgQMAQtBoL7AAEE3IARBL2pBkL7AAEHYvsAAEMwCAAsgBEEwaiQAC5kCAQR/IwBBwAFrIgMkACADQQBBgAH8CwACQCAAKAIYIgQgACgCHCIFKAIUEQIAIgZBwQBJDQBBACAGQcAAQcjwwAAQywEACyAEIABB4QBqIAZBAUEAQQIgA0HAACADQcAAakHAAEEBQQAgBSgCKBESACADIAMpABg3A5gBIAMgAykAEDcDkAEgAyADKQAINwOIASADIAMpAAA3A4ABIAMgAykAQDcDoAEgAyADKQBINwOoASADIAMpAFA3A7ABIAMgAykAWDcDuAEgASgCACADQYABaiABKAIEKAIQEQMAIAFBAToAECABQgA3AwggAigCACADQaABaiACKAIEKAIQEQMAIAJBAToAECACQgA3AwggA0HAAWokAAuaAgEDfyMAQTBrIgEkABCJBAJAAkBBzJkFQQEQ4gMiAkUNABCJBEHgIUECEOIDIgNFDQEgAUEIahDJAiABQgA3AhwgAUKHgICAMDcCFCABQgA3AiQgAUEgOgAsIABB5ABqQQBBgIAE/AsAIABCgICAgIABNwLsgAQgAEIBNwLkgAQgAEIANwIMIABBkCA2AgggACACNgIEIABBADYCACAAQgA3AhQgAEIANwIkIABCgICAgBA3AhwgAEIANwIsIABBADYCNCAAIAM2AjggACABKQIINwI8IAAgASkCEDcCRCAAIAEpAhg3AkwgACABKQIgNwJUIAAgASkCKDcCXCABQTBqJAAPC0EBQcyZBRDxAwALQQJB4CEQ8QMAC+EBAQJ/IwBBEGsiAyQAAkACQAJAIAJBB0sNACACDQFBACEEDAILIANBCGpBLiABIAIQzwEgAygCCEEBRiEEDAELIAEtAABBLkYiBA0AIAJBAUYNACABLQABQS5GIgQNACACQQJGDQAgAS0AAkEuRiIEDQAgAkEDRg0AIAEtAANBLkYiBA0AIAJBBEYNACABLQAEQS5GIgQNACACQQVGDQAgAS0ABUEuRiIEDQAgAkEGRg0AIAEtAAZBLkYhBAsgACAEIAAtAARyOgAEIAAoAgAgASACELIDIQIgA0EQaiQAIAIL8QEBBH8jAEEgayIDJABBAiEEIAJBA24iBUECdCEGAkACQAJAIAIgBUEDbGsOAgIBAAtBAyEECyAEIAZyIQYLQQAhBAJAAkAgBkEASA0AQQEhBQJAIAZFDQAQiQRBASEEIAZBARDiAyIFRQ0BC0HUuMAAIAEgAiAFIAYQHhogA0EMaiAFIAYQXyADKAIMQQFGDQEgACAGNgIIIAAgBTYCBCAAIAY2AgAgA0EgaiQADwsgBCAGEKYDAAsgAyADKQIQNwIYIAMgBjYCFCADIAU2AhAgAyAGNgIMQfi/wABBDCADQQxqQei/wABBhMDAABDMAgAL3gEBA38CQAJAAkACQAJAIAEoAgwiAyACSw0AIAMNAQwCCyABIAMgAkF/c2o2AgwgASABKAIAIgQgAkECdGoiA0EEaiABKAIEIgUgAiAFIARrQQJ2IgRJGzYCACACIARPDQEgASABKAIIIAJqIgJBAWo2AggMAwsgASABKAIAIgQgA0F/aiICQQJ0akEEaiABKAIEIgUgAiAFIARrQQJ2IgRJGzYCAAJAIAIgBE8NACABIAEoAgggA2o2AggLQQAhAyABQQA2AgwMAQtBACEDCwsgACADNgIEIAAgAjYCAAvxAQEEfyMAQSBrIgMkAEECIQQgAkEDbiIFQQJ0IQYCQAJAAkAgAiAFQQNsaw4CAgEAC0EDIQQLIAQgBnIhBgtBACEEAkACQCAGQQBIDQBBASEFAkAgBkUNABCJBEEBIQQgBkEBEOIDIgVFDQELQbbuwgAgASACIAUgBhAeGiADQQxqIAUgBhBfIAMoAgxBAUYNASAAIAY2AgggACAFNgIEIAAgBjYCACADQSBqJAAPCyAEIAYQpgMACyADIAMpAhA3AhggAyAGNgIUIAMgBTYCECADIAY2AgxB2PHCAEEMIANBDGpByPHCAEHk8cIAEMwCAAv5AQECfyMAQRBrIgckACAHIAEoAhAiCCACIAMgBCAFIAZB/wFxQQJ0KAKsxUAQNyABIAEpAwAgBzUCCHw3AwAgASABKQMIIAc1Agx8NwMIIAcoAgQhAQJAAkACQCAHKAIARQ0AIAFBe0cNASAAQQI2AgAgAEEBOgAEDAILAkACQAJAIAEOAwABAgALIABBAjYCACAAQQA6AAQMAwsgAEECNgIAIABBAjoABAwCC0EAIQECQCAILQCI0gJBf2pB/wFxQRdLDQAgCCgCzNECRQ0AIAgoAtjRAiEBCyAAIAE2AgQgAEEBNgIADAELIABBADYCAAsgB0EQaiQAC/UBAgF/BH4jAEHwAGsiBCQAIARCADcDKCAEQgA3AyAgBEIANwMYIARCADcDECAEQQhqIAIgBEEQakEgIAMoAgwRBwACQAJAIAQtAAgiA0EIRg0AIAQtAAkhAQwBCyABIAQpAygiBTcAGCABIAQpAyAiBjcAECABIAQpAxgiBzcACCABIAQpAxAiCDcAACAEIAU3A0ggBCAGNwNAIAQgBzcDOCAEIAg3AzAgBEHQAGogBEEwahDtAiABIAQpAGg3ADggASAEKQBgNwAwIAEgBCkAWDcAKCABIAQpAFA3ACALIAAgAToAASAAIAM6AAAgBEHwAGokAAvPAQEEfwJAIAEoAhAiAyADIAEoAhQiBCADayIFIAIgBSACSRsiBmoiBU8NACABIAU2AhAgBSEDCwJAAkAgAyAESQ0AQQAhAgwBCyAGIAJrIQJBACADQQF0ayEFQQAgA0ECdGshBgJAAkADQCACRQ0BIAVBfmohBSAGQXxqIQYgAkEBaiECIAQgA0EBaiIDRg0CDAALCyABIANBAWo2AhAgASgCCCAGayEDIAEoAgAgBWshAgwBCyABIAQ2AhBBACECCyAAIAM2AgQgACACNgIAC9UBAQN/IABBKGohAwJAAkACQCACQcAAIAAtAGgiBGsiBUkNACAERQ0BAkAgBUUNACADIARqIAEgBfwKAAALIAAgACkDIEIBfDcDICAAIANBARAFIAEgBWohASACIAVrIQIMAQsCQCACRQ0AIAMgBGogASAC/AoAAAsgAiAEaiEEDAELIAJBP3EhBAJAIAJBBnYiBUUNACAAIAApAyAgBa18NwMgIAAgASAFEAULIARFDQAgAyABIAJBwP///wdxaiAE/AoAACAAIAQ6AGgPCyAAIAQ6AGgL4gECAX8EfiMAQeAAayIDJAAgA0IANwMYIANCADcDECADQgA3AwggA0IANwMAAkAgAkEhTw0AAkAgAkUNACADIAEgAvwKAAALIAAgAykDGCIENwAYIAAgAykDECIFNwAQIAAgAykDCCIGNwAIIAAgAykDACIHNwAAIAMgBDcDOCADIAU3AzAgAyAGNwMoIAMgBzcDICADQcAAaiADQSBqEO0CIAAgAykAWDcAOCAAIAMpAFA3ADAgACADKQBINwAoIAAgAykAQDcAICADQeAAaiQADwtBACACQSBBsPPAABDLAQAL9AEBAn8jAEEQayICJAACQAJAAkACQAJAAkACQAJAAkAgACgCACIDQYCAgIB4c0EHIANBAEgbDggAAQIDBAUGBwALIAFB9PHCAEEVELIDIQAMBwsgAUGJ8sIAQRcQsgMhAAwGCyABQaDywgBBGBCyAyEADAULIAFBuPLCAEENELIDIQAMBAsgAUHF8sIAQRIQsgMhAAwDCyABQdfywgBBHBCyAyEADAILIAFB8/LCAEESELIDIQAMAQsgAiAANgIEIAJB2wCtQiCGIAJBBGqthDcDCCABKAIAIAEoAgRBq4bAACACQQhqEHUhAAsgAkEQaiQAIAAL7gECAn8BfiMAQTBrIgIkAAJAIAEoAgBBgICAgHhHDQAgASgCDCEDIAJBADYCLCACQoCAgIAQNwIkIAJBJGpBpKbEACADKAIAIgMoAgAgAygCBBB1GiACIAIoAiwiAzYCICACIAIpAiQiBDcDGCABIAM2AgggASAENwIACyABKAIIIQMgAUEANgIIIAEpAgAhBCABQoCAgIAQNwIAIAIgAzYCECACIAQ3AwgQiQQCQEEMQQQQ4QMiAQ0AQQRBDBDxAwALIAEgAigCEDYCCCABIAIpAwg3AgAgAEGorsQANgIEIAAgATYCACACQTBqJAAL4gEBAn8jAEGQAWsiBSQAAkACQCAEIANqIgYgBEkNACAGIAJLDQAgBUHQAGogASADaiAEEGsgBUEMaiAFQdAAahCSAiAFQQA2AnggBUKAgICAEDcCcCAFQfi9wAA2AoABIAVCoICAgAY3AoQBIAUgBUHwAGo2AnwgBUEQaiAFKAIMIAVB/ABqEPQDDQEgACAFKAJ4NgIIIAAgBSkCcDcCACAAIAQ2AhAgACADNgIMIAVBkAFqJAAPCyADIAYgAkGkuMAAEMsBAAtBoL7AAEE3IAVBjwFqQZC+wABB2L7AABDMAgALxQECBX8BfiMAQRBrIgUkACADKAIEIAMoAggiBmohByAAKQMIIQoCQCADKAIAIgggBmsiCUUNACAHQQAgCfwLAAsgBSAAKAIQIAEgAiAHIAkgBEH/AXFBAnQoApjFQBBvIAAgACkDACAFNQIIfDcDACAAIAogBSgCDCIHrXw3AwggBSgCACEJIAUoAgQhACADIAcgBmoiBiAIIAYgCEkbNgIIIAVBEGokAEEBQQMgAEF7RhtBgIQMIABBA3RB+P//B3F2IAkbC9EBAgF/AX4CQAJAIAEtAG4iBg0AIAEtADRB/wFxQQNJDQELAkACQCADQe//A0sNACADQRBqIAVNDQELIABBBDoAASAAQQE6AAAPCwJAIAFBAEEYIAYbaiIBLQAQDQAgAEEDOwABIABBAToAAA8LAkAgASkDCCIHQn9SDQAgAEGDDjsAASAAQQE6AAAPCyAAIAEoAgAgB0EBQQAgAiADIAQgBSABKAIEKAIUERsANgIEIAEgB0IBfDcDCCAAQQA6AAAPCyAAQYMMOwABIABBAToAAAu7AQEGfyAAKAIEIgIgACgCCCIDIAIgA0kbIANrIQRBACEFAkACQAJAA0BBAiEGIAQgBUYNASAAIAMgBWoiB0F/ajYCCCAHQYECTw0CIAEgBUF/aiIFag0ACyACIAMgBWoiBU8NACAAIAVBf2oiBzYCCCAHQQN2IQMgBUGBAk8NAiAAKAIAIANqLQAAIAdBB3F2QQFxIQYLIAYPCyAHQX9qQQN2QSBBjP3AABDXAgALIANBIEGM/cAAENcCAAvGAQEEfwJAAkACQCAAQf//A3EiAkHnB0sNAEEFIQMgACEEIAJBCU0NAiAAQf//A3EiA0H7KGxBE3YiBEGcf2wgA2ohAkEDIQMMAQtBASEDIAEgACACQZDOAG4iBEGQzgBsa0H//wNxIgJB+yhsQRN2IgVBAXQvAfCbQzsAASAFQZx/bCACaiECCyABIAJBAXQvAfCbQzsAAwsCQAJAIABB//8DcUUNACAEQf//A3FFDQELIAEgA0F/aiIDaiAEQTBqOgAACyADC9ABAQF/IwBB4A1rIgMkACADQQhqIAEgAhA9AkAgAkUNACABIAJBARDUAwsCQAJAAkAgAygCCEGCgICAeEcNAEEBIQIgAygCDCEBDAELIANB+AZqIANBCGpB6Ab8CgAAEIkEQfgGQQgQ4QMiAUUNAUEAIQIgAUEANgIIIAFCgYCAgBA3AwAgAUEMaiADQfQGakHsBvwKAAAgAUEIaiEBCyAAIAI2AgggACABQQAgAhs2AgQgAEEAIAEgAhs2AgAgA0HgDWokAA8LQQhB+AYQ8QMAC/YBAQV/IwBBIGsiASQAAkACQAJAAkAgACgCFCICIAAoAhAiA08NACAAQQxqIQQgACgCDCEFA0ACQCAFIAJqLQAAQXdqDjIAAAQEAAQEBAQEBAQEBAQEBAQEBAQEBAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAwQLIAAgAkEBaiICNgIUIAMgAkcNAAsLIAFBAzYCFCABQQhqIABBDGoQ1gIgAUEUaiABKAIIIAEoAgwQ/QIhAgwCCyAAIAJBAWo2AhRBACECDAELIAFBBjYCFCABIAQQ1gIgAUEUaiABKAIAIAEoAgQQ/QIhAgsgAUEgaiQAIAIL9gEBBX8jAEEgayIBJAACQAJAAkACQCAAKAIUIgIgACgCECIDTw0AIABBDGohBCAAKAIMIQUDQAJAIAUgAmotAABBd2oOMgAABAQABAQEBAQEBAQEBAQEBAQEBAQEAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQDBAsgACACQQFqIgI2AhQgAyACRw0ACwsgAUEDNgIUIAFBCGogAEEMahDVAiABQRRqIAEoAgggASgCDBD9AiECDAILIAAgAkEBajYCFEEAIQIMAQsgAUEGNgIUIAEgBBDVAiABQRRqIAEoAgAgASgCBBD9AiECCyABQSBqJAAgAgvaAQEBfyMAQeAAayIGJAACQAJAIANBH00NACAGIAIpABg3AzggBiACKQAQNwMwIAYgAikACDcDKCAGIAIpAAA3AyAgBiABKQAYNwNYIAYgASkAEDcDUCAGIAEpAAg3A0ggBiABKQAANwNAIAYgBkEgaiAGQcAAahDNAiAFQR9NDQEgBCAGKQAYNwAYIAQgBikAEDcAECAEIAYpAAg3AAggBCAGKQAANwAAIABBCDoAACAGQeAAaiQADwtB3fLAAEHjAEGQ88AAEPkCAAtBAEEgIAVBoPPAABDLAQALyAEBA38gACgCACIFKAIAIQYCQCAALQAEQQFGDQACQCAGKAIAIAYoAggiB0cNACAGIAdBAUEBQQEQlAIgBigCCCEHCyAGIAdBAWo2AgggBigCBCAHakEsOgAAIAUoAgAhBgsgAEECOgAEAkAgBiABIAIQfyIGDQACQCAFKAIAIgYoAgAgBigCCCIARw0AIAYgAEEBQQFBARCUAiAGKAIIIQALIAYgAEEBajYCCCAGKAIEIABqQTo6AAAgBSgCACADIAQQfyEGCyAGC7QBAQV/QQAhBAJAAkAgASgCECIFIAEoAhQiBk0NACAGQQFqIQcgBSAGayEIIAEoAgwgBmohBUEAIQQDQAJAIAUgBGotAAAiBkFQakH/AXFBCkkNACAGQS5GDQMCQCAGQcUARg0AIAZB5QBHDQMLIAAgASACIAMgBBCTAQ8LIAEgByAEajYCFCAIIARBAWoiBEcNAAsgCCEECyAAIAEgAiADIAQQ1wEPCyAAIAEgAiADIAQQngELygEBAX8jAEEQayILJAAgACgCACABIAIgACgCBCgCDBEGACECIAtBADoADSALIAI6AAwgCyAANgIIIAtBCGogAyAEIAUgBhDKASAHIAggCSAKEMoBIQogCy0ADSICIAstAAwiAXIhAAJAIAJBAUcNACABQQFxDQACQCAKKAIAIgAtAApBgAFxDQAgACgCAEHZusQAQQIgACgCBCgCDBEGACEADAELIAAoAgBBkLrEAEEBIAAoAgQoAgwRBgAhAAsgC0EQaiQAIABBAXEL2QEBAn8jAEEgayIFJAACQAJAAkACQAJAQQEQ6gJB/wFxDgMEAQABC0EAKALw40QiBkF/TA0DQQAgBkEBajYC8ONEQQAoAvTjREUNASAFQQhqIAAgASgCFBEDACAFIAQ6AB0gBSADOgAcIAUgAjYCGCAFIAUpAwg3AhBBACgC9ONEIAVBEGpBACgC+ONEKAIUEQMADAILIAUgACABKAIYEQMADAILQYCAgIB4IAUQogMLQQBBACgC8ONEQX9qNgLw40RBAEEAOgDo40QgA0UNACAAIAEQ2AMACwALwgEBAn8jAEEgayIFJAACQAJAAkACQCADDQAgBA0BCyABKAIUIgMgASgCECIETw0BIAEoAgwhBgNAIAYgA2otAABBUGpB/wFxQQpPDQIgASADQQFqIgM2AhQgBCADRw0ADAILCyAFQQ42AhQgBUEIaiABQQxqEPICIAAgBUEUaiAFKAIIIAUoAgwQ/QI2AgRBASEDDAELIABEAAAAAAAAAABEAAAAAAAAAIAgAhs5AwhBACEDCyAAIAM2AgAgBUEgaiQAC78BAQF/IwBBEGsiByQAIAAoAgAgASACIAAoAgQoAgwRBgAhAiAHQQA6AA0gByACOgAMIAcgADYCCCAHQQhqIAMgBCAFIAYQygEhBiAHLQANIgIgBy0ADCIBciEAAkAgAkEBRw0AIAFBAXENAAJAIAYoAgAiAC0ACkGAAXENACAAKAIAQdm6xABBAiAAKAIEKAIMEQYAIQAMAQsgACgCAEGQusQAQQEgACgCBCgCDBEGACEACyAHQRBqJAAgAEEBcQuhAQECfyACQf8BcSICQQogAkEKSRtBAXQvAZTbQCEDQYCAAUEAIAJBBEkbIQQCQAJAIAFB/wFxQQJGDQBBgCBBgKAgIAIbIARyIANyIQIMAQsgBCADciIBIAFBgIAgciACGyECCyAAIAI2AgggACACQQ52QQFxOgA0IAAgAkH/H3EiAkECakEDbkEBajYCSCAAIAJBAnZBAmpBA25BAWo2AkwLwQEBAn8CQAJAAkACQCABQXpqDgIAAQILQQghAQJAIAAoAABB05CFkgNzIABBBGoiAi8AAEG17ABzcg0AQQAhAgwDCyAAKAAAQdOQhaoDcyACLwAAQbHkAHNyDQFBASECDAILQQMhAkEIIQECQCAAKAAAQcKYhdoEcyAAQQNqIgMoAABBy4rJmQdzcg0AQQIhAgwCCyAAKAAAQcKYhdoEcyADKAAAQcuKyZEGc3JFDQELQQAhAUEEIQILIAJBCHQgAXILrQECAn8BfkEBIQZBBCEHAkACQCAFrSADrX4iCEIgiKdFDQBBACEDDAELAkAgCKciA0GAgICAeCAEa00NAEEAIQMMAQsCQAJAAkACQCABRQ0AIAIgBSABbCAEIAMQuQMhBwwBCwJAIAMNACAEIQcMAgsQiQQgAyAEEOEDIQcLIAcNACAAIAQ2AgQMAQsgACAHNgIEQQAhBgtBCCEHCyAAIAdqIAM2AgAgACAGNgIAC60BAgJ/AX5BASEGQQQhBwJAAkAgBa0gA61+IghCIIinRQ0AQQAhAwwBCwJAIAinIgNBgICAgHggBGtNDQBBACEDDAELAkACQAJAAkAgAUUNACACIAUgAWwgBCADELkDIQcMAQsCQCADDQAgBCEHDAILEIkEIAMgBBDhAyEHCyAHDQAgACAENgIEDAELIAAgBzYCBEEAIQYLQQghBwsgACAHaiADNgIAIAAgBjYCAAutAQICfwF+QQEhBkEEIQcCQAJAIAWtIAOtfiIIQiCIp0UNAEEAIQMMAQsCQCAIpyIDQYCAgIB4IARrTQ0AQQAhAwwBCwJAAkACQAJAIAFFDQAgAiAFIAFsIAQgAxC5AyEHDAELAkAgAw0AIAQhBwwCCxCJBCADIAQQ4QMhBwsgBw0AIAAgBDYCBAwBCyAAIAc2AgRBACEGC0EIIQcLIAAgB2ogAzYCACAAIAY2AgALrQECAn8BfkEBIQZBBCEHAkACQCAFrSADrX4iCEIgiKdFDQBBACEDDAELAkAgCKciA0GAgICAeCAEa00NAEEAIQMMAQsCQAJAAkACQCABRQ0AIAIgBSABbCAEIAMQuQMhBwwBCwJAIAMNACAEIQcMAgsQiQQgAyAEEOEDIQcLIAcNACAAIAQ2AgQMAQsgACAHNgIEQQAhBgtBCCEHCyAAIAdqIAM2AgAgACAGNgIAC7kBAQN/IAAoAgAiAEEQahCAAQJAIAAtAPYGQQJGDQAgACgCiAYhAQJAIAAoAowGIgIoAgAiA0UNACABIAMRAQALAkAgAigCBCIDRQ0AIAEgAyACKAIIENQDCyAAKAKgBiEBAkAgACgCpAYiAigCACIDRQ0AIAEgAxEBAAsgAigCBCIDRQ0AIAEgAyACKAIIENQDCwJAIABBf0YNACAAIAAoAgRBf2oiAjYCBCACDQAgAEH4BkEIENQDCwu4AQECfyMAQcAAayIBJAAgAUIANwMwIAFCADcDKCABQgA3AyAgAUIANwMYIAFCADcDECABQgA3AwggAEJ/QQFBAEG08cAAQSAgAUEIakEwEDQhAiABQTA2AjwgASACNgI4AkAgAkEwRw0AIAAgASkDIDcAGCAAIAEpAxg3ABAgACABKQMQNwAIIAAgASkDCDcAACABQcAAaiQADwtBACABQThqIAFBPGpB1PHAAEHNAEH88cAAEIADAAu4AQECfyMAQcAAayIBJAAgAUIANwMwIAFCADcDKCABQgA3AyAgAUIANwMYIAFCADcDECABQgA3AwggAEJ/QQFBAEG08cAAQSAgAUEIakEwEFMhAiABQTA2AjwgASACNgI4AkAgAkEwRw0AIAAgASkDIDcAGCAAIAEpAxg3ABAgACABKQMQNwAIIAAgASkDCDcAACABQcAAaiQADwtBACABQThqIAFBPGpB1PHAAEHNAEH88cAAEIADAAuwAQEFfyMAQdAAayICJABBACEDAkADQCABLQAAIgRBBHYtALz1QiEFIANBwABGDQEgAkEIaiADaiIGQQVqIARBD3EtALz1QjoAACAGQQRqIAU6AAAgAUEBaiEBIANBAmoiA0HAAEcNAAsgAiADNgIIIAAgAkEIakHEAPwKAAAgAkHQAGokAA8LIAIgAzYCCCACIAU2AkxB/PXCAEErIAJBzABqQcT2wgBBzPXCABDMAgALvQEBAX8jAEEQayICJAACQAJAIAApAwBC////////////AINCgICAgICAgPj/AFMNACACQfEArUIghiAArYQ3AwggASgCACABKAIEQciGwAAgAkEIahB1IQAMAQsgAkEAOgAEIAIgATYCACACQfEArUIghiAArYQ3AwgCQCACQfijxABByIbAACACQQhqEHUNAAJAIAItAAQNACABQZCkxABBAhCyAw0BC0EAIQAMAQtBASEACyACQRBqJAAgAAuYAQEBfyMAQRBrIgUkAAJAIAIgAWoiASACTw0AQQBBABCmAwALIAVBBGogACgCACICIAAoAgQgASACQQF0IgIgASACSxsiAkEIQQQgBEEBRhsiASACIAFLGyICIAMgBBCLAgJAIAUoAgRBAUcNACAFKAIIIAUoAgwQpgMACyAFKAIIIQQgACACNgIAIAAgBDYCBCAFQRBqJAALmAEBAX8jAEEQayIFJAACQCACIAFqIgEgAk8NAEEAQQAQpgMACyAFQQRqIAAoAgAiAiAAKAIEIAEgAkEBdCICIAEgAksbIgJBCEEEIARBAUYbIgEgAiABSxsiAiADIAQQjQICQCAFKAIEQQFHDQAgBSgCCCAFKAIMEKYDAAsgBSgCCCEEIAAgAjYCACAAIAQ2AgQgBUEQaiQAC60BAQJ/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QQAhAANAIAJBCGogAGpBB2ogA0EPcS0AwLhEOgAAIABBf2ohACADQQR2IgMNAAsgAUEBQabhxABBAiACQQhqIABqQQhqQQAgAGsQWyEAIAJBEGokACAAC2sBAn8jAEEQayICJAAgACgCACEDQQAhAANAIAJBCGogAGpBB2ogA0EPcS0AqOFEOgAAIABBf2ohACADQQR2IgMNAAsgAUEBQabhxABBAiACQQhqIABqQQhqQQAgAGsQWyEAIAJBEGokACAAC20BAn8jAEEQayICJAAgACgCCCEDIAAoAgQhACACQQRqIAEQkwMCQCADRQ0AA0AgAiAANgIMIAJBBGogAkEMakHovsAAEOUBGiAAQQFqIQAgA0F/aiIDDQALCyACQQRqEIsDIQAgAkEQaiQAIAALbQECfyMAQRBrIgIkACAAKAIIIQMgACgCBCEAIAJBBGogARCTAwJAIANFDQADQCACIAA2AgwgAkEEaiACQQxqQfzwwgAQ5QEaIABBAWohACADQX9qIgMNAAsLIAJBBGoQiwMhACACQRBqJAAgAAttAQF/IwBBMGsiAyQAIAMgAjYCDCADIAE2AgggAyAAKQMINwMYIAMgACkDADcDECADQecArUIghiADQQhqrYQ3AyggA0HoAK1CIIYgA0EQaq2ENwMgQdyEwAAgA0EgahCkAiEAIANBMGokACAAC20BAX8jAEEwayIDJAAgAyACNgIMIAMgATYCCCADIAApAwg3AxggAyAAKQMANwMQIANB5wCtQiCGIANBCGqthDcDKCADQegArUIghiADQRBqrYQ3AyBBvYTAACADQSBqEKQCIQAgA0EwaiQAIAALbQEDfyMAQRBrIgEkACABQQRqIAAoAgAiAiAAKAIEIAJBAXQiAkEEIAJBBEsbIgJBBEEUEIsCAkAgASgCBEEBRw0AIAEoAgggASgCDBCmAwALIAEoAgghAyAAIAI2AgAgACADNgIEIAFBEGokAAttAQN/IwBBEGsiASQAIAFBBGogACgCACICIAAoAgQgAkEBdCICQQQgAkEESxsiAkEBQQIQjAICQCABKAIEQQFHDQAgASgCCCABKAIMEKYDAAsgASgCCCEDIAAgAjYCACAAIAM2AgQgAUEQaiQAC38DAX8BfgF8IwBBEGsiAyQAAkACQAJAAkAgACgCAA4DAAECAAsgACsDCCEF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PAEBfyMAQSBrIgMkACADIAE2AhAgAyAANgIMIANBATsBHCADIAI2AhggAyADQQxqNgIUIANBFGoQjwMAC0EBAX8gACgCACEAAkAgASgCCCICQYCAgBBxDQACQCACQYCAgCBxDQAgACABEJkCDwsgACABELICDwsgACABELMCC0EBAX8gACgCACEAAkAgASgCCCICQYCAgBBxDQACQCACQYCAgCBxDQAgACABEJkCDwsgACABELICDwsgACABELMCCzYAAkAgAWlBAUcNACAAQYCAgIB4IAFrSw0AAkAgAEUNABCJBCAAIAEQ4QMiAUUNAQsgAQ8LAAtBAQF/EIkEAkBBFEEEEOEDIgMNAEEEQRQQ8QMACyADIAI2AhAgAyABNgIMIAMgACgCCDYCCCADIAApAgA3AgAgAws5AQF/IwBBEGsiAyQAIANBCGogAC8BBCAALwEGIAEgAiAAKAIAEQkAIAAgAygCCDYCBCADQRBqJAALQQACQCAAKAIAQYCAgIB4Rg0AIAEgACgCBCAAKAIIELIDDwsgASgCACABKAIEIAAoAgwoAgAiACgCACAAKAIEEHULOwEBfyMAQRBrIgYkACAGIAI2AgwgBiABNgIIIAAgBkEIakHQuMQAIAZBDGpB0LjEACADIAQgBRDgAQALOwEBfyMAQRBrIgYkACAGIAI2AgwgBiABNgIIIAAgBkEIakHguMQAIAZBDGpB4LjEACADIAQgBRDgAQALOQACQCACQYCAxABGDQAgACACIAEoAhARBABFDQBBAQ8LAkAgAw0AQQAPCyAAIAMgBCABKAIMEQYACzwBAX8jAEEQayICJAAgAiAANgIMIAFB6MTAAEENQfXEwABBAyACQQxqQdjEwAAQiAIhACACQRBqJAAgAAs5AQF/AkAgACgCACIBRQ0AIAAoAgQgAUEBENQDCwJAIAAoAgwiAUUNACAAKAIQIAFBAXRBARDUAwsLOAAgACADPgIYIAAgAj4CECAAIANCIIg+AhwgACACQiCIPgIUIAAgASkACDcCCCAAIAEpAAA3AgALOgEBfwJAIAEoAggiAkGAgIAQcQ0AAkAgAkGAgIAgcQ0AIAAgARDQAQ8LIAAgARC8Ag8LIAAgARC7Ags6AQF/AkAgASgCCCICQYCAgBBxDQACQCACQYCAgCBxDQAgACABENABDwsgACABELwCDwsgACABELsCCzYBAX8CQCAARQ0AAkAgASgCACICRQ0AIAAgAhEBAAsgASgCBCICRQ0AIAAgAiABKAIIENQDCwsvAAJAIANpQQFHDQAgAUGAgICAeCADa0sNACAAIAEgAyACELkDIgNFDQAgAw8LAAs/ACAAQQApA/D0QDcDGCAAQQApA+j0QDcDECAAQQApA+D0QDcDCCAAQQApA9j0QDcDACAAQSBqQQBByQD8CwALOQEBf0EBIQECQCAALQAEDQAgACgCACIBKAIAQZO6xABBASABKAIEKAIMEQYAIQELIAAgAToABCABCzEBAX8CQCABKAIAIgJFDQAgACACEQEACwJAIAEoAgQiAkUNACAAIAIgASgCCBDUAwsLMQEBfwJAIAEoAgAiAkUNACAAIAIRAQALAkAgASgCBCICRQ0AIAAgAiABKAIIENQDCws0ACABIAIQAUEAKALE40QhAkEAKALI40QhAUEAQgA3AsTjRCAAIAE2AgQgACACQQFGNgIACy0CAX8BfiMAQRBrIgEkACAAKQIAIQIgASAANgIMIAEgAjcCBCABQQRqEIMEAAspAQF/IABBGGogACAALQBuIgEbKAIAIABBHEEEIAEbaigCACgCHBEBAAspAQF/IAAgAEEYaiAALQBuIgEbKAIAIABBBEEcIAEbaigCACgCHBEBAAssACABIAEtAABB+AFxOgAAIAEgAS0AH0E/cUHAAHI6AB8gAEGc/cAAIAEQVgsyAQF/IAEoAgBBuL7EAEEBIAEoAgQoAgwRBgAhAiAAQQA6AAUgACACOgAEIAAgATYCAAsqACAAIAEpABg3ABggACABKQAQNwAQIAAgASkACDcACCAAIAEpAAA3AAALJAEBfyMAQRBrIgIkACACIAE2AgwgAiAANgIIIAJBCGoQggQACyMAQQBBAiABGxChAiEBIABCADcDCCAAQgA3AwAgACABNgIQCyMAAkAgAC0AAA0AIAFBuOHEAEEFEGcPCyABQb3hxABBBBBnCxwAIAAoAgAiAEEEaigCACAAQQhqKAIAIAEQ9AMLHAAgACABQS5GIAAtAARyOgAEIAAoAgAgARC1AwsfAQF/AkAgACgCACIBQQFIDQAgACgCBCABQQEQ1AMLCx8AIAAoAgAgACgCBEEAKALs40QiAEH1ACAAGxEDAAALHQEBfwJAIAAoAgAiAUUNACAAKAIEIAFBARDUAwsLHQEBfwJAIAAoAgAiAUUNACAAKAIEIAFBARDUAwsLHQEBfwJAIAAoAgAiAUUNACAAKAIEIAFBARDUAwsLHQEBfwJAIAAoAgAiAUUNACAAKAIEIAFBARDUAwsLHQEBfwJAIAAoAgAiAUUNACAAKAIEIAFBARDUAwsLHQEBfwJAIAAoAgAiAUUNACAAKAIEIAFBARDUAwsLIAACQCAAQYCAgIB4ckGAgICAeEYNACABIABBARDUAwsLHQEBfwJAIAAoAgAiAUUNACAAKAIEIAFBARDUAwsLGAACQCABQQlJDQAgASAAEJ8BDwsgABAQCx0BAX8CQCAAKAIAIgFFDQAgACgCBCABQQEQ1AMLCxYAAkAgAEUNACAAIAEQ8QMACxDaAwALEgAgACABQQF0QQFyIAIQ+QIACxgAIAEoAgAgASgCBCAAKAIAIAAoAgQQdQsaACAAQQApAoTEQDcCCCAAQQApAvzDQDcCAAsaACAAQQApApTEQDcCCCAAQQApAozEQDcCAAsZACABKAIAQfjEwABBGSABKAIEKAIMEQYACxMAIABBIDYCBCAAIAFBIGo2AgALFgAgACABKQIYNwAIIAAgASkCEDcAAAsVAQF/IwBBEGsiASAAOgAPIAEtAA8LEwACQCABRQ0AIAAgASACENQDCwsaACAAQQApAoynRDcCCCAAQQApAoSnRDcCAAsaACAAQQApAvymRDcCCCAAQQApAvSmRDcCAAsWACAAKAIAIAEgAiAAKAIEKAIMEQYACw8AIAAgASACIAMgBBArAAsUACAAKAIAIAEgACgCBCgCDBEEAAsUACAAKAIAIAEgACgCBCgCEBEEAAsRACAAKAIEIAAoAgggARD0AwsRACAAKAIAIAAoAgQgARD0AwsRACAAKAIAIAAoAgQgARDXAwsNACAAIAEgAiADEEYPCxMAIABBKDYCBCAAQdTDwAA2AgALEwAgAEEoNgIEIABB1MPAADYCAAsTACAAQQU2AgQgAEHY8sAANgIACxAAIABBIDYCBCAAIAE2AgALEwAgAEEGNgIEIABBnfTAADYCAAsTACAAQQY2AgQgAEGj9MAANgIACxMAIABBBzYCBCAAQbD0wAA2AgALEwAgAEEHNgIEIABBqfTAADYCAAsTACAAQQY2AgQgAEHB9MAANgIACxMAIABBCjYCBCAAQbf0wAA2AgALEwAgAEHA98AANgIEIABBATYCAAsRACAAKAIAIAAoAgQgARD0AwsUAEEAIAA2AsjjREEAQQE2AsTjRAsRACAAKAIAIAAoAgQgARD0AwsRACAAKAIAIAAoAgQgARDXAwsRACAAKAIAIAAoAgQgARD0AwsQACAAKAIAIAAoAgQgARBECxEAIAEgACgCACAAKAIEELIDCxEAIAAoAgAgACgCBCABEPQDCxMAIABBmK7EADYCBCAAIAE2AgALEQAgASAAKAIAIAAoAgQQsgMLEQAgACgCBCAAKAIIIAEQ9AMLEAAgACgCBCAAKAIIIAEQRAsRACAAKAIEIAAoAgggARD0AwsQACABIAAoAgAgACgCBBBnCw8AIABB+L3AACABIAIQdQsMACAAIAEgAhDLAg8LEAAgACABQQFBrMTAABD0AgsPACAAQfijxAAgASACEHULDgAgACACIAEoAgwRBAALCwAgACABEIgEGgALDwAgAEGkpsQAIAEgAhB1CxIAQYixxABBI0GcscQAEPkCAAsPACAAQayxxAAgASACEHULDwBBubzEAEErIAAQpwMACw8AQaDNxABBMyAAEPkCAAsPACAAQYy7xAAgASACEHULCwAgACMAaiQAIwALDgAgAUGJtcAAQQUQsgMLCgAgACABEKQDDwsKACAAIAEQ3wIPCw4AIAFBkcXAAEEEELIDCwoAIAAgAUEBEBgLDgAgAUGM9MAAQREQsgMLCwAgACABQQAQiAELDgAgAUGR7sIAQRIQsgMLDgAgAUGj7sIAQRMQsgMLDQBBhfPCAEEbEOoDAAsKACAAIAEQgAQACw4AQaDzwgBBzwAQ6gMACw4AIAFBgKPEAEEDELIDCw4AIAFBkqTEAEEJELIDCw4AIAFBm6TEAEEIELIDCwoAIAEgABCVAwALDAAgACABKQIANwMACwoAIAEgABDvAwALDgAgAUG8ssQAQQUQsgMLDQAgAUHk4cQAQRgQZwsKACACIAAgARBnCw4AIAFBsOPEAEELELIDCwkAIAAgARDsAwsJACAAIAEQ7gMLCQAgACABEOgDCwkAIAAgARDnAwsJACAAIAEQ7QMLCQAgAEEANgIACwkAIABBADYCAAsJACAAQSgQ1QMLCAAgACABEGoLCAAgAC0AABoLCAAgACABEAILCAAgACABEAMLCAAgABCbAwALCAAgABC2AgALCwBBAEEBOgDE50QLCQAgAEEANgIACwYAIAAQVwsHACAAEIEBCwYAEJAEAAsDAA8LBABBIAsEAEEgCwUAQcAACwUAQcAACwUAQYABCwUAQYABCwMAAAsCAAsCAAsCAAsL1uMEAgBBgIDAAAu74wQNYmVnaW4gPiBlbmQgKMADID4gwBApIHdoZW4gc2xpY2luZyBgwAFgwAARc3RhcnQgYnl0ZSBpbmRleCDAFiBpcyBvdXQgb2YgYm91bmRzIG9mIGDAAWDAAA9lbmQgYnl0ZSBpbmRleCDAFiBpcyBvdXQgb2YgYm91bmRzIG9mIGDAAWDAABFzdGFydCBieXRlIGluZGV4IMAmIGlzIG5vdCBhIGNoYXIgYm91bmRhcnk7IGl0IGlzIGluc2lkZSDACCAoYnl0ZXMgwAYpIG9mIGDAAWDAAA9lbmQgYnl0ZSBpbmRleCDAJiBpcyBub3QgYSBjaGFyIGJvdW5kYXJ5OyBpdCBpcyBpbnNpZGUgwAggKGJ5dGVzIMAGKSBvZiBgwAFgwADAATrAAS7AABZzbGljZSBpbmRleCBzdGFydHMgYXQgwA0gYnV0IGVuZHMgYXQgwAAgaW5kZXggb3V0IG9mIGJvdW5kczogdGhlIGxlbiBpcyDAEiBidXQgdGhlIGluZGV4IGlzIMAAwAkgYXQgbGluZSDACCBjb2x1bW4gwAAScmFuZ2Ugc3RhcnQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAAQcmFuZ2UgZW5kIGluZGV4IMAiIG91dCBvZiByYW5nZSBmb3Igc2xpY2Ugb2YgbGVuZ3RoIMAAB3N0cmluZyDAAA9pbnZhbGlkIGxlbmd0aCDACywgZXhwZWN0ZWQgwAAPaW52YWxpZCB2YWx1ZTogwAssIGV4cGVjdGVkIMAADmludmFsaWQgdHlwZTogwAssIGV4cGVjdGVkIMAAEGFzc2VydGlvbiBgbGVmdCDAFyByaWdodGAgZmFpbGVkCiAgbGVmdDogwAkKIHJpZ2h0OiDAABBhc3NlcnRpb24gYGxlZnQgwBAgcmlnaHRgIGZhaWxlZDogwAkKICBsZWZ0OiDACQogcmlnaHQ6IMAAD0NhcGFjaXR5RXJyb3I6IMAAKmludGVybmFsIGVycm9yOiBlbnRlcmVkIHVucmVhY2hhYmxlIGNvZGU6IMAAFnNlcmlhbGl6YXRpb24gZmFpbGVkOiDAAMACOiDAAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2ZccmluZy0wLjE3LjE0XHNyY1xhcml0aG1ldGljXG1vbnRnb21lcnkucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxiYXNlNjQtMC4yMi4xXHNyY1xlbmdpbmVcZ2VuZXJhbF9wdXJwb3NlXGRlY29kZV9zdWZmaXgucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLnJ1c3R1cFx0b29sY2hhaW5zXHN0YWJsZS14ODZfNjQtcGMtd2luZG93cy1tc3ZjXGxpYi9ydXN0bGliL3NyYy9ydXN0XGxpYnJhcnkvY29yZS9zcmMvc2xpY2UvaW5kZXgucnMAL3J1c3RjLzU5ODA3NjE2ZTFmYTI1NDA3MjRiZmJhYzE0ZDc5NzZkN2U0YTM4NjAvbGlicmFyeS9jb3JlL3NyYy9udW0vZmx0MmRlYy9zdHJhdGVneS9ncmlzdS5ycwAvcnVzdGMvNTk4MDc2MTZlMWZhMjU0MDcyNGJmYmFjMTRkNzk3NmQ3ZTRhMzg2MC9saWJyYXJ5L2FsbG9jL3NyYy9mbXQucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3Zlxzbm93LTAuMTAuMFxzcmNccmVzb2x2ZXJzXGRlZmF1bHQucnMAL3J1c3RjLzU5ODA3NjE2ZTFmYTI1NDA3MjRiZmJhYzE0ZDc5NzZkN2U0YTM4NjAvbGlicmFyeS9jb3JlL3NyYy9udW0vZGl5X2Zsb2F0LnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2Zcc25vdy0wLjEwLjBcc3JjXHBhcmFtc1xwYXR0ZXJucy5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXHNub3ctMC4xMC4wXHNyY1x0eXBlcy5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXGN1cnZlMjU1MTktZGFsZWstNC4xLjNcc3JjXGVkd2FyZHMucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxzZXJkZV9qc29uLTEuMC4xNTFcc3JjXGVycm9yLnJzAC9ydXN0Yy81OTgwNzYxNmUxZmEyNTQwNzI0YmZiYWMxNGQ3OTc2ZDdlNGEzODYwL2xpYnJhcnkvY29yZS9zcmMvc2xpY2UvbWVtY2hyLnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2ZcbWluaXpfb3hpZGUtMC44Ljlcc3JjXGluZmxhdGVcb3V0cHV0X2J1ZmZlci5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXHNub3ctMC4xMC4wXHNyY1xidWlsZGVyLnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2ZcZmxhdGUyLTEuMS45XHNyY1xidWZyZWFkZXIucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxjdXJ2ZTI1NTE5LWRhbGVrLTQuMS4zXHNyY1xzY2FsYXIucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxmbGF0ZTItMS4xLjlcc3JjXHppby5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wucnVzdHVwXHRvb2xjaGFpbnNcc3RhYmxlLXg4Nl82NC1wYy13aW5kb3dzLW1zdmNcbGliL3J1c3RsaWIvc3JjL3J1c3RcbGlicmFyeS9jb3JlL3NyYy9zdHIvcGF0dGVybi5ycwAvcnVzdGMvNTk4MDc2MTZlMWZhMjU0MDcyNGJmYmFjMTRkNzk3NmQ3ZTRhMzg2MC9saWJyYXJ5L2NvcmUvc3JjL3N0ci9wYXR0ZXJuLnJzAC9ydXN0Yy81OTgwNzYxNmUxZmEyNTQwNzI0YmZiYWMxNGQ3OTc2ZDdlNGEzODYwL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ZsdDJkZWMvc3RyYXRlZ3kvZHJhZ29uLnJzAC9ydXN0Yy81OTgwNzYxNmUxZmEyNTQwNzI0YmZiYWMxNGQ3OTc2ZDdlNGEzODYwL2xpYnJhcnkvY29yZS9zcmMvbnVtL2JpZ251bS5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXG1pbml6X294aWRlLTAuOC45XHNyY1xpbmZsYXRlXHN0cmVhbS5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXG1pbml6X294aWRlLTAuOC45XHNyY1xkZWZsYXRlXHN0cmVhbS5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXGNpcGhlci0wLjQuNFxzcmNcc3RyZWFtLnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5ydXN0dXBcdG9vbGNoYWluc1xzdGFibGUteDg2XzY0LXBjLXdpbmRvd3MtbXN2Y1xsaWIvcnVzdGxpYi9zcmMvcnVzdFxsaWJyYXJ5L2FsbG9jL3NyYy9zdHJpbmcucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLnJ1c3R1cFx0b29sY2hhaW5zXHN0YWJsZS14ODZfNjQtcGMtd2luZG93cy1tc3ZjXGxpYi9ydXN0bGliL3NyYy9ydXN0XGxpYnJhcnkvY29yZS9zcmMvaW8vYm9ycm93ZWRfYnVmLnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2Zcd2FzbS1iaW5kZ2VuLTAuMi4xMjZcc3JjXGV4dGVybnJlZi5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXHNub3ctMC4xMC4wXHNyY1xoYW5kc2hha2VzdGF0ZS5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXHNub3ctMC4xMC4wXHNyY1xzeW1tZXRyaWNzdGF0ZS5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXG1pbml6X294aWRlLTAuOC45XHNyY1xpbmZsYXRlXGNvcmUucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxtaW5pel9veGlkZS0wLjguOVxzcmNcZGVmbGF0ZVxjb3JlLnJzAC9ydXN0Yy81OTgwNzYxNmUxZmEyNTQwNzI0YmZiYWMxNGQ3OTc2ZDdlNGEzODYwL2xpYnJhcnkvY29yZS9zcmMvdW5pY29kZS9wcmludGFibGUucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxiYXNlNjQtMC4yMi4xXHNyY1xlbmdpbmVcZ2VuZXJhbF9wdXJwb3NlXGRlY29kZS5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXHNlcmRlX2pzb24tMS4wLjE1MVxzcmNcZGUucnMARDpcQXBwbGljYXRpb25zXFNjb29wXHBlcnNpc3RccnVzdHVwLW1zdmNcLmNhcmdvXHJlZ2lzdHJ5XHNyY1xpbmRleC5jcmF0ZXMuaW8tMTk0OWNmOGM2YjViNTU3ZlxiYXNlNjQtMC4yMi4xXHNyY1xlbmdpbmVcZ2VuZXJhbF9wdXJwb3NlXG1vZC5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXGJhc2U2NC0wLjIyLjFcc3JjXGVuZ2luZVxtb2QucnMAL3J1c3RjLzU5ODA3NjE2ZTFmYTI1NDA3MjRiZmJhYzE0ZDc5NzZkN2U0YTM4NjAvbGlicmFyeS9jb3JlL3NyYy9mbXQvbW9kLnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5ydXN0dXBcdG9vbGNoYWluc1xzdGFibGUteDg2XzY0LXBjLXdpbmRvd3MtbXN2Y1xsaWIvcnVzdGxpYi9zcmMvcnVzdFxsaWJyYXJ5L3N0ZC9zcmMvaW8vbW9kLnJzAC9ydXN0Yy81OTgwNzYxNmUxZmEyNTQwNzI0YmZiYWMxNGQ3OTc2ZDdlNGEzODYwL2xpYnJhcnkvYWxsb2Mvc3JjL3Jhd192ZWMvbW9kLnJzAC9ydXN0Yy81OTgwNzYxNmUxZmEyNTQwNzI0YmZiYWMxNGQ3OTc2ZDdlNGEzODYwL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ZsdDJkZWMvbW9kLnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2ZcbWluaXpfb3hpZGUtMC44Ljlcc3JjXGRlZmxhdGVcc3RvcmVkLnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2Zcc2VyZGVfanNvbi0xLjAuMTUxXHNyY1xyZWFkLnJzAC9ydXN0L2RlcHMvZGxtYWxsb2MtMC4yLjExL3NyYy9kbG1hbGxvYy5ycwBjcnlwdG8tY29yZVxzcmNcbGliLnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2ZcaXRvYS0xLjAuMThcc3JjXGxpYi5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXGJsYWtlMi0wLjEwLjZcc3JjXGxpYi5ycwBEOlxBcHBsaWNhdGlvbnNcU2Nvb3BccGVyc2lzdFxydXN0dXAtbXN2Y1wuY2FyZ29ccmVnaXN0cnlcc3JjXGluZGV4LmNyYXRlcy5pby0xOTQ5Y2Y4YzZiNWI1NTdmXGJsYWtlMy0xLjguNVxzcmNcbGliLnJzAEQ6XEFwcGxpY2F0aW9uc1xTY29vcFxwZXJzaXN0XHJ1c3R1cC1tc3ZjXC5jYXJnb1xyZWdpc3RyeVxzcmNcaW5kZXguY3JhdGVzLmlvLTE5NDljZjhjNmI1YjU1N2ZcYWVzLTAuOC40XHNyY1xzb2Z0XGZpeHNsaWNlMzIucnMAEGZsb2F0aW5nIHBvaW50IGDAAWAAC2NoYXJhY3RlciBgwAFgAAlpbnRlZ2VyIGDAAWAACWJvb2xlYW4gYMABYAAPbWlzc2luZyBmaWVsZCBgwAFgABFkdXBsaWNhdGUgZmllbGQgYMABYADAAToAJmNvcHlfZnJvbV9zbGljZTogc291cmNlIHNsaWNlIGxlbmd0aCAowCspIGRvZXMgbm90IG1hdGNoIGRlc3RpbmF0aW9uIHNsaWNlIGxlbmd0aCAowAEpAMALIChvcyBlcnJvciDAASkAAABsBBAAjwAAAPwDAAAzAAAABQAAAAwAAAAEAAAABgAAAAAAAAAEAAAABAAAAAcAAABGcm9tVXRmOEVycm9yYnl0ZXNlcnJvcgAAAAAABAAAAAQAAAAIAAAAAAAAAAQAAAAEAAAACQAAAFV0ZjhFcnJvcnZhbGlkX3VwX3RvZXJyb3JfbGVuRXJyb3IAAAAAAAAAAAAAAQAAAAoAAABpbnRlcm5hbCBlcnJvcjogZW50ZXJlZCB1bnJlYWNoYWJsZSBjb2Rl+RIQAHsAAACiBAAAIgAAAPkSEAB7AAAAmAQAACYAAABmYWxzZWF0dGVtcHRlZCB0byB0YWtlIG93bmVyc2hpcCBvZiBSdXN0IHZhbHVlIHdoaWxlIGl0IHdhcyBib3Jyb3dlZHByb3RlY3RwdWxscHVzaHN0cnVjdCBQZXJtaXNzaW9ucyB3aXRoIDMgZWxlbWVudHMAAAA7GxAAIgAAAAAAAAAIAAAABAAAAAsAAABidW5kbGVfdmVyc2lvbnByb3RvY29sX21pbnByb3RvY29sX21heHNlcnZlcl9wdWJsaWNfa2V5Y2xpZW50X3ByaXZhdGVfa2V5Y2xpZW50X3B1YmxpY19rZXlkZXZpY2VfaWRkZXZpY2VfbmFtZXJlcG9faWRwZXJtaXNzaW9uc3N0cnVjdCBDbGllbnRCdW5kbGUgd2l0aCAxMCBlbGVtZW50c/gbEAAkAAAALhcQABYAAABEAQAAIQAAAC4XEAAWAAAA4wAAACkAAABvZmZzZXRsZW5ndGhoYXNoAAACQUJDREVGR0hJSktMTU5PUFFSU1RVVldYWVphYmNkZWZnaGlqa2xtbm9wcXJzdHV2d3h5ejAxMjM0NTY3ODktX////////////////////////////////////////////////////////////z7//zQ1Njc4OTo7PD3/////////AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBn/////P/8aGxwdHh8gISIjJCUmJygpKissLS4vMDEyM/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9oYW5kc2hha2UgdW5hdmFpbGFibGVoYW5kc2hha2UgYWxyZWFkeSBjb21wbGV0ZWRLU1lOQy1DTElFTlQtMWNsaWVudCBwdWJsaWMga2V5IGRvZXMgbm90IG1hdGNoIHByaXZhdGUga2V5dHJhbnNwb3J0IHVuYXZhaWxhYmxlW3JlZGFjdGVkXU5vaXNlX0lLXzI1NTE5X0NoYUNoYVBvbHlfQkxBS0Uyc0tub3dsZWRnZSBTeW5jIHByb3RvY29sIHYxYXNzZXJ0aW9uIGZhaWxlZDogbiA8PSBzZWxmLmJ1Zi5pbml0IC0gc2VsZi5idWYuZmlsbGVkAAAA7A4QAJMAAAAVAQAACQAAAM8UEACJAAAAsgEAADEAAABmYWlsZWQgdG8gd3JpdGUgd2hvbGUgYnVmZmVytB4QABwAAAAXAAAAAAAAAAIAAADQHhAAzxQQAIkAAABZBwAAJAAAAAwAAAAMAAAABAAAAA0AAAAOAAAADwAAAAAAAAAAAAAAAQAAABAAAABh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Dg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDxAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREBAgMEBQYHCAkJCgoLCwwMDQ0NDQ4ODg4PDw8PEBAQEBEREREREREREhISEhISEhITExMTExMTExQUFBQUFBQUFRUVFRUVFRUVFRUVFRUVFRYWFhYWFhYWFhYWFhYWFhYXFxcXFxcXFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGBkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhobGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwdjBEQAIQAAAAWCAAAIgAAAIwREACEAAAAwwcAAC0AAACMERAAhAAAAL4HAABIAAAAjBEQAIQAAADsCAAASAAAAIwREACEAAAAFQcAAB4AAABhc3NlcnRpb24gZmFpbGVkOiBsb29rYWhlYWRfc2l6ZSA+PSBsZW5fdG9fbW92ZQCMERAAhAAAAIMHAAAJAAAAjBEQAIQAAAA/BwAALgAAAIwREACEAAAAAgcAAB4AAACMERAAhAAAAIoCAAATAAAAYXNzZXJ0aW9uIGZhaWxlZDogYml0cyA8PSAoKDF1MzIgPDwgbGVuKSAtIDF1MzIpjBEQAIQAAABZAgAACQAAAIwREACEAAAAXgIAAA0AAAAAAAAAAQAAAAMAAAAHAAAADwAAAB8AAAA/AAAAfwAAAP8AAAD/AQAA/wMAAP8HAAD/DwAA/x8AAP8/AAD/fwAA//8AAAAAAAAAAAAAAQEBAQEBAQECAgICAgICAgICAgICAgICAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQCMERAAhAAAAPcFAAAXAAAAAAAICAkJCQkKCgoKCgoKCgsLCwsLCwsLCwsLCwsLCwsMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0AAAAAAQEBAQICAgICAgICAwMDAwMDAwMDAwMDAwMDAwQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcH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NMUB0qskAVcDWgM3l40AYLv/AylOyAD+RkYB9H2oAMxEigF810YAZkLIAhA05AB13I8Cyvh7ADgSrgO5l6QBMujQAaDkKwH4HRkBRL4/AFwAAAAMAAAABAAAAF0AAAAAAAAABAAAAAQAAABeAAAARnJvbVV0ZjhFcnJvcmJ5dGVzZXJyb3IAAAAAAAQAAAAEAAAAXwAAAAAAAAAEAAAABAAAAGAAAABVdGY4RXJyb3J2YWxpZF91cF90b2Vycm9yX2xlbnN0cnVjdCBQZXJtaXNzaW9uc3N0cnVjdCBDbGllbnRCdW5kbGUAAAJBQkNERUZHSElKS0xNTk9QUVJTVFVWV1hZWmFiY2RlZmdoaWprbG1ub3BxcnN0dXZ3eHl6MDEyMzQ1Njc4OS1f////////////////////////////////////////////////////////////Pv//NDU2Nzg5Ojs8Pf////////8AAQIDBAUGBwgJCgsMDQ4PEBESExQVFhcYGf////8//xobHB0eHyAhIiMkJSYnKCkqKywtLi8wMTIz/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wAAAAAAAAAEAAAABAAAAGEAAABOb25lU29tZVZlYyBpcyBzaXplZCBjb25zZXJ2YXRpdmVseQCUuBAAGwAAAAQUEAB+AAAAAQEAABkAAABiAAAAFAAAAAQAAABjAAAASW52YWxpZCBVVEY4BBQQAH4AAAB/AAAAJAAAAGludmFsaWQgYnVuZGxlIHByZWZpeGludmFsaWQgYnVuZGxlIGVuY29kaW5nYnVuZGxlIGNoZWNrc3VtIG1pc21hdGNoaW52YWxpZCBmcmFtZWZyYW1lIGlzIHRvbyBsYXJnZXVuc3VwcG9ydGVkIHByb3RvY29sIHZlcnNpb25pbnZhbGlkIGlkZW50aWZpZXJudWxsIHBvaW50ZXIgcGFzc2VkIHRvIHJ1c3RyZWN1cnNpdmUgdXNlIG9mIGFuIG9iamVjdCBkZXRlY3RlZCB3aGljaCB3b3VsZCBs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bpdyqzH663tKzXILX3xzjU4Cc812W9Aw4jZzgVRyBL2abHPQdMcituChcwRSeavjWNZzhqZXlhzvC3QUyPbdcXVBdBh6dFXO0nV0npjR6oFHq3Rj/8IysQzhdDy/c3/dTxV1C69Q39SjSnVnbZILZaaAdcAId07+z7R18coU4v0D6nXW/kytfkIgdow+oFgeU1R2L07I7uVniXa7YXpq38G/dhV9jKIr2fN2Wpwvi3bPKHdwg/stVANfdyYyvZwUYpN3sH7sw5k6yHdcnuc0QEn+d/nCECHI7TJ4uPNUKTqpZ3ilMKqziJOdeGdeSnA1fNJ4AfZczEIbB3mCM3R/E+I8eTGgqC9MDXJ5PciSO5+QpnlNencKxzTceXCsimb8oBF6jFctgDsJRnpvrThgiot7emVsI3w2N7F6f0csGwSF5XpeWfchReYae9uXOjXrz1B70j2JAuYDhXtGjSuD30S6e0w4+7ELa/B7XwZ6ns6FJHz2hxhGQqdZfPpUz2uJCJB8OCrDxqsKxHzH9HO4Vg35fPjxkGasUC99O5cawGuSY30KPSGwBneYfUyMKVzIlM59sPeZOf0cA36cdQCIPOQ3fgOTAKpL3W1+4ltASk+qon7actAc41TXfpCPBOQbKg1/utmCblE6Qn8pkCPK5ch2fzN0rDwfe6x/oMjrhfPM4X9udWxs////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AAABAAIAAwAEAAUABgAHAAgACQD//////////////////woACwAMAA0ADgAPAP////////////////////////////////////////////////////////////////////8KAAsADAANAA4ADwD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8AABAAIAAwAEAAUABgAHAAgACQAP//////////////////oACwAMAA0ADgAPAA/////////////////////////////////////////////////////////////////////6AAsADAANAA4ADwAP///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////4UWEAB9AAAAswEAABoAAACFFhAAfQAAAAACAAATAAAAhRYQAH0AAAAFAgAAMwAAAIUWEAB9AAAACQIAAD4AAACFFhAAfQAAAA8CAAA6AAAAhRYQAH0AAACrAQAAPQAAAIUWEAB9AAAApgEAAEUAAAAgYXQgbGluZSAAAAD5BxAAfgAAAPcBAAAhAAAA+QcQAH4AAAD7AQAADAAAAPkHEAB+AAAAAgIAACEAAAD5BxAAfgAAAAsCAAAqAAAA+QcQAH4AAAAPAgAALAAAAPkHEAB+AAAAFAIAAAkAAABpbmYtaW5mTmFOAABJCxAAjwAAADwGAAAUAAAASQsQAI8AAAA8BgAAIQAAAEkLEACPAAAAMAYAABQAAABJCxAAjwAAADAGAAAhAAAARU9GIHdoaWxlIHBhcnNpbmcgYSBsaXN0RU9GIHdoaWxlIHBhcnNpbmcgYW4gb2JqZWN0RU9GIHdoaWxlIHBhcnNpbmcgYSBzdHJpbmdFT0Ygd2hpbGUgcGFyc2luZyBhIHZhbHVlZXhwZWN0ZWQgYDpgZXhwZWN0ZWQgYCxgIG9yIGBdYGV4cGVjdGVkIGAsYCBvciBgfWBleHBlY3RlZCBpZGVudGV4cGVjdGVkIHZhbHVlZXhwZWN0ZWQgYCJgaW52YWxpZCBlc2NhcGVpbnZhbGlkIG51bWJlcm51bWJlciBvdXQgb2YgcmFuZ2VpbnZhbGlkIHVuaWNvZGUgY29kZSBwb2ludGNvbnRyb2wgY2hhcmFjdGVyIChcdTAwMDAtXHUwMDFGKSBmb3VuZCB3aGlsZSBwYXJzaW5nIGEgc3RyaW5na2V5IG11c3QgYmUgYSBzdHJpbmdpbnZhbGlkIHZhbHVlOiBleHBlY3RlZCBrZXkgdG8gYmUgYSBudW1iZXIgaW4gcXVvdGVzZmxvYXQga2V5IG11c3QgYmUgZmluaXRlIChnb3QgTmFOIG9yICsvLWluZilsb25lIGxlYWRpbmcgc3Vycm9nYXRlIGluIGhleCBlc2NhcGV0cmFpbGluZyBjb21tYXRyYWlsaW5nIGNoYXJhY3RlcnN1bmV4cGVjdGVkIGVuZCBvZiBoZXggZXNjYXBlcmVjdXJzaW9uIGxpbWl0IGV4Y2VlZGVkhRYQAH0AAABcAgAAEwAAAIUWEAB9AAAAbgIAABkAAABFFxAAdQAAAEsBAAABAAAAMDAwMTAyMDMwNDA1MDYwNzA4MDkxMDExMTIxMzE0MTUxNjE3MTgxOTIwMjEyMjIzMjQyNTI2MjcyODI5MzAzMTMyMzMzNDM1MzYzNzM4Mzk0MDQxNDI0MzQ0NDU0NjQ3NDg0OTUwNTE1MjUzNTQ1NTU2NTc1ODU5NjA2MTYyNjM2NDY1NjY2NzY4Njk3MDcxNzI3Mzc0NzU3Njc3Nzg3OTgwODE4MjgzODQ4NTg2ODc4ODg5OTA5MTkyOTM5NDk1OTY5Nzk4OTkAAAAAAAAAAAUFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFBgQFBgMEBQYEBQYEBQYDBAUGBAUGBAUGAwQFBgQFZS0zMjQABQBlLTMyMwAFAGUtMzIyAAUAZS0zMjEABQBlLTMyMAAFAGUtMzE5AAUAZS0zMTgABQBlLTMxNwAFAGUtMzE2AAUAZS0zMTUABQBlLTMxNAAFAGUtMzEzAAUAZS0zMTIABQBlLTMxMQAFAGUtMzEwAAUAZS0zMDkABQBlLTMwOAAFAGUtMzA3AAUAZS0zMDYABQBlLTMwNQAFAGUtMzA0AAUAZS0zMDMABQBlLTMwMgAFAGUtMzAxAAUAZS0zMDAABQBlLTI5OQAFAGUtMjk4AAUAZS0yOTcABQBlLTI5NgAFAGUtMjk1AAUAZS0yOTQABQBlLTI5MwAFAGUtMjkyAAUAZS0yOTEABQBlLTI5MAAFAGUtMjg5AAUAZS0yODgABQBlLTI4NwAFAGUtMjg2AAUAZS0yODUABQBlLTI4NAAFAGUtMjgzAAUAZS0yODIABQBlLTI4MQAFAGUtMjgwAAUAZS0yNzkABQBlLTI3OAAFAGUtMjc3AAUAZS0yNzYABQBlLTI3NQAFAGUtMjc0AAUAZS0yNzMABQBlLTI3MgAFAGUtMjcxAAUAZS0yNzAABQBlLTI2OQAFAGUtMjY4AAUAZS0yNjcABQBlLTI2NgAFAGUtMjY1AAUAZS0yNjQABQBlLTI2MwAFAGUtMjYyAAUAZS0yNjEABQBlLTI2MAAFAGUtMjU5AAUAZS0yNTgABQBlLTI1NwAFAGUtMjU2AAUAZS0yNTUABQBlLTI1NAAFAGUtMjUzAAUAZS0yNTIABQBlLTI1MQAFAGUtMjUwAAUAZS0yNDkABQBlLTI0OAAFAGUtMjQ3AAUAZS0yNDYABQBlLTI0NQAFAGUtMjQ0AAUAZS0yNDMABQBlLTI0MgAFAGUtMjQxAAUAZS0yNDAABQBlLTIzOQAFAGUtMjM4AAUAZS0yMzcABQBlLTIzNgAFAGUtMjM1AAUAZS0yMzQABQBlLTIzMwAFAGUtMjMyAAUAZS0yMzEABQBlLTIzMAAFAGUtMjI5AAUAZS0yMjgABQBlLTIyNwAFAGUtMjI2AAUAZS0yMjUABQBlLTIyNAAFAGUtMjIzAAUAZS0yMjIABQBlLTIyMQAFAGUtMjIwAAUAZS0yMTkABQBlLTIxOAAFAGUtMjE3AAUAZS0yMTYABQBlLTIxNQAFAGUtMjE0AAUAZS0yMTMABQBlLTIxMgAFAGUtMjExAAUAZS0yMTAABQBlLTIwOQAFAGUtMjA4AAUAZS0yMDcABQBlLTIwNgAFAGUtMjA1AAUAZS0yMDQABQBlLTIwMwAFAGUtMjAyAAUAZS0yMDEABQBlLTIwMAAFAGUtMTk5AAUAZS0xOTgABQBlLTE5NwAFAGUtMTk2AAUAZS0xOTUABQBlLTE5NAAFAGUtMTkzAAUAZS0xOTIABQBlLTE5MQAFAGUtMTkwAAUAZS0xODkABQBlLTE4OAAFAGUtMTg3AAUAZS0xODYABQBlLTE4NQAFAGUtMTg0AAUAZS0xODMABQBlLTE4MgAFAGUtMTgxAAUAZS0xODAABQBlLTE3OQAFAGUtMTc4AAUAZS0xNzcABQBlLTE3NgAFAGUtMTc1AAUAZS0xNzQABQBlLTE3MwAFAGUtMTcyAAUAZS0xNzEABQBlLTE3MAAFAGUtMTY5AAUAZS0xNjgABQBlLTE2NwAFAGUtMTY2AAUAZS0xNjUABQBlLTE2NAAFAGUtMTYzAAUAZS0xNjIABQBlLTE2MQAFAGUtMTYwAAUAZS0xNTkABQBlLTE1OAAFAGUtMTU3AAUAZS0xNTYABQBlLTE1NQAFAGUtMTU0AAUAZS0xNTMABQBlLTE1MgAFAGUtMTUxAAUAZS0xNTAABQBlLTE0OQAFAGUtMTQ4AAUAZS0xNDcABQBlLTE0NgAFAGUtMTQ1AAUAZS0xNDQABQBlLTE0MwAFAGUtMTQyAAUAZS0xNDEABQBlLTE0MAAFAGUtMTM5AAUAZS0xMzgABQBlLTEzNwAFAGUtMTM2AAUAZS0xMzUABQBlLTEzNAAFAGUtMTMzAAUAZS0xMzIABQBlLTEzMQAFAGUtMTMwAAUAZS0xMjkABQBlLTEyOAAFAGUtMTI3AAUAZS0xMjYABQBlLTEyNQAFAGUtMTI0AAUAZS0xMjMABQBlLTEyMgAFAGUtMTIxAAUAZS0xMjAABQBlLTExOQAFAGUtMTE4AAUAZS0xMTcABQBlLTExNgAFAGUtMTE1AAUAZS0xMTQABQBlLTExMwAFAGUtMTEyAAUAZS0xMTEABQBlLTExMAAFAGUtMTA5AAUAZS0xMDgABQBlLTEwNwAFAGUtMTA2AAUAZS0xMDUABQBlLTEwNAAFAGUtMTAzAAUAZS0xMDIABQBlLTEwMQAFAGUtMTAwAAUAZS05OQAABABlLTk4AAAEAGUtOTcAAAQAZS05NgAABABlLTk1AAAEAGUtOTQAAAQAZS05MwAABABlLTkyAAAEAGUtOTEAAAQAZS05MAAABABlLTg5AAAEAGUtODgAAAQAZS04NwAABABlLTg2AAAEAGUtODUAAAQAZS04NAAABABlLTgzAAAEAGUtODIAAAQAZS04MQAABABlLTgwAAAEAGUtNzkAAAQAZS03OAAABABlLTc3AAAEAGUtNzYAAAQAZS03NQAABABlLTc0AAAEAGUtNzMAAAQAZS03MgAABABlLTcxAAAEAGUtNzAAAAQAZS02OQAABABlLTY4AAAEAGUtNjcAAAQAZS02NgAABABlLTY1AAAEAGUtNjQAAAQAZS02MwAABABlLTYyAAAEAGUtNjEAAAQAZS02MAAABABlLTU5AAAEAGUtNTgAAAQAZS01NwAABABlLTU2AAAEAGUtNTUAAAQAZS01NAAABABlLTUzAAAEAGUtNTIAAAQAZS01MQAABABlLTUwAAAEAGUtNDkAAAQAZS00OAAABABlLTQ3AAAEAGUtNDYAAAQAZS00NQAABABlLTQ0AAAEAGUtNDMAAAQAZS00MgAABABlLTQxAAAEAGUtNDAAAAQAZS0zOQAABABlLTM4AAAEAGUtMzcAAAQAZS0zNgAABABlLTM1AAAEAGUtMzQAAAQAZS0zMwAABABlLTMyAAAEAGUtMzEAAAQAZS0zMAAABABlLTI5AAAEAGUtMjgAAAQAZS0yNwAABABlLTI2AAAEAGUtMjUAAAQAZS0yNAAABABlLTIzAAAEAGUtMjIAAAQAZS0yMQAABABlLTIwAAAEAGUtMTkAAAQAZS0xOAAABABlLTE3AAAEAGUtMTYAAAQAZS0xNQAABABlLTE0AAAEAGUtMTMAAAQAZS0xMgAABABlLTExAAAEAGUtMTAAAAQAZS05AAAAAwBlLTgAAAADAGUtNwAAAAMAZS02AAAAAwBlLTUAAAADAGUtNAAAAAMAZS0zAAAAAwBlLTIAAAADAGUtMQAAAAMAZSswAAAAAwBlKzEAAAADAGUrMgAAAAMAZSszAAAAAwBlKzQAAAADAGUrNQAAAAMAZSs2AAAAAwBlKzcAAAADAGUrOAAAAAMAZSs5AAAAAwBlKzEwAAAEAGUrMTEAAAQAZSsxMgAABABlKzEzAAAEAGUrMTQAAAQAZSsxNQAABABlKzE2AAAEAGUrMTcAAAQAZSsxOAAABABlKzE5AAAEAGUrMjAAAAQAZSsyMQAABABlKzIyAAAEAGUrMjMAAAQAZSsyNAAABABlKzI1AAAEAGUrMjYAAAQAZSsyNwAABABlKzI4AAAEAGUrMjkAAAQAZSszMAAABABlKzMxAAAEAGUrMzIAAAQAZSszMwAABABlKzM0AAAEAGUrMzUAAAQAZSszNgAABABlKzM3AAAEAGUrMzgAAAQAZSszOQAABABlKzQwAAAEAGUrNDEAAAQAZSs0MgAABABlKzQzAAAEAGUrNDQAAAQAZSs0NQAABABlKzQ2AAAEAGUrNDcAAAQAZSs0OAAABABlKzQ5AAAEAGUrNTAAAAQAZSs1MQAABABlKzUyAAAEAGUrNTMAAAQAZSs1NAAABABlKzU1AAAEAGUrNTYAAAQAZSs1NwAABABlKzU4AAAEAGUrNTkAAAQAZSs2MAAABABlKzYxAAAEAGUrNjIAAAQAZSs2MwAABABlKzY0AAAEAGUrNjUAAAQAZSs2NgAABABlKzY3AAAEAGUrNjgAAAQAZSs2OQAABABlKzcwAAAEAGUrNzEAAAQAZSs3MgAABABlKzczAAAEAGUrNzQAAAQAZSs3NQAABABlKzc2AAAEAGUrNzcAAAQAZSs3OAAABABlKzc5AAAEAGUrODAAAAQAZSs4MQAABABlKzgyAAAEAGUrODMAAAQAZSs4NAAABABlKzg1AAAEAGUrODYAAAQAZSs4NwAABABlKzg4AAAEAGUrODkAAAQAZSs5MAAABABlKzkxAAAEAGUrOTIAAAQAZSs5MwAABABlKzk0AAAEAGUrOTUAAAQAZSs5NgAABABlKzk3AAAEAGUrOTgAAAQAZSs5OQAABABlKzEwMAAFAGUrMTAxAAUAZSsxMDIABQBlKzEwMwAFAGUrMTA0AAUAZSsxMDUABQBlKzEwNgAFAGUrMTA3AAUAZSsxMDgABQBlKzEwOQAFAGUrMTEwAAUAZSsxMTEABQBlKzExMgAFAGUrMTEzAAUAZSsxMTQABQBlKzExNQAFAGUrMTE2AAUAZSsxMTcABQBlKzExOAAFAGUrMTE5AAUAZSsxMjAABQBlKzEyMQAFAGUrMTIyAAUAZSsxMjMABQBlKzEyNAAFAGUrMTI1AAUAZSsxMjYABQBlKzEyNwAFAGUrMTI4AAUAZSsxMjkABQBlKzEzMAAFAGUrMTMxAAUAZSsxMzIABQBlKzEzMwAFAGUrMTM0AAUAZSsxMzUABQBlKzEzNgAFAGUrMTM3AAUAZSsxMzgABQBlKzEzOQAFAGUrMTQwAAUAZSsxNDEABQBlKzE0MgAFAGUrMTQzAAUAZSsxNDQABQBlKzE0NQAFAGUrMTQ2AAUAZSsxNDcABQBlKzE0OAAFAGUrMTQ5AAUAZSsxNTAABQBlKzE1MQAFAGUrMTUyAAUAZSsxNTMABQBlKzE1NAAFAGUrMTU1AAUAZSsxNTYABQBlKzE1NwAFAGUrMTU4AAUAZSsxNTkABQBlKzE2MAAFAGUrMTYxAAUAZSsxNjIABQBlKzE2MwAFAGUrMTY0AAUAZSsxNjUABQBlKzE2NgAFAGUrMTY3AAUAZSsxNjgABQBlKzE2OQAFAGUrMTcwAAUAZSsxNzEABQBlKzE3MgAFAGUrMTczAAUAZSsxNzQABQBlKzE3NQAFAGUrMTc2AAUAZSsxNzcABQBlKzE3OAAFAGUrMTc5AAUAZSsxODAABQBlKzE4MQAFAGUrMTgyAAUAZSsxODMABQBlKzE4NAAFAGUrMTg1AAUAZSsxODYABQBlKzE4NwAFAGUrMTg4AAUAZSsxODkABQBlKzE5MAAFAGUrMTkxAAUAZSsxOTIABQBlKzE5MwAFAGUrMTk0AAUAZSsxOTUABQBlKzE5NgAFAGUrMTk3AAUAZSsxOTgABQBlKzE5OQAFAGUrMjAwAAUAZSsyMDEABQBlKzIwMgAFAGUrMjAzAAUAZSsyMDQABQBlKzIwNQAFAGUrMjA2AAUAZSsyMDcABQBlKzIwOAAFAGUrMjA5AAUAZSsyMTAABQBlKzIxMQAFAGUrMjEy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AAAAiwAAAAAAAAAAAAAAAQAAAIwAAABhIGZvcm1hdHRpbmcgdHJhaXQgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3Igd2hlbiB0aGUgdW5kZXJseWluZyBzdHJlYW0gZGlkIG5vdAAAWwUQAEgAAACPAgAADgAAAEVycm9yAHAABwAtAQEBAgECAQFICzAVEAFlBwIGAgIBBCMBHhtbCzoJCQEYBAEJAQMBBSsDOwkqGAEgNwEBAQQIBAEDBwoCHQE6AQEBAgQIAQkBCgIaAQICOQEEAgQCAgMDAR4CAwELAjkBBAUBAgQBFAIWBgEBOgEBAgEECAEHAwoCHgE7AQEBDAEJASgBAwE3AQEDBQMBBAcCCwIdAToBAgIBAQMDAQQHAgsCHAI5AgEBAgQIAQkBCgIdAUgBBAECAwEBCAFRAQIHDAhiAQIJCwdJAhsBAQEBATcOAQUBAgULASQJAWYEAQYBAgICGQIEAxAEDQECAgYBDwEAAwAEHAMdAh4CQAIBBwgBAgsJAS0DAQF1AiIBdgMEAgkBBgPbAgIBOgEBBwEBAQECCAYKAgEwLgIMFAQwCgQDJgkMAiAEAgY4AQECAwEBBTgIAgKYAwENAQcEAQYBAwLGQAABwyEAA40BYCAABmkCAAQBCiACUAIAAQMBBAEZAgUBlwIaEg0BJggZCwEBLAMwAQIEAgICASQBQwYCAgICDAEIAS8BMwEBAwICBQIBASoCCAHuAQIBBAEAAQAQEBAAAgAB4gGVBQADAQIFBCgDBAGlAgAEQQUAAk0GRgsxBHsBNg8pAQICCgMxBAICBwE9AyQFAQg+AQwCNAkBAQgEAgFfAwIEBgECAZ0BAwgVAjkCAQEBAQwBCQEOBwMFQwECBgEBAgEBAwQDAQEOAlUIAgMBARcBUQECBgEBAgEBAgEC6wECBAYCAQIbAlUIAgEBAmoBAQECCGUBAQECBAEFAAkBAvUBCgQEAZAEAgIEASAKKAYCBAgBCQYCAy4NAQLGAQEDAQHJBwEGAQFSFgIHAQIBAnoGAwEBAgEHAQFIAgMBAQEAAgsCNAUFAxcBAAEGDwAMAwMABTsHAAE/BFEBCwIAAgAuAhcABQMGCAgCBx4ElAMANwQyCAEOARYFAQ8ABwERAgcBAgEFZAGgBwABPQQABP4C8wECAQcCBQEAB20HAGCA8AAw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");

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
        if (result.configurationChanged) {
          new import_obsidian.Notice("Obsidian \u914D\u7F6E\u5DF2\u4E0B\u8F7D\uFF1B\u9996\u6B21\u914D\u5BF9\u5B8C\u6210\u540E\u8BF7\u91CD\u542F Obsidian\uFF0C\u4F7F\u5FEB\u6377\u952E\u3001\u63D2\u4EF6\u548C\u754C\u9762\u8BBE\u7F6E\u5B8C\u6574\u751F\u6548\u3002", 15e3);
        }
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
function isObsidianConfigurationPath(input) {
  const lower = input.replaceAll("\\", "/").replace(/^\.\//u, "").toLowerCase();
  return lower.startsWith(".obsidian/") || lower.startsWith(".obsidian-mobile/");
}
function shouldTraversePath(input) {
  const lower = input.replaceAll("\\", "/").replace(/^\.\//u, "").toLowerCase();
  return lower !== ".git" && !lower.startsWith(".git/") && lower !== ".trash" && !lower.startsWith(".trash/") && lower !== ".knowledge-sync-recovery" && !lower.startsWith(".knowledge-sync-recovery/") && lower !== ".knowledge-sync-index" && !lower.startsWith(".knowledge-sync-index/") && lower !== ".knowledge-notebook-src" && !lower.startsWith(".knowledge-notebook-src/") && !lower.split("/").includes("node_modules") && !lower.split("/").includes("target");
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
        if (shouldTraversePath(path)) await visit(path);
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
    return {
      head: response.head,
      changed: operations.length,
      localOnly: plan.localOnlyChanges.length,
      configurationChanged: operations.some((operation) => isObsidianConfigurationPath(operation.path))
    };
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
      serverEmpty,
      configurationChanged: operations.some((operation) => isObsidianConfigurationPath(operation.path))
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
      if (result.configurationChanged) {
        new import_obsidian7.Notice("Obsidian \u914D\u7F6E\u5DF2\u540C\u6B65\u5230\u78C1\u76D8\uFF1B\u8BF7\u91CD\u542F Obsidian\uFF0C\u4F7F\u5FEB\u6377\u952E\u3001\u63D2\u4EF6\u548C\u754C\u9762\u8BBE\u7F6E\u5B8C\u6574\u751F\u6548\u3002", 15e3);
      }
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
