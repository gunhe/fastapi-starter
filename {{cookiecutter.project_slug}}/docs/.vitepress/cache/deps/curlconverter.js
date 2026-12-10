import { i as __toESM, r as __require, t as __commonJSMin } from "./rolldown-runtime-9HbhVUby.js";
// node_modules/curlconverter/dist/src/utils.js
var CCError = class extends Error {};
var UTF8encoder = new TextEncoder();
function has(obj, prop) {
	return Object.prototype.hasOwnProperty.call(obj, prop);
}
function btoa$1(str) {
	if (typeof window === "undefined" || !window.btoa) return Buffer.from(str, "utf8").toString("base64");
	else return window.btoa(str);
}
function isInt(s) {
	return /^\s*[+-]?\d+$/.test(s);
}
// node_modules/curlconverter/dist/src/shell/Word.js
var Word = class Word {
	constructor(tokens) {
		this.valueOf = Word.toString;
		if (typeof tokens === "string") tokens = [tokens];
		if (tokens === void 0 || tokens.length === 0) tokens = [""];
		this.tokens = [];
		for (const t of tokens) if (typeof t === "string") {
			if (this.tokens.length > 0 && typeof this.tokens[this.tokens.length - 1] === "string") this.tokens[this.tokens.length - 1] += t;
			else if (t) this.tokens.push(t);
		} else this.tokens.push(t);
		if (this.tokens.length === 0) this.tokens.push("");
	}
	get length() {
		let len = 0;
		for (const t of this.tokens) if (typeof t === "string") len += t.length;
		else len += 1;
		return len;
	}
	*[Symbol.iterator]() {
		for (const t of this.tokens) if (typeof t === "string") for (const c of t) yield c;
		else yield t;
	}
	get(index) {
		let i = 0;
		for (const t of this.tokens) if (typeof t === "string") {
			if (i + t.length > index) return t[index - i];
			i += t.length;
		} else {
			if (i === index) return t;
			i += 1;
		}
		throw new CCError("Index out of bounds");
	}
	charAt(index = 0) {
		try {
			return this.get(index);
		} catch (_a) {}
		return "";
	}
	indexOf(search, start) {
		if (start === void 0) start = 0;
		let i = 0;
		for (const t of this.tokens) if (typeof t === "string") {
			if (i + t.length > start) {
				const index = t.indexOf(search, start - i);
				if (index !== -1) return i + index;
			}
			i += t.length;
		} else i += 1;
		return -1;
	}
	indexOfFirstChar(search) {
		let i = 0;
		for (const t of this.tokens) if (typeof t === "string") for (const c of t) {
			if (search.includes(c)) return i;
			i += 1;
		}
		else i += 1;
		return -1;
	}
	removeFirstChar(c) {
		if (this.length === 0) return new Word();
		if (this.charAt(0) === c) return this.slice(1);
		return this.copy();
	}
	copy() {
		return new Word(this.tokens);
	}
	slice(indexStart, indexEnd) {
		if (indexStart === void 0) indexStart = this.length;
		if (indexEnd === void 0) indexEnd = this.length;
		if (indexStart >= this.length) return new Word();
		if (indexStart < 0) indexStart = Math.max(indexStart + this.length, 0);
		if (indexEnd < 0) indexEnd = Math.max(indexEnd + this.length, 0);
		if (indexEnd <= indexStart) return new Word();
		const ret = [];
		let i = 0;
		for (const t of this.tokens) if (typeof t === "string") {
			if (i + t.length > indexStart) {
				if (i < indexEnd) ret.push(t.slice(Math.max(indexStart - i, 0), indexEnd - i));
			}
			i += t.length;
		} else {
			if (i >= indexStart && i < indexEnd) ret.push(t);
			i += 1;
		}
		return new Word(ret);
	}
	includes(search, start) {
		if (start === void 0) start = 0;
		let i = 0;
		for (const t of this.tokens) if (typeof t === "string") {
			if (i + t.length > start) {
				if (t.includes(search, start - i)) return true;
			}
			i += t.length;
		} else i += 1;
		return false;
	}
	test(search) {
		for (const t of this.tokens) if (typeof t === "string") {
			if (search.test(t)) return true;
		}
		return false;
	}
	prepend(c) {
		const ret = this.copy();
		if (ret.tokens.length && typeof ret.tokens[0] === "string") ret.tokens[0] = c + ret.tokens[0];
		else ret.tokens.unshift(c);
		return ret;
	}
	append(c) {
		const ret = this.copy();
		if (ret.tokens.length && typeof ret.tokens[ret.tokens.length - 1] === "string") ret.tokens[ret.tokens.length - 1] += c;
		else ret.tokens.push(c);
		return ret;
	}
	add(other) {
		return new Word([...this.tokens, ...other.tokens]);
	}
	match(regex) {
		for (const t of this.tokens) if (typeof t === "string") {
			const match = t.match(regex);
			if (match) return match;
		}
		return null;
	}
	search(regex) {
		let offset = 0;
		for (const t of this.tokens) if (typeof t === "string") {
			const match = t.search(regex);
			if (match !== -1) return offset + match;
			offset += t.length;
		}
		return -1;
	}
	replace(search, replacement) {
		const ret = [];
		for (const t of this.tokens) if (typeof t === "string") ret.push(t.replace(search, replacement));
		else ret.push(t);
		return new Word(ret);
	}
	split(separator, limit) {
		const ret = [];
		let i = 0;
		let start = 0;
		while (i < this.length) {
			let match = true;
			for (let j = 0; j < separator.length; j++) if (this.get(i + j) !== separator.charAt(j)) {
				match = false;
				break;
			}
			if (match) {
				ret.push(this.slice(start, i));
				i += separator.length;
				start = i;
				if (limit !== void 0 && ret.length === limit - 1) break;
			} else i += 1;
		}
		if (start <= this.length) ret.push(this.slice(start));
		return ret;
	}
	toLowerCase() {
		return new Word(this.tokens.map((t) => typeof t === "string" ? t.toLowerCase() : t));
	}
	toUpperCase() {
		return new Word(this.tokens.map((t) => typeof t === "string" ? t.toUpperCase() : t));
	}
	trimStart() {
		const ret = [];
		let i, t;
		for ([i, t] of this.tokens.entries()) if (typeof t === "string") {
			if (i === 0) t = t.trimStart();
			if (t) ret.push(t);
		} else ret.push(t);
		if (ret.length === 0) return new Word();
		return new Word(ret);
	}
	trimEnd() {
		const ret = [];
		let i, t;
		for ([i, t] of this.tokens.entries()) if (typeof t === "string") {
			if (i === this.tokens.length - 1) t = t.trimEnd();
			if (t) ret.push(t);
		} else ret.push(t);
		if (ret.length === 0) return new Word();
		return new Word(ret);
	}
	trim() {
		const ret = [];
		let i, t;
		for ([i, t] of this.tokens.entries()) if (typeof t === "string") {
			if (i === 0) t = t.trimStart();
			if (i === this.tokens.length - 1) t = t.trimEnd();
			if (t) ret.push(t);
		} else ret.push(t);
		if (ret.length === 0) return new Word();
		return new Word(ret);
	}
	isEmpty() {
		if (this.tokens.length === 0) return true;
		if (this.tokens.length === 1 && typeof this.tokens[0] === "string") return this.tokens[0].length === 0;
		return false;
	}
	toBool() {
		return !this.isEmpty();
	}
	isString() {
		for (const t of this.tokens) if (typeof t !== "string") return false;
		return true;
	}
	firstShellToken() {
		for (const t of this.tokens) if (typeof t !== "string") return t;
		return null;
	}
	startsWith(prefix) {
		if (this.tokens.length === 0) return false;
		if (typeof this.tokens[0] === "string") return this.tokens[0].startsWith(prefix);
		return false;
	}
	endsWith(suffix) {
		if (this.tokens.length === 0) return false;
		const lastToken = this.tokens[this.tokens.length - 1];
		if (typeof lastToken === "string") return lastToken.endsWith(suffix);
		return false;
	}
	toString() {
		return this.tokens.map((t) => typeof t === "string" ? t : t.text).join("");
	}
};
function eq(it, other) {
	if (it === void 0 || it === null || other === void 0 || other === null) return it === other;
	if (typeof other === "string") return it.tokens.length === 1 && typeof it.tokens[0] === "string" && it.tokens[0] === other;
	return it.tokens.length === other.tokens.length && it.tokens.every((itToken, i) => {
		const otherToken = other.tokens[i];
		if (typeof itToken === "string") return itToken === otherToken;
		else if (typeof otherToken !== "string") return itToken.text === otherToken.text;
		return false;
	});
}
function firstShellToken(word) {
	if (typeof word === "string") return null;
	return word.firstShellToken();
}
function mergeWords(...words) {
	const ret = [];
	for (const w of words) if (w instanceof Word) ret.push(...w.tokens);
	else ret.push(w);
	return new Word(ret);
}
function joinWords(words, joinChar) {
	const ret = [];
	for (const w of words) {
		if (ret.length) ret.push(joinChar);
		ret.push(...w.tokens);
	}
	return new Word(ret);
}
// browser-external:fs
var require_browser_external_fs = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = Object.create(new Proxy({}, { get(_, key) {
		if (key !== "__esModule" && key !== "__proto__" && key !== "constructor" && key !== "splice") {
			const path = "fs";
			console.warn(`Module "${path}" has been externalized for browser compatibility. Cannot access "${path}.${key}" in client code. See https://vite.dev/guide/troubleshooting.html#module-externalized-for-browser-compatibility for more details.`);
		}
	} }));
}));
// browser-external:path
var require_browser_external_path = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = Object.create(new Proxy({}, { get(_, key) {
		if (key !== "__esModule" && key !== "__proto__" && key !== "constructor" && key !== "splice") {
			const path = "path";
			console.warn(`Module "${path}" has been externalized for browser compatibility. Cannot access "${path}.${key}" in client code. See https://vite.dev/guide/troubleshooting.html#module-externalized-for-browser-compatibility for more details.`);
		}
	} }));
}));
// node_modules/web-tree-sitter/tree-sitter.js
var require_tree_sitter = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Module = typeof Module != "undefined" ? Module : {};
	var ENVIRONMENT_IS_WEB = typeof window == "object";
	var ENVIRONMENT_IS_WORKER = typeof importScripts == "function";
	var ENVIRONMENT_IS_NODE = typeof process == "object" && typeof process.versions == "object" && typeof process.versions.node == "string";
	var TreeSitter = function() {
		var initPromise;
		var document = typeof window == "object" ? { currentScript: window.document.currentScript } : null;
		class Parser {
			constructor() {
				this.initialize();
			}
			initialize() {
				throw new Error("cannot construct a Parser before calling `init()`");
			}
			static init(moduleOptions) {
				if (initPromise) return initPromise;
				Module = Object.assign({}, Module, moduleOptions);
				return initPromise = new Promise((resolveInitPromise) => {
					var moduleOverrides = Object.assign({}, Module);
					var arguments_ = [];
					var thisProgram = "./this.program";
					var quit_ = (status, toThrow) => {
						throw toThrow;
					};
					var scriptDirectory = "";
					function locateFile(path) {
						if (Module["locateFile"]) return Module["locateFile"](path, scriptDirectory);
						return scriptDirectory + path;
					}
					var readAsync, readBinary;
					if (ENVIRONMENT_IS_NODE) {
						var fs = require_browser_external_fs();
						var nodePath = require_browser_external_path();
						scriptDirectory = __dirname + "/";
						readBinary = (filename) => {
							filename = isFileURI(filename) ? new URL(filename) : nodePath.normalize(filename);
							return fs.readFileSync(filename);
						};
						readAsync = (filename, binary = true) => {
							filename = isFileURI(filename) ? new URL(filename) : nodePath.normalize(filename);
							return new Promise((resolve, reject) => {
								fs.readFile(filename, binary ? void 0 : "utf8", (err, data) => {
									if (err) reject(err);
									else resolve(binary ? data.buffer : data);
								});
							});
						};
						if (!Module["thisProgram"] && process.argv.length > 1) thisProgram = process.argv[1].replace(/\\/g, "/");
						arguments_ = process.argv.slice(2);
						if (typeof module != "undefined") module["exports"] = Module;
						quit_ = (status, toThrow) => {
							process.exitCode = status;
							throw toThrow;
						};
					} else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
						if (ENVIRONMENT_IS_WORKER) scriptDirectory = self.location.href;
						else if (typeof document != "undefined" && document.currentScript) scriptDirectory = document.currentScript.src;
						if (scriptDirectory.startsWith("blob:")) scriptDirectory = "";
						else scriptDirectory = scriptDirectory.substr(0, scriptDirectory.replace(/[?#].*/, "").lastIndexOf("/") + 1);
						if (ENVIRONMENT_IS_WORKER) readBinary = (url) => {
							var xhr = new XMLHttpRequest();
							xhr.open("GET", url, false);
							xhr.responseType = "arraybuffer";
							xhr.send(null);
							return new Uint8Array(xhr.response);
						};
						readAsync = (url) => {
							if (isFileURI(url)) return new Promise((reject, resolve) => {
								var xhr = new XMLHttpRequest();
								xhr.open("GET", url, true);
								xhr.responseType = "arraybuffer";
								xhr.onload = () => {
									if (xhr.status == 200 || xhr.status == 0 && xhr.response) resolve(xhr.response);
									reject(xhr.status);
								};
								xhr.onerror = reject;
								xhr.send(null);
							});
							return fetch(url, { credentials: "same-origin" }).then((response) => {
								if (response.ok) return response.arrayBuffer();
								return Promise.reject(/* @__PURE__ */ new Error(response.status + " : " + response.url));
							});
						};
					}
					var out = Module["print"] || console.log.bind(console);
					var err = Module["printErr"] || console.error.bind(console);
					Object.assign(Module, moduleOverrides);
					moduleOverrides = null;
					if (Module["arguments"]) arguments_ = Module["arguments"];
					if (Module["thisProgram"]) thisProgram = Module["thisProgram"];
					if (Module["quit"]) quit_ = Module["quit"];
					var dynamicLibraries = Module["dynamicLibraries"] || [];
					var wasmBinary;
					if (Module["wasmBinary"]) wasmBinary = Module["wasmBinary"];
					var wasmMemory;
					var ABORT = false;
					var EXITSTATUS;
					var HEAP8, HEAPU8, HEAP16, HEAPU16, HEAP32, HEAPU32, HEAPF32, HEAPF64;
					var HEAP_DATA_VIEW;
					function updateMemoryViews() {
						var b = wasmMemory.buffer;
						Module["HEAP_DATA_VIEW"] = HEAP_DATA_VIEW = new DataView(b);
						Module["HEAP8"] = HEAP8 = new Int8Array(b);
						Module["HEAP16"] = HEAP16 = new Int16Array(b);
						Module["HEAPU8"] = HEAPU8 = new Uint8Array(b);
						Module["HEAPU16"] = HEAPU16 = new Uint16Array(b);
						Module["HEAP32"] = HEAP32 = new Int32Array(b);
						Module["HEAPU32"] = HEAPU32 = new Uint32Array(b);
						Module["HEAPF32"] = HEAPF32 = new Float32Array(b);
						Module["HEAPF64"] = HEAPF64 = new Float64Array(b);
					}
					if (Module["wasmMemory"]) wasmMemory = Module["wasmMemory"];
					else {
						var INITIAL_MEMORY = Module["INITIAL_MEMORY"] || 33554432;
						wasmMemory = new WebAssembly.Memory({
							"initial": INITIAL_MEMORY / 65536,
							"maximum": 32768
						});
					}
					updateMemoryViews();
					var __ATPRERUN__ = [];
					var __ATINIT__ = [];
					var __ATMAIN__ = [];
					var __ATPOSTRUN__ = [];
					var __RELOC_FUNCS__ = [];
					var runtimeInitialized = false;
					function preRun() {
						if (Module["preRun"]) {
							if (typeof Module["preRun"] == "function") Module["preRun"] = [Module["preRun"]];
							while (Module["preRun"].length) addOnPreRun(Module["preRun"].shift());
						}
						callRuntimeCallbacks(__ATPRERUN__);
					}
					function initRuntime() {
						runtimeInitialized = true;
						callRuntimeCallbacks(__RELOC_FUNCS__);
						callRuntimeCallbacks(__ATINIT__);
					}
					function preMain() {
						callRuntimeCallbacks(__ATMAIN__);
					}
					function postRun() {
						if (Module["postRun"]) {
							if (typeof Module["postRun"] == "function") Module["postRun"] = [Module["postRun"]];
							while (Module["postRun"].length) addOnPostRun(Module["postRun"].shift());
						}
						callRuntimeCallbacks(__ATPOSTRUN__);
					}
					function addOnPreRun(cb) {
						__ATPRERUN__.unshift(cb);
					}
					function addOnInit(cb) {
						__ATINIT__.unshift(cb);
					}
					function addOnPostRun(cb) {
						__ATPOSTRUN__.unshift(cb);
					}
					var runDependencies = 0;
					var runDependencyWatcher = null;
					var dependenciesFulfilled = null;
					function getUniqueRunDependency(id) {
						return id;
					}
					function addRunDependency(id) {
						runDependencies++;
						Module["monitorRunDependencies"]?.(runDependencies);
					}
					function removeRunDependency(id) {
						runDependencies--;
						Module["monitorRunDependencies"]?.(runDependencies);
						if (runDependencies == 0) {
							if (runDependencyWatcher !== null) {
								clearInterval(runDependencyWatcher);
								runDependencyWatcher = null;
							}
							if (dependenciesFulfilled) {
								var callback = dependenciesFulfilled;
								dependenciesFulfilled = null;
								callback();
							}
						}
					}
					/** @param {string|number=} what */ function abort(what) {
						Module["onAbort"]?.(what);
						what = "Aborted(" + what + ")";
						err(what);
						ABORT = true;
						EXITSTATUS = 1;
						what += ". Build with -sASSERTIONS for more info.";
						throw new WebAssembly.RuntimeError(what);
					}
					var dataURIPrefix = "data:application/octet-stream;base64,";
					/**
					* Indicates whether filename is a base64 data URI.
					* @noinline
					*/ var isDataURI = (filename) => filename.startsWith(dataURIPrefix);
					/**
					* Indicates whether filename is delivered via file protocol (as opposed to http/https)
					* @noinline
					*/ var isFileURI = (filename) => filename.startsWith("file://");
					function findWasmBinary() {
						var f = "tree-sitter.wasm";
						if (!isDataURI(f)) return locateFile(f);
						return f;
					}
					var wasmBinaryFile;
					function getBinarySync(file) {
						if (file == wasmBinaryFile && wasmBinary) return new Uint8Array(wasmBinary);
						if (readBinary) return readBinary(file);
						throw "both async and sync fetching of the wasm failed";
					}
					function getBinaryPromise(binaryFile) {
						if (!wasmBinary) return readAsync(binaryFile).then((response) => new Uint8Array(response), () => getBinarySync(binaryFile));
						return Promise.resolve().then(() => getBinarySync(binaryFile));
					}
					function instantiateArrayBuffer(binaryFile, imports, receiver) {
						return getBinaryPromise(binaryFile).then((binary) => WebAssembly.instantiate(binary, imports)).then(receiver, (reason) => {
							err(`failed to asynchronously prepare wasm: ${reason}`);
							abort(reason);
						});
					}
					function instantiateAsync(binary, binaryFile, imports, callback) {
						if (!binary && typeof WebAssembly.instantiateStreaming == "function" && !isDataURI(binaryFile) && !isFileURI(binaryFile) && !ENVIRONMENT_IS_NODE && typeof fetch == "function") return fetch(binaryFile, { credentials: "same-origin" }).then((response) => {
							return WebAssembly.instantiateStreaming(response, imports).then(callback, function(reason) {
								err(`wasm streaming compile failed: ${reason}`);
								err("falling back to ArrayBuffer instantiation");
								return instantiateArrayBuffer(binaryFile, imports, callback);
							});
						});
						return instantiateArrayBuffer(binaryFile, imports, callback);
					}
					function getWasmImports() {
						return {
							"env": wasmImports,
							"wasi_snapshot_preview1": wasmImports,
							"GOT.mem": new Proxy(wasmImports, GOTHandler),
							"GOT.func": new Proxy(wasmImports, GOTHandler)
						};
					}
					function createWasm() {
						var info = getWasmImports();
						/** @param {WebAssembly.Module=} module*/ function receiveInstance(instance, module) {
							wasmExports = instance.exports;
							wasmExports = relocateExports(wasmExports, 1024);
							var metadata = getDylinkMetadata(module);
							if (metadata.neededDynlibs) dynamicLibraries = metadata.neededDynlibs.concat(dynamicLibraries);
							mergeLibSymbols(wasmExports, "main");
							LDSO.init();
							loadDylibs();
							addOnInit(wasmExports["__wasm_call_ctors"]);
							__RELOC_FUNCS__.push(wasmExports["__wasm_apply_data_relocs"]);
							removeRunDependency("wasm-instantiate");
							return wasmExports;
						}
						addRunDependency("wasm-instantiate");
						function receiveInstantiationResult(result) {
							receiveInstance(result["instance"], result["module"]);
						}
						if (Module["instantiateWasm"]) try {
							return Module["instantiateWasm"](info, receiveInstance);
						} catch (e) {
							err(`Module.instantiateWasm callback failed with error: ${e}`);
							return false;
						}
						if (!wasmBinaryFile) wasmBinaryFile = findWasmBinary();
						instantiateAsync(wasmBinary, wasmBinaryFile, info, receiveInstantiationResult);
						return {};
					}
					var ASM_CONSTS = {};
					/** @constructor */ function ExitStatus(status) {
						this.name = "ExitStatus";
						this.message = `Program terminated with exit(${status})`;
						this.status = status;
					}
					var GOT = {};
					var currentModuleWeakSymbols = /* @__PURE__ */ new Set([]);
					var GOTHandler = { get(obj, symName) {
						var rtn = GOT[symName];
						if (!rtn) rtn = GOT[symName] = new WebAssembly.Global({
							"value": "i32",
							"mutable": true
						});
						if (!currentModuleWeakSymbols.has(symName)) rtn.required = true;
						return rtn;
					} };
					var LE_HEAP_LOAD_F32 = (byteOffset) => HEAP_DATA_VIEW.getFloat32(byteOffset, true);
					var LE_HEAP_LOAD_F64 = (byteOffset) => HEAP_DATA_VIEW.getFloat64(byteOffset, true);
					var LE_HEAP_LOAD_I16 = (byteOffset) => HEAP_DATA_VIEW.getInt16(byteOffset, true);
					var LE_HEAP_LOAD_I32 = (byteOffset) => HEAP_DATA_VIEW.getInt32(byteOffset, true);
					var LE_HEAP_LOAD_U32 = (byteOffset) => HEAP_DATA_VIEW.getUint32(byteOffset, true);
					var LE_HEAP_STORE_F32 = (byteOffset, value) => HEAP_DATA_VIEW.setFloat32(byteOffset, value, true);
					var LE_HEAP_STORE_F64 = (byteOffset, value) => HEAP_DATA_VIEW.setFloat64(byteOffset, value, true);
					var LE_HEAP_STORE_I16 = (byteOffset, value) => HEAP_DATA_VIEW.setInt16(byteOffset, value, true);
					var LE_HEAP_STORE_I32 = (byteOffset, value) => HEAP_DATA_VIEW.setInt32(byteOffset, value, true);
					var LE_HEAP_STORE_U32 = (byteOffset, value) => HEAP_DATA_VIEW.setUint32(byteOffset, value, true);
					var callRuntimeCallbacks = (callbacks) => {
						while (callbacks.length > 0) callbacks.shift()(Module);
					};
					var UTF8Decoder = typeof TextDecoder != "undefined" ? new TextDecoder() : void 0;
					/**
					* Given a pointer 'idx' to a null-terminated UTF8-encoded string in the given
					* array that contains uint8 values, returns a copy of that string as a
					* Javascript String object.
					* heapOrArray is either a regular array, or a JavaScript typed array view.
					* @param {number} idx
					* @param {number=} maxBytesToRead
					* @return {string}
					*/ var UTF8ArrayToString = (heapOrArray, idx, maxBytesToRead) => {
						var endIdx = idx + maxBytesToRead;
						var endPtr = idx;
						while (heapOrArray[endPtr] && !(endPtr >= endIdx)) ++endPtr;
						if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) return UTF8Decoder.decode(heapOrArray.subarray(idx, endPtr));
						var str = "";
						while (idx < endPtr) {
							var u0 = heapOrArray[idx++];
							if (!(u0 & 128)) {
								str += String.fromCharCode(u0);
								continue;
							}
							var u1 = heapOrArray[idx++] & 63;
							if ((u0 & 224) == 192) {
								str += String.fromCharCode((u0 & 31) << 6 | u1);
								continue;
							}
							var u2 = heapOrArray[idx++] & 63;
							if ((u0 & 240) == 224) u0 = (u0 & 15) << 12 | u1 << 6 | u2;
							else u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
							if (u0 < 65536) str += String.fromCharCode(u0);
							else {
								var ch = u0 - 65536;
								str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
							}
						}
						return str;
					};
					var getDylinkMetadata = (binary) => {
						var offset = 0;
						var end = 0;
						function getU8() {
							return binary[offset++];
						}
						function getLEB() {
							var ret = 0;
							var mul = 1;
							while (1) {
								var byte = binary[offset++];
								ret += (byte & 127) * mul;
								mul *= 128;
								if (!(byte & 128)) break;
							}
							return ret;
						}
						function getString() {
							var len = getLEB();
							offset += len;
							return UTF8ArrayToString(binary, offset - len, len);
						}
						/** @param {string=} message */ function failIf(condition, message) {
							if (condition) throw new Error(message);
						}
						var name = "dylink.0";
						if (binary instanceof WebAssembly.Module) {
							var dylinkSection = WebAssembly.Module.customSections(binary, name);
							if (dylinkSection.length === 0) {
								name = "dylink";
								dylinkSection = WebAssembly.Module.customSections(binary, name);
							}
							failIf(dylinkSection.length === 0, "need dylink section");
							binary = new Uint8Array(dylinkSection[0]);
							end = binary.length;
						} else {
							var int32View = new Uint32Array(new Uint8Array(binary.subarray(0, 24)).buffer);
							failIf(!(int32View[0] == 0x6d736100 || int32View[0] == 6386541), "need to see wasm magic number");
							failIf(binary[8] !== 0, "need the dylink section to be first");
							offset = 9;
							var section_size = getLEB();
							end = offset + section_size;
							name = getString();
						}
						var customSection = {
							neededDynlibs: [],
							tlsExports: /* @__PURE__ */ new Set(),
							weakImports: /* @__PURE__ */ new Set()
						};
						if (name == "dylink") {
							customSection.memorySize = getLEB();
							customSection.memoryAlign = getLEB();
							customSection.tableSize = getLEB();
							customSection.tableAlign = getLEB();
							var neededDynlibsCount = getLEB();
							for (var i = 0; i < neededDynlibsCount; ++i) {
								var libname = getString();
								customSection.neededDynlibs.push(libname);
							}
						} else {
							failIf(name !== "dylink.0");
							var WASM_DYLINK_MEM_INFO = 1;
							var WASM_DYLINK_NEEDED = 2;
							var WASM_DYLINK_EXPORT_INFO = 3;
							var WASM_DYLINK_IMPORT_INFO = 4;
							var WASM_SYMBOL_TLS = 256;
							var WASM_SYMBOL_BINDING_MASK = 3;
							var WASM_SYMBOL_BINDING_WEAK = 1;
							while (offset < end) {
								var subsectionType = getU8();
								var subsectionSize = getLEB();
								if (subsectionType === WASM_DYLINK_MEM_INFO) {
									customSection.memorySize = getLEB();
									customSection.memoryAlign = getLEB();
									customSection.tableSize = getLEB();
									customSection.tableAlign = getLEB();
								} else if (subsectionType === WASM_DYLINK_NEEDED) {
									var neededDynlibsCount = getLEB();
									for (var i = 0; i < neededDynlibsCount; ++i) {
										libname = getString();
										customSection.neededDynlibs.push(libname);
									}
								} else if (subsectionType === WASM_DYLINK_EXPORT_INFO) {
									var count = getLEB();
									while (count--) {
										var symname = getString();
										var flags = getLEB();
										if (flags & WASM_SYMBOL_TLS) customSection.tlsExports.add(symname);
									}
								} else if (subsectionType === WASM_DYLINK_IMPORT_INFO) {
									var count = getLEB();
									while (count--) {
										var modname = getString();
										var symname = getString();
										var flags = getLEB();
										if ((flags & WASM_SYMBOL_BINDING_MASK) == WASM_SYMBOL_BINDING_WEAK) customSection.weakImports.add(symname);
									}
								} else offset += subsectionSize;
							}
						}
						return customSection;
					};
					/**
					* @param {number} ptr
					* @param {string} type
					*/ function getValue(ptr, type = "i8") {
						if (type.endsWith("*")) type = "*";
						switch (type) {
							case "i1": return HEAP8[ptr];
							case "i8": return HEAP8[ptr];
							case "i16": return LE_HEAP_LOAD_I16((ptr >> 1) * 2);
							case "i32": return LE_HEAP_LOAD_I32((ptr >> 2) * 4);
							case "i64": abort("to do getValue(i64) use WASM_BIGINT");
							case "float": return LE_HEAP_LOAD_F32((ptr >> 2) * 4);
							case "double": return LE_HEAP_LOAD_F64((ptr >> 3) * 8);
							case "*": return LE_HEAP_LOAD_U32((ptr >> 2) * 4);
							default: abort(`invalid type for getValue: ${type}`);
						}
					}
					var newDSO = (name, handle, syms) => {
						var dso = {
							refcount: 1e400,
							name,
							exports: syms,
							global: true
						};
						LDSO.loadedLibsByName[name] = dso;
						if (handle != void 0) LDSO.loadedLibsByHandle[handle] = dso;
						return dso;
					};
					var LDSO = {
						loadedLibsByName: {},
						loadedLibsByHandle: {},
						init() {
							newDSO("__main__", 0, wasmImports);
						}
					};
					var ___heap_base = 78112;
					var zeroMemory = (address, size) => {
						HEAPU8.fill(0, address, address + size);
						return address;
					};
					var alignMemory = (size, alignment) => Math.ceil(size / alignment) * alignment;
					var getMemory = (size) => {
						if (runtimeInitialized) return zeroMemory(_malloc(size), size);
						var ret = ___heap_base;
						var end = ret + alignMemory(size, 16);
						___heap_base = end;
						GOT["__heap_base"].value = end;
						return ret;
					};
					var isInternalSym = (symName) => [
						"__cpp_exception",
						"__c_longjmp",
						"__wasm_apply_data_relocs",
						"__dso_handle",
						"__tls_size",
						"__tls_align",
						"__set_stack_limits",
						"_emscripten_tls_init",
						"__wasm_init_tls",
						"__wasm_call_ctors",
						"__start_em_asm",
						"__stop_em_asm",
						"__start_em_js",
						"__stop_em_js"
					].includes(symName) || symName.startsWith("__em_js__");
					var uleb128Encode = (n, target) => {
						if (n < 128) target.push(n);
						else target.push(n % 128 | 128, n >> 7);
					};
					var sigToWasmTypes = (sig) => {
						var typeNames = {
							"i": "i32",
							"j": "i64",
							"f": "f32",
							"d": "f64",
							"e": "externref",
							"p": "i32"
						};
						var type = {
							parameters: [],
							results: sig[0] == "v" ? [] : [typeNames[sig[0]]]
						};
						for (var i = 1; i < sig.length; ++i) type.parameters.push(typeNames[sig[i]]);
						return type;
					};
					var generateFuncType = (sig, target) => {
						var sigRet = sig.slice(0, 1);
						var sigParam = sig.slice(1);
						var typeCodes = {
							"i": 127,
							"p": 127,
							"j": 126,
							"f": 125,
							"d": 124,
							"e": 111
						};
						target.push(96);
						uleb128Encode(sigParam.length, target);
						for (var i = 0; i < sigParam.length; ++i) target.push(typeCodes[sigParam[i]]);
						if (sigRet == "v") target.push(0);
						else target.push(1, typeCodes[sigRet]);
					};
					var convertJsFunctionToWasm = (func, sig) => {
						if (typeof WebAssembly.Function == "function") return new WebAssembly.Function(sigToWasmTypes(sig), func);
						var typeSectionBody = [1];
						generateFuncType(sig, typeSectionBody);
						var bytes = [
							0,
							97,
							115,
							109,
							1,
							0,
							0,
							0,
							1
						];
						uleb128Encode(typeSectionBody.length, bytes);
						bytes.push(...typeSectionBody);
						bytes.push(2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0);
						var module = new WebAssembly.Module(new Uint8Array(bytes));
						return new WebAssembly.Instance(module, { "e": { "f": func } }).exports["f"];
					};
					var wasmTableMirror = [];
					/** @type {WebAssembly.Table} */ var wasmTable = new WebAssembly.Table({
						"initial": 28,
						"element": "anyfunc"
					});
					var getWasmTableEntry = (funcPtr) => {
						var func = wasmTableMirror[funcPtr];
						if (!func) {
							if (funcPtr >= wasmTableMirror.length) wasmTableMirror.length = funcPtr + 1;
							wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
						}
						return func;
					};
					var updateTableMap = (offset, count) => {
						if (functionsInTableMap) for (var i = offset; i < offset + count; i++) {
							var item = getWasmTableEntry(i);
							if (item) functionsInTableMap.set(item, i);
						}
					};
					var functionsInTableMap;
					var getFunctionAddress = (func) => {
						if (!functionsInTableMap) {
							functionsInTableMap = /* @__PURE__ */ new WeakMap();
							updateTableMap(0, wasmTable.length);
						}
						return functionsInTableMap.get(func) || 0;
					};
					var freeTableIndexes = [];
					var getEmptyTableSlot = () => {
						if (freeTableIndexes.length) return freeTableIndexes.pop();
						try {
							wasmTable.grow(1);
						} catch (err) {
							if (!(err instanceof RangeError)) throw err;
							throw "Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.";
						}
						return wasmTable.length - 1;
					};
					var setWasmTableEntry = (idx, func) => {
						wasmTable.set(idx, func);
						wasmTableMirror[idx] = wasmTable.get(idx);
					};
					/** @param {string=} sig */ var addFunction = (func, sig) => {
						var rtn = getFunctionAddress(func);
						if (rtn) return rtn;
						var ret = getEmptyTableSlot();
						try {
							setWasmTableEntry(ret, func);
						} catch (err) {
							if (!(err instanceof TypeError)) throw err;
							setWasmTableEntry(ret, convertJsFunctionToWasm(func, sig));
						}
						functionsInTableMap.set(func, ret);
						return ret;
					};
					var updateGOT = (exports, replace) => {
						for (var symName in exports) {
							if (isInternalSym(symName)) continue;
							var value = exports[symName];
							if (symName.startsWith("orig$")) {
								symName = symName.split("$")[1];
								replace = true;
							}
							GOT[symName] ||= new WebAssembly.Global({
								"value": "i32",
								"mutable": true
							});
							if (replace || GOT[symName].value == 0) {
								if (typeof value == "function") GOT[symName].value = addFunction(value);
								else if (typeof value == "number") GOT[symName].value = value;
								else err(`unhandled export type for '${symName}': ${typeof value}`);
							}
						}
					};
					/** @param {boolean=} replace */ var relocateExports = (exports, memoryBase, replace) => {
						var relocated = {};
						for (var e in exports) {
							var value = exports[e];
							if (typeof value == "object") value = value.value;
							if (typeof value == "number") value += memoryBase;
							relocated[e] = value;
						}
						updateGOT(relocated, replace);
						return relocated;
					};
					var isSymbolDefined = (symName) => {
						var existing = wasmImports[symName];
						if (!existing || existing.stub) return false;
						return true;
					};
					var dynCallLegacy = (sig, ptr, args) => {
						sig = sig.replace(/p/g, "i");
						return (0, Module["dynCall_" + sig])(ptr, ...args);
					};
					var dynCall = (sig, ptr, args = []) => {
						if (sig.includes("j")) return dynCallLegacy(sig, ptr, args);
						return getWasmTableEntry(ptr)(...args);
					};
					var stackSave = () => _emscripten_stack_get_current();
					var stackRestore = (val) => __emscripten_stack_restore(val);
					var createInvokeFunction = (sig) => (ptr, ...args) => {
						var sp = stackSave();
						try {
							return dynCall(sig, ptr, args);
						} catch (e) {
							stackRestore(sp);
							if (e !== e + 0) throw e;
							_setThrew(1, 0);
						}
					};
					var resolveGlobalSymbol = (symName, direct = false) => {
						var sym;
						if (direct && "orig$" + symName in wasmImports) symName = "orig$" + symName;
						if (isSymbolDefined(symName)) sym = wasmImports[symName];
						else if (symName.startsWith("invoke_")) sym = wasmImports[symName] = createInvokeFunction(symName.split("_")[1]);
						return {
							sym,
							name: symName
						};
					};
					/**
					* Given a pointer 'ptr' to a null-terminated UTF8-encoded string in the
					* emscripten HEAP, returns a copy of that string as a Javascript String object.
					*
					* @param {number} ptr
					* @param {number=} maxBytesToRead - An optional length that specifies the
					*   maximum number of bytes to read. You can omit this parameter to scan the
					*   string until the first 0 byte. If maxBytesToRead is passed, and the string
					*   at [ptr, ptr+maxBytesToReadr[ contains a null byte in the middle, then the
					*   string will cut short at that byte index (i.e. maxBytesToRead will not
					*   produce a string of exact length [ptr, ptr+maxBytesToRead[) N.B. mixing
					*   frequent uses of UTF8ToString() with and without maxBytesToRead may throw
					*   JS JIT optimizations off, so it is worth to consider consistently using one
					* @return {string}
					*/ var UTF8ToString = (ptr, maxBytesToRead) => ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead) : "";
					/**
					* @param {string=} libName
					* @param {Object=} localScope
					* @param {number=} handle
					*/ var loadWebAssemblyModule = (binary, flags, libName, localScope, handle) => {
						var metadata = getDylinkMetadata(binary);
						currentModuleWeakSymbols = metadata.weakImports;
						function loadModule() {
							var firstLoad = !handle || !HEAP8[handle + 8];
							if (firstLoad) {
								var memAlign = Math.pow(2, metadata.memoryAlign);
								var memoryBase = metadata.memorySize ? alignMemory(getMemory(metadata.memorySize + memAlign), memAlign) : 0;
								var tableBase = metadata.tableSize ? wasmTable.length : 0;
								if (handle) {
									HEAP8[handle + 8] = 1;
									LE_HEAP_STORE_U32((handle + 12 >> 2) * 4, memoryBase);
									LE_HEAP_STORE_I32((handle + 16 >> 2) * 4, metadata.memorySize);
									LE_HEAP_STORE_U32((handle + 20 >> 2) * 4, tableBase);
									LE_HEAP_STORE_I32((handle + 24 >> 2) * 4, metadata.tableSize);
								}
							} else {
								memoryBase = LE_HEAP_LOAD_U32((handle + 12 >> 2) * 4);
								tableBase = LE_HEAP_LOAD_U32((handle + 20 >> 2) * 4);
							}
							var tableGrowthNeeded = tableBase + metadata.tableSize - wasmTable.length;
							if (tableGrowthNeeded > 0) wasmTable.grow(tableGrowthNeeded);
							var moduleExports;
							function resolveSymbol(sym) {
								var resolved = resolveGlobalSymbol(sym).sym;
								if (!resolved && localScope) resolved = localScope[sym];
								if (!resolved) resolved = moduleExports[sym];
								return resolved;
							}
							var proxyHandler = { get(stubs, prop) {
								switch (prop) {
									case "__memory_base": return memoryBase;
									case "__table_base": return tableBase;
								}
								if (prop in wasmImports && !wasmImports[prop].stub) return wasmImports[prop];
								if (!(prop in stubs)) {
									var resolved;
									stubs[prop] = (...args) => {
										resolved ||= resolveSymbol(prop);
										return resolved(...args);
									};
								}
								return stubs[prop];
							} };
							var proxy = new Proxy({}, proxyHandler);
							var info = {
								"GOT.mem": new Proxy({}, GOTHandler),
								"GOT.func": new Proxy({}, GOTHandler),
								"env": proxy,
								"wasi_snapshot_preview1": proxy
							};
							function postInstantiation(module, instance) {
								updateTableMap(tableBase, metadata.tableSize);
								moduleExports = relocateExports(instance.exports, memoryBase);
								if (!flags.allowUndefined) reportUndefinedSymbols();
								function addEmAsm(addr, body) {
									var args = [];
									var arity = 0;
									for (; arity < 16; arity++) if (body.indexOf("$" + arity) != -1) args.push("$" + arity);
									else break;
									args = args.join(",");
									var func = `(${args}) => { ${body} };`;
									ASM_CONSTS[start] = eval(func);
								}
								if ("__start_em_asm" in moduleExports) {
									var start = moduleExports["__start_em_asm"];
									var stop = moduleExports["__stop_em_asm"];
									while (start < stop) {
										var jsString = UTF8ToString(start);
										addEmAsm(start, jsString);
										start = HEAPU8.indexOf(0, start) + 1;
									}
								}
								function addEmJs(name, cSig, body) {
									var jsArgs = [];
									cSig = cSig.slice(1, -1);
									if (cSig != "void") {
										cSig = cSig.split(",");
										for (var i in cSig) {
											var jsArg = cSig[i].split(" ").pop();
											jsArgs.push(jsArg.replace("*", ""));
										}
									}
									var func = `(${jsArgs}) => ${body};`;
									moduleExports[name] = eval(func);
								}
								for (var name in moduleExports) if (name.startsWith("__em_js__")) {
									var start = moduleExports[name];
									var jsString = UTF8ToString(start);
									var parts = jsString.split("<::>");
									addEmJs(name.replace("__em_js__", ""), parts[0], parts[1]);
									delete moduleExports[name];
								}
								var applyRelocs = moduleExports["__wasm_apply_data_relocs"];
								if (applyRelocs) {
									if (runtimeInitialized) applyRelocs();
									else __RELOC_FUNCS__.push(applyRelocs);
								}
								var init = moduleExports["__wasm_call_ctors"];
								if (init) {
									if (runtimeInitialized) init();
									else __ATINIT__.push(init);
								}
								return moduleExports;
							}
							if (flags.loadAsync) {
								if (binary instanceof WebAssembly.Module) {
									var instance = new WebAssembly.Instance(binary, info);
									return Promise.resolve(postInstantiation(binary, instance));
								}
								return WebAssembly.instantiate(binary, info).then((result) => postInstantiation(result.module, result.instance));
							}
							var module = binary instanceof WebAssembly.Module ? binary : new WebAssembly.Module(binary);
							var instance = new WebAssembly.Instance(module, info);
							return postInstantiation(module, instance);
						}
						if (flags.loadAsync) return metadata.neededDynlibs.reduce((chain, dynNeeded) => chain.then(() => loadDynamicLibrary(dynNeeded, flags, localScope)), Promise.resolve()).then(loadModule);
						metadata.neededDynlibs.forEach((needed) => loadDynamicLibrary(needed, flags, localScope));
						return loadModule();
					};
					var mergeLibSymbols = (exports, libName) => {
						for (var [sym, exp] of Object.entries(exports)) {
							const setImport = (target) => {
								if (!isSymbolDefined(target)) wasmImports[target] = exp;
							};
							setImport(sym);
							const main_alias = "__main_argc_argv";
							if (sym == "main") setImport(main_alias);
							if (sym == main_alias) setImport("main");
							if (sym.startsWith("dynCall_") && !Module.hasOwnProperty(sym)) Module[sym] = exp;
						}
					};
					/** @param {boolean=} noRunDep */ var asyncLoad = (url, onload, onerror, noRunDep) => {
						var dep = !noRunDep ? getUniqueRunDependency(`al ${url}`) : "";
						readAsync(url).then((arrayBuffer) => {
							onload(new Uint8Array(arrayBuffer));
							if (dep) removeRunDependency(dep);
						}, (err) => {
							if (onerror) onerror();
							else throw `Loading data file "${url}" failed.`;
						});
						if (dep) addRunDependency(dep);
					};
					/**
					* @param {number=} handle
					* @param {Object=} localScope
					*/ function loadDynamicLibrary(libName, flags = {
						global: true,
						nodelete: true
					}, localScope, handle) {
						var dso = LDSO.loadedLibsByName[libName];
						if (dso) {
							if (!flags.global) {
								if (localScope) Object.assign(localScope, dso.exports);
							} else if (!dso.global) {
								dso.global = true;
								mergeLibSymbols(dso.exports, libName);
							}
							if (flags.nodelete && dso.refcount !== 1e400) dso.refcount = 1e400;
							dso.refcount++;
							if (handle) LDSO.loadedLibsByHandle[handle] = dso;
							return flags.loadAsync ? Promise.resolve(true) : true;
						}
						dso = newDSO(libName, handle, "loading");
						dso.refcount = flags.nodelete ? 1e400 : 1;
						dso.global = flags.global;
						function loadLibData() {
							if (handle) {
								var data = LE_HEAP_LOAD_U32((handle + 28 >> 2) * 4);
								var dataSize = LE_HEAP_LOAD_U32((handle + 32 >> 2) * 4);
								if (data && dataSize) {
									var libData = HEAP8.slice(data, data + dataSize);
									return flags.loadAsync ? Promise.resolve(libData) : libData;
								}
							}
							var libFile = locateFile(libName);
							if (flags.loadAsync) return new Promise(function(resolve, reject) {
								asyncLoad(libFile, resolve, reject);
							});
							if (!readBinary) throw new Error(`${libFile}: file not found, and synchronous loading of external files is not available`);
							return readBinary(libFile);
						}
						function getExports() {
							if (flags.loadAsync) return loadLibData().then((libData) => loadWebAssemblyModule(libData, flags, libName, localScope, handle));
							return loadWebAssemblyModule(loadLibData(), flags, libName, localScope, handle);
						}
						function moduleLoaded(exports) {
							if (dso.global) mergeLibSymbols(exports, libName);
							else if (localScope) Object.assign(localScope, exports);
							dso.exports = exports;
						}
						if (flags.loadAsync) return getExports().then((exports) => {
							moduleLoaded(exports);
							return true;
						});
						moduleLoaded(getExports());
						return true;
					}
					var reportUndefinedSymbols = () => {
						for (var [symName, entry] of Object.entries(GOT)) if (entry.value == 0) {
							var value = resolveGlobalSymbol(symName, true).sym;
							if (!value && !entry.required) continue;
							if (typeof value == "function")
 /** @suppress {checkTypes} */ entry.value = addFunction(value, value.sig);
							else if (typeof value == "number") entry.value = value;
							else throw new Error(`bad export type for '${symName}': ${typeof value}`);
						}
					};
					var loadDylibs = () => {
						if (!dynamicLibraries.length) {
							reportUndefinedSymbols();
							return;
						}
						addRunDependency("loadDylibs");
						dynamicLibraries.reduce((chain, lib) => chain.then(() => loadDynamicLibrary(lib, {
							loadAsync: true,
							global: true,
							nodelete: true,
							allowUndefined: true
						})), Promise.resolve()).then(() => {
							reportUndefinedSymbols();
							removeRunDependency("loadDylibs");
						});
					};
					var noExitRuntime = Module["noExitRuntime"] || true;
					/**
					* @param {number} ptr
					* @param {number} value
					* @param {string} type
					*/ function setValue(ptr, value, type = "i8") {
						if (type.endsWith("*")) type = "*";
						switch (type) {
							case "i1":
								HEAP8[ptr] = value;
								break;
							case "i8":
								HEAP8[ptr] = value;
								break;
							case "i16":
								LE_HEAP_STORE_I16((ptr >> 1) * 2, value);
								break;
							case "i32":
								LE_HEAP_STORE_I32((ptr >> 2) * 4, value);
								break;
							case "i64": abort("to do setValue(i64) use WASM_BIGINT");
							case "float":
								LE_HEAP_STORE_F32((ptr >> 2) * 4, value);
								break;
							case "double":
								LE_HEAP_STORE_F64((ptr >> 3) * 8, value);
								break;
							case "*":
								LE_HEAP_STORE_U32((ptr >> 2) * 4, value);
								break;
							default: abort(`invalid type for setValue: ${type}`);
						}
					}
					var ___memory_base = new WebAssembly.Global({
						"value": "i32",
						"mutable": false
					}, 1024);
					var ___stack_pointer = new WebAssembly.Global({
						"value": "i32",
						"mutable": true
					}, 78112);
					var ___table_base = new WebAssembly.Global({
						"value": "i32",
						"mutable": false
					}, 1);
					var __abort_js = () => {
						abort("");
					};
					__abort_js.sig = "v";
					var nowIsMonotonic = 1;
					var __emscripten_get_now_is_monotonic = () => nowIsMonotonic;
					__emscripten_get_now_is_monotonic.sig = "i";
					var __emscripten_memcpy_js = (dest, src, num) => HEAPU8.copyWithin(dest, src, src + num);
					__emscripten_memcpy_js.sig = "vppp";
					var _emscripten_date_now = () => Date.now();
					_emscripten_date_now.sig = "d";
					var _emscripten_get_now = () => performance.now();
					_emscripten_get_now.sig = "d";
					var getHeapMax = () => 0x80000000;
					var growMemory = (size) => {
						var pages = (size - wasmMemory.buffer.byteLength + 65535) / 65536;
						try {
							wasmMemory.grow(pages);
							updateMemoryViews();
							return 1;
						} catch (e) {}
					};
					var _emscripten_resize_heap = (requestedSize) => {
						var oldSize = HEAPU8.length;
						requestedSize >>>= 0;
						var maxHeapSize = getHeapMax();
						if (requestedSize > maxHeapSize) return false;
						var alignUp = (x, multiple) => x + (multiple - x % multiple) % multiple;
						for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
							var overGrownHeapSize = oldSize * (1 + .2 / cutDown);
							overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 0x6000000);
							if (growMemory(Math.min(maxHeapSize, alignUp(Math.max(requestedSize, overGrownHeapSize), 65536)))) return true;
						}
						return false;
					};
					_emscripten_resize_heap.sig = "ip";
					var _fd_close = (fd) => 52;
					_fd_close.sig = "ii";
					var convertI32PairToI53Checked = (lo, hi) => hi + 2097152 >>> 0 < 4194305 - !!lo ? (lo >>> 0) + hi * 4294967296 : NaN;
					function _fd_seek(fd, offset_low, offset_high, whence, newOffset) {
						var offset = convertI32PairToI53Checked(offset_low, offset_high);
						return 70;
					}
					_fd_seek.sig = "iiiiip";
					var printCharBuffers = [
						null,
						[],
						[]
					];
					var printChar = (stream, curr) => {
						var buffer = printCharBuffers[stream];
						if (curr === 0 || curr === 10) {
							(stream === 1 ? out : err)(UTF8ArrayToString(buffer, 0));
							buffer.length = 0;
						} else buffer.push(curr);
					};
					var _fd_write = (fd, iov, iovcnt, pnum) => {
						var num = 0;
						for (var i = 0; i < iovcnt; i++) {
							var ptr = LE_HEAP_LOAD_U32((iov >> 2) * 4);
							var len = LE_HEAP_LOAD_U32((iov + 4 >> 2) * 4);
							iov += 8;
							for (var j = 0; j < len; j++) printChar(fd, HEAPU8[ptr + j]);
							num += len;
						}
						LE_HEAP_STORE_U32((pnum >> 2) * 4, num);
						return 0;
					};
					_fd_write.sig = "iippp";
					function _tree_sitter_log_callback(isLexMessage, messageAddress) {
						if (currentLogCallback) {
							const message = UTF8ToString(messageAddress);
							currentLogCallback(message, isLexMessage !== 0);
						}
					}
					function _tree_sitter_parse_callback(inputBufferAddress, index, row, column, lengthAddress) {
						const INPUT_BUFFER_SIZE = 10240;
						const string = currentParseCallback(index, {
							row,
							column
						});
						if (typeof string === "string") {
							setValue(lengthAddress, string.length, "i32");
							stringToUTF16(string, inputBufferAddress, INPUT_BUFFER_SIZE);
						} else setValue(lengthAddress, 0, "i32");
					}
					var runtimeKeepaliveCounter = 0;
					var keepRuntimeAlive = () => noExitRuntime || runtimeKeepaliveCounter > 0;
					var _proc_exit = (code) => {
						EXITSTATUS = code;
						if (!keepRuntimeAlive()) {
							Module["onExit"]?.(code);
							ABORT = true;
						}
						quit_(code, new ExitStatus(code));
					};
					_proc_exit.sig = "vi";
					/** @param {boolean|number=} implicit */ var exitJS = (status, implicit) => {
						EXITSTATUS = status;
						_proc_exit(status);
					};
					var handleException = (e) => {
						if (e instanceof ExitStatus || e == "unwind") return EXITSTATUS;
						quit_(1, e);
					};
					var lengthBytesUTF8 = (str) => {
						var len = 0;
						for (var i = 0; i < str.length; ++i) {
							var c = str.charCodeAt(i);
							if (c <= 127) len++;
							else if (c <= 2047) len += 2;
							else if (c >= 55296 && c <= 57343) {
								len += 4;
								++i;
							} else len += 3;
						}
						return len;
					};
					var stringToUTF8Array = (str, heap, outIdx, maxBytesToWrite) => {
						if (!(maxBytesToWrite > 0)) return 0;
						var startIdx = outIdx;
						var endIdx = outIdx + maxBytesToWrite - 1;
						for (var i = 0; i < str.length; ++i) {
							var u = str.charCodeAt(i);
							if (u >= 55296 && u <= 57343) {
								var u1 = str.charCodeAt(++i);
								u = 65536 + ((u & 1023) << 10) | u1 & 1023;
							}
							if (u <= 127) {
								if (outIdx >= endIdx) break;
								heap[outIdx++] = u;
							} else if (u <= 2047) {
								if (outIdx + 1 >= endIdx) break;
								heap[outIdx++] = 192 | u >> 6;
								heap[outIdx++] = 128 | u & 63;
							} else if (u <= 65535) {
								if (outIdx + 2 >= endIdx) break;
								heap[outIdx++] = 224 | u >> 12;
								heap[outIdx++] = 128 | u >> 6 & 63;
								heap[outIdx++] = 128 | u & 63;
							} else {
								if (outIdx + 3 >= endIdx) break;
								heap[outIdx++] = 240 | u >> 18;
								heap[outIdx++] = 128 | u >> 12 & 63;
								heap[outIdx++] = 128 | u >> 6 & 63;
								heap[outIdx++] = 128 | u & 63;
							}
						}
						heap[outIdx] = 0;
						return outIdx - startIdx;
					};
					var stringToUTF8 = (str, outPtr, maxBytesToWrite) => stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
					var stackAlloc = (sz) => __emscripten_stack_alloc(sz);
					var stringToUTF8OnStack = (str) => {
						var size = lengthBytesUTF8(str) + 1;
						var ret = stackAlloc(size);
						stringToUTF8(str, ret, size);
						return ret;
					};
					var stringToUTF16 = (str, outPtr, maxBytesToWrite) => {
						maxBytesToWrite ??= 0x7fffffff;
						if (maxBytesToWrite < 2) return 0;
						maxBytesToWrite -= 2;
						var startPtr = outPtr;
						var numCharsToWrite = maxBytesToWrite < str.length * 2 ? maxBytesToWrite / 2 : str.length;
						for (var i = 0; i < numCharsToWrite; ++i) {
							var codeUnit = str.charCodeAt(i);
							LE_HEAP_STORE_I16((outPtr >> 1) * 2, codeUnit);
							outPtr += 2;
						}
						LE_HEAP_STORE_I16((outPtr >> 1) * 2, 0);
						return outPtr - startPtr;
					};
					var AsciiToString = (ptr) => {
						var str = "";
						while (1) {
							var ch = HEAPU8[ptr++];
							if (!ch) return str;
							str += String.fromCharCode(ch);
						}
					};
					var wasmImports = {
						/** @export */ __heap_base: ___heap_base,
						/** @export */ __indirect_function_table: wasmTable,
						/** @export */ __memory_base: ___memory_base,
						/** @export */ __stack_pointer: ___stack_pointer,
						/** @export */ __table_base: ___table_base,
						/** @export */ _abort_js: __abort_js,
						/** @export */ _emscripten_get_now_is_monotonic: __emscripten_get_now_is_monotonic,
						/** @export */ _emscripten_memcpy_js: __emscripten_memcpy_js,
						/** @export */ emscripten_get_now: _emscripten_get_now,
						/** @export */ emscripten_resize_heap: _emscripten_resize_heap,
						/** @export */ fd_close: _fd_close,
						/** @export */ fd_seek: _fd_seek,
						/** @export */ fd_write: _fd_write,
						/** @export */ memory: wasmMemory,
						/** @export */ tree_sitter_log_callback: _tree_sitter_log_callback,
						/** @export */ tree_sitter_parse_callback: _tree_sitter_parse_callback
					};
					var wasmExports = createWasm();
					var ___wasm_call_ctors = () => (___wasm_call_ctors = wasmExports["__wasm_call_ctors"])();
					var ___wasm_apply_data_relocs = () => (___wasm_apply_data_relocs = wasmExports["__wasm_apply_data_relocs"])();
					var _malloc = Module["_malloc"] = (a0) => (_malloc = Module["_malloc"] = wasmExports["malloc"])(a0);
					var _calloc = Module["_calloc"] = (a0, a1) => (_calloc = Module["_calloc"] = wasmExports["calloc"])(a0, a1);
					var _realloc = Module["_realloc"] = (a0, a1) => (_realloc = Module["_realloc"] = wasmExports["realloc"])(a0, a1);
					var _free = Module["_free"] = (a0) => (_free = Module["_free"] = wasmExports["free"])(a0);
					var _ts_language_symbol_count = Module["_ts_language_symbol_count"] = (a0) => (_ts_language_symbol_count = Module["_ts_language_symbol_count"] = wasmExports["ts_language_symbol_count"])(a0);
					var _ts_language_state_count = Module["_ts_language_state_count"] = (a0) => (_ts_language_state_count = Module["_ts_language_state_count"] = wasmExports["ts_language_state_count"])(a0);
					var _ts_language_version = Module["_ts_language_version"] = (a0) => (_ts_language_version = Module["_ts_language_version"] = wasmExports["ts_language_version"])(a0);
					var _ts_language_field_count = Module["_ts_language_field_count"] = (a0) => (_ts_language_field_count = Module["_ts_language_field_count"] = wasmExports["ts_language_field_count"])(a0);
					var _ts_language_next_state = Module["_ts_language_next_state"] = (a0, a1, a2) => (_ts_language_next_state = Module["_ts_language_next_state"] = wasmExports["ts_language_next_state"])(a0, a1, a2);
					var _ts_language_symbol_name = Module["_ts_language_symbol_name"] = (a0, a1) => (_ts_language_symbol_name = Module["_ts_language_symbol_name"] = wasmExports["ts_language_symbol_name"])(a0, a1);
					var _ts_language_symbol_for_name = Module["_ts_language_symbol_for_name"] = (a0, a1, a2, a3) => (_ts_language_symbol_for_name = Module["_ts_language_symbol_for_name"] = wasmExports["ts_language_symbol_for_name"])(a0, a1, a2, a3);
					var _strncmp = Module["_strncmp"] = (a0, a1, a2) => (_strncmp = Module["_strncmp"] = wasmExports["strncmp"])(a0, a1, a2);
					var _ts_language_symbol_type = Module["_ts_language_symbol_type"] = (a0, a1) => (_ts_language_symbol_type = Module["_ts_language_symbol_type"] = wasmExports["ts_language_symbol_type"])(a0, a1);
					var _ts_language_field_name_for_id = Module["_ts_language_field_name_for_id"] = (a0, a1) => (_ts_language_field_name_for_id = Module["_ts_language_field_name_for_id"] = wasmExports["ts_language_field_name_for_id"])(a0, a1);
					var _ts_lookahead_iterator_new = Module["_ts_lookahead_iterator_new"] = (a0, a1) => (_ts_lookahead_iterator_new = Module["_ts_lookahead_iterator_new"] = wasmExports["ts_lookahead_iterator_new"])(a0, a1);
					var _ts_lookahead_iterator_delete = Module["_ts_lookahead_iterator_delete"] = (a0) => (_ts_lookahead_iterator_delete = Module["_ts_lookahead_iterator_delete"] = wasmExports["ts_lookahead_iterator_delete"])(a0);
					var _ts_lookahead_iterator_reset_state = Module["_ts_lookahead_iterator_reset_state"] = (a0, a1) => (_ts_lookahead_iterator_reset_state = Module["_ts_lookahead_iterator_reset_state"] = wasmExports["ts_lookahead_iterator_reset_state"])(a0, a1);
					var _ts_lookahead_iterator_reset = Module["_ts_lookahead_iterator_reset"] = (a0, a1, a2) => (_ts_lookahead_iterator_reset = Module["_ts_lookahead_iterator_reset"] = wasmExports["ts_lookahead_iterator_reset"])(a0, a1, a2);
					var _ts_lookahead_iterator_next = Module["_ts_lookahead_iterator_next"] = (a0) => (_ts_lookahead_iterator_next = Module["_ts_lookahead_iterator_next"] = wasmExports["ts_lookahead_iterator_next"])(a0);
					var _ts_lookahead_iterator_current_symbol = Module["_ts_lookahead_iterator_current_symbol"] = (a0) => (_ts_lookahead_iterator_current_symbol = Module["_ts_lookahead_iterator_current_symbol"] = wasmExports["ts_lookahead_iterator_current_symbol"])(a0);
					var _memset = Module["_memset"] = (a0, a1, a2) => (_memset = Module["_memset"] = wasmExports["memset"])(a0, a1, a2);
					var _memcpy = Module["_memcpy"] = (a0, a1, a2) => (_memcpy = Module["_memcpy"] = wasmExports["memcpy"])(a0, a1, a2);
					var _ts_parser_delete = Module["_ts_parser_delete"] = (a0) => (_ts_parser_delete = Module["_ts_parser_delete"] = wasmExports["ts_parser_delete"])(a0);
					var _ts_parser_reset = Module["_ts_parser_reset"] = (a0) => (_ts_parser_reset = Module["_ts_parser_reset"] = wasmExports["ts_parser_reset"])(a0);
					var _ts_parser_set_language = Module["_ts_parser_set_language"] = (a0, a1) => (_ts_parser_set_language = Module["_ts_parser_set_language"] = wasmExports["ts_parser_set_language"])(a0, a1);
					var _ts_parser_timeout_micros = Module["_ts_parser_timeout_micros"] = (a0) => (_ts_parser_timeout_micros = Module["_ts_parser_timeout_micros"] = wasmExports["ts_parser_timeout_micros"])(a0);
					var _ts_parser_set_timeout_micros = Module["_ts_parser_set_timeout_micros"] = (a0, a1, a2) => (_ts_parser_set_timeout_micros = Module["_ts_parser_set_timeout_micros"] = wasmExports["ts_parser_set_timeout_micros"])(a0, a1, a2);
					var _ts_parser_set_included_ranges = Module["_ts_parser_set_included_ranges"] = (a0, a1, a2) => (_ts_parser_set_included_ranges = Module["_ts_parser_set_included_ranges"] = wasmExports["ts_parser_set_included_ranges"])(a0, a1, a2);
					var _memmove = Module["_memmove"] = (a0, a1, a2) => (_memmove = Module["_memmove"] = wasmExports["memmove"])(a0, a1, a2);
					var _memcmp = Module["_memcmp"] = (a0, a1, a2) => (_memcmp = Module["_memcmp"] = wasmExports["memcmp"])(a0, a1, a2);
					var _ts_query_new = Module["_ts_query_new"] = (a0, a1, a2, a3, a4) => (_ts_query_new = Module["_ts_query_new"] = wasmExports["ts_query_new"])(a0, a1, a2, a3, a4);
					var _ts_query_delete = Module["_ts_query_delete"] = (a0) => (_ts_query_delete = Module["_ts_query_delete"] = wasmExports["ts_query_delete"])(a0);
					var _iswspace = Module["_iswspace"] = (a0) => (_iswspace = Module["_iswspace"] = wasmExports["iswspace"])(a0);
					var _iswalnum = Module["_iswalnum"] = (a0) => (_iswalnum = Module["_iswalnum"] = wasmExports["iswalnum"])(a0);
					var _ts_query_pattern_count = Module["_ts_query_pattern_count"] = (a0) => (_ts_query_pattern_count = Module["_ts_query_pattern_count"] = wasmExports["ts_query_pattern_count"])(a0);
					var _ts_query_capture_count = Module["_ts_query_capture_count"] = (a0) => (_ts_query_capture_count = Module["_ts_query_capture_count"] = wasmExports["ts_query_capture_count"])(a0);
					var _ts_query_string_count = Module["_ts_query_string_count"] = (a0) => (_ts_query_string_count = Module["_ts_query_string_count"] = wasmExports["ts_query_string_count"])(a0);
					var _ts_query_capture_name_for_id = Module["_ts_query_capture_name_for_id"] = (a0, a1, a2) => (_ts_query_capture_name_for_id = Module["_ts_query_capture_name_for_id"] = wasmExports["ts_query_capture_name_for_id"])(a0, a1, a2);
					var _ts_query_string_value_for_id = Module["_ts_query_string_value_for_id"] = (a0, a1, a2) => (_ts_query_string_value_for_id = Module["_ts_query_string_value_for_id"] = wasmExports["ts_query_string_value_for_id"])(a0, a1, a2);
					var _ts_query_predicates_for_pattern = Module["_ts_query_predicates_for_pattern"] = (a0, a1, a2) => (_ts_query_predicates_for_pattern = Module["_ts_query_predicates_for_pattern"] = wasmExports["ts_query_predicates_for_pattern"])(a0, a1, a2);
					var _ts_query_disable_capture = Module["_ts_query_disable_capture"] = (a0, a1, a2) => (_ts_query_disable_capture = Module["_ts_query_disable_capture"] = wasmExports["ts_query_disable_capture"])(a0, a1, a2);
					var _ts_tree_copy = Module["_ts_tree_copy"] = (a0) => (_ts_tree_copy = Module["_ts_tree_copy"] = wasmExports["ts_tree_copy"])(a0);
					var _ts_tree_delete = Module["_ts_tree_delete"] = (a0) => (_ts_tree_delete = Module["_ts_tree_delete"] = wasmExports["ts_tree_delete"])(a0);
					var _ts_init = Module["_ts_init"] = () => (_ts_init = Module["_ts_init"] = wasmExports["ts_init"])();
					var _ts_parser_new_wasm = Module["_ts_parser_new_wasm"] = () => (_ts_parser_new_wasm = Module["_ts_parser_new_wasm"] = wasmExports["ts_parser_new_wasm"])();
					var _ts_parser_enable_logger_wasm = Module["_ts_parser_enable_logger_wasm"] = (a0, a1) => (_ts_parser_enable_logger_wasm = Module["_ts_parser_enable_logger_wasm"] = wasmExports["ts_parser_enable_logger_wasm"])(a0, a1);
					var _ts_parser_parse_wasm = Module["_ts_parser_parse_wasm"] = (a0, a1, a2, a3, a4) => (_ts_parser_parse_wasm = Module["_ts_parser_parse_wasm"] = wasmExports["ts_parser_parse_wasm"])(a0, a1, a2, a3, a4);
					var _ts_parser_included_ranges_wasm = Module["_ts_parser_included_ranges_wasm"] = (a0) => (_ts_parser_included_ranges_wasm = Module["_ts_parser_included_ranges_wasm"] = wasmExports["ts_parser_included_ranges_wasm"])(a0);
					var _ts_language_type_is_named_wasm = Module["_ts_language_type_is_named_wasm"] = (a0, a1) => (_ts_language_type_is_named_wasm = Module["_ts_language_type_is_named_wasm"] = wasmExports["ts_language_type_is_named_wasm"])(a0, a1);
					var _ts_language_type_is_visible_wasm = Module["_ts_language_type_is_visible_wasm"] = (a0, a1) => (_ts_language_type_is_visible_wasm = Module["_ts_language_type_is_visible_wasm"] = wasmExports["ts_language_type_is_visible_wasm"])(a0, a1);
					var _ts_tree_root_node_wasm = Module["_ts_tree_root_node_wasm"] = (a0) => (_ts_tree_root_node_wasm = Module["_ts_tree_root_node_wasm"] = wasmExports["ts_tree_root_node_wasm"])(a0);
					var _ts_tree_root_node_with_offset_wasm = Module["_ts_tree_root_node_with_offset_wasm"] = (a0) => (_ts_tree_root_node_with_offset_wasm = Module["_ts_tree_root_node_with_offset_wasm"] = wasmExports["ts_tree_root_node_with_offset_wasm"])(a0);
					var _ts_tree_edit_wasm = Module["_ts_tree_edit_wasm"] = (a0) => (_ts_tree_edit_wasm = Module["_ts_tree_edit_wasm"] = wasmExports["ts_tree_edit_wasm"])(a0);
					var _ts_tree_included_ranges_wasm = Module["_ts_tree_included_ranges_wasm"] = (a0) => (_ts_tree_included_ranges_wasm = Module["_ts_tree_included_ranges_wasm"] = wasmExports["ts_tree_included_ranges_wasm"])(a0);
					var _ts_tree_get_changed_ranges_wasm = Module["_ts_tree_get_changed_ranges_wasm"] = (a0, a1) => (_ts_tree_get_changed_ranges_wasm = Module["_ts_tree_get_changed_ranges_wasm"] = wasmExports["ts_tree_get_changed_ranges_wasm"])(a0, a1);
					var _ts_tree_cursor_new_wasm = Module["_ts_tree_cursor_new_wasm"] = (a0) => (_ts_tree_cursor_new_wasm = Module["_ts_tree_cursor_new_wasm"] = wasmExports["ts_tree_cursor_new_wasm"])(a0);
					var _ts_tree_cursor_delete_wasm = Module["_ts_tree_cursor_delete_wasm"] = (a0) => (_ts_tree_cursor_delete_wasm = Module["_ts_tree_cursor_delete_wasm"] = wasmExports["ts_tree_cursor_delete_wasm"])(a0);
					var _ts_tree_cursor_reset_wasm = Module["_ts_tree_cursor_reset_wasm"] = (a0) => (_ts_tree_cursor_reset_wasm = Module["_ts_tree_cursor_reset_wasm"] = wasmExports["ts_tree_cursor_reset_wasm"])(a0);
					var _ts_tree_cursor_reset_to_wasm = Module["_ts_tree_cursor_reset_to_wasm"] = (a0, a1) => (_ts_tree_cursor_reset_to_wasm = Module["_ts_tree_cursor_reset_to_wasm"] = wasmExports["ts_tree_cursor_reset_to_wasm"])(a0, a1);
					var _ts_tree_cursor_goto_first_child_wasm = Module["_ts_tree_cursor_goto_first_child_wasm"] = (a0) => (_ts_tree_cursor_goto_first_child_wasm = Module["_ts_tree_cursor_goto_first_child_wasm"] = wasmExports["ts_tree_cursor_goto_first_child_wasm"])(a0);
					var _ts_tree_cursor_goto_last_child_wasm = Module["_ts_tree_cursor_goto_last_child_wasm"] = (a0) => (_ts_tree_cursor_goto_last_child_wasm = Module["_ts_tree_cursor_goto_last_child_wasm"] = wasmExports["ts_tree_cursor_goto_last_child_wasm"])(a0);
					var _ts_tree_cursor_goto_first_child_for_index_wasm = Module["_ts_tree_cursor_goto_first_child_for_index_wasm"] = (a0) => (_ts_tree_cursor_goto_first_child_for_index_wasm = Module["_ts_tree_cursor_goto_first_child_for_index_wasm"] = wasmExports["ts_tree_cursor_goto_first_child_for_index_wasm"])(a0);
					var _ts_tree_cursor_goto_first_child_for_position_wasm = Module["_ts_tree_cursor_goto_first_child_for_position_wasm"] = (a0) => (_ts_tree_cursor_goto_first_child_for_position_wasm = Module["_ts_tree_cursor_goto_first_child_for_position_wasm"] = wasmExports["ts_tree_cursor_goto_first_child_for_position_wasm"])(a0);
					var _ts_tree_cursor_goto_next_sibling_wasm = Module["_ts_tree_cursor_goto_next_sibling_wasm"] = (a0) => (_ts_tree_cursor_goto_next_sibling_wasm = Module["_ts_tree_cursor_goto_next_sibling_wasm"] = wasmExports["ts_tree_cursor_goto_next_sibling_wasm"])(a0);
					var _ts_tree_cursor_goto_previous_sibling_wasm = Module["_ts_tree_cursor_goto_previous_sibling_wasm"] = (a0) => (_ts_tree_cursor_goto_previous_sibling_wasm = Module["_ts_tree_cursor_goto_previous_sibling_wasm"] = wasmExports["ts_tree_cursor_goto_previous_sibling_wasm"])(a0);
					var _ts_tree_cursor_goto_descendant_wasm = Module["_ts_tree_cursor_goto_descendant_wasm"] = (a0, a1) => (_ts_tree_cursor_goto_descendant_wasm = Module["_ts_tree_cursor_goto_descendant_wasm"] = wasmExports["ts_tree_cursor_goto_descendant_wasm"])(a0, a1);
					var _ts_tree_cursor_goto_parent_wasm = Module["_ts_tree_cursor_goto_parent_wasm"] = (a0) => (_ts_tree_cursor_goto_parent_wasm = Module["_ts_tree_cursor_goto_parent_wasm"] = wasmExports["ts_tree_cursor_goto_parent_wasm"])(a0);
					var _ts_tree_cursor_current_node_type_id_wasm = Module["_ts_tree_cursor_current_node_type_id_wasm"] = (a0) => (_ts_tree_cursor_current_node_type_id_wasm = Module["_ts_tree_cursor_current_node_type_id_wasm"] = wasmExports["ts_tree_cursor_current_node_type_id_wasm"])(a0);
					var _ts_tree_cursor_current_node_state_id_wasm = Module["_ts_tree_cursor_current_node_state_id_wasm"] = (a0) => (_ts_tree_cursor_current_node_state_id_wasm = Module["_ts_tree_cursor_current_node_state_id_wasm"] = wasmExports["ts_tree_cursor_current_node_state_id_wasm"])(a0);
					var _ts_tree_cursor_current_node_is_named_wasm = Module["_ts_tree_cursor_current_node_is_named_wasm"] = (a0) => (_ts_tree_cursor_current_node_is_named_wasm = Module["_ts_tree_cursor_current_node_is_named_wasm"] = wasmExports["ts_tree_cursor_current_node_is_named_wasm"])(a0);
					var _ts_tree_cursor_current_node_is_missing_wasm = Module["_ts_tree_cursor_current_node_is_missing_wasm"] = (a0) => (_ts_tree_cursor_current_node_is_missing_wasm = Module["_ts_tree_cursor_current_node_is_missing_wasm"] = wasmExports["ts_tree_cursor_current_node_is_missing_wasm"])(a0);
					var _ts_tree_cursor_current_node_id_wasm = Module["_ts_tree_cursor_current_node_id_wasm"] = (a0) => (_ts_tree_cursor_current_node_id_wasm = Module["_ts_tree_cursor_current_node_id_wasm"] = wasmExports["ts_tree_cursor_current_node_id_wasm"])(a0);
					var _ts_tree_cursor_start_position_wasm = Module["_ts_tree_cursor_start_position_wasm"] = (a0) => (_ts_tree_cursor_start_position_wasm = Module["_ts_tree_cursor_start_position_wasm"] = wasmExports["ts_tree_cursor_start_position_wasm"])(a0);
					var _ts_tree_cursor_end_position_wasm = Module["_ts_tree_cursor_end_position_wasm"] = (a0) => (_ts_tree_cursor_end_position_wasm = Module["_ts_tree_cursor_end_position_wasm"] = wasmExports["ts_tree_cursor_end_position_wasm"])(a0);
					var _ts_tree_cursor_start_index_wasm = Module["_ts_tree_cursor_start_index_wasm"] = (a0) => (_ts_tree_cursor_start_index_wasm = Module["_ts_tree_cursor_start_index_wasm"] = wasmExports["ts_tree_cursor_start_index_wasm"])(a0);
					var _ts_tree_cursor_end_index_wasm = Module["_ts_tree_cursor_end_index_wasm"] = (a0) => (_ts_tree_cursor_end_index_wasm = Module["_ts_tree_cursor_end_index_wasm"] = wasmExports["ts_tree_cursor_end_index_wasm"])(a0);
					var _ts_tree_cursor_current_field_id_wasm = Module["_ts_tree_cursor_current_field_id_wasm"] = (a0) => (_ts_tree_cursor_current_field_id_wasm = Module["_ts_tree_cursor_current_field_id_wasm"] = wasmExports["ts_tree_cursor_current_field_id_wasm"])(a0);
					var _ts_tree_cursor_current_depth_wasm = Module["_ts_tree_cursor_current_depth_wasm"] = (a0) => (_ts_tree_cursor_current_depth_wasm = Module["_ts_tree_cursor_current_depth_wasm"] = wasmExports["ts_tree_cursor_current_depth_wasm"])(a0);
					var _ts_tree_cursor_current_descendant_index_wasm = Module["_ts_tree_cursor_current_descendant_index_wasm"] = (a0) => (_ts_tree_cursor_current_descendant_index_wasm = Module["_ts_tree_cursor_current_descendant_index_wasm"] = wasmExports["ts_tree_cursor_current_descendant_index_wasm"])(a0);
					var _ts_tree_cursor_current_node_wasm = Module["_ts_tree_cursor_current_node_wasm"] = (a0) => (_ts_tree_cursor_current_node_wasm = Module["_ts_tree_cursor_current_node_wasm"] = wasmExports["ts_tree_cursor_current_node_wasm"])(a0);
					var _ts_node_symbol_wasm = Module["_ts_node_symbol_wasm"] = (a0) => (_ts_node_symbol_wasm = Module["_ts_node_symbol_wasm"] = wasmExports["ts_node_symbol_wasm"])(a0);
					var _ts_node_field_name_for_child_wasm = Module["_ts_node_field_name_for_child_wasm"] = (a0, a1) => (_ts_node_field_name_for_child_wasm = Module["_ts_node_field_name_for_child_wasm"] = wasmExports["ts_node_field_name_for_child_wasm"])(a0, a1);
					var _ts_node_children_by_field_id_wasm = Module["_ts_node_children_by_field_id_wasm"] = (a0, a1) => (_ts_node_children_by_field_id_wasm = Module["_ts_node_children_by_field_id_wasm"] = wasmExports["ts_node_children_by_field_id_wasm"])(a0, a1);
					var _ts_node_first_child_for_byte_wasm = Module["_ts_node_first_child_for_byte_wasm"] = (a0) => (_ts_node_first_child_for_byte_wasm = Module["_ts_node_first_child_for_byte_wasm"] = wasmExports["ts_node_first_child_for_byte_wasm"])(a0);
					var _ts_node_first_named_child_for_byte_wasm = Module["_ts_node_first_named_child_for_byte_wasm"] = (a0) => (_ts_node_first_named_child_for_byte_wasm = Module["_ts_node_first_named_child_for_byte_wasm"] = wasmExports["ts_node_first_named_child_for_byte_wasm"])(a0);
					var _ts_node_grammar_symbol_wasm = Module["_ts_node_grammar_symbol_wasm"] = (a0) => (_ts_node_grammar_symbol_wasm = Module["_ts_node_grammar_symbol_wasm"] = wasmExports["ts_node_grammar_symbol_wasm"])(a0);
					var _ts_node_child_count_wasm = Module["_ts_node_child_count_wasm"] = (a0) => (_ts_node_child_count_wasm = Module["_ts_node_child_count_wasm"] = wasmExports["ts_node_child_count_wasm"])(a0);
					var _ts_node_named_child_count_wasm = Module["_ts_node_named_child_count_wasm"] = (a0) => (_ts_node_named_child_count_wasm = Module["_ts_node_named_child_count_wasm"] = wasmExports["ts_node_named_child_count_wasm"])(a0);
					var _ts_node_child_wasm = Module["_ts_node_child_wasm"] = (a0, a1) => (_ts_node_child_wasm = Module["_ts_node_child_wasm"] = wasmExports["ts_node_child_wasm"])(a0, a1);
					var _ts_node_named_child_wasm = Module["_ts_node_named_child_wasm"] = (a0, a1) => (_ts_node_named_child_wasm = Module["_ts_node_named_child_wasm"] = wasmExports["ts_node_named_child_wasm"])(a0, a1);
					var _ts_node_child_by_field_id_wasm = Module["_ts_node_child_by_field_id_wasm"] = (a0, a1) => (_ts_node_child_by_field_id_wasm = Module["_ts_node_child_by_field_id_wasm"] = wasmExports["ts_node_child_by_field_id_wasm"])(a0, a1);
					var _ts_node_next_sibling_wasm = Module["_ts_node_next_sibling_wasm"] = (a0) => (_ts_node_next_sibling_wasm = Module["_ts_node_next_sibling_wasm"] = wasmExports["ts_node_next_sibling_wasm"])(a0);
					var _ts_node_prev_sibling_wasm = Module["_ts_node_prev_sibling_wasm"] = (a0) => (_ts_node_prev_sibling_wasm = Module["_ts_node_prev_sibling_wasm"] = wasmExports["ts_node_prev_sibling_wasm"])(a0);
					var _ts_node_next_named_sibling_wasm = Module["_ts_node_next_named_sibling_wasm"] = (a0) => (_ts_node_next_named_sibling_wasm = Module["_ts_node_next_named_sibling_wasm"] = wasmExports["ts_node_next_named_sibling_wasm"])(a0);
					var _ts_node_prev_named_sibling_wasm = Module["_ts_node_prev_named_sibling_wasm"] = (a0) => (_ts_node_prev_named_sibling_wasm = Module["_ts_node_prev_named_sibling_wasm"] = wasmExports["ts_node_prev_named_sibling_wasm"])(a0);
					var _ts_node_descendant_count_wasm = Module["_ts_node_descendant_count_wasm"] = (a0) => (_ts_node_descendant_count_wasm = Module["_ts_node_descendant_count_wasm"] = wasmExports["ts_node_descendant_count_wasm"])(a0);
					var _ts_node_parent_wasm = Module["_ts_node_parent_wasm"] = (a0) => (_ts_node_parent_wasm = Module["_ts_node_parent_wasm"] = wasmExports["ts_node_parent_wasm"])(a0);
					var _ts_node_descendant_for_index_wasm = Module["_ts_node_descendant_for_index_wasm"] = (a0) => (_ts_node_descendant_for_index_wasm = Module["_ts_node_descendant_for_index_wasm"] = wasmExports["ts_node_descendant_for_index_wasm"])(a0);
					var _ts_node_named_descendant_for_index_wasm = Module["_ts_node_named_descendant_for_index_wasm"] = (a0) => (_ts_node_named_descendant_for_index_wasm = Module["_ts_node_named_descendant_for_index_wasm"] = wasmExports["ts_node_named_descendant_for_index_wasm"])(a0);
					var _ts_node_descendant_for_position_wasm = Module["_ts_node_descendant_for_position_wasm"] = (a0) => (_ts_node_descendant_for_position_wasm = Module["_ts_node_descendant_for_position_wasm"] = wasmExports["ts_node_descendant_for_position_wasm"])(a0);
					var _ts_node_named_descendant_for_position_wasm = Module["_ts_node_named_descendant_for_position_wasm"] = (a0) => (_ts_node_named_descendant_for_position_wasm = Module["_ts_node_named_descendant_for_position_wasm"] = wasmExports["ts_node_named_descendant_for_position_wasm"])(a0);
					var _ts_node_start_point_wasm = Module["_ts_node_start_point_wasm"] = (a0) => (_ts_node_start_point_wasm = Module["_ts_node_start_point_wasm"] = wasmExports["ts_node_start_point_wasm"])(a0);
					var _ts_node_end_point_wasm = Module["_ts_node_end_point_wasm"] = (a0) => (_ts_node_end_point_wasm = Module["_ts_node_end_point_wasm"] = wasmExports["ts_node_end_point_wasm"])(a0);
					var _ts_node_start_index_wasm = Module["_ts_node_start_index_wasm"] = (a0) => (_ts_node_start_index_wasm = Module["_ts_node_start_index_wasm"] = wasmExports["ts_node_start_index_wasm"])(a0);
					var _ts_node_end_index_wasm = Module["_ts_node_end_index_wasm"] = (a0) => (_ts_node_end_index_wasm = Module["_ts_node_end_index_wasm"] = wasmExports["ts_node_end_index_wasm"])(a0);
					var _ts_node_to_string_wasm = Module["_ts_node_to_string_wasm"] = (a0) => (_ts_node_to_string_wasm = Module["_ts_node_to_string_wasm"] = wasmExports["ts_node_to_string_wasm"])(a0);
					var _ts_node_children_wasm = Module["_ts_node_children_wasm"] = (a0) => (_ts_node_children_wasm = Module["_ts_node_children_wasm"] = wasmExports["ts_node_children_wasm"])(a0);
					var _ts_node_named_children_wasm = Module["_ts_node_named_children_wasm"] = (a0) => (_ts_node_named_children_wasm = Module["_ts_node_named_children_wasm"] = wasmExports["ts_node_named_children_wasm"])(a0);
					var _ts_node_descendants_of_type_wasm = Module["_ts_node_descendants_of_type_wasm"] = (a0, a1, a2, a3, a4, a5, a6) => (_ts_node_descendants_of_type_wasm = Module["_ts_node_descendants_of_type_wasm"] = wasmExports["ts_node_descendants_of_type_wasm"])(a0, a1, a2, a3, a4, a5, a6);
					var _ts_node_is_named_wasm = Module["_ts_node_is_named_wasm"] = (a0) => (_ts_node_is_named_wasm = Module["_ts_node_is_named_wasm"] = wasmExports["ts_node_is_named_wasm"])(a0);
					var _ts_node_has_changes_wasm = Module["_ts_node_has_changes_wasm"] = (a0) => (_ts_node_has_changes_wasm = Module["_ts_node_has_changes_wasm"] = wasmExports["ts_node_has_changes_wasm"])(a0);
					var _ts_node_has_error_wasm = Module["_ts_node_has_error_wasm"] = (a0) => (_ts_node_has_error_wasm = Module["_ts_node_has_error_wasm"] = wasmExports["ts_node_has_error_wasm"])(a0);
					var _ts_node_is_error_wasm = Module["_ts_node_is_error_wasm"] = (a0) => (_ts_node_is_error_wasm = Module["_ts_node_is_error_wasm"] = wasmExports["ts_node_is_error_wasm"])(a0);
					var _ts_node_is_missing_wasm = Module["_ts_node_is_missing_wasm"] = (a0) => (_ts_node_is_missing_wasm = Module["_ts_node_is_missing_wasm"] = wasmExports["ts_node_is_missing_wasm"])(a0);
					var _ts_node_is_extra_wasm = Module["_ts_node_is_extra_wasm"] = (a0) => (_ts_node_is_extra_wasm = Module["_ts_node_is_extra_wasm"] = wasmExports["ts_node_is_extra_wasm"])(a0);
					var _ts_node_parse_state_wasm = Module["_ts_node_parse_state_wasm"] = (a0) => (_ts_node_parse_state_wasm = Module["_ts_node_parse_state_wasm"] = wasmExports["ts_node_parse_state_wasm"])(a0);
					var _ts_node_next_parse_state_wasm = Module["_ts_node_next_parse_state_wasm"] = (a0) => (_ts_node_next_parse_state_wasm = Module["_ts_node_next_parse_state_wasm"] = wasmExports["ts_node_next_parse_state_wasm"])(a0);
					var _ts_query_matches_wasm = Module["_ts_query_matches_wasm"] = (a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10) => (_ts_query_matches_wasm = Module["_ts_query_matches_wasm"] = wasmExports["ts_query_matches_wasm"])(a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10);
					var _ts_query_captures_wasm = Module["_ts_query_captures_wasm"] = (a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10) => (_ts_query_captures_wasm = Module["_ts_query_captures_wasm"] = wasmExports["ts_query_captures_wasm"])(a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10);
					var _iswalpha = Module["_iswalpha"] = (a0) => (_iswalpha = Module["_iswalpha"] = wasmExports["iswalpha"])(a0);
					var _iswblank = Module["_iswblank"] = (a0) => (_iswblank = Module["_iswblank"] = wasmExports["iswblank"])(a0);
					var _iswdigit = Module["_iswdigit"] = (a0) => (_iswdigit = Module["_iswdigit"] = wasmExports["iswdigit"])(a0);
					var _iswlower = Module["_iswlower"] = (a0) => (_iswlower = Module["_iswlower"] = wasmExports["iswlower"])(a0);
					var _iswupper = Module["_iswupper"] = (a0) => (_iswupper = Module["_iswupper"] = wasmExports["iswupper"])(a0);
					var _iswxdigit = Module["_iswxdigit"] = (a0) => (_iswxdigit = Module["_iswxdigit"] = wasmExports["iswxdigit"])(a0);
					var _memchr = Module["_memchr"] = (a0, a1, a2) => (_memchr = Module["_memchr"] = wasmExports["memchr"])(a0, a1, a2);
					var _strlen = Module["_strlen"] = (a0) => (_strlen = Module["_strlen"] = wasmExports["strlen"])(a0);
					var _strcmp = Module["_strcmp"] = (a0, a1) => (_strcmp = Module["_strcmp"] = wasmExports["strcmp"])(a0, a1);
					var _strncat = Module["_strncat"] = (a0, a1, a2) => (_strncat = Module["_strncat"] = wasmExports["strncat"])(a0, a1, a2);
					var _strncpy = Module["_strncpy"] = (a0, a1, a2) => (_strncpy = Module["_strncpy"] = wasmExports["strncpy"])(a0, a1, a2);
					var _towlower = Module["_towlower"] = (a0) => (_towlower = Module["_towlower"] = wasmExports["towlower"])(a0);
					var _towupper = Module["_towupper"] = (a0) => (_towupper = Module["_towupper"] = wasmExports["towupper"])(a0);
					var _setThrew = (a0, a1) => (_setThrew = wasmExports["setThrew"])(a0, a1);
					var __emscripten_stack_restore = (a0) => (__emscripten_stack_restore = wasmExports["_emscripten_stack_restore"])(a0);
					var __emscripten_stack_alloc = (a0) => (__emscripten_stack_alloc = wasmExports["_emscripten_stack_alloc"])(a0);
					var _emscripten_stack_get_current = () => (_emscripten_stack_get_current = wasmExports["emscripten_stack_get_current"])();
					var dynCall_jiji = Module["dynCall_jiji"] = (a0, a1, a2, a3, a4) => (dynCall_jiji = Module["dynCall_jiji"] = wasmExports["dynCall_jiji"])(a0, a1, a2, a3, a4);
					var _orig$ts_parser_timeout_micros = Module["_orig$ts_parser_timeout_micros"] = (a0) => (_orig$ts_parser_timeout_micros = Module["_orig$ts_parser_timeout_micros"] = wasmExports["orig$ts_parser_timeout_micros"])(a0);
					var _orig$ts_parser_set_timeout_micros = Module["_orig$ts_parser_set_timeout_micros"] = (a0, a1) => (_orig$ts_parser_set_timeout_micros = Module["_orig$ts_parser_set_timeout_micros"] = wasmExports["orig$ts_parser_set_timeout_micros"])(a0, a1);
					Module["AsciiToString"] = AsciiToString;
					Module["stringToUTF16"] = stringToUTF16;
					var calledRun;
					dependenciesFulfilled = function runCaller() {
						if (!calledRun) run();
						if (!calledRun) dependenciesFulfilled = runCaller;
					};
					function callMain(args = []) {
						var entryFunction = resolveGlobalSymbol("main").sym;
						if (!entryFunction) return;
						args.unshift(thisProgram);
						var argc = args.length;
						var argv = stackAlloc((argc + 1) * 4);
						var argv_ptr = argv;
						args.forEach((arg) => {
							LE_HEAP_STORE_U32((argv_ptr >> 2) * 4, stringToUTF8OnStack(arg));
							argv_ptr += 4;
						});
						LE_HEAP_STORE_U32((argv_ptr >> 2) * 4, 0);
						try {
							var ret = entryFunction(argc, argv);
							exitJS(ret, true);
							return ret;
						} catch (e) {
							return handleException(e);
						}
					}
					function run(args = arguments_) {
						if (runDependencies > 0) return;
						preRun();
						if (runDependencies > 0) return;
						function doRun() {
							if (calledRun) return;
							calledRun = true;
							Module["calledRun"] = true;
							if (ABORT) return;
							initRuntime();
							preMain();
							Module["onRuntimeInitialized"]?.();
							if (shouldRunNow) callMain(args);
							postRun();
						}
						if (Module["setStatus"]) {
							Module["setStatus"]("Running...");
							setTimeout(function() {
								setTimeout(function() {
									Module["setStatus"]("");
								}, 1);
								doRun();
							}, 1);
						} else doRun();
					}
					if (Module["preInit"]) {
						if (typeof Module["preInit"] == "function") Module["preInit"] = [Module["preInit"]];
						while (Module["preInit"].length > 0) Module["preInit"].pop()();
					}
					var shouldRunNow = true;
					if (Module["noInitialRun"]) shouldRunNow = false;
					run();
					const C = Module;
					const INTERNAL = {};
					const SIZE_OF_INT = 4;
					const SIZE_OF_CURSOR = 4 * SIZE_OF_INT;
					const SIZE_OF_NODE = 5 * SIZE_OF_INT;
					const SIZE_OF_POINT = 2 * SIZE_OF_INT;
					const SIZE_OF_RANGE = 2 * SIZE_OF_INT + 2 * SIZE_OF_POINT;
					const ZERO_POINT = {
						row: 0,
						column: 0
					};
					const QUERY_WORD_REGEX = /[\w-.]*/g;
					const PREDICATE_STEP_TYPE_CAPTURE = 1;
					const PREDICATE_STEP_TYPE_STRING = 2;
					const LANGUAGE_FUNCTION_REGEX = /^_?tree_sitter_\w+/;
					let VERSION;
					let MIN_COMPATIBLE_VERSION;
					let TRANSFER_BUFFER;
					let currentParseCallback;
					let currentLogCallback;
					class ParserImpl {
						static init() {
							TRANSFER_BUFFER = C._ts_init();
							VERSION = getValue(TRANSFER_BUFFER, "i32");
							MIN_COMPATIBLE_VERSION = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
						}
						initialize() {
							C._ts_parser_new_wasm();
							this[0] = getValue(TRANSFER_BUFFER, "i32");
							this[1] = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
						}
						delete() {
							C._ts_parser_delete(this[0]);
							C._free(this[1]);
							this[0] = 0;
							this[1] = 0;
						}
						setLanguage(language) {
							let address;
							if (!language) {
								address = 0;
								language = null;
							} else if (language.constructor === Language) {
								address = language[0];
								const version = C._ts_language_version(address);
								if (version < MIN_COMPATIBLE_VERSION || VERSION < version) throw new Error(`Incompatible language version ${version}. Compatibility range ${MIN_COMPATIBLE_VERSION} through ${VERSION}.`);
							} else throw new Error("Argument must be a Language");
							this.language = language;
							C._ts_parser_set_language(this[0], address);
							return this;
						}
						getLanguage() {
							return this.language;
						}
						parse(callback, oldTree, options) {
							if (typeof callback === "string") currentParseCallback = (index, _) => callback.slice(index);
							else if (typeof callback === "function") currentParseCallback = callback;
							else throw new Error("Argument must be a string or a function");
							if (this.logCallback) {
								currentLogCallback = this.logCallback;
								C._ts_parser_enable_logger_wasm(this[0], 1);
							} else {
								currentLogCallback = null;
								C._ts_parser_enable_logger_wasm(this[0], 0);
							}
							let rangeCount = 0;
							let rangeAddress = 0;
							if (options?.includedRanges) {
								rangeCount = options.includedRanges.length;
								rangeAddress = C._calloc(rangeCount, SIZE_OF_RANGE);
								let address = rangeAddress;
								for (let i = 0; i < rangeCount; i++) {
									marshalRange(address, options.includedRanges[i]);
									address += SIZE_OF_RANGE;
								}
							}
							const treeAddress = C._ts_parser_parse_wasm(this[0], this[1], oldTree ? oldTree[0] : 0, rangeAddress, rangeCount);
							if (!treeAddress) {
								currentParseCallback = null;
								currentLogCallback = null;
								throw new Error("Parsing failed");
							}
							const result = new Tree(INTERNAL, treeAddress, this.language, currentParseCallback);
							currentParseCallback = null;
							currentLogCallback = null;
							return result;
						}
						reset() {
							C._ts_parser_reset(this[0]);
						}
						getIncludedRanges() {
							C._ts_parser_included_ranges_wasm(this[0]);
							const count = getValue(TRANSFER_BUFFER, "i32");
							const buffer = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
							const result = new Array(count);
							if (count > 0) {
								let address = buffer;
								for (let i = 0; i < count; i++) {
									result[i] = unmarshalRange(address);
									address += SIZE_OF_RANGE;
								}
								C._free(buffer);
							}
							return result;
						}
						getTimeoutMicros() {
							return C._ts_parser_timeout_micros(this[0]);
						}
						setTimeoutMicros(timeout) {
							C._ts_parser_set_timeout_micros(this[0], timeout);
						}
						setLogger(callback) {
							if (!callback) callback = null;
							else if (typeof callback !== "function") throw new Error("Logger callback must be a function");
							this.logCallback = callback;
							return this;
						}
						getLogger() {
							return this.logCallback;
						}
					}
					class Tree {
						constructor(internal, address, language, textCallback) {
							assertInternal(internal);
							this[0] = address;
							this.language = language;
							this.textCallback = textCallback;
						}
						copy() {
							const address = C._ts_tree_copy(this[0]);
							return new Tree(INTERNAL, address, this.language, this.textCallback);
						}
						delete() {
							C._ts_tree_delete(this[0]);
							this[0] = 0;
						}
						edit(edit) {
							marshalEdit(edit);
							C._ts_tree_edit_wasm(this[0]);
						}
						get rootNode() {
							C._ts_tree_root_node_wasm(this[0]);
							return unmarshalNode(this);
						}
						rootNodeWithOffset(offsetBytes, offsetExtent) {
							const address = TRANSFER_BUFFER + SIZE_OF_NODE;
							setValue(address, offsetBytes, "i32");
							marshalPoint(address + SIZE_OF_INT, offsetExtent);
							C._ts_tree_root_node_with_offset_wasm(this[0]);
							return unmarshalNode(this);
						}
						getLanguage() {
							return this.language;
						}
						walk() {
							return this.rootNode.walk();
						}
						getChangedRanges(other) {
							if (other.constructor !== Tree) throw new TypeError("Argument must be a Tree");
							C._ts_tree_get_changed_ranges_wasm(this[0], other[0]);
							const count = getValue(TRANSFER_BUFFER, "i32");
							const buffer = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
							const result = new Array(count);
							if (count > 0) {
								let address = buffer;
								for (let i = 0; i < count; i++) {
									result[i] = unmarshalRange(address);
									address += SIZE_OF_RANGE;
								}
								C._free(buffer);
							}
							return result;
						}
						getIncludedRanges() {
							C._ts_tree_included_ranges_wasm(this[0]);
							const count = getValue(TRANSFER_BUFFER, "i32");
							const buffer = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
							const result = new Array(count);
							if (count > 0) {
								let address = buffer;
								for (let i = 0; i < count; i++) {
									result[i] = unmarshalRange(address);
									address += SIZE_OF_RANGE;
								}
								C._free(buffer);
							}
							return result;
						}
					}
					class Node {
						constructor(internal, tree) {
							assertInternal(internal);
							this.tree = tree;
						}
						get typeId() {
							marshalNode(this);
							return C._ts_node_symbol_wasm(this.tree[0]);
						}
						get grammarId() {
							marshalNode(this);
							return C._ts_node_grammar_symbol_wasm(this.tree[0]);
						}
						get type() {
							return this.tree.language.types[this.typeId] || "ERROR";
						}
						get grammarType() {
							return this.tree.language.types[this.grammarId] || "ERROR";
						}
						get endPosition() {
							marshalNode(this);
							C._ts_node_end_point_wasm(this.tree[0]);
							return unmarshalPoint(TRANSFER_BUFFER);
						}
						get endIndex() {
							marshalNode(this);
							return C._ts_node_end_index_wasm(this.tree[0]);
						}
						get text() {
							return getText(this.tree, this.startIndex, this.endIndex);
						}
						get parseState() {
							marshalNode(this);
							return C._ts_node_parse_state_wasm(this.tree[0]);
						}
						get nextParseState() {
							marshalNode(this);
							return C._ts_node_next_parse_state_wasm(this.tree[0]);
						}
						get isNamed() {
							marshalNode(this);
							return C._ts_node_is_named_wasm(this.tree[0]) === 1;
						}
						get hasError() {
							marshalNode(this);
							return C._ts_node_has_error_wasm(this.tree[0]) === 1;
						}
						get hasChanges() {
							marshalNode(this);
							return C._ts_node_has_changes_wasm(this.tree[0]) === 1;
						}
						get isError() {
							marshalNode(this);
							return C._ts_node_is_error_wasm(this.tree[0]) === 1;
						}
						get isMissing() {
							marshalNode(this);
							return C._ts_node_is_missing_wasm(this.tree[0]) === 1;
						}
						get isExtra() {
							marshalNode(this);
							return C._ts_node_is_extra_wasm(this.tree[0]) === 1;
						}
						equals(other) {
							return this.id === other.id;
						}
						child(index) {
							marshalNode(this);
							C._ts_node_child_wasm(this.tree[0], index);
							return unmarshalNode(this.tree);
						}
						namedChild(index) {
							marshalNode(this);
							C._ts_node_named_child_wasm(this.tree[0], index);
							return unmarshalNode(this.tree);
						}
						childForFieldId(fieldId) {
							marshalNode(this);
							C._ts_node_child_by_field_id_wasm(this.tree[0], fieldId);
							return unmarshalNode(this.tree);
						}
						childForFieldName(fieldName) {
							const fieldId = this.tree.language.fields.indexOf(fieldName);
							if (fieldId !== -1) return this.childForFieldId(fieldId);
							return null;
						}
						fieldNameForChild(index) {
							marshalNode(this);
							const address = C._ts_node_field_name_for_child_wasm(this.tree[0], index);
							if (!address) return null;
							return AsciiToString(address);
						}
						childrenForFieldName(fieldName) {
							const fieldId = this.tree.language.fields.indexOf(fieldName);
							if (fieldId !== -1 && fieldId !== 0) return this.childrenForFieldId(fieldId);
							return [];
						}
						childrenForFieldId(fieldId) {
							marshalNode(this);
							C._ts_node_children_by_field_id_wasm(this.tree[0], fieldId);
							const count = getValue(TRANSFER_BUFFER, "i32");
							const buffer = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
							const result = new Array(count);
							if (count > 0) {
								let address = buffer;
								for (let i = 0; i < count; i++) {
									result[i] = unmarshalNode(this.tree, address);
									address += SIZE_OF_NODE;
								}
								C._free(buffer);
							}
							return result;
						}
						firstChildForIndex(index) {
							marshalNode(this);
							setValue(TRANSFER_BUFFER + SIZE_OF_NODE, index, "i32");
							C._ts_node_first_child_for_byte_wasm(this.tree[0]);
							return unmarshalNode(this.tree);
						}
						firstNamedChildForIndex(index) {
							marshalNode(this);
							setValue(TRANSFER_BUFFER + SIZE_OF_NODE, index, "i32");
							C._ts_node_first_named_child_for_byte_wasm(this.tree[0]);
							return unmarshalNode(this.tree);
						}
						get childCount() {
							marshalNode(this);
							return C._ts_node_child_count_wasm(this.tree[0]);
						}
						get namedChildCount() {
							marshalNode(this);
							return C._ts_node_named_child_count_wasm(this.tree[0]);
						}
						get firstChild() {
							return this.child(0);
						}
						get firstNamedChild() {
							return this.namedChild(0);
						}
						get lastChild() {
							return this.child(this.childCount - 1);
						}
						get lastNamedChild() {
							return this.namedChild(this.namedChildCount - 1);
						}
						get children() {
							if (!this._children) {
								marshalNode(this);
								C._ts_node_children_wasm(this.tree[0]);
								const count = getValue(TRANSFER_BUFFER, "i32");
								const buffer = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
								this._children = new Array(count);
								if (count > 0) {
									let address = buffer;
									for (let i = 0; i < count; i++) {
										this._children[i] = unmarshalNode(this.tree, address);
										address += SIZE_OF_NODE;
									}
									C._free(buffer);
								}
							}
							return this._children;
						}
						get namedChildren() {
							if (!this._namedChildren) {
								marshalNode(this);
								C._ts_node_named_children_wasm(this.tree[0]);
								const count = getValue(TRANSFER_BUFFER, "i32");
								const buffer = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
								this._namedChildren = new Array(count);
								if (count > 0) {
									let address = buffer;
									for (let i = 0; i < count; i++) {
										this._namedChildren[i] = unmarshalNode(this.tree, address);
										address += SIZE_OF_NODE;
									}
									C._free(buffer);
								}
							}
							return this._namedChildren;
						}
						descendantsOfType(types, startPosition, endPosition) {
							if (!Array.isArray(types)) types = [types];
							if (!startPosition) startPosition = ZERO_POINT;
							if (!endPosition) endPosition = ZERO_POINT;
							const symbols = [];
							const typesBySymbol = this.tree.language.types;
							for (let i = 0, n = typesBySymbol.length; i < n; i++) if (types.includes(typesBySymbol[i])) symbols.push(i);
							const symbolsAddress = C._malloc(SIZE_OF_INT * symbols.length);
							for (let i = 0, n = symbols.length; i < n; i++) setValue(symbolsAddress + i * SIZE_OF_INT, symbols[i], "i32");
							marshalNode(this);
							C._ts_node_descendants_of_type_wasm(this.tree[0], symbolsAddress, symbols.length, startPosition.row, startPosition.column, endPosition.row, endPosition.column);
							const descendantCount = getValue(TRANSFER_BUFFER, "i32");
							const descendantAddress = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
							const result = new Array(descendantCount);
							if (descendantCount > 0) {
								let address = descendantAddress;
								for (let i = 0; i < descendantCount; i++) {
									result[i] = unmarshalNode(this.tree, address);
									address += SIZE_OF_NODE;
								}
							}
							C._free(descendantAddress);
							C._free(symbolsAddress);
							return result;
						}
						get nextSibling() {
							marshalNode(this);
							C._ts_node_next_sibling_wasm(this.tree[0]);
							return unmarshalNode(this.tree);
						}
						get previousSibling() {
							marshalNode(this);
							C._ts_node_prev_sibling_wasm(this.tree[0]);
							return unmarshalNode(this.tree);
						}
						get nextNamedSibling() {
							marshalNode(this);
							C._ts_node_next_named_sibling_wasm(this.tree[0]);
							return unmarshalNode(this.tree);
						}
						get previousNamedSibling() {
							marshalNode(this);
							C._ts_node_prev_named_sibling_wasm(this.tree[0]);
							return unmarshalNode(this.tree);
						}
						get descendantCount() {
							marshalNode(this);
							return C._ts_node_descendant_count_wasm(this.tree[0]);
						}
						get parent() {
							marshalNode(this);
							C._ts_node_parent_wasm(this.tree[0]);
							return unmarshalNode(this.tree);
						}
						descendantForIndex(start, end = start) {
							if (typeof start !== "number" || typeof end !== "number") throw new Error("Arguments must be numbers");
							marshalNode(this);
							const address = TRANSFER_BUFFER + SIZE_OF_NODE;
							setValue(address, start, "i32");
							setValue(address + SIZE_OF_INT, end, "i32");
							C._ts_node_descendant_for_index_wasm(this.tree[0]);
							return unmarshalNode(this.tree);
						}
						namedDescendantForIndex(start, end = start) {
							if (typeof start !== "number" || typeof end !== "number") throw new Error("Arguments must be numbers");
							marshalNode(this);
							const address = TRANSFER_BUFFER + SIZE_OF_NODE;
							setValue(address, start, "i32");
							setValue(address + SIZE_OF_INT, end, "i32");
							C._ts_node_named_descendant_for_index_wasm(this.tree[0]);
							return unmarshalNode(this.tree);
						}
						descendantForPosition(start, end = start) {
							if (!isPoint(start) || !isPoint(end)) throw new Error("Arguments must be {row, column} objects");
							marshalNode(this);
							const address = TRANSFER_BUFFER + SIZE_OF_NODE;
							marshalPoint(address, start);
							marshalPoint(address + SIZE_OF_POINT, end);
							C._ts_node_descendant_for_position_wasm(this.tree[0]);
							return unmarshalNode(this.tree);
						}
						namedDescendantForPosition(start, end = start) {
							if (!isPoint(start) || !isPoint(end)) throw new Error("Arguments must be {row, column} objects");
							marshalNode(this);
							const address = TRANSFER_BUFFER + SIZE_OF_NODE;
							marshalPoint(address, start);
							marshalPoint(address + SIZE_OF_POINT, end);
							C._ts_node_named_descendant_for_position_wasm(this.tree[0]);
							return unmarshalNode(this.tree);
						}
						walk() {
							marshalNode(this);
							C._ts_tree_cursor_new_wasm(this.tree[0]);
							return new TreeCursor(INTERNAL, this.tree);
						}
						toString() {
							marshalNode(this);
							const address = C._ts_node_to_string_wasm(this.tree[0]);
							const result = AsciiToString(address);
							C._free(address);
							return result;
						}
					}
					class TreeCursor {
						constructor(internal, tree) {
							assertInternal(internal);
							this.tree = tree;
							unmarshalTreeCursor(this);
						}
						delete() {
							marshalTreeCursor(this);
							C._ts_tree_cursor_delete_wasm(this.tree[0]);
							this[0] = this[1] = this[2] = 0;
						}
						reset(node) {
							marshalNode(node);
							marshalTreeCursor(this, TRANSFER_BUFFER + SIZE_OF_NODE);
							C._ts_tree_cursor_reset_wasm(this.tree[0]);
							unmarshalTreeCursor(this);
						}
						resetTo(cursor) {
							marshalTreeCursor(this, TRANSFER_BUFFER);
							marshalTreeCursor(cursor, TRANSFER_BUFFER + SIZE_OF_CURSOR);
							C._ts_tree_cursor_reset_to_wasm(this.tree[0], cursor.tree[0]);
							unmarshalTreeCursor(this);
						}
						get nodeType() {
							return this.tree.language.types[this.nodeTypeId] || "ERROR";
						}
						get nodeTypeId() {
							marshalTreeCursor(this);
							return C._ts_tree_cursor_current_node_type_id_wasm(this.tree[0]);
						}
						get nodeStateId() {
							marshalTreeCursor(this);
							return C._ts_tree_cursor_current_node_state_id_wasm(this.tree[0]);
						}
						get nodeId() {
							marshalTreeCursor(this);
							return C._ts_tree_cursor_current_node_id_wasm(this.tree[0]);
						}
						get nodeIsNamed() {
							marshalTreeCursor(this);
							return C._ts_tree_cursor_current_node_is_named_wasm(this.tree[0]) === 1;
						}
						get nodeIsMissing() {
							marshalTreeCursor(this);
							return C._ts_tree_cursor_current_node_is_missing_wasm(this.tree[0]) === 1;
						}
						get nodeText() {
							marshalTreeCursor(this);
							const startIndex = C._ts_tree_cursor_start_index_wasm(this.tree[0]);
							const endIndex = C._ts_tree_cursor_end_index_wasm(this.tree[0]);
							return getText(this.tree, startIndex, endIndex);
						}
						get startPosition() {
							marshalTreeCursor(this);
							C._ts_tree_cursor_start_position_wasm(this.tree[0]);
							return unmarshalPoint(TRANSFER_BUFFER);
						}
						get endPosition() {
							marshalTreeCursor(this);
							C._ts_tree_cursor_end_position_wasm(this.tree[0]);
							return unmarshalPoint(TRANSFER_BUFFER);
						}
						get startIndex() {
							marshalTreeCursor(this);
							return C._ts_tree_cursor_start_index_wasm(this.tree[0]);
						}
						get endIndex() {
							marshalTreeCursor(this);
							return C._ts_tree_cursor_end_index_wasm(this.tree[0]);
						}
						get currentNode() {
							marshalTreeCursor(this);
							C._ts_tree_cursor_current_node_wasm(this.tree[0]);
							return unmarshalNode(this.tree);
						}
						get currentFieldId() {
							marshalTreeCursor(this);
							return C._ts_tree_cursor_current_field_id_wasm(this.tree[0]);
						}
						get currentFieldName() {
							return this.tree.language.fields[this.currentFieldId];
						}
						get currentDepth() {
							marshalTreeCursor(this);
							return C._ts_tree_cursor_current_depth_wasm(this.tree[0]);
						}
						get currentDescendantIndex() {
							marshalTreeCursor(this);
							return C._ts_tree_cursor_current_descendant_index_wasm(this.tree[0]);
						}
						gotoFirstChild() {
							marshalTreeCursor(this);
							const result = C._ts_tree_cursor_goto_first_child_wasm(this.tree[0]);
							unmarshalTreeCursor(this);
							return result === 1;
						}
						gotoLastChild() {
							marshalTreeCursor(this);
							const result = C._ts_tree_cursor_goto_last_child_wasm(this.tree[0]);
							unmarshalTreeCursor(this);
							return result === 1;
						}
						gotoFirstChildForIndex(goalIndex) {
							marshalTreeCursor(this);
							setValue(TRANSFER_BUFFER + SIZE_OF_CURSOR, goalIndex, "i32");
							const result = C._ts_tree_cursor_goto_first_child_for_index_wasm(this.tree[0]);
							unmarshalTreeCursor(this);
							return result === 1;
						}
						gotoFirstChildForPosition(goalPosition) {
							marshalTreeCursor(this);
							marshalPoint(TRANSFER_BUFFER + SIZE_OF_CURSOR, goalPosition);
							const result = C._ts_tree_cursor_goto_first_child_for_position_wasm(this.tree[0]);
							unmarshalTreeCursor(this);
							return result === 1;
						}
						gotoNextSibling() {
							marshalTreeCursor(this);
							const result = C._ts_tree_cursor_goto_next_sibling_wasm(this.tree[0]);
							unmarshalTreeCursor(this);
							return result === 1;
						}
						gotoPreviousSibling() {
							marshalTreeCursor(this);
							const result = C._ts_tree_cursor_goto_previous_sibling_wasm(this.tree[0]);
							unmarshalTreeCursor(this);
							return result === 1;
						}
						gotoDescendant(goalDescendantindex) {
							marshalTreeCursor(this);
							C._ts_tree_cursor_goto_descendant_wasm(this.tree[0], goalDescendantindex);
							unmarshalTreeCursor(this);
						}
						gotoParent() {
							marshalTreeCursor(this);
							const result = C._ts_tree_cursor_goto_parent_wasm(this.tree[0]);
							unmarshalTreeCursor(this);
							return result === 1;
						}
					}
					class Language {
						constructor(internal, address) {
							assertInternal(internal);
							this[0] = address;
							this.types = new Array(C._ts_language_symbol_count(this[0]));
							for (let i = 0, n = this.types.length; i < n; i++) if (C._ts_language_symbol_type(this[0], i) < 2) this.types[i] = UTF8ToString(C._ts_language_symbol_name(this[0], i));
							this.fields = new Array(C._ts_language_field_count(this[0]) + 1);
							for (let i = 0, n = this.fields.length; i < n; i++) {
								const fieldName = C._ts_language_field_name_for_id(this[0], i);
								if (fieldName !== 0) this.fields[i] = UTF8ToString(fieldName);
								else this.fields[i] = null;
							}
						}
						get version() {
							return C._ts_language_version(this[0]);
						}
						get fieldCount() {
							return this.fields.length - 1;
						}
						get stateCount() {
							return C._ts_language_state_count(this[0]);
						}
						fieldIdForName(fieldName) {
							const result = this.fields.indexOf(fieldName);
							if (result !== -1) return result;
							else return null;
						}
						fieldNameForId(fieldId) {
							return this.fields[fieldId] || null;
						}
						idForNodeType(type, named) {
							const typeLength = lengthBytesUTF8(type);
							const typeAddress = C._malloc(typeLength + 1);
							stringToUTF8(type, typeAddress, typeLength + 1);
							const result = C._ts_language_symbol_for_name(this[0], typeAddress, typeLength, named);
							C._free(typeAddress);
							return result || null;
						}
						get nodeTypeCount() {
							return C._ts_language_symbol_count(this[0]);
						}
						nodeTypeForId(typeId) {
							const name = C._ts_language_symbol_name(this[0], typeId);
							return name ? UTF8ToString(name) : null;
						}
						nodeTypeIsNamed(typeId) {
							return C._ts_language_type_is_named_wasm(this[0], typeId) ? true : false;
						}
						nodeTypeIsVisible(typeId) {
							return C._ts_language_type_is_visible_wasm(this[0], typeId) ? true : false;
						}
						nextState(stateId, typeId) {
							return C._ts_language_next_state(this[0], stateId, typeId);
						}
						lookaheadIterator(stateId) {
							const address = C._ts_lookahead_iterator_new(this[0], stateId);
							if (address) return new LookaheadIterable(INTERNAL, address, this);
							return null;
						}
						query(source) {
							const sourceLength = lengthBytesUTF8(source);
							const sourceAddress = C._malloc(sourceLength + 1);
							stringToUTF8(source, sourceAddress, sourceLength + 1);
							const address = C._ts_query_new(this[0], sourceAddress, sourceLength, TRANSFER_BUFFER, TRANSFER_BUFFER + SIZE_OF_INT);
							if (!address) {
								const errorId = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
								const errorIndex = UTF8ToString(sourceAddress, getValue(TRANSFER_BUFFER, "i32")).length;
								const suffix = source.substr(errorIndex, 100).split("\n")[0];
								let word = suffix.match(QUERY_WORD_REGEX)[0];
								let error;
								switch (errorId) {
									case 2:
										error = /* @__PURE__ */ new RangeError(`Bad node name '${word}'`);
										break;
									case 3:
										error = /* @__PURE__ */ new RangeError(`Bad field name '${word}'`);
										break;
									case 4:
										error = /* @__PURE__ */ new RangeError(`Bad capture name @${word}`);
										break;
									case 5:
										error = /* @__PURE__ */ new TypeError(`Bad pattern structure at offset ${errorIndex}: '${suffix}'...`);
										word = "";
										break;
									default:
										error = /* @__PURE__ */ new SyntaxError(`Bad syntax at offset ${errorIndex}: '${suffix}'...`);
										word = "";
								}
								error.index = errorIndex;
								error.length = word.length;
								C._free(sourceAddress);
								throw error;
							}
							const stringCount = C._ts_query_string_count(address);
							const captureCount = C._ts_query_capture_count(address);
							const patternCount = C._ts_query_pattern_count(address);
							const captureNames = new Array(captureCount);
							const stringValues = new Array(stringCount);
							for (let i = 0; i < captureCount; i++) {
								const nameAddress = C._ts_query_capture_name_for_id(address, i, TRANSFER_BUFFER);
								const nameLength = getValue(TRANSFER_BUFFER, "i32");
								captureNames[i] = UTF8ToString(nameAddress, nameLength);
							}
							for (let i = 0; i < stringCount; i++) {
								const valueAddress = C._ts_query_string_value_for_id(address, i, TRANSFER_BUFFER);
								const nameLength = getValue(TRANSFER_BUFFER, "i32");
								stringValues[i] = UTF8ToString(valueAddress, nameLength);
							}
							const setProperties = new Array(patternCount);
							const assertedProperties = new Array(patternCount);
							const refutedProperties = new Array(patternCount);
							const predicates = new Array(patternCount);
							const textPredicates = new Array(patternCount);
							for (let i = 0; i < patternCount; i++) {
								const predicatesAddress = C._ts_query_predicates_for_pattern(address, i, TRANSFER_BUFFER);
								const stepCount = getValue(TRANSFER_BUFFER, "i32");
								predicates[i] = [];
								textPredicates[i] = [];
								const steps = [];
								let stepAddress = predicatesAddress;
								for (let j = 0; j < stepCount; j++) {
									const stepType = getValue(stepAddress, "i32");
									stepAddress += SIZE_OF_INT;
									const stepValueId = getValue(stepAddress, "i32");
									stepAddress += SIZE_OF_INT;
									if (stepType === PREDICATE_STEP_TYPE_CAPTURE) steps.push({
										type: "capture",
										name: captureNames[stepValueId]
									});
									else if (stepType === PREDICATE_STEP_TYPE_STRING) steps.push({
										type: "string",
										value: stringValues[stepValueId]
									});
									else if (steps.length > 0) {
										if (steps[0].type !== "string") throw new Error("Predicates must begin with a literal value");
										const operator = steps[0].value;
										let isPositive = true;
										let matchAll = true;
										let captureName;
										switch (operator) {
											case "any-not-eq?":
											case "not-eq?": isPositive = false;
											case "any-eq?":
											case "eq?":
												if (steps.length !== 3) throw new Error(`Wrong number of arguments to \`#${operator}\` predicate. Expected 2, got ${steps.length - 1}`);
												if (steps[1].type !== "capture") throw new Error(`First argument of \`#${operator}\` predicate must be a capture. Got "${steps[1].value}"`);
												matchAll = !operator.startsWith("any-");
												if (steps[2].type === "capture") {
													const captureName1 = steps[1].name;
													const captureName2 = steps[2].name;
													textPredicates[i].push((captures) => {
														const nodes1 = [];
														const nodes2 = [];
														for (const c of captures) {
															if (c.name === captureName1) nodes1.push(c.node);
															if (c.name === captureName2) nodes2.push(c.node);
														}
														const compare = (n1, n2, positive) => positive ? n1.text === n2.text : n1.text !== n2.text;
														return matchAll ? nodes1.every((n1) => nodes2.some((n2) => compare(n1, n2, isPositive))) : nodes1.some((n1) => nodes2.some((n2) => compare(n1, n2, isPositive)));
													});
												} else {
													captureName = steps[1].name;
													const stringValue = steps[2].value;
													const matches = (n) => n.text === stringValue;
													const doesNotMatch = (n) => n.text !== stringValue;
													textPredicates[i].push((captures) => {
														const nodes = [];
														for (const c of captures) if (c.name === captureName) nodes.push(c.node);
														const test = isPositive ? matches : doesNotMatch;
														return matchAll ? nodes.every(test) : nodes.some(test);
													});
												}
												break;
											case "any-not-match?":
											case "not-match?": isPositive = false;
											case "any-match?":
											case "match?":
												if (steps.length !== 3) throw new Error(`Wrong number of arguments to \`#${operator}\` predicate. Expected 2, got ${steps.length - 1}.`);
												if (steps[1].type !== "capture") throw new Error(`First argument of \`#${operator}\` predicate must be a capture. Got "${steps[1].value}".`);
												if (steps[2].type !== "string") throw new Error(`Second argument of \`#${operator}\` predicate must be a string. Got @${steps[2].value}.`);
												captureName = steps[1].name;
												const regex = new RegExp(steps[2].value);
												matchAll = !operator.startsWith("any-");
												textPredicates[i].push((captures) => {
													const nodes = [];
													for (const c of captures) if (c.name === captureName) nodes.push(c.node.text);
													const test = (text, positive) => positive ? regex.test(text) : !regex.test(text);
													if (nodes.length === 0) return !isPositive;
													return matchAll ? nodes.every((text) => test(text, isPositive)) : nodes.some((text) => test(text, isPositive));
												});
												break;
											case "set!":
												if (steps.length < 2 || steps.length > 3) throw new Error(`Wrong number of arguments to \`#set!\` predicate. Expected 1 or 2. Got ${steps.length - 1}.`);
												if (steps.some((s) => s.type !== "string")) throw new Error(`Arguments to \`#set!\` predicate must be a strings.".`);
												if (!setProperties[i]) setProperties[i] = {};
												setProperties[i][steps[1].value] = steps[2] ? steps[2].value : null;
												break;
											case "is?":
											case "is-not?":
												if (steps.length < 2 || steps.length > 3) throw new Error(`Wrong number of arguments to \`#${operator}\` predicate. Expected 1 or 2. Got ${steps.length - 1}.`);
												if (steps.some((s) => s.type !== "string")) throw new Error(`Arguments to \`#${operator}\` predicate must be a strings.".`);
												const properties = operator === "is?" ? assertedProperties : refutedProperties;
												if (!properties[i]) properties[i] = {};
												properties[i][steps[1].value] = steps[2] ? steps[2].value : null;
												break;
											case "not-any-of?": isPositive = false;
											case "any-of?":
												if (steps.length < 2) throw new Error(`Wrong number of arguments to \`#${operator}\` predicate. Expected at least 1. Got ${steps.length - 1}.`);
												if (steps[1].type !== "capture") throw new Error(`First argument of \`#${operator}\` predicate must be a capture. Got "${steps[1].value}".`);
												for (let i = 2; i < steps.length; i++) if (steps[i].type !== "string") throw new Error(`Arguments to \`#${operator}\` predicate must be a strings.".`);
												captureName = steps[1].name;
												const values = steps.slice(2).map((s) => s.value);
												textPredicates[i].push((captures) => {
													const nodes = [];
													for (const c of captures) if (c.name === captureName) nodes.push(c.node.text);
													if (nodes.length === 0) return !isPositive;
													return nodes.every((text) => values.includes(text)) === isPositive;
												});
												break;
											default: predicates[i].push({
												operator,
												operands: steps.slice(1)
											});
										}
										steps.length = 0;
									}
								}
								Object.freeze(setProperties[i]);
								Object.freeze(assertedProperties[i]);
								Object.freeze(refutedProperties[i]);
							}
							C._free(sourceAddress);
							return new Query(INTERNAL, address, captureNames, textPredicates, predicates, Object.freeze(setProperties), Object.freeze(assertedProperties), Object.freeze(refutedProperties));
						}
						static load(input) {
							let bytes;
							if (input instanceof Uint8Array) bytes = Promise.resolve(input);
							else {
								const url = input;
								if (typeof process !== "undefined" && process.versions && process.versions.node) {
									const fs = require_browser_external_fs();
									bytes = Promise.resolve(fs.readFileSync(url));
								} else bytes = fetch(url).then((response) => response.arrayBuffer().then((buffer) => {
									if (response.ok) return new Uint8Array(buffer);
									else {
										const body = new TextDecoder("utf-8").decode(buffer);
										throw new Error(`Language.load failed with status ${response.status}.\n\n${body}`);
									}
								}));
							}
							return bytes.then((bytes) => loadWebAssemblyModule(bytes, { loadAsync: true })).then((mod) => {
								const symbolNames = Object.keys(mod);
								const functionName = symbolNames.find((key) => LANGUAGE_FUNCTION_REGEX.test(key) && !key.includes("external_scanner_"));
								if (!functionName) console.log(`Couldn't find language function in WASM file. Symbols:\n${JSON.stringify(symbolNames, null, 2)}`);
								const languageAddress = mod[functionName]();
								return new Language(INTERNAL, languageAddress);
							});
						}
					}
					class LookaheadIterable {
						constructor(internal, address, language) {
							assertInternal(internal);
							this[0] = address;
							this.language = language;
						}
						get currentTypeId() {
							return C._ts_lookahead_iterator_current_symbol(this[0]);
						}
						get currentType() {
							return this.language.types[this.currentTypeId] || "ERROR";
						}
						delete() {
							C._ts_lookahead_iterator_delete(this[0]);
							this[0] = 0;
						}
						resetState(stateId) {
							return C._ts_lookahead_iterator_reset_state(this[0], stateId);
						}
						reset(language, stateId) {
							if (C._ts_lookahead_iterator_reset(this[0], language[0], stateId)) {
								this.language = language;
								return true;
							}
							return false;
						}
						[Symbol.iterator]() {
							const self = this;
							return { next() {
								if (C._ts_lookahead_iterator_next(self[0])) return {
									done: false,
									value: self.currentType
								};
								return {
									done: true,
									value: ""
								};
							} };
						}
					}
					class Query {
						constructor(internal, address, captureNames, textPredicates, predicates, setProperties, assertedProperties, refutedProperties) {
							assertInternal(internal);
							this[0] = address;
							this.captureNames = captureNames;
							this.textPredicates = textPredicates;
							this.predicates = predicates;
							this.setProperties = setProperties;
							this.assertedProperties = assertedProperties;
							this.refutedProperties = refutedProperties;
							this.exceededMatchLimit = false;
						}
						delete() {
							C._ts_query_delete(this[0]);
							this[0] = 0;
						}
						matches(node, { startPosition = ZERO_POINT, endPosition = ZERO_POINT, startIndex = 0, endIndex = 0, matchLimit = 0xffffffff, maxStartDepth = 0xffffffff, timeoutMicros = 0 } = {}) {
							if (typeof matchLimit !== "number") throw new Error("Arguments must be numbers");
							marshalNode(node);
							C._ts_query_matches_wasm(this[0], node.tree[0], startPosition.row, startPosition.column, endPosition.row, endPosition.column, startIndex, endIndex, matchLimit, maxStartDepth, timeoutMicros);
							const rawCount = getValue(TRANSFER_BUFFER, "i32");
							const startAddress = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
							const didExceedMatchLimit = getValue(TRANSFER_BUFFER + 2 * SIZE_OF_INT, "i32");
							const result = new Array(rawCount);
							this.exceededMatchLimit = Boolean(didExceedMatchLimit);
							let filteredCount = 0;
							let address = startAddress;
							for (let i = 0; i < rawCount; i++) {
								const pattern = getValue(address, "i32");
								address += SIZE_OF_INT;
								const captureCount = getValue(address, "i32");
								address += SIZE_OF_INT;
								const captures = new Array(captureCount);
								address = unmarshalCaptures(this, node.tree, address, captures);
								if (this.textPredicates[pattern].every((p) => p(captures))) {
									result[filteredCount] = {
										pattern,
										captures
									};
									const setProperties = this.setProperties[pattern];
									if (setProperties) result[filteredCount].setProperties = setProperties;
									const assertedProperties = this.assertedProperties[pattern];
									if (assertedProperties) result[filteredCount].assertedProperties = assertedProperties;
									const refutedProperties = this.refutedProperties[pattern];
									if (refutedProperties) result[filteredCount].refutedProperties = refutedProperties;
									filteredCount++;
								}
							}
							result.length = filteredCount;
							C._free(startAddress);
							return result;
						}
						captures(node, { startPosition = ZERO_POINT, endPosition = ZERO_POINT, startIndex = 0, endIndex = 0, matchLimit = 0xffffffff, maxStartDepth = 0xffffffff, timeoutMicros = 0 } = {}) {
							if (typeof matchLimit !== "number") throw new Error("Arguments must be numbers");
							marshalNode(node);
							C._ts_query_captures_wasm(this[0], node.tree[0], startPosition.row, startPosition.column, endPosition.row, endPosition.column, startIndex, endIndex, matchLimit, maxStartDepth, timeoutMicros);
							const count = getValue(TRANSFER_BUFFER, "i32");
							const startAddress = getValue(TRANSFER_BUFFER + SIZE_OF_INT, "i32");
							const didExceedMatchLimit = getValue(TRANSFER_BUFFER + 2 * SIZE_OF_INT, "i32");
							const result = [];
							this.exceededMatchLimit = Boolean(didExceedMatchLimit);
							const captures = [];
							let address = startAddress;
							for (let i = 0; i < count; i++) {
								const pattern = getValue(address, "i32");
								address += SIZE_OF_INT;
								const captureCount = getValue(address, "i32");
								address += SIZE_OF_INT;
								const captureIndex = getValue(address, "i32");
								address += SIZE_OF_INT;
								captures.length = captureCount;
								address = unmarshalCaptures(this, node.tree, address, captures);
								if (this.textPredicates[pattern].every((p) => p(captures))) {
									const capture = captures[captureIndex];
									const setProperties = this.setProperties[pattern];
									if (setProperties) capture.setProperties = setProperties;
									const assertedProperties = this.assertedProperties[pattern];
									if (assertedProperties) capture.assertedProperties = assertedProperties;
									const refutedProperties = this.refutedProperties[pattern];
									if (refutedProperties) capture.refutedProperties = refutedProperties;
									result.push(capture);
								}
							}
							C._free(startAddress);
							return result;
						}
						predicatesForPattern(patternIndex) {
							return this.predicates[patternIndex];
						}
						disableCapture(captureName) {
							const captureNameLength = lengthBytesUTF8(captureName);
							const captureNameAddress = C._malloc(captureNameLength + 1);
							stringToUTF8(captureName, captureNameAddress, captureNameLength + 1);
							C._ts_query_disable_capture(this[0], captureNameAddress, captureNameLength);
							C._free(captureNameAddress);
						}
						didExceedMatchLimit() {
							return this.exceededMatchLimit;
						}
					}
					function getText(tree, startIndex, endIndex) {
						const length = endIndex - startIndex;
						let result = tree.textCallback(startIndex, null, endIndex);
						startIndex += result.length;
						while (startIndex < endIndex) {
							const string = tree.textCallback(startIndex, null, endIndex);
							if (string && string.length > 0) {
								startIndex += string.length;
								result += string;
							} else break;
						}
						if (startIndex > endIndex) result = result.slice(0, length);
						return result;
					}
					function unmarshalCaptures(query, tree, address, result) {
						for (let i = 0, n = result.length; i < n; i++) {
							const captureIndex = getValue(address, "i32");
							address += SIZE_OF_INT;
							const node = unmarshalNode(tree, address);
							address += SIZE_OF_NODE;
							result[i] = {
								name: query.captureNames[captureIndex],
								node
							};
						}
						return address;
					}
					function assertInternal(x) {
						if (x !== INTERNAL) throw new Error("Illegal constructor");
					}
					function isPoint(point) {
						return point && typeof point.row === "number" && typeof point.column === "number";
					}
					function marshalNode(node) {
						let address = TRANSFER_BUFFER;
						setValue(address, node.id, "i32");
						address += SIZE_OF_INT;
						setValue(address, node.startIndex, "i32");
						address += SIZE_OF_INT;
						setValue(address, node.startPosition.row, "i32");
						address += SIZE_OF_INT;
						setValue(address, node.startPosition.column, "i32");
						address += SIZE_OF_INT;
						setValue(address, node[0], "i32");
					}
					function unmarshalNode(tree, address = TRANSFER_BUFFER) {
						const id = getValue(address, "i32");
						address += SIZE_OF_INT;
						if (id === 0) return null;
						const index = getValue(address, "i32");
						address += SIZE_OF_INT;
						const row = getValue(address, "i32");
						address += SIZE_OF_INT;
						const column = getValue(address, "i32");
						address += SIZE_OF_INT;
						const other = getValue(address, "i32");
						const result = new Node(INTERNAL, tree);
						result.id = id;
						result.startIndex = index;
						result.startPosition = {
							row,
							column
						};
						result[0] = other;
						return result;
					}
					function marshalTreeCursor(cursor, address = TRANSFER_BUFFER) {
						setValue(address + 0 * SIZE_OF_INT, cursor[0], "i32");
						setValue(address + 1 * SIZE_OF_INT, cursor[1], "i32");
						setValue(address + 2 * SIZE_OF_INT, cursor[2], "i32");
						setValue(address + 3 * SIZE_OF_INT, cursor[3], "i32");
					}
					function unmarshalTreeCursor(cursor) {
						cursor[0] = getValue(TRANSFER_BUFFER + 0 * SIZE_OF_INT, "i32");
						cursor[1] = getValue(TRANSFER_BUFFER + 1 * SIZE_OF_INT, "i32");
						cursor[2] = getValue(TRANSFER_BUFFER + 2 * SIZE_OF_INT, "i32");
						cursor[3] = getValue(TRANSFER_BUFFER + 3 * SIZE_OF_INT, "i32");
					}
					function marshalPoint(address, point) {
						setValue(address, point.row, "i32");
						setValue(address + SIZE_OF_INT, point.column, "i32");
					}
					function unmarshalPoint(address) {
						return {
							row: getValue(address, "i32") >>> 0,
							column: getValue(address + SIZE_OF_INT, "i32") >>> 0
						};
					}
					function marshalRange(address, range) {
						marshalPoint(address, range.startPosition);
						address += SIZE_OF_POINT;
						marshalPoint(address, range.endPosition);
						address += SIZE_OF_POINT;
						setValue(address, range.startIndex, "i32");
						address += SIZE_OF_INT;
						setValue(address, range.endIndex, "i32");
						address += SIZE_OF_INT;
					}
					function unmarshalRange(address) {
						const result = {};
						result.startPosition = unmarshalPoint(address);
						address += SIZE_OF_POINT;
						result.endPosition = unmarshalPoint(address);
						address += SIZE_OF_POINT;
						result.startIndex = getValue(address, "i32") >>> 0;
						address += SIZE_OF_INT;
						result.endIndex = getValue(address, "i32") >>> 0;
						return result;
					}
					function marshalEdit(edit) {
						let address = TRANSFER_BUFFER;
						marshalPoint(address, edit.startPosition);
						address += SIZE_OF_POINT;
						marshalPoint(address, edit.oldEndPosition);
						address += SIZE_OF_POINT;
						marshalPoint(address, edit.newEndPosition);
						address += SIZE_OF_POINT;
						setValue(address, edit.startIndex, "i32");
						address += SIZE_OF_INT;
						setValue(address, edit.oldEndIndex, "i32");
						address += SIZE_OF_INT;
						setValue(address, edit.newEndIndex, "i32");
						address += SIZE_OF_INT;
					}
					for (const name of Object.getOwnPropertyNames(ParserImpl.prototype)) Object.defineProperty(Parser.prototype, name, {
						value: ParserImpl.prototype[name],
						enumerable: false,
						writable: false
					});
					Parser.Language = Language;
					Module.onRuntimeInitialized = () => {
						ParserImpl.init();
						resolveInitPromise();
					};
				});
			}
		}
		return Parser;
	}();
	if (typeof exports === "object") module.exports = TreeSitter;
}));
// node_modules/curlconverter/dist/src/shell/webParser.js
var import_tree_sitter = /* @__PURE__ */ __toESM(require_tree_sitter(), 1);
await import_tree_sitter.default.init({ locateFile(scriptName, scriptDirectory) {
	return "/" + scriptName;
} });
var Bash = await import_tree_sitter.default.Language.load("/tree-sitter-bash.wasm");
var parser = new import_tree_sitter.default();
parser.setLanguage(Bash);
// node_modules/curlconverter/dist/src/Warnings.js
function warnf(global_, warning) {
	global_.warnings.push(warning);
}
function underline(node, startIndex, endIndex, curlCommand) {
	if (startIndex === endIndex) endIndex++;
	let lineStart = startIndex;
	if (startIndex > 0) lineStart = curlCommand.lastIndexOf("\n", startIndex - 1) + 1;
	let underlineLength = endIndex - startIndex;
	let lineEnd = curlCommand.indexOf("\n", startIndex);
	if (lineEnd === -1) lineEnd = curlCommand.length;
	else if (lineEnd < endIndex) underlineLength = lineEnd - startIndex + 1;
	const line = curlCommand.slice(lineStart, lineEnd);
	const underline = " ".repeat(startIndex - lineStart) + "^".repeat(underlineLength);
	return line + "\n" + underline;
}
function underlineCursor(node, curlCommand) {
	return underline(node, node.startIndex, node.endIndex, curlCommand);
}
function underlineNode(node, curlCommand) {
	const command = node.tree.rootNode;
	let startIndex = node.startIndex;
	let endIndex = node.endIndex;
	if (!curlCommand) {
		curlCommand = command.text;
		startIndex -= command.startIndex;
		endIndex -= command.startIndex;
	}
	return underline(node, startIndex, endIndex, curlCommand);
}
function warnIfPartsIgnored(request, warnings, support) {
	if (request.urls.length > 1 && !(support === null || support === void 0 ? void 0 : support.multipleUrls)) warnings.push(["multiple-urls", "found " + request.urls.length + " URLs, only the first one will be used: " + request.urls.map((u) => JSON.stringify(u.originalUrl.toString())).join(", ")]);
	if (request.dataReadsFile && !(support === null || support === void 0 ? void 0 : support.dataReadsFile)) warnings.push(["unsafe-data", "the generated data content is wrong, " + JSON.stringify("@" + request.dataReadsFile) + " means read the file " + JSON.stringify(request.dataReadsFile)]);
	if (request.urls[0].queryReadsFile && !(support === null || support === void 0 ? void 0 : support.queryReadsFile)) warnings.push(["unsafe-query", "the generated URL query string is wrong, " + JSON.stringify("@" + request.urls[0].queryReadsFile) + " means read the file " + JSON.stringify(request.urls[0].queryReadsFile)]);
	if (request.cookieFiles && !(support === null || support === void 0 ? void 0 : support.cookieFiles)) warnings.push(["cookie-files", "passing a file for --cookie/-b is not supported: " + request.cookieFiles.map((c) => JSON.stringify(c.toString())).join(", ")]);
}
// node_modules/curlconverter/dist/src/shell/tokenizer.js
var BACKSLASHES = /\\./gs;
function removeBackslash(m) {
	return m.charAt(1) === "\n" ? "" : m.charAt(1);
}
function removeBackslashes(str) {
	return str.replace(BACKSLASHES, removeBackslash);
}
var DOUBLE_QUOTE_BACKSLASHES = /\\[\\$`"\n]/gs;
function removeDoubleQuoteBackslashes(str) {
	return str.replace(DOUBLE_QUOTE_BACKSLASHES, removeBackslash);
}
var ANSI_BACKSLASHES = /\\(\\|a|b|e|E|f|n|r|t|v|'|"|\?|[0-7]{1,3}|x[0-9A-Fa-f]{1,2}|u[0-9A-Fa-f]{1,4}|U[0-9A-Fa-f]{1,8}|c.)/gs;
function removeAnsiCBackslashes(str) {
	function unescapeChar(m) {
		switch (m.charAt(1)) {
			case "\\": return "\\";
			case "a": return "\x07";
			case "b": return "\b";
			case "e":
			case "E": return "\x1B";
			case "f": return "\f";
			case "n": return "\n";
			case "r": return "\r";
			case "t": return "	";
			case "v": return "\v";
			case "'": return "'";
			case "\"": return "\"";
			case "?": return "?";
			case "c":
				if (m.codePointAt(2) > 127) throw new CCError("non-ASCII control character in ANSI-C quoted string: \"\\u{" + m.codePointAt(2).toString(16) + "}\"");
				return m[2] === "?" ? "" : String.fromCodePoint(m[2].toUpperCase().codePointAt(0) & 31);
			case "x":
			case "u":
			case "U": return String.fromCodePoint(parseInt(m.slice(2), 16));
			case "0":
			case "1":
			case "2":
			case "3":
			case "4":
			case "5":
			case "6":
			case "7": return String.fromCodePoint(parseInt(m.slice(1), 8) % 256);
			default: throw new CCError("unhandled character in ANSI-C escape code: " + JSON.stringify(m));
		}
	}
	return str.replace(ANSI_BACKSLASHES, unescapeChar);
}
function toTokens(node, curlCommand, warnings) {
	let vals = [];
	switch (node.type) {
		case "$": return ["$"];
		case "word":
		case "number": return [removeBackslashes(node.text)];
		case "raw_string": return [node.text.slice(1, -1)];
		case "ansi_c_string": return [removeAnsiCBackslashes(node.text.slice(2, -1))];
		case "string":
		case "translated_string": {
			let res = "";
			for (const child of node.namedChildren) if (child.type === "string_content") res += removeDoubleQuoteBackslashes(child.text);
			else {
				const subVal = toTokens(child, curlCommand, warnings);
				if (typeof subVal === "string") res += subVal;
				else {
					if (res) {
						vals.push(res);
						res = "";
					}
					vals = vals.concat(subVal);
				}
			}
			if (res || vals.length === 0) vals.push(res);
			return vals;
		}
		case "simple_expansion":
			warnings.push(["expansion", "found environment variable\n" + underlineNode(node, curlCommand)]);
			if (node.firstNamedChild && node.firstNamedChild.type === "special_variable_name") warnings.push(["special_variable_name", node.text + " is a special Bash variable\n" + underlineNode(node.firstNamedChild, curlCommand)]);
			return [{
				type: "variable",
				value: node.text.slice(1),
				text: node.text,
				syntaxNode: node
			}];
		case "expansion":
			warnings.push(["expansion", "found expansion expression\n" + underlineNode(node, curlCommand)]);
			return [{
				type: "variable",
				value: node.text.slice(2, -1),
				text: node.text,
				syntaxNode: node
			}];
		case "command_substitution":
			warnings.push(["expansion", "found command substitution expression\n" + underlineNode(node, curlCommand)]);
			return [{
				type: "command",
				value: node.text.slice(node.text.startsWith("$(") ? 2 : 1, -1),
				text: node.text,
				syntaxNode: node
			}];
		case "concatenation": {
			let prevEnd = 0;
			let res = "";
			for (const child of node.children) {
				res += node.text.slice(prevEnd, child.startIndex - node.startIndex);
				prevEnd = child.endIndex - node.startIndex;
				const subVal = toTokens(child, curlCommand, warnings);
				if (typeof subVal === "string") res += subVal;
				else {
					if (res) {
						vals.push(res);
						res = "";
					}
					vals = vals.concat(subVal);
				}
			}
			res += node.text.slice(prevEnd);
			if (res || vals.length === 0) vals.push(res);
			return vals;
		}
		default: throw new CCError("unexpected syntax node type " + JSON.stringify(node.type) + ". Must be one of \"word\", \"number\", \"string\", \"raw_string\", \"ansi_c_string\", \"expansion\", \"simple_expansion\", \"translated_string\", \"command_substitution\" or \"concatenation\"\n" + underlineNode(node, curlCommand));
	}
}
function toWord(node, curlCommand, warnings) {
	return new Word(toTokens(node, curlCommand, warnings));
}
function* traverseLookingForBadNodes(tree) {
	const cursor = tree.walk();
	let reachedRoot = false;
	while (!reachedRoot) {
		if (cursor.nodeType === "ERROR" || cursor.nodeIsMissing) yield cursor;
		if (cursor.gotoFirstChild()) continue;
		if (cursor.gotoNextSibling()) continue;
		let retracing = true;
		while (retracing) {
			if (!cursor.gotoParent()) {
				retracing = false;
				reachedRoot = true;
			}
			if (cursor.gotoNextSibling()) retracing = false;
		}
	}
}
function warnAboutBadNodes(ast, curlCommand, warnings) {
	const maxShown = 3;
	let count = 0;
	for (const badNode of traverseLookingForBadNodes(ast)) {
		if (count < maxShown) {
			let underlinedNode = "";
			try {
				underlinedNode = ":\n" + underlineCursor(badNode, curlCommand);
			} catch (_a) {}
			const line = badNode.startPosition.row;
			const column = badNode.startPosition.column;
			warnings.push(["bash", `Bash parsing error on line ${line + 1}` + (column !== 0 ? `, column ${column + 1}` : "") + underlinedNode]);
		}
		count += 1;
	}
	const extra = count - maxShown;
	if (extra > 0) warnings.push(["bash", `${extra} more Bash parsing error${extra > 1 ? "s" : ""} omitted`]);
}
function warnAboutUselessBackslash(n, curlCommandLines, warnings) {
	const lastCommandLine = curlCommandLines[n.endPosition.row];
	const impromperBackslash = lastCommandLine.match(/\\\s+$/);
	if (impromperBackslash && curlCommandLines.length > n.endPosition.row + 1 && impromperBackslash.index !== void 0) warnings.push(["unescaped-newline", "The trailling '\\' on line " + (n.endPosition.row + 1) + " is followed by whitespace, so it won't escape the newline after it:\n" + lastCommandLine + "\n" + " ".repeat(impromperBackslash.index) + "^".repeat(impromperBackslash[0].length)]);
}
function extractRedirect(node, curlCommand, warnings) {
	if (!node.namedChildCount) throw new CCError("got empty \"redirected_statement\" AST node");
	let stdin, stdinFile;
	const [command, ...redirects] = node.namedChildren;
	if (command.type !== "command") throw new CCError("got \"redirected_statement\" AST node whose first child is not a \"command\", got " + command.type + " instead\n" + underlineNode(command, curlCommand));
	if (node.childCount < 2) throw new CCError("got \"redirected_statement\" AST node with only one child - no redirect");
	if (redirects.length > 1) warnings.push(["multiple-redirects", "found " + redirects.length + " redirect nodes. Only the first one will be used:\n" + underlineNode(redirects[1], curlCommand)]);
	const redirect = redirects[0];
	if (redirect.type === "file_redirect") {
		const destination = redirect.childForFieldName("destination");
		if (!destination) throw new CCError("got \"file_redirect\" AST node with no \"destination\" child");
		stdinFile = toWord(destination, curlCommand, warnings);
	} else if (redirect.type === "heredoc_redirect") {
		const heredocBody = redirect.descendantsOfType("heredoc_body")[0];
		if (!heredocBody) throw new CCError("got \"redirected_statement\" AST node without heredoc_body");
		stdin = new Word(heredocBody.text);
	} else if (redirect.type === "herestring_redirect") {
		if (redirect.namedChildCount < 1 || !redirect.firstNamedChild) throw new CCError("got \"redirected_statement\" AST node with empty herestring");
		stdin = toWord(redirect.firstNamedChild, curlCommand, warnings);
	} else throw new CCError("got \"redirected_statement\" AST node whose second child is not one of \"file_redirect\", \"heredoc_redirect\" or \"herestring_redirect\", got " + command.type + " instead");
	return [
		command,
		stdin,
		stdinFile
	];
}
function _findCurlInPipeline(node, curlCommand, warnings) {
	let command, stdin, stdinFile;
	for (const child of node.namedChildren) if (child.type === "command") {
		const commandName = child.namedChildren[0];
		if (commandName.type !== "command_name") throw new CCError("got \"command\" AST node whose first child is not a \"command_name\", got " + commandName.type + " instead\n" + underlineNode(commandName, curlCommand));
		const commandNameWord = commandName.namedChildren[0];
		if (commandNameWord.type !== "word") throw new CCError("got \"command_name\" AST node whose first child is not a \"word\", got " + commandNameWord.type + " instead\n" + underlineNode(commandNameWord, curlCommand));
		if (commandNameWord.text === "curl") {
			if (!command) command = child;
			else warnings.push(["multiple-curl-in-pipeline", "found multiple curl commands in pipeline:\n" + underlineNode(child, curlCommand)]);
		}
	} else if (child.type === "redirected_statement") {
		const [redirCommand, redirStdin, redirStdinFile] = extractRedirect(child, curlCommand, warnings);
		if (redirCommand.namedChildren[0].text === "curl") {
			if (!command) [command, stdin, stdinFile] = [
				redirCommand,
				redirStdin,
				redirStdinFile
			];
			else warnings.push(["multiple-curl-in-pipeline", "found multiple curl commands in pipeline:\n" + underlineNode(redirCommand, curlCommand)]);
		}
	} else if (child.type === "pipeline") {
		const [nestedCommand, nestedStdin, nestedStdinFile] = _findCurlInPipeline(child, curlCommand, warnings);
		if (!nestedCommand) continue;
		if (nestedCommand.namedChildren[0].text === "curl") {
			if (!command) [command, stdin, stdinFile] = [
				nestedCommand,
				nestedStdin,
				nestedStdinFile
			];
			else warnings.push(["multiple-curl-in-pipeline", "found multiple curl commands in pipeline:\n" + underlineNode(nestedCommand, curlCommand)]);
		}
	}
	return [
		command,
		stdin,
		stdinFile
	];
}
function findCurlInPipeline(node, curlCommand, warnings) {
	const [command, stdin, stdinFile] = _findCurlInPipeline(node, curlCommand, warnings);
	if (!command) throw new CCError("could not find curl command in pipeline\n" + underlineNode(node, curlCommand));
	return [
		command,
		stdin,
		stdinFile
	];
}
function extractCommandNodes(ast, curlCommand, warnings) {
	if (ast.rootNode.type !== "program") throw new CCError("expected a \"program\" top-level AST node, got " + ast.rootNode.type + " instead");
	if (ast.rootNode.namedChildCount < 1 || !ast.rootNode.namedChildren) throw new CCError("empty \"program\" node");
	const curlCommandLines = curlCommand.split("\n");
	let sawComment = false;
	const commands = [];
	for (const n of ast.rootNode.namedChildren) switch (n.type) {
		case "comment":
			sawComment = true;
			continue;
		case "command":
			commands.push([
				n,
				void 0,
				void 0
			]);
			warnAboutUselessBackslash(n, curlCommandLines, warnings);
			break;
		case "redirected_statement":
			commands.push(extractRedirect(n, curlCommand, warnings));
			warnAboutUselessBackslash(n, curlCommandLines, warnings);
			break;
		case "pipeline":
			commands.push(findCurlInPipeline(n, curlCommand, warnings));
			warnAboutUselessBackslash(n, curlCommandLines, warnings);
			break;
		case "heredoc_body": continue;
		case "ERROR": throw new CCError(`Bash parsing error on line ${n.startPosition.row + 1}:\n` + underlineNode(n, curlCommand));
		default: throw new CCError("found " + JSON.stringify(n.type) + " AST node, only \"command\", \"pipeline\" or \"redirected_statement\" are supported\n" + underlineNode(n, curlCommand));
	}
	if (!commands.length) throw new CCError("expected a \"command\" or \"redirected_statement\" AST node" + (sawComment ? ", only found \"comment\" nodes" : ""));
	return commands;
}
function toNameAndArgv(command, curlCommand, warnings) {
	if (command.childCount < 1) throw new CCError("empty \"command\" node\n" + underlineNode(command, curlCommand));
	const name = command.childForFieldName("name");
	const args = command.childrenForFieldName("argument");
	if (!name) throw new CCError("found \"command\" AST node with no \"command_name\" child\n" + underlineNode(command, curlCommand));
	return [name, args];
}
function nameToWord(name, curlCommand, warnings) {
	if (name.childCount < 1 || !name.firstChild) throw new CCError("found empty \"command_name\" AST node\n" + underlineNode(name, curlCommand));
	else if (name.childCount > 1) warnings.push(["extra-command_name-children", "expected \"command_name\" node to only have one child but it has " + name.childCount]);
	const nameNode = name.firstChild;
	const nameWord = toWord(nameNode, curlCommand, warnings);
	const nameWordStr = nameWord.toString();
	const cmdNameShellToken = firstShellToken(nameWord);
	if (cmdNameShellToken) {
		if (nameWordStr !== "$curl") throw new CCError("expected command name to be a simple value but found a " + cmdNameShellToken.type + "\n" + underlineNode(cmdNameShellToken.syntaxNode, curlCommand));
	} else if (nameWordStr.trim() !== "curl") {
		const c = nameWordStr.trim();
		if (!c) throw new CCError("found command without a command_name\n" + underlineNode(nameNode, curlCommand));
		throw new CCError("command should begin with \"curl\" but instead begins with " + JSON.stringify(clip(c)) + "\n" + underlineNode(nameNode, curlCommand));
	}
	return nameWord;
}
function tokenize(curlCommand, warnings = []) {
	const ast = parser.parse(curlCommand);
	warnAboutBadNodes(ast, curlCommand, warnings);
	const commandNodes = extractCommandNodes(ast, curlCommand, warnings);
	const commands = [];
	for (const [command, stdin, stdinFile] of commandNodes) {
		const [name, argv] = toNameAndArgv(command, curlCommand, warnings);
		commands.push([
			[nameToWord(name, curlCommand, warnings), ...argv.map((arg) => toWord(arg, curlCommand, warnings))],
			stdin,
			stdinFile
		]);
	}
	return commands;
}
// node_modules/curlconverter/dist/src/curl/auth.js
var CURLAUTH_BASIC = 1;
var CURLAUTH_DIGEST = 2;
var CURLAUTH_NEGOTIATE = 4;
var CURLAUTH_NTLM = 8;
var CURLAUTH_NTLM_WB = 32;
var CURLAUTH_BEARER = 64;
var CURLAUTH_AWS_SIGV4 = 128;
var CURLAUTH_ANY = -17;
function pickAuth(mask) {
	if (mask === -17) return "basic";
	for (const [auth, authName] of [
		[4, "negotiate"],
		[64, "bearer"],
		[2, "digest"],
		[8, "ntlm"],
		[32, "ntlm-wb"],
		[1, "basic"],
		[128, "aws-sigv4"]
	]) if (mask & auth) return authName;
	return "none";
}
// node_modules/curlconverter/dist/src/curl/opts.js
var curlLongOpts = {
	"url": {
		type: "string",
		name: "url"
	},
	"dns-ipv4-addr": {
		type: "string",
		name: "dns-ipv4-addr"
	},
	"dns-ipv6-addr": {
		type: "string",
		name: "dns-ipv6-addr"
	},
	"random-file": {
		type: "string",
		name: "random-file"
	},
	"egd-file": {
		type: "string",
		name: "egd-file"
	},
	"oauth2-bearer": {
		type: "string",
		name: "oauth2-bearer"
	},
	"connect-timeout": {
		type: "string",
		name: "connect-timeout"
	},
	"doh-url": {
		type: "string",
		name: "doh-url"
	},
	"ciphers": {
		type: "string",
		name: "ciphers"
	},
	"dns-interface": {
		type: "string",
		name: "dns-interface"
	},
	"disable-epsv": {
		type: "bool",
		name: "disable-epsv"
	},
	"no-disable-epsv": {
		type: "bool",
		name: "disable-epsv",
		expand: false
	},
	"disallow-username-in-url": {
		type: "bool",
		name: "disallow-username-in-url"
	},
	"no-disallow-username-in-url": {
		type: "bool",
		name: "disallow-username-in-url",
		expand: false
	},
	"epsv": {
		type: "bool",
		name: "epsv"
	},
	"no-epsv": {
		type: "bool",
		name: "epsv",
		expand: false
	},
	"dns-servers": {
		type: "string",
		name: "dns-servers"
	},
	"trace": {
		type: "string",
		name: "trace"
	},
	"npn": {
		type: "bool",
		name: "npn"
	},
	"no-npn": {
		type: "bool",
		name: "npn",
		expand: false
	},
	"trace-ascii": {
		type: "string",
		name: "trace-ascii"
	},
	"alpn": {
		type: "bool",
		name: "alpn"
	},
	"no-alpn": {
		type: "bool",
		name: "alpn",
		expand: false
	},
	"limit-rate": {
		type: "string",
		name: "limit-rate"
	},
	"rate": {
		type: "string",
		name: "rate"
	},
	"compressed": {
		type: "bool",
		name: "compressed"
	},
	"no-compressed": {
		type: "bool",
		name: "compressed",
		expand: false
	},
	"tr-encoding": {
		type: "bool",
		name: "tr-encoding"
	},
	"no-tr-encoding": {
		type: "bool",
		name: "tr-encoding",
		expand: false
	},
	"digest": {
		type: "bool",
		name: "digest"
	},
	"no-digest": {
		type: "bool",
		name: "digest",
		expand: false
	},
	"negotiate": {
		type: "bool",
		name: "negotiate"
	},
	"no-negotiate": {
		type: "bool",
		name: "negotiate",
		expand: false
	},
	"ntlm": {
		type: "bool",
		name: "ntlm"
	},
	"no-ntlm": {
		type: "bool",
		name: "ntlm",
		expand: false
	},
	"ntlm-wb": {
		type: "bool",
		name: "ntlm-wb"
	},
	"no-ntlm-wb": {
		type: "bool",
		name: "ntlm-wb",
		expand: false
	},
	"basic": {
		type: "bool",
		name: "basic"
	},
	"no-basic": {
		type: "bool",
		name: "basic",
		expand: false
	},
	"anyauth": {
		type: "bool",
		name: "anyauth"
	},
	"no-anyauth": {
		type: "bool",
		name: "anyauth",
		expand: false
	},
	"wdebug": {
		type: "bool",
		name: "wdebug"
	},
	"no-wdebug": {
		type: "bool",
		name: "wdebug",
		expand: false
	},
	"ftp-create-dirs": {
		type: "bool",
		name: "ftp-create-dirs"
	},
	"no-ftp-create-dirs": {
		type: "bool",
		name: "ftp-create-dirs",
		expand: false
	},
	"create-dirs": {
		type: "bool",
		name: "create-dirs"
	},
	"no-create-dirs": {
		type: "bool",
		name: "create-dirs",
		expand: false
	},
	"create-file-mode": {
		type: "string",
		name: "create-file-mode"
	},
	"max-redirs": {
		type: "string",
		name: "max-redirs"
	},
	"proxy-ntlm": {
		type: "bool",
		name: "proxy-ntlm"
	},
	"no-proxy-ntlm": {
		type: "bool",
		name: "proxy-ntlm",
		expand: false
	},
	"crlf": {
		type: "bool",
		name: "crlf"
	},
	"no-crlf": {
		type: "bool",
		name: "crlf",
		expand: false
	},
	"stderr": {
		type: "string",
		name: "stderr"
	},
	"aws-sigv4": {
		type: "string",
		name: "aws-sigv4"
	},
	"interface": {
		type: "string",
		name: "interface"
	},
	"krb": {
		type: "string",
		name: "krb"
	},
	"krb4": {
		type: "string",
		name: "krb"
	},
	"haproxy-protocol": {
		type: "bool",
		name: "haproxy-protocol"
	},
	"no-haproxy-protocol": {
		type: "bool",
		name: "haproxy-protocol",
		expand: false
	},
	"haproxy-clientip": {
		type: "string",
		name: "haproxy-clientip"
	},
	"max-filesize": {
		type: "string",
		name: "max-filesize"
	},
	"disable-eprt": {
		type: "bool",
		name: "disable-eprt"
	},
	"no-disable-eprt": {
		type: "bool",
		name: "disable-eprt",
		expand: false
	},
	"eprt": {
		type: "bool",
		name: "eprt"
	},
	"no-eprt": {
		type: "bool",
		name: "eprt",
		expand: false
	},
	"xattr": {
		type: "bool",
		name: "xattr"
	},
	"no-xattr": {
		type: "bool",
		name: "xattr",
		expand: false
	},
	"ftp-ssl": {
		type: "bool",
		name: "ssl"
	},
	"no-ftp-ssl": {
		type: "bool",
		name: "ssl",
		expand: false
	},
	"ssl": {
		type: "bool",
		name: "ssl"
	},
	"no-ssl": {
		type: "bool",
		name: "ssl",
		expand: false
	},
	"ftp-pasv": {
		type: "bool",
		name: "ftp-pasv"
	},
	"no-ftp-pasv": {
		type: "bool",
		name: "ftp-pasv",
		expand: false
	},
	"socks5": {
		type: "string",
		name: "socks5"
	},
	"tcp-nodelay": {
		type: "bool",
		name: "tcp-nodelay"
	},
	"no-tcp-nodelay": {
		type: "bool",
		name: "tcp-nodelay",
		expand: false
	},
	"proxy-digest": {
		type: "bool",
		name: "proxy-digest"
	},
	"no-proxy-digest": {
		type: "bool",
		name: "proxy-digest",
		expand: false
	},
	"proxy-basic": {
		type: "bool",
		name: "proxy-basic"
	},
	"no-proxy-basic": {
		type: "bool",
		name: "proxy-basic",
		expand: false
	},
	"retry": {
		type: "string",
		name: "retry"
	},
	"retry-connrefused": {
		type: "bool",
		name: "retry-connrefused"
	},
	"no-retry-connrefused": {
		type: "bool",
		name: "retry-connrefused",
		expand: false
	},
	"retry-delay": {
		type: "string",
		name: "retry-delay"
	},
	"retry-max-time": {
		type: "string",
		name: "retry-max-time"
	},
	"proxy-negotiate": {
		type: "bool",
		name: "proxy-negotiate"
	},
	"no-proxy-negotiate": {
		type: "bool",
		name: "proxy-negotiate",
		expand: false
	},
	"form-escape": {
		type: "bool",
		name: "form-escape"
	},
	"no-form-escape": {
		type: "bool",
		name: "form-escape",
		expand: false
	},
	"ftp-account": {
		type: "string",
		name: "ftp-account"
	},
	"proxy-anyauth": {
		type: "bool",
		name: "proxy-anyauth"
	},
	"no-proxy-anyauth": {
		type: "bool",
		name: "proxy-anyauth",
		expand: false
	},
	"trace-time": {
		type: "bool",
		name: "trace-time"
	},
	"no-trace-time": {
		type: "bool",
		name: "trace-time",
		expand: false
	},
	"ignore-content-length": {
		type: "bool",
		name: "ignore-content-length"
	},
	"no-ignore-content-length": {
		type: "bool",
		name: "ignore-content-length",
		expand: false
	},
	"ftp-skip-pasv-ip": {
		type: "bool",
		name: "ftp-skip-pasv-ip"
	},
	"no-ftp-skip-pasv-ip": {
		type: "bool",
		name: "ftp-skip-pasv-ip",
		expand: false
	},
	"ftp-method": {
		type: "string",
		name: "ftp-method"
	},
	"local-port": {
		type: "string",
		name: "local-port"
	},
	"socks4": {
		type: "string",
		name: "socks4"
	},
	"socks4a": {
		type: "string",
		name: "socks4a"
	},
	"ftp-alternative-to-user": {
		type: "string",
		name: "ftp-alternative-to-user"
	},
	"ftp-ssl-reqd": {
		type: "bool",
		name: "ssl-reqd"
	},
	"no-ftp-ssl-reqd": {
		type: "bool",
		name: "ssl-reqd",
		expand: false
	},
	"ssl-reqd": {
		type: "bool",
		name: "ssl-reqd"
	},
	"no-ssl-reqd": {
		type: "bool",
		name: "ssl-reqd",
		expand: false
	},
	"sessionid": {
		type: "bool",
		name: "sessionid"
	},
	"no-sessionid": {
		type: "bool",
		name: "sessionid",
		expand: false
	},
	"ftp-ssl-control": {
		type: "bool",
		name: "ftp-ssl-control"
	},
	"no-ftp-ssl-control": {
		type: "bool",
		name: "ftp-ssl-control",
		expand: false
	},
	"ftp-ssl-ccc": {
		type: "bool",
		name: "ftp-ssl-ccc"
	},
	"no-ftp-ssl-ccc": {
		type: "bool",
		name: "ftp-ssl-ccc",
		expand: false
	},
	"ftp-ssl-ccc-mode": {
		type: "string",
		name: "ftp-ssl-ccc-mode"
	},
	"libcurl": {
		type: "string",
		name: "libcurl"
	},
	"raw": {
		type: "bool",
		name: "raw"
	},
	"no-raw": {
		type: "bool",
		name: "raw",
		expand: false
	},
	"post301": {
		type: "bool",
		name: "post301"
	},
	"no-post301": {
		type: "bool",
		name: "post301",
		expand: false
	},
	"keepalive": {
		type: "bool",
		name: "keepalive"
	},
	"no-keepalive": {
		type: "bool",
		name: "keepalive",
		expand: false
	},
	"socks5-hostname": {
		type: "string",
		name: "socks5-hostname"
	},
	"keepalive-time": {
		type: "string",
		name: "keepalive-time"
	},
	"post302": {
		type: "bool",
		name: "post302"
	},
	"no-post302": {
		type: "bool",
		name: "post302",
		expand: false
	},
	"noproxy": {
		type: "string",
		name: "noproxy"
	},
	"socks5-gssapi-nec": {
		type: "bool",
		name: "socks5-gssapi-nec"
	},
	"no-socks5-gssapi-nec": {
		type: "bool",
		name: "socks5-gssapi-nec",
		expand: false
	},
	"proxy1.0": {
		type: "string",
		name: "proxy1.0"
	},
	"tftp-blksize": {
		type: "string",
		name: "tftp-blksize"
	},
	"mail-from": {
		type: "string",
		name: "mail-from"
	},
	"mail-rcpt": {
		type: "string",
		name: "mail-rcpt"
	},
	"ftp-pret": {
		type: "bool",
		name: "ftp-pret"
	},
	"no-ftp-pret": {
		type: "bool",
		name: "ftp-pret",
		expand: false
	},
	"proto": {
		type: "string",
		name: "proto"
	},
	"proto-redir": {
		type: "string",
		name: "proto-redir"
	},
	"resolve": {
		type: "string",
		name: "resolve"
	},
	"delegation": {
		type: "string",
		name: "delegation"
	},
	"mail-auth": {
		type: "string",
		name: "mail-auth"
	},
	"post303": {
		type: "bool",
		name: "post303"
	},
	"no-post303": {
		type: "bool",
		name: "post303",
		expand: false
	},
	"metalink": {
		type: "bool",
		name: "metalink"
	},
	"no-metalink": {
		type: "bool",
		name: "metalink",
		expand: false
	},
	"sasl-authzid": {
		type: "string",
		name: "sasl-authzid"
	},
	"sasl-ir": {
		type: "bool",
		name: "sasl-ir"
	},
	"no-sasl-ir": {
		type: "bool",
		name: "sasl-ir",
		expand: false
	},
	"test-event": {
		type: "bool",
		name: "test-event"
	},
	"no-test-event": {
		type: "bool",
		name: "test-event",
		expand: false
	},
	"unix-socket": {
		type: "string",
		name: "unix-socket"
	},
	"path-as-is": {
		type: "bool",
		name: "path-as-is"
	},
	"no-path-as-is": {
		type: "bool",
		name: "path-as-is",
		expand: false
	},
	"socks5-gssapi-service": {
		type: "string",
		name: "proxy-service-name"
	},
	"proxy-service-name": {
		type: "string",
		name: "proxy-service-name"
	},
	"service-name": {
		type: "string",
		name: "service-name"
	},
	"proto-default": {
		type: "string",
		name: "proto-default"
	},
	"expect100-timeout": {
		type: "string",
		name: "expect100-timeout"
	},
	"tftp-no-options": {
		type: "bool",
		name: "tftp-no-options"
	},
	"no-tftp-no-options": {
		type: "bool",
		name: "tftp-no-options",
		expand: false
	},
	"connect-to": {
		type: "string",
		name: "connect-to"
	},
	"abstract-unix-socket": {
		type: "string",
		name: "abstract-unix-socket"
	},
	"tls-max": {
		type: "string",
		name: "tls-max"
	},
	"suppress-connect-headers": {
		type: "bool",
		name: "suppress-connect-headers"
	},
	"no-suppress-connect-headers": {
		type: "bool",
		name: "suppress-connect-headers",
		expand: false
	},
	"compressed-ssh": {
		type: "bool",
		name: "compressed-ssh"
	},
	"no-compressed-ssh": {
		type: "bool",
		name: "compressed-ssh",
		expand: false
	},
	"happy-eyeballs-timeout-ms": {
		type: "string",
		name: "happy-eyeballs-timeout-ms"
	},
	"retry-all-errors": {
		type: "bool",
		name: "retry-all-errors"
	},
	"no-retry-all-errors": {
		type: "bool",
		name: "retry-all-errors",
		expand: false
	},
	"trace-ids": {
		type: "bool",
		name: "trace-ids"
	},
	"no-trace-ids": {
		type: "bool",
		name: "trace-ids",
		expand: false
	},
	"http1.0": {
		type: "bool",
		name: "http1.0"
	},
	"http1.1": {
		type: "bool",
		name: "http1.1"
	},
	"http2": {
		type: "bool",
		name: "http2"
	},
	"http2-prior-knowledge": {
		type: "bool",
		name: "http2-prior-knowledge"
	},
	"http3": {
		type: "bool",
		name: "http3"
	},
	"http3-only": {
		type: "bool",
		name: "http3-only"
	},
	"http0.9": {
		type: "bool",
		name: "http0.9"
	},
	"no-http0.9": {
		type: "bool",
		name: "http0.9",
		expand: false
	},
	"proxy-http2": {
		type: "bool",
		name: "proxy-http2"
	},
	"no-proxy-http2": {
		type: "bool",
		name: "proxy-http2",
		expand: false
	},
	"tlsv1": {
		type: "bool",
		name: "tlsv1"
	},
	"tlsv1.0": {
		type: "bool",
		name: "tlsv1.0"
	},
	"tlsv1.1": {
		type: "bool",
		name: "tlsv1.1"
	},
	"tlsv1.2": {
		type: "bool",
		name: "tlsv1.2"
	},
	"tlsv1.3": {
		type: "bool",
		name: "tlsv1.3"
	},
	"tls13-ciphers": {
		type: "string",
		name: "tls13-ciphers"
	},
	"proxy-tls13-ciphers": {
		type: "string",
		name: "proxy-tls13-ciphers"
	},
	"sslv2": {
		type: "bool",
		name: "sslv2"
	},
	"sslv3": {
		type: "bool",
		name: "sslv3"
	},
	"ipv4": {
		type: "bool",
		name: "ipv4"
	},
	"ipv6": {
		type: "bool",
		name: "ipv6"
	},
	"append": {
		type: "bool",
		name: "append"
	},
	"no-append": {
		type: "bool",
		name: "append",
		expand: false
	},
	"user-agent": {
		type: "string",
		name: "user-agent"
	},
	"cookie": {
		type: "string",
		name: "cookie"
	},
	"alt-svc": {
		type: "string",
		name: "alt-svc"
	},
	"hsts": {
		type: "string",
		name: "hsts"
	},
	"use-ascii": {
		type: "bool",
		name: "use-ascii"
	},
	"no-use-ascii": {
		type: "bool",
		name: "use-ascii",
		expand: false
	},
	"cookie-jar": {
		type: "string",
		name: "cookie-jar"
	},
	"continue-at": {
		type: "string",
		name: "continue-at"
	},
	"data": {
		type: "string",
		name: "data"
	},
	"data-raw": {
		type: "string",
		name: "data-raw"
	},
	"data-ascii": {
		type: "string",
		name: "data-ascii"
	},
	"data-binary": {
		type: "string",
		name: "data-binary"
	},
	"data-urlencode": {
		type: "string",
		name: "data-urlencode"
	},
	"json": {
		type: "string",
		name: "json"
	},
	"url-query": {
		type: "string",
		name: "url-query"
	},
	"dump-header": {
		type: "string",
		name: "dump-header"
	},
	"referer": {
		type: "string",
		name: "referer"
	},
	"cert": {
		type: "string",
		name: "cert"
	},
	"cacert": {
		type: "string",
		name: "cacert"
	},
	"cert-type": {
		type: "string",
		name: "cert-type"
	},
	"key": {
		type: "string",
		name: "key"
	},
	"key-type": {
		type: "string",
		name: "key-type"
	},
	"pass": {
		type: "string",
		name: "pass"
	},
	"engine": {
		type: "string",
		name: "engine"
	},
	"ca-native": {
		type: "bool",
		name: "ca-native"
	},
	"no-ca-native": {
		type: "bool",
		name: "ca-native",
		expand: false
	},
	"proxy-ca-native": {
		type: "bool",
		name: "proxy-ca-native"
	},
	"no-proxy-ca-native": {
		type: "bool",
		name: "proxy-ca-native",
		expand: false
	},
	"capath": {
		type: "string",
		name: "capath"
	},
	"pubkey": {
		type: "string",
		name: "pubkey"
	},
	"hostpubmd5": {
		type: "string",
		name: "hostpubmd5"
	},
	"hostpubsha256": {
		type: "string",
		name: "hostpubsha256"
	},
	"crlfile": {
		type: "string",
		name: "crlfile"
	},
	"tlsuser": {
		type: "string",
		name: "tlsuser"
	},
	"tlspassword": {
		type: "string",
		name: "tlspassword"
	},
	"tlsauthtype": {
		type: "string",
		name: "tlsauthtype"
	},
	"ssl-allow-beast": {
		type: "bool",
		name: "ssl-allow-beast"
	},
	"no-ssl-allow-beast": {
		type: "bool",
		name: "ssl-allow-beast",
		expand: false
	},
	"ssl-auto-client-cert": {
		type: "bool",
		name: "ssl-auto-client-cert"
	},
	"no-ssl-auto-client-cert": {
		type: "bool",
		name: "ssl-auto-client-cert",
		expand: false
	},
	"proxy-ssl-auto-client-cert": {
		type: "bool",
		name: "proxy-ssl-auto-client-cert"
	},
	"no-proxy-ssl-auto-client-cert": {
		type: "bool",
		name: "proxy-ssl-auto-client-cert",
		expand: false
	},
	"pinnedpubkey": {
		type: "string",
		name: "pinnedpubkey"
	},
	"proxy-pinnedpubkey": {
		type: "string",
		name: "proxy-pinnedpubkey"
	},
	"cert-status": {
		type: "bool",
		name: "cert-status"
	},
	"no-cert-status": {
		type: "bool",
		name: "cert-status",
		expand: false
	},
	"doh-cert-status": {
		type: "bool",
		name: "doh-cert-status"
	},
	"no-doh-cert-status": {
		type: "bool",
		name: "doh-cert-status",
		expand: false
	},
	"false-start": {
		type: "bool",
		name: "false-start"
	},
	"no-false-start": {
		type: "bool",
		name: "false-start",
		expand: false
	},
	"ssl-no-revoke": {
		type: "bool",
		name: "ssl-no-revoke"
	},
	"no-ssl-no-revoke": {
		type: "bool",
		name: "ssl-no-revoke",
		expand: false
	},
	"ssl-revoke-best-effort": {
		type: "bool",
		name: "ssl-revoke-best-effort"
	},
	"no-ssl-revoke-best-effort": {
		type: "bool",
		name: "ssl-revoke-best-effort",
		expand: false
	},
	"tcp-fastopen": {
		type: "bool",
		name: "tcp-fastopen"
	},
	"no-tcp-fastopen": {
		type: "bool",
		name: "tcp-fastopen",
		expand: false
	},
	"proxy-tlsuser": {
		type: "string",
		name: "proxy-tlsuser"
	},
	"proxy-tlspassword": {
		type: "string",
		name: "proxy-tlspassword"
	},
	"proxy-tlsauthtype": {
		type: "string",
		name: "proxy-tlsauthtype"
	},
	"proxy-cert": {
		type: "string",
		name: "proxy-cert"
	},
	"proxy-cert-type": {
		type: "string",
		name: "proxy-cert-type"
	},
	"proxy-key": {
		type: "string",
		name: "proxy-key"
	},
	"proxy-key-type": {
		type: "string",
		name: "proxy-key-type"
	},
	"proxy-pass": {
		type: "string",
		name: "proxy-pass"
	},
	"proxy-ciphers": {
		type: "string",
		name: "proxy-ciphers"
	},
	"proxy-crlfile": {
		type: "string",
		name: "proxy-crlfile"
	},
	"proxy-ssl-allow-beast": {
		type: "bool",
		name: "proxy-ssl-allow-beast"
	},
	"no-proxy-ssl-allow-beast": {
		type: "bool",
		name: "proxy-ssl-allow-beast",
		expand: false
	},
	"login-options": {
		type: "string",
		name: "login-options"
	},
	"proxy-cacert": {
		type: "string",
		name: "proxy-cacert"
	},
	"proxy-capath": {
		type: "string",
		name: "proxy-capath"
	},
	"proxy-insecure": {
		type: "bool",
		name: "proxy-insecure"
	},
	"no-proxy-insecure": {
		type: "bool",
		name: "proxy-insecure",
		expand: false
	},
	"proxy-tlsv1": {
		type: "bool",
		name: "proxy-tlsv1"
	},
	"socks5-basic": {
		type: "bool",
		name: "socks5-basic"
	},
	"no-socks5-basic": {
		type: "bool",
		name: "socks5-basic",
		expand: false
	},
	"socks5-gssapi": {
		type: "bool",
		name: "socks5-gssapi"
	},
	"no-socks5-gssapi": {
		type: "bool",
		name: "socks5-gssapi",
		expand: false
	},
	"etag-save": {
		type: "string",
		name: "etag-save"
	},
	"etag-compare": {
		type: "string",
		name: "etag-compare"
	},
	"curves": {
		type: "string",
		name: "curves"
	},
	"fail": {
		type: "bool",
		name: "fail"
	},
	"no-fail": {
		type: "bool",
		name: "fail",
		expand: false
	},
	"fail-early": {
		type: "bool",
		name: "fail-early"
	},
	"no-fail-early": {
		type: "bool",
		name: "fail-early",
		expand: false
	},
	"styled-output": {
		type: "bool",
		name: "styled-output"
	},
	"no-styled-output": {
		type: "bool",
		name: "styled-output",
		expand: false
	},
	"mail-rcpt-allowfails": {
		type: "bool",
		name: "mail-rcpt-allowfails"
	},
	"no-mail-rcpt-allowfails": {
		type: "bool",
		name: "mail-rcpt-allowfails",
		expand: false
	},
	"fail-with-body": {
		type: "bool",
		name: "fail-with-body"
	},
	"no-fail-with-body": {
		type: "bool",
		name: "fail-with-body",
		expand: false
	},
	"remove-on-error": {
		type: "bool",
		name: "remove-on-error"
	},
	"no-remove-on-error": {
		type: "bool",
		name: "remove-on-error",
		expand: false
	},
	"form": {
		type: "string",
		name: "form"
	},
	"form-string": {
		type: "string",
		name: "form-string"
	},
	"globoff": {
		type: "bool",
		name: "globoff"
	},
	"no-globoff": {
		type: "bool",
		name: "globoff",
		expand: false
	},
	"get": {
		type: "bool",
		name: "get"
	},
	"no-get": {
		type: "bool",
		name: "get",
		expand: false
	},
	"request-target": {
		type: "string",
		name: "request-target"
	},
	"help": {
		type: "bool",
		name: "help"
	},
	"no-help": {
		type: "bool",
		name: "help",
		expand: false
	},
	"header": {
		type: "string",
		name: "header"
	},
	"proxy-header": {
		type: "string",
		name: "proxy-header"
	},
	"include": {
		type: "bool",
		name: "include"
	},
	"no-include": {
		type: "bool",
		name: "include",
		expand: false
	},
	"head": {
		type: "bool",
		name: "head"
	},
	"no-head": {
		type: "bool",
		name: "head",
		expand: false
	},
	"junk-session-cookies": {
		type: "bool",
		name: "junk-session-cookies"
	},
	"no-junk-session-cookies": {
		type: "bool",
		name: "junk-session-cookies",
		expand: false
	},
	"remote-header-name": {
		type: "bool",
		name: "remote-header-name"
	},
	"no-remote-header-name": {
		type: "bool",
		name: "remote-header-name",
		expand: false
	},
	"insecure": {
		type: "bool",
		name: "insecure"
	},
	"no-insecure": {
		type: "bool",
		name: "insecure",
		expand: false
	},
	"doh-insecure": {
		type: "bool",
		name: "doh-insecure"
	},
	"no-doh-insecure": {
		type: "bool",
		name: "doh-insecure",
		expand: false
	},
	"config": {
		type: "string",
		name: "config"
	},
	"list-only": {
		type: "bool",
		name: "list-only"
	},
	"no-list-only": {
		type: "bool",
		name: "list-only",
		expand: false
	},
	"location": {
		type: "bool",
		name: "location"
	},
	"no-location": {
		type: "bool",
		name: "location",
		expand: false
	},
	"location-trusted": {
		type: "bool",
		name: "location-trusted"
	},
	"no-location-trusted": {
		type: "bool",
		name: "location-trusted",
		expand: false
	},
	"max-time": {
		type: "string",
		name: "max-time"
	},
	"manual": {
		type: "bool",
		name: "manual"
	},
	"no-manual": {
		type: "bool",
		name: "manual",
		expand: false
	},
	"netrc": {
		type: "bool",
		name: "netrc"
	},
	"no-netrc": {
		type: "bool",
		name: "netrc",
		expand: false
	},
	"netrc-optional": {
		type: "bool",
		name: "netrc-optional"
	},
	"no-netrc-optional": {
		type: "bool",
		name: "netrc-optional",
		expand: false
	},
	"netrc-file": {
		type: "string",
		name: "netrc-file"
	},
	"buffer": {
		type: "bool",
		name: "buffer"
	},
	"no-buffer": {
		type: "bool",
		name: "buffer",
		expand: false
	},
	"output": {
		type: "string",
		name: "output"
	},
	"remote-name": {
		type: "bool",
		name: "remote-name"
	},
	"no-remote-name": {
		type: "bool",
		name: "remote-name",
		expand: false
	},
	"remote-name-all": {
		type: "bool",
		name: "remote-name-all"
	},
	"no-remote-name-all": {
		type: "bool",
		name: "remote-name-all",
		expand: false
	},
	"output-dir": {
		type: "string",
		name: "output-dir"
	},
	"clobber": {
		type: "bool",
		name: "clobber"
	},
	"no-clobber": {
		type: "bool",
		name: "clobber",
		expand: false
	},
	"proxytunnel": {
		type: "bool",
		name: "proxytunnel"
	},
	"no-proxytunnel": {
		type: "bool",
		name: "proxytunnel",
		expand: false
	},
	"ftp-port": {
		type: "string",
		name: "ftp-port"
	},
	"disable": {
		type: "bool",
		name: "disable"
	},
	"no-disable": {
		type: "bool",
		name: "disable",
		expand: false
	},
	"quote": {
		type: "string",
		name: "quote"
	},
	"range": {
		type: "string",
		name: "range"
	},
	"remote-time": {
		type: "bool",
		name: "remote-time"
	},
	"no-remote-time": {
		type: "bool",
		name: "remote-time",
		expand: false
	},
	"silent": {
		type: "bool",
		name: "silent"
	},
	"no-silent": {
		type: "bool",
		name: "silent",
		expand: false
	},
	"show-error": {
		type: "bool",
		name: "show-error"
	},
	"no-show-error": {
		type: "bool",
		name: "show-error",
		expand: false
	},
	"telnet-option": {
		type: "string",
		name: "telnet-option"
	},
	"upload-file": {
		type: "string",
		name: "upload-file"
	},
	"user": {
		type: "string",
		name: "user"
	},
	"proxy-user": {
		type: "string",
		name: "proxy-user"
	},
	"verbose": {
		type: "bool",
		name: "verbose"
	},
	"no-verbose": {
		type: "bool",
		name: "verbose",
		expand: false
	},
	"version": {
		type: "bool",
		name: "version"
	},
	"no-version": {
		type: "bool",
		name: "version",
		expand: false
	},
	"write-out": {
		type: "string",
		name: "write-out"
	},
	"proxy": {
		type: "string",
		name: "proxy"
	},
	"preproxy": {
		type: "string",
		name: "preproxy"
	},
	"request": {
		type: "string",
		name: "request"
	},
	"speed-limit": {
		type: "string",
		name: "speed-limit"
	},
	"speed-time": {
		type: "string",
		name: "speed-time"
	},
	"time-cond": {
		type: "string",
		name: "time-cond"
	},
	"parallel": {
		type: "bool",
		name: "parallel"
	},
	"no-parallel": {
		type: "bool",
		name: "parallel",
		expand: false
	},
	"parallel-max": {
		type: "string",
		name: "parallel-max"
	},
	"parallel-immediate": {
		type: "bool",
		name: "parallel-immediate"
	},
	"no-parallel-immediate": {
		type: "bool",
		name: "parallel-immediate",
		expand: false
	},
	"progress-bar": {
		type: "bool",
		name: "progress-bar"
	},
	"no-progress-bar": {
		type: "bool",
		name: "progress-bar",
		expand: false
	},
	"progress-meter": {
		type: "bool",
		name: "progress-meter"
	},
	"no-progress-meter": {
		type: "bool",
		name: "progress-meter",
		expand: false
	},
	"next": {
		type: "bool",
		name: "next"
	},
	port: {
		type: "string",
		name: "port",
		removed: "7.3"
	},
	"ftp-ascii": {
		type: "bool",
		name: "use-ascii",
		removed: "7.10.7"
	},
	"3p-url": {
		type: "string",
		name: "3p-url",
		removed: "7.16.0"
	},
	"3p-user": {
		type: "string",
		name: "3p-user",
		removed: "7.16.0"
	},
	"3p-quote": {
		type: "string",
		name: "3p-quote",
		removed: "7.16.0"
	},
	"http2.0": {
		type: "bool",
		name: "http2",
		removed: "7.36.0"
	},
	"no-http2.0": {
		type: "bool",
		name: "http2",
		removed: "7.36.0"
	},
	"telnet-options": {
		type: "string",
		name: "telnet-option",
		removed: "7.49.0"
	},
	"http-request": {
		type: "string",
		name: "request",
		removed: "7.49.0"
	},
	"capath ": {
		type: "string",
		name: "capath",
		removed: "7.49.0"
	},
	ftpport: {
		type: "string",
		name: "ftp-port",
		removed: "7.49.0"
	},
	environment: {
		type: "bool",
		name: "environment",
		removed: "7.54.1"
	},
	"no-tlsv1": {
		type: "bool",
		name: "tlsv1",
		removed: "7.54.1"
	},
	"no-tlsv1.2": {
		type: "bool",
		name: "tlsv1.2",
		removed: "7.54.1"
	},
	"no-http2-prior-knowledge": {
		type: "bool",
		name: "http2-prior-knowledge",
		removed: "7.54.1"
	},
	"no-ipv6": {
		type: "bool",
		name: "ipv6",
		removed: "7.54.1"
	},
	"no-ipv4": {
		type: "bool",
		name: "ipv4",
		removed: "7.54.1"
	},
	"no-sslv2": {
		type: "bool",
		name: "sslv2",
		removed: "7.54.1"
	},
	"no-tlsv1.0": {
		type: "bool",
		name: "tlsv1.0",
		removed: "7.54.1"
	},
	"no-tlsv1.1": {
		type: "bool",
		name: "tlsv1.1",
		removed: "7.54.1"
	},
	"no-sslv3": {
		type: "bool",
		name: "sslv3",
		removed: "7.54.1"
	},
	"no-http1.0": {
		type: "bool",
		name: "http1.0",
		removed: "7.54.1"
	},
	"no-next": {
		type: "bool",
		name: "next",
		removed: "7.54.1"
	},
	"no-tlsv1.3": {
		type: "bool",
		name: "tlsv1.3",
		removed: "7.54.1"
	},
	"no-environment": {
		type: "bool",
		name: "environment",
		removed: "7.54.1"
	},
	"no-http1.1": {
		type: "bool",
		name: "http1.1",
		removed: "7.54.1"
	},
	"no-proxy-tlsv1": {
		type: "bool",
		name: "proxy-tlsv1",
		removed: "7.54.1"
	},
	"no-http2": {
		type: "bool",
		name: "http2",
		removed: "7.54.1"
	}
};
var curlLongOptsShortened = {};
for (const [opt, val] of Object.entries(curlLongOpts)) {
	const expand = "expand" in val ? val.expand : true;
	const removed = "removed" in val ? val.removed : false;
	if (expand && !removed) for (let i = 1; i < opt.length; i++) {
		const shortenedOpt = opt.slice(0, i);
		if (!Object.prototype.hasOwnProperty.call(curlLongOptsShortened, shortenedOpt)) {
			if (!Object.prototype.hasOwnProperty.call(curlLongOpts, shortenedOpt)) curlLongOptsShortened[shortenedOpt] = val;
		} else curlLongOptsShortened[shortenedOpt] = null;
	}
}
var COMMON_SUPPORTED_ARGS = [
	"url",
	"proto-default",
	"globoff",
	"disallow-username-in-url",
	"request",
	"get",
	"head",
	"no-head",
	"header",
	"user-agent",
	"referer",
	"range",
	"time-cond",
	"cookie",
	"oauth2-bearer",
	"user",
	"basic",
	"no-basic",
	"data",
	"data-raw",
	"data-ascii",
	"data-binary",
	"data-urlencode",
	"json",
	"url-query"
];
function toBoolean(opt) {
	if (opt.startsWith("no-disable-")) return true;
	if (opt.startsWith("disable-") || opt.startsWith("no-")) return false;
	return true;
}
var curlShortOpts = {
	"0": "http1.0",
	"1": "tlsv1",
	"2": "sslv2",
	"3": "sslv3",
	"4": "ipv4",
	"6": "ipv6",
	"a": "append",
	"A": "user-agent",
	"b": "cookie",
	"B": "use-ascii",
	"c": "cookie-jar",
	"C": "continue-at",
	"d": "data",
	"D": "dump-header",
	"e": "referer",
	"E": "cert",
	"f": "fail",
	"F": "form",
	"g": "globoff",
	"G": "get",
	"h": "help",
	"H": "header",
	"i": "include",
	"I": "head",
	"j": "junk-session-cookies",
	"J": "remote-header-name",
	"k": "insecure",
	"K": "config",
	"l": "list-only",
	"L": "location",
	"m": "max-time",
	"M": "manual",
	"n": "netrc",
	"N": "no-buffer",
	"o": "output",
	"O": "remote-name",
	"p": "proxytunnel",
	"P": "ftp-port",
	"q": "disable",
	"Q": "quote",
	"r": "range",
	"R": "remote-time",
	"s": "silent",
	"S": "show-error",
	"t": "telnet-option",
	"T": "upload-file",
	"u": "user",
	"U": "proxy-user",
	"v": "verbose",
	"V": "version",
	"w": "write-out",
	"x": "proxy",
	"X": "request",
	"Y": "speed-limit",
	"y": "speed-time",
	"z": "time-cond",
	"Z": "parallel",
	"#": "progress-bar",
	":": "next"
};
var changedShortOpts = {
	p: "used to be short for --port <port> (a since-deleted flag) until curl 7.3",
	t: "used to be short for --upload (a since-deleted boolean flag) until curl 7.7",
	c: "used to be short for --continue (a since-deleted boolean flag) until curl 7.9",
	"@": "used to be short for --create-dirs until curl 7.10.7",
	Z: "used to be short for --max-redirs <num> until curl 7.10.7",
	9: "used to be short for --crlf until curl 7.10.8",
	8: "used to be short for --stderr <file> until curl 7.10.8",
	7: "used to be short for --interface <name> until curl 7.10.8",
	6: "used to be short for --krb <level> (which itself used to be --krb4 <level>) until curl 7.10.8",
	5: "used to be another way to specify the url until curl 7.10.8",
	"*": "used to be another way to specify the url until curl 7.49.0",
	"~": "used to be short for --xattr until curl 7.49.0"
};
var canBeList = /* @__PURE__ */ new Set([
	"connect-to",
	"cookie",
	"data",
	"form",
	"header",
	"hsts",
	"mail-rcpt",
	"output",
	"proxy-header",
	"quote",
	"resolve",
	"telnet-option",
	"upload-file",
	"url-query",
	"url"
]);
function checkSupported(global_, lookup, longArg, supportedOpts) {
	if (supportedOpts && !supportedOpts.has(longArg.name)) warnf(global_, [longArg.name, lookup + " is not a supported option" + (longArg.removed ? ", it was removed in curl " + longArg.removed : "")]);
}
function pushProp(obj, prop, value) {
	if (!Object.prototype.hasOwnProperty.call(obj, prop)) obj[prop] = [];
	obj[prop].push(value);
	return obj;
}
function pushArgValue(global_, config, argName, value) {
	switch (argName) {
		case "data":
		case "data-ascii": return pushProp(config, "data", ["data", value]);
		case "data-binary": return pushProp(config, "data", [value.startsWith("@") ? "binary" : "data", value]);
		case "data-raw": return pushProp(config, "data", [value.startsWith("@") ? "raw" : "data", value]);
		case "data-urlencode": return pushProp(config, "data", ["urlencode", value]);
		case "json":
			config.json = true;
			return pushProp(config, "data", ["json", value]);
		case "url-query":
			if (value.startsWith("+")) return pushProp(config, "url-query", ["raw", value.slice(1)]);
			return pushProp(config, "url-query", ["urlencode", value]);
		case "form": return pushProp(config, "form", {
			value,
			type: "form"
		});
		case "form-string": return pushProp(config, "form", {
			value,
			type: "string"
		});
		case "aws-sigv4":
			config.authtype |= 128;
			break;
		case "oauth2-bearer":
			config.authtype |= 64;
			break;
		case "unix-socket":
		case "abstract-unix-socket":
			pushProp(config, "unix-socket", value);
			break;
		case "trace":
		case "trace-ascii":
		case "stderr":
		case "libcurl":
		case "config":
		case "parallel-max":
			global_[argName] = value;
			break;
		case "language":
			global_[argName] = value.toString();
			return;
	}
	return pushProp(config, argName, value);
}
function setArgValue(global_, config, argName, toggle) {
	switch (argName) {
		case "digest":
			if (toggle) config.authtype |= 2;
			else config.authtype &= -3;
			break;
		case "proxy-digest":
			if (toggle) config.proxyauthtype |= 2;
			else config.proxyauthtype &= -3;
			break;
		case "negotiate":
			if (toggle) config.authtype |= 4;
			else config.authtype &= -5;
			break;
		case "proxy-negotiate":
			if (toggle) config.proxyauthtype |= 4;
			else config.proxyauthtype &= -5;
			break;
		case "ntlm":
			if (toggle) config.authtype |= 8;
			else config.authtype &= -9;
			break;
		case "proxy-ntlm":
			if (toggle) config.proxyauthtype |= 8;
			else config.proxyauthtype &= -9;
			break;
		case "ntlm-wb":
			if (toggle) config.authtype |= 32;
			else config.authtype &= -33;
			break;
		case "basic":
			if (toggle) config.authtype |= 1;
			else config.authtype &= -2;
			break;
		case "proxy-basic":
			if (toggle) config.proxyauthtype |= 1;
			else config.proxyauthtype &= -2;
			break;
		case "anyauth":
			if (toggle) config.authtype = -17;
			break;
		case "proxy-anyauth":
			if (toggle) config.proxyauthtype = -17;
			break;
		case "location":
			config["location"] = toggle;
			break;
		case "location-trusted":
			config["location"] = toggle;
			config["location-trusted"] = toggle;
			break;
		case "http1.0":
			config.httpVersion = "1.0";
			break;
		case "http1.1":
			config.httpVersion = "1.1";
			break;
		case "http2":
			config.httpVersion = "2";
			break;
		case "http2-prior-knowledge":
			config.httpVersion = "2-prior-knowledge";
			break;
		case "http3":
			config.httpVersion = "3";
			break;
		case "http3-only":
			config.httpVersion = "3-only";
			break;
		case "tlsv1":
			config.tlsVersion = "1";
			break;
		case "tlsv1.0":
			config.tlsVersion = "1.0";
			break;
		case "tlsv1.1":
			config.tlsVersion = "1.1";
			break;
		case "tlsv1.2":
			config.tlsVersion = "1.2";
			break;
		case "tlsv1.3":
			config.tlsVersion = "1.3";
			break;
		case "verbose":
		case "version":
		case "trace-time":
		case "test-event":
		case "progress-bar":
		case "progress-meter":
		case "fail-early":
		case "styled-output":
		case "help":
		case "silent":
		case "show-error":
		case "parallel":
		case "parallel-immediate":
		case "stdin":
			global_[argName] = toggle;
			break;
		case "next":
			if (toggle && config.url && config.url.length > 0 && config.url.length >= (config["upload-file"] || []).length && config.url.length >= (config.output || []).length) {
				config = {
					authtype: 1,
					proxyauthtype: 1
				};
				global_.configs.push(config);
			}
			break;
		default: config[argName] = toggle;
	}
	return config;
}
function parseArgs(args, longOpts = curlLongOpts, shortenedLongOpts = curlLongOptsShortened, shortOpts = curlShortOpts, supportedOpts, warnings = []) {
	let config = {
		authtype: 1,
		proxyauthtype: 1
	};
	const global_ = {
		configs: [config],
		warnings
	};
	const seen = [];
	for (let i = 1, stillflags = true; i < args.length; i++) {
		const arg = args[i];
		if (stillflags && arg.startsWith("-")) {
			if (eq(arg, "--")) stillflags = false;
			else if (arg.startsWith("--")) {
				const shellToken = firstShellToken(arg);
				if (shellToken) throw new CCError("this " + shellToken.type + " could " + (shellToken.type === "command" ? "return" : "be") + " anything\n" + underlineNode(shellToken.syntaxNode));
				const argStr = arg.toString();
				const lookup = argStr.slice(2);
				let longArg = shortenedLongOpts[lookup];
				if (typeof longArg === "undefined") longArg = longOpts[lookup];
				if (longArg === null) throw new CCError("option " + argStr + ": is ambiguous");
				if (typeof longArg === "undefined") throw new CCError("option " + argStr + ": is unknown");
				if (longArg.type === "string") {
					i++;
					if (i >= args.length) throw new CCError("option " + argStr + ": requires parameter");
					pushArgValue(global_, config, longArg.name, args[i]);
				} else config = setArgValue(global_, config, longArg.name, toBoolean(argStr.slice(2)));
				checkSupported(global_, argStr, longArg, supportedOpts);
				seen.push([longArg.name, argStr]);
			} else {
				if (arg.length === 1) {
					if (Object.prototype.hasOwnProperty.call(shortOpts, "")) {
						const shortFor = shortOpts[""];
						const longArg = longOpts[shortFor];
						if (longArg === null) throw new CCError("option -: is unknown");
						config = setArgValue(global_, config, longArg.name, toBoolean(shortFor));
						seen.push([longArg.name, "-"]);
					} else throw new CCError("option -: is unknown");
				}
				for (let j = 1; j < arg.length; j++) {
					const jthChar = arg.get(j);
					if (typeof jthChar !== "string") throw new CCError("this " + jthChar.type + " could " + (jthChar.type === "command" ? "return" : "be") + " anything\n" + underlineNode(jthChar.syntaxNode));
					if (!has(shortOpts, jthChar)) {
						if (has(changedShortOpts, jthChar)) throw new CCError("option " + arg + ": " + changedShortOpts[jthChar]);
						throw new CCError("option " + arg + ": is unknown");
					}
					const lookup = jthChar;
					const shortFor = shortOpts[lookup];
					const longArg = longOpts[shortFor];
					if (longArg === null) throw new CCError("ambiguous short option -" + jthChar);
					if (longArg.type === "string") {
						let val;
						if (j + 1 < arg.length) {
							val = arg.slice(j + 1);
							j = arg.length;
						} else if (i + 1 < args.length) {
							i++;
							val = args[i];
						} else throw new CCError("option " + arg.toString() + ": requires parameter");
						pushArgValue(global_, config, longArg.name, val);
					} else config = setArgValue(global_, config, longArg.name, toBoolean(shortFor));
					if (lookup) {
						checkSupported(global_, "-" + lookup, longArg, supportedOpts);
						seen.push([longArg.name, "-" + lookup]);
					}
				}
			}
		} else {
			if (typeof arg !== "string" && arg.tokens.length && typeof arg.tokens[0] !== "string") {
				const isOrBeginsWith = arg.tokens.length === 1 ? "is" : "begins with";
				warnings.push(["ambiguous argument", "argument " + isOrBeginsWith + " a " + arg.tokens[0].type + ", assuming it's a URL\n" + underlineNode(arg.tokens[0].syntaxNode)]);
			}
			pushArgValue(global_, config, "url", arg);
			seen.push(["url", "--url"]);
		}
	}
	for (const cfg of global_.configs) for (const [arg, values] of Object.entries(cfg)) if (Array.isArray(values) && !canBeList.has(arg)) cfg[arg] = values[values.length - 1];
	return [global_, seen];
}
// node_modules/curlconverter/dist/src/Headers.js
var COMMA_SEPARATED = new Set([
	"A-IM",
	"Accept",
	"Accept-Charset",
	"Accept-Encoding",
	"Accept-Language",
	"Access-Control-Request-Headers",
	"Cache-Control",
	"Connection",
	"Content-Encoding",
	"Expect",
	"Forwarded",
	"If-Match",
	"If-None-Match",
	"Range",
	"TE",
	"Trailer",
	"Transfer-Encoding",
	"Upgrade",
	"Via",
	"Warning"
].map((h) => h.toLowerCase()));
var SEMICOLON_SEPARATED = new Set([
	"Content-Type",
	"Cookie",
	"Prefer"
].map((h) => h.toLowerCase()));
var Headers = class {
	constructor(headerArgs, warnings = [], argName = "--header/H") {
		let headers = [];
		if (headerArgs) for (const header of headerArgs) {
			if (header.startsWith("@")) {
				warnings.push(["header-file", "passing a file for " + argName + " is not supported: " + JSON.stringify(header.toString())]);
				continue;
			}
			if (header.includes(":")) {
				const [name, value] = header.split(":", 2);
				const headerValue = value && (eq(name, "Host") ? value : value.trim()).toBool() ? value.removeFirstChar(" ") : null;
				headers.push([name, headerValue]);
			} else if (header.includes(";")) {
				const [name] = header.split(";", 2);
				headers.push([name, new Word()]);
			}
		}
		this.lowercase = headers.length > 0 && headers.every((h) => eq(h[0], h[0].toLowerCase()));
		const uniqueHeaders = {};
		for (const [name, value] of headers) {
			const lowerName = name.toLowerCase().toString();
			if (!uniqueHeaders[lowerName]) uniqueHeaders[lowerName] = [];
			uniqueHeaders[lowerName].push([name, value]);
		}
		headers = [];
		for (const [lowerName, repeatedHeaders] of Object.entries(uniqueHeaders)) {
			if (repeatedHeaders.length === 1) {
				headers.push(repeatedHeaders[0]);
				continue;
			}
			if (repeatedHeaders.every((h) => h[1] === null)) {
				const lastRepeat = repeatedHeaders[repeatedHeaders.length - 1];
				if (new Set(repeatedHeaders.map((h) => h[0])).size > 1) warnings.push(["repeated-header", `"${lastRepeat[0]}" header unset ${repeatedHeaders.length} times`]);
				headers.push(lastRepeat);
				continue;
			}
			const nonEmptyHeaders = repeatedHeaders.filter((h) => h[1] !== null);
			if (nonEmptyHeaders.length === 1) {
				headers.push(nonEmptyHeaders[0]);
				continue;
			}
			let mergeChar = "";
			if (COMMA_SEPARATED.has(lowerName)) mergeChar = ", ";
			else if (SEMICOLON_SEPARATED.has(lowerName)) mergeChar = "; ";
			if (mergeChar) {
				const merged = joinWords(nonEmptyHeaders.map((h) => h[1]), mergeChar);
				warnings.push(["repeated-header", `merged ${nonEmptyHeaders.length} "${nonEmptyHeaders[nonEmptyHeaders.length - 1][0]}" headers together with "${mergeChar.trim()}"`]);
				headers.push([nonEmptyHeaders[0][0], merged]);
				continue;
			}
			warnings.push(["repeated-header", `found ${nonEmptyHeaders.length} "${nonEmptyHeaders[nonEmptyHeaders.length - 1][0]}" headers, only the last one will be sent`]);
			headers = headers.concat(nonEmptyHeaders);
		}
		this.headers = headers;
	}
	get length() {
		return this.headers.length;
	}
	*[Symbol.iterator]() {
		for (const h of this.headers) yield h;
	}
	get(header) {
		const lookup = header.toLowerCase();
		for (const [h, v] of this.headers) if (h.toLowerCase().toString() === lookup) return v;
	}
	getContentType() {
		const contentTypeHeader = this.get("content-type");
		if (!contentTypeHeader) return contentTypeHeader;
		return contentTypeHeader.split(";")[0].trim().toString();
	}
	has(header) {
		const lookup = header.toLowerCase();
		for (const h of this.headers) if (eq(h[0].toLowerCase(), lookup)) return true;
		return false;
	}
	setIfMissing(header, value) {
		if (this.has(header)) return false;
		if (this.lowercase) header = header.toLowerCase();
		const k = typeof header === "string" ? new Word(header) : header;
		const v = typeof value === "string" ? new Word(value) : value;
		this.headers.push([k, v]);
		return true;
	}
	prependIfMissing(header, value) {
		if (this.has(header)) return false;
		if (this.lowercase) header = header.toLowerCase();
		const k = typeof header === "string" ? new Word(header) : header;
		const v = typeof value === "string" ? new Word(value) : value;
		this.headers.unshift([k, v]);
		return true;
	}
	set(header, value) {
		if (this.lowercase) header = header.toLowerCase();
		const k = typeof header === "string" ? new Word(header) : header;
		const v = typeof value === "string" ? new Word(value) : value;
		const searchHeader = k.toLowerCase().toString();
		for (let i = 0; i < this.headers.length; i++) if (eq(this.headers[i][0].toLowerCase(), searchHeader)) {
			this.headers[i][1] = v;
			return;
		}
		this.headers.push([k, v]);
	}
	delete(header) {
		const lookup = header.toLowerCase();
		for (let i = this.headers.length - 1; i >= 0; i--) if (this.headers[i][0].toLowerCase().toString() === lookup) this.headers.splice(i, 1);
	}
	clearNulls() {
		for (let i = this.headers.length - 1; i >= 0; i--) if (this.headers[i][1] === null) this.headers.splice(i, 1);
	}
	count(header) {
		let count = 0;
		const lookup = header.toLowerCase();
		for (const h of this.headers || []) if (h[0].toLowerCase().toString() === lookup) count += 1;
		return count;
	}
	toBool() {
		return this.headers.length > 0 && this.headers.some((h) => h[1] !== null);
	}
};
function parseCookiesStrict(cookieString) {
	const cookies = [];
	for (let cookie of cookieString.split(";")) {
		cookie = cookie.replace(/^ /, "");
		const [name, value] = cookie.split("=", 2);
		if (value === void 0) return null;
		cookies.push([name, value]);
	}
	if (new Set(cookies.map((c) => c[0])).size !== cookies.length) return null;
	return cookies;
}
function parseCookies(cookieString) {
	const cookies = [];
	for (let cookie of cookieString.split(";")) {
		cookie = cookie.trim();
		if (!cookie) continue;
		const [name, value] = cookie.split("=", 2);
		cookies.push([name.trim(), (value || "").trim()]);
	}
	if (new Set(cookies.map((c) => c[0])).size !== cookies.length) return null;
	return cookies;
}
// node_modules/curlconverter/dist/src/curl/url.js
var MAX_IP6LEN = 128;
function isIpv6(glob) {
	if (glob.length > MAX_IP6LEN) return false;
	return !glob.includes("-");
}
function warnAboutGlobs(global_, url) {
	let prev = "";
	for (let i = 0; i < url.length; i++) {
		const cur = url[i];
		if (cur === "[" && prev !== "\\") {
			let j = i + 1;
			while (j < url.length && url[j] !== "]") j++;
			if (j < url.length && url[j] === "]") {
				const glob = url.slice(i, j + 1);
				if (!isIpv6(glob)) warnf(global_, ["glob-in-url", `globs in the URL are not supported:\n${url}\n` + " ".repeat(i) + "^".repeat(glob.length)]);
				prev = "";
			} else {
				warnf(global_, ["unbalanced-glob", `bracket doesn't have a closing bracket:
${url}\n${" ".repeat(i)}^`]);
				return;
			}
		} else if (cur === "{" && prev !== "\\") {
			let j = i + 1;
			while (j < url.length && url[j] !== "}") j++;
			if (j < url.length && url[j] === "}") {
				const glob = url.slice(i, j + 1);
				warnf(global_, ["glob-in-url", `globs in the URL are not supported:\n${url}\n` + " ".repeat(i) + "^".repeat(glob.length)]);
				prev = "";
			} else {
				warnf(global_, ["unbalanced-glob", `bracket doesn't have a closing bracket:
${url}\n${" ".repeat(i)}^`]);
				return;
			}
		}
		prev = cur;
	}
}
function parseurl(global_, config, url) {
	var _a;
	const u = {
		scheme: new Word(),
		host: new Word(),
		port: new Word(),
		path: new Word(),
		query: new Word(),
		fragment: new Word()
	};
	if (!config.globoff) {
		if (url.isString()) warnAboutGlobs(global_, url.toString());
		url = url.replace(/\\([[\]{}])/g, "$1");
	}
	let schemeMatch = null;
	if (url.tokens.length && typeof url.tokens[0] === "string") schemeMatch = url.tokens[0].match(/^([a-zA-Z0-9+-.]*):\/\/*/);
	if (schemeMatch) {
		const [schemeAndSlashes, scheme] = schemeMatch;
		u.scheme = new Word(scheme.toLowerCase());
		url = url.slice(schemeAndSlashes.length);
	} else u.scheme = (_a = config["proto-default"]) !== null && _a !== void 0 ? _a : new Word("http");
	if (!eq(u.scheme, "http") && !eq(u.scheme, "https")) warnf(global_, ["bad-scheme", `Protocol "${u.scheme}" not supported`]);
	const hostMatch = url.indexOfFirstChar("/?#");
	if (hostMatch !== -1) {
		u.host = url.slice(0, hostMatch);
		u.path = url.slice(hostMatch);
		const fragmentIndex = u.path.indexOf("#");
		const queryIndex = u.path.indexOf("?");
		if (fragmentIndex !== -1) {
			u.fragment = u.path.slice(fragmentIndex);
			if (queryIndex !== -1 && queryIndex < fragmentIndex) {
				u.query = u.path.slice(queryIndex, fragmentIndex);
				u.path = u.path.slice(0, queryIndex);
			} else u.path = u.path.slice(0, fragmentIndex);
		} else if (queryIndex !== -1) {
			u.query = u.path.slice(queryIndex);
			u.path = u.path.slice(0, queryIndex);
		}
	} else u.host = url;
	const authMatch = u.host.indexOf("@");
	if (authMatch !== -1) {
		const auth = u.host.slice(0, authMatch);
		u.host = u.host.slice(authMatch + 1);
		if (!config["disallow-username-in-url"]) {
			u.auth = auth;
			if (auth.includes(":")) [u.user, u.password] = auth.split(":", 2);
			else {
				u.user = auth;
				u.password = new Word();
			}
		} else warnf(global_, ["login-denied", `Found auth in URL but --disallow-username-in-url was passed: ${auth.toString()}`]);
	}
	return u;
}
// node_modules/curlconverter/dist/src/Query.js
function _percentEncode(s) {
	return [...UTF8encoder.encode(s)].map((b) => {
		if (b >= 65 && b <= 90 || b >= 97 && b <= 122 || b >= 48 && b <= 57 || b === 45 || b === 46 || b === 95 || b === 126) return String.fromCharCode(b);
		return "%" + b.toString(16).toUpperCase().padStart(2, "0");
	}).join("");
}
function percentEncode(s) {
	const newTokens = [];
	for (const token of s.tokens) if (typeof token === "string") newTokens.push(_percentEncode(token));
	else newTokens.push(token);
	return new Word(newTokens);
}
function percentEncodePlus(s) {
	const newTokens = [];
	for (const token of s.tokens) if (typeof token === "string") newTokens.push(_percentEncode(token).replace(/%20/g, "+"));
	else newTokens.push(token);
	return new Word(newTokens);
}
function wordDecodeURIComponent(s) {
	const newTokens = [];
	for (const token of s.tokens) if (typeof token === "string") newTokens.push(decodeURIComponent(token));
	else newTokens.push(token);
	return new Word(newTokens);
}
function parseQueryString(s) {
	if (!s || s.isEmpty()) return [null, null];
	const asList = [];
	for (const param of s.split("&")) {
		if (!param.includes("=")) return [null, null];
		const [key, val] = param.split("=", 2);
		let decodedKey;
		let decodedVal;
		try {
			decodedKey = wordDecodeURIComponent(key.replace(/\+/g, " "));
			decodedVal = wordDecodeURIComponent(val.replace(/\+/g, " "));
		} catch (e) {
			if (e instanceof URIError) return [null, null];
			throw e;
		}
		const roundTripKey = percentEncode(decodedKey);
		const roundTripVal = percentEncode(decodedVal);
		if (!eq(roundTripKey, key) && !eq(roundTripKey.replace(/%20/g, "+"), key) || !eq(roundTripVal, val) && !eq(roundTripVal.replace(/%20/g, "+"), val)) return [null, null];
		asList.push([decodedKey, decodedVal]);
	}
	const keyWords = {};
	const uniqueKeys = {};
	let prevKey = null;
	for (const [key, val] of asList) {
		const keyStr = key.toString();
		if (prevKey === keyStr) uniqueKeys[keyStr].push(val);
		else if (!Object.prototype.hasOwnProperty.call(uniqueKeys, keyStr)) {
			uniqueKeys[keyStr] = [val];
			keyWords[keyStr] = key;
		} else return [asList, null];
		prevKey = keyStr;
	}
	const asDict = [];
	for (const [keyStr, val] of Object.entries(uniqueKeys)) asDict.push([keyWords[keyStr], val.length === 1 ? val[0] : val]);
	return [asList, asDict];
}
// node_modules/curlconverter/dist/src/curl/form.js
function parseDetails(formParam, p, ptr, supported, warnings) {
	while (ptr < p.length && p.charAt(ptr) === ";") {
		ptr += 1;
		while (ptr < p.length && isSpace(p.charAt(ptr))) ptr += 1;
		if (ptr >= p.length) return formParam;
		const value = p.slice(ptr);
		if (value.startsWith("type=")) [formParam.contentType, ptr] = getParamWord(p, ptr + 5, warnings);
		else if (value.startsWith("filename=")) {
			const [filename, filenameEnd] = getParamWord(p, ptr + 9, warnings);
			ptr = filenameEnd;
			if (supported.filename) formParam.filename = filename;
			else warnings.push(["unsupported-form-detail", "Field file name not allowed here: " + filename.toString()]);
		} else if (value.startsWith("encoder=")) {
			const [encoder, encoderEnd] = getParamWord(p, ptr + 8, warnings);
			ptr = encoderEnd;
			if (supported.encoder) formParam.encoder = encoder;
			else warnings.push(["unsupported-form-detail", "Field encoder not allowed here: " + encoder.toString()]);
		} else if (value.startsWith("headers=")) {
			const [headers, headersEnd] = getParamWord(p, ptr + 8, warnings);
			ptr = headersEnd;
			if (supported.headers) {
				if (headers.startsWith("@")) {
					if (formParam.headerFiles === void 0) formParam.headerFiles = [];
					formParam.headerFiles.push(headers.slice(1));
				} else {
					if (formParam.headers === void 0) formParam.headers = [];
					formParam.headers.push(headers);
				}
			} else warnings.push(["unsupported-form-detail", "Field headers not allowed here: " + headers.toString()]);
		} else {
			ptr = getParamWord(p, ptr, warnings)[1];
			warnings.push(["unknown-form-detail", "skip unknown form field: " + value.toString()]);
		}
	}
	return formParam;
}
function isSpace(c) {
	return typeof c === "string" && (c === " " || c === "	" || c >= "\n" && c <= "\r");
}
function getParamWord(p, start, warnings) {
	let ptr = start;
	if (p.charAt(ptr) === "\"") {
		ptr += 1;
		const parts = [];
		while (ptr < p.length) {
			let curChar = p.charAt(ptr);
			if (curChar === "\\") {
				if (ptr + 1 < p.length) {
					const nextChar = p.charAt(ptr + 1);
					if (nextChar === "\"" || nextChar === "\\") {
						ptr += 1;
						curChar = p.charAt(ptr);
					}
				}
			} else if (curChar === "\"") {
				ptr += 1;
				let trailingData = false;
				while (ptr < p.length && p.charAt(ptr) !== ";") {
					if (!isSpace(p.charAt(ptr))) trailingData = true;
					ptr += 1;
				}
				if (trailingData) warnings.push(["trailing-form-data", "Trailing data after quoted form parameter"]);
				return [new Word(parts), ptr];
			}
			parts.push(curChar);
			ptr += 1;
		}
	}
	let sepIdx = p.indexOf(";", start);
	if (sepIdx === -1) sepIdx = p.length;
	return [p.slice(start, sepIdx), sepIdx];
}
function getParamPart(formParam, p, ptr, supported, warnings) {
	while (ptr < p.length && isSpace(p.charAt(ptr))) ptr += 1;
	const [content, contentEnd] = getParamWord(p, ptr, warnings);
	formParam.content = content;
	parseDetails(formParam, p, contentEnd, supported, warnings);
	return formParam;
}
function parseForm(form, warnings) {
	const multipartUploads = [];
	let depth = 0;
	for (const multipartArgument of form) {
		const isString = multipartArgument.type === "string";
		if (!multipartArgument.value.includes("=")) throw new CCError("invalid value for --form/-F, missing \"=\": " + JSON.stringify(multipartArgument.value.toString()));
		const [name, value] = multipartArgument.value.split("=", 2);
		const formParam = { name };
		if (!isString && value.charAt(0) === "(") {
			depth += 1;
			warnings.push(["nested-form", "Nested form data with \"=(\" is not supported, it will be flattened"]);
			getParamPart(formParam, value, 1, { headers: true }, warnings);
		} else if (!isString && name.length === 0 && eq(value, ")")) {
			depth -= 1;
			if (depth < 0) throw new CCError("no multipart to terminate: " + JSON.stringify(multipartArgument.value.toString()));
		} else if (!isString && value.charAt(0) === "@") {
			getParamPart(formParam, value, 1, {
				filename: true,
				encoder: true,
				headers: true
			}, warnings);
			formParam.contentFile = formParam.content;
			delete formParam.content;
			if (formParam.filename === null || formParam.filename === void 0) formParam.filename = formParam.contentFile;
			if (formParam.contentType === null || formParam.contentType === void 0) {}
		} else if (!isString && value.charAt(0) === "<") {
			getParamPart(formParam, value, 1, {
				encoder: true,
				headers: true
			}, warnings);
			formParam.contentFile = formParam.content;
			delete formParam.content;
			if (formParam.contentType === null || formParam.contentType === void 0) {}
		} else if (isString) formParam.content = value;
		else getParamPart(formParam, value, 0, {
			filename: true,
			encoder: true,
			headers: true
		}, warnings);
		multipartUploads.push(formParam);
	}
	return multipartUploads;
}
// node_modules/curlconverter/dist/src/Request.js
function buildURL(global_, config, url, uploadFile, outputFile, stdin, stdinFile) {
	const originalUrl = url;
	const u = parseurl(global_, config, url);
	if (uploadFile) {
		if (u.path.isEmpty()) u.path = uploadFile.prepend("/");
		else if (u.path.endsWith("/")) u.path = u.path.add(uploadFile);
		if (config.get) warnf(global_, ["data-ignored", "curl doesn't let you pass --get and --upload-file together"]);
	}
	const urlWithOriginalQuery = mergeWords(u.scheme, "://", u.host, u.path, u.query, u.fragment);
	let urlQueryArray = null;
	let queryArray = null;
	let queryStrReadsFile = null;
	if (u.query.toBool() || config["url-query"] && config["url-query"].length) {
		let queryStr = null;
		let queryParts = [];
		if (u.query.toBool()) {
			queryParts.push(["raw", u.query.slice(1)]);
			[queryArray, queryStr, queryStrReadsFile] = buildData(queryParts, stdin, stdinFile);
			urlQueryArray = queryArray;
		}
		if (config["url-query"]) {
			queryParts = queryParts.concat(config["url-query"]);
			[queryArray, queryStr, queryStrReadsFile] = buildData(queryParts, stdin, stdinFile);
		}
		u.query = new Word();
		if (queryStr && queryStr.toBool()) u.query = queryStr.prepend("?");
	}
	const urlWithoutQueryArray = mergeWords(u.scheme, "://", u.host, u.path, u.fragment);
	url = mergeWords(u.scheme, "://", u.host, u.path, u.query, u.fragment);
	let urlWithoutQueryList = url;
	let [queryList, queryDict] = parseQueryString(u.query.toBool() ? u.query.slice(1) : new Word());
	if (queryList && queryList.length) urlWithoutQueryList = mergeWords(u.scheme, "://", u.host, u.path, u.fragment);
	else {
		queryList = null;
		queryDict = null;
	}
	let method = new Word("GET");
	if (config.request && !eq(config.request, "null")) method = config.request;
	else if (config.head) method = new Word("HEAD");
	else if (uploadFile && uploadFile.toBool()) method = new Word("PUT");
	else if (!config.get && (has(config, "data") || has(config, "form"))) method = new Word("POST");
	const requestUrl = {
		originalUrl,
		urlWithoutQueryList,
		url,
		urlObj: u,
		urlWithOriginalQuery,
		urlWithoutQueryArray,
		method
	};
	if (queryStrReadsFile) requestUrl.queryReadsFile = queryStrReadsFile;
	if (queryList) {
		requestUrl.queryList = queryList;
		if (queryDict) requestUrl.queryDict = queryDict;
	}
	if (queryArray) requestUrl.queryArray = queryArray;
	if (urlQueryArray) requestUrl.urlQueryArray = urlQueryArray;
	if (uploadFile) {
		if (eq(uploadFile, "-") || eq(uploadFile, ".")) {
			if (stdinFile) requestUrl.uploadFile = stdinFile;
			else if (stdin) {
				warnf(global_, ["upload-file-with-stdin-content", "--upload-file with stdin content is not supported"]);
				requestUrl.uploadFile = uploadFile;
			} else requestUrl.uploadFile = uploadFile;
		} else requestUrl.uploadFile = uploadFile;
	}
	if (outputFile) requestUrl.output = outputFile;
	const auth = config.user || u.auth;
	if (auth) {
		const [user, pass] = auth.split(":", 2);
		requestUrl.auth = [user, pass || new Word()];
	}
	return requestUrl;
}
function buildData(configData, stdin, stdinFile) {
	const data = [];
	let dataStrState = new Word();
	for (const [i, x] of configData.entries()) {
		const type = x[0];
		let value = x[1];
		let name = null;
		if (i > 0 && type !== "json") dataStrState = dataStrState.append("&");
		if (type === "urlencode") {
			const splitOn = value.includes("=") || !value.includes("@") ? "=" : "@";
			if (value.includes("@") || value.includes("=")) [name, value] = value.split(splitOn, 2);
			if (splitOn === "=") {
				if (name && name.toBool()) dataStrState = dataStrState.add(name).append("=");
				dataStrState = dataStrState.add(percentEncodePlus(value));
				continue;
			}
			name = name && name.toBool() ? name : null;
			value = value.prepend("@");
		}
		let filename = null;
		if (type !== "raw" && value.startsWith("@")) {
			filename = value.slice(1);
			if (eq(filename, "-")) {
				if (stdin !== void 0) {
					switch (type) {
						case "binary":
						case "json":
							value = stdin;
							break;
						case "urlencode":
							value = mergeWords(name && name.length ? name.append("=") : new Word(), percentEncodePlus(stdin));
							break;
						default: value = stdin.replace(/[\n\r]/g, "");
					}
					filename = null;
				} else if (stdinFile !== void 0) filename = stdinFile;
			}
		}
		if (filename !== null) {
			if (dataStrState.toBool()) {
				data.push(dataStrState);
				dataStrState = new Word();
			}
			const dataParam = {
				filetype: type,
				filename
			};
			if (name) dataParam.name = name;
			data.push(dataParam);
		} else dataStrState = dataStrState.add(value);
	}
	if (dataStrState.toBool()) data.push(dataStrState);
	let dataStrReadsFile = null;
	return [
		data,
		mergeWords(...data.map((d) => {
			if (!(d instanceof Word)) {
				dataStrReadsFile || (dataStrReadsFile = d.filename.toString());
				if (d.name) return mergeWords(d.name, "=@", d.filename);
				return d.filename.prepend("@");
			}
			return d;
		})),
		dataStrReadsFile
	];
}
function parseContentType(string) {
	if (!string.includes(";")) return [string, []];
	const semi = string.indexOf(";");
	const type = string.slice(0, semi);
	const rest = string.slice(semi);
	const params = rest.match(/;\s*([^;=]+)=(?:("[^"]*")|([^()<>@,;:\\"/[\]?.=]*))/g);
	if (rest.trim() && !params) return null;
	const parsedParams = [];
	for (const param of params || []) {
		const parsedParam = param.match(/;\s*([^;=]+)=(?:("[^"]*")|([^()<>@,;:\\"/[\]?.=]*))/);
		if (!parsedParam) return null;
		const name = parsedParam[1];
		const value = parsedParam[3] || parsedParam[2].slice(1, -1);
		parsedParams.push([name, value]);
	}
	return [type, parsedParams];
}
function parseBoundary(string) {
	const header = parseContentType(string);
	if (!header) return null;
	for (const [name, value] of header[1]) if (name === "boundary") return value;
	return null;
}
function parseRawForm(data, boundary) {
	const endBoundary = "\r\n--" + boundary + "--\r\n";
	if (!data.endsWith(endBoundary)) return null;
	data = data.slice(0, -endBoundary.length);
	boundary = "--" + boundary + "\r\n";
	if (data && !data.startsWith(boundary)) return null;
	data = data.slice(boundary.length);
	const parts = data.split("\r\n" + boundary);
	const form = [];
	let roundtrips = true;
	for (const part of parts) {
		const lines = part.split("\r\n");
		if (lines.length < 2) return null;
		const formParam = {
			name: new Word(),
			content: new Word()
		};
		let seenContentDisposition = false;
		const headers = [];
		let i = 0;
		for (; i < lines.length; i++) {
			if (lines[i].length === 0) break;
			const [name, value] = lines[i].split(": ", 2);
			if (name === void 0 || value === void 0) return null;
			if (name.toLowerCase() === "content-disposition") {
				if (seenContentDisposition) return null;
				const contentDisposition = parseContentType(value);
				if (!contentDisposition) return null;
				const [type, params] = contentDisposition;
				if (type !== "form-data") return null;
				let extra = 0;
				for (const [paramName, paramValue] of params) switch (paramName) {
					case "name":
						formParam.name = new Word(paramValue);
						break;
					case "filename":
						formParam.filename = new Word(paramValue);
						break;
					default: extra++;
				}
				if (extra) roundtrips = false;
				seenContentDisposition = true;
			} else if (name.toLowerCase() === "content-type") formParam.contentType = new Word(value);
			else headers.push(new Word(lines[i]));
		}
		if (headers.length) formParam.headers = headers;
		if (!seenContentDisposition) return null;
		if (i === lines.length) return null;
		if (formParam.name.isEmpty()) return null;
		formParam.content = new Word(lines.slice(i + 1).join("\n"));
		form.push(formParam);
	}
	return [form, roundtrips];
}
function buildRequest(global_, config, stdin, stdinFile) {
	var _a, _b;
	if (!config.url || !config.url.length) throw new CCError("no URL specified!");
	const headers = new Headers(config.header, global_.warnings);
	const proxyHeaders = new Headers(config["proxy-header"], global_.warnings, "--proxy-header");
	let cookies;
	const cookieFiles = [];
	const cookieHeader = headers.get("cookie");
	if (cookieHeader) {
		const parsedCookies = parseCookiesStrict(cookieHeader);
		if (parsedCookies) cookies = parsedCookies;
	} else if (cookieHeader === void 0 && config.cookie) {
		const cookieStrings = [];
		for (const c of config.cookie) if (c.includes("=")) cookieStrings.push(c);
		else cookieFiles.push(c);
		if (cookieStrings.length) {
			const cookieString = joinWords(config.cookie, "; ");
			headers.setIfMissing("Cookie", cookieString);
			const parsedCookies = parseCookies(cookieString);
			if (parsedCookies) cookies = parsedCookies;
		}
	}
	let refererAuto = false;
	if (config["user-agent"]) headers.setIfMissing("User-Agent", config["user-agent"]);
	if (config.referer) {
		if (config.referer.includes(";auto")) refererAuto = true;
		const referer = config.referer.replace(/;auto$/, "");
		if (referer.length) headers.setIfMissing("Referer", referer);
	}
	if (config.range) {
		let range = config.range.prepend("bytes=");
		if (!range.includes("-")) range = range.append("-");
		headers.setIfMissing("Range", range);
	}
	if (config["time-cond"]) {
		let timecond = config["time-cond"];
		let header = "If-Modified-Since";
		switch (timecond.charAt(0)) {
			case "+":
				timecond = timecond.slice(1);
				break;
			case "-":
				timecond = timecond.slice(1);
				header = "If-Unmodified-Since";
				break;
			case "=":
				timecond = timecond.slice(1);
				header = "Last-Modified";
		}
		headers.setIfMissing(header, timecond);
	}
	let data;
	let dataStr;
	let dataStrReadsFile;
	let queryArray;
	if (config.data && config.data.length) {
		if (config.get) {
			config["url-query"] = config.data;
			delete config.data;
		} else [data, dataStr, dataStrReadsFile] = buildData(config.data, stdin, stdinFile);
	}
	if (config["url-query"]) [queryArray] = buildData(config["url-query"], stdin, stdinFile);
	const urls = [];
	const uploadFiles = config["upload-file"] || [];
	const outputFiles = config.output || [];
	for (const [i, url] of config.url.entries()) urls.push(buildURL(global_, config, url, uploadFiles[i], outputFiles[i], stdin, stdinFile));
	if (config.get && config.data) delete config.data;
	if ((config["upload-file"] || []).length > config.url.length) warnf(global_, ["too-many-upload-files", "Got more --upload-file/-T options than URLs: " + ((_a = config["upload-file"]) === null || _a === void 0 ? void 0 : _a.map((f) => JSON.stringify(f.toString())).join(", "))]);
	if ((config.output || []).length > config.url.length) warnf(global_, ["too-many-output-files", "Got more --output/-o options than URLs: " + ((_b = config.output) === null || _b === void 0 ? void 0 : _b.map((f) => JSON.stringify(f.toString())).join(", "))]);
	const request = {
		urls,
		authType: pickAuth(config.authtype),
		proxyAuthType: pickAuth(config.proxyauthtype),
		headers,
		proxyHeaders
	};
	if (stdin) request.stdin = stdin;
	if (stdinFile) request.stdinFile = stdinFile;
	if (Object.prototype.hasOwnProperty.call(config, "globoff")) request.globoff = config.globoff;
	if (Object.prototype.hasOwnProperty.call(config, "disallow-username-in-url")) request.disallowUsernameInUrl = config["disallow-username-in-url"];
	if (Object.prototype.hasOwnProperty.call(config, "path-as-is")) request.pathAsIs = config["path-as-is"];
	if (refererAuto) request.refererAuto = true;
	if (cookies) request.cookies = cookies;
	if (cookieFiles.length) request.cookieFiles = cookieFiles;
	if (config["cookie-jar"]) request.cookieJar = config["cookie-jar"];
	if (Object.prototype.hasOwnProperty.call(config, "junk-session-cookies")) request.junkSessionCookies = config["junk-session-cookies"];
	if (Object.prototype.hasOwnProperty.call(config, "compressed")) request.compressed = config.compressed;
	if (Object.prototype.hasOwnProperty.call(config, "tr-encoding")) request.transferEncoding = config["tr-encoding"];
	if (config.include) request.include = true;
	if (config.json) {
		headers.setIfMissing("Content-Type", "application/json");
		headers.setIfMissing("Accept", "application/json");
	} else if (config.data) headers.setIfMissing("Content-Type", "application/x-www-form-urlencoded");
	else if (config.form) request.multipartUploads = parseForm(config.form, global_.warnings);
	const contentType = headers.getContentType();
	const exactContentType = headers.get("Content-Type");
	if (config.data && !dataStrReadsFile && dataStr && dataStr.isString() && !config.form && !request.multipartUploads && contentType === "multipart/form-data" && exactContentType && exactContentType.isString()) {
		const boundary = parseBoundary(exactContentType.toString());
		if (boundary) {
			const form = parseRawForm(dataStr.toString(), boundary);
			if (form) {
				const [parsedForm, roundtrip] = form;
				request.multipartUploads = parsedForm;
				if (!roundtrip) request.multipartUploadsDoesntRoundtrip = true;
			}
		}
	}
	if (Object.prototype.hasOwnProperty.call(config, "form-escape")) request.formEscape = config["form-escape"];
	if (config["aws-sigv4"]) {
		request.authType = "aws-sigv4";
		request.awsSigV4 = config["aws-sigv4"];
	}
	if (request.authType === "bearer" && config["oauth2-bearer"]) {
		const bearer = config["oauth2-bearer"].prepend("Bearer ");
		headers.setIfMissing("Authorization", bearer);
		request.oauth2Bearer = config["oauth2-bearer"];
	}
	if (config.delegation) request.delegation = config.delegation;
	if (config.krb) request.krb = config.krb;
	if (config["sasl-authzid"]) request.saslAuthzid = config["sasl-authzid"];
	if (Object.prototype.hasOwnProperty.call(config, "sasl-ir")) request.saslIr = config["sasl-ir"];
	if (config.negotiate) request.authType = "negotiate";
	if (config["service-name"]) request.serviceName = config["service-name"];
	headers.clearNulls();
	if (config.data && config.data.length) {
		request.data = dataStr;
		if (dataStrReadsFile) request.dataReadsFile = dataStrReadsFile;
		request.dataArray = data;
		request.isDataRaw = false;
		request.isDataBinary = (data || []).some((d) => !(d instanceof Word) && d.filetype === "binary");
	}
	if (queryArray) request.queryArray = queryArray;
	if (Object.prototype.hasOwnProperty.call(config, "ipv4")) request["ipv4"] = config["ipv4"];
	if (Object.prototype.hasOwnProperty.call(config, "ipv6")) request["ipv6"] = config["ipv6"];
	if (config.proto) request.proto = config.proto;
	if (config["proto-redir"]) request.protoRedir = config["proto-redir"];
	if (config["proto-default"]) request.protoDefault = config["proto-default"];
	if (config["tcp-fastopen"]) request.tcpFastopen = config["tcp-fastopen"];
	if (config["local-port"]) {
		const [start, end] = config["local-port"].split("-", 1);
		if (end && end.toBool()) request.localPort = [start, end];
		else request.localPort = [config["local-port"], null];
	}
	if (Object.prototype.hasOwnProperty.call(config, "ignore-content-length")) request.ignoreContentLength = config["ignore-content-length"];
	if (config.interface) request.interface = config.interface;
	if (config.ciphers) request.ciphers = config.ciphers;
	if (config.curves) request.curves = config.curves;
	if (config.insecure) request.insecure = true;
	if (Object.prototype.hasOwnProperty.call(config, "cert-status")) request.certStatus = config["cert-status"];
	if (config.cert) {
		if (config.cert.startsWith("pkcs11:") || !config.cert.match(/[:\\]/)) request.cert = [config.cert, null];
		else {
			let colon = -1;
			try {
				colon = config.cert.search(/(?<!\\)(?:\\\\)*:/);
			} catch (_c) {
				colon = config.cert.search(/:/);
			}
			if (colon === -1) request.cert = [config.cert, null];
			else {
				const cert = config.cert.slice(0, colon);
				const password = config.cert.slice(colon + 1);
				if (password.toBool()) request.cert = [cert, password];
				else request.cert = [cert, null];
			}
		}
	}
	if (config["cert-type"]) {
		const certType = config["cert-type"];
		request.certType = certType;
		if (certType.isString() && ![
			"PEM",
			"DER",
			"ENG",
			"P12"
		].includes(certType.toString().toUpperCase())) warnf(global_, ["cert-type-unknown", "not supported file type " + JSON.stringify(certType.toString()) + " for certificate"]);
	}
	if (config.key) request.key = config.key;
	if (config["key-type"]) request.keyType = config["key-type"];
	if (config.pass) request.pass = config.pass;
	if (config.cacert) request.cacert = config.cacert;
	if (Object.prototype.hasOwnProperty.call(config, "ca-native")) request.caNative = config["ca-native"];
	if (Object.prototype.hasOwnProperty.call(config, "ssl-allow-beast")) request.sslAllowBeast = config["ssl-allow-beast"];
	if (config.capath) request.capath = config.capath;
	if (config.crlfile) request.crlfile = config.crlfile;
	if (config.pinnedpubkey) request.pinnedpubkey = config.pinnedpubkey;
	if (config["random-file"]) request.randomFile = config["random-file"];
	if (config["egd-file"]) request.egdFile = config["egd-file"];
	if (config.hsts) request.hsts = config.hsts;
	if (Object.prototype.hasOwnProperty.call(config, "alpn")) request.alpn = config.alpn;
	if (config.tlsVersion) request.tlsVersion = config.tlsVersion;
	if (config["tls-max"]) request.tlsMax = config["tls-max"];
	if (config["tls13-ciphers"]) request.tls13Ciphers = config["tls13-ciphers"];
	if (config["tlsauthtype"]) request.tlsauthtype = config["tlsauthtype"];
	if (config["tlspassword"]) request.tlspassword = config["tlspassword"];
	if (config["tlsuser"]) request.tlsuser = config["tlsuser"];
	if (Object.prototype.hasOwnProperty.call(config, "ssl-allow-beast")) request.sslAllowBeast = config["ssl-allow-beast"];
	if (Object.prototype.hasOwnProperty.call(config, "ssl-auto-client-cert")) request.sslAutoClientCert = config["ssl-auto-client-cert"];
	if (Object.prototype.hasOwnProperty.call(config, "ssl-no-revoke")) request.sslNoRevoke = config["ssl-no-revoke"];
	if (Object.prototype.hasOwnProperty.call(config, "ssl-reqd")) request.sslReqd = config["ssl-reqd"];
	if (Object.prototype.hasOwnProperty.call(config, "ssl-revoke-best-effort")) request.sslRevokeBestEffort = config["ssl-revoke-best-effort"];
	if (Object.prototype.hasOwnProperty.call(config, "ssl")) request.ssl = config["ssl"];
	if (Object.prototype.hasOwnProperty.call(config, "sslv2")) request.sslv2 = config["sslv2"];
	if (Object.prototype.hasOwnProperty.call(config, "sslv3")) request.sslv3 = config["sslv3"];
	if (config["doh-url"]) request.dohUrl = config["doh-url"];
	if (Object.prototype.hasOwnProperty.call(config, "doh-insecure")) request.dohInsecure = config["doh-insecure"];
	if (Object.prototype.hasOwnProperty.call(config, "doh-cert-status")) request.dohCertStatus = config["doh-cert-status"];
	if (config.proxy) {
		request.proxy = config.proxy;
		if (request.proxyType && request.proxyType !== "http2") delete request.proxyType;
		if (config["proxy-user"]) request.proxyAuth = config["proxy-user"];
	}
	if (Object.prototype.hasOwnProperty.call(config, "proxytunnel")) request.proxytunnel = config.proxytunnel;
	if (config.noproxy) request.noproxy = config.noproxy;
	if (config.preproxy) request.preproxy = config.preproxy;
	if (Object.prototype.hasOwnProperty.call(config, "proxy-anyauth")) request.proxyAnyauth = config["proxy-anyauth"];
	if (Object.prototype.hasOwnProperty.call(config, "proxy-basic")) request.proxyBasic = config["proxy-basic"];
	if (Object.prototype.hasOwnProperty.call(config, "proxy-digest")) request.proxyDigest = config["proxy-digest"];
	if (Object.prototype.hasOwnProperty.call(config, "proxy-negotiate")) request.proxyNegotiate = config["proxy-negotiate"];
	if (Object.prototype.hasOwnProperty.call(config, "proxy-ntlm")) request.proxyNtlm = config["proxy-ntlm"];
	if (Object.prototype.hasOwnProperty.call(config, "proxy-ca-native")) request.proxyCaNative = config["proxy-ca-native"];
	if (config["proxy-cacert"]) request.proxyCacert = config["proxy-cacert"];
	if (config["proxy-capath"]) request.proxyCapath = config["proxy-capath"];
	if (config["proxy-cert-type"]) request.proxyCertType = config["proxy-cert-type"];
	if (config["proxy-cert"]) request.proxyCert = config["proxy-cert"];
	if (config["proxy-ciphers"]) request.proxyCiphers = config["proxy-ciphers"];
	if (config["proxy-crlfile"]) request.proxyCrlfile = config["proxy-crlfile"];
	if (config["proxy-http2"]) request.proxyType = "http2";
	if (config["proxy1.0"]) {
		request.proxy = config["proxy1.0"];
		request.proxyType = "http1";
	}
	if (Object.prototype.hasOwnProperty.call(config, "proxy-insecure")) request.proxyInsecure = config["proxy-insecure"];
	if (config["proxy-key"]) request.proxyKey = config["proxy-key"];
	if (config["proxy-key-type"]) request.proxyKeyType = config["proxy-key-type"];
	if (config["proxy-pass"]) request.proxyPass = config["proxy-pass"];
	if (config["proxy-pinnedpubkey"]) request.proxyPinnedpubkey = config["proxy-pinnedpubkey"];
	if (config["proxy-pinnedpubkey"]) request.proxyPinnedpubkey = config["proxy-pinnedpubkey"];
	if (config["proxy-service-name"]) request.proxyServiceName = config["proxy-service-name"];
	if (Object.prototype.hasOwnProperty.call(config, "proxy-ssl-allow-beast")) request.proxySslAllowBeast = config["proxy-ssl-allow-beast"];
	if (Object.prototype.hasOwnProperty.call(config, "proxy-ssl-auto-client-cert")) request.proxySslAutoClientCert = config["proxy-ssl-auto-client-cert"];
	if (config["proxy-tls13-ciphers"]) request.proxyTls13Ciphers = config["proxy-tls13-ciphers"];
	if (config["proxy-tlsauthtype"]) {
		request.proxyTlsauthtype = config["proxy-tlsauthtype"];
		if (request.proxyTlsauthtype.isString() && !eq(request.proxyTlsauthtype, "SRP")) warnf(global_, ["proxy-tlsauthtype", "proxy-tlsauthtype is not supported: " + request.proxyTlsauthtype]);
	}
	if (config["proxy-tlspassword"]) request.proxyTlspassword = config["proxy-tlspassword"];
	if (config["proxy-tlsuser"]) request.proxyTlsuser = config["proxy-tlsuser"];
	if (Object.prototype.hasOwnProperty.call(config, "proxy-tlsv1")) request.proxyTlsv1 = config["proxy-tlsv1"];
	if (config["proxy-user"]) request.proxyUser = config["proxy-user"];
	if (Object.prototype.hasOwnProperty.call(config, "proxytunnel")) request.proxytunnel = config["proxytunnel"];
	if (config["socks4"]) {
		request.proxy = config["socks4"];
		request.proxyType = "socks4";
	}
	if (config["socks4a"]) {
		request.proxy = config["socks4a"];
		request.proxyType = "socks4a";
	}
	if (config["socks5"]) {
		request.proxy = config["socks5"];
		request.proxyType = "socks5";
	}
	if (config["socks5-hostname"]) {
		request.proxy = config["socks5-hostname"];
		request.proxyType = "socks5-hostname";
	}
	if (Object.prototype.hasOwnProperty.call(config, "socks5-basic")) request.socks5Basic = config["socks5-basic"];
	if (Object.prototype.hasOwnProperty.call(config, "socks5-gssapi-nec")) request.socks5GssapiNec = config["socks5-gssapi-nec"];
	if (config["socks5-gssapi-service"]) request.socks5GssapiService = config["socks5-gssapi-service"];
	if (Object.prototype.hasOwnProperty.call(config, "socks5-gssapi")) request.socks5Gssapi = config["socks5-gssapi"];
	if (config["haproxy-clientip"]) request.haproxyClientIp = config["haproxy-clientip"];
	if (Object.prototype.hasOwnProperty.call(config, "haproxy-protocol")) request.haproxyProtocol = config["haproxy-protocol"];
	if (config["max-time"]) {
		request.timeout = config["max-time"];
		if (config["max-time"].isString() && isNaN(parseFloat(config["max-time"].toString()))) warnf(global_, ["max-time-not-number", "option --max-time: expected a proper numerical parameter: " + JSON.stringify(config["max-time"].toString())]);
	}
	if (config["connect-timeout"]) {
		request.connectTimeout = config["connect-timeout"];
		if (config["connect-timeout"].isString() && isNaN(parseFloat(config["connect-timeout"].toString()))) warnf(global_, ["connect-timeout-not-number", "option --connect-timeout: expected a proper numerical parameter: " + JSON.stringify(config["connect-timeout"].toString())]);
	}
	if (config["expect100-timeout"]) {
		request.expect100Timeout = config["expect100-timeout"];
		if (config["expect100-timeout"].isString() && isNaN(parseFloat(config["expect100-timeout"].toString()))) warnf(global_, ["expect100-timeout-not-number", "option --expect100-timeout: expected a proper numerical parameter: " + JSON.stringify(config["expect100-timeout"].toString())]);
	}
	if (config["happy-eyeballs-timeout-ms"]) request.happyEyeballsTimeoutMs = config["happy-eyeballs-timeout-ms"];
	if (config["speed-limit"]) request.speedLimit = config["speed-limit"];
	if (config["speed-time"]) request.speedTime = config["speed-time"];
	if (config["limit-rate"]) request.limitRate = config["limit-rate"];
	if (config["max-filesize"]) request.maxFilesize = config["max-filesize"];
	if (Object.prototype.hasOwnProperty.call(config, "keepalive")) request.keepAlive = config.keepalive;
	if (config["keepalive-time"]) request.keepAliveTime = config["keepalive-time"];
	if (config["alt-svc"]) request.altSvc = config["alt-svc"];
	if (Object.prototype.hasOwnProperty.call(config, "location")) request.followRedirects = config.location;
	if (config["location-trusted"]) request.followRedirectsTrusted = config["location-trusted"];
	if (config["max-redirs"]) {
		request.maxRedirects = config["max-redirs"].trim();
		if (config["max-redirs"].isString() && !isInt(config["max-redirs"].toString())) warnf(global_, ["max-redirs-not-int", "option --max-redirs: expected a proper numerical parameter: " + JSON.stringify(config["max-redirs"].toString())]);
	}
	if (Object.prototype.hasOwnProperty.call(config, "post301")) request.post301 = config.post301;
	if (Object.prototype.hasOwnProperty.call(config, "post302")) request.post302 = config.post302;
	if (Object.prototype.hasOwnProperty.call(config, "post303")) request.post303 = config.post303;
	if (config.fail) request.fail = config.fail;
	if (config.retry) request.retry = config.retry;
	if (config["retry-max-time"]) request.retryMaxTime = config["retry-max-time"];
	if (Object.prototype.hasOwnProperty.call(config, "ftp-skip-pasv-ip")) request.ftpSkipPasvIp = config["ftp-skip-pasv-ip"];
	if (config.httpVersion) {
		if (config.httpVersion === "2" || config.httpVersion === "2-prior-knowledge") request.http2 = true;
		if (config.httpVersion === "3" || config.httpVersion === "3-only") request.http3 = true;
		request.httpVersion = config.httpVersion;
	}
	if (Object.prototype.hasOwnProperty.call(config, "http0.9")) request.http0_9 = config["http0.9"];
	if (config.resolve && config.resolve.length) request.resolve = config.resolve;
	if (config["connect-to"] && config["connect-to"].length) request.connectTo = config["connect-to"];
	if (config["unix-socket"]) request.unixSocket = config["unix-socket"];
	if (config["abstract-unix-socket"]) request.abstractUnixSocket = config["abstract-unix-socket"];
	if (config["netrc-optional"]) request.netrc = "optional";
	else if (config.netrc || config["netrc-file"]) request.netrc = "required";
	else if (config.netrc === false) request.netrc = "ignored";
	if (config["netrc-file"]) request.netrcFile = config["netrc-file"];
	if (config["use-ascii"]) request.useAscii = config["use-ascii"];
	if (config["continue-at"]) request.continueAt = config["continue-at"];
	if (Object.prototype.hasOwnProperty.call(config, "crlf")) request.crlf = config.crlf;
	if (Object.prototype.hasOwnProperty.call(config, "clobber")) request.clobber = config.clobber;
	if (Object.prototype.hasOwnProperty.call(config, "remote-time")) request.remoteTime = config["remote-time"];
	if (Object.prototype.hasOwnProperty.call(global_, "verbose")) request.verbose = global_.verbose;
	if (Object.prototype.hasOwnProperty.call(global_, "silent")) request.silent = global_.silent;
	return request;
}
function buildRequests(global_, stdin, stdinFile) {
	if (!global_.configs.length) warnf(global_, ["no-configs", "got empty config object"]);
	return global_.configs.map((config) => buildRequest(global_, config, stdin, stdinFile));
}
function getFirst(requests, warnings, support) {
	if (requests.length > 1) warnings.push(["next", "got " + requests.length + " curl requests, only converting the first one"]);
	const request = requests[0];
	warnIfPartsIgnored(request, warnings, support);
	return request;
}
// node_modules/curlconverter/dist/src/parse.js
function clip(s, maxLength = 30) {
	if (s.length > maxLength) return s.slice(0, maxLength - 3) + "...";
	return s;
}
function findCommands(curlCommand, warnings) {
	if (typeof curlCommand === "string") return tokenize(curlCommand, warnings);
	if (curlCommand.length === 0) throw new CCError("no arguments provided");
	if (curlCommand[0].trim() !== "curl") throw new CCError("command should begin with \"curl\" but instead begins with " + JSON.stringify(clip(curlCommand[0])));
	return [[
		curlCommand.map((arg) => new Word(arg)),
		void 0,
		void 0
	]];
}
/**
* Accepts a string of Bash code or a tokenized argv array.
* Returns an array of parsed curl objects.
* @param command a string of Bash code containing at least one curl command or an
* array of shell argument tokens (meant for passing process.argv).
*/
function parse$1(command, supportedArgs, warnings = []) {
	let requests = [];
	const curlCommands = findCommands(command, warnings);
	for (const [argv, stdin, stdinFile] of curlCommands) {
		const [globalConfig] = parseArgs(argv, curlLongOpts, curlLongOptsShortened, curlShortOpts, supportedArgs, warnings);
		requests = requests.concat(buildRequests(globalConfig, stdin, stdinFile));
	}
	return requests;
}
// node_modules/yamljs/lib/Pattern.js
var require_Pattern = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = (function() {
		Pattern.prototype.regex = null;
		Pattern.prototype.rawRegex = null;
		Pattern.prototype.cleanedRegex = null;
		Pattern.prototype.mapping = null;
		function Pattern(rawRegex, modifiers) {
			var _char, capturingBracketNumber, cleanedRegex, i, len, mapping, name, part, subChar;
			if (modifiers == null) modifiers = "";
			cleanedRegex = "";
			len = rawRegex.length;
			mapping = null;
			capturingBracketNumber = 0;
			i = 0;
			while (i < len) {
				_char = rawRegex.charAt(i);
				if (_char === "\\") {
					cleanedRegex += rawRegex.slice(i, +(i + 1) + 1 || 9e9);
					i++;
				} else if (_char === "(") {
					if (i < len - 2) {
						part = rawRegex.slice(i, +(i + 2) + 1 || 9e9);
						if (part === "(?:") {
							i += 2;
							cleanedRegex += part;
						} else if (part === "(?<") {
							capturingBracketNumber++;
							i += 2;
							name = "";
							while (i + 1 < len) {
								subChar = rawRegex.charAt(i + 1);
								if (subChar === ">") {
									cleanedRegex += "(";
									i++;
									if (name.length > 0) {
										if (mapping == null) mapping = {};
										mapping[name] = capturingBracketNumber;
									}
									break;
								} else name += subChar;
								i++;
							}
						} else {
							cleanedRegex += _char;
							capturingBracketNumber++;
						}
					} else cleanedRegex += _char;
				} else cleanedRegex += _char;
				i++;
			}
			this.rawRegex = rawRegex;
			this.cleanedRegex = cleanedRegex;
			this.regex = new RegExp(this.cleanedRegex, "g" + modifiers.replace("g", ""));
			this.mapping = mapping;
		}
		Pattern.prototype.exec = function(str) {
			var index, matches, name, ref;
			this.regex.lastIndex = 0;
			matches = this.regex.exec(str);
			if (matches == null) return null;
			if (this.mapping != null) {
				ref = this.mapping;
				for (name in ref) {
					index = ref[name];
					matches[name] = matches[index];
				}
			}
			return matches;
		};
		Pattern.prototype.test = function(str) {
			this.regex.lastIndex = 0;
			return this.regex.test(str);
		};
		Pattern.prototype.replace = function(str, replacement) {
			this.regex.lastIndex = 0;
			return str.replace(this.regex, replacement);
		};
		Pattern.prototype.replaceAll = function(str, replacement, limit) {
			var count;
			if (limit == null) limit = 0;
			this.regex.lastIndex = 0;
			count = 0;
			while (this.regex.test(str) && (limit === 0 || count < limit)) {
				this.regex.lastIndex = 0;
				str = str.replace(this.regex, replacement);
				count++;
			}
			return [str, count];
		};
		return Pattern;
	})();
}));
// node_modules/yamljs/lib/Utils.js
var require_Utils = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Pattern;
	var Utils;
	var hasProp = {}.hasOwnProperty;
	Pattern = require_Pattern();
	Utils = (function() {
		function Utils() {}
		Utils.REGEX_LEFT_TRIM_BY_CHAR = {};
		Utils.REGEX_RIGHT_TRIM_BY_CHAR = {};
		Utils.REGEX_SPACES = /\s+/g;
		Utils.REGEX_DIGITS = /^\d+$/;
		Utils.REGEX_OCTAL = /[^0-7]/gi;
		Utils.REGEX_HEXADECIMAL = /[^a-f0-9]/gi;
		Utils.PATTERN_DATE = new Pattern("^(?<year>[0-9][0-9][0-9][0-9])-(?<month>[0-9][0-9]?)-(?<day>[0-9][0-9]?)(?:(?:[Tt]|[ 	]+)(?<hour>[0-9][0-9]?):(?<minute>[0-9][0-9]):(?<second>[0-9][0-9])(?:.(?<fraction>[0-9]*))?(?:[ 	]*(?<tz>Z|(?<tz_sign>[-+])(?<tz_hour>[0-9][0-9]?)(?::(?<tz_minute>[0-9][0-9]))?))?)?$", "i");
		Utils.LOCAL_TIMEZONE_OFFSET = (/* @__PURE__ */ new Date()).getTimezoneOffset() * 60 * 1e3;
		Utils.trim = function(str, _char) {
			var regexLeft, regexRight;
			if (_char == null) _char = "\\s";
			regexLeft = this.REGEX_LEFT_TRIM_BY_CHAR[_char];
			if (regexLeft == null) this.REGEX_LEFT_TRIM_BY_CHAR[_char] = regexLeft = new RegExp("^" + _char + _char + "*");
			regexLeft.lastIndex = 0;
			regexRight = this.REGEX_RIGHT_TRIM_BY_CHAR[_char];
			if (regexRight == null) this.REGEX_RIGHT_TRIM_BY_CHAR[_char] = regexRight = new RegExp(_char + "" + _char + "*$");
			regexRight.lastIndex = 0;
			return str.replace(regexLeft, "").replace(regexRight, "");
		};
		Utils.ltrim = function(str, _char) {
			var regexLeft;
			if (_char == null) _char = "\\s";
			regexLeft = this.REGEX_LEFT_TRIM_BY_CHAR[_char];
			if (regexLeft == null) this.REGEX_LEFT_TRIM_BY_CHAR[_char] = regexLeft = new RegExp("^" + _char + _char + "*");
			regexLeft.lastIndex = 0;
			return str.replace(regexLeft, "");
		};
		Utils.rtrim = function(str, _char) {
			var regexRight;
			if (_char == null) _char = "\\s";
			regexRight = this.REGEX_RIGHT_TRIM_BY_CHAR[_char];
			if (regexRight == null) this.REGEX_RIGHT_TRIM_BY_CHAR[_char] = regexRight = new RegExp(_char + "" + _char + "*$");
			regexRight.lastIndex = 0;
			return str.replace(regexRight, "");
		};
		Utils.isEmpty = function(value) {
			return !value || value === "" || value === "0" || value instanceof Array && value.length === 0 || this.isEmptyObject(value);
		};
		Utils.isEmptyObject = function(value) {
			var k;
			return value instanceof Object && (function() {
				var results = [];
				for (k in value) {
					if (!hasProp.call(value, k)) continue;
					results.push(k);
				}
				return results;
			})().length === 0;
		};
		Utils.subStrCount = function(string, subString, start, length) {
			var c = 0, i, j, len, ref, sublen;
			string = "" + string;
			subString = "" + subString;
			if (start != null) string = string.slice(start);
			if (length != null) string = string.slice(0, length);
			len = string.length;
			sublen = subString.length;
			for (i = j = 0, ref = len; 0 <= ref ? j < ref : j > ref; i = 0 <= ref ? ++j : --j) if (subString === string.slice(i, sublen)) {
				c++;
				i += sublen - 1;
			}
			return c;
		};
		Utils.isDigits = function(input) {
			this.REGEX_DIGITS.lastIndex = 0;
			return this.REGEX_DIGITS.test(input);
		};
		Utils.octDec = function(input) {
			this.REGEX_OCTAL.lastIndex = 0;
			return parseInt((input + "").replace(this.REGEX_OCTAL, ""), 8);
		};
		Utils.hexDec = function(input) {
			this.REGEX_HEXADECIMAL.lastIndex = 0;
			input = this.trim(input);
			if ((input + "").slice(0, 2) === "0x") input = (input + "").slice(2);
			return parseInt((input + "").replace(this.REGEX_HEXADECIMAL, ""), 16);
		};
		Utils.utf8chr = function(c) {
			var ch = String.fromCharCode;
			if (128 > (c %= 2097152)) return ch(c);
			if (2048 > c) return ch(192 | c >> 6) + ch(128 | c & 63);
			if (65536 > c) return ch(224 | c >> 12) + ch(128 | c >> 6 & 63) + ch(128 | c & 63);
			return ch(240 | c >> 18) + ch(128 | c >> 12 & 63) + ch(128 | c >> 6 & 63) + ch(128 | c & 63);
		};
		Utils.parseBoolean = function(input, strict) {
			var lowerInput;
			if (strict == null) strict = true;
			if (typeof input === "string") {
				lowerInput = input.toLowerCase();
				if (!strict) {
					if (lowerInput === "no") return false;
				}
				if (lowerInput === "0") return false;
				if (lowerInput === "false") return false;
				if (lowerInput === "") return false;
				return true;
			}
			return !!input;
		};
		Utils.isNumeric = function(input) {
			this.REGEX_SPACES.lastIndex = 0;
			return typeof input === "number" || typeof input === "string" && !isNaN(input) && input.replace(this.REGEX_SPACES, "") !== "";
		};
		Utils.stringToDate = function(str) {
			var date, day, fraction, hour, info, minute, month, second, tz_hour, tz_minute, tz_offset, year;
			if (!(str != null ? str.length : void 0)) return null;
			info = this.PATTERN_DATE.exec(str);
			if (!info) return null;
			year = parseInt(info.year, 10);
			month = parseInt(info.month, 10) - 1;
			day = parseInt(info.day, 10);
			if (info.hour == null) {
				date = new Date(Date.UTC(year, month, day));
				return date;
			}
			hour = parseInt(info.hour, 10);
			minute = parseInt(info.minute, 10);
			second = parseInt(info.second, 10);
			if (info.fraction != null) {
				fraction = info.fraction.slice(0, 3);
				while (fraction.length < 3) fraction += "0";
				fraction = parseInt(fraction, 10);
			} else fraction = 0;
			if (info.tz != null) {
				tz_hour = parseInt(info.tz_hour, 10);
				if (info.tz_minute != null) tz_minute = parseInt(info.tz_minute, 10);
				else tz_minute = 0;
				tz_offset = (tz_hour * 60 + tz_minute) * 6e4;
				if ("-" === info.tz_sign) tz_offset *= -1;
			}
			date = new Date(Date.UTC(year, month, day, hour, minute, second, fraction));
			if (tz_offset) date.setTime(date.getTime() - tz_offset);
			return date;
		};
		Utils.strRepeat = function(str, number) {
			var i, res = "";
			i = 0;
			while (i < number) {
				res += str;
				i++;
			}
			return res;
		};
		Utils.getStringFromFile = function(path, callback) {
			var data, fs, j, len1, name, ref, req, xhr;
			if (callback == null) callback = null;
			xhr = null;
			if (typeof window !== "undefined" && window !== null) {
				if (window.XMLHttpRequest) xhr = new XMLHttpRequest();
				else if (window.ActiveXObject) {
					ref = [
						"Msxml2.XMLHTTP.6.0",
						"Msxml2.XMLHTTP.3.0",
						"Msxml2.XMLHTTP",
						"Microsoft.XMLHTTP"
					];
					for (j = 0, len1 = ref.length; j < len1; j++) {
						name = ref[j];
						try {
							xhr = new ActiveXObject(name);
						} catch (error) {}
					}
				}
			}
			if (xhr != null) {
				if (callback != null) {
					xhr.onreadystatechange = function() {
						if (xhr.readyState === 4) {
							if (xhr.status === 200 || xhr.status === 0) return callback(xhr.responseText);
							else return callback(null);
						}
					};
					xhr.open("GET", path, true);
					return xhr.send(null);
				} else {
					xhr.open("GET", path, false);
					xhr.send(null);
					if (xhr.status === 200 || xhr.status === 0) return xhr.responseText;
					return null;
				}
			} else {
				req = __require;
				fs = req("fs");
				if (callback != null) return fs.readFile(path, function(err, data) {
					if (err) return callback(null);
					else return callback(String(data));
				});
				else {
					data = fs.readFileSync(path);
					if (data != null) return String(data);
					return null;
				}
			}
		};
		return Utils;
	})();
	module.exports = Utils;
}));
// node_modules/yamljs/lib/Unescaper.js
var require_Unescaper = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Pattern;
	var Unescaper;
	var Utils = require_Utils();
	Pattern = require_Pattern();
	Unescaper = (function() {
		function Unescaper() {}
		Unescaper.PATTERN_ESCAPED_CHARACTER = new Pattern("\\\\([0abt	nvfre \"\\/\\\\N_LP]|x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|U[0-9a-fA-F]{8})");
		Unescaper.unescapeSingleQuotedString = function(value) {
			return value.replace(/\'\'/g, "'");
		};
		Unescaper.unescapeDoubleQuotedString = function(value) {
			if (this._unescapeCallback == null) this._unescapeCallback = (function(_this) {
				return function(str) {
					return _this.unescapeCharacter(str);
				};
			})(this);
			return this.PATTERN_ESCAPED_CHARACTER.replace(value, this._unescapeCallback);
		};
		Unescaper.unescapeCharacter = function(value) {
			var ch = String.fromCharCode;
			switch (value.charAt(1)) {
				case "0": return ch(0);
				case "a": return ch(7);
				case "b": return ch(8);
				case "t": return "	";
				case "	": return "	";
				case "n": return "\n";
				case "v": return ch(11);
				case "f": return ch(12);
				case "r": return ch(13);
				case "e": return ch(27);
				case " ": return " ";
				case "\"": return "\"";
				case "/": return "/";
				case "\\": return "\\";
				case "N": return ch(133);
				case "_": return ch(160);
				case "L": return ch(8232);
				case "P": return ch(8233);
				case "x": return Utils.utf8chr(Utils.hexDec(value.substr(2, 2)));
				case "u": return Utils.utf8chr(Utils.hexDec(value.substr(2, 4)));
				case "U": return Utils.utf8chr(Utils.hexDec(value.substr(2, 8)));
				default: return "";
			}
		};
		return Unescaper;
	})();
	module.exports = Unescaper;
}));
// node_modules/yamljs/lib/Escaper.js
var require_Escaper = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Escaper;
	var Pattern = require_Pattern();
	Escaper = (function() {
		var ch;
		function Escaper() {}
		Escaper.LIST_ESCAPEES = [
			"\\",
			"\\\\",
			"\\\"",
			"\"",
			"\0",
			"",
			"",
			"",
			"",
			"",
			"",
			"\x07",
			"\b",
			"	",
			"\n",
			"\v",
			"\f",
			"\r",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"",
			"\x1B",
			"",
			"",
			"",
			"",
			(ch = String.fromCharCode)(133),
			ch(160),
			ch(8232),
			ch(8233)
		];
		Escaper.LIST_ESCAPED = [
			"\\\\",
			"\\\"",
			"\\\"",
			"\\\"",
			"\\0",
			"\\x01",
			"\\x02",
			"\\x03",
			"\\x04",
			"\\x05",
			"\\x06",
			"\\a",
			"\\b",
			"\\t",
			"\\n",
			"\\v",
			"\\f",
			"\\r",
			"\\x0e",
			"\\x0f",
			"\\x10",
			"\\x11",
			"\\x12",
			"\\x13",
			"\\x14",
			"\\x15",
			"\\x16",
			"\\x17",
			"\\x18",
			"\\x19",
			"\\x1a",
			"\\e",
			"\\x1c",
			"\\x1d",
			"\\x1e",
			"\\x1f",
			"\\N",
			"\\_",
			"\\L",
			"\\P"
		];
		Escaper.MAPPING_ESCAPEES_TO_ESCAPED = (function() {
			var i, j, mapping = {}, ref;
			for (i = j = 0, ref = Escaper.LIST_ESCAPEES.length; 0 <= ref ? j < ref : j > ref; i = 0 <= ref ? ++j : --j) mapping[Escaper.LIST_ESCAPEES[i]] = Escaper.LIST_ESCAPED[i];
			return mapping;
		})();
		Escaper.PATTERN_CHARACTERS_TO_ESCAPE = new Pattern("[\\x00-\\x1f]|Â|Â\xA0|â¨|â©");
		Escaper.PATTERN_MAPPING_ESCAPEES = new Pattern(Escaper.LIST_ESCAPEES.join("|").split("\\").join("\\\\"));
		Escaper.PATTERN_SINGLE_QUOTING = new Pattern("[\\s'\":{}[\\],&*#?]|^[-?|<>=!%@`]");
		Escaper.requiresDoubleQuoting = function(value) {
			return this.PATTERN_CHARACTERS_TO_ESCAPE.test(value);
		};
		Escaper.escapeWithDoubleQuotes = function(value) {
			return "\"" + this.PATTERN_MAPPING_ESCAPEES.replace(value, (function(_this) {
				return function(str) {
					return _this.MAPPING_ESCAPEES_TO_ESCAPED[str];
				};
			})(this)) + "\"";
		};
		Escaper.requiresSingleQuoting = function(value) {
			return this.PATTERN_SINGLE_QUOTING.test(value);
		};
		Escaper.escapeWithSingleQuotes = function(value) {
			return "'" + value.replace(/'/g, "''") + "'";
		};
		return Escaper;
	})();
	module.exports = Escaper;
}));
// node_modules/yamljs/lib/Exception/ParseException.js
var require_ParseException = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var ParseException;
	var extend = function(child, parent) {
		for (var key in parent) if (hasProp.call(parent, key)) child[key] = parent[key];
		function ctor() {
			this.constructor = child;
		}
		ctor.prototype = parent.prototype;
		child.prototype = new ctor();
		child.__super__ = parent.prototype;
		return child;
	};
	var hasProp = {}.hasOwnProperty;
	ParseException = (function(superClass) {
		extend(ParseException, superClass);
		function ParseException(message, parsedLine, snippet) {
			this.message = message;
			this.parsedLine = parsedLine;
			this.snippet = snippet;
		}
		ParseException.prototype.toString = function() {
			if (this.parsedLine != null && this.snippet != null) return "<ParseException> " + this.message + " (line " + this.parsedLine + ": '" + this.snippet + "')";
			else return "<ParseException> " + this.message;
		};
		return ParseException;
	})(Error);
	module.exports = ParseException;
}));
// node_modules/yamljs/lib/Exception/ParseMore.js
var require_ParseMore = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var ParseMore;
	var extend = function(child, parent) {
		for (var key in parent) if (hasProp.call(parent, key)) child[key] = parent[key];
		function ctor() {
			this.constructor = child;
		}
		ctor.prototype = parent.prototype;
		child.prototype = new ctor();
		child.__super__ = parent.prototype;
		return child;
	};
	var hasProp = {}.hasOwnProperty;
	ParseMore = (function(superClass) {
		extend(ParseMore, superClass);
		function ParseMore(message, parsedLine, snippet) {
			this.message = message;
			this.parsedLine = parsedLine;
			this.snippet = snippet;
		}
		ParseMore.prototype.toString = function() {
			if (this.parsedLine != null && this.snippet != null) return "<ParseMore> " + this.message + " (line " + this.parsedLine + ": '" + this.snippet + "')";
			else return "<ParseMore> " + this.message;
		};
		return ParseMore;
	})(Error);
	module.exports = ParseMore;
}));
// node_modules/yamljs/lib/Exception/DumpException.js
var require_DumpException = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var DumpException;
	var extend = function(child, parent) {
		for (var key in parent) if (hasProp.call(parent, key)) child[key] = parent[key];
		function ctor() {
			this.constructor = child;
		}
		ctor.prototype = parent.prototype;
		child.prototype = new ctor();
		child.__super__ = parent.prototype;
		return child;
	};
	var hasProp = {}.hasOwnProperty;
	DumpException = (function(superClass) {
		extend(DumpException, superClass);
		function DumpException(message, parsedLine, snippet) {
			this.message = message;
			this.parsedLine = parsedLine;
			this.snippet = snippet;
		}
		DumpException.prototype.toString = function() {
			if (this.parsedLine != null && this.snippet != null) return "<DumpException> " + this.message + " (line " + this.parsedLine + ": '" + this.snippet + "')";
			else return "<DumpException> " + this.message;
		};
		return DumpException;
	})(Error);
	module.exports = DumpException;
}));
// node_modules/yamljs/lib/Inline.js
var require_Inline = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Escaper;
	var Inline;
	var ParseException;
	var ParseMore;
	var Pattern;
	var Unescaper;
	var Utils;
	var indexOf = [].indexOf || function(item) {
		for (var i = 0, l = this.length; i < l; i++) if (i in this && this[i] === item) return i;
		return -1;
	};
	Pattern = require_Pattern();
	Unescaper = require_Unescaper();
	Escaper = require_Escaper();
	Utils = require_Utils();
	ParseException = require_ParseException();
	ParseMore = require_ParseMore();
	require_DumpException();
	Inline = (function() {
		function Inline() {}
		Inline.REGEX_QUOTED_STRING = "(?:\"(?:[^\"\\\\]*(?:\\\\.[^\"\\\\]*)*)\"|'(?:[^']*(?:''[^']*)*)')";
		Inline.PATTERN_TRAILING_COMMENTS = new Pattern("^\\s*#.*$");
		Inline.PATTERN_QUOTED_SCALAR = new Pattern("^" + Inline.REGEX_QUOTED_STRING);
		Inline.PATTERN_THOUSAND_NUMERIC_SCALAR = new Pattern("^(-|\\+)?[0-9,]+(\\.[0-9]+)?$");
		Inline.PATTERN_SCALAR_BY_DELIMITERS = {};
		Inline.settings = {};
		Inline.configure = function(exceptionOnInvalidType, objectDecoder) {
			if (exceptionOnInvalidType == null) exceptionOnInvalidType = null;
			if (objectDecoder == null) objectDecoder = null;
			this.settings.exceptionOnInvalidType = exceptionOnInvalidType;
			this.settings.objectDecoder = objectDecoder;
		};
		Inline.parse = function(value, exceptionOnInvalidType, objectDecoder) {
			var context, result;
			if (exceptionOnInvalidType == null) exceptionOnInvalidType = false;
			if (objectDecoder == null) objectDecoder = null;
			this.settings.exceptionOnInvalidType = exceptionOnInvalidType;
			this.settings.objectDecoder = objectDecoder;
			if (value == null) return "";
			value = Utils.trim(value);
			if (0 === value.length) return "";
			context = {
				exceptionOnInvalidType,
				objectDecoder,
				i: 0
			};
			switch (value.charAt(0)) {
				case "[":
					result = this.parseSequence(value, context);
					++context.i;
					break;
				case "{":
					result = this.parseMapping(value, context);
					++context.i;
					break;
				default: result = this.parseScalar(value, null, ["\"", "'"], context);
			}
			if (this.PATTERN_TRAILING_COMMENTS.replace(value.slice(context.i), "") !== "") throw new ParseException("Unexpected characters near \"" + value.slice(context.i) + "\".");
			return result;
		};
		Inline.dump = function(value, exceptionOnInvalidType, objectEncoder) {
			var ref, result, type;
			if (exceptionOnInvalidType == null) exceptionOnInvalidType = false;
			if (objectEncoder == null) objectEncoder = null;
			if (value == null) return "null";
			type = typeof value;
			if (type === "object") {
				if (value instanceof Date) return value.toISOString();
				else if (objectEncoder != null) {
					result = objectEncoder(value);
					if (typeof result === "string" || result != null) return result;
				}
				return this.dumpObject(value);
			}
			if (type === "boolean") return value ? "true" : "false";
			if (Utils.isDigits(value)) return type === "string" ? "'" + value + "'" : String(parseInt(value));
			if (Utils.isNumeric(value)) return type === "string" ? "'" + value + "'" : String(parseFloat(value));
			if (type === "number") return value === 1e400 ? ".Inf" : value === -1e400 ? "-.Inf" : isNaN(value) ? ".NaN" : value;
			if (Escaper.requiresDoubleQuoting(value)) return Escaper.escapeWithDoubleQuotes(value);
			if (Escaper.requiresSingleQuoting(value)) return Escaper.escapeWithSingleQuotes(value);
			if ("" === value) return "\"\"";
			if (Utils.PATTERN_DATE.test(value)) return "'" + value + "'";
			if ((ref = value.toLowerCase()) === "null" || ref === "~" || ref === "true" || ref === "false") return "'" + value + "'";
			return value;
		};
		Inline.dumpObject = function(value, exceptionOnInvalidType, objectSupport) {
			var j, key, len1, output, val;
			if (objectSupport == null) objectSupport = null;
			if (value instanceof Array) {
				output = [];
				for (j = 0, len1 = value.length; j < len1; j++) {
					val = value[j];
					output.push(this.dump(val));
				}
				return "[" + output.join(", ") + "]";
			} else {
				output = [];
				for (key in value) {
					val = value[key];
					output.push(this.dump(key) + ": " + this.dump(val));
				}
				return "{" + output.join(", ") + "}";
			}
		};
		Inline.parseScalar = function(scalar, delimiters, stringDelimiters, context, evaluate) {
			var i, joinedDelimiters, match, output, pattern, ref, ref1, strpos, tmp;
			if (delimiters == null) delimiters = null;
			if (stringDelimiters == null) stringDelimiters = ["\"", "'"];
			if (context == null) context = null;
			if (evaluate == null) evaluate = true;
			if (context == null) context = {
				exceptionOnInvalidType: this.settings.exceptionOnInvalidType,
				objectDecoder: this.settings.objectDecoder,
				i: 0
			};
			i = context.i;
			if (ref = scalar.charAt(i), indexOf.call(stringDelimiters, ref) >= 0) {
				output = this.parseQuotedScalar(scalar, context);
				i = context.i;
				if (delimiters != null) {
					tmp = Utils.ltrim(scalar.slice(i), " ");
					if (!(ref1 = tmp.charAt(0), indexOf.call(delimiters, ref1) >= 0)) throw new ParseException("Unexpected characters (" + scalar.slice(i) + ").");
				}
			} else {
				if (!delimiters) {
					output = scalar.slice(i);
					i += output.length;
					strpos = output.indexOf(" #");
					if (strpos !== -1) output = Utils.rtrim(output.slice(0, strpos));
				} else {
					joinedDelimiters = delimiters.join("|");
					pattern = this.PATTERN_SCALAR_BY_DELIMITERS[joinedDelimiters];
					if (pattern == null) {
						pattern = new Pattern("^(.+?)(" + joinedDelimiters + ")");
						this.PATTERN_SCALAR_BY_DELIMITERS[joinedDelimiters] = pattern;
					}
					if (match = pattern.exec(scalar.slice(i))) {
						output = match[1];
						i += output.length;
					} else throw new ParseException("Malformed inline YAML string (" + scalar + ").");
				}
				if (evaluate) output = this.evaluateScalar(output, context);
			}
			context.i = i;
			return output;
		};
		Inline.parseQuotedScalar = function(scalar, context) {
			var i = context.i, match, output;
			if (!(match = this.PATTERN_QUOTED_SCALAR.exec(scalar.slice(i)))) throw new ParseMore("Malformed inline YAML string (" + scalar.slice(i) + ").");
			output = match[0].substr(1, match[0].length - 2);
			if ("\"" === scalar.charAt(i)) output = Unescaper.unescapeDoubleQuotedString(output);
			else output = Unescaper.unescapeSingleQuotedString(output);
			i += match[0].length;
			context.i = i;
			return output;
		};
		Inline.parseSequence = function(sequence, context) {
			var i, isQuoted, len, output = [], ref, value;
			len = sequence.length;
			i = context.i;
			i += 1;
			while (i < len) {
				context.i = i;
				switch (sequence.charAt(i)) {
					case "[":
						output.push(this.parseSequence(sequence, context));
						i = context.i;
						break;
					case "{":
						output.push(this.parseMapping(sequence, context));
						i = context.i;
						break;
					case "]": return output;
					case ",":
					case " ":
					case "\n": break;
					default:
						isQuoted = (ref = sequence.charAt(i)) === "\"" || ref === "'";
						value = this.parseScalar(sequence, [",", "]"], ["\"", "'"], context);
						i = context.i;
						if (!isQuoted && typeof value === "string" && (value.indexOf(": ") !== -1 || value.indexOf(":\n") !== -1)) try {
							value = this.parseMapping("{" + value + "}");
						} catch (error) {}
						output.push(value);
						--i;
				}
				++i;
			}
			throw new ParseMore("Malformed inline YAML string " + sequence);
		};
		Inline.parseMapping = function(mapping, context) {
			var done, i, key, len, output = {}, shouldContinueWhileLoop, value;
			len = mapping.length;
			i = context.i;
			i += 1;
			shouldContinueWhileLoop = false;
			while (i < len) {
				context.i = i;
				switch (mapping.charAt(i)) {
					case " ":
					case ",":
					case "\n":
						++i;
						context.i = i;
						shouldContinueWhileLoop = true;
						break;
					case "}": return output;
				}
				if (shouldContinueWhileLoop) {
					shouldContinueWhileLoop = false;
					continue;
				}
				key = this.parseScalar(mapping, [
					":",
					" ",
					"\n"
				], ["\"", "'"], context, false);
				i = context.i;
				done = false;
				while (i < len) {
					context.i = i;
					switch (mapping.charAt(i)) {
						case "[":
							value = this.parseSequence(mapping, context);
							i = context.i;
							if (output[key] === void 0) output[key] = value;
							done = true;
							break;
						case "{":
							value = this.parseMapping(mapping, context);
							i = context.i;
							if (output[key] === void 0) output[key] = value;
							done = true;
							break;
						case ":":
						case " ":
						case "\n": break;
						default:
							value = this.parseScalar(mapping, [",", "}"], ["\"", "'"], context);
							i = context.i;
							if (output[key] === void 0) output[key] = value;
							done = true;
							--i;
					}
					++i;
					if (done) break;
				}
			}
			throw new ParseMore("Malformed inline YAML string " + mapping);
		};
		Inline.evaluateScalar = function(scalar, context) {
			var cast, date, exceptionOnInvalidType, firstChar, firstSpace, firstWord, objectDecoder, raw, scalarLower, subValue, trimmedScalar;
			scalar = Utils.trim(scalar);
			scalarLower = scalar.toLowerCase();
			switch (scalarLower) {
				case "null":
				case "":
				case "~": return null;
				case "true": return true;
				case "false": return false;
				case ".inf": return 1e400;
				case ".nan": return NaN;
				case "-.inf": return 1e400;
				default:
					firstChar = scalarLower.charAt(0);
					switch (firstChar) {
						case "!":
							firstSpace = scalar.indexOf(" ");
							if (firstSpace === -1) firstWord = scalarLower;
							else firstWord = scalarLower.slice(0, firstSpace);
							switch (firstWord) {
								case "!":
									if (firstSpace !== -1) return parseInt(this.parseScalar(scalar.slice(2)));
									return null;
								case "!str": return Utils.ltrim(scalar.slice(4));
								case "!!str": return Utils.ltrim(scalar.slice(5));
								case "!!int": return parseInt(this.parseScalar(scalar.slice(5)));
								case "!!bool": return Utils.parseBoolean(this.parseScalar(scalar.slice(6)), false);
								case "!!float": return parseFloat(this.parseScalar(scalar.slice(7)));
								case "!!timestamp": return Utils.stringToDate(Utils.ltrim(scalar.slice(11)));
								default:
									if (context == null) context = {
										exceptionOnInvalidType: this.settings.exceptionOnInvalidType,
										objectDecoder: this.settings.objectDecoder,
										i: 0
									};
									objectDecoder = context.objectDecoder, exceptionOnInvalidType = context.exceptionOnInvalidType;
									if (objectDecoder) {
										trimmedScalar = Utils.rtrim(scalar);
										firstSpace = trimmedScalar.indexOf(" ");
										if (firstSpace === -1) return objectDecoder(trimmedScalar, null);
										else {
											subValue = Utils.ltrim(trimmedScalar.slice(firstSpace + 1));
											if (!(subValue.length > 0)) subValue = null;
											return objectDecoder(trimmedScalar.slice(0, firstSpace), subValue);
										}
									}
									if (exceptionOnInvalidType) throw new ParseException("Custom object support when parsing a YAML file has been disabled.");
									return null;
							}
							break;
						case "0": if ("0x" === scalar.slice(0, 2)) return Utils.hexDec(scalar);
						else if (Utils.isDigits(scalar)) return Utils.octDec(scalar);
						else if (Utils.isNumeric(scalar)) return parseFloat(scalar);
						else return scalar;
						case "+":
							if (Utils.isDigits(scalar)) {
								raw = scalar;
								cast = parseInt(raw);
								if (raw === String(cast)) return cast;
								else return raw;
							} else if (Utils.isNumeric(scalar)) return parseFloat(scalar);
							else if (this.PATTERN_THOUSAND_NUMERIC_SCALAR.test(scalar)) return parseFloat(scalar.replace(",", ""));
							return scalar;
						case "-":
							if (Utils.isDigits(scalar.slice(1))) {
								if ("0" === scalar.charAt(1)) return -Utils.octDec(scalar.slice(1));
								else {
									raw = scalar.slice(1);
									cast = parseInt(raw);
									if (raw === String(cast)) return -cast;
									else return -raw;
								}
							} else if (Utils.isNumeric(scalar)) return parseFloat(scalar);
							else if (this.PATTERN_THOUSAND_NUMERIC_SCALAR.test(scalar)) return parseFloat(scalar.replace(",", ""));
							return scalar;
						default:
							if (date = Utils.stringToDate(scalar)) return date;
							else if (Utils.isNumeric(scalar)) return parseFloat(scalar);
							else if (this.PATTERN_THOUSAND_NUMERIC_SCALAR.test(scalar)) return parseFloat(scalar.replace(",", ""));
							return scalar;
					}
			}
		};
		return Inline;
	})();
	module.exports = Inline;
}));
// node_modules/yamljs/lib/Parser.js
var require_Parser = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Inline = require_Inline();
	var ParseException;
	var ParseMore;
	var Parser;
	var Pattern = require_Pattern();
	var Utils = require_Utils();
	ParseException = require_ParseException();
	ParseMore = require_ParseMore();
	Parser = (function() {
		Parser.prototype.PATTERN_FOLDED_SCALAR_ALL = new Pattern("^(?:(?<type>![^\\|>]*)\\s+)?(?<separator>\\||>)(?<modifiers>\\+|\\-|\\d+|\\+\\d+|\\-\\d+|\\d+\\+|\\d+\\-)?(?<comments> +#.*)?$");
		Parser.prototype.PATTERN_FOLDED_SCALAR_END = new Pattern("(?<separator>\\||>)(?<modifiers>\\+|\\-|\\d+|\\+\\d+|\\-\\d+|\\d+\\+|\\d+\\-)?(?<comments> +#.*)?$");
		Parser.prototype.PATTERN_SEQUENCE_ITEM = new Pattern("^\\-((?<leadspaces>\\s+)(?<value>.+?))?\\s*$");
		Parser.prototype.PATTERN_ANCHOR_VALUE = new Pattern("^&(?<ref>[^ ]+) *(?<value>.*)");
		Parser.prototype.PATTERN_COMPACT_NOTATION = new Pattern("^(?<key>" + Inline.REGEX_QUOTED_STRING + "|[^ '\"\\{\\[].*?) *\\:(\\s+(?<value>.+?))?\\s*$");
		Parser.prototype.PATTERN_MAPPING_ITEM = new Pattern("^(?<key>" + Inline.REGEX_QUOTED_STRING + "|[^ '\"\\[\\{].*?) *\\:(\\s+(?<value>.+?))?\\s*$");
		Parser.prototype.PATTERN_DECIMAL = new Pattern("\\d+");
		Parser.prototype.PATTERN_INDENT_SPACES = new Pattern("^ +");
		Parser.prototype.PATTERN_TRAILING_LINES = new Pattern("(\n*)$");
		Parser.prototype.PATTERN_YAML_HEADER = new Pattern("^\\%YAML[: ][\\d\\.]+.*\n", "m");
		Parser.prototype.PATTERN_LEADING_COMMENTS = new Pattern("^(\\#.*?\n)+", "m");
		Parser.prototype.PATTERN_DOCUMENT_MARKER_START = new Pattern("^\\-\\-\\-.*?\n", "m");
		Parser.prototype.PATTERN_DOCUMENT_MARKER_END = new Pattern("^\\.\\.\\.\\s*$", "m");
		Parser.prototype.PATTERN_FOLDED_SCALAR_BY_INDENTATION = {};
		Parser.prototype.CONTEXT_NONE = 0;
		Parser.prototype.CONTEXT_SEQUENCE = 1;
		Parser.prototype.CONTEXT_MAPPING = 2;
		function Parser(offset) {
			this.offset = offset != null ? offset : 0;
			this.lines = [];
			this.currentLineNb = -1;
			this.currentLine = "";
			this.refs = {};
		}
		Parser.prototype.parse = function(value, exceptionOnInvalidType, objectDecoder) {
			var alias, allowOverwrite, block, c, context, data, e, first, i, indent, isRef, j, k, key, l, lastKey, len, len1, len2, len3, lineCount, m, matches, mergeNode, n, name, parsed, parsedItem, parser, ref, ref1, ref2, refName, refValue, val, values;
			if (exceptionOnInvalidType == null) exceptionOnInvalidType = false;
			if (objectDecoder == null) objectDecoder = null;
			this.currentLineNb = -1;
			this.currentLine = "";
			this.lines = this.cleanup(value).split("\n");
			data = null;
			context = this.CONTEXT_NONE;
			allowOverwrite = false;
			while (this.moveToNextLine()) {
				if (this.isCurrentLineEmpty()) continue;
				if ("	" === this.currentLine[0]) throw new ParseException("A YAML file cannot contain tabs as indentation.", this.getRealCurrentLineNb() + 1, this.currentLine);
				isRef = mergeNode = false;
				if (values = this.PATTERN_SEQUENCE_ITEM.exec(this.currentLine)) {
					if (this.CONTEXT_MAPPING === context) throw new ParseException("You cannot define a sequence item when in a mapping");
					context = this.CONTEXT_SEQUENCE;
					if (data == null) data = [];
					if (values.value != null && (matches = this.PATTERN_ANCHOR_VALUE.exec(values.value))) {
						isRef = matches.ref;
						values.value = matches.value;
					}
					if (!(values.value != null) || "" === Utils.trim(values.value, " ") || Utils.ltrim(values.value, " ").indexOf("#") === 0) {
						if (this.currentLineNb < this.lines.length - 1 && !this.isNextLineUnIndentedCollection()) {
							c = this.getRealCurrentLineNb() + 1;
							parser = new Parser(c);
							parser.refs = this.refs;
							data.push(parser.parse(this.getNextEmbedBlock(null, true), exceptionOnInvalidType, objectDecoder));
						} else data.push(null);
					} else if (((ref = values.leadspaces) != null ? ref.length : void 0) && (matches = this.PATTERN_COMPACT_NOTATION.exec(values.value))) {
						c = this.getRealCurrentLineNb();
						parser = new Parser(c);
						parser.refs = this.refs;
						block = values.value;
						indent = this.getCurrentLineIndentation();
						if (this.isNextLineIndented(false)) block += "\n" + this.getNextEmbedBlock(indent + values.leadspaces.length + 1, true);
						data.push(parser.parse(block, exceptionOnInvalidType, objectDecoder));
					} else data.push(this.parseValue(values.value, exceptionOnInvalidType, objectDecoder));
				} else if ((values = this.PATTERN_MAPPING_ITEM.exec(this.currentLine)) && values.key.indexOf(" #") === -1) {
					if (this.CONTEXT_SEQUENCE === context) throw new ParseException("You cannot define a mapping item when in a sequence");
					context = this.CONTEXT_MAPPING;
					if (data == null) data = {};
					Inline.configure(exceptionOnInvalidType, objectDecoder);
					try {
						key = Inline.parseScalar(values.key);
					} catch (error) {
						e = error;
						e.parsedLine = this.getRealCurrentLineNb() + 1;
						e.snippet = this.currentLine;
						throw e;
					}
					if ("<<" === key) {
						mergeNode = true;
						allowOverwrite = true;
						if (((ref1 = values.value) != null ? ref1.indexOf("*") : void 0) === 0) {
							refName = values.value.slice(1);
							if (this.refs[refName] == null) throw new ParseException("Reference \"" + refName + "\" does not exist.", this.getRealCurrentLineNb() + 1, this.currentLine);
							refValue = this.refs[refName];
							if (typeof refValue !== "object") throw new ParseException("YAML merge keys used with a scalar value instead of an object.", this.getRealCurrentLineNb() + 1, this.currentLine);
							if (refValue instanceof Array) for (i = j = 0, len = refValue.length; j < len; i = ++j) {
								value = refValue[i];
								if (data[name = String(i)] == null) data[name] = value;
							}
							else for (key in refValue) {
								value = refValue[key];
								if (data[key] == null) data[key] = value;
							}
						} else {
							if (values.value != null && values.value !== "") value = values.value;
							else value = this.getNextEmbedBlock();
							c = this.getRealCurrentLineNb() + 1;
							parser = new Parser(c);
							parser.refs = this.refs;
							parsed = parser.parse(value, exceptionOnInvalidType);
							if (typeof parsed !== "object") throw new ParseException("YAML merge keys used with a scalar value instead of an object.", this.getRealCurrentLineNb() + 1, this.currentLine);
							if (parsed instanceof Array) for (l = 0, len1 = parsed.length; l < len1; l++) {
								parsedItem = parsed[l];
								if (typeof parsedItem !== "object") throw new ParseException("Merge items must be objects.", this.getRealCurrentLineNb() + 1, parsedItem);
								if (parsedItem instanceof Array) for (i = m = 0, len2 = parsedItem.length; m < len2; i = ++m) {
									value = parsedItem[i];
									k = String(i);
									if (!data.hasOwnProperty(k)) data[k] = value;
								}
								else for (key in parsedItem) {
									value = parsedItem[key];
									if (!data.hasOwnProperty(key)) data[key] = value;
								}
							}
							else for (key in parsed) {
								value = parsed[key];
								if (!data.hasOwnProperty(key)) data[key] = value;
							}
						}
					} else if (values.value != null && (matches = this.PATTERN_ANCHOR_VALUE.exec(values.value))) {
						isRef = matches.ref;
						values.value = matches.value;
					}
					if (mergeNode) {} else if (!(values.value != null) || "" === Utils.trim(values.value, " ") || Utils.ltrim(values.value, " ").indexOf("#") === 0) {
						if (!this.isNextLineIndented() && !this.isNextLineUnIndentedCollection()) {
							if (allowOverwrite || data[key] === void 0) data[key] = null;
						} else {
							c = this.getRealCurrentLineNb() + 1;
							parser = new Parser(c);
							parser.refs = this.refs;
							val = parser.parse(this.getNextEmbedBlock(), exceptionOnInvalidType, objectDecoder);
							if (allowOverwrite || data[key] === void 0) data[key] = val;
						}
					} else {
						val = this.parseValue(values.value, exceptionOnInvalidType, objectDecoder);
						if (allowOverwrite || data[key] === void 0) data[key] = val;
					}
				} else {
					lineCount = this.lines.length;
					if (1 === lineCount || 2 === lineCount && Utils.isEmpty(this.lines[1])) {
						try {
							value = Inline.parse(this.lines[0], exceptionOnInvalidType, objectDecoder);
						} catch (error) {
							e = error;
							e.parsedLine = this.getRealCurrentLineNb() + 1;
							e.snippet = this.currentLine;
							throw e;
						}
						if (typeof value === "object") {
							if (value instanceof Array) first = value[0];
							else for (key in value) {
								first = value[key];
								break;
							}
							if (typeof first === "string" && first.indexOf("*") === 0) {
								data = [];
								for (n = 0, len3 = value.length; n < len3; n++) {
									alias = value[n];
									data.push(this.refs[alias.slice(1)]);
								}
								value = data;
							}
						}
						return value;
					} else if ((ref2 = Utils.ltrim(value).charAt(0)) === "[" || ref2 === "{") try {
						return Inline.parse(value, exceptionOnInvalidType, objectDecoder);
					} catch (error) {
						e = error;
						e.parsedLine = this.getRealCurrentLineNb() + 1;
						e.snippet = this.currentLine;
						throw e;
					}
					throw new ParseException("Unable to parse.", this.getRealCurrentLineNb() + 1, this.currentLine);
				}
				if (isRef) {
					if (data instanceof Array) this.refs[isRef] = data[data.length - 1];
					else {
						lastKey = null;
						for (key in data) lastKey = key;
						this.refs[isRef] = data[lastKey];
					}
				}
			}
			if (Utils.isEmpty(data)) return null;
			else return data;
		};
		Parser.prototype.getRealCurrentLineNb = function() {
			return this.currentLineNb + this.offset;
		};
		Parser.prototype.getCurrentLineIndentation = function() {
			return this.currentLine.length - Utils.ltrim(this.currentLine, " ").length;
		};
		Parser.prototype.getNextEmbedBlock = function(indentation, includeUnindentedCollection) {
			var data, indent, isItUnindentedCollection, newIndent, removeComments, removeCommentsPattern, unindentedEmbedBlock;
			if (indentation == null) indentation = null;
			if (includeUnindentedCollection == null) includeUnindentedCollection = false;
			this.moveToNextLine();
			if (indentation == null) {
				newIndent = this.getCurrentLineIndentation();
				unindentedEmbedBlock = this.isStringUnIndentedCollectionItem(this.currentLine);
				if (!this.isCurrentLineEmpty() && 0 === newIndent && !unindentedEmbedBlock) throw new ParseException("Indentation problem.", this.getRealCurrentLineNb() + 1, this.currentLine);
			} else newIndent = indentation;
			data = [this.currentLine.slice(newIndent)];
			if (!includeUnindentedCollection) isItUnindentedCollection = this.isStringUnIndentedCollectionItem(this.currentLine);
			removeCommentsPattern = this.PATTERN_FOLDED_SCALAR_END;
			removeComments = !removeCommentsPattern.test(this.currentLine);
			while (this.moveToNextLine()) {
				indent = this.getCurrentLineIndentation();
				if (indent === newIndent) removeComments = !removeCommentsPattern.test(this.currentLine);
				if (removeComments && this.isCurrentLineComment()) continue;
				if (this.isCurrentLineBlank()) {
					data.push(this.currentLine.slice(newIndent));
					continue;
				}
				if (isItUnindentedCollection && !this.isStringUnIndentedCollectionItem(this.currentLine) && indent === newIndent) {
					this.moveToPreviousLine();
					break;
				}
				if (indent >= newIndent) data.push(this.currentLine.slice(newIndent));
				else if (Utils.ltrim(this.currentLine).charAt(0) === "#") {} else if (0 === indent) {
					this.moveToPreviousLine();
					break;
				} else throw new ParseException("Indentation problem.", this.getRealCurrentLineNb() + 1, this.currentLine);
			}
			return data.join("\n");
		};
		Parser.prototype.moveToNextLine = function() {
			if (this.currentLineNb >= this.lines.length - 1) return false;
			this.currentLine = this.lines[++this.currentLineNb];
			return true;
		};
		Parser.prototype.moveToPreviousLine = function() {
			this.currentLine = this.lines[--this.currentLineNb];
		};
		Parser.prototype.parseValue = function(value, exceptionOnInvalidType, objectDecoder) {
			var e, foldedIndent, matches, modifiers, pos, ref, ref1, val;
			if (0 === value.indexOf("*")) {
				pos = value.indexOf("#");
				if (pos !== -1) value = value.substr(1, pos - 2);
				else value = value.slice(1);
				if (this.refs[value] === void 0) throw new ParseException("Reference \"" + value + "\" does not exist.", this.currentLine);
				return this.refs[value];
			}
			if (matches = this.PATTERN_FOLDED_SCALAR_ALL.exec(value)) {
				modifiers = (ref = matches.modifiers) != null ? ref : "";
				foldedIndent = Math.abs(parseInt(modifiers));
				if (isNaN(foldedIndent)) foldedIndent = 0;
				val = this.parseFoldedScalar(matches.separator, this.PATTERN_DECIMAL.replace(modifiers, ""), foldedIndent);
				if (matches.type != null) {
					Inline.configure(exceptionOnInvalidType, objectDecoder);
					return Inline.parseScalar(matches.type + " " + val);
				} else return val;
			}
			if ((ref1 = value.charAt(0)) === "[" || ref1 === "{" || ref1 === "\"" || ref1 === "'") while (true) try {
				return Inline.parse(value, exceptionOnInvalidType, objectDecoder);
			} catch (error) {
				e = error;
				if (e instanceof ParseMore && this.moveToNextLine()) value += "\n" + Utils.trim(this.currentLine, " ");
				else {
					e.parsedLine = this.getRealCurrentLineNb() + 1;
					e.snippet = this.currentLine;
					throw e;
				}
			}
			else {
				if (this.isNextLineIndented()) value += "\n" + this.getNextEmbedBlock();
				return Inline.parse(value, exceptionOnInvalidType, objectDecoder);
			}
		};
		Parser.prototype.parseFoldedScalar = function(separator, indicator, indentation) {
			var isCurrentLineBlank, j, len, line, matches, newText, notEOF, pattern, ref, text;
			if (indicator == null) indicator = "";
			if (indentation == null) indentation = 0;
			notEOF = this.moveToNextLine();
			if (!notEOF) return "";
			isCurrentLineBlank = this.isCurrentLineBlank();
			text = "";
			while (notEOF && isCurrentLineBlank) if (notEOF = this.moveToNextLine()) {
				text += "\n";
				isCurrentLineBlank = this.isCurrentLineBlank();
			}
			if (0 === indentation) {
				if (matches = this.PATTERN_INDENT_SPACES.exec(this.currentLine)) indentation = matches[0].length;
			}
			if (indentation > 0) {
				pattern = this.PATTERN_FOLDED_SCALAR_BY_INDENTATION[indentation];
				if (pattern == null) {
					pattern = new Pattern("^ {" + indentation + "}(.*)$");
					Parser.prototype.PATTERN_FOLDED_SCALAR_BY_INDENTATION[indentation] = pattern;
				}
				while (notEOF && (isCurrentLineBlank || (matches = pattern.exec(this.currentLine)))) {
					if (isCurrentLineBlank) text += this.currentLine.slice(indentation);
					else text += matches[1];
					if (notEOF = this.moveToNextLine()) {
						text += "\n";
						isCurrentLineBlank = this.isCurrentLineBlank();
					}
				}
			} else if (notEOF) text += "\n";
			if (notEOF) this.moveToPreviousLine();
			if (">" === separator) {
				newText = "";
				ref = text.split("\n");
				for (j = 0, len = ref.length; j < len; j++) {
					line = ref[j];
					if (line.length === 0 || line.charAt(0) === " ") newText = Utils.rtrim(newText, " ") + line + "\n";
					else newText += line + " ";
				}
				text = newText;
			}
			if ("+" !== indicator) text = Utils.rtrim(text);
			if ("" === indicator) text = this.PATTERN_TRAILING_LINES.replace(text, "\n");
			else if ("-" === indicator) text = this.PATTERN_TRAILING_LINES.replace(text, "");
			return text;
		};
		Parser.prototype.isNextLineIndented = function(ignoreComments) {
			var EOF, currentIndentation, ret;
			if (ignoreComments == null) ignoreComments = true;
			currentIndentation = this.getCurrentLineIndentation();
			EOF = !this.moveToNextLine();
			if (ignoreComments) while (!EOF && this.isCurrentLineEmpty()) EOF = !this.moveToNextLine();
			else while (!EOF && this.isCurrentLineBlank()) EOF = !this.moveToNextLine();
			if (EOF) return false;
			ret = false;
			if (this.getCurrentLineIndentation() > currentIndentation) ret = true;
			this.moveToPreviousLine();
			return ret;
		};
		Parser.prototype.isCurrentLineEmpty = function() {
			var trimmedLine = Utils.trim(this.currentLine, " ");
			return trimmedLine.length === 0 || trimmedLine.charAt(0) === "#";
		};
		Parser.prototype.isCurrentLineBlank = function() {
			return "" === Utils.trim(this.currentLine, " ");
		};
		Parser.prototype.isCurrentLineComment = function() {
			return Utils.ltrim(this.currentLine, " ").charAt(0) === "#";
		};
		Parser.prototype.cleanup = function(value) {
			var count, i, indent, j, l, len, len1, line, lines, ref, ref1, ref2, smallestIndent, trimmedValue;
			if (value.indexOf("\r") !== -1) value = value.split("\r\n").join("\n").split("\r").join("\n");
			count = 0;
			ref = this.PATTERN_YAML_HEADER.replaceAll(value, ""), value = ref[0], count = ref[1];
			this.offset += count;
			ref1 = this.PATTERN_LEADING_COMMENTS.replaceAll(value, "", 1), trimmedValue = ref1[0], count = ref1[1];
			if (count === 1) {
				this.offset += Utils.subStrCount(value, "\n") - Utils.subStrCount(trimmedValue, "\n");
				value = trimmedValue;
			}
			ref2 = this.PATTERN_DOCUMENT_MARKER_START.replaceAll(value, "", 1), trimmedValue = ref2[0], count = ref2[1];
			if (count === 1) {
				this.offset += Utils.subStrCount(value, "\n") - Utils.subStrCount(trimmedValue, "\n");
				value = trimmedValue;
				value = this.PATTERN_DOCUMENT_MARKER_END.replace(value, "");
			}
			lines = value.split("\n");
			smallestIndent = -1;
			for (j = 0, len = lines.length; j < len; j++) {
				line = lines[j];
				if (Utils.trim(line, " ").length === 0) continue;
				indent = line.length - Utils.ltrim(line).length;
				if (smallestIndent === -1 || indent < smallestIndent) smallestIndent = indent;
			}
			if (smallestIndent > 0) {
				for (i = l = 0, len1 = lines.length; l < len1; i = ++l) {
					line = lines[i];
					lines[i] = line.slice(smallestIndent);
				}
				value = lines.join("\n");
			}
			return value;
		};
		Parser.prototype.isNextLineUnIndentedCollection = function(currentIndentation) {
			var notEOF, ret;
			if (currentIndentation == null) currentIndentation = null;
			if (currentIndentation == null) currentIndentation = this.getCurrentLineIndentation();
			notEOF = this.moveToNextLine();
			while (notEOF && this.isCurrentLineEmpty()) notEOF = this.moveToNextLine();
			if (false === notEOF) return false;
			ret = false;
			if (this.getCurrentLineIndentation() === currentIndentation && this.isStringUnIndentedCollectionItem(this.currentLine)) ret = true;
			this.moveToPreviousLine();
			return ret;
		};
		Parser.prototype.isStringUnIndentedCollectionItem = function() {
			return this.currentLine === "-" || this.currentLine.slice(0, 2) === "- ";
		};
		return Parser;
	})();
	module.exports = Parser;
}));
// node_modules/yamljs/lib/Dumper.js
var require_Dumper = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Dumper;
	var Inline;
	var Utils = require_Utils();
	Inline = require_Inline();
	Dumper = (function() {
		function Dumper() {}
		Dumper.indentation = 4;
		Dumper.prototype.dump = function(input, inline, indent, exceptionOnInvalidType, objectEncoder) {
			var i, key, len, output, prefix, value, willBeInlined;
			if (inline == null) inline = 0;
			if (indent == null) indent = 0;
			if (exceptionOnInvalidType == null) exceptionOnInvalidType = false;
			if (objectEncoder == null) objectEncoder = null;
			output = "";
			prefix = indent ? Utils.strRepeat(" ", indent) : "";
			if (inline <= 0 || typeof input !== "object" || input instanceof Date || Utils.isEmpty(input)) output += prefix + Inline.dump(input, exceptionOnInvalidType, objectEncoder);
			else if (input instanceof Array) for (i = 0, len = input.length; i < len; i++) {
				value = input[i];
				willBeInlined = inline - 1 <= 0 || typeof value !== "object" || Utils.isEmpty(value);
				output += prefix + "-" + (willBeInlined ? " " : "\n") + this.dump(value, inline - 1, willBeInlined ? 0 : indent + this.indentation, exceptionOnInvalidType, objectEncoder) + (willBeInlined ? "\n" : "");
			}
			else for (key in input) {
				value = input[key];
				willBeInlined = inline - 1 <= 0 || typeof value !== "object" || Utils.isEmpty(value);
				output += prefix + Inline.dump(key, exceptionOnInvalidType, objectEncoder) + ":" + (willBeInlined ? " " : "\n") + this.dump(value, inline - 1, willBeInlined ? 0 : indent + this.indentation, exceptionOnInvalidType, objectEncoder) + (willBeInlined ? "\n" : "");
			}
			return output;
		};
		return Dumper;
	})();
	module.exports = Dumper;
}));
// node_modules/yamljs/lib/Yaml.js
var require_Yaml = /* @__PURE__ */ __commonJSMin(((exports, module, this$1) => {
	var Dumper;
	var Parser = require_Parser();
	var Utils;
	var Yaml;
	Dumper = require_Dumper();
	Utils = require_Utils();
	Yaml = (function() {
		function Yaml() {}
		Yaml.parse = function(input, exceptionOnInvalidType, objectDecoder) {
			if (exceptionOnInvalidType == null) exceptionOnInvalidType = false;
			if (objectDecoder == null) objectDecoder = null;
			return new Parser().parse(input, exceptionOnInvalidType, objectDecoder);
		};
		Yaml.parseFile = function(path, callback, exceptionOnInvalidType, objectDecoder) {
			var input;
			if (callback == null) callback = null;
			if (exceptionOnInvalidType == null) exceptionOnInvalidType = false;
			if (objectDecoder == null) objectDecoder = null;
			if (callback != null) return Utils.getStringFromFile(path, (function(_this) {
				return function(input) {
					var result = null;
					if (input != null) result = _this.parse(input, exceptionOnInvalidType, objectDecoder);
					callback(result);
				};
			})(this));
			else {
				input = Utils.getStringFromFile(path);
				if (input != null) return this.parse(input, exceptionOnInvalidType, objectDecoder);
				return null;
			}
		};
		Yaml.dump = function(input, inline, indent, exceptionOnInvalidType, objectEncoder) {
			var yaml;
			if (inline == null) inline = 2;
			if (indent == null) indent = 4;
			if (exceptionOnInvalidType == null) exceptionOnInvalidType = false;
			if (objectEncoder == null) objectEncoder = null;
			yaml = new Dumper();
			yaml.indentation = indent;
			return yaml.dump(input, inline, 0, exceptionOnInvalidType, objectEncoder);
		};
		Yaml.stringify = function(input, inline, indent, exceptionOnInvalidType, objectEncoder) {
			return this.dump(input, inline, indent, exceptionOnInvalidType, objectEncoder);
		};
		Yaml.load = function(path, callback, exceptionOnInvalidType, objectDecoder) {
			return this.parseFile(path, callback, exceptionOnInvalidType, objectDecoder);
		};
		return Yaml;
	})();
	if (typeof window !== "undefined" && window !== null) window.YAML = Yaml;
	if (typeof window === "undefined" || window === null) this$1.YAML = Yaml;
	module.exports = Yaml;
}));
// node_modules/curlconverter/dist/src/generators/ansible.js
var import_Yaml = /* @__PURE__ */ __toESM(require_Yaml(), 1);
var supportedArgs$43 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"compressed",
	"no-compressed",
	"netrc",
	"netrc-optional",
	"no-netrc",
	"no-netrc-optional",
	"cacert",
	"cert",
	"key",
	"ciphers",
	"insecure",
	"no-insecure",
	"anyauth",
	"no-anyauth",
	"digest",
	"no-digest",
	"aws-sigv4",
	"negotiate",
	"no-negotiate",
	"ntlm",
	"no-ntlm",
	"ntlm-wb",
	"no-ntlm-wb",
	"unix-socket",
	"abstract-unix-socket",
	"max-time",
	"location",
	"no-location",
	"location-trusted",
	"no-location-trusted",
	"upload-file",
	"output",
	"form",
	"form-string"
]);
function getDataString$13(request, warnings) {
	if (!request.data || !request.data.isString()) return;
	const data = request.data.toString();
	const contentType = request.headers.getContentType();
	if (contentType === "application/json") try {
		return [JSON.parse(data), "json"];
	} catch (_a) {}
	else if (contentType === "application/x-www-form-urlencoded") {
		if (request.dataArray && request.dataArray.length === 1 && !(request.dataArray[0] instanceof Word) && !request.dataArray[0].name) {
			const filetype = request.dataArray[0].filetype;
			const filename = request.dataArray[0].filename.toString();
			if (filetype === "urlencode") warnings.push(["urlencoded-file", "the file needs to be urlencoded: " + JSON.stringify(filename)]);
			return [filename, "src"];
		}
		const [queryList, queryDict] = parseQueryString(request.data);
		if (queryDict) return [Object.fromEntries(queryDict.map((q) => [q[0].toString(), Array.isArray(q[1]) ? q[1].map((qv) => qv.toString()) : q[1].toString()])), "form-urlencoded"];
		if (queryList) return [queryList.map((q) => [q[0].toString(), q[1].toString()]), "form-urlencoded"];
	}
}
function _toAnsible(requests, warnings = []) {
	const request = getFirst(requests, warnings, { dataReadsFile: true });
	if (request.dataReadsFile && request.dataArray && (request.dataArray.length > 1 || !(request.dataArray[0] instanceof Word) && request.dataArray[0].name)) warnings.push(["unsafe-data", "the generated body is wrong, " + JSON.stringify("@" + request.dataReadsFile) + " means read the file " + JSON.stringify(request.dataReadsFile)]);
	const r = {
		url: request.urls[0].url.toString(),
		method: request.urls[0].method.toString()
	};
	if (request.multipartUploads) {
		const form = {};
		for (const m of request.multipartUploads) {
			const name = m.name.toString();
			form[name] = {};
			if ("content" in m) form[name].content = m.content.toString();
			else {
				form[name].filename = m.contentFile.toString();
				if (m.filename && !eq(m.filename, m.contentFile)) warnings.push(["multipart-fake-filename", "Ansible doesn't allow reading from a file and changing the sent filename: " + JSON.stringify(m.contentFile.toString())]);
			}
			if ("contentType" in m && m.contentType) form[name].mime_type = m.contentType.toString();
		}
		r.body = form;
		r.body_format = "form-multipart";
	} else if (request.data) {
		const d = getDataString$13(request, warnings);
		if (d) {
			const [body, format] = d;
			if (format === "src") r.src = body;
			else {
				r.body = body;
				if (format !== "raw") r.body_format = format;
			}
		} else r.body = request.data.toString();
	} else if (request.urls[0].uploadFile) r.src = request.urls[0].uploadFile.toString();
	if (request.urls[0].output) r.dest = request.urls[0].output.toString();
	if (request.headers.length) {
		r.headers = {};
		for (const h of request.headers) {
			const [k, v] = h;
			if (v !== null) r.headers[k.toString()] = v.toString();
		}
	}
	if (request.urls[0].auth) {
		const [username, password] = request.urls[0].auth;
		if (username.toBool()) r.url_username = username.toString();
		if (password.toBool()) r.url_password = password.toString();
	}
	switch (request.authType) {
		case "basic": break;
		case "negotiate":
			r.use_gssapi = true;
			break;
		case "ntlm":
		case "ntlm-wb": warnings.push(["ntlm", "Ansible doesn't support NTLM authentication."]);
	}
	if (request.cacert) r.ca_path = request.cacert.toString();
	if (request.cert) {
		const [cert, password] = request.cert;
		r.client_cert = cert.toString();
		if (password) warnings.push(["cert-password", "Ansible does not support client certificate passwords: " + JSON.stringify(password.toString())]);
	}
	if (request.key) r.client_key = request.key.toString();
	if (request.ciphers) r.ciphers = request.ciphers.toString();
	if (request.insecure) r.validate_certs = false;
	if (request.netrc === "ignored") r.use_netrc = false;
	if (request.compressed === false) r.decompress = false;
	if (request.followRedirects === false) r.follow_redirects = "none";
	else if (request.followRedirects === true) r.follow_redirects = request.followRedirectsTrusted ? "all" : "safe";
	if (request.timeout) {
		const timeoutStr = request.timeout.toString();
		const timeoutInt = parseInt(timeoutStr);
		if (isNaN(timeoutInt)) {
			r.timeout = timeoutStr;
			warnings.push(["ansible-timeout-not-int", "couldn't parse timeout as an integer: " + JSON.stringify(timeoutStr)]);
		} else r.timeout = timeoutInt;
		warnings.push(["ansible-timeout", "Ansible's timeout is socket-level but curl's is for the entire request."]);
	}
	if (request.unixSocket) r.unix_socket = request.unixSocket.toString();
	return import_Yaml.default.stringify([{
		name: request.urls[0].urlWithoutQueryList.toString(),
		uri: r,
		register: "result"
	}], 100, 2);
}
function toAnsibleWarn(curlCommand, warnings = []) {
	return [_toAnsible(parse$1(curlCommand, supportedArgs$43, warnings), warnings), warnings];
}
function toAnsible(curlCommand) {
	return toAnsibleWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/c.js
var supportedArgs$42 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"disallow-username-in-url",
	"path-as-is",
	"alt-svc",
	"unix-socket",
	"abstract-unix-socket",
	"compressed",
	"no-compressed",
	"verbose",
	"no-verbose",
	"proxy",
	"proxy-user",
	"proxytunnel",
	"noproxy",
	"preproxy",
	"proxy-anyauth",
	"proxy-basic",
	"proxy-digest",
	"proxy-negotiate",
	"proxy-ntlm",
	"proxy-ca-native",
	"proxy-cacert",
	"proxy-capath",
	"proxy-cert-type",
	"proxy-cert",
	"proxy-ciphers",
	"proxy-crlfile",
	"proxy-header",
	"proxy-http2",
	"proxy-insecure",
	"proxy-key",
	"proxy-key-type",
	"proxy-pass",
	"proxy-pinnedpubkey",
	"proxy-service-name",
	"proxy-ssl-allow-beast",
	"proxy-ssl-auto-client-cert",
	"proxy-tls13-ciphers",
	"proxy-tlsuser",
	"proxy-tlspassword",
	"proxy-tlsauthtype",
	"proxy-tlsv1",
	"socks4",
	"socks4a",
	"socks5",
	"socks5-hostname",
	"socks5-basic",
	"socks5-gssapi",
	"socks5-gssapi-nec",
	"socks5-gssapi-service",
	"haproxy-clientip",
	"haproxy-protocol",
	"interface",
	"netrc",
	"netrc-file",
	"netrc-optional",
	"digest",
	"no-digest",
	"negotiate",
	"no-negotiate",
	"service-name",
	"ntlm",
	"no-ntlm",
	"ntlm-wb",
	"no-ntlm-wb",
	"aws-sigv4",
	"delegation",
	"oauth2-bearer",
	"ipv4",
	"ipv6",
	"local-port",
	"ftp-skip-pasv-ip",
	"sasl-authzid",
	"sasl-ir",
	"tr-encoding",
	"tcp-fastopen",
	"proto-default",
	"ignore-content-length",
	"no-ignore-content-length",
	"remote-time",
	"fail",
	"continue-at",
	"speed-limit",
	"speed-time",
	"limit-rate",
	"max-filesize",
	"http0.9",
	"http1.0",
	"http1.1",
	"http2",
	"http2-prior-knowledge",
	"http3",
	"http3-only",
	"cookie-jar",
	"junk-session-cookies",
	"crlf",
	"no-crlf",
	"use-ascii",
	"pass",
	"cacert",
	"capath",
	"crlfile",
	"pinnedpubkey",
	"curves",
	"cert",
	"cert-status",
	"cert-type",
	"key",
	"key-type",
	"ca-native",
	"ssl-allow-beast",
	"ciphers",
	"tls13-ciphers",
	"tlsuser",
	"tlspassword",
	"tlsauthtype",
	"ssl",
	"ssl-auto-client-cert",
	"ssl-no-revoke",
	"ssl-reqd",
	"ssl-revoke-best-effort",
	"tlsv1",
	"tlsv1.0",
	"tlsv1.1",
	"tlsv1.2",
	"tlsv1.3",
	"tls-max",
	"hsts",
	"alpn",
	"no-alpn",
	"form",
	"form-string",
	"form-escape",
	"no-form-escape",
	"doh-url",
	"doh-cert-status",
	"location",
	"no-location",
	"location-trusted",
	"no-location-trusted",
	"max-redirs",
	"post301",
	"post302",
	"post303",
	"max-time",
	"connect-timeout",
	"expect100-timeout",
	"happy-eyeballs-timeout-ms",
	"resolve",
	"connect-to",
	"keepalive",
	"no-keepalive",
	"keepalive-time",
	"insecure",
	"no-insecure"
]);
var regexEscape$12 = /"|\\|\p{C}|[^ \P{Z}]/gu;
function reprStr$20(s) {
	return "\"" + s.replace(regexEscape$12, (c) => {
		switch (c) {
			case "\x07": return "\\a";
			case "\b": return "\\b";
			case "\f": return "\\f";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\v": return "\\v";
			case "\\": return "\\\\";
			case "\"": return "\\\"";
		}
		const hex = c.codePointAt(0).toString(16);
		if (hex.length <= 2) return "\\x" + hex.padStart(2, "0");
		if (hex.length <= 4) return "\\u" + hex.padStart(4, "0");
		return "\\U" + hex.padStart(8, "0");
	}) + "\"";
}
function repr$23(word, imports) {
	const reprs = [];
	for (const t of word.tokens) if (typeof t === "string") reprs.push(reprStr$20(t));
	else if (t.type === "variable") {
		reprs.push("getenv(" + reprStr$20(t.value) + ")");
		imports.add("stdlib.h");
	} else if (t.type === "command") {
		reprs.push("popen(" + reprStr$20(t.value) + ", \"r\")");
		imports.add("stdio.h");
	}
	return reprs.join(" + ");
}
function atof1000(word, imports) {
	if (word.isString()) {
		const asFloat = parseFloat(word.toString());
		if (!Number.isNaN(asFloat)) return Math.floor(asFloat * 1e3) + "L";
	}
	return "(long)(atof(" + repr$23(word, imports) + ") * 1000)";
}
function atoi(word, imports) {
	if (word.isString()) return word.toString();
	return "atoi(" + repr$23(word, imports) + ")";
}
function atol(word, imports) {
	if (word.isString()) return word.toString() + "L";
	return "atol(" + repr$23(word, imports) + ")";
}
var AUTH_TO_VAR = {
	basic: "CURLAUTH_BASIC",
	negotiate: "CURLAUTH_NEGOTIATE",
	digest: "CURLAUTH_DIGEST",
	ntlm: "CURLAUTH_NTLM",
	"ntlm-wb": "CURLAUTH_NTLM_WB",
	bearer: "CURLAUTH_BEARER",
	"aws-sigv4": "CURLAUTH_AWS_SIGV4",
	none: "CURLAUTH_NONE"
};
function requestToC(request, warnings = [], imports) {
	let preamble = "";
	preamble += "int main(int argc, char *argv[])\n";
	preamble += "{\n";
	preamble += "  CURLcode ret;\n";
	preamble += "  CURL *hnd;\n";
	let vars = "";
	let code = "";
	code += "  hnd = curl_easy_init();\n";
	let cleanup = "";
	cleanup += "  curl_easy_cleanup(hnd);\n";
	cleanup += "  hnd = NULL;\n";
	if (request.tcpFastopen) code += "  curl_easy_setopt(hnd, CURLOPT_TCP_FASTOPEN, 1L);\n";
	const bufferSize = request.limitRate ? atol(request.limitRate, imports) : "102400L";
	code += "  curl_easy_setopt(hnd, CURLOPT_BUFFERSIZE, " + bufferSize + ");\n";
	if (request.localPort) {
		const [start, end] = request.localPort;
		code += "  curl_easy_setopt(hnd, CURLOPT_LOCALPORT, " + atol(start, imports) + ");\n";
		let range = "1L";
		if (end) range = atol(end, imports) + "-" + atol(start, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_LOCALPORTRANGE, " + range + ");\n";
	}
	const url = request.urls[0].url;
	code += "  curl_easy_setopt(hnd, CURLOPT_URL, " + repr$23(url, imports) + ");\n";
	code += "  curl_easy_setopt(hnd, CURLOPT_NOPROGRESS, 1L);\n";
	if (request.oauth2Bearer) code += "  curl_easy_setopt(hnd, CURLOPT_XOAUTH2_BEARER, " + repr$23(request.oauth2Bearer, imports) + ");\n";
	if (request.proxy) {
		const proxy = repr$23(request.proxy, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY, " + proxy + ");\n";
	}
	if (request.proxyType) {
		if (request.proxyType === "http2") code += "  curl_easy_setopt(hnd, CURLOPT_PROXYTYPE, 3L);\n";
		else if (request.proxyType === "http1") code += "  curl_easy_setopt(hnd, CURLOPT_PROXYTYPE, (long)CURLPROXY_HTTP_1_0);\n";
		else if (request.proxyType === "socks4") code += "  curl_easy_setopt(hnd, CURLOPT_PROXYTYPE, (long)CURLPROXY_SOCKS4);\n";
		else if (request.proxyType === "socks4a") code += "  curl_easy_setopt(hnd, CURLOPT_PROXYTYPE, (long)CURLPROXY_SOCKS4A);\n";
		else if (request.proxyType === "socks5") code += "  curl_easy_setopt(hnd, CURLOPT_PROXYTYPE, (long)CURLPROXY_SOCKS5);\n";
		else if (request.proxyType === "socks5-hostname") code += "  curl_easy_setopt(hnd, CURLOPT_PROXYTYPE, (long)CURLPROXY_SOCKS5_HOSTNAME);\n";
	}
	if (request.proxyAuth) {
		const proxyUserpwd = repr$23(request.proxyAuth, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXYUSERPWD, " + proxyUserpwd + ");\n";
	}
	if (request.proxytunnel) code += "  curl_easy_setopt(hnd, CURLOPT_HTTPPROXYTUNNEL, 1L);\n";
	if (request.proxyAuth) {
		const proxyAuth = AUTH_TO_VAR[request.proxyAuthType];
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXYAUTH, (long)" + proxyAuth + ");\n";
	}
	if (request.preproxy) {
		const preproxy = repr$23(request.preproxy, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PRE_PROXY, " + preproxy + ");\n";
	}
	if (request.noproxy) {
		const noproxy = repr$23(request.noproxy, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_NOPROXY, " + noproxy + ");\n";
	}
	if (request.fail) code += "  curl_easy_setopt(hnd, CURLOPT_FAILONERROR, 1L);\n";
	if (request.netrc) {
		const netrc = {
			optional: "CURL_NETRC_OPTIONAL",
			required: "CURL_NETRC_REQUIRED",
			ignored: "CURL_NETRC_IGNORED"
		}[request.netrc || "ignored"];
		code += "  curl_easy_setopt(hnd, CURLOPT_NETRC, (long)" + netrc + ");\n";
	}
	if (request.netrcFile) {
		const netrcFile = repr$23(request.netrcFile, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_NETRC_FILE, " + netrcFile + ");\n";
	}
	if (request.useAscii) code += "  curl_easy_setopt(hnd, CURLOPT_TRANSFERTEXT, 1L);\n";
	if (request.urls[0].auth) {
		const [username, password] = request.urls[0].auth;
		const userpwd = repr$23(mergeWords(username, ":", password), imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_USERPWD, " + userpwd + ");\n";
	}
	if (request.timeout) code += "  curl_easy_setopt(hnd, CURLOPT_TIMEOUT_MS, " + atof1000(request.timeout, imports) + ");\n";
	if (request.urls[0].uploadFile) {} else if (request.multipartUploads) {
		preamble += "  curl_mime *mime1;\n";
		preamble += "  curl_mimepart *part1;\n";
		vars += "  mime1 = NULL;\n";
		code += "  mime1 = curl_mime_init(hnd);\n";
		for (const m of request.multipartUploads) {
			code += "  part1 = curl_mime_addpart(mime1);\n";
			if ("contentFile" in m && m.contentFile) code += "  curl_mime_filedata(part1, " + repr$23(m.contentFile, imports) + ");\n";
			else if ("content" in m && m.content) code += "  curl_mime_data(part1, " + repr$23(m.content, imports) + ", CURL_ZERO_TERMINATED);\n";
			if ("encoder" in m && m.encoder) code += "  curl_mime_encoder(part1, " + repr$23(m.encoder, imports) + ");\n";
			if ("filename" in m && m.filename && !("contentFile" in m && m.contentFile && eq(m.filename, m.contentFile))) code += "  curl_mime_filename(part1, " + repr$23(m.filename, imports) + ");\n";
			else if (!m.filename && "contentFile" in m && m.contentFile) code += "  curl_mime_filename(part1, NULL);\n";
			code += "  curl_mime_name(part1, " + repr$23(m.name, imports) + ");\n";
			if ("contentType" in m && m.contentType) code += "  curl_mime_type(part1, " + repr$23(m.contentType, imports) + ");\n";
			if ("headers" in m && m.headers) warnings.push(["multipart-headers", "multipart headers are not supported: " + m.headers.map((h) => h.toString()).join(", ")]);
			if ("headerFiles" in m && m.headerFiles) warnings.push(["multipart-headers", "multipart header files are not supported: " + m.headerFiles.map((h) => h.toString()).join(", ")]);
		}
		code += "  curl_easy_setopt(hnd, CURLOPT_MIMEPOST, mime1);\n";
		cleanup += "  curl_mime_free(mime1);\n";
		cleanup += "  mime1 = NULL;\n";
	} else if (request.data) {
		code += "  curl_easy_setopt(hnd, CURLOPT_POSTFIELDS, " + repr$23(request.data, imports) + ");\n";
		code += "  curl_easy_setopt(hnd, CURLOPT_POSTFIELDSIZE_LARGE, (curl_off_t)" + request.data.length.toString() + ");\n";
	}
	if (request.formEscape) code += "  curl_easy_setopt(hnd, CURLOPT_MIME_OPTIONS, 1L);\n";
	if (request.urls[0].auth) {
		const curlAuth = AUTH_TO_VAR[request.authType];
		code += "  curl_easy_setopt(hnd, CURLOPT_HTTPAUTH, (long)" + curlAuth + ");\n";
	}
	const headerLines = [];
	for (const [headerName, headerValue] of request.headers) {
		const h = headerName.toLowerCase();
		if (eq(h, "user-agent") || eq(h, "referer")) continue;
		if (headerValue === null) headerLines.push("  headers = curl_slist_append(headers, " + repr$23(mergeWords(headerName, ":"), imports) + ");\n");
		else if (eq(headerValue, "")) headerLines.push("  headers = curl_slist_append(headers, " + repr$23(mergeWords(headerName, ";"), imports) + ");\n");
		else headerLines.push("  headers = curl_slist_append(headers, " + repr$23(mergeWords(headerName, ": ", headerValue), imports) + ");\n");
	}
	if (headerLines.length) {
		preamble += "  struct curl_slist *headers;\n";
		vars += "  headers = NULL;\n";
		vars += headerLines.join("");
		code += "  curl_easy_setopt(hnd, CURLOPT_HTTPHEADER, headers);\n";
		cleanup += "  curl_slist_free_all(headers);\n";
		cleanup += "  headers = NULL;\n";
	}
	const referer = request.headers.get("referer");
	if (referer) code += "  curl_easy_setopt(hnd, CURLOPT_REFERER, " + repr$23(referer, imports) + ");\n";
	const userAgent = request.headers.get("user-agent");
	if (userAgent) code += "  curl_easy_setopt(hnd, CURLOPT_USERAGENT, " + repr$23(userAgent, imports) + ");\n";
	else if (userAgent === void 0) code += "  curl_easy_setopt(hnd, CURLOPT_USERAGENT, \"curl/8.2.1\");\n";
	if (request.followRedirects) {
		code += "  curl_easy_setopt(hnd, CURLOPT_FOLLOWLOCATION, 1L);\n";
		if (request.followRedirectsTrusted) code += "  curl_easy_setopt(hnd, CURLOPT_UNRESTRICTED_AUTH, 1L);\n";
	}
	if (request.awsSigV4) {
		const awsSig = repr$23(request.awsSigV4, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_AWS_SIGV4, " + awsSig + ");\n";
	}
	if (request.refererAuto) code += "  curl_easy_setopt(hnd, CURLOPT_AUTOREFERER, 1L);\n";
	if (request.proxyHeaders.length) {
		preamble += "  struct curl_slist *proxy_headers;\n";
		if (vars) vars += "\n";
		vars += "  proxy_headers = NULL;\n";
		for (const [headerName, headerValue] of request.proxyHeaders) if (headerValue === null) vars += "  proxy_headers = curl_slist_append(proxy_headers, " + repr$23(mergeWords(headerName, ":"), imports) + ");\n";
		else if (eq(headerValue, "")) vars += "  proxy_headers = curl_slist_append(proxy_headers, " + repr$23(mergeWords(headerName, ";"), imports) + ");\n";
		else vars += "  proxy_headers = curl_slist_append(proxy_headers, " + repr$23(mergeWords(headerName, ": ", headerValue), imports) + ");\n";
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXYHEADER, proxy_headers);\n";
		code += "  curl_easy_setopt(hnd, CURLOPT_HEADEROPT, (long)CURLHEADER_SEPARATE);\n";
		cleanup += "  curl_slist_free_all(proxy_headers);\n";
		cleanup += "  proxy_headers = NULL;\n";
	}
	const maxRedirs = request.maxRedirects || new Word("50");
	code += "  curl_easy_setopt(hnd, CURLOPT_MAXREDIRS, " + atol(maxRedirs, imports) + ");\n";
	let httpVersion = "CURL_HTTP_VERSION_2TLS";
	if (request.httpVersion) httpVersion = {
		"1.0": "CURL_HTTP_VERSION_1_0",
		"1.1": "CURL_HTTP_VERSION_1_1",
		"2": "CURL_HTTP_VERSION_2_0",
		"2-prior-knowledge": "CURL_HTTP_VERSION_2_PRIOR_KNOWLEDGE",
		"3": "CURL_HTTP_VERSION_3",
		"3-only": "CURL_HTTP_VERSION_3ONLY"
	}[request.httpVersion];
	code += "  curl_easy_setopt(hnd, CURLOPT_HTTP_VERSION, (long)" + httpVersion + ");\n";
	if (request.http0_9) code += "  curl_easy_setopt(hnd, CURLOPT_HTTP09_ALLOWED, 1L);\n";
	if (request.post301 || request.post302 || request.post303) {
		const postRedir = [];
		if (request.post301) postRedir.push("CURL_REDIR_POST_301");
		if (request.post302) postRedir.push("CURL_REDIR_POST_302");
		if (request.post303) postRedir.push("CURL_REDIR_POST_303");
		code += "  curl_easy_setopt(hnd, CURLOPT_POSTREDIR, " + postRedir.join(" | ") + ");\n";
	}
	if (request.compressed) code += "  curl_easy_setopt(hnd, CURLOPT_ACCEPT_ENCODING, \"\");\n";
	if (request.transferEncoding) code += "  curl_easy_setopt(hnd, CURLOPT_TRANSFER_ENCODING, 1L);\n";
	if (request.speedLimit || request.speedTime) {
		const speedLimit = atol(request.speedLimit || new Word("1"), imports);
		const speedTime = atol(request.speedTime || new Word("30"), imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_LOW_SPEED_LIMIT, " + speedLimit + ");\n";
		code += "  curl_easy_setopt(hnd, CURLOPT_LOW_SPEED_TIME, " + speedTime + ");\n";
	}
	if (request.limitRate) {
		const limitRate = repr$23(request.limitRate, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_MAX_SEND_SPEED_LARGE, (curl_off_t)" + limitRate + ");\n";
		code += "  curl_easy_setopt(hnd, CURLOPT_MAX_RECV_SPEED_LARGE, (curl_off_t)" + limitRate + ");\n";
	}
	if (request.continueAt) {
		if (!eq(request.continueAt, "-")) {
			const continueAt = atoi(request.continueAt, imports);
			code += "  curl_easy_setopt(hnd, CURLOPT_RESUME_FROM_LARGE, (curl_off_t)" + continueAt + ");\n";
		}
	}
	if (request.pass) {
		const pass = repr$23(request.pass, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_KEYPASSWD, " + pass + ");\n";
	}
	if (request.proxyPass) {
		const proxyPass = repr$23(request.proxyPass, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_KEYPASSWD, " + proxyPass + ");\n";
	}
	if (request.cacert) {
		const cacert = repr$23(request.cacert, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_CAINFO, " + cacert + ");\n";
	}
	if (request.proxyCacert) {
		const proxyCacert = repr$23(request.proxyCacert, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_CAINFO, " + proxyCacert + ");\n";
	}
	if (request.capath || request.proxyCapath) {
		if (request.capath) {
			const capath = repr$23(request.capath, imports);
			code += "  curl_easy_setopt(hnd, CURLOPT_CAPATH, " + capath + ");\n";
			const proxyCapath = repr$23(request.proxyCapath || request.capath, imports);
			code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_CAPATH, " + proxyCapath + ");\n";
		} else if (request.proxyCapath) {
			const proxyCapath = repr$23(request.proxyCapath, imports);
			code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_CAPATH, " + proxyCapath + ");\n";
		}
	}
	if (request.crlfile || request.proxyCrlfile) {
		if (request.crlfile) {
			const crlfile = repr$23(request.crlfile, imports);
			code += "  curl_easy_setopt(hnd, CURLOPT_CRLFILE, " + crlfile + ");\n";
			const proxyCrlfile = repr$23(request.proxyCrlfile || request.crlfile, imports);
			code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_CRLFILE, " + proxyCrlfile + ");\n";
		} else if (request.proxyCrlfile) {
			const proxyCrlfile = repr$23(request.proxyCrlfile, imports);
			code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_CRLFILE, " + proxyCrlfile + ");\n";
		}
	}
	if (request.pinnedpubkey) {
		const pinnedpubkey = repr$23(request.pinnedpubkey, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PINNEDPUBLICKEY, " + pinnedpubkey + ");\n";
	}
	if (request.curves) {
		const curves = repr$23(request.curves, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_SSL_EC_CURVES, " + curves + ");\n";
	}
	if (request.cert) {
		const [cert, pass] = request.cert;
		if (pass) code += "  curl_easy_setopt(hnd, CURLOPT_KEYPASSWD, " + repr$23(pass, imports) + ");\n";
		code += "  curl_easy_setopt(hnd, CURLOPT_SSLCERT, " + repr$23(cert, imports) + ");\n";
	}
	if (request.proxyCert) {
		const proxyCert = repr$23(request.proxyCert, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_SSLCERT, " + proxyCert + ");\n";
	}
	if (request.certType) {
		const certType = repr$23(request.certType, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_SSLCERTTYPE, " + certType + ");\n";
	}
	if (request.proxyCertType) {
		const proxyCertType = repr$23(request.proxyCertType, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_SSLCERTTYPE, " + proxyCertType + ");\n";
	}
	if (request.key) {
		const key = repr$23(request.key, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_SSLKEY, " + key + ");\n";
	}
	if (request.proxyKey) {
		const proxyKey = repr$23(request.proxyKey, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_SSLKEY, " + proxyKey + ");\n";
	}
	if (request.keyType) {
		const keyType = repr$23(request.keyType, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_SSLKEYTYPE, " + keyType + ");\n";
	}
	if (request.proxyKeyType) {
		const proxyKeyType = repr$23(request.proxyKeyType, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_SSLKEYTYPE, " + proxyKeyType + ");\n";
	}
	if (request.insecure) {
		code += "  curl_easy_setopt(hnd, CURLOPT_SSL_VERIFYPEER, 0L);\n";
		code += "  curl_easy_setopt(hnd, CURLOPT_SSL_VERIFYHOST, 0L);\n";
	}
	if (request.proxyInsecure) {
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_SSL_VERIFYPEER, 0L);\n";
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_SSL_VERIFYHOST, 0L);\n";
	}
	if (request.certStatus) code += "  curl_easy_setopt(hnd, CURLOPT_SSL_VERIFYSTATUS, 1L);\n";
	if (request.dohCertStatus) code += "  curl_easy_setopt(hnd, CURLOPT_DOH_SSL_VERIFYSTATUS, 1L);\n";
	let tlsVersion = null;
	if (request.tlsVersion) tlsVersion = {
		"1": "CURL_SSLVERSION_TLSv1",
		"1.0": "CURL_SSLVERSION_TLSv1_0",
		"1.1": "CURL_SSLVERSION_TLSv1_1",
		"1.2": "CURL_SSLVERSION_TLSv1_2",
		"1.3": "CURL_SSLVERSION_TLSv1_3"
	}[request.tlsVersion];
	let tlsMax = null;
	if (request.tlsMax) {
		if (request.tlsMax.isString()) {
			const tlsMaxVal = request.tlsMax.toString();
			switch (tlsMaxVal) {
				case "1.0":
					tlsMax = "CURL_SSLVERSION_MAX_TLSv1_0";
					break;
				case "1.1":
					tlsMax = "CURL_SSLVERSION_MAX_TLSv1_1";
					break;
				case "1.2":
					tlsMax = "CURL_SSLVERSION_MAX_TLSv1_2";
					break;
				case "1.3":
					tlsMax = "CURL_SSLVERSION_MAX_TLSv1_3";
					break;
				case "default":
					tlsMax = "CURL_SSLVERSION_MAX_DEFAULT";
					break;
				default: warnings.push(["tls-max", "unknown value for --tls-max: " + JSON.stringify(tlsMaxVal)]);
			}
		} else warnings.push(["tls-max", "unparseable value for --tls-max: " + JSON.stringify(request.tlsMax.toString())]);
	}
	if (tlsVersion || tlsMax) {
		if (!tlsVersion) tlsVersion = "CURL_SSLVERSION_DEFAULT";
		code += "  curl_easy_setopt(hnd, CURLOPT_SSLVERSION, (long)";
		if (tlsMax) code += "(" + tlsVersion + " | " + tlsMax + ")";
		else code += tlsVersion;
		code += ");\n";
	}
	if (request.proxyTlsv1) code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_SSLVERSION, (long)CURL_SSLVERSION_TLSv1);\n";
	if (request.sslAllowBeast || request.sslNoRevoke || request.sslRevokeBestEffort || request.caNative || request.sslAutoClientCert) {
		const sslOptions = [];
		if (request.sslAllowBeast) sslOptions.push("CURLSSLOPT_ALLOW_BEAST");
		if (request.sslNoRevoke) sslOptions.push("CURLSSLOPT_NO_REVOKE");
		if (request.sslRevokeBestEffort) sslOptions.push("CURLSSLOPT_REVOKE_BEST_EFFORT");
		if (request.caNative) sslOptions.push("CURLSSLOPT_NATIVE_CA");
		if (request.sslAutoClientCert) sslOptions.push("CURLSSLOPT_AUTO_CLIENT_CERT");
		code += "  curl_easy_setopt(hnd, CURLOPT_SSL_OPTIONS, (long)" + (sslOptions.length > 1 ? "(" : "") + sslOptions.join(" | ") + (sslOptions.length > 1 ? ")" : "") + ");\n";
	}
	if (request.proxySslAllowBeast || request.proxyCaNative || request.proxySslAutoClientCert) {
		const sslOptions = [];
		if (request.proxySslAllowBeast) sslOptions.push("CURLSSLOPT_ALLOW_BEAST");
		if (request.proxyCaNative) sslOptions.push("CURLSSLOPT_NATIVE_CA");
		if (request.proxySslAutoClientCert) sslOptions.push("CURLSSLOPT_AUTO_CLIENT_CERT");
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_SSL_OPTIONS, (long)" + sslOptions.join(" | (long)") + ");\n";
	}
	if (request.pathAsIs) code += "  curl_easy_setopt(hnd, CURLOPT_PATH_AS_IS, 1L);\n";
	if (request.remoteTime) code += "  curl_easy_setopt(hnd, CURLOPT_FILETIME, 1L);\n";
	if (request.crlf) code += "  curl_easy_setopt(hnd, CURLOPT_CRLF, 1L);\n";
	if (request.cookieFiles) for (const cookieFile of request.cookieFiles) {
		const cookieFile_ = repr$23(cookieFile, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_COOKIEFILE, " + cookieFile_ + ");\n";
	}
	if (request.cookieJar) {
		const cookieJar = repr$23(request.cookieJar, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_COOKIEJAR, " + cookieJar + ");\n";
	}
	if (request.junkSessionCookies) code += "  curl_easy_setopt(hnd, CURLOPT_COOKIESESSION, 1L);\n";
	let expectedMethod = "GET";
	if (request.data || request.multipartUploads) expectedMethod = "POST";
	if (!eq(request.urls[0].method, expectedMethod)) code += "  curl_easy_setopt(hnd, CURLOPT_CUSTOMREQUEST, " + repr$23(request.urls[0].method, imports) + ");\n";
	if (request.interface) {
		const interface_ = repr$23(request.interface, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_INTERFACE, " + interface_ + ");\n";
	}
	if (request.krb) {
		const krb = repr$23(request.krb, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_KRBLEVEL, " + krb + ");\n";
	}
	if (request.connectTimeout) code += "  curl_easy_setopt(hnd, CURLOPT_CONNECTTIMEOUT_MS, " + atof1000(request.connectTimeout, imports) + ");\n";
	if (request.dohUrl) {
		const dohUrl = repr$23(request.dohUrl, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_DOH_URL, " + dohUrl + ");\n";
	}
	if (request.ciphers) {
		const ciphers = repr$23(request.ciphers, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_SSL_CIPHER_LIST, " + ciphers + ");\n";
	}
	if (request.proxyCiphers) {
		const proxyCiphers = repr$23(request.proxyCiphers, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_SSL_CIPHER_LIST, " + proxyCiphers + ");\n";
	}
	if (request.tls13Ciphers) {
		const tls13Ciphers = repr$23(request.tls13Ciphers, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_TLS13_CIPHERS, " + tls13Ciphers + ");\n";
	}
	if (request.proxyTls13Ciphers) {
		const proxyTls13Ciphers = repr$23(request.proxyTls13Ciphers, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_TLS13_CIPHERS, " + proxyTls13Ciphers + ");\n";
	}
	if (request.verbose) code += "  curl_easy_setopt(hnd, CURLOPT_VERBOSE, 1L);\n";
	if (request.maxFilesize) {
		const maxFilesize = atol(request.maxFilesize, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_MAXFILESIZE_LARGE, (curl_off_t)" + maxFilesize + ");\n";
	}
	if (request.ipv6) code += "  curl_easy_setopt(hnd, CURLOPT_IPRESOLVE, 2L);\n";
	else if (request.ipv4) code += "  curl_easy_setopt(hnd, CURLOPT_IPRESOLVE, 1L);\n";
	if (request.sslReqd || request.ssl) {
		if (request.sslReqd) code += "  curl_easy_setopt(hnd, CURLOPT_USE_SSL, (long)CURLUSESSL_ALL);\n";
		else if (request.ssl) code += "  curl_easy_setopt(hnd, CURLOPT_USE_SSL, (long)CURLUSESSL_TRY);\n";
	}
	if (request.socks5GssapiNec) code += "  curl_easy_setopt(hnd, CURLOPT_SOCKS5_GSSAPI_NEC, 1L);\n";
	if (request.socks5Basic) code += "  curl_easy_setopt(hnd, CURLOPT_SOCKS5_AUTH, (long)CURLAUTH_BASIC);\n";
	else if (request.socks5Gssapi) code += "  curl_easy_setopt(hnd, CURLOPT_SOCKS5_AUTH, (long)CURLAUTH_GSSNEGOTIATE);\n";
	if (request.socks5GssapiService) {
		const socks5GssapiService = repr$23(request.socks5GssapiService, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_SERVICE_NAME, " + socks5GssapiService + ");\n";
	}
	if (request.serviceName) {
		const serviceName = repr$23(request.serviceName, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_SERVICE_NAME, " + serviceName + ");\n";
	}
	if (request.proxyServiceName) {
		const proxyServiceName = repr$23(request.proxyServiceName, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_SERVICE_NAME, " + proxyServiceName + ");\n";
	}
	if (request.ignoreContentLength) code += "  curl_easy_setopt(hnd, CURLOPT_IGNORE_CONTENT_LENGTH, 1L);\n";
	if (request.ftpSkipPasvIp !== false) code += "  curl_easy_setopt(hnd, CURLOPT_FTP_SKIP_PASV_IP, 1L);\n";
	if (request.keepAlive !== false) {
		code += "  curl_easy_setopt(hnd, CURLOPT_TCP_KEEPALIVE, 1L);\n";
		if (request.keepAliveTime) {
			const keepAliveTime = atol(request.keepAliveTime, imports);
			code += "  curl_easy_setopt(hnd, CURLOPT_TCP_KEEPIDLE, " + keepAliveTime + ");\n";
			code += "  curl_easy_setopt(hnd, CURLOPT_TCP_KEEPINTVL, " + keepAliveTime + ");\n";
		}
	}
	if (request.proto) {
		const proto = repr$23(request.proto, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROTOCOLS_STR, " + proto + ");\n";
	}
	if (request.protoRedir) {
		const protoRedir = repr$23(request.protoRedir, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_REDIR_PROTOCOLS_STR, " + protoRedir + ");\n";
	}
	if (request.resolve) {
		preamble += "  struct curl_slist *resolve;\n";
		if (vars) vars += "\n";
		vars += "  resolve = NULL;\n";
		for (const line of request.resolve) vars += "  resolve = curl_slist_append(resolve, " + repr$23(line, imports) + ");\n";
		code += "  curl_easy_setopt(hnd, CURLOPT_RESOLVE, resolve);\n";
		cleanup += "  curl_slist_free_all(resolve);\n";
		cleanup += "  resolve = NULL;\n";
	}
	if (request.connectTo) {
		preamble += "  struct curl_slist *connect_to;\n";
		if (vars) vars += "\n";
		vars += "  connect_to = NULL;\n";
		for (const line of request.connectTo) vars += "  connect_to = curl_slist_append(connect_to, " + repr$23(line, imports) + ");\n";
		code += "  curl_easy_setopt(hnd, CURLOPT_CONNECT_TO, connect_to);\n";
		cleanup += "  curl_slist_free_all(connect_to);\n";
		cleanup += "  connect_to = NULL;\n";
	}
	if (request.tlsuser) {
		const tlsuser = repr$23(request.tlsuser, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_TLSAUTH_USERNAME, " + tlsuser + ");\n";
	}
	if (request.tlspassword) {
		const tlspassword = repr$23(request.tlspassword, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_TLSAUTH_PASSWORD, " + tlspassword + ");\n";
	}
	if (request.tlsauthtype) {
		const tlsauthtype = repr$23(request.tlsauthtype, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_TLSAUTH_TYPE, " + tlsauthtype + ");\n";
	}
	if (request.proxyTlsuser) {
		const proxyTlsuser = repr$23(request.proxyTlsuser, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_TLSAUTH_USERNAME, " + proxyTlsuser + ");\n";
	}
	if (request.proxyTlspassword) {
		const proxyTlspassword = repr$23(request.proxyTlspassword, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_TLSAUTH_PASSWORD, " + proxyTlspassword + ");\n";
	}
	if (request.proxyTlsauthtype) {
		const proxyTlsauthtype = repr$23(request.proxyTlsauthtype, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_PROXY_TLSAUTH_TYPE, " + proxyTlsauthtype + ");\n";
	}
	if (request.delegation) {
		if (eq(request.delegation, "always")) code += "  curl_easy_setopt(hnd, CURLOPT_GSSAPI_DELEGATION, 2L);\n";
		else if (eq(request.delegation, "policy")) code += "  curl_easy_setopt(hnd, CURLOPT_GSSAPI_DELEGATION, 1L);\n";
	}
	if (request.saslAuthzid) {
		const zid = repr$23(request.saslAuthzid, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_SASL_AUTHZID, " + zid + ");\n";
	}
	if (request.saslIr) code += "  curl_easy_setopt(hnd, CURLOPT_SASL_IR, 1L);\n";
	if (request.alpn === false) code += "  curl_easy_setopt(hnd, CURLOPT_SSL_ENABLE_ALPN, 0L);\n";
	if (request.unixSocket) {
		const socket = repr$23(request.unixSocket, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_UNIX_SOCKET_PATH, " + socket + ");\n";
	}
	if (request.abstractUnixSocket) {
		const socket = repr$23(request.abstractUnixSocket, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_ABSTRACT_UNIX_SOCKET, " + socket + ");\n";
	}
	if (request.protoDefault) {
		const protoDefault = repr$23(request.protoDefault, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_DEFAULT_PROTOCOL, " + protoDefault + ");\n";
	}
	if (request.expect100Timeout) code += "  curl_easy_setopt(hnd, CURLOPT_EXPECT_100_TIMEOUT_MS, " + atof1000(request.expect100Timeout, imports) + ");\n";
	if (request.happyEyeballsTimeoutMs) code += "  curl_easy_setopt(hnd, CURLOPT_HAPPY_EYEBALLS_TIMEOUT_MS, " + atol(request.happyEyeballsTimeoutMs, imports) + ");\n";
	if (request.haproxyClientIp) {
		const haproxyClientIp = repr$23(request.haproxyClientIp, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_HAPROXY_CLIENT_IP, " + haproxyClientIp + ");\n";
	}
	if (request.haproxyProtocol) code += "  curl_easy_setopt(hnd, CURLOPT_HAPROXYPROTOCOL, 1L);\n";
	if (request.disallowUsernameInUrl) code += "  curl_easy_setopt(hnd, CURLOPT_DISALLOW_USERNAME_IN_URL, 1L);\n";
	if (request.altSvc) {
		const altSvc = repr$23(request.altSvc, imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_ALTSVC, " + altSvc + ");\n";
	}
	if (request.hsts) {
		const hsts = repr$23(request.hsts[request.hsts.length - 1], imports);
		code += "  curl_easy_setopt(hnd, CURLOPT_HSTS, " + hsts + ");\n";
	}
	code += "\n";
	code += "  ret = curl_easy_perform(hnd);\n";
	let end = "";
	end += "  return (int)ret;\n";
	end += "}\n";
	return preamble + (vars ? "\n" + vars : "") + "\n" + code + "\n" + cleanup + "\n" + end;
}
function printImports$1(imps) {
	let s = "";
	for (const imp of Array.from(imps).sort()) s += "#include <" + imp + ">\n";
	return s;
}
function _toC(requests, warnings = []) {
	const imports = /* @__PURE__ */ new Set(["curl/curl.h"]);
	const code = requestToC(getFirst(requests, warnings, { cookieFiles: true }), warnings, imports);
	return printImports$1(imports) + "\n" + code;
}
function toCWarn(curlCommand, warnings = []) {
	return [_toC(parse$1(curlCommand, supportedArgs$42, warnings), warnings), warnings];
}
function toC(curlCommand) {
	return toCWarn(curlCommand)[0];
}
// node_modules/jsesc/jsesc.js
var require_jsesc = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var object = {};
	var hasOwnProperty = object.hasOwnProperty;
	var forOwn = (object, callback) => {
		for (const key in object) if (hasOwnProperty.call(object, key)) callback(key, object[key]);
	};
	var extend = (destination, source) => {
		if (!source) return destination;
		forOwn(source, (key, value) => {
			destination[key] = value;
		});
		return destination;
	};
	var forEach = (array, callback) => {
		const length = array.length;
		let index = -1;
		while (++index < length) callback(array[index]);
	};
	var fourHexEscape = (hex) => {
		return "\\u" + ("0000" + hex).slice(-4);
	};
	var hexadecimal = (code, lowercase) => {
		let hexadecimal = code.toString(16);
		if (lowercase) return hexadecimal;
		return hexadecimal.toUpperCase();
	};
	var toString = object.toString;
	var isArray = Array.isArray;
	var isBuffer = (value) => {
		return typeof Buffer === "function" && Buffer.isBuffer(value);
	};
	var isObject = (value) => {
		return toString.call(value) == "[object Object]";
	};
	var isString = (value) => {
		return typeof value == "string" || toString.call(value) == "[object String]";
	};
	var isNumber = (value) => {
		return typeof value == "number" || toString.call(value) == "[object Number]";
	};
	var isBigInt = (value) => {
		return typeof value == "bigint";
	};
	var isFunction = (value) => {
		return typeof value == "function";
	};
	var isMap = (value) => {
		return toString.call(value) == "[object Map]";
	};
	var isSet = (value) => {
		return toString.call(value) == "[object Set]";
	};
	var singleEscapes = {
		"\\": "\\\\",
		"\b": "\\b",
		"\f": "\\f",
		"\n": "\\n",
		"\r": "\\r",
		"	": "\\t"
	};
	var regexSingleEscape = /[\\\b\f\n\r\t]/;
	var regexDigit = /[0-9]/;
	var regexWhitespace = /[\xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/;
	var escapeEverythingRegex = /([\uD800-\uDBFF][\uDC00-\uDFFF])|([\uD800-\uDFFF])|(['"`])|[^]/g;
	var escapeNonAsciiRegex = /([\uD800-\uDBFF][\uDC00-\uDFFF])|([\uD800-\uDFFF])|(['"`])|[^ !#-&\(-\[\]-_a-~]/g;
	var jsesc = (argument, options) => {
		const increaseIndentation = () => {
			oldIndent = indent;
			++options.indentLevel;
			indent = options.indent.repeat(options.indentLevel);
		};
		const defaults = {
			"escapeEverything": false,
			"minimal": false,
			"isScriptContext": false,
			"quotes": "single",
			"wrap": false,
			"es6": false,
			"json": false,
			"compact": true,
			"lowercaseHex": false,
			"numbers": "decimal",
			"indent": "	",
			"indentLevel": 0,
			"__inline1__": false,
			"__inline2__": false
		};
		const json = options && options.json;
		if (json) {
			defaults.quotes = "double";
			defaults.wrap = true;
		}
		options = extend(defaults, options);
		if (options.quotes != "single" && options.quotes != "double" && options.quotes != "backtick") options.quotes = "single";
		const quote = options.quotes == "double" ? "\"" : options.quotes == "backtick" ? "`" : "'";
		const compact = options.compact;
		const lowercaseHex = options.lowercaseHex;
		let indent = options.indent.repeat(options.indentLevel);
		let oldIndent = "";
		const inline1 = options.__inline1__;
		const inline2 = options.__inline2__;
		const newLine = compact ? "" : "\n";
		let result;
		let isEmpty = true;
		const useBinNumbers = options.numbers == "binary";
		const useOctNumbers = options.numbers == "octal";
		const useDecNumbers = options.numbers == "decimal";
		const useHexNumbers = options.numbers == "hexadecimal";
		if (json && argument && isFunction(argument.toJSON)) argument = argument.toJSON();
		if (!isString(argument)) {
			if (isMap(argument)) {
				if (argument.size == 0) return "new Map()";
				if (!compact) {
					options.__inline1__ = true;
					options.__inline2__ = false;
				}
				return "new Map(" + jsesc(Array.from(argument), options) + ")";
			}
			if (isSet(argument)) {
				if (argument.size == 0) return "new Set()";
				return "new Set(" + jsesc(Array.from(argument), options) + ")";
			}
			if (isBuffer(argument)) {
				if (argument.length == 0) return "Buffer.from([])";
				return "Buffer.from(" + jsesc(Array.from(argument), options) + ")";
			}
			if (isArray(argument)) {
				result = [];
				options.wrap = true;
				if (inline1) {
					options.__inline1__ = false;
					options.__inline2__ = true;
				}
				if (!inline2) increaseIndentation();
				forEach(argument, (value) => {
					isEmpty = false;
					if (inline2) options.__inline2__ = false;
					result.push((compact || inline2 ? "" : indent) + jsesc(value, options));
				});
				if (isEmpty) return "[]";
				if (inline2) return "[" + result.join(", ") + "]";
				return "[" + newLine + result.join("," + newLine) + newLine + (compact ? "" : oldIndent) + "]";
			} else if (isNumber(argument) || isBigInt(argument)) {
				if (json) return JSON.stringify(Number(argument));
				let result;
				if (useDecNumbers) result = String(argument);
				else if (useHexNumbers) {
					let hexadecimal = argument.toString(16);
					if (!lowercaseHex) hexadecimal = hexadecimal.toUpperCase();
					result = "0x" + hexadecimal;
				} else if (useBinNumbers) result = "0b" + argument.toString(2);
				else if (useOctNumbers) result = "0o" + argument.toString(8);
				if (isBigInt(argument)) return result + "n";
				return result;
			} else if (isBigInt(argument)) {
				if (json) return JSON.stringify(Number(argument));
				return argument + "n";
			} else if (!isObject(argument)) {
				if (json) return JSON.stringify(argument) || "null";
				return String(argument);
			} else {
				result = [];
				options.wrap = true;
				increaseIndentation();
				forOwn(argument, (key, value) => {
					isEmpty = false;
					result.push((compact ? "" : indent) + jsesc(key, options) + ":" + (compact ? "" : " ") + jsesc(value, options));
				});
				if (isEmpty) return "{}";
				return "{" + newLine + result.join("," + newLine) + newLine + (compact ? "" : oldIndent) + "}";
			}
		}
		const regex = options.escapeEverything ? escapeEverythingRegex : escapeNonAsciiRegex;
		result = argument.replace(regex, (char, pair, lone, quoteChar, index, string) => {
			if (pair) {
				if (options.minimal) return pair;
				const first = pair.charCodeAt(0);
				const second = pair.charCodeAt(1);
				if (options.es6) return "\\u{" + hexadecimal((first - 55296) * 1024 + second - 56320 + 65536, lowercaseHex) + "}";
				return fourHexEscape(hexadecimal(first, lowercaseHex)) + fourHexEscape(hexadecimal(second, lowercaseHex));
			}
			if (lone) return fourHexEscape(hexadecimal(lone.charCodeAt(0), lowercaseHex));
			if (char == "\0" && !json && !regexDigit.test(string.charAt(index + 1))) return "\\0";
			if (quoteChar) {
				if (quoteChar == quote || options.escapeEverything) return "\\" + quoteChar;
				return quoteChar;
			}
			if (regexSingleEscape.test(char)) return singleEscapes[char];
			if (options.minimal && !regexWhitespace.test(char)) return char;
			const hex = hexadecimal(char.charCodeAt(0), lowercaseHex);
			if (json || hex.length > 2) return fourHexEscape(hex);
			return "\\x" + ("00" + hex).slice(-2);
		});
		if (quote == "`") result = result.replace(/\$\{/g, "\\${");
		if (options.isScriptContext) result = result.replace(/<\/(script|style)/gi, "<\\/$1").replace(/<!--/g, json ? "\\u003C!--" : "\\x3C!--");
		if (options.wrap) result = quote + result + quote;
		return result;
	};
	jsesc.version = "3.0.2";
	module.exports = jsesc;
}));
// node_modules/curlconverter/dist/src/generators/javascript/javascript.js
var import_jsesc = /* @__PURE__ */ __toESM(require_jsesc(), 1);
var javaScriptSupportedArgs = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"upload-file",
	"form",
	"form-string",
	"digest",
	"no-digest",
	"next",
	"compressed"
]);
var nodeSupportedArgs = /* @__PURE__ */ new Set([...javaScriptSupportedArgs, "proxy"]);
var FORBIDDEN_METHODS = [
	"CONNECT",
	"TRACE",
	"TRACK"
];
var FORBIDDEN_HEADERS = [
	"Accept-Charset",
	"Accept-Encoding",
	"Access-Control-Request-Headers",
	"Access-Control-Request-Method",
	"Connection",
	"Content-Length",
	"Cookie",
	"Cookie2",
	"Date",
	"DNT",
	"Expect",
	"Host",
	"Keep-Alive",
	"Origin",
	"Referer",
	"Set-Cookie",
	"TE",
	"Trailer",
	"Transfer-Encoding",
	"Upgrade",
	"Via"
].map((h) => h.toLowerCase());
function reprObj(value, indentLevel) {
	const escaped = (0, import_jsesc.default)(value, {
		quotes: "single",
		minimal: false,
		compact: false,
		indent: "  ",
		indentLevel: indentLevel ? indentLevel : 0
	});
	if (typeof value === "string") return "'" + escaped + "'";
	return escaped;
}
function reprPairs(d, indentLevel = 0, indent = "  ", list = true, imports) {
	if (d.length === 0) return list ? "[]" : "{}";
	let code = list ? "[\n" : "{\n";
	for (const [i, [key, value]] of d.entries()) {
		code += indent.repeat(indentLevel + 1);
		if (list) code += "[" + repr$22(key, imports) + ", " + repr$22(value, imports) + "]";
		else code += repr$22(key, imports) + ": " + repr$22(value, imports);
		code += i < d.length - 1 ? ",\n" : "\n";
	}
	code += indent.repeat(indentLevel) + (list ? "]" : "}");
	return code;
}
function reprAsStringToStringDict(d, indentLevel = 0, imports, indent = "  ") {
	return reprPairs(d, indentLevel, indent, false, imports);
}
function reprAsStringTuples(d, indentLevel = 0, imports, indent = "  ") {
	return reprPairs(d, indentLevel, indent, true, imports);
}
function reprStringToStringList(d, indentLevel = 0, imports, indent = "  ", list = true) {
	if (d.length === 0) return list ? "[]" : "{}";
	let code = "{\n";
	for (const [i, [key, value]] of d.entries()) {
		let valueStr;
		if (Array.isArray(value)) valueStr = "[" + value.map((v) => repr$22(v, imports)).join(", ") + "]";
		else valueStr = repr$22(value, imports);
		code += indent.repeat(indentLevel + 1);
		code += repr$22(key, imports) + ": " + valueStr;
		code += i < d.length - 1 ? ",\n" : "\n";
	}
	code += indent.repeat(indentLevel) + "}";
	return code;
}
var regexEscape$11 = /'|"|\\|\p{C}|[^ \P{Z}]/gu;
var regexDigit$3 = /[0-9]/;
function esc(s, quote = "'") {
	return s.replace(regexEscape$11, (c, index, string) => {
		switch (c[0]) {
			case "\\": return "\\\\";
			case "\b": return "\\b";
			case "\f": return "\\f";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\v": return "\\v";
			case "'":
			case "\"": return c === quote ? "\\" + c : c;
			case "\0": if (!regexDigit$3.test(string.charAt(index + 1))) return "\\0";
		}
		if (c.length === 2) {
			const first = c.charCodeAt(0);
			const second = c.charCodeAt(1);
			return "\\u" + first.toString(16).padStart(4, "0") + "\\u" + second.toString(16).padStart(4, "0");
		}
		const hex = c.charCodeAt(0).toString(16);
		if (hex.length > 2) return "\\u" + hex.padStart(4, "0");
		return "\\x" + hex.padStart(2, "0");
	});
}
function reprStr$19(s, quote) {
	if (quote === void 0) {
		quote = "'";
		if (s.includes("'") && !s.includes("\"")) quote = "\"";
	}
	return quote + esc(s, quote) + quote;
}
function addImport(imports, name, from) {
	for (const [n, f] of imports) if (n === name && f === from) return;
	imports.push([name, from]);
}
function reprImports(imports) {
	let ret = "";
	for (const [name, from] of imports.sort(bySecondElem)) if (name.startsWith("* as")) ret += `import ${name} from ${reprStr$19(from)};\n`;
	else ret += `import { ${name} } from ${reprStr$19(from)};\n`;
	return ret;
}
function reprImportsRequire(imports) {
	const ret = [];
	if (imports.length === 0) return "";
	for (const [name, from] of imports.sort(bySecondElem)) if (name.startsWith("* as ")) ret.push(`const ${name.slice(5)} = require(${reprStr$19(from)});`);
	else if (name.includes(".")) ret.push(`const ${name} = require(${reprStr$19(from)}).${name};`);
	else ret.push(`const ${name} = require(${reprStr$19(from)});`);
	return ret.join("\n") + "\n";
}
function repr$22(w, imports) {
	const ret = [];
	for (const t of w.tokens) if (typeof t === "string") ret.push(reprStr$19(t));
	else if (t.type === "variable") ret.push("process.env[" + reprStr$19(t.value) + "]");
	else {
		ret.push("execSync(" + reprStr$19(t.value) + ").stdout");
		addImport(imports, "execSync", "node:child_process");
	}
	return ret.join(" + ");
}
function reprFetch(w, isNode, imports) {
	if (!isNode) return reprStr$19(w.toString());
	return repr$22(w, imports);
}
function asParseFloatTimes1000(w, imports) {
	if (w.isString()) {
		const originalValue = w.toString();
		const asFloat = parseFloat(originalValue) * 1e3;
		if (!isNaN(asFloat)) return asFloat.toString();
	}
	return "parseFloat(" + repr$22(w, imports) + ") * 1000";
}
function asParseInt(w, imports) {
	if (w.isString()) {
		const originalValue = w.toString();
		if (!isNaN(parseInt(originalValue))) return originalValue;
	}
	return "parseInt(" + repr$22(w, imports) + ")";
}
function bySecondElem(a, b) {
	return a[1].localeCompare(b[1]);
}
function toURLSearchParams(query, imports, indent = 1) {
	const [queryList, queryDict] = query;
	return "new URLSearchParams(" + (queryDict && queryDict.every((q) => !Array.isArray(q[1])) ? reprAsStringToStringDict(queryDict, indent, imports) : reprAsStringTuples(queryList, indent, imports)) + ")";
}
function toDictOrURLSearchParams(query, imports, indent = 1) {
	const [queryList, queryDict] = query;
	if (queryDict && queryDict.every((v) => !Array.isArray(v[1]))) return reprAsStringToStringDict(queryDict, indent, imports);
	return "new URLSearchParams(" + reprAsStringTuples(queryList, indent, imports) + ")";
}
function toFormData(multipartUploads, imports, fetchImports, warnings, isNode = true) {
	let code = "new FormData();\n";
	for (const m of multipartUploads) {
		code += "form.append(" + reprFetch(m.name, isNode, imports) + ", ";
		if ("contentFile" in m) {
			if (isNode) {
				if (eq(m.contentFile, "-")) {
					addImport(imports, "* as fs", "fs");
					code += "fs.readFileSync(0).toString()";
					if (m.filename) code += ", " + reprFetch(m.filename, isNode, imports);
				} else {
					fetchImports.add("fileFromSync");
					code += "fileFromSync(" + reprFetch(m.contentFile, isNode, imports) + ")";
				}
			} else {
				code += "File(['<data goes here>'], " + reprFetch(m.contentFile, isNode, imports) + ")";
				warnings.push(["--form", "you can't read a file for --form/-F in the browser"]);
			}
		} else code += reprFetch(m.content, isNode, imports);
		code += ");\n";
	}
	return code;
}
function getDataString$12(request, data, isNode, imports) {
	const originalStringRepr = reprFetch(data, isNode, imports);
	const contentType = request.headers.getContentType();
	if (contentType === "application/json") try {
		const dataStr = data.toString();
		const parsed = JSON.parse(dataStr);
		if (typeof parsed !== "object" || parsed === null) return [originalStringRepr, null];
		const roundtrips = JSON.stringify(parsed) === dataStr;
		return ["JSON.stringify(" + reprObj(parsed, 1) + ")", roundtrips ? null : originalStringRepr];
	} catch (_a) {
		return [originalStringRepr, null];
	}
	if (contentType === "application/x-www-form-urlencoded") try {
		const [queryList, queryDict] = parseQueryString(data);
		if (queryList) {
			if (eq(request.headers.get("content-type"), "application/x-www-form-urlencoded")) request.headers.delete("content-type");
			return [toURLSearchParams([queryList, queryDict], imports), null];
		}
		return [originalStringRepr, null];
	} catch (_b) {
		return [originalStringRepr, null];
	}
	return [originalStringRepr, null];
}
function getData$1(request, isNode, imports) {
	if (!request.dataArray || request.multipartUploads) return ["", null];
	if (request.dataArray.length === 1 && request.dataArray[0] instanceof Word && request.dataArray[0].isString()) try {
		return getDataString$12(request, request.dataArray[0], isNode, imports);
	} catch (_a) {}
	const parts = [];
	const encoding = request.dataArray.some((d) => !(d instanceof Word) && d.filetype === "binary") ? "" : ", 'utf-8'";
	for (const d of request.dataArray) if (d instanceof Word) parts.push(repr$22(d, imports));
	else {
		const { filetype, name, filename } = d;
		if (filetype === "urlencode" && name) parts.push(reprFetch(name, isNode, imports));
		if (eq(filename, "-")) {
			if (isNode) {
				addImport(imports, "* as fs", "fs");
				parts.push("fs.readFileSync(0" + encoding + ")");
			} else parts.push("new File([/* contents */], '<stdin>')");
		} else if (isNode) {
			addImport(imports, "* as fs", "fs");
			parts.push("fs.readFileSync(" + reprFetch(filename, isNode, imports) + encoding + ")");
		} else parts.push("new File([/* contents */], " + reprFetch(filename, isNode, imports) + ")");
	}
	if (parts.length === 0) return ["''", null];
	if (parts.length === 1) return [parts[0], null];
	let [start, joiner, end] = [
		"new ArrayBuffer(",
		", ",
		")"
	];
	if (parts.reduce((a, b) => a + b.length, 0) > 80) {
		start += "\n    ";
		joiner = ",\n    ";
		end = "\n  )";
	}
	return [start + parts.join(joiner) + end, null];
}
function requestToJavaScriptOrNode(request, warnings, fetchImports, imports, isNode) {
	warnIfPartsIgnored(request, warnings, {
		multipleUrls: true,
		dataReadsFile: true,
		queryReadsFile: true
	});
	let code = "";
	if (request.multipartUploads) {
		if (isNode) fetchImports.add("FormData");
		code += "const form = " + toFormData(request.multipartUploads, imports, fetchImports, warnings, isNode);
		code += "\n";
	}
	const [dataString, commentedOutDataString] = getData$1(request, isNode, imports);
	let fn = "fetch";
	if (request.urls[0].auth && request.authType === "digest") {
		const [user, password] = request.urls[0].auth;
		addImport(imports, "* as DigestFetch", "digest-fetch");
		code += "const client = new DigestFetch(" + reprFetch(user, isNode, imports) + ", " + reprFetch(password, isNode, imports) + ");\n";
		fn = "client.fetch";
	}
	for (const urlObj of request.urls) {
		code += fn + "(" + reprFetch(urlObj.url, isNode, imports);
		if (urlObj.queryReadsFile) warnings.push(["unsafe-query", "the URL query string is not correct, " + JSON.stringify("@" + urlObj.queryReadsFile) + " means it should read the file " + JSON.stringify(urlObj.queryReadsFile)]);
		const method = urlObj.method.toLowerCase();
		const methodStr = urlObj.method.toString();
		if (method.isString() && FORBIDDEN_METHODS.includes(methodStr)) warnings.push(["forbidden-method", "the method " + JSON.stringify(methodStr) + " is not allowed in fetch()"]);
		let optionsCode = "";
		if (!eq(method, "get")) optionsCode += "  method: " + reprFetch(urlObj.method, isNode, imports) + ",\n";
		if (request.headers.length || urlObj.auth && request.authType === "basic") {
			optionsCode += "  headers: {\n";
			for (const [headerName, headerValue] of request.headers) {
				optionsCode += "    " + reprFetch(headerName, isNode, imports) + ": " + reprFetch(headerValue || new Word(), isNode, imports) + ",\n";
				if (!isNode && headerName.isString() && FORBIDDEN_HEADERS.includes(headerName.toString().toLowerCase())) warnings.push(["forbidden-header", JSON.stringify(headerName.toString()) + " header is forbidden in fetch()"]);
			}
			if (urlObj.auth && request.authType === "basic") optionsCode += "    'Authorization': 'Basic ' + btoa(" + reprFetch(joinWords(urlObj.auth, ":"), isNode, imports) + "),\n";
			if (optionsCode.endsWith(",\n")) {
				optionsCode = optionsCode.slice(0, -2);
				optionsCode += "\n";
			}
			optionsCode += "  },\n";
		}
		if (urlObj.uploadFile) {
			if (isNode) {
				fetchImports.add("fileFromSync");
				optionsCode += "  body: fileFromSync(" + reprFetch(urlObj.uploadFile, isNode, imports) + "),\n";
			} else {
				optionsCode += "  body: File(['<data goes here>'], " + reprFetch(urlObj.uploadFile, isNode, imports) + "),\n";
				warnings.push(["--form", "you can't read a file for --upload-file/-F in the browser"]);
			}
		} else if (request.multipartUploads) optionsCode += "  body: form,\n";
		else if (request.data) {
			if (commentedOutDataString) optionsCode += "  // body: " + commentedOutDataString + ",\n";
			optionsCode += "  body: " + dataString + ",\n";
		}
		if (isNode && request.proxy) {
			const proxy = request.proxy.includes("://") ? request.proxy : request.proxy.prepend("http://");
			let [protocol] = proxy.split("://", 2);
			protocol = protocol.toLowerCase();
			if (!protocol.toBool()) protocol = new Word("http");
			if (eq(protocol, "socks")) {
				protocol = new Word("socks4");
				proxy.replace(/^socks/, "socks4");
			}
			if (eq(protocol, "socks4") || eq(protocol, "socks5") || eq(protocol, "socks5h") || eq(protocol, "socks4a")) {
				addImport(imports, "{ SocksProxyAgent }", "socks-proxy-agent");
				optionsCode += "  agent: new SocksProxyAgent(" + reprFetch(proxy, isNode, imports) + "),\n";
			} else if (eq(protocol, "http") || eq(protocol, "https")) {
				addImport(imports, "HttpsProxyAgent", "https-proxy-agent");
				optionsCode += "  agent: new HttpsProxyAgent(" + reprFetch(proxy, isNode, imports) + "),\n";
			} else warnings.push(["--proxy", "failed to parse --proxy/-x or unknown protocol: " + protocol]);
		}
		if (optionsCode) {
			if (optionsCode.endsWith(",\n")) optionsCode = optionsCode.slice(0, -2);
			code += ", {\n";
			code += optionsCode;
			code += "\n}";
		}
		code += ");\n";
	}
	return code;
}
function _toJavaScriptOrNode(requests, warnings, isNode) {
	const fetchImports = /* @__PURE__ */ new Set();
	const imports = [];
	const code = requests.map((r) => requestToJavaScriptOrNode(r, warnings, fetchImports, imports, isNode)).join("\n");
	let importCode = "";
	if (isNode) {
		importCode += "import fetch";
		if (fetchImports.size) importCode += ", { " + Array.from(fetchImports).sort().join(", ") + " }";
		importCode += " from 'node-fetch';\n";
	}
	if (imports.length) for (const [varName, imp] of Array.from(imports).sort(bySecondElem)) importCode += "import " + varName + " from " + reprStr$19(imp) + ";\n";
	if (importCode) return importCode + "\n" + code;
	return code;
}
function _toJavaScript(requests, warnings = []) {
	return _toJavaScriptOrNode(requests, warnings, false);
}
function _toNode(requests, warnings = []) {
	return _toJavaScriptOrNode(requests, warnings, true);
}
function toJavaScriptWarn(curlCommand, warnings = []) {
	return [_toJavaScript(parse$1(curlCommand, javaScriptSupportedArgs, warnings), warnings), warnings];
}
function toJavaScript(curlCommand) {
	const [result] = toJavaScriptWarn(curlCommand);
	return result;
}
function toNodeWarn(curlCommand, warnings = []) {
	return [_toNode(parse$1(curlCommand, nodeSupportedArgs, warnings), warnings), warnings];
}
function toNode(curlCommand) {
	return toNodeWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/cfml.js
var supportedArgs$41 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"max-time",
	"proxy",
	"proxy-user"
]);
function repr$21(w) {
	if (typeof w !== "string" && !w.isString()) {}
	let s = w.toString();
	let quote = "\"";
	if (s.includes("\"") && !s.includes("'")) quote = "'";
	s = esc(s, quote).replace(/#/g, "##");
	if (quote === "\"") return "\"" + s.replace(/"/g, "\"\"") + "\"";
	return "'" + s.replace(/'/g, "''") + "'";
}
function _toCFML(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	let cfmlCode = "";
	cfmlCode += "httpService = new http();\n";
	cfmlCode += "httpService.setUrl(" + repr$21(request.urls[0].url) + ");\n";
	cfmlCode += "httpService.setMethod(" + repr$21(request.urls[0].method) + ");\n";
	if (request.cookies) {
		for (const [headerName, headerValue] of request.cookies) cfmlCode += "httpService.addParam(type=\"cookie\", name=" + repr$21(headerName) + ", value=" + repr$21(headerValue) + ");\n";
		request.headers.delete("Cookie");
	}
	if (request.headers.length) for (const [headerName, headerValue] of request.headers) cfmlCode += "httpService.addParam(type=\"header\", name=" + repr$21(headerName) + ", value=" + repr$21(headerValue || new Word()) + ");\n";
	if (request.timeout) cfmlCode += "httpService.setTimeout(" + (parseInt(request.timeout.toString(), 10) || 0) + ");\n";
	if (request.urls[0].auth) {
		const [authUser, authPassword] = request.urls[0].auth;
		cfmlCode += "httpService.setUsername(" + repr$21(authUser) + ");\n";
		cfmlCode += "httpService.setPassword(" + repr$21(authPassword || "") + ");\n";
	}
	if (request.proxy) {
		const p = request.proxy.toString();
		let proxy = p;
		let proxyPort = "1080";
		const proxyPart = p.match(/:([0-9]+)/);
		if (proxyPart) {
			proxy = p.slice(0, proxyPart.index);
			proxyPort = proxyPart[1];
		}
		cfmlCode += "httpService.setProxyServer(" + repr$21(proxy) + ");\n";
		cfmlCode += "httpService.setProxyPort(" + proxyPort.trim() + ");\n";
		if (request.proxyAuth) {
			const [proxyUser, proxyPassword] = request.proxyAuth.split(":", 2);
			cfmlCode += "httpService.setProxyUser(" + repr$21(proxyUser) + ");\n";
			cfmlCode += "httpService.setProxyPassword(" + repr$21(proxyPassword || "") + ");\n";
		}
	}
	if (request.data || request.multipartUploads) {
		if (request.multipartUploads) for (const m of request.multipartUploads) if ("contentFile" in m) cfmlCode += "httpService.addParam(type=\"file\", name=" + repr$21(m.name) + ", file=\"#expandPath(" + repr$21(m.contentFile) + ")#\");\n";
		else cfmlCode += "httpService.addParam(type=\"formfield\", name=" + repr$21(m.name) + ", value=" + repr$21(m.content) + ");\n";
		else if (!request.isDataRaw && request.data && request.data.charAt(0) === "@") cfmlCode += "httpService.addParam(type=\"body\", value=\"#" + (request.isDataBinary ? "fileReadBinary" : "fileRead") + "(expandPath(" + repr$21(request.data.toString().substring(1)) + "))#\");\n";
		else cfmlCode += "httpService.addParam(type=\"body\", value=" + repr$21(request.data) + ");\n";
	}
	cfmlCode += "\nresult = httpService.send().getPrefix();\n";
	cfmlCode += "writeDump(result);\n";
	return cfmlCode;
}
function toCFMLWarn(curlCommand, warnings = []) {
	return [_toCFML(parse$1(curlCommand, supportedArgs$41, warnings), warnings), warnings];
}
function toCFML(curlCommand) {
	return toCFMLWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/java/java.js
var supportedArgs$40 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"max-time",
	"connect-timeout",
	"location",
	"upload-file",
	"http2"
]);
var regexEscape$10 = /"|\\|\p{C}|[^ \P{Z}]/gu;
var regexDigit$2 = /[0-9]/;
function reprStr$18(s) {
	return "\"" + s.replace(regexEscape$10, (c, index, string) => {
		switch (c) {
			case "\\": return "\\\\";
			case "\b": return "\\b";
			case "\f": return "\\f";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\"": return "\\\"";
		}
		if (c.length === 2) {
			const first = c.charCodeAt(0);
			const second = c.charCodeAt(1);
			return "\\u" + first.toString(16).padStart(4, "0") + "\\u" + second.toString(16).padStart(4, "0");
		}
		if (c === "\0" && !regexDigit$2.test(string.charAt(index + 1))) return "\\0";
		return "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0");
	}) + "\"";
}
function repr$20(w, imports) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$18(t));
	else if (t.type === "variable") {
		args.push("System.getenv(" + reprStr$18(t.value) + ")");
		imports.add("java.lang.System");
	} else {
		args.push("exec(" + reprStr$18(t.value) + ")");
		imports.add("java.lang.Runtime");
		imports.add("java.util.Scanner");
	}
	return args.join(" + ");
}
function _toJava(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const url = request.urls[0];
	const imports = /* @__PURE__ */ new Set([
		"java.net.URI",
		"java.net.http.HttpClient",
		"java.net.http.HttpRequest",
		"java.net.http.HttpResponse",
		"java.io.IOException"
	]);
	let javaCode = "";
	javaCode += "HttpClient client = ";
	const clientLines = [];
	if (request.followRedirects) clientLines.push("    .followRedirects(HttpClient.Redirect.NORMAL)\n");
	else if (request.followRedirects === false) clientLines.push("    .followRedirects(HttpClient.Redirect.NEVER)\n");
	if (request.connectTimeout) {
		clientLines.push("    .connectTimeout(Duration.ofSeconds(" + request.connectTimeout.toString() + "))\n");
		imports.add("java.time.Duration");
	}
	if (clientLines.length) {
		javaCode += "HttpClient.newBuilder()\n";
		for (const line of clientLines) javaCode += line;
		javaCode += "    .build()";
	} else javaCode += "HttpClient.newHttpClient()";
	javaCode += ";\n";
	javaCode += "\n";
	const methodCallArgs = [];
	if (url.uploadFile) {
		if (eq(url.uploadFile, "-") || eq(url.uploadFile, ".")) warnings.push(["upload-stdin", "uploading from stdin isn't supported"]);
		methodCallArgs.push("BodyPublishers.ofFile(Paths.get(" + repr$20(url.uploadFile, imports) + "))");
		imports.add("java.net.http.HttpRequest.BodyPublishers");
		imports.add("java.nio.file.Paths");
	} else if (request.dataArray && request.dataArray.length === 1 && !(request.dataArray[0] instanceof Word) && !request.dataArray[0].name) {
		methodCallArgs.push("BodyPublishers.ofFile(Paths.get(" + repr$20(request.dataArray[0].filename, imports) + "))");
		imports.add("java.net.http.HttpRequest.BodyPublishers");
		imports.add("java.nio.file.Paths");
	} else if (request.data) {
		methodCallArgs.push("BodyPublishers.ofString(" + repr$20(request.data, imports) + ")");
		imports.add("java.net.http.HttpRequest.BodyPublishers");
	}
	if (url.auth) {
		const [name, password] = url.auth;
		javaCode += "String credentials = " + repr$20(name, imports) + " + \":\" + " + repr$20(password, imports) + ";\n";
		javaCode += "String auth = \"Basic \" + Base64.getEncoder().encodeToString(credentials.getBytes());\n\n";
		imports.add("java.util.Base64");
		if (request.authType !== "basic") warnings.push(["unsupported-auth-type", `"${request.authType}" authentication is not supported`]);
	}
	javaCode += "HttpRequest request = HttpRequest.newBuilder()\n";
	javaCode += "    .uri(URI.create(" + repr$20(url.url, imports) + "))\n";
	const methods = [
		"DELETE",
		"GET",
		"POST",
		"PUT"
	];
	const dataMethods = ["POST", "PUT"];
	const method = url.method;
	let methodCall = "method";
	if (!method.isString() || !methods.includes(method.toString()) || methodCallArgs.length && !dataMethods.includes(method.toString())) {
		if (!methodCallArgs.length) methodCallArgs.push("HttpRequest.BodyPublishers.noBody()");
		methodCallArgs.unshift(repr$20(method, imports));
	} else {
		if (!methodCallArgs.length && dataMethods.includes(method.toString())) methodCallArgs.push("HttpRequest.BodyPublishers.noBody()");
		methodCall = method.toString();
	}
	javaCode += "    ." + methodCall + "(" + methodCallArgs.join(", ") + ")\n";
	if (request.headers.length) for (const [headerName, headerValue] of request.headers) {
		if (headerValue === null) continue;
		javaCode += "    .setHeader(" + repr$20(headerName, imports) + ", " + repr$20(headerValue, imports) + ")\n";
	}
	if (url.auth) {
		const authHeader = request.headers.lowercase ? "authorization" : "Authorization";
		javaCode += "    .setHeader(\"" + authHeader + "\", auth)\n";
	}
	if (request.http2) javaCode += "    .version(HttpClient.Version.HTTP_2)\n";
	if (request.timeout) {
		javaCode += "    .timeout(Duration.ofSeconds(" + request.timeout.toString() + "))\n";
		imports.add("java.time.Duration");
	}
	javaCode += "    .build();\n";
	javaCode += "\n";
	javaCode += "HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());\n";
	let preambleCode = "";
	for (const imp of Array.from(imports).sort()) preambleCode += "import " + imp + ";\n";
	if (imports.size) preambleCode += "\n";
	if (imports.has("java.lang.Runtime")) {
		preambleCode += "public static String exec(String cmd) {\n";
		preambleCode += "    try {\n";
		preambleCode += "        Process p = Runtime.getRuntime().exec(cmd);\n";
		preambleCode += "        p.waitFor();\n";
		preambleCode += "        Scanner s = new Scanner(p.getInputStream()).useDelimiter(\"\\\\A\");\n";
		preambleCode += "        return s.hasNext() ? s.next() : \"\";\n";
		preambleCode += "    } catch (Exception e) {\n";
		preambleCode += "        return \"\";\n";
		preambleCode += "    }\n";
		preambleCode += "}\n";
		preambleCode += "\n";
	}
	return preambleCode + javaCode;
}
function toJavaWarn(curlCommand, warnings = []) {
	return [_toJava(parse$1(curlCommand, supportedArgs$40, warnings), warnings), warnings];
}
function toJava(curlCommand) {
	return toJavaWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/clojure.js
var supportedArgs$39 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"insecure",
	"no-insecure",
	"compressed",
	"no-compressed",
	"max-time",
	"connect-timeout",
	"max-redirs",
	"location",
	"no-location",
	"location-trusted",
	"no-location-trusted",
	"digest",
	"no-digest",
	"ntlm",
	"no-ntlm",
	"ntlm-wb",
	"no-ntlm-wb"
]);
function repr$19(w, importLines) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$18(t));
	else if (t.type === "variable") args.push("(str (System/getenv " + reprStr$18(t.value) + "))");
	else {
		importLines.add("(use '[clojure.java.shell :only [sh]])");
		args.push("(sh \"bash\" \"-c\" " + reprStr$18(t.value) + ")");
	}
	if (args.length > 1) return "(str " + args.join(" ") + ")";
	return args[0];
}
function safeAsKeyword(s) {
	return /^[a-zA-Z_][a-zA-Z0-9*+!\-_'?<>=]*$/.test(s);
}
function reprQueryDict(query, importLines) {
	return "{" + query.map((q) => {
		const key = q[0].toString();
		if (!q[0].isString() || !safeAsKeyword(key)) throw new CCError("can't use query key as Clojure keyword: " + JSON.stringify(key));
		return ":" + key + " " + (Array.isArray(q[1]) ? "[" + q[1].map((qq) => repr$19(qq, importLines)).join(" ") + "]" : repr$19(q[1], importLines));
	}).join("\n ") + "}";
}
function reprQueryList(query, importLines) {
	return "[" + query.map((q) => "[" + repr$19(q[0], importLines) + " " + repr$19(q[1], importLines) + "]").join("\n ") + "]";
}
function rerpQuery(queryList, queryDict, importLines) {
	if (queryDict) try {
		return reprQueryDict(queryDict, importLines);
	} catch (_a) {}
	if (queryList) try {
		return reprQueryList(queryList, importLines);
	} catch (_b) {}
	return null;
}
function reprHeaders(headers, importLines) {
	return "{" + headers.headers.map((h) => repr$19(h[0], importLines) + " " + repr$19(h[1], importLines)).join(",\n ") + "}";
}
function indent$3(s, indent) {
	const withSpaces = "\n" + " ".repeat(indent);
	return s.replace(/\n/g, withSpaces);
}
function reprJson$1(obj, importLines) {
	if (importLines && obj instanceof Word) return repr$19(obj, importLines);
	switch (typeof obj) {
		case "string": return reprStr$18(obj);
		case "number": return obj.toString();
		case "boolean": return obj ? "true" : "false";
		case "object":
			if (obj === null) return "nil";
			if (Array.isArray(obj)) {
				const objReprs = obj.map((o) => reprJson$1(o));
				if (objReprs.reduce((a, b) => a + b.length, 0) < 100) return "[" + objReprs.join(" ") + "]";
				return "[" + indent$3(objReprs.join("\n"), 1) + "]";
			} else {
				const objReprs = Object.entries(obj).map(([k, v]) => {
					if (!safeAsKeyword(k)) throw new CCError("can't use JSON key as Clojure keyword: " + JSON.stringify(k));
					return ":" + k + " " + indent$3(reprJson$1(v), 1 + k.length + 1);
				});
				if (objReprs.reduce((a, b) => a + b.length, 0) < 100 && objReprs.every((o) => !o.includes("\n"))) return "{" + objReprs.join(" ") + "}";
				return "{" + indent$3(objReprs.join("\n"), 1) + "}";
			}
		default: throw new CCError("unexpect type in JSON: " + typeof obj);
	}
}
function addDataString(params, request, data, importLines) {
	const contentType = request.headers.getContentType();
	const exactContentType = request.headers.get("content-type");
	if (contentType === "application/json") {
		const dataStr = data.toString();
		const parsed = JSON.parse(dataStr);
		if (typeof parsed !== "object" || parsed === null) {
			params["body"] = repr$19(data, importLines);
			return;
		}
		const roundtrips = JSON.stringify(parsed) === dataStr;
		const jsonAsClojure = reprJson$1(parsed);
		const originalAsStr = repr$19(data, importLines);
		params["form-params"] = jsonAsClojure;
		importLines.add("(require '[cheshire.core :as json])");
		if (!roundtrips) params["commented-body"] = originalAsStr;
		if (eq(exactContentType, "application/json")) request.headers.delete("content-type");
		params["content-type"] = ":json";
		if (eq(request.headers.get("accept"), "application/json")) {
			request.headers.delete("accept");
			params["accept"] = ":json";
		}
		return;
	}
	if (contentType === "application/x-www-form-urlencoded") {
		const [queryList, queryDict] = parseQueryString(data);
		const formParams = rerpQuery(queryList, queryDict, importLines);
		if (formParams !== null) {
			if (eq(exactContentType, "application/x-www-form-urlencoded")) request.headers.delete("content-type");
			params["form-params"] = formParams;
			return;
		}
	}
	params["body"] = repr$19(data, importLines);
}
function addData(params, request, data, importLines) {
	if (data.length === 1 && data[0] instanceof Word && data[0].isString()) try {
		return addDataString(params, request, data[0], importLines);
	} catch (_a) {}
	const parts = [];
	for (const d of data) if (d instanceof Word) parts.push(repr$19(d, importLines));
	else {
		const { filetype, name, filename } = d;
		if (filetype === "urlencode" && name) parts.push(repr$19(name, importLines));
		if (eq(filename, "-")) parts.push("(slurp *in*)");
		else parts.push("(clojure.java.io/file " + repr$19(filename, importLines) + ")");
	}
	if (parts.length === 1) params["body"] = parts[0];
	else params["body"] = "(str " + parts.join(" ") + ")";
}
function reprMultipart(form, importLines, warnings) {
	const parts = [];
	for (const f of form) {
		let part = "{:name " + repr$19(f.name, importLines);
		if ("content" in f) part += " :content " + repr$19(f.content, importLines);
		else {
			part += " :content (clojure.java.io/file " + repr$19(f.contentFile, importLines) + ")";
			if (f.filename && !eq(f.filename, f.contentFile)) warnings.push(["cant-fake-filename", "there's no way to send the filename " + JSON.stringify(f.filename.toString()) + " instead of " + JSON.stringify(f.contentFile.toString())]);
		}
		parts.push(part + "}");
	}
	return "[" + parts.join("\n ") + "]";
}
function _toClojure(requests, warnings = []) {
	const request = getFirst(requests, warnings, { dataReadsFile: true });
	const importLines = /* @__PURE__ */ new Set(["(require '[clj-http.client :as client])"]);
	const methods = /* @__PURE__ */ new Set([
		"GET",
		"HEAD",
		"POST",
		"PUT",
		"DELETE",
		"OPTIONS",
		"COPY",
		"MOVE",
		"PATCH"
	]);
	const dataMethods = /* @__PURE__ */ new Set([
		"POST",
		"PUT",
		"PATCH",
		"DELETE"
	]);
	const method = request.urls[0].method;
	const methodStr = method.toString();
	const params = {};
	let fn;
	if (method.isString() && methods.has(methodStr)) fn = "client/" + methodStr.toLowerCase();
	else {
		fn = "client/request";
		params["url"] = "";
		params["method"] = repr$19(method, importLines);
	}
	let url = request.urls[0].url;
	try {
		const queryParams = rerpQuery(request.urls[0].queryList, request.urls[0].queryDict, importLines);
		if (queryParams) {
			params["query-params"] = queryParams;
			url = request.urls[0].urlWithoutQueryList;
		}
	} catch (_a) {}
	params["headers"] = "";
	if (request.urls[0].auth) {
		const [user, pass] = request.urls[0].auth;
		const authParam = {
			basic: "basic-auth",
			digest: "digest-auth",
			ntlm: "ntlm-auth",
			"ntlm-wb": "ntlm-auth",
			negotiate: "basic-auth",
			bearer: "basic-auth",
			"aws-sigv4": "basic-auth",
			none: "basic-auth"
		}[request.authType];
		params[authParam] = "[" + repr$19(user, importLines) + " " + repr$19(pass, importLines) + "]";
	}
	if (request.multipartUploads) params["multipart"] = reprMultipart(request.multipartUploads, importLines, warnings);
	else if (request.dataArray && request.data) {
		addData(params, request, request.dataArray, importLines);
		if (!dataMethods.has(methodStr)) warnings.push(["data-not-posted", "clj-http doesn't send data with " + methodStr + " requests"]);
	}
	if (request.headers.length) params["headers"] = reprHeaders(request.headers, importLines);
	else delete params["headers"];
	if (request.compressed === false) params[":decompress-body"] = "false";
	if (request.insecure) params["insecure?"] = "true";
	if (request.followRedirects === false) params["redirect-strategy"] = ":none";
	else if (request.followRedirects) {
		if (request.followRedirectsTrusted) params["redirect-strategy"] = ":lax";
	}
	if (request.maxRedirects) params["max-redirects"] = request.maxRedirects.toString();
	const times1000 = (n, importLines) => {
		if (n.isString()) {
			const asFloat = parseFloat(n.toString());
			if (!isNaN(asFloat)) return (asFloat * 1e3).toString();
		}
		return "(* (Float/parseFloat " + repr$19(n, importLines) + ") 1000)";
	};
	if (request.timeout) {
		const timeout = times1000(request.timeout, importLines);
		params["socket-timeout"] = timeout;
		params["connection-timeout"] = timeout;
	}
	if (request.connectTimeout) params["connection-timeout"] = times1000(request.connectTimeout, importLines);
	let code = "(" + fn;
	if (fn === "client/request") params["url"] = repr$19(url, importLines);
	else code += " " + repr$19(url, importLines);
	const paramLines = [];
	let param, value;
	for ([param, value] of Object.entries(params)) {
		let commentOut = false;
		if (param === "commented-body") {
			commentOut = true;
			param = "body";
		}
		const key = ":" + param + " ";
		let paramStr = key + indent$3(value, key.length);
		if (commentOut) paramStr = paramStr.replace(/^/gm, ";; ");
		paramLines.push(paramStr);
	}
	if (paramLines.length) {
		let paramStart = code.length + 1;
		if (code.length > 70) {
			paramStart = 1 + fn.length + 1;
			code += "\n" + " ".repeat(paramStart);
		} else code += " ";
		code += indent$3("{" + paramLines.join("\n") + "}", paramStart + 1);
	}
	return [...importLines].sort().join("\n") + "\n\n" + code + ")\n";
}
function toClojureWarn(curlCommand, warnings = []) {
	return [_toClojure(parse$1(curlCommand, supportedArgs$39, warnings), warnings), warnings];
}
function toClojure(curlCommand) {
	return toClojureWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/csharp.js
var supportedArgs$38 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"compressed",
	"form",
	"form-string",
	"http0.9",
	"http1.0",
	"http1.1",
	"insecure",
	"no-compressed",
	"no-digest",
	"no-http0.9",
	"no-insecure",
	"proxy",
	"upload-file"
]);
var regexEscape$9 = /"|\\|\p{C}|[^ \P{Z}]/gu;
function reprStr$17(s) {
	return "\"" + s.replace(regexEscape$9, (c) => {
		switch (c) {
			case "\0": return "\\0";
			case "\x07": return "\\a";
			case "\b": return "\\b";
			case "\f": return "\\f";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\v": return "\\v";
			case "\\": return "\\\\";
			case "\"": return "\\\"";
		}
		if (c.length === 2) {
			const first = c.charCodeAt(0);
			const second = c.charCodeAt(1);
			return "\\u" + first.toString(16).padStart(4, "0") + "\\u" + second.toString(16).padStart(4, "0");
		}
		const hex = c.charCodeAt(0).toString(16);
		if (hex.length <= 4) return "\\u" + hex.padStart(4, "0");
		return "\\U" + hex.padStart(8, "0");
	}) + "\"";
}
function repr$18(w, imports) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$17(t));
	else if (t.type === "variable") {
		args.push("Environment.GetEnvironmentVariable(" + reprStr$17(t.value) + ")");
		imports.add("System");
	} else {
		args.push("System.Diagnostics.Process.Start(" + reprStr$17(t.value) + ")");
		imports.add("System.Diagnostics");
	}
	return args.join(" + ");
}
function _toCSharp(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const imports = /* @__PURE__ */ new Set(["System.Net.Http"]);
	const methods = {
		DELETE: "Delete",
		GET: "Get",
		PATCH: "Patch",
		POST: "Post",
		PUT: "Put"
	};
	const moreMethods = {
		DELETE: "Delete",
		GET: "Get",
		HEAD: "Head",
		OPTIONS: "Options",
		PATCH: "Patch",
		POST: "Post",
		PUT: "Put",
		TRACE: "Trace"
	};
	const method = request.urls[0].method.toString();
	let methodStr = "new HttpMethod(" + repr$18(request.urls[0].method, imports) + ")";
	if (has(moreMethods, method)) methodStr = "HttpMethod." + moreMethods[method];
	const simple = has(methods, method) && !(request.headers.length || request.urls[0].auth && request.authType === "basic" || request.multipartUploads || request.data || request.urls[0].uploadFile || request.urls[0].output);
	let s = "";
	if (request.insecure || request.proxy || request.compressed) {
		s += "HttpClientHandler handler = new HttpClientHandler();\n";
		if (request.insecure) s += "handler.ServerCertificateCustomValidationCallback = HttpClientHandler.DangerousAcceptAnyServerCertificateValidator;\n";
		if (request.proxy) s += "handler.Proxy = new WebProxy(" + repr$18(request.proxy, imports) + ");\n";
		if (request.compressed) s += "handler.AutomaticDecompression = DecompressionMethods.All;\n";
		s += "\n";
		s += "HttpClient client = new HttpClient(handler);\n\n";
	} else s += "HttpClient client = new HttpClient();\n\n";
	if (simple) {
		if (method === "GET") s += "string responseBody = await client.GetStringAsync(" + repr$18(request.urls[0].url, imports) + ");\n";
		else {
			s += "HttpResponseMessage response = await client." + methods[method] + "Async(" + repr$18(request.urls[0].url, imports) + ");\n";
			s += "response.EnsureSuccessStatusCode();\n";
			s += "string responseBody = await response.Content.ReadAsStringAsync();\n";
		}
		return s;
	}
	s += "HttpRequestMessage request = new HttpRequestMessage(" + methodStr + ", " + repr$18(request.urls[0].url, imports) + ");\n";
	const contentHeaders = {
		"content-length": "ContentLength",
		"content-location": "ContentLocation",
		"content-md5": "ContentMD5",
		"content-range": "ContentRange",
		"content-type": "ContentType",
		expires: "Expires",
		"last-modified": "LastModified"
	};
	const reqHeaders = request.headers.headers.filter((h) => !Object.keys(contentHeaders).includes(h[0].toLowerCase().toString()));
	const reqContentHeaders = request.headers.headers.filter((h) => Object.keys(contentHeaders).includes(h[0].toLowerCase().toString()));
	if (reqHeaders.length || request.urls[0].auth && request.authType === "basic") {
		s += "\n";
		for (const [headerName, headerValue] of reqHeaders) {
			if (headerValue === null) continue;
			if (["accept-encoding"].includes(headerName.toLowerCase().toString())) s += "// ";
			s += "request.Headers.Add(" + repr$18(headerName, imports) + ", " + repr$18(headerValue, imports) + ");\n";
		}
		if (request.urls[0].auth && request.authType === "basic") s += "request.Headers.Add(\"Authorization\", \"Basic \" + Convert.ToBase64String(System.Text.ASCIIEncoding.ASCII.GetBytes(" + repr$18(joinWords(request.urls[0].auth, ":"), imports) + ")));\n";
		s += "\n";
	}
	if (request.urls[0].uploadFile) s += "request.Content = new ByteArrayContent(File.ReadAllBytes(" + repr$18(request.urls[0].uploadFile, imports) + "));\n";
	else if (request.multipartUploads) {
		s += "\n";
		s += "MultipartFormDataContent content = new MultipartFormDataContent();\n";
		for (const m of request.multipartUploads) {
			const name = repr$18(m.name, imports);
			const sentFilename = "filename" in m && m.filename;
			s += "content.Add(new ";
			if ("contentFile" in m) {
				if (eq(m.contentFile, "-")) {
					if (request.stdinFile) {
						s += "ByteArrayContent(File.ReadAllBytes(" + repr$18(request.stdinFile, imports) + ")), " + name;
						if (sentFilename) s += ", Path.GetFileName(" + repr$18(sentFilename, imports) + ")";
						s += ");\n";
					} else if (request.stdin) {
						s += "StringContent(" + repr$18(request.stdin, imports) + "), " + name;
						if (sentFilename) s += ", Path.GetFileName(" + repr$18(sentFilename, imports) + ")";
						s += ");\n";
					} else {
						s += "StringContent(Console.ReadLine()), " + name;
						if (sentFilename) s += ", Path.GetFileName(" + repr$18(sentFilename, imports) + ")";
						s += ");\n";
					}
				} else {
					s += "ByteArrayContent(File.ReadAllBytes(" + repr$18(m.contentFile, imports) + ")), " + name;
					if (sentFilename) s += ", Path.GetFileName(" + repr$18(sentFilename, imports) + ")";
					s += ");\n";
				}
			} else s += "StringContent(" + repr$18(m.content, imports) + "), " + name + ");\n";
		}
		s += "request.Content = content;\n";
	} else if (request.data) {
		if (!request.isDataRaw && request.data.startsWith("@")) s += "request.Content = new StringContent(File.ReadAllText(" + repr$18(request.data.slice(1), imports) + ").Replace(\"\\n\", string.Empty).Replace(\"\\r\", string.Empty));\n";
		else s += "request.Content = new StringContent(" + repr$18(request.data, imports) + ");\n";
	} else if (request.headers.has("content-type")) s += "request.Content = new StringContent(\"\");\n";
	if (reqContentHeaders.length) for (const [headerName, headerValue] of reqContentHeaders) {
		if (headerValue === null) continue;
		const headerNameLower = headerName.toLowerCase().toString();
		if (headerNameLower === "content-type") {
			imports.add("System.Net.Http.Headers");
			if (headerValue.includes(";")) s += "request.Content.Headers.ContentType = MediaTypeHeaderValue.Parse(" + repr$18(headerValue, imports) + ");\n";
			else s += "request.Content.Headers.ContentType = new MediaTypeHeaderValue(" + repr$18(headerValue, imports) + ");\n";
		} else if (headerNameLower === "content-length") {
			if (headerValue.isString() && !isInt(headerValue.toString())) warnings.push(["content-length-not-int", "Content-Length header value is not a number: " + repr$18(headerValue, imports)]);
			s += "// request.Content.Headers.ContentLength = " + headerValue.split("\n")[0].toString() + ";\n";
		} else if (has(contentHeaders, headerNameLower)) s += "request.Content.Headers." + contentHeaders[headerNameLower] + " = " + repr$18(headerValue, imports) + ";\n";
	}
	if (request.urls[0].uploadFile || request.data || request.multipartUploads || reqContentHeaders.length) s += "\n";
	s += "HttpResponseMessage response = await client.SendAsync(request);\n";
	s += "response.EnsureSuccessStatusCode();\n";
	s += "string responseBody = await response.Content.ReadAsStringAsync();\n";
	if (imports.size) s = "using " + [...imports].sort().join(";\nusing ") + ";\n\n" + s;
	return s;
}
function toCSharpWarn(curlCommand, warnings = []) {
	return [_toCSharp(parse$1(curlCommand, supportedArgs$38, warnings), warnings), warnings];
}
function toCSharp(curlCommand) {
	return toCSharpWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/dart.js
var supportedArgs$37 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"compressed",
	"form",
	"form-string",
	"no-compressed"
]);
function escape(value, quote) {
	return esc(value, quote).replace(/\$/g, "\\$");
}
function reprStr$16(value) {
	const quote = value.includes("'") && !value.includes("\"") ? "\"" : "'";
	return quote + escape(value, quote) + quote;
}
function repr$17(value, imports) {
	const ret = [];
	for (const t of value.tokens) if (typeof t === "string") ret.push(reprStr$16(t));
	else if (t.type === "variable") {
		ret.push("(Platform.environment[" + reprStr$16(t.value) + "] ?? '')");
		imports.add("dart:io");
	} else {
		ret.push("(await Process.run(" + reprStr$16(t.value) + ", runInShell: true)).stdout");
		imports.add("dart:io");
	}
	return ret.join(" + ");
}
function reprWords(value, imports) {
	if (value instanceof Word) return repr$17(value, imports);
	const ret = [];
	for (const v of value) ret.push(repr$17(v, imports));
	return "[" + ret.join(", ") + "]";
}
function _toDart(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const imports = /* @__PURE__ */ new Set();
	if (request.urls[0].auth || request.isDataBinary) imports.add("dart:convert");
	let s = "void main() async {\n";
	if (request.urls[0].auth) {
		const [uname, pword] = request.urls[0].auth;
		s += "  final uname = " + repr$17(uname, imports) + ";\n  final pword = " + repr$17(pword, imports) + ";\n  final authn = 'Basic ${base64Encode(utf8.encode('$uname:$pword'))}';\n\n";
	}
	const rawRequestObj = request.multipartUploads || ![
		"HEAD",
		"GET",
		"POST",
		"PUT",
		"PATCH",
		"DELETE"
	].includes(request.urls[0].method.toString());
	const hasHeaders = request.headers.length || request.compressed || request.isDataBinary || request.urls[0].method.toLowerCase().toString() === "put";
	if (hasHeaders && !rawRequestObj) {
		s += "  final headers = {\n";
		for (const [hname, hval] of request.headers) s += "    " + repr$17(hname, imports) + ": " + repr$17(hval !== null && hval !== void 0 ? hval : new Word(), imports) + ",\n";
		if (request.urls[0].auth) s += "    'Authorization': authn,\n";
		if (request.compressed) s += "    'Accept-Encoding': 'gzip',\n";
		s += "  };\n";
		s += "\n";
	}
	if (request.urls[0].queryDict) {
		s += "  final params = {\n";
		for (const [paramName, rawValue] of request.urls[0].queryDict) s += "    " + repr$17(paramName, imports) + ": " + reprWords(rawValue, imports) + ",\n";
		s += "  };\n";
		s += "\n";
	}
	const hasData = request.data && !request.multipartUploads;
	if (hasData && request.data) {
		const [parsedQuery] = parseQueryString(request.data);
		if (parsedQuery && parsedQuery.length) {
			s += "  final data = {\n";
			for (const param of parsedQuery) {
				const [key, val] = param;
				s += "    " + repr$17(key, imports) + ": " + repr$17(val, imports) + ",\n";
			}
			s += "  };\n";
			s += "\n";
		} else s += `  final data = ${repr$17(request.data, imports)};\n\n`;
	}
	if (request.urls[0].queryDict) {
		const urlString = repr$17(request.urls[0].urlWithoutQueryList, imports);
		s += "  final url = Uri.parse(" + urlString + ")\n      .replace(queryParameters: params);\n";
	} else s += "  final url = Uri.parse(" + repr$17(request.urls[0].url, imports) + ");\n";
	s += "\n";
	if (rawRequestObj) {
		let multipart = "http.";
		if (request.multipartUploads) multipart += "MultipartRequest";
		else multipart += "Request";
		multipart += "(" + repr$17(request.urls[0].method, imports) + ", url)";
		for (const m of request.multipartUploads || []) {
			const name = repr$17(m.name, imports);
			const sentFilename = "filename" in m && m.filename;
			if ("contentFile" in m) {
				multipart += "\n    ..files.add(await http.MultipartFile.";
				if (eq(m.contentFile, "-")) {
					if (request.stdinFile) {
						multipart += "fromPath(\n";
						multipart += "      " + name + ", " + repr$17(request.stdinFile, imports);
						if (sentFilename && request.stdinFile !== sentFilename) {
							multipart += ",\n";
							multipart += "      filename: " + repr$17(sentFilename, imports);
						}
						multipart += "))";
					} else if (request.stdin) {
						multipart += "fromString(\n";
						multipart += "      " + name + ", " + repr$17(request.stdin, imports);
						if (sentFilename) {
							multipart += ",\n";
							multipart += "      filename: " + repr$17(sentFilename, imports);
						}
						multipart += "))";
					} else {
						multipart += "fromString(\n";
						multipart += "      " + name + ", stdin.readLineSync(encoding: utf8)";
						if (sentFilename) {
							multipart += ",\n";
							multipart += "      filename: " + repr$17(sentFilename, imports);
						}
						multipart += "))";
						imports.add("dart:io");
						imports.add("dart:convert");
					}
				} else {
					multipart += "fromPath(\n";
					multipart += "      " + name + ", " + repr$17(m.contentFile, imports);
					if (sentFilename && m.contentFile !== sentFilename) {
						multipart += ",\n";
						multipart += "      filename: " + repr$17(sentFilename, imports);
					}
					multipart += "))";
				}
			} else multipart += "\n    ..fields[" + name + "] = " + repr$17(m.content, imports);
		}
		multipart += ";\n\n";
		if (hasHeaders || request.urls[0].auth) {
			s += "  final req = " + multipart;
			if (request.headers.length) {
				for (const [hname, hval] of request.headers) s += "  req.headers[" + repr$17(hname, imports) + "] = " + repr$17(hval || new Word(), imports) + ";\n";
				s += "\n";
			}
			if (request.urls[0].auth) {
				s += "  req.headers['Authorization'] = authn;\n";
				s += "\n";
			}
			s += "  final stream = await req.send();\n";
			s += "  final res = await http.Response.fromStream(stream);\n";
		} else {
			s += "  final req = " + multipart;
			s += "  final stream = await req.send();\n";
			s += "  final res = await http.Response.fromStream(stream);\n";
		}
		s += "  final status = res.statusCode;\n  if (status != 200) throw Exception('http.send error: statusCode= $status');\n\n  print(res.body);\n}";
	} else {
		s += "  final res = await http." + request.urls[0].method.toLowerCase().toString() + "(url";
		if (hasHeaders) s += ", headers: headers";
		else if (request.urls[0].auth) s += ", headers: {'Authorization': authn}";
		if (hasData) s += ", body: data";
		s += ");\n";
		s += "  final status = res.statusCode;\n  if (status != 200) throw Exception('http." + request.urls[0].method.toLowerCase().toString() + " error: statusCode= $status');\n\n  print(res.body);\n}";
	}
	let importString = "";
	for (const imp of Array.from(imports).sort()) importString += "import '" + imp + "';\n";
	importString += "import 'package:http/http.dart' as http;\n";
	return importString + "\n" + s + "\n";
}
function toDartWarn(curlCommand, warnings = []) {
	return [_toDart(parse$1(curlCommand, supportedArgs$37, warnings), warnings), warnings];
}
function toDart(curlCommand) {
	return toDartWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/elixir.js
var supportedArgs$36 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"insecure",
	"no-insecure",
	"next"
]);
var regexEscape$8 = /"|\\|\p{C}|[^ \P{Z}]|#\{/gu;
function reprStr$15(s) {
	return "\"" + s.replace(regexEscape$8, (c) => {
		switch (c[0]) {
			case "\0": return "\\0";
			case "\x07": return "\\a";
			case "\b": return "\\b";
			case "\f": return "\\f";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\v": return "\\v";
			case "\x1B": return "\\e";
			case "\\": return "\\\\";
			case "\"": return "\\\"";
			case "#": return "\\" + c;
		}
		const hex = c.codePointAt(0).toString(16);
		if (hex.length <= 4) return "\\u" + hex.padStart(4, "0");
		return "\\u{" + hex + "}";
	}) + "\"";
}
function repr$16(w) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$15(t));
	else if (t.type === "variable") args.push("System.get_env(" + reprStr$15(t.value) + ", \"\")");
	else args.push("elem(System.shell(" + reprStr$15(t.value) + "), 0)");
	return args.join(" <> ");
}
function addIndent(value) {
	return value.split("\n").map((line) => line ? "  " + line : line).join("\n");
}
function getCookies(request) {
	if (!request.cookies || !request.cookies.length) return "";
	return `cookie: [${repr$16(joinWords(request.cookies.map((c) => joinWords(c, "=")), "; "))}]`;
}
function getOptions(request, params) {
	const hackneyOptions = [];
	const auth = getBasicAuth(request);
	if (auth) hackneyOptions.push(auth);
	if (request.insecure) hackneyOptions.push(":insecure");
	const cookies = getCookies(request);
	if (cookies) hackneyOptions.push(cookies);
	let hackneyOptionsString = "";
	if (hackneyOptions.length > 1) hackneyOptionsString = `hackney: [\n    ${hackneyOptions.join(",\n    ")}\n  ]`;
	else if (hackneyOptions.length) hackneyOptionsString = `hackney: [${hackneyOptions[0]}]`;
	const optionsWithoutParams = `[${hackneyOptionsString}]`;
	let options = optionsWithoutParams;
	if (params !== "[]") {
		options = "";
		options += "[\n";
		options += "    params: " + addIndent(params).trim();
		if (hackneyOptionsString) {
			options += ",\n";
			options += "    " + addIndent(hackneyOptionsString).trim();
		}
		options += "\n";
		options += "  ]";
	}
	return [options, optionsWithoutParams];
}
function getBasicAuth(request) {
	if (!request.urls[0].auth) return "";
	const [user, password] = request.urls[0].auth;
	return `basic_auth: {${repr$16(user)}, ${repr$16(password)}}`;
}
function getQueryDict(request) {
	if (!request.urls[0].queryList || !request.urls[0].queryList.length) return "[]";
	let queryDict = "[\n";
	const queryDictLines = [];
	for (const [paramName, rawValue] of request.urls[0].queryList) queryDictLines.push(`    {${repr$16(paramName)}, ${repr$16(rawValue)}}`);
	queryDict += queryDictLines.join(",\n");
	queryDict += "\n  ]";
	return queryDict;
}
function getHeadersDict(request) {
	if (!request.headers.length) return "[]";
	let dict = "[\n";
	const dictLines = [];
	for (const [headerName, headerValue] of request.headers) dictLines.push(`    {${repr$16(headerName)}, ${repr$16(headerValue !== null && headerValue !== void 0 ? headerValue : new Word())}}`);
	dict += dictLines.join(",\n");
	dict += "\n  ]";
	return dict;
}
function getBody(request) {
	const formData = getFormDataString(request);
	return formData ? formData : "\"\"";
}
function getFormDataString(request) {
	var _a;
	if (request.multipartUploads) {
		if (!request.multipartUploads.length) return `{:multipart, []}`;
		const formParams = [];
		for (const m of request.multipartUploads) if ("contentFile" in m) formParams.push(`    {:file, ${repr$16(m.contentFile)}, {"form-data", [{:name, ${repr$16(m.name)}}, {:filename, Path.basename(${repr$16((_a = m.filename) !== null && _a !== void 0 ? _a : m.contentFile)})}]}, []}`);
		else formParams.push(`    {${repr$16(m.name)}, ${repr$16(m.content)}}`);
		const formStr = formParams.join(",\n");
		if (formStr) return `{:multipart, [
${formStr}
  ]}`;
	}
	if (request.data) return getDataString$11(request);
	return "";
}
function getDataString$11(request) {
	if (!request.data) return "";
	if (!request.isDataRaw && request.data.startsWith("@")) {
		const filePath = request.data.slice(1);
		if (request.isDataBinary) return `File.read!(${repr$16(filePath)})`;
		else return `{:file, ${repr$16(filePath)}}`;
	}
	const [parsedQuery] = parseQueryString(request.data);
	if (parsedQuery && parsedQuery.length) return `{:form, [\n${parsedQuery.map((p) => {
		const [key, value] = p;
		return `    {${repr$16(key)}, ${repr$16(value)}}`;
	}).join(",\n")}\n  ]}`;
	if (request.data.isString() && !request.data.includes("|") && request.data.split("\n", 4).length > 3 && !request.data.match(/[^\S\r\n]\n/)) return "~s|" + request.data.toString() + "|";
	return repr$16(request.data);
}
function requestToElixir(request, warnings = []) {
	warnIfPartsIgnored(request, warnings);
	if (request.cookies) request.headers.delete("cookie");
	const methods = [
		"DELETE",
		"GET",
		"HEAD",
		"OPTIONS",
		"PATCH",
		"POST",
		"PUT"
	];
	const bodyMethods = [
		"PATCH",
		"POST",
		"PUT"
	];
	const method = request.urls[0].method;
	const methodStr = method.toString();
	if (!methods.includes(methodStr)) warnings.push(["bad-method", "Unsupported method " + JSON.stringify(methodStr)]);
	const isBodyMethod = bodyMethods.includes(methodStr);
	const body = getBody(request);
	const headers = getHeadersDict(request);
	const params = getQueryDict(request);
	const [options, optionsWithoutParams] = getOptions(request, params);
	if (isBodyMethod || body === "\"\"" && methods.includes(methodStr)) {
		let args = [];
		let keepArgs = false;
		keepArgs || (keepArgs = options !== "[]");
		if (keepArgs) args.push(options);
		keepArgs || (keepArgs = headers !== "[]");
		if (keepArgs) args.push(headers);
		keepArgs || (keepArgs = body !== "\"\"");
		if (keepArgs && isBodyMethod) args.push(body);
		args.push(repr$16(request.urls[0].urlWithoutQueryList));
		args = args.reverse();
		let s = "response = HTTPoison." + methodStr.toLowerCase() + "!(";
		if (args.length === 1) s += args[0];
		else {
			s += "\n";
			s += "  " + args.join(",\n  ");
			s += "\n";
		}
		return s + ")\n";
	}
	return `request = %HTTPoison.Request{
  method: :${method.toLowerCase().toString()},
  url: ${repr$16(request.urls[0].urlWithoutQueryList)},
  body: ${body},
  headers: ${headers},
  options: ${optionsWithoutParams},
  params: ${params}
}

response = HTTPoison.request(request)
`;
}
function _toElixir(requests, warnings = []) {
	return requests.map((r) => requestToElixir(r, warnings)).join("\n");
}
function toElixirWarn(curlCommand, warnings = []) {
	return [_toElixir(parse$1(curlCommand, supportedArgs$36, warnings), warnings), warnings];
}
function toElixir(curlCommand) {
	return toElixirWarn(curlCommand)[0];
}
// node_modules/lossless-json/lib/esm/utils.js
/**
* Test whether a string contains an integer number
*/
function isInteger(value) {
	return INTEGER_REGEX.test(value);
}
var INTEGER_REGEX = /^-?[0-9]+$/;
/**
* Test whether a string contains a number
* http://stackoverflow.com/questions/13340717/json-numbers-regular-expression
*/
function isNumber(value) {
	return NUMBER_REGEX.test(value);
}
var NUMBER_REGEX = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;
/**
* Test whether a string can be safely represented with a number
* without information loss.
*
* When approx is true, floating point numbers that lose a few digits but
* are still approximately equal in value are considered safe too.
* Integer numbers must still be exactly equal.
*/
function isSafeNumber(value, config) {
	if (isInteger(value)) return Number.isSafeInteger(Number.parseInt(value, 10));
	const num = Number.parseFloat(value);
	if (Number.isInteger(num) && !Number.isSafeInteger(num)) return false;
	const parsed = String(num);
	if (value === parsed) return true;
	const valueDigits = extractSignificantDigits(value);
	const parsedDigits = extractSignificantDigits(parsed);
	if (valueDigits === parsedDigits) return true;
	if (config?.approx === true) {
		const requiredDigits = 14;
		if (parsedDigits.length >= requiredDigits && valueDigits.startsWith(parsedDigits.substring(0, requiredDigits))) return true;
	}
	return false;
}
var UnsafeNumberReason = /*#__PURE__*/ function(UnsafeNumberReason) {
	UnsafeNumberReason["underflow"] = "underflow";
	UnsafeNumberReason["overflow"] = "overflow";
	UnsafeNumberReason["truncate_integer"] = "truncate_integer";
	UnsafeNumberReason["truncate_float"] = "truncate_float";
	return UnsafeNumberReason;
}({});
/**
* When the provided value is an unsafe number, describe what the reason is:
* overflow, underflow, truncate_integer, or truncate_float.
* Returns undefined when the value is safe.
*/
function getUnsafeNumberReason(value) {
	if (isSafeNumber(value, { approx: false })) return;
	if (isInteger(value)) return UnsafeNumberReason.truncate_integer;
	const num = Number.parseFloat(value);
	if (!Number.isFinite(num)) return UnsafeNumberReason.overflow;
	if (num === 0) return UnsafeNumberReason.underflow;
	return UnsafeNumberReason.truncate_float;
}
/**
* Get the significant digits of a number.
*
* For example:
*   '2.34' returns '234'
*   '-77' returns '77'
*   '0.003400' returns '34'
*   '120.5e+30' returns '1205'
**/
function extractSignificantDigits(value) {
	const { start, end } = getSignificantDigitRange(value);
	const digits = value.substring(start, end);
	const dot = digits.indexOf(".");
	if (dot === -1) return digits;
	return digits.substring(0, dot) + digits.substring(dot + 1);
}
/**
* Returns the range (start to end) of the significant digits of a value.
* Note that this range _may_ contain the decimal dot.
*
* For example:
*
*     getSignificantDigitRange('0.0325900') // { start: 3, end: 7 }
*     getSignificantDigitRange('2.0300')    // { start: 0, end: 3 }
*     getSignificantDigitRange('0.0')       // { start: 3, end: 3 }
*
*/
function getSignificantDigitRange(value) {
	let start = 0;
	if (value[0] === "-") start++;
	while (value[start] === "0" || value[start] === ".") start++;
	let end = value.lastIndexOf("e");
	if (end === -1) end = value.lastIndexOf("E");
	if (end === -1) end = value.length;
	while ((value[end - 1] === "0" || value[end - 1] === ".") && end > start) end--;
	return {
		start,
		end
	};
}
// node_modules/lossless-json/lib/esm/LosslessNumber.js
var losslessNumberMarker = Symbol.for("lossless-json.LosslessNumber");
/**
* A lossless number. Stores its numeric value as string
*/
var LosslessNumber = class {
	value;
	/**
	* @deprecated Use the isLosslessNumber(value) function instead.
	*
	* Ordinary objects may also have an isLosslessNumber property, so this
	* field cannot reliably identify lossless numbers.
	*/
	isLosslessNumber = true;
	get [losslessNumberMarker]() {
		return true;
	}
	constructor(value) {
		if (!isNumber(value)) throw new Error(`Invalid number (value: "${value}")`);
		this.value = value;
	}
	/**
	* Get the value of the LosslessNumber as number or bigint.
	*
	* - a number is returned for safe numbers and decimal values that only lose some insignificant digits
	* - a bigint is returned for big integer numbers
	* - an Error is thrown for values that will overflow or underflow
	*
	* Note that you can implement your own strategy for conversion by just getting the value as string
	* via .toString(), and using util functions like isInteger, isSafeNumber, getUnsafeNumberReason,
	* and toSafeNumberOrThrow to convert it to a numeric value.
	*/
	valueOf() {
		const unsafeReason = getUnsafeNumberReason(this.value);
		if (unsafeReason === void 0 || unsafeReason === UnsafeNumberReason.truncate_float) return Number.parseFloat(this.value);
		if (isInteger(this.value)) return BigInt(this.value);
		throw new Error(`Cannot safely convert to number: the value '${this.value}' would ${unsafeReason} and become ${Number.parseFloat(this.value)}`);
	}
	/**
	* Get the value of the LosslessNumber as string.
	*/
	toString() {
		return this.value;
	}
};
/**
* Test whether a value is a LosslessNumber
*/
function isLosslessNumber(value) {
	return value !== null && typeof value === "object" && value[losslessNumberMarker] === true;
}
// node_modules/lossless-json/lib/esm/numberParsers.js
function parseLosslessNumber(value) {
	return new LosslessNumber(value);
}
// node_modules/lossless-json/lib/esm/revive.js
/**
* Revive a json object.
* Applies the reviver function recursively on all values in the JSON object.
* @param json   A JSON Object, Array, or value
* @param reviver
*              A reviver function invoked with arguments `key` and `value`,
*              which must return a replacement value. The function context
*              (`this`) is the Object or Array that contains the currently
*              handled value.
*/
function revive(json, reviver) {
	return reviveValue({ "": json }, "", json, reviver);
}
/**
* Revive a value
*/
function reviveValue(context, key, value, reviver) {
	if (Array.isArray(value)) return reviver.call(context, key, reviveArray(value, reviver));
	if (value && typeof value === "object" && !isLosslessNumber(value)) return reviver.call(context, key, reviveObject(value, reviver));
	return reviver.call(context, key, value);
}
/**
* Revive the properties of an object
*/
function reviveObject(object, reviver) {
	for (const key of Object.keys(object)) {
		const value = reviveValue(object, key, object[key], reviver);
		if (value !== void 0) object[key] = value;
		else delete object[key];
	}
	return object;
}
/**
* Revive the properties of an Array
*/
function reviveArray(array, reviver) {
	for (let i = 0; i < array.length; i++) {
		const value = reviveValue(array, String(i), array[i], reviver);
		if (value === void 0) delete array[i];
		else array[i] = value;
	}
	return array;
}
// node_modules/lossless-json/lib/esm/parse.js
/**
* The LosslessJSON.parse() method parses a string as JSON, optionally transforming
* the value produced by parsing.
*
* The parser is based on the parser of Tan Li Hou shared in
* https://lihautan.com/json-parser-with-javascript/
*
* @param text
* The string to parse as JSON. See the JSON object for a description of JSON syntax.
*
* @param [reviver]
* If a function, prescribes how the value originally produced by parsing is
* transformed, before being returned.
*
* @param [options=ParseOptions | NumberParserArgument]
* Pass a custom number parser. Input is a string, and the output can be unknown
* numeric value: number, bigint, LosslessNumber, or a custom BigNumber library.
*
* @returns Returns the Object corresponding to the given JSON text.
*
* @throws Throws a SyntaxError exception if the string to parse is not valid JSON.
*/
function parse(text, reviver, options) {
	const optionsObj = typeof options === "function" ? { parseNumber: options } : options;
	const parseNumber = optionsObj?.parseNumber ?? parseLosslessNumber;
	const onDuplicateKey = optionsObj?.onDuplicateKey ?? throwDuplicateKey;
	let i = 0;
	const value = parseValue();
	expectValue(value);
	expectEndOfInput();
	return reviver ? revive(value, reviver) : value;
	function parseObject() {
		if (text.charCodeAt(i) === codeOpeningBrace) {
			i++;
			skipWhitespace();
			const object = {};
			let initial = true;
			while (i < text.length && text.charCodeAt(i) !== codeClosingBrace) {
				if (!initial) {
					eatComma();
					skipWhitespace();
				} else initial = false;
				const start = i;
				const key = parseString();
				if (key === void 0) {
					throwObjectKeyExpected();
					return;
				}
				skipWhitespace();
				eatColon();
				const value = parseValue();
				if (value === void 0) {
					throwObjectValueExpected();
					return;
				}
				if (Object.prototype.hasOwnProperty.call(object, key) && !isDeepEqual(value, object[key])) {
					const returnedValue = onDuplicateKey({
						key,
						position: start + 1,
						oldValue: object[key],
						newValue: value
					});
					if (returnedValue !== void 0) setObjectKey(object, key, returnedValue);
				} else setObjectKey(object, key, value);
			}
			if (text.charCodeAt(i) !== codeClosingBrace) throwObjectKeyOrEndExpected();
			i++;
			return object;
		}
	}
	function parseArray() {
		if (text.charCodeAt(i) === codeOpeningBracket) {
			i++;
			skipWhitespace();
			const array = [];
			let initial = true;
			while (i < text.length && text.charCodeAt(i) !== codeClosingBracket) {
				if (!initial) eatComma();
				else initial = false;
				const value = parseValue();
				expectArrayItem(value);
				array.push(value);
			}
			if (text.charCodeAt(i) !== codeClosingBracket) throwArrayItemOrEndExpected();
			i++;
			return array;
		}
	}
	function parseValue() {
		skipWhitespace();
		const value = parseString() ?? parseNumeric() ?? parseObject() ?? parseArray() ?? parseKeyword("true", true) ?? parseKeyword("false", false) ?? parseKeyword("null", null);
		skipWhitespace();
		return value;
	}
	function parseKeyword(name, value) {
		if (text.slice(i, i + name.length) === name) {
			i += name.length;
			return value;
		}
	}
	function skipWhitespace() {
		while (isWhitespace(text.charCodeAt(i))) i++;
	}
	function parseString() {
		if (text.charCodeAt(i) === codeDoubleQuote) {
			i++;
			let result = "";
			while (i < text.length && text.charCodeAt(i) !== codeDoubleQuote) {
				if (text.charCodeAt(i) === codeBackslash) {
					const char = text[i + 1];
					const escapeChar = escapeCharacters[char];
					if (escapeChar !== void 0) {
						result += escapeChar;
						i++;
					} else if (char === "u") {
						if (isHex(text.charCodeAt(i + 2)) && isHex(text.charCodeAt(i + 3)) && isHex(text.charCodeAt(i + 4)) && isHex(text.charCodeAt(i + 5))) {
							result += String.fromCharCode(Number.parseInt(text.slice(i + 2, i + 6), 16));
							i += 5;
						} else throwInvalidUnicodeCharacter(i);
					} else throwInvalidEscapeCharacter(i);
				} else if (isValidStringCharacter(text.charCodeAt(i))) result += text[i];
				else throwInvalidCharacter(text[i]);
				i++;
			}
			expectEndOfString();
			i++;
			return result;
		}
	}
	function parseNumeric() {
		const start = i;
		if (text.charCodeAt(i) === codeMinus) {
			i++;
			expectDigit(start);
		}
		if (text.charCodeAt(i) === codeZero) i++;
		else if (isNonZeroDigit(text.charCodeAt(i))) {
			i++;
			while (isDigit(text.charCodeAt(i))) i++;
		} else return;
		if (text.charCodeAt(i) === codeDot) {
			i++;
			expectDigit(start);
			while (isDigit(text.charCodeAt(i))) i++;
		}
		if (text.charCodeAt(i) === 101 || text.charCodeAt(i) === 69) {
			i++;
			if (text.charCodeAt(i) === codeMinus || text.charCodeAt(i) === codePlus) i++;
			expectDigit(start);
			while (isDigit(text.charCodeAt(i))) i++;
		}
		if (i > start) return parseNumber(text.slice(start, i));
	}
	function eatComma() {
		if (text.charCodeAt(i) !== codeComma) throw new SyntaxError(`Comma ',' expected after value ${gotAt()}`);
		i++;
	}
	function eatColon() {
		if (text.charCodeAt(i) !== codeColon) throw new SyntaxError(`Colon ':' expected after property name ${gotAt()}`);
		i++;
	}
	function expectValue(value) {
		if (value === void 0) throw new SyntaxError(`JSON value expected ${gotAt()}`);
	}
	function expectArrayItem(value) {
		if (value === void 0) throw new SyntaxError(`Array item expected ${gotAt()}`);
	}
	function expectEndOfInput() {
		if (i < text.length) throw new SyntaxError(`Expected end of input ${gotAt()}`);
	}
	function expectDigit(start) {
		if (!isDigit(text.charCodeAt(i))) {
			const numSoFar = text.slice(start, i);
			throw new SyntaxError(`Invalid number '${numSoFar}', expecting a digit ${gotAt()}`);
		}
	}
	function expectEndOfString() {
		if (text.charCodeAt(i) !== codeDoubleQuote) throw new SyntaxError(`End of string '"' expected ${gotAt()}`);
	}
	function throwObjectKeyExpected() {
		throw new SyntaxError(`Quoted object key expected ${gotAt()}`);
	}
	function throwDuplicateKey({ key, position }) {
		throw new SyntaxError(`Duplicate key '${key}' encountered at position ${position}`);
	}
	function throwObjectKeyOrEndExpected() {
		throw new SyntaxError(`Quoted object key or end of object '}' expected ${gotAt()}`);
	}
	function throwArrayItemOrEndExpected() {
		throw new SyntaxError(`Array item or end of array ']' expected ${gotAt()}`);
	}
	function throwInvalidCharacter(char) {
		throw new SyntaxError(`Invalid character '${char}' ${pos()}`);
	}
	function throwInvalidEscapeCharacter(start) {
		const chars = text.slice(start, start + 2);
		throw new SyntaxError(`Invalid escape character '${chars}' ${pos()}`);
	}
	function throwObjectValueExpected() {
		throw new SyntaxError(`Object value expected after ':' ${pos()}`);
	}
	function throwInvalidUnicodeCharacter(start) {
		const chars = text.slice(start, start + 6);
		throw new SyntaxError(`Invalid unicode character '${chars}' ${pos()}`);
	}
	function pos() {
		return `at position ${i}`;
	}
	function got() {
		return i < text.length ? `but got '${text[i]}'` : "but reached end of input";
	}
	function gotAt() {
		return `${got()} ${pos()}`;
	}
}
function setObjectKey(object, key, value) {
	if (key === "__proto__") Object.defineProperty(object, key, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
	else object[key] = value;
}
function isWhitespace(code) {
	return code === codeSpace || code === codeNewline || code === codeTab || code === codeReturn;
}
function isHex(code) {
	return code >= codeZero && code <= codeNine || code >= 65 && code <= 70 || code >= 97 && code <= 102;
}
function isDigit(code) {
	return code >= codeZero && code <= codeNine;
}
function isNonZeroDigit(code) {
	return code >= codeOne && code <= codeNine;
}
function isValidStringCharacter(code) {
	return code >= 32 && code <= 1114111;
}
function isDeepEqual(a, b) {
	if (a === b) return true;
	if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((item, index) => isDeepEqual(item, b[index]));
	if (isObject(a) && isObject(b)) return [.../* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])].every((key) => isDeepEqual(a[key], b[key]));
	return false;
}
function isObject(value) {
	return typeof value === "object" && value !== null;
}
var escapeCharacters = {
	"\"": "\"",
	"\\": "\\",
	"/": "/",
	b: "\b",
	f: "\f",
	n: "\n",
	r: "\r",
	t: "	"
};
var codeBackslash = 92;
var codeOpeningBrace = 123;
var codeClosingBrace = 125;
var codeOpeningBracket = 91;
var codeClosingBracket = 93;
var codeSpace = 32;
var codeNewline = 10;
var codeTab = 9;
var codeReturn = 13;
var codeDoubleQuote = 34;
var codePlus = 43;
var codeMinus = 45;
var codeZero = 48;
var codeOne = 49;
var codeNine = 57;
var codeComma = 44;
var codeDot = 46;
var codeColon = 58;
var codeUppercaseA = 65;
var codeLowercaseA = 97;
var codeUppercaseE = 69;
var codeLowercaseE = 101;
var codeUppercaseF = 70;
var codeLowercaseF = 102;
// node_modules/lossless-json/lib/esm/stringify.js
/**
* The LosslessJSON.stringify() method converts a JavaScript value to a JSON string,
* optionally replacing values if a replacer function is specified, or
* optionally including only the specified properties if a replacer array is specified.
*
* @param value
* The value to convert to a JSON string.
*
* @param [replacer]
* A function that alters the behavior of the stringification process,
* or an array of String and Number objects that serve as a whitelist for
* selecting the properties of the value object to be included in the JSON string.
* If this value is null or not provided, all properties of the object are
* included in the resulting JSON string.
*
* @param [space]
* A String or Number object that's used to insert white space into the output
* JSON string for readability purposes. If this is a Number, it indicates the
* number of space characters to use as white space; this number is capped at 10
* if it's larger than that. Values less than 1 indicate that no space should be
* used. If this is a String, the string (or the first 10 characters of the string,
* if it's longer than that) is used as white space. If this parameter is not
* provided (or is null), no white space is used.
*
* @param [numberStringifiers]
* An optional list with additional number stringifiers, for example to serialize
* a BigNumber. The output of the function must be valid stringified JSON.
* When `undefined` is returned, the property will be deleted from the object.
* The difference with using a `replacer` is that the output of a `replacer`
* must be JSON and will be stringified afterwards, whereas the output of the
* `numberStringifiers` is already stringified JSON.
*
* @returns Returns the string representation of the JSON object.
*/
function stringify(value, replacer, space, numberStringifiers) {
	const resolvedSpace = resolveSpace(space);
	return stringifyValue(typeof replacer === "function" ? replacer.call({ "": value }, "", value) : value, "");
	/**
	* Stringify a value
	*/
	function stringifyValue(value, indent) {
		if (Array.isArray(numberStringifiers)) {
			const stringifier = numberStringifiers.find((item) => item.test(value));
			if (stringifier) {
				const str = stringifier.stringify(value);
				if (typeof str !== "string" || !isNumber(str)) throw new Error(`Invalid JSON number: output of a number stringifier must be a string containing a JSON number (output: ${str})`);
				return str;
			}
		}
		if (typeof value === "string") return JSON.stringify(value);
		if (typeof value === "number") return Number.isFinite(value) ? String(value) : "null";
		if (typeof value === "boolean") return value ? "true" : "false";
		if (value === null) return "null";
		if (value instanceof Date || value instanceof Boolean || value instanceof Number || value instanceof String) return JSON.stringify(value);
		if (isLosslessNumber(value)) return value.toString();
		if (typeof value === "bigint") return value.toString();
		if (Array.isArray(value)) return stringifyArray(value, indent);
		if (value && typeof value === "object") return stringifyObject(value, indent);
	}
	/**
	* Stringify an array
	*/
	function stringifyArray(array, indent) {
		if (array.length === 0) return "[]";
		const childIndent = resolvedSpace ? indent + resolvedSpace : void 0;
		let str = resolvedSpace ? "[\n" : "[";
		for (let i = 0; i < array.length; i++) {
			const item = typeof replacer === "function" ? replacer.call(array, String(i), array[i]) : array[i];
			if (resolvedSpace) str += childIndent;
			if (typeof item !== "undefined" && typeof item !== "function") {
				const serialized = stringifyValue(item, childIndent);
				str += serialized === void 0 ? "null" : serialized;
			} else str += "null";
			if (i < array.length - 1) str += resolvedSpace ? ",\n" : ",";
		}
		str += resolvedSpace ? `\n${indent}]` : "]";
		return str;
	}
	/**
	* Stringify an object
	*/
	function stringifyObject(object, indent) {
		if (typeof object.toJSON === "function") return stringifyValue(object.toJSON(), indent);
		const keys = Array.isArray(replacer) ? [...new Set(replacer.map(String))] : Object.keys(object);
		if (keys.length === 0) return "{}";
		const childIndent = resolvedSpace ? indent + resolvedSpace : void 0;
		let first = true;
		let str = resolvedSpace ? "{\n" : "{";
		for (const key of keys) {
			const value = typeof replacer === "function" ? replacer.call(object, key, object[key]) : object[key];
			if (includeProperty(key, value)) {
				const serialized = stringifyValue(value, childIndent);
				if (serialized === void 0) continue;
				if (first) first = false;
				else str += resolvedSpace ? ",\n" : ",";
				const keyStr = JSON.stringify(key);
				str += resolvedSpace ? `${childIndent + keyStr}: ` : `${keyStr}:`;
				str += serialized;
			}
		}
		str += resolvedSpace ? `\n${indent}}` : "}";
		return str;
	}
	/**
	* Test whether to include a property in a stringified object or not.
	*/
	function includeProperty(_key, value) {
		return typeof value !== "undefined" && typeof value !== "function" && typeof value !== "symbol";
	}
}
/**
* The number of spaces or characters a space is capped to, like JSON.stringify does
*/
var MAX_SPACE_LENGTH = 10;
/**
* Resolve a JSON stringify space:
* replace a number with a string containing that number of spaces
*/
function resolveSpace(space) {
	if (typeof space === "number") {
		const count = Math.min(Math.trunc(space), MAX_SPACE_LENGTH);
		return count >= 1 ? " ".repeat(count) : void 0;
	}
	if (typeof space === "string" && space !== "") return space.slice(0, MAX_SPACE_LENGTH);
}
// node_modules/curlconverter/dist/src/generators/python/python.js
var supportedArgs$35 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"compressed",
	"digest",
	"no-digest",
	"aws-sigv4",
	"negotiate",
	"no-negotiate",
	"delegation",
	"ntlm",
	"no-ntlm",
	"ntlm-wb",
	"no-ntlm-wb",
	"http1.1",
	"http2",
	"http2-prior-knowledge",
	"http3",
	"http3-only",
	"cookie-jar",
	"cert",
	"cacert",
	"key",
	"capath",
	"form",
	"form-string",
	"location",
	"no-location",
	"location-trusted",
	"no-location-trusted",
	"max-redirs",
	"max-time",
	"connect-timeout",
	"insecure",
	"no-insecure",
	"output",
	"upload-file",
	"next",
	"proxy",
	"proxy-user"
]);
var regexSingleEscape$2 = /'|\\|\p{C}|[^ \P{Z}]/gu;
var regexDoubleEscape$4 = /"|\\|\p{C}|[^ \P{Z}]/gu;
function reprStr$14(s, quote) {
	if (quote === void 0) {
		quote = "'";
		if (s.includes("'") && !s.includes("\"")) quote = "\"";
	}
	const regex = quote === "'" ? regexSingleEscape$2 : regexDoubleEscape$4;
	return quote + s.replace(regex, (c) => {
		switch (c) {
			case "\x07": return "\\a";
			case "\b": return "\\b";
			case "\f": return "\\f";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\v": return "\\v";
			case "\\": return "\\\\";
			case "'": return "\\'";
			case "\"": return "\\\"";
		}
		const hex = c.codePointAt(0).toString(16);
		if (hex.length <= 2) return "\\x" + hex.padStart(2, "0");
		if (hex.length <= 4) return "\\u" + hex.padStart(4, "0");
		return "\\U" + hex.padStart(8, "0");
	}) + quote;
}
function reprStrBinary(s) {
	const sEsc = reprStr$14(s);
	if (/^[\x00-\x7f]*$/.test(s)) return "b" + sEsc;
	return sEsc + ".encode()";
}
function repr$15(word, osVars, imports, binary = false, errorOk = false) {
	const reprFn = binary ? reprStrBinary : reprStr$14;
	const reprs = [];
	for (const t of word.tokens) if (typeof t === "string") reprs.push(reprFn(t));
	else if (t.type === "variable") {
		let getEnvCall = (binary ? "os.getenvb" : "os.getenv") + "(" + reprFn(t.value);
		if (!errorOk || word.tokens.length > 1) getEnvCall += ", " + reprFn("");
		getEnvCall += ")";
		reprs.push(getEnvCall);
		imports.add("os");
	} else if (t.type === "command") {
		let subprocessCall = "subprocess.run(" + reprStr$14(t.value) + ", shell=True, capture_output=True";
		if (!binary) subprocessCall += ", text=True";
		subprocessCall += ").stdout";
		let i = 1;
		let pyVar = "command" + i;
		while (pyVar in osVars && osVars[pyVar] !== subprocessCall) {
			i++;
			pyVar = "command" + i;
			if (i > Number.MAX_SAFE_INTEGER) throw new CCError("lol");
		}
		osVars[pyVar] = subprocessCall;
		reprs.push(pyVar);
		imports.add("subprocess");
	}
	return reprs.join(" + ");
}
function reprb(word, osVars, imports) {
	return repr$15(word, osVars, imports, true);
}
function asFloat(word, osVars, imports) {
	if (word.isString()) return word.toString();
	return "float(" + repr$15(word, osVars, imports, false, true) + ")";
}
function asInt(word, osVars, imports) {
	if (word.isString()) return word.toString();
	return "int(" + repr$15(word, osVars, imports, false, true) + ")";
}
var pythonJsonEscape = /"|\\|[^\x20-\x7E]/g;
function jsonRepr(s) {
	return "\"" + s.replace(pythonJsonEscape, (c) => {
		switch (c) {
			case "\b": return "\\b";
			case "	": return "\\t";
			case "\n": return "\\n";
			case "\f": return "\\f";
			case "\r": return "\\r";
			case "\\": return "\\\\";
			case "\"": return "\\\"";
		}
		return "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0");
	}) + "\"";
}
function ensure_minimum_exponent_length(n) {
	const [mantissa, exponent] = n.split("e");
	const exponentSign = exponent[0];
	const exponentValue = exponent.slice(1);
	if (exponentValue.length === 1) return mantissa + "e" + exponentSign + "0" + exponentValue;
	return n;
}
function floatAsPython(value) {
	let asJsStr = value.toString();
	if (asJsStr.includes("e")) asJsStr = ensure_minimum_exponent_length(asJsStr);
	else {
		if (isInteger(asJsStr)) asJsStr += ".0";
		const significantDigits = asJsStr.replace(/^-/, "").replace(".", "").replace(/^0+/, "");
		const asExponential = ensure_minimum_exponent_length(value.toExponential());
		if (significantDigits.length > 17 || asExponential.length < asJsStr.length && asJsStr.split(".")[1].length > 4) asJsStr = asExponential;
	}
	return asJsStr;
}
function jsonDumps(obj) {
	if (isLosslessNumber(obj)) {
		const numAsStr = stringify(obj);
		if (isInteger(numAsStr)) return numAsStr;
		if (!isSafeNumber(numAsStr)) throw new CCError("float unrepresentable in Python: " + numAsStr);
		return floatAsPython(obj.valueOf());
	}
	switch (typeof obj) {
		case "string": return jsonRepr(obj);
		case "number":
			if (!isFinite(obj)) throw new CCError("found Infitiny in JSON");
			return obj.toString();
		case "boolean": return obj.toString();
		case "object":
			if (obj === null) return "null";
			if (Array.isArray(obj)) return "[" + obj.map(jsonDumps).join(", ") + "]";
			return "{" + Object.entries(obj).map((e) => jsonRepr(e[0]) + ": " + jsonDumps(e[1])).join(", ") + "}";
		default: throw new CCError("unexpected object type that shouldn't appear in JSON: " + typeof obj);
	}
}
function objToPython(obj, indent = 0) {
	if (isLosslessNumber(obj)) {
		const numAsStr = stringify(obj);
		if (!isInteger(numAsStr) && !isSafeNumber(numAsStr)) throw new CCError("float unrepresentable in Python: " + numAsStr);
		return numAsStr;
	}
	switch (typeof obj) {
		case "string": return reprStr$14(obj);
		case "number": return obj.toString();
		case "boolean": return obj ? "True" : "False";
		case "object":
			if (obj === null) return "None";
			if (Array.isArray(obj)) {
				if (obj.length === 0) return "[]";
				let s = "[\n";
				for (const item of obj) s += " ".repeat(indent + 4) + objToPython(item, indent + 4) + ",\n";
				s += " ".repeat(indent) + "]";
				return s;
			}
			if (Object.keys(obj).length === 0) return "{}";
			{
				let s = "{\n";
				for (const [k, v] of Object.entries(obj)) s += " ".repeat(indent + 4) + reprStr$14(k) + ": " + objToPython(v, indent + 4) + ",\n";
				s += " ".repeat(indent) + "}";
				return s;
			}
		default: throw new CCError("unexpected object type that shouldn't appear in JSON: " + typeof obj);
	}
}
function formatHeaders(headers, commentedOutHeaders, osVars, imports) {
	let headerDict = "headers = {\n";
	for (const [headerName, headerValue] of headers) {
		if (headerValue === null) continue;
		let lineStart;
		const headerNameLower = headerName.toLowerCase().toString();
		if (has(commentedOutHeaders, headerNameLower)) {
			if (commentedOutHeaders[headerNameLower]) headerDict += "    # " + commentedOutHeaders[headerNameLower] + "\n";
			lineStart = "    # ";
		} else lineStart = "    ";
		headerDict += lineStart + repr$15(headerName, osVars, imports) + ": " + repr$15(headerValue, osVars, imports) + ",\n";
	}
	headerDict += "}\n";
	return headerDict;
}
function decodePercentEncoding(s) {
	let decoded;
	try {
		decoded = wordDecodeURIComponent(s.replace(/\+/g, " "));
	} catch (e) {
		if (e instanceof URIError) return null;
		throw e;
	}
	const roundTripKey = percentEncode(decoded);
	if (!eq(roundTripKey, s) && !eq(roundTripKey.replace(/%20/g, "+"), s)) return null;
	return decoded;
}
function dataEntriesToDict(dataEntries) {
	const asDict = {};
	let prevKey = null;
	for (const [key, val] of dataEntries) {
		if (prevKey === key) asDict[key].push(val);
		else if (!Object.prototype.hasOwnProperty.call(asDict, key)) asDict[key] = [val];
		else return null;
		prevKey = key;
	}
	return asDict;
}
function dataEntriesToPython(dataEntries) {
	if (dataEntries.length === 0) return "''";
	const entriesDict = dataEntriesToDict(dataEntries);
	if (entriesDict !== null) {
		if (Object.keys(entriesDict).length === 0) return "''";
		let s = "{\n";
		for (const [key, vals] of Object.entries(entriesDict)) {
			s += "    " + key + ": ";
			if (vals.length === 0) s += "''";
			else if (vals.length === 1) s += vals[0];
			else {
				s += "[\n";
				for (const val of vals) s += "        " + val + ",\n";
				s += "    ]";
			}
			s += ",\n";
		}
		s += "}";
		return s;
	}
	let s = "[\n";
	for (const entry of dataEntries) {
		const [key, val] = entry;
		s += "    (" + key + ", " + val + "),\n";
	}
	s += "]";
	return s;
}
function formatDataAsEntries(dataArray, osVars, imports, variableName = "data") {
	for (const d of dataArray) if (!(d instanceof Word) && d.filetype !== "urlencode") return null;
	const dataEntries = [];
	let percentWarn = new Word();
	for (const [i, d] of dataArray.entries()) {
		if (d instanceof Word) {
			let newEntries = d.split("&");
			const prevEntry = i > 0 ? dataEntries[dataEntries.length - 1] : null;
			if (prevEntry !== null) {
				const [first, ...rest] = newEntries;
				if (first.includes("=") && prevEntry[1] === null) {
					const [key, val] = first.split("=", 2);
					const decodedKey = decodePercentEncoding(key);
					if (decodedKey === null) return null;
					const decodedVal = decodePercentEncoding(val);
					if (decodedVal === null) return null;
					if (key.toBool()) prevEntry[0] += " + " + repr$15(decodedKey, osVars, imports);
					prevEntry[1] = repr$15(decodedVal, osVars, imports);
					if (!percentWarn.toBool()) {
						if (key.includes("%20")) percentWarn = key;
						if (val.includes("%20")) percentWarn = val;
					}
				} else if (!first.includes("=") && prevEntry[1] !== null) {
					if (first.toBool()) {
						const decodedVal = decodePercentEncoding(first);
						if (decodedVal === null) return null;
						prevEntry[1] += " + " + repr$15(decodedVal, osVars, imports);
						if (!percentWarn.toBool() && first.includes("%20")) percentWarn = first;
					}
				} else return null;
				newEntries = rest;
			}
			for (const [j, entry] of newEntries.entries()) {
				if (entry.isEmpty() && j === newEntries.length - 1 && i !== dataArray.length - 1) continue;
				if (!entry.includes("=")) return null;
				const [key, val] = entry.split("=", 2);
				const decodedKey = decodePercentEncoding(key);
				if (decodedKey === null) return null;
				const decodedVal = decodePercentEncoding(val);
				if (decodedVal === null) return null;
				dataEntries.push([repr$15(decodedKey, osVars, imports), repr$15(decodedVal, osVars, imports)]);
				if (!percentWarn.toBool()) {
					if (key.includes("%20")) percentWarn = key;
					if (val.includes("%20")) percentWarn = val;
				}
			}
			continue;
		}
		const readFile = eq(d.filename, "-") ? "sys.stdin.read()" : "open(" + repr$15(d.filename, osVars, imports, false, true) + ").read()";
		if (!d.name) dataEntries.push([readFile, null]);
		else {
			if (!eq(d.name, percentEncode(d.name))) return null;
			dataEntries.push([repr$15(d.name, osVars, imports), readFile]);
		}
	}
	if (dataEntries.some((e) => e[1] === null)) return null;
	return [variableName + " = " + dataEntriesToPython(dataEntries) + "\n", percentWarn.toString()];
}
function formatDataAsStr(dataArray, imports, osVars, variableName = "data") {
	const binary = dataArray.some((d) => !(d instanceof Word) && d.filetype === "binary");
	const reprFunc = binary ? reprb : repr$15;
	const prefix = binary ? "b" : "";
	const mode = binary ? ", 'rb'" : "";
	let encode = false;
	let encodeOnSeparateLine = false;
	const lines = [];
	let extra = new Word();
	let i, d;
	for ([i, d] of dataArray.entries()) {
		const op = i === 0 ? "=" : "+=";
		let line = variableName + " " + op + " ";
		if (i < dataArray.length - 1 && d instanceof Word && d.endsWith("&")) {
			extra = new Word("&");
			d = d.slice(0, -1);
		}
		if (d instanceof Word) {
			if (d.length) {
				line += reprFunc(d, osVars, imports);
				lines.push(line);
				encode || (encode = d.test(/[^\x00-\x7F]/));
			}
			continue;
		}
		const { filetype, name, filename } = d;
		if (filetype === "urlencode" && name) {
			line += reprFunc(extra.add(name).append("="), osVars, imports) + " + ";
			encodeOnSeparateLine = true;
		} else if (extra.toBool()) {
			line += reprFunc(extra, osVars, imports) + " + ";
			encodeOnSeparateLine = true;
		}
		if (extra.toBool()) encodeOnSeparateLine = true;
		let readFile = "";
		if (eq(filename, "-")) {
			readFile += binary ? "sys.stdin.buffer" : "sys.stdin";
			imports.add("sys");
		} else {
			line = "with open(" + repr$15(filename, osVars, imports, false, true) + mode + ") as f:\n    " + line;
			readFile += "f";
		}
		readFile += ".read()";
		if (![
			"binary",
			"json",
			"urlencode"
		].includes(filetype)) readFile += `.replace(${prefix}'\\n', ${prefix}'').replace(${prefix}'\\r', ${prefix}'')`;
		if (filetype === "urlencode") {
			readFile = "quote_plus(" + readFile + ")";
			if (binary) readFile += ".encode()";
			imports.add("urllib.parse.quote_plus");
		} else encode = true;
		line += readFile;
		lines.push(line);
		extra = new Word();
	}
	if (binary) encode = false;
	else if (encode && lines.length === 1 && !encodeOnSeparateLine) {
		lines[lines.length - 1] += ".encode()";
		encode = false;
	}
	return [lines.join("\n") + "\n", encode];
}
function formatDataAsJson(d, imports, osVars) {
	if (d instanceof Word) {
		if (!d.isString()) return [null, false];
		let dataAsJson;
		try {
			dataAsJson = parse(d.toString());
		} catch (_a) {
			try {
				dataAsJson = JSON.parse(d.toString());
			} catch (_b) {
				return [null, false];
			}
		}
		try {
			const jsonDataString = "json_data = " + objToPython(dataAsJson) + "\n";
			let jsonRoundtrips = false;
			try {
				jsonRoundtrips = jsonDumps(dataAsJson) === d.tokens[0];
			} catch (_c) {}
			return [jsonDataString, jsonRoundtrips];
		} catch (_d) {}
	} else if (d.filetype === "json") {
		let jsonDataString = "";
		jsonDataString += "with open(" + repr$15(d.filename, osVars, imports, false, true) + ") as f:\n";
		jsonDataString += "    json_data = json.load(f)\n";
		imports.add("json");
		return [jsonDataString, false];
	}
	return [null, false];
}
function getDataString$10(request, osVars, warnings) {
	const imports = /* @__PURE__ */ new Set();
	if (!request.data || !request.dataArray) return [
		null,
		false,
		null,
		imports
	];
	const contentType = request.headers.get("content-type");
	let dataAsJson = null;
	let jsonRoundtrips = false;
	if (request.dataArray.length === 1 && contentType && contentType.split(";")[0].toString().trim() === "application/json") [dataAsJson, jsonRoundtrips] = formatDataAsJson(request.dataArray[0], imports, osVars);
	if (jsonRoundtrips) return [
		null,
		false,
		dataAsJson,
		imports
	];
	const dataAsEntries = formatDataAsEntries(request.dataArray, osVars, imports);
	if (dataAsEntries !== null) {
		const [dataEntries, percentWarn] = dataAsEntries;
		if (eq(request.headers.get("content-type"), "application/x-www-form-urlencoded") && request.headers.length === 1) request.headers.delete("content-type");
		if (percentWarn) warnings.push(["percent-encoded-spaces-in-data", "data contains spaces encoded by curl as \"%20\" which will be sent as \"+\" instead: " + JSON.stringify(percentWarn)]);
		return [
			dataEntries,
			false,
			dataAsJson,
			imports
		];
	}
	const [dataAsString, shouldEncode] = formatDataAsStr(request.dataArray, imports, osVars);
	return [
		dataAsString,
		shouldEncode,
		dataAsJson,
		imports
	];
}
function getFilesString$4(request, osVars, imports) {
	let usesStdin = false;
	if (!request.multipartUploads) return ["", usesStdin];
	const multipartUploads = request.multipartUploads.map((m) => {
		const name = m.name ? repr$15(m.name, osVars, imports) : "None";
		if (!("contentType" in m) && !("headers" in m) && !("encoder" in m)) {
			if ("contentFile" in m && eq(m.contentFile, m.filename) && !eq(m.contentFile, "-")) return [name, "open(" + repr$15(m.contentFile, osVars, imports, false, true) + ", 'rb')"];
			if ("content" in m && "filename" in m && eq(m.name, m.filename)) return [name, repr$15(m.content, osVars, imports)];
		}
		const tuple = ["filename" in m && m.filename ? repr$15(m.filename, osVars, imports) : "None"];
		if ("contentFile" in m) {
			if (eq(m.contentFile, "-")) {
				usesStdin = true;
				tuple.push("sys.stdin.buffer.read())");
			} else tuple.push("open(" + repr$15(m.contentFile, osVars, imports, false, true) + ", 'rb')");
		} else tuple.push(repr$15(m.content, osVars, imports));
		let addedContentType = false;
		if ("contentType" in m && m.contentType) {
			tuple.push(repr$15(m.contentType, osVars, imports));
			addedContentType = true;
		}
		if ("headers" in m && m.headers || "headerFiles" in m && m.headerFiles) {
			if (!addedContentType) tuple.push("None");
			const headerArg = [];
			if (m.headers) {
				let headerDict = "{";
				for (const header of m.headers) {
					const [name, value] = header.split(":", 2);
					headerDict += repr$15(name, osVars, imports) + ": " + repr$15(value.trimStart() || new Word(), osVars, imports) + ", ";
				}
				if (headerDict.endsWith(", ")) headerDict = headerDict.slice(0, -2);
				headerDict += "}";
				headerArg.push(headerDict);
			}
			if (m.headerFiles && m.headerFiles.length) {
				for (const headerFile of m.headerFiles) headerArg.push("read_headerfile(" + repr$15(headerFile, osVars, imports, false, true) + ")");
				imports.add("read_headerfile");
			}
			tuple.push(headerArg.join(" | "));
		}
		return [name, "(" + tuple.join(", ") + ")"];
	});
	const multipartUploadsAsDict = Object.fromEntries(multipartUploads);
	let filesString = "files = ";
	if (Object.keys(multipartUploadsAsDict).length === multipartUploads.length) {
		filesString += "{\n";
		for (const [multipartKey, multipartValue] of multipartUploads) filesString += "    " + multipartKey + ": " + multipartValue + ",\n";
		filesString += "}\n";
	} else {
		filesString += "[\n";
		for (const [multipartKey, multipartValue] of multipartUploads) filesString += "    (" + multipartKey + ", " + multipartValue + "),\n";
		filesString += "]\n";
	}
	return [filesString, usesStdin];
}
function indent$2(s, level) {
	if (level === 0) return s;
	const begin = "    ".repeat(level);
	return s.split("\n").map((l) => l.trim() ? begin + l : l).join("\n");
}
function commentOut$1(s) {
	return s.split("\n").map((l) => l.trim() ? "#" + l : l).join("\n");
}
function uniqueWarn(seenWarnings, warnings, warning) {
	if (!seenWarnings.has(warning[0])) {
		seenWarnings.add(warning[0]);
		warnings.push(warning);
	}
}
function joinArgs(args) {
	let s = "(";
	if (args.join("").length < 100) s += args.join(", ");
	else {
		s += "\n";
		for (const arg of args) s += "    " + arg + ",\n";
	}
	return s + ")";
}
function requestToPython(request, warnings = [], imports, thirdPartyImports) {
	const osVars = {};
	const commentedOutHeaders = {
		"accept-encoding": "",
		"content-length": ""
	};
	if (eq(request.headers.get("te"), "trailers")) commentedOutHeaders.te = "Requests doesn't support trailers";
	let cookieStr;
	let cookieFile = null;
	if (request.cookies) {
		cookieStr = "cookies = {\n";
		for (const [cookieName, cookieValue] of request.cookies) cookieStr += "    " + repr$15(cookieName, osVars, imports) + ": " + repr$15(cookieValue, osVars, imports) + ",\n";
		cookieStr += "}\n";
		commentedOutHeaders.cookie = "";
		if (request.cookieFiles) warnings.push(["cookie-files", "passing both cookies and cookie files with --cookie/-b is not supported"]);
		if (request.cookieJar) warnings.push(["cookie-files", "passing both cookies and --cookie-jar/-c is not supported"]);
	} else if (request.cookieFiles && request.cookieFiles.length || request.cookieJar) {
		imports.add("http.cookiejar.MozillaCookieJar");
		if (request.cookieFiles && request.cookieFiles.length) {
			cookieFile = request.cookieFiles[request.cookieFiles.length - 1];
			if (request.cookieFiles.length > 1) warnings.push(["cookie-files", "multiple cookie files are not supported, using the last one: " + JSON.stringify(cookieFile.toString())]);
			cookieStr = "cookies = MozillaCookieJar(" + repr$15(cookieFile, osVars, imports) + ")\n";
		} else if (request.cookieJar) cookieStr = "cookies = MozillaCookieJar()\n";
	}
	let proxyDict;
	if (request.proxy) {
		let proxy = request.proxy.includes("://") ? request.proxy : request.proxy.prepend("http://");
		if (eq(proxy.split("://")[0].toLowerCase(), "socks")) proxy = proxy.replace("socks", "socks4");
		proxyDict = "proxies = {\n";
		proxyDict += "    'http': " + repr$15(proxy, osVars, imports) + ",\n";
		proxyDict += "    'https': " + repr$15(proxy, osVars, imports) + ",\n";
		proxyDict += "}\n";
	}
	let certStr;
	if (request.cert || request.key) {
		certStr = "cert = ";
		let certPart = "None";
		if (request.cert) {
			const [cert, password] = request.cert;
			certPart = repr$15(cert, osVars, imports);
			if (password) warnings.push(["cert-password", "passing a password to --cert is not supported: " + JSON.stringify(password.toString())]);
		}
		if (request.key) certStr += "(" + certPart + ", " + repr$15(request.key, osVars, imports) + ")";
		else certStr += certPart;
		certStr += "\n";
	}
	let paramsStr;
	let shouldEncodeParams;
	function readsFile(paramArray) {
		return paramArray.some((p) => !(p instanceof Word));
	}
	const paramArray = request.urls.length === 1 ? request.urls[0].queryArray : request.queryArray;
	if (paramArray && (request.urls.length === 1 || request.urls.length > 1 && readsFile(paramArray))) {
		const queryAsEntries = formatDataAsEntries(paramArray, osVars, imports, "params");
		if (queryAsEntries !== null) {
			let percentWarn;
			[paramsStr, percentWarn] = queryAsEntries;
			if (percentWarn) warnings.push(["percent-encoded-spaces-in-query", "URL querystring contains spaces encoded as \"%20\" which will be sent by Requests as \"+\" instead: " + JSON.stringify(percentWarn)]);
		} else if (readsFile(paramArray)) [paramsStr, shouldEncodeParams] = formatDataAsStr(paramArray, imports, osVars, "params");
	}
	const contentType = request.headers.get("content-type");
	let dataString;
	let jsonDataString;
	let filesString;
	let shouldEncode;
	if (request.urls[0].uploadFile && request.urls.length === 1) {
		if (eq(request.urls[0].uploadFile, "-") || eq(request.urls[0].uploadFile, ".")) {
			dataString = "data = sys.stdin.buffer.read()\n";
			imports.add("sys");
		} else {
			dataString = "with open(" + repr$15(request.urls[0].uploadFile, osVars, imports, false, true) + ", 'rb') as f:\n";
			dataString += "    data = f.read()\n";
		}
	} else if (request.multipartUploads) {
		let usesStdin = false;
		[filesString, usesStdin] = getFilesString$4(request, osVars, imports);
		if (usesStdin) imports.add("sys");
		if (filesString && contentType && eq(contentType.trim(), "multipart/form-data") && !contentType.includes("boundary=")) commentedOutHeaders["content-type"] = "requests won't add a boundary if this header is set when you pass files=";
	} else if (request.data && !request.data.isEmpty()) {
		let dataImports;
		[dataString, shouldEncode, jsonDataString, dataImports] = getDataString$10(request, osVars, warnings);
		dataImports.forEach(imports.add, imports);
		if (jsonDataString && !dataString && contentType && eq(contentType.trim(), "application/json")) commentedOutHeaders["content-type"] = "Already added when you pass json=";
	}
	let headerDict;
	if (request.headers.length) headerDict = formatHeaders(request.headers, commentedOutHeaders, osVars, imports);
	let pythonCode = "";
	if (proxyDict) pythonCode += proxyDict + "\n";
	if (cookieStr) pythonCode += cookieStr + "\n";
	if (headerDict) pythonCode += headerDict + "\n";
	if (paramsStr) pythonCode += paramsStr + "\n";
	if (certStr) pythonCode += certStr + "\n";
	if (jsonDataString) pythonCode += jsonDataString + "\n";
	else if (dataString) pythonCode += dataString + "\n";
	else if (filesString) pythonCode += filesString + "\n";
	let followRedirects = request.followRedirects;
	let maxRedirects = void 0;
	if (request.maxRedirects !== void 0) maxRedirects = asInt(request.maxRedirects, osVars, imports);
	if (followRedirects === void 0) followRedirects = true;
	const hasMaxRedirects = followRedirects && maxRedirects && maxRedirects !== "0" && maxRedirects !== "30";
	const seenWarnings = /* @__PURE__ */ new Set();
	const requestLines = [];
	let extraEmptyLine = false;
	for (const [urlObjIndex, urlObj] of request.urls.entries()) {
		const requestsMethods = [
			"GET",
			"HEAD",
			"POST",
			"PATCH",
			"PUT",
			"DELETE",
			"OPTIONS"
		];
		let fn;
		const args = [];
		const methodAsString = urlObj.method.toString();
		if (urlObj.method.isString() && requestsMethods.includes(methodAsString)) fn = methodAsString.toLowerCase();
		else {
			fn = "request";
			args.push(repr$15(urlObj.method, osVars, imports));
			if (urlObj.method.isString() && methodAsString !== methodAsString.toUpperCase()) warnings.push(["method", "Requests will uppercase the HTTP method: " + JSON.stringify(methodAsString)]);
		}
		let urlParamsStr;
		let url = urlObj.url;
		if (request.urls.length === 1) {
			if (paramsStr) url = urlObj.urlWithoutQueryArray;
			else url = urlObj.url;
		} else if (paramsStr) url = urlObj.urlWithOriginalQuery;
		else if (urlObj.queryArray && urlObj.queryArray.length > 0) {
			const urlQueryAsEntries = formatDataAsEntries(urlObj.queryArray, osVars, imports, "params");
			if (urlQueryAsEntries !== null) {
				let percentWarn;
				[urlParamsStr, percentWarn] = urlQueryAsEntries;
				url = urlObj.urlWithoutQueryArray;
				if (percentWarn) warnings.push(["percent-encoded-spaces-in-query", "query contains spaces encoded by curl as \"%20\" which will be sent as \"+\" instead: " + JSON.stringify(percentWarn)]);
			} else if (readsFile(urlObj.queryArray)) {
				[urlParamsStr, shouldEncodeParams] = formatDataAsStr(urlObj.queryArray, imports, osVars, "params");
				url = urlObj.urlWithoutQueryArray;
			}
		}
		args.push(repr$15(url, osVars, imports));
		if (paramsStr || urlParamsStr) args.push("params=params" + (shouldEncodeParams ? ".encode()" : ""));
		if (cookieStr && !request.cookieJar) args.push("cookies=cookies");
		if (headerDict) args.push("headers=headers");
		if (urlObj.uploadFile) {
			if (request.urls.length > 1) args.push("data=file_contents");
			else args.push("data=data");
		} else if (filesString) args.push("files=files");
		else if (request.data && !request.data.isEmpty()) {
			if (jsonDataString) args.push("json=json_data");
			else args.push("data=data" + (shouldEncode ? ".encode()" : ""));
		}
		if (proxyDict) args.push("proxies=proxies");
		if (certStr) args.push("cert=cert");
		const certOrPath = request.cacert || request.capath;
		if (request.insecure) args.push("verify=False");
		else if (certOrPath) args.push("verify=" + repr$15(certOrPath, osVars, imports));
		if (urlObj.auth && !request.headers.has("Authorization")) {
			const [user, password] = urlObj.auth;
			let auth = "(" + repr$15(user, osVars, imports) + ", " + repr$15(password, osVars, imports) + ")";
			switch (request.authType) {
				case "basic": break;
				case "digest":
					thirdPartyImports.add("requests.auth.HTTPDigestAuth");
					auth = "HTTPDigestAuth" + auth;
					break;
				case "ntlm":
				case "ntlm-wb":
					thirdPartyImports.add("requests_ntlm.HttpNtlmAuth");
					auth = "HttpNtlmAuth" + auth;
					uniqueWarn(seenWarnings, warnings, ["ntlm", "requests-ntlm is unmaintained"]);
					break;
				case "negotiate":
					thirdPartyImports.add("requests_gssapi.HTTPSPNEGOAuth");
					auth = "HTTPSPNEGOAuth(";
					if (request.delegation) {
						if (eq(request.delegation, "always")) auth += "delegate=True";
						else if (eq(request.delegation, "none")) auth += "delegate=False";
						else uniqueWarn(seenWarnings, warnings, ["delegation", "--delegation value not supported: " + JSON.stringify(request.delegation.toString())]);
					}
					auth += ")";
					uniqueWarn(seenWarnings, warnings, ["negotiate", "requests-gssapi is a fork of requests-kerberos"]);
					break;
				case "aws-sigv4":
					thirdPartyImports.add("aws_requests_auth.aws_auth.AWSRequestsAuth");
					auth = "AWSRequestsAuth(aws_access_key=" + repr$15(user, osVars, imports) + ", aws_secret_access_key=" + repr$15(password, osVars, imports) + ", aws_host=" + repr$15(request.awsSigV4 || new Word(), osVars, imports) + ", aws_region=" + repr$15(request.awsSigV4 || new Word(), osVars, imports) + ", aws_service=" + repr$15(request.awsSigV4 || new Word(), osVars, imports) + ")";
					uniqueWarn(seenWarnings, warnings, ["--aws-sigv4", "--aws-sigv4 value isn't parsed: " + JSON.stringify(request.awsSigV4 ? request.awsSigV4.toString() : "")]);
			}
			args.push("auth=" + auth);
		}
		if (request.timeout || request.connectTimeout) {
			let connectTimeout = null;
			if (request.connectTimeout) connectTimeout = asFloat(request.connectTimeout, osVars, imports);
			let timeout = null;
			if (request.timeout) {
				if (request.timeout.isString()) timeout = request.timeout.toString();
				else timeout = "float(" + repr$15(request.timeout, osVars, imports, false, true) + ")";
			}
			if (timeout && connectTimeout && timeout !== connectTimeout) args.push("timeout=(" + connectTimeout + ", " + timeout + ")");
			else if (timeout) args.push("timeout=" + timeout);
			else if (connectTimeout) args.push("timeout=(" + connectTimeout + ", None)");
			if (timeout) uniqueWarn(seenWarnings, warnings, ["--max-time", "unlike --max-time, Requests doesn't have a timeout for the whole request, only for the connect and the read"]);
		}
		if (!followRedirects || maxRedirects === "0") args.push("allow_redirects=False");
		else if (maxRedirects) {
			if (maxRedirects === "-1") {
				imports.add("math");
				maxRedirects = "math.inf";
			}
		}
		if (followRedirects && request.followRedirectsTrusted) uniqueWarn(seenWarnings, warnings, ["--location-trusted", "Requests doesn't have an easy way to disable removing the Authorization: header on redirect"]);
		let requestLine = "";
		const isSession = hasMaxRedirects || request.cookieJar;
		const indentLevel = isSession ? 1 : 0;
		if (isSession && urlObjIndex === 0) {
			requestLine += "with requests.Session() as session:\n";
			if (hasMaxRedirects) requestLine += `    session.max_redirects = ${maxRedirects}\n`;
			if (request.cookieJar) requestLine += `    session.cookies = cookies\n`;
		}
		if (request.urls.length > 1) {
			if (urlParamsStr) requestLine += indent$2(urlParamsStr, indentLevel);
			if (urlObj.uploadFile) {
				let uploadFileLine = "";
				if (eq(urlObj.uploadFile, "-") || eq(urlObj.uploadFile, ".")) {
					uploadFileLine += "file_contents = sys.stdin.buffer.read()\n";
					imports.add("sys");
				} else {
					uploadFileLine += "with open(" + repr$15(urlObj.uploadFile, osVars, imports, false, true) + ", 'rb') as f:\n";
					uploadFileLine += "    file_contents = f.read()\n";
				}
				requestLine += indent$2(uploadFileLine, indentLevel);
			}
		}
		const fnToCall = "response = " + (isSession ? "session" : "requests") + "." + fn;
		requestLine += indent$2(fnToCall + joinArgs(args) + "\n", indentLevel);
		if (jsonDataString && dataString && !urlObj.uploadFile) {
			requestLine += isSession || request.urls.length > 1 ? "" : "\n";
			args[args.indexOf("json=json_data")] = shouldEncode ? "data=data.encode()" : "data=data";
			let dataAlternative = "# Note: json_data will not be serialized by requests\n# exactly as it was in the original request.\n";
			dataAlternative += commentOut$1(dataString);
			dataAlternative += commentOut$1(fnToCall + joinArgs(args) + "\n");
			requestLine += indent$2(dataAlternative, indentLevel);
		}
		if (urlObj.output && !eq(urlObj.output, "/dev/null")) {
			let outputLine = "";
			if (eq(request.urls[0].output, "-")) outputLine += "print(response.text)\n";
			else {
				outputLine += isSession || request.urls.length > 1 ? "" : "\n";
				outputLine += "with open(" + repr$15(urlObj.output, osVars, imports, false, true) + ", 'wb') as f:\n";
				outputLine += "    f.write(response.content)\n";
			}
			requestLine += indent$2(outputLine, indentLevel);
		}
		if (!isSession && (urlParamsStr || dataString && jsonDataString || urlObj.uploadFile || urlObj.output && !eq(urlObj.output, "/dev/null"))) extraEmptyLine = true;
		requestLines.push(requestLine);
	}
	pythonCode += requestLines.join(extraEmptyLine ? "\n" : "");
	if (request.cookieJar) {
		let cookieSaveLine = "cookies.save(";
		if (!eq(request.cookieJar, cookieFile)) cookieSaveLine += repr$15(request.cookieJar, osVars, imports) + ", ";
		cookieSaveLine += "ignore_discard=True, ignore_expires=True)\n";
		pythonCode += indent$2(cookieSaveLine, 1);
	}
	if (request.http3) warnings.push(["http3", "this was an HTTP/3 request but requests only supports HTTP/1.1"]);
	else if (request.http2) warnings.push(["http2", "this was an HTTP/2 request but requests only supports HTTP/1.1"]);
	else if (request.headers.lowercase && request.headers.length > 1) warnings.push(["--header", "all the --header/-H names are lowercase, which means this may have been an HTTP/2 or HTTP/3 request. Requests only sends HTTP/1.1"]);
	let variableCode = "";
	if (Object.keys(osVars).length) {
		for (const [varName, expr] of Object.entries(osVars)) variableCode += `${varName} = ${expr}\n`;
		variableCode += "\n";
	}
	return variableCode + pythonCode;
}
function printImports(imps) {
	let s = "";
	for (const imp of Array.from(imps).sort()) {
		if (imp === "read_headerfile") continue;
		if (imp.includes(".")) {
			const pos = imp.lastIndexOf(".");
			const module = imp.slice(0, pos);
			const name = imp.slice(pos + 1);
			s += "from " + module + " import " + name + "\n";
		} else s += "import " + imp + "\n";
	}
	return s;
}
function _toPython(requests, warnings = []) {
	const code = [];
	let joinTwoLines = false;
	const imports = /* @__PURE__ */ new Set();
	const thirdPartyImports = /* @__PURE__ */ new Set();
	for (const request of requests) {
		const requestCode = requestToPython(request, warnings, imports, thirdPartyImports);
		code.push(requestCode);
		joinTwoLines || (joinTwoLines = requestCode.split("\n").length > request.urls.length + 1);
	}
	let importCode = "";
	importCode += printImports(imports);
	if (imports.size > 1) importCode += "\n";
	importCode += "import requests\n";
	importCode += printImports(thirdPartyImports);
	importCode += "\n";
	if (imports.has("read_headerfile")) {
		importCode += "def read_headerfile(filename):\n";
		importCode += "    headers = {}\n";
		importCode += "    with open(filename) as f:\n";
		importCode += "        for line in f:\n";
		importCode += "            line = line.split('#', 1)[0].strip()\n";
		importCode += "            if line:\n";
		importCode += "                [key, value] = line.split(':', 1)\n";
		importCode += "                value = value or ''\n";
		importCode += "                headers[key.strip()] = value.strip()\n";
		importCode += "    return headers\n";
		importCode += "\n";
	}
	return importCode + code.join(joinTwoLines ? "\n\n" : "\n");
}
function toPythonWarn(curlCommand, warnings = []) {
	return [_toPython(parse$1(curlCommand, supportedArgs$35, warnings), warnings), warnings];
}
function toPython(curlCommand) {
	return toPythonWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/go.js
var supportedArgs$34 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"insecure",
	"no-insecure",
	"compressed",
	"no-compressed",
	"max-time",
	"form",
	"form-string"
]);
var IF_ERR = "	if err != nil {\n		log.Fatal(err)\n	}\n";
function reprMaybeBacktick(s, vars, imports) {
	return s.isString() && s.includes("\"") ? reprBacktick$1(s, vars, imports) : repr$14(s, vars, imports);
}
function reprBacktick$1(s, vars, imports) {
	return s.isString() && !s.includes("`") && !s.includes("\r") ? "`" + s.toString() + "`" : repr$14(s, vars, imports);
}
function reprStr$13(s) {
	return reprStr$14(s, "\"");
}
function repr$14(w, vars, imports) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$13(t));
	else if (t.type === "variable") {
		args.push("os.Getenv(" + reprStr$13(t.value) + ")");
		imports.add("os");
	} else {
		const execCall = "exec.Command(" + reprStr$13(t.value) + ").Output()";
		let i = 1;
		let varName = "cmd" + i;
		while (varName in vars && vars[varName] !== execCall) {
			i++;
			varName = "cmd" + i;
			if (i > Number.MAX_SAFE_INTEGER) throw new CCError("lol");
		}
		vars[varName] = execCall;
		args.push(varName);
		imports.add("os/exec");
	}
	return args.join(" + ");
}
function timeoutAtoi(w, vars, imports) {
	if (w.isString()) {
		const asStr = w.toString();
		if (/^\d+\.?\d*$/.test(asStr)) return asStr;
	}
	vars["timeout"] = "strconv.Atoi(" + repr$14(w, vars, imports) + ")";
	imports.add("strconv");
	return "timeout";
}
function _toGo(requests, warnings = []) {
	var _a;
	const request = getFirst(requests, warnings);
	const imports = /* @__PURE__ */ new Set([
		"fmt",
		"io",
		"log",
		"net/http"
	]);
	const vars = {};
	let goCode = "";
	if (request.multipartUploads) {
		goCode += "	form := new(bytes.Buffer)\n";
		goCode += "	writer := multipart.NewWriter(form)\n";
		imports.add("bytes");
		imports.add("mime/multipart");
		let firstFile = true;
		let firstField = true;
		for (const m of request.multipartUploads) {
			if ("contentFile" in m) {
				const op = firstFile ? ":=" : "=";
				firstFile = false;
				goCode += `\tfw, err ${op} writer.CreateFormFile(${repr$14(m.name, vars, imports)}, filepath.Base(${repr$14((_a = m.filename) !== null && _a !== void 0 ? _a : m.contentFile, vars, imports)}))\n`;
				goCode += IF_ERR;
				imports.add("path/filepath");
				goCode += `\tfd, err ${op} os.Open(${repr$14(m.contentFile, vars, imports)})\n`;
				goCode += IF_ERR;
				imports.add("os");
				goCode += "	defer fd.Close()\n";
				goCode += "	_, err = io.Copy(fw, fd)\n";
				goCode += IF_ERR;
			} else {
				const op = firstField ? ":=" : "=";
				firstField = false;
				goCode += `\tformField, err ${op} writer.CreateFormField(${repr$14(m.name, vars, imports)})\n`;
				goCode += IF_ERR;
				goCode += `\t_, err = formField.Write([]byte(${reprMaybeBacktick(m.content, vars, imports)}))\n`;
			}
			goCode += "\n";
		}
		goCode += "	writer.Close()\n";
		goCode += "\n";
		request.headers.delete("content-type");
	}
	if (request.insecure || request.compressed === false) {
		goCode += "	tr := &http.Transport{\n";
		if (request.insecure) {
			goCode += "		TLSClientConfig: &tls.Config{InsecureSkipVerify: true},\n";
			imports.add("crypto/tls");
		}
		if (request.compressed === false) goCode += "		DisableCompression: true,\n";
		goCode += "	}\n";
	}
	goCode += "	client := &http.Client{";
	if (request.timeout) {
		goCode += "\n";
		if (request.insecure || request.compressed === false) goCode += "		Transport: tr,\n";
		goCode += "		Timeout: " + timeoutAtoi(request.timeout, vars, imports) + " * time.Second,\n";
		goCode += "	";
		imports.add("time");
	} else if (request.insecure || request.compressed === false) goCode += "Transport: tr";
	goCode += "}\n";
	if (request.data && !request.multipartUploads) {
		goCode += "	var data = strings.NewReader(" + reprBacktick$1(request.data, vars, imports) + ")\n";
		imports.add("strings");
	}
	goCode += "	req, err := http.NewRequest(" + repr$14(request.urls[0].method, vars, imports) + ", " + repr$14(request.urls[0].url, vars, imports);
	goCode += ", " + (request.multipartUploads ? "form" : request.data ? "data" : "nil") + ")\n";
	goCode += IF_ERR;
	if (request.headers.length) for (const [headerName, headerValue] of request.headers) {
		let start = "	";
		if (headerName.toLowerCase().toString() === "accept-encoding" && request.compressed !== false) start += "// ";
		goCode += start + "req.Header.Set(" + repr$14(headerName, vars, imports) + ", " + reprMaybeBacktick(headerValue || new Word(), vars, imports) + ")\n";
	}
	if (request.multipartUploads) goCode += "	req.Header.Set(\"Content-Type\", writer.FormDataContentType())\n";
	if (request.urls[0].auth && request.authType === "basic") {
		const [user, password] = request.urls[0].auth;
		goCode += "	req.SetBasicAuth(" + repr$14(user, vars, imports) + ", " + repr$14(password, vars, imports) + ")\n";
	}
	goCode += "	resp, err := client.Do(req)\n";
	goCode += IF_ERR;
	goCode += "	defer resp.Body.Close()\n";
	goCode += "	bodyText, err := io.ReadAll(resp.Body)\n";
	goCode += IF_ERR;
	goCode += "	fmt.Printf(\"%s\\n\", bodyText)\n";
	goCode += "}";
	let preamble = "package main\n\n";
	preamble += "import (\n";
	for (const imp of Array.from(imports).sort()) preamble += "	\"" + imp + "\"\n";
	preamble += ")\n\n";
	preamble += "func main() {\n";
	for (const [name, expr] of Array.from(Object.entries(vars)).sort()) {
		preamble += "	" + name + ", err := " + expr + "\n";
		preamble += IF_ERR;
	}
	if (Object.values(vars).length) preamble += "\n";
	return preamble + goCode + "\n";
}
function toGoWarn(curlCommand, warnings = []) {
	return [_toGo(parse$1(curlCommand, supportedArgs$34, warnings), warnings), warnings];
}
function toGo(curlCommand) {
	return toGoWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/har.js
var supportedArgs$33 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"anyauth",
	"no-anyauth",
	"http1.1",
	"http2",
	"http2-prior-knowledge",
	"http3",
	"http3-only"
]);
function getDataString$9(request) {
	if (!request.data) return null;
	const mimeType = request.headers.getContentType() || "";
	try {
		const [parsedQuery] = parseQueryString(request.data);
		if (parsedQuery && parsedQuery.length) return {
			mimeType,
			params: parsedQuery.map((q) => ({
				name: q[0].toString(),
				value: q[1].toString()
			}))
		};
	} catch (_a) {}
	return {
		mimeType,
		text: request.data.toString()
	};
}
function _requestAndUrlToHar(request, url, warnings = []) {
	const requestHar = {
		method: url.method.toString(),
		url: (url.queryList ? url.urlWithoutQueryList : url.url).toString(),
		httpVersion: request.http3 ? "HTTP/3" : request.http2 ? "HTTP/2" : "HTTP/1.1",
		cookies: [],
		headers: [],
		queryString: [],
		headersSize: -1,
		bodySize: -1
	};
	if (request.cookies) {
		requestHar.cookies = request.cookies.map((c) => ({
			name: c[0].toString(),
			value: c[1].toString()
		}));
		request.headers.delete("Cookie");
	}
	if (request.headers.length) requestHar.headers = request.headers.headers.filter((h) => h[1] !== null).map((h) => ({
		name: h[0].toString(),
		value: h[1].toString()
	}));
	if (request.urls[0].auth) {
		const [user, password] = request.urls[0].auth;
		if (request.authType === "basic") {
			const authHeader = "Basic " + btoa$1(`${user.toString()}:${password.toString()}`);
			requestHar.headers.push({
				name: "Authorization",
				value: authHeader
			});
		}
	}
	if (url.queryList) requestHar.queryString = url.queryList.map((q) => ({
		name: q[0].toString(),
		value: q[1].toString()
	}));
	if (request.data) {
		const harData = getDataString$9(request);
		if (harData) requestHar.postData = harData;
	}
	return requestHar;
}
function _toHarString(requests, warnings = []) {
	const harRequests = [];
	for (const request of requests) for (const url of request.urls) harRequests.push(_requestAndUrlToHar(request, url, warnings));
	return JSON.stringify({ log: {
		version: "1.2",
		entries: harRequests.map((r) => ({ request: r }))
	} }, null, 4) + "\n";
}
function toHarStringWarn(curlCommand, warnings = []) {
	const requests = parse$1(curlCommand, supportedArgs$33, warnings);
	requests.map((r) => warnIfPartsIgnored(r, warnings, { multipleUrls: true }));
	return [_toHarString(requests, warnings), warnings];
}
function toHarString(curlCommand) {
	return toHarStringWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/http.js
var supportedArgs$32 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"http0.9",
	"http1.0",
	"http1.1",
	"http2",
	"http2-prior-knowledge",
	"http3",
	"http3-only",
	"no-http0.9",
	"compressed",
	"no-compressed",
	"upload-file"
]);
function _toHTTP(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	let s = request.urls[0].method.toString() + " ";
	const urlObj = request.urls[0].urlObj;
	let url = urlObj.path.toString() + urlObj.query.toString();
	if (!url) url = "/";
	s += url + " ";
	if (request.httpVersion === "3" || request.httpVersion === "3-only") s += "HTTP/3";
	else if (request.httpVersion === "2" || request.httpVersion === "2-prior-knowledge") s += "HTTP/2";
	else if (request.httpVersion === "1.0") s += "HTTP/1.0";
	else s += "HTTP/1.1";
	s += "\n";
	if (request.urls[0].auth) {
		const [user, pass] = request.urls[0].auth;
		if (request.authType === "basic") request.headers.prependIfMissing("Authorization", "Basic " + btoa$1(user.toString() + ":" + pass.toString()));
	}
	if (request.compressed) request.headers.prependIfMissing("Accept-Encoding", "deflate, gzip");
	request.headers.prependIfMissing("Accept", "*/*");
	request.headers.prependIfMissing("User-Agent", "curl/8.2.1");
	request.headers.prependIfMissing("Host", urlObj.host.toString());
	let boundary = "------------------------" + Array.from({ length: 16 }, () => "0123456789abcdef".charAt(Math.floor(Math.random() * 16))).join("");
	if (request.data) request.headers.setIfMissing("Content-Length", request.data.toString().length.toString());
	else if (request.urls[0].uploadFile) {
		const contentLength = "<length of " + request.urls[0].uploadFile.toString() + ">";
		if (request.headers.setIfMissing("Content-Length", contentLength)) warnings.push(["bad-content-length", "Content-Length header needs to be set: " + JSON.stringify(contentLength)]);
	} else if (request.multipartUploads) {
		const contentType = request.headers.get("Content-Type");
		if (contentType) {
			const m = contentType.toString().match(/boundary=(.*)/);
			if (m) boundary = m[1];
			else warnings.push(["no-boundary", `Content-Type header "${contentType.toString()}" does not specify a boundary.`]);
		} else request.headers.set("Content-Type", "multipart/form-data; boundary=" + boundary);
	}
	for (const [headerName, headerValue] of request.headers) {
		if (headerValue === null) continue;
		const value = headerValue.toString();
		if (value) s += headerName.toString() + ": " + value + "\n";
		else s += headerName.toString() + ":\n";
	}
	s += "\n";
	if (request.data) s += request.data.toString();
	else if (request.urls[0].uploadFile) {
		s += request.urls[0].uploadFile.toString();
		warnings.push(["upload-file", "need to read data from file: " + JSON.stringify(request.urls[0].uploadFile.toString())]);
	} else if (request.multipartUploads) {
		for (const f of request.multipartUploads) {
			s += "--" + boundary + "\n";
			s += "Content-Disposition: form-data";
			s += "; name=\"" + f.name.toString() + "\"";
			if (f.filename) s += "; filename=\"" + f.filename.toString() + "\"";
			if (f.contentType) s += "\nContent-Type: \"" + f.contentType.toString() + "\"";
			s += "\n\n";
			if ("content" in f) s += f.content.toString();
			else s += f.contentFile.toString();
			s += "\n";
		}
		s += "--" + boundary + "--";
	}
	return s + "\n";
}
function toHTTPWarn(curlCommand, warnings = []) {
	return [_toHTTP(parse$1(curlCommand, supportedArgs$32, warnings), warnings), warnings];
}
function toHTTP(curlCommand) {
	return toHTTPWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/wget.js
var supportedArgs$31 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"cookie-jar",
	"ipv4",
	"no-ipv4",
	"ipv6",
	"no-ipv6",
	"form",
	"form-string",
	"ciphers",
	"insecure",
	"cert",
	"cert-type",
	"key",
	"key-type",
	"cacert",
	"capath",
	"crlfile",
	"pinnedpubkey",
	"random-file",
	"egd-file",
	"hsts",
	"noproxy",
	"proxy",
	"proxy-user",
	"globoff",
	"no-globoff",
	"netrc",
	"netrc-optional",
	"timeout",
	"connect-timeout",
	"limit-rate",
	"compressed",
	"no-compressed",
	"anyauth",
	"no-anyauth",
	"digest",
	"no-digest",
	"aws-sigv4",
	"negotiate",
	"no-negotiate",
	"delegation",
	"ntlm",
	"no-ntlm",
	"ntlm-wb",
	"no-ntlm-wb",
	"no-digest",
	"output",
	"upload-file",
	"continue-at",
	"clobber",
	"remote-time",
	"keep-alive",
	"silent",
	"verbose",
	"next"
]);
var regexDoubleEscape$3 = /\$|`|"|\\|!/gu;
var unprintableChars$1 = /\p{C}|[^ \P{Z}]/gu;
var regexAnsiCEscape = /\p{C}|[^ \P{Z}]|\\|'/gu;
var shellChars = /[\x02-\x09\x0b-\x1a\\#?`(){}[\]^*<=>~|; "!$&'\x82-\xff]/;
function reprStr$12(s, mustQuote = false) {
	if (unprintableChars$1.test(s)) return "$'" + s.replace(regexAnsiCEscape, (c) => {
		switch (c) {
			case "\x07": return "\\a";
			case "\b": return "\\b";
			case "\x1B": return "\\e";
			case "\f": return "\\f";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\v": return "\\v";
			case "\\": return "\\\\";
			case "'": return "\\'";
		}
		const hex = c.codePointAt(0).toString(16);
		if (hex.length <= 2) return "\\x" + hex.padStart(2, "0");
		if (hex.length <= 4) return "\\u" + hex.padStart(4, "0");
		return "\\U" + hex.padStart(8, "0");
	}) + "'";
	if ((s.includes("\"") || s.includes("$") || s.includes("`") || s.includes("!") || mustQuote) && !s.includes("'")) return "'" + s + "'";
	if (shellChars.test(s) || mustQuote) return "\"" + s.replace(regexDoubleEscape$3, (c) => {
		switch (c[0]) {
			case "$": return "\\$";
			case "`": return "\\`";
			case "\"": return "\\\"";
			case "\\": return "\\\\";
			case "!": return "\"'!'\"";
		}
		return c;
	}) + "\"";
	return s;
}
function repr$13(w) {
	const args = [];
	for (const [i, t] of w.tokens.entries()) if (typeof t === "string") args.push(reprStr$12(t, !!i));
	else if (t.type === "variable") args.push(t.text);
	else args.push(t.text);
	return args.join("");
}
function requestToWget(request, warnings) {
	warnIfPartsIgnored(request, warnings, {
		dataReadsFile: true,
		cookieFiles: true,
		multipleUrls: true
	});
	if (request.dataReadsFile && request.dataArray && request.dataArray.length && (request.dataArray.length > 1 || !(request.dataArray[0] instanceof Word) && request.dataArray[0].name)) warnings.push(["unsafe-data", "the generated data content is wrong, " + JSON.stringify("@" + request.dataReadsFile) + " means read the file " + JSON.stringify(request.dataReadsFile)]);
	const args = [];
	if (request.urls[0].uploadFile || request.dataArray && request.dataArray.length === 1 && !(request.dataArray[0] instanceof Word) && !request.dataArray[0].name || request.data) {
		if (!eq(request.urls[0].method, "POST")) args.push("--method=" + repr$13(request.urls[0].method));
	} else if (!eq(request.urls[0].method, "GET")) args.push("--method=" + repr$13(request.urls[0].method));
	if (request.urls.length > 1) {
		if (new Set(request.urls.map((u) => u.method.toString())).size > 1) warnings.push(["mixed-methods", "the input curl command uses multiple HTTP methods, which Wget doesn't support: " + request.urls.map((u) => JSON.stringify(u.method.toString())).join(", ")]);
	}
	if (request.cookieFiles && request.cookieFiles.length) {
		for (const cookieFile of request.cookieFiles) args.push("--load-cookies=" + repr$13(cookieFile));
		if (request.cookieFiles.length > 1) {
			const lastCookieFile = request.cookieFiles[request.cookieFiles.length - 1];
			warnings.push(["multiple-cookie-files", "Wget only supports reading cookies from one file, only the last one will be sent: " + lastCookieFile.toString()]);
		}
	}
	if (request.cookieJar) args.push("--save-cookies=" + repr$13(request.cookieJar));
	if (request.headers.length) for (const [headerName, headerValue] of request.headers) args.push("--header=" + repr$13(mergeWords(headerName, ": ", headerValue !== null && headerValue !== void 0 ? headerValue : "")));
	if (request.compressed !== void 0) {
		if (request.compressed) args.push("--compression=auto");
		else args.push("--compression=none");
	}
	if (request.maxRedirects && request.maxRedirects.toString() !== "20") args.push("--max-redirect=" + repr$13(request.maxRedirects));
	if (request.ipv4) args.push("--inet4-only");
	if (request.ipv6) args.push("--inet6-only");
	if (request.urls[0].auth) {
		const [user, password] = request.urls[0].auth;
		args.push("--user=" + repr$13(user));
		if (password.toBool()) args.push("--password=" + repr$13(password));
		if (request.authType === "basic") args.push("--auth-no-challenge");
		if (![
			"none",
			"basic",
			"digest",
			"ntlm",
			"ntlm-wb",
			"negotiate"
		].includes(request.authType)) warnings.push(["wget-unsupported-auth", "Wget doesn't support " + request.authType + " authentication"]);
	}
	if (request.urls[0].uploadFile) {
		if (eq(request.urls[0].uploadFile, "-") || eq(request.urls[0].uploadFile, ".")) warnings.push(["wget-stdin", "Wget does not support uploading from stdin"]);
		if (eq(request.urls[0].method, "POST")) args.push("--post-file=" + repr$13(request.urls[0].uploadFile));
		else args.push("--body-file=" + repr$13(request.urls[0].uploadFile));
	} else if (request.multipartUploads) warnings.push(["multipart", "Wget does not support sending multipart/form-data"]);
	else if (request.dataArray && request.dataArray.length === 1 && !(request.dataArray[0] instanceof Word) && !request.dataArray[0].name) {
		if (eq(request.urls[0].method, "POST")) args.push("--post-file=" + repr$13(request.dataArray[0].filename));
		else args.push("--body-file=" + repr$13(request.dataArray[0].filename));
	} else if (request.data) {
		if (eq(request.urls[0].method, "POST")) args.push("--post-data=" + repr$13(request.data));
		else args.push("--body-data=" + repr$13(request.data));
	}
	if (request.ciphers) args.push("--ciphers=" + repr$13(request.ciphers));
	if (request.insecure) args.push("--no-check-certificate");
	if (request.cert) {
		const [cert, password] = request.cert;
		args.push("--certificate=" + repr$13(cert));
		if (password) warnings.push(["wget-cert-password", "Wget does not support certificate passwords"]);
	}
	if (request.certType) args.push("--certificate-type=" + repr$13(request.certType));
	if (request.key) args.push("--private-key=" + repr$13(request.key));
	if (request.keyType) args.push("--private-key-type=" + repr$13(request.keyType));
	if (request.cacert) args.push("--ca-certificate=" + repr$13(request.cacert));
	if (request.capath) args.push("--ca-directory=" + repr$13(request.capath));
	if (request.crlfile) args.push("--crl-file=" + repr$13(request.crlfile));
	if (request.pinnedpubkey) args.push("--pinnedpubkey=" + repr$13(request.pinnedpubkey));
	if (request.randomFile) args.push("--random-file=" + repr$13(request.randomFile));
	if (request.egdFile) args.push("--egd-file=" + repr$13(request.egdFile));
	if (request.hsts) for (const hsts of request.hsts) args.push("--hsts-file=" + repr$13(hsts));
	if (request.netrc === "ignored") args.push("--no-netrc");
	if (request.noproxy) {
		if (eq(request.noproxy, "*")) args.push("--no-proxy");
		else warnings.push(["wget-noproxy", "Wget does not support noproxy for specific hosts"]);
	}
	if (request.proxy) warnings.push(["wget-proxy", "Wget requires specifying proxies in environment variables: " + JSON.stringify(request.proxy.toString())]);
	if (request.proxyAuth) {
		const [proxyUser, proxyPassword] = request.proxyAuth.split(":", 2);
		args.push("--proxy-user=" + repr$13(proxyUser));
		if (proxyPassword && proxyPassword.toBool()) args.push("--proxy-password=" + repr$13(proxyPassword));
	}
	if (request.timeout) args.push("--timeout=" + repr$13(request.timeout));
	if (request.connectTimeout) args.push("--connect-timeout=" + repr$13(request.connectTimeout));
	if (request.limitRate) args.push("--limit-rate=" + repr$13(request.limitRate));
	if (request.urls[0].output) args.push("--output-document=" + repr$13(request.urls[0].output));
	else args.push("--output-document -");
	if (request.clobber === false) args.push("--no-clobber");
	if (request.remoteTime === false) args.push("--no-use-server-timestamps");
	if (request.continueAt) {
		if (eq(request.continueAt, "-")) args.push("--continue");
		else args.push("--start-pos=" + repr$13(request.continueAt));
	}
	if (request.keepAlive === false) args.push("--no-http-keep-alive");
	if (request.globoff) args.push("--no-glob");
	if (request.silent) args.push("--quiet");
	else if (request.verbose === false) args.push("--no-verbose");
	for (const url of request.urls) args.push(repr$13(url.url));
	const joiner = args.length > 3 || args.reduce((a, b) => a + b.length, 0) > 75 ? " \\\n  " : " ";
	return "wget " + args.join(joiner) + "\n";
}
function _toWget(requests, warnings = []) {
	return requests.map((r) => requestToWget(r, warnings)).join("\n\n");
}
function toWgetWarn(curlCommand, warnings = []) {
	return [_toWget(parse$1(curlCommand, supportedArgs$31, warnings), warnings), warnings];
}
function toWget(curlCommand) {
	return toWgetWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/httpie.js
var supportedArgs$30 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"location",
	"no-location",
	"location-trusted",
	"no-location-trusted",
	"max-redirs",
	"ciphers",
	"insecure",
	"cert",
	"key",
	"cacert",
	"capath",
	"proxy",
	"noproxy",
	"timeout",
	"connect-timeout",
	"anyauth",
	"no-anyauth",
	"digest",
	"no-digest",
	"negotiate",
	"no-negotiate",
	"delegation",
	"ntlm",
	"no-ntlm",
	"ntlm-wb",
	"no-ntlm-wb",
	"no-netrc",
	"verbose",
	"silent",
	"upload-file",
	"next"
]);
function escapeHeader(name) {
	return name.replace("=", "\\=");
}
function escapeHeaderValue(value) {
	if (value.startsWith("="), value.startsWith("@")) value = value.prepend("\\");
	return value;
}
function escapeJsonName(name, isFirstKey = false) {
	name = name.replace("\\", "\\\\").replace("[", "\\[").replace("]", "\\]").replace(":", "\\:").replace("=", "\\=");
	if (!isFirstKey && /^\d+$/.test(name)) name = "\\" + name;
	return name;
}
function escapeJsonStr(value) {
	if (value.startsWith("\\=")) throw new CCError("Unrepresentable JSON string: " + JSON.stringify(value) + " (starts with \"\\=\")");
	if (value.startsWith("\\@")) throw new CCError("Unrepresentable JSON string: " + JSON.stringify(value) + " (starts with \"\\@\")");
	if (value.startsWith("=") || value.startsWith("@")) value = "\\" + value;
	return value;
}
function toJson(obj, key = "") {
	if (obj === null) return [reprStr$12(key) + ":=null"];
	else if (typeof obj === "boolean") return [reprStr$12(key) + ":=" + obj.toString()];
	else if (typeof obj === "number") return [reprStr$12(key) + ":=" + reprStr$12(obj.toString())];
	else if (typeof obj === "string") return [reprStr$12(key) + "=" + reprStr$12(escapeJsonStr(obj))];
	else if (Array.isArray(obj)) {
		if (!obj.length) return [reprStr$12(key) + ":=[]"];
		return obj.map((item) => toJson(item, key + "[]")).flat();
	} else {
		if (!Object.keys(obj).length) return [reprStr$12(key) + ":={}"];
		return Object.entries(obj).map(([name, value]) => toJson(value, key ? key + "[" + escapeJsonName(name) + "]" : escapeJsonName(name, true))).flat();
	}
}
function jsonAsHttpie(flags, items, data) {
	let json;
	try {
		json = JSON.parse(data);
	} catch (_a) {}
	if (typeof json === "object" && json !== null && Object.keys(json).length || Array.isArray(json) && json.length) {
		let jsonItems;
		try {
			jsonItems = toJson(json);
		} catch (_b) {}
		if (jsonItems) {
			for (const jsonItem of jsonItems) items.push(jsonItem);
			return;
		}
	}
	flags.push("--raw " + (reprStr$12(data) || "''"));
}
function escapeQueryName(name) {
	return name.replace("\\", "\\\\").replace(":", "\\:").replace("=", "\\=");
}
function escapeQueryValue(value) {
	if (value.startsWith("="), value.startsWith("@")) value = value.prepend("\\");
	return value;
}
function urlencodedAsHttpie(flags, items, data) {
	let queryList;
	try {
		[queryList] = parseQueryString(data);
	} catch (_a) {}
	if (!queryList) {
		flags.push("--raw " + (repr$13(data) || "''"));
		return;
	}
	flags.push("--form");
	for (const [name, value] of queryList) items.push(repr$13(mergeWords(escapeQueryName(name), "=", escapeQueryValue(value))));
}
function formatData$2(flags, items, data, headers) {
	const contentType = headers.getContentType();
	if (contentType === "application/json" && data.isString()) jsonAsHttpie(flags, items, data.toString());
	else if (contentType === "application/x-www-form-urlencoded") urlencodedAsHttpie(flags, items, data);
	else flags.push("--raw " + (repr$13(data) || "''"));
}
function escapeFormName(name) {
	return name.replace("\\", "\\\\").replace("@", "\\@").replace("=", "\\=");
}
function requestToHttpie(request, url, warnings) {
	const flags = [];
	let method = null;
	let urlArg = url.url;
	const items = [];
	if (url.uploadFile || request.data || request.multipartUploads) {
		if (!eq(url.method, "POST")) method = repr$13(url.method);
	} else if (!eq(url.method, "GET")) method = repr$13(url.method);
	if (request.headers.length) for (const [headerName, headerValue] of request.headers) if (headerValue === null) items.push(repr$13(mergeWords(escapeHeader(headerName), ":")));
	else if (!headerValue.toBool()) items.push(repr$13(mergeWords(escapeHeader(headerName), ";")));
	else items.push(repr$13(mergeWords(escapeHeader(headerName), ":", escapeHeaderValue(headerValue))));
	if (url.auth) {
		const [user, password] = url.auth;
		if (request.authType === "digest") flags.push("-A digest");
		else if (request.authType === "ntlm" || request.authType === "ntlm-wb") {
			flags.push("--auth-type=ntlm");
			warnings.push(["httpie-ntlm", "NTLM auth requires the httpie-ntlm plugin"]);
		} else if (request.authType === "negotiate") {
			flags.push("--auth-type=negotiate");
			warnings.push(["httpie-negotiate", "SPNEGO (GSS Negotiate) auth requires the httpie-negotiate plugin"]);
		} else if (request.authType !== "basic") warnings.push(["httpie-unsupported-auth", "HTTPie doesn't support " + request.authType + " authentication"]);
		flags.push("-a " + repr$13(mergeWords(user, ":", password)));
	}
	if (url.queryList) {
		urlArg = url.urlWithoutQueryList;
		for (const [name, value] of url.queryList) items.push(repr$13(mergeWords(escapeQueryName(name), "==", escapeQueryValue(value))));
	}
	if (url.uploadFile) {
		if (eq(url.uploadFile, "-") || eq(url.uploadFile, ".")) warnings.push(["httpie-stdin", "pass in the file contents to HTTPie through stdin"]);
		else items.push("@" + repr$13(url.uploadFile));
	} else if (request.multipartUploads) {
		flags.push("--multipart");
		for (const m of request.multipartUploads) if ("content" in m) items.push(repr$13(escapeFormName(m.name)) + "=" + repr$13(m.content));
		else if ("filename" in m && m.filename) {
			items.push(repr$13(escapeFormName(m.name)) + "@" + repr$13(m.filename));
			if (!eq(m.filename, m.contentFile)) warnings.push(["httpie-multipart-fake-filename", "HTTPie doesn't support multipart uploads that read a certain filename but send a different filename"]);
		} else items.push(repr$13(escapeFormName(m.name)) + "=@" + repr$13(m.contentFile));
	} else if (request.dataArray && request.dataArray.length === 1 && !(request.dataArray[0] instanceof Word) && !request.dataArray[0].name) items.push("@" + repr$13(request.dataArray[0].filename));
	else if (request.data) formatData$2(flags, items, request.data, request.headers);
	if (request.followRedirects || request.followRedirectsTrusted) flags.push("--follow");
	if (request.maxRedirects && request.maxRedirects.toString() !== "30") flags.push("--max-redirects=" + repr$13(request.maxRedirects));
	if (request.netrc === "ignored") flags.push("--ignore-netrc");
	if (request.proxy) {
		flags.push("--proxy=http:" + repr$13(request.proxy));
		flags.push("--proxy=https:" + repr$13(request.proxy));
	}
	if (request.proxyAuth) {}
	if (request.noproxy) warnings.push(["httpie-noproxy", "HTTPie requires passing noproxy through environment variables: " + JSON.stringify(request.noproxy.toString())]);
	if (request.insecure) flags.push("--verify=no");
	if (request.cacert) flags.push("--verify=" + repr$13(request.cacert));
	if (request.capath) flags.push("--verify=" + repr$13(request.capath));
	if (request.cert) flags.push("--cert=" + repr$13(request.cert[0]));
	if (request.key) flags.push("--cert-key=" + repr$13(request.key));
	if (request.cert && request.cert[1]) flags.push("--cert-key-pass=" + repr$13(request.cert[1]));
	if (request.ciphers) flags.push("--ciphers=" + repr$13(request.ciphers));
	if (request.connectTimeout) flags.push("--timeout=" + repr$13(request.connectTimeout));
	if (request.timeout) {
		if (request.connectTimeout) warnings.push(["httpie-timeout-with-connect-timeout", "ignoring --timeout because HTTPie's timeout is more similar to curl's --connect-timeout"]);
		else {
			flags.push("--timeout=" + repr$13(request.timeout));
			warnings.push(["httpie-timeout", "HTTPie's timeout is just for the connection, not for the whole request"]);
		}
	}
	if (request.verbose) flags.push("--verbose");
	if (request.silent) flags.push("--quiet");
	function localhostShorthand(u) {
		if (u.startsWith("localhost:")) return u.slice(9);
		else if (u.startsWith("localhost/") || eq(u, "localhost")) return u.slice(9).prepend(":");
		return u;
	}
	let command = "http";
	if (urlArg.startsWith("https://")) {
		command = "https";
		urlArg = localhostShorthand(urlArg.slice(8));
	} else if (urlArg.startsWith("http://")) urlArg = localhostShorthand(urlArg.slice(7));
	if (url.output) {}
	if (method) flags.push(method);
	if (items.some((i) => i.startsWith("-"))) items.unshift("--");
	const args = [
		...flags,
		repr$13(urlArg),
		...items
	];
	const joiner = args.length > 3 || args.reduce((a, b) => a + b.length, 0) > 75 ? " \\\n  " : " ";
	return command + " " + args.join(joiner) + "\n";
}
function _toHttpie(requests, warnings = []) {
	const commands = [];
	for (const request of requests) {
		warnIfPartsIgnored(request, warnings, {
			dataReadsFile: true,
			multipleUrls: true
		});
		if (request.dataReadsFile && request.dataArray && request.dataArray.length && (request.dataArray.length > 1 || !(request.dataArray[0] instanceof Word) && request.dataArray[0].name)) warnings.push(["unsafe-data", "the generated data content is wrong, " + JSON.stringify("@" + request.dataReadsFile) + " means read the file " + JSON.stringify(request.dataReadsFile)]);
		for (const url of request.urls) commands.push(requestToHttpie(request, url, warnings));
	}
	return commands.join("\n\n");
}
function toHttpieWarn(curlCommand, warnings = []) {
	return [_toHttpie(parse$1(curlCommand, supportedArgs$30, warnings), warnings), warnings];
}
function toHttpie(curlCommand) {
	return toHttpieWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/java/httpurlconnection.js
var supportedArgs$29 = /* @__PURE__ */ new Set([...COMMON_SUPPORTED_ARGS]);
function _toJavaHttpUrlConnection(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const imports = /* @__PURE__ */ new Set([
		"java.io.IOException",
		"java.io.InputStream",
		"java.net.HttpURLConnection",
		"java.net.URL",
		"java.util.Scanner"
	]);
	let javaCode = "";
	javaCode += "        URL url = new URL(" + repr$20(request.urls[0].url, imports) + ");\n";
	javaCode += "        HttpURLConnection httpConn = (HttpURLConnection) url.openConnection();\n";
	javaCode += "        httpConn.setRequestMethod(" + repr$20(request.urls[0].method, imports) + ");\n\n";
	let gzip = false;
	if (request.headers.length) {
		for (const [headerName, headerValue] of request.headers) {
			if (headerValue === null) continue;
			javaCode += "        httpConn.setRequestProperty(" + repr$20(headerName, imports) + ", " + repr$20(headerValue, imports) + ");\n";
			if (headerName.toLowerCase().toString() === "accept-encoding" && headerValue) gzip = headerValue.indexOf("gzip") !== -1;
		}
		javaCode += "\n";
	}
	if (request.urls[0].auth) {
		javaCode += "        byte[] message = (" + repr$20(joinWords(request.urls[0].auth, ":"), imports) + ").getBytes(\"UTF-8\");\n";
		javaCode += "        String basicAuth = DatatypeConverter.printBase64Binary(message);\n";
		javaCode += "        httpConn.setRequestProperty(\"Authorization\", \"Basic \" + basicAuth);\n";
		javaCode += "\n";
		imports.add("javax.xml.bind.DatatypeConverter");
	}
	if (request.data) {
		javaCode += "        httpConn.setDoOutput(true);\n";
		javaCode += "        OutputStreamWriter writer = new OutputStreamWriter(httpConn.getOutputStream());\n";
		javaCode += "        writer.write(" + repr$20(request.data, imports) + ");\n";
		javaCode += "        writer.flush();\n";
		javaCode += "        writer.close();\n";
		javaCode += "        httpConn.getOutputStream().close();\n";
		javaCode += "\n";
		imports.add("java.io.OutputStreamWriter");
	}
	javaCode += "        InputStream responseStream = httpConn.getResponseCode() / 100 == 2\n";
	javaCode += "                ? httpConn.getInputStream()\n";
	javaCode += "                : httpConn.getErrorStream();\n";
	if (gzip) {
		javaCode += "        if (\"gzip\".equals(httpConn.getContentEncoding())) {\n";
		javaCode += "            responseStream = new GZIPInputStream(responseStream);\n";
		javaCode += "        }\n";
		imports.add("java.util.zip.GZIPInputStream");
	}
	javaCode += "        Scanner s = new Scanner(responseStream).useDelimiter(\"\\\\A\");\n";
	javaCode += "        String response = s.hasNext() ? s.next() : \"\";\n";
	javaCode += "        System.out.println(response);\n";
	javaCode += "    }\n";
	javaCode += "}";
	let preambleCode = "";
	for (const imp of Array.from(imports).sort()) preambleCode += "import " + imp + ";\n";
	if (imports.size) preambleCode += "\n";
	preambleCode += "class Main {\n";
	preambleCode += "\n";
	if (imports.has("java.lang.Runtime")) {
		preambleCode += "    public static String exec(String cmd) {\n";
		preambleCode += "        try {\n";
		preambleCode += "            Process p = Runtime.getRuntime().exec(cmd);\n";
		preambleCode += "            p.waitFor();\n";
		preambleCode += "            Scanner s = new Scanner(p.getInputStream()).useDelimiter(\"\\\\A\");\n";
		preambleCode += "            return s.hasNext() ? s.next() : \"\";\n";
		preambleCode += "        } catch (Exception e) {\n";
		preambleCode += "            return \"\";\n";
		preambleCode += "        }\n";
		preambleCode += "    }\n";
		preambleCode += "\n";
	}
	preambleCode += "    public static void main(String[] args) throws IOException {\n";
	return preambleCode + javaCode + "\n";
}
function toJavaHttpUrlConnectionWarn(curlCommand, warnings = []) {
	return [_toJavaHttpUrlConnection(parse$1(curlCommand, supportedArgs$29, warnings), warnings), warnings];
}
function toJavaHttpUrlConnection(curlCommand) {
	return toJavaHttpUrlConnectionWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/java/jsoup.js
var supportedArgs$28 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"max-time"
]);
var _toJavaJsoup = (requests, warnings = []) => {
	const request = getFirst(requests, warnings);
	const imports = /* @__PURE__ */ new Set([
		"java.io.IOException",
		"java.io.File",
		"java.io.FileInputStream",
		"org.jsoup.Jsoup",
		"org.jsoup.Connection"
	]);
	let javaCode = "";
	javaCode += "\nclass Main {\n\n";
	javaCode += "	public static void main(String[] args) throws IOException {\n";
	if (request.urls[0].auth) {
		javaCode += "		byte[] message = (" + repr$20(joinWords(request.urls[0].auth, ":"), imports) + ").getBytes(\"UTF-8\");\n";
		javaCode += "		String basicAuth = DatatypeConverter.printBase64Binary(message);\n";
		javaCode += "\n";
		imports.add("javax.xml.bind.DatatypeConverter");
	}
	javaCode += "		Connection.Response response = Jsoup.connect(" + repr$20(request.urls[0].url, imports) + ")\n";
	if (request.headers) for (const [headerName, headerValue] of request.headers) {
		if (headerValue === null) continue;
		if (eq(headerName.toLowerCase(), "user-agent")) javaCode += "			.userAgent(" + repr$20(headerValue, imports) + ")\n";
		else if (eq(headerName.toLowerCase(), "cookie")) {
			const cookieValues = headerValue.split(";");
			for (const index in cookieValues) javaCode += "			.cookie(" + repr$20(cookieValues[index].split("=")[0].trim(), imports) + ", " + repr$20(cookieValues[index].split("=")[1].trim(), imports) + ")\n";
		} else javaCode += "			.header(" + repr$20(headerName, imports) + ", " + repr$20(headerValue, imports) + ")\n";
	}
	if (request.urls[0].auth) javaCode += "			.header(\"Authorization\", \"Basic \" + basicAuth)\n";
	if (request.multipartUploads) {
		javaCode += "			.data(";
		for (const m of request.multipartUploads) {
			const name = m.name;
			if ("contentFile" in m) {
				if (eq(m.contentFile, "-")) {
					if (request.stdinFile) javaCode += repr$20(name, imports) + "\", \"filename\", new FileInputStream(new File(" + repr$20(request.stdinFile, imports);
					else if (request.stdin) javaCode += repr$20(name, imports) + "\", \"filename\", new FileInputStream(new File(" + repr$20(request.stdin, imports);
				} else javaCode += repr$20(name, imports) + "\", \"filename\", new FileInputStream(new File(" + repr$20(m.contentFile, imports);
			} else javaCode += repr$20(name, imports) + "\", \"filename\",new FileInputStream(new File(" + repr$20(m.content, imports);
		}
		javaCode += ")))\n";
	} else if (request.data) javaCode += "			.requestBody(" + repr$20(request.data, imports) + ")\n";
	javaCode += "			.method(org.jsoup.Connection.Method." + request.urls[0].method.toString() + ")\n";
	javaCode += "			.ignoreContentType(true)\n";
	if (request.timeout) javaCode += "			.timeout(" + request.timeout.toString() + " * 1000)\n";
	javaCode += "			.execute();\n\n";
	javaCode += "		System.out.println(response.parse());\n";
	javaCode += "	}\n";
	javaCode += "}";
	let preambleCode = "";
	for (const imp of Array.from(imports).sort()) preambleCode += "import " + imp + ";\n";
	if (imports.size) preambleCode += "\n";
	return preambleCode + javaCode + "\n";
};
var toJavaJsoupWarn = (curlCommand, warnings = []) => {
	return [_toJavaJsoup(parse$1(curlCommand, supportedArgs$28, warnings), warnings), warnings];
};
var toJavaJsoup = (curlCommand) => {
	return toJavaJsoupWarn(curlCommand)[0];
};
// node_modules/curlconverter/dist/src/generators/java/okhttp.js
var supportedArgs$27 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"max-time",
	"connect-timeout",
	"location",
	"location-trusted",
	"upload-file",
	"form",
	"form-string"
]);
function _toJavaOkHttp(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const url = request.urls[0];
	const imports = /* @__PURE__ */ new Set([
		"java.io.IOException",
		"okhttp3.OkHttpClient",
		"okhttp3.Request",
		"okhttp3.Response"
	]);
	let javaCode = "";
	javaCode += "OkHttpClient client = new OkHttpClient()";
	const clientLines = [];
	if (request.timeout) {
		clientLines.push("    .callTimeout(" + request.timeout.toString() + ", TimeUnit.SECONDS)\n");
		imports.add("java.util.concurrent.TimeUnit");
	}
	if (request.connectTimeout) {
		clientLines.push("    .connectTimeout(" + request.connectTimeout.toString() + ", TimeUnit.SECONDS)\n");
		imports.add("java.util.concurrent.TimeUnit");
	}
	if (request.followRedirects === false) {
		clientLines.push("    .followRedirects(false)\n");
		clientLines.push("    .followSslRedirects(false)\n");
	}
	if (clientLines.length) {
		javaCode += ".newBuilder()\n";
		for (const line of clientLines) javaCode += line;
		javaCode += "    .build()";
	}
	javaCode += ";\n";
	javaCode += "\n";
	if (url.auth) {
		const [name, password] = url.auth;
		javaCode += "String credential = Credentials.basic(" + repr$20(name, imports) + ", " + repr$20(password, imports) + ");\n\n";
		imports.add("okhttp3.Credentials");
		if (request.authType !== "basic") warnings.push(["okhttp-unsupported-auth-type", "OkHttp doesn't support auth type " + request.authType]);
	}
	const methodCallArgs = [];
	if (url.uploadFile) {
		if (eq(url.uploadFile, "-") || eq(url.uploadFile, ".")) warnings.push(["upload-stdin", "uploading from stdin isn't supported"]);
		methodCallArgs.push("file");
		javaCode += "File file = new File(" + repr$20(url.uploadFile, imports) + ");\n\n";
		imports.add("java.io.File");
	} else if (request.multipartUploads) {
		methodCallArgs.push("requestBody");
		javaCode += "RequestBody requestBody = new MultipartBody.Builder()\n";
		javaCode += "    .setType(MultipartBody.FORM)\n";
		for (const m of request.multipartUploads) {
			const args = [repr$20(m.name, imports)];
			if ("content" in m) args.push(repr$20(m.content, imports));
			else if ("filename" in m && m.filename) {
				if (!eq(m.filename, m.contentFile)) args.push(repr$20(m.filename, imports));
				args.push("RequestBody.create(\"\", new File(" + repr$20(m.contentFile, imports) + "))");
				imports.add("java.io.File");
			} else args.push("Files.readAllBytes(" + repr$20(m.contentFile, imports) + ")");
			javaCode += "    .addFormDataPart(" + args.join(", ") + ")\n";
		}
		javaCode += "    .build();\n\n";
		imports.add("okhttp3.RequestBody");
		imports.add("okhttp3.MultipartBody");
	} else if (request.dataArray && request.dataArray.length === 1 && !(request.dataArray[0] instanceof Word) && !request.dataArray[0].name) {
		methodCallArgs.push("file");
		javaCode += "File file = new File(" + repr$20(request.dataArray[0].filename, imports) + ");\n\n";
		imports.add("java.io.File");
	} else if (request.data) {
		if (request.headers.getContentType() === "application/x-www-form-urlencoded") {
			const [queryList] = parseQueryString(request.data);
			if (!queryList) {
				methodCallArgs.push("requestBody");
				javaCode += "String requestBody = " + repr$20(request.data, imports) + ";\n\n";
			} else {
				methodCallArgs.push("formBody");
				javaCode += "RequestBody formBody = new FormBody.Builder()\n";
				for (const [name, value] of queryList) javaCode += "    .add(" + repr$20(name, imports) + ", " + repr$20(value, imports) + ")\n";
				javaCode += "    .build();\n\n";
				imports.add("okhttp3.FormBody");
				imports.add("okhttp3.RequestBody");
			}
		} else {
			methodCallArgs.push("requestBody");
			javaCode += "String requestBody = " + repr$20(request.data, imports) + ";\n\n";
		}
	}
	javaCode += "Request request = new Request.Builder()\n";
	javaCode += "    .url(" + repr$20(url.url, imports) + ")\n";
	const methods = [
		"DELETE",
		"GET",
		"HEAD",
		"PATCH",
		"POST",
		"PUT"
	];
	const dataMethods = [
		"DELETE",
		"PATCH",
		"POST",
		"PUT"
	];
	const method = url.method;
	let methodCall = "method";
	if (!method.isString() || !methods.includes(method.toString()) || methodCallArgs.length && !dataMethods.includes(method.toString())) methodCallArgs.unshift(repr$20(method, imports));
	else methodCall = method.toString().toLowerCase();
	if (methodCall !== "get") javaCode += "    ." + methodCall + "(" + methodCallArgs.join(", ") + ")\n";
	if (request.headers.length) for (const [headerName, headerValue] of request.headers) {
		if (headerValue === null) continue;
		javaCode += "    .header(" + repr$20(headerName, imports) + ", " + repr$20(headerValue, imports) + ")\n";
	}
	if (url.auth) {
		const authHeader = request.headers.lowercase ? "authorization" : "Authorization";
		javaCode += "    .header(\"" + authHeader + "\", credential)\n";
	}
	javaCode += "    .build();\n";
	javaCode += "\n";
	javaCode += "try (Response response = client.newCall(request).execute()) {\n";
	javaCode += "    if (!response.isSuccessful()) throw new IOException(\"Unexpected code \" + response);\n";
	javaCode += "    response.body().string();\n";
	javaCode += "}\n";
	let preambleCode = "";
	for (const imp of Array.from(imports).sort()) preambleCode += "import " + imp + ";\n";
	if (imports.size) preambleCode += "\n";
	if (imports.has("java.lang.Runtime")) {
		preambleCode += "public static String exec(String cmd) {\n";
		preambleCode += "    try {\n";
		preambleCode += "        Process p = Runtime.getRuntime().exec(cmd);\n";
		preambleCode += "        p.waitFor();\n";
		preambleCode += "        Scanner s = new Scanner(p.getInputStream()).useDelimiter(\"\\\\A\");\n";
		preambleCode += "        return s.hasNext() ? s.next() : \"\";\n";
		preambleCode += "    } catch (Exception e) {\n";
		preambleCode += "        return \"\";\n";
		preambleCode += "    }\n";
		preambleCode += "}\n";
		preambleCode += "\n";
	}
	return preambleCode + javaCode + "\n";
}
function toJavaOkHttpWarn(curlCommand, warnings = []) {
	return [_toJavaOkHttp(parse$1(curlCommand, supportedArgs$27, warnings), warnings), warnings];
}
function toJavaOkHttp(curlCommand) {
	return toJavaOkHttpWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/javascript/jquery.js
var supportedArgs$26 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"max-time"
]);
function dedent(s) {
	return s.replace(/^ {2}/gm, "");
}
function indent$1(s, indent = 1) {
	const indentation = "  ".repeat(indent);
	return s.split("\n").join("\n" + indentation);
}
function commentOut(s, indent = 0) {
	const indentation = "  ".repeat(indent);
	return s.split("\n").join("\n" + indentation + "// ");
}
function serializeQuery$1(query, imports) {
	const [queryList, queryDict] = query;
	let code = "";
	let traditional = false;
	if (queryDict) {
		code += "{\n";
		for (const [key, value] of queryDict) {
			code += "  " + repr$22(key, imports) + ": ";
			if (Array.isArray(value)) {
				code += "[" + value.map((v) => repr$22(v, imports)).join(", ") + "]";
				traditional = true;
			} else code += repr$22(value, imports);
			code += ",\n";
		}
		if (code.endsWith(",\n")) code = code.slice(0, -2);
		code += "\n}";
	} else if (queryList) {
		code += "[\n";
		for (const [key, value] of queryList) code += "  { name: " + repr$22(key, imports) + ", value: " + repr$22(value, imports) + " },\n";
		if (code.endsWith(",\n")) code = code.slice(0, -2);
		code += "\n]";
	} else return ["null", false];
	return [code, traditional];
}
function _getDataString$4(data, contentType, exactContentType, imports) {
	let traditional = false;
	const originalStringRepr = repr$22(data, imports);
	if (contentType === "application/json" && data.isString()) {
		const dataStr = data.toString();
		const parsed = JSON.parse(dataStr);
		if (typeof parsed !== "object" || parsed === null) return [
			exactContentType,
			originalStringRepr,
			null,
			traditional
		];
		const roundtrips = JSON.stringify(parsed) === dataStr;
		const jsonAsJavaScript = "JSON.stringify(" + reprObj(parsed, 1) + ")";
		return [
			exactContentType,
			jsonAsJavaScript,
			roundtrips ? null : originalStringRepr,
			traditional
		];
	}
	if (contentType === "application/x-www-form-urlencoded") {
		const [queryList, queryDict] = parseQueryString(data);
		if (queryList) {
			if (eq(exactContentType, "application/x-www-form-urlencoded; charset=utf-8")) exactContentType = null;
			let queryObj;
			[queryObj, traditional] = serializeQuery$1([queryList, queryDict], imports);
			return [
				exactContentType,
				indent$1(queryObj),
				null,
				traditional
			];
		}
	}
	return [
		exactContentType,
		originalStringRepr,
		null,
		traditional
	];
}
function getDataString$8(data, contentType, exactContentType, imports) {
	let dataString = null;
	let commentedOutDataString = null;
	let traditional = false;
	try {
		[exactContentType, dataString, commentedOutDataString, traditional] = _getDataString$4(data, contentType, exactContentType, imports);
	} catch (_a) {}
	if (!dataString) dataString = repr$22(data, imports);
	return [
		exactContentType,
		dataString,
		commentedOutDataString,
		traditional
	];
}
function getFormString$1(multipartUploads, imports) {
	let code = "const form = new FormData();\n";
	for (const m of multipartUploads) {
		code += "form.append(" + repr$22(m.name, imports) + ", ";
		if ("contentFile" in m) {
			addImport(imports, "* as fs", "fs");
			if (eq(m.contentFile, "-")) code += "fs.readFileSync(0).toString()";
			else code += "fs.readFileSync(" + repr$22(m.contentFile, imports) + ")";
			if ("filename" in m && m.filename) code += ", " + repr$22(m.filename, imports);
		} else code += repr$22(m.content, imports);
		code += ");\n";
	}
	code += "\n";
	return code;
}
function _toJavaScriptJquery(requests, warnings = []) {
	var _a;
	const request = getFirst(requests, warnings);
	const imports = [];
	let code = "";
	const nonDataMethods = ["GET", "HEAD"];
	const method = request.urls[0].method;
	const methodStr = method.toString();
	if (!eq(request.urls[0].method.toUpperCase(), method)) warnings.push(["method-case", "jQuery uppercases the method, so it will be changed to " + JSON.stringify(method.toUpperCase().toString())]);
	const contentType = request.headers.getContentType();
	let exactContentType = request.headers.get("content-type");
	request.headers.delete("content-type");
	let url = request.urls[0].url;
	let dataString = null;
	let commentedOutDataString = null;
	let traditional = false;
	if (request.multipartUploads) {
		code += getFormString$1(request.multipartUploads, imports);
		dataString = "form";
		warnings.push(["multipart-form", "jQuery doesn't support sending FormData yet"]);
	} else if (request.data) {
		[exactContentType, dataString, commentedOutDataString, traditional] = getDataString$8(request.data, contentType, exactContentType, imports);
		if (commentedOutDataString) commentedOutDataString = "  // data: " + commentedOutDataString + ",\n";
	}
	if (nonDataMethods.includes(methodStr)) {
		if (request.urls[0].queryList) {
			if (dataString) {
				warnings.push(["data-with-get", "jQuery doesn't allow sending data in the body with GET or HEAD requests"]);
				if (commentedOutDataString) commentedOutDataString += "  // data: " + indent$1(commentOut(dedent(dataString))) + ",\n";
				else commentedOutDataString = "  // data: " + indent$1(commentOut(dedent(dataString))) + ",\n";
			}
			[dataString, traditional] = serializeQuery$1([request.urls[0].queryList, (_a = request.urls[0].queryDict) !== null && _a !== void 0 ? _a : null], imports);
			dataString = indent$1(dataString);
			url = request.urls[0].urlWithoutQueryList;
		} else if (request.data || request.multipartUploads) warnings.push(["data-with-get", "jQuery doesn't allow sending data with GET or HEAD requests. The data will be sent in the URL instead"]);
	}
	const needsConfig = !!(request.headers.length || request.urls[0].auth || (request.multipartUploads || request.data) && nonDataMethods.includes(methodStr) || request.timeout || exactContentType !== null && exactContentType !== void 0 || commentedOutDataString || traditional);
	let done = "";
	done += ".done(function(response) {\n";
	done += "  console.log(response);\n";
	done += "});";
	if (!needsConfig && method.isString() && ["GET", "POST"].includes(methodStr)) {
		code += "$." + (methodStr === "GET" ? "get" : "post") + "(";
		code += repr$22(url, imports);
		if (dataString) code += ", " + dedent(dataString);
		code += ")\n";
		code += "  " + indent$1(done) + "\n";
	} else {
		code += "$.ajax({\n";
		code += "  url: " + repr$22(url, imports) + ",\n";
		code += "  crossDomain: true,\n";
		if (methodStr !== "GET") {
			const sentMethod = eq(request.urls[0].method.toUpperCase(), method) ? method.toLowerCase() : method;
			code += "  method: " + repr$22(sentMethod, imports) + ",\n";
		}
		if (request.headers.length) {
			code += "  headers: {\n";
			for (const [key, value] of request.headers) {
				if (value === null) continue;
				code += "    " + repr$22(key, imports) + ": " + repr$22(value, imports) + ",\n";
			}
			if (code.endsWith(",\n")) {
				code = code.slice(0, -2);
				code += "\n";
			}
			code += "  },\n";
		}
		if (exactContentType) code += "  contentType: " + repr$22(exactContentType, imports) + ",\n";
		if (request.urls[0].auth) {
			const [username, password] = request.urls[0].auth;
			code += "  username: " + repr$22(username, imports) + ",\n";
			code += "  password: " + repr$22(password, imports) + ",\n";
		}
		if (commentedOutDataString) code += commentedOutDataString;
		if (dataString) code += "  data: " + dataString + ",\n";
		if (traditional) code += "  traditional: true,\n";
		if (request.timeout) code += "  timeout: " + asParseFloatTimes1000(request.timeout, imports) + ",\n";
		if (code.endsWith(",\n")) {
			code = code.slice(0, -2);
			code += "\n";
		}
		code += "})" + done + "\n";
	}
	let importCode = reprImports(imports);
	if (importCode) importCode += "\n";
	return importCode + code;
}
function toJavaScriptJqueryWarn(curlCommand, warnings = []) {
	return [_toJavaScriptJquery(parse$1(curlCommand, supportedArgs$26, warnings), warnings), warnings];
}
function toJavaScriptJquery(curlCommand) {
	return toJavaScriptJqueryWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/javascript/xhr.js
var supportedArgs$25 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"max-time"
]);
function _getDataString$3(data, contentType, imports) {
	const originalStringRepr = repr$22(data, imports);
	if (contentType === "application/json" && data.isString()) {
		const dataStr = data.toString();
		const parsed = JSON.parse(dataStr);
		if (typeof parsed !== "object" || parsed === null) return [originalStringRepr, null];
		const roundtrips = JSON.stringify(parsed) === dataStr;
		return ["JSON.stringify(" + reprObj(parsed, 1) + ")", roundtrips ? null : originalStringRepr];
	}
	if (contentType === "application/x-www-form-urlencoded") {
		const [queryList, queryDict] = parseQueryString(data);
		if (queryList) return [toURLSearchParams([queryList, queryDict], imports), null];
	}
	return [originalStringRepr, null];
}
function getDataString$7(data, contentType, imports) {
	let dataString = null;
	let commentedOutDataString = null;
	try {
		[dataString, commentedOutDataString] = _getDataString$3(data, contentType, imports);
	} catch (_a) {}
	if (!dataString) dataString = repr$22(data, imports);
	return [dataString, commentedOutDataString];
}
function _toJavaScriptXHR(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const imports = [];
	let code = "";
	const nonDataMethods = ["GET", "HEAD"];
	const method = request.urls[0].method;
	const methodStr = method.toString();
	if (!eq(request.urls[0].method.toUpperCase(), method)) warnings.push(["method-case", "XHR uppercases the method, so it will be changed to " + JSON.stringify(method.toUpperCase().toString())]);
	const hasData = request.data || request.multipartUploads;
	const url = request.urls[0].url;
	const contentType = request.headers.getContentType();
	if (request.multipartUploads) code += getFormString$1(request.multipartUploads, imports);
	else if (request.data) {
		const [dataString, commentedOutDataString] = getDataString$7(request.data, contentType, imports);
		if (commentedOutDataString) code += "// const data = " + commentedOutDataString + ";\n";
		if (dataString) code += "const data = " + dedent(dataString) + ";\n\n";
	}
	if (nonDataMethods.includes(methodStr) && hasData) warnings.push(["data-with-get", "XHR doesn't send data with GET or HEAD requests"]);
	code += "let xhr = new XMLHttpRequest();\n";
	code += "xhr.withCredentials = true;\n";
	code += "xhr.open(";
	const openArgs = [repr$22(method, imports), repr$22(url, imports)];
	if (request.urls[0].auth) {
		const [username, password] = request.urls[0].auth;
		openArgs.push("true", repr$22(username, imports), repr$22(password, imports));
		code += "\n  ";
		code += openArgs.join(",\n  ");
		code += "\n";
	} else code += openArgs.join(", ");
	code += ");\n";
	if (request.headers.length) for (const [key, value] of request.headers) {
		if (value === null) continue;
		code += "xhr.setRequestHeader(" + repr$22(key, imports) + ", " + repr$22(value, imports) + ");\n";
	}
	if (request.timeout) code += "xhr.timeout = " + asParseFloatTimes1000(request.timeout, imports) + ";\n";
	code += "\n";
	code += "xhr.onload = function() {\n";
	code += "  console.log(xhr.response);\n";
	code += "};\n";
	code += "\n";
	if (request.multipartUploads) code += "xhr.send(form);\n";
	else if (request.data) code += "xhr.send(data);\n";
	else code += "xhr.send();\n";
	let importCode = reprImports(imports);
	if (importCode) importCode += "\n";
	return importCode + code;
}
function toJavaScriptXHRWarn(curlCommand, warnings = []) {
	return [_toJavaScriptXHR(parse$1(curlCommand, supportedArgs$25, warnings), warnings), warnings];
}
function toJavaScriptXHR(curlCommand) {
	return toJavaScriptXHRWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/json.js
var supportedArgs$24 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"insecure",
	"no-insecure",
	"form",
	"form-string",
	"compressed",
	"location",
	"no-location",
	"location-trusted",
	"no-location-trusted",
	"max-redirs",
	"output",
	"include",
	"proxy",
	"max-time",
	"connect-timeout",
	"anyauth",
	"no-anyauth",
	"digest",
	"no-digest",
	"aws-sigv4",
	"negotiate",
	"no-negotiate",
	"delegation",
	"ntlm",
	"no-ntlm",
	"ntlm-wb",
	"no-ntlm-wb"
]);
function getDataString$6(request) {
	if (!request.data) return {};
	const contentType = request.headers.getContentType();
	if (contentType === "application/json") try {
		return JSON.parse(request.data.toString());
	} catch (e) {}
	if (contentType === "application/x-www-form-urlencoded") {
		const [parsedQuery, parsedQueryDict] = parseQueryString(request.data);
		if (parsedQueryDict) return Object.fromEntries(parsedQueryDict.map((param) => [param[0].toString(), Array.isArray(param[1]) ? param[1].map((v) => v.toString()) : param[1].toString()]));
		if (parsedQuery) return Object.fromEntries(parsedQuery.map((param) => [param[0].toString(), param[1].toString()]));
	}
	return request.data.toString();
}
function getFilesString$3(request) {
	if (!request.multipartUploads) return;
	const data = {
		files: {},
		data: {}
	};
	for (const m of request.multipartUploads) if ("contentFile" in m) data.files[m.name.toString()] = m.contentFile.toString();
	else data.data[m.name.toString()] = m.content.toString();
	return {
		files: Object.keys(data.files).length ? data.files : void 0,
		data: Object.keys(data.data).length ? data.data : void 0
	};
}
function _toJsonObject(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const requestUrl = request.urls[0];
	const requestJson = {
		url: (requestUrl.queryDict ? requestUrl.urlWithoutQueryList : requestUrl.url).toString().replace(/\/$/, ""),
		raw_url: requestUrl.url.toString(),
		method: requestUrl.method.toLowerCase().toString()
	};
	if (request.cookies) requestJson.cookies = Object.fromEntries(request.cookies.map((c) => [c[0].toString(), c[1].toString()]));
	if (request.headers.length) {
		const headers = request.headers.headers.filter((h) => h[1] !== null).map((h) => [h[0].toString(), h[1].toString()]);
		requestJson.headers = Object.fromEntries(headers);
	}
	if (requestUrl.queryDict) requestJson.queries = Object.fromEntries(requestUrl.queryDict.map((q) => [q[0].toString(), Array.isArray(q[1]) ? q[1].map((qq) => qq.toString()) : q[1].toString()]));
	if (request.data) requestJson.data = getDataString$6(request);
	else if (request.multipartUploads) Object.assign(requestJson, getFilesString$3(request));
	if (request.compressed) requestJson.compressed = true;
	if (request.insecure) requestJson.insecure = false;
	if (request.include) requestJson.include = true;
	if (requestUrl.auth) {
		const [user, password] = requestUrl.auth;
		requestJson.auth = {
			user: user.toString(),
			password: password.toString()
		};
		if (request.authType) requestJson.auth_type = request.authType;
	}
	if (request.awsSigV4) requestJson.aws_sigv4 = request.awsSigV4.toString();
	if (request.delegation) requestJson.delegation = request.delegation.toString();
	if (Object.prototype.hasOwnProperty.call(request, "followRedirects")) {
		requestJson.follow_redirects = request.followRedirects;
		if (request.maxRedirects) requestJson.max_redirects = parseInt(request.maxRedirects.toString(), 10);
	}
	if (request.proxy) requestJson.proxy = request.proxy.toString();
	if (request.timeout) requestJson.timeout = parseFloat(request.timeout.toString());
	if (request.connectTimeout) requestJson.connect_timeout = parseFloat(request.connectTimeout.toString());
	if (requestUrl.output) requestJson.output = requestUrl.output.toString();
	return requestJson;
}
function toJsonObjectWarn(curlCommand, warnings = []) {
	return [_toJsonObject(parse$1(curlCommand, supportedArgs$24, warnings), warnings), warnings];
}
function toJsonObject(curlCommand) {
	return toJsonObjectWarn(curlCommand)[0];
}
function _toJsonString(requests, warnings = []) {
	const requestJson = _toJsonObject(requests, warnings);
	return JSON.stringify(Object.keys(requestJson).length ? requestJson : "{}", null, 4) + "\n";
}
function toJsonStringWarn(curlCommand, warnings = []) {
	return [_toJsonString(parse$1(curlCommand, supportedArgs$24, warnings), warnings), warnings];
}
function toJsonString(curlCommand) {
	return toJsonStringWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/julia.js
var supportedArgs$23 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"max-time",
	"no-compressed",
	"insecure",
	"no-insecure",
	"upload-file",
	"connect-timeout",
	"timeout",
	"retry",
	"location",
	"max-redirs",
	"form",
	"form-string"
]);
var regexEscape$7 = /\$|\\|"|\p{C}|[^ \P{Z}]/gu;
var regexHexDigit = /[0-9a-fA-F]/;
function reprStr$11(s) {
	return "\"" + s.replace(regexEscape$7, (c, index, string) => {
		switch (c) {
			case "$": return "\\$";
			case "\\": return "\\\\";
			case "\x07": return "\\a";
			case "\b": return "\\b";
			case "\f": return "\\f";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\v": return "\\v";
			case "\"": return "\\\"";
		}
		const hex = c.codePointAt(0).toString(16);
		if (hex.length <= 2) return "\\x" + hex.padStart(2, "0");
		if (hex.length <= 4) return "\\u" + hex.padStart(4, "0");
		if (regexHexDigit.test(string.charAt(index + 1))) return "\\U" + hex.padStart(8, "0");
		return "\\U" + hex;
	}) + "\"";
}
function repr$12(w) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$11(t));
	else if (t.type === "variable") args.push("ENV[" + reprStr$11(t.value) + "]");
	else args.push("read(`" + t.value.toString() + "`, String)");
	return args.join(" * ");
}
function jsonAsJulia(obj, indent = 0) {
	if (isLosslessNumber(obj)) return stringify(obj);
	switch (typeof obj) {
		case "string": return reprStr$11(obj);
		case "number":
			if (!isFinite(obj)) throw new CCError("found Infitiny in JSON");
			return obj.toString();
		case "boolean": return obj.toString();
		case "object":
			if (obj === null) return "nothing";
			if (Array.isArray(obj)) {
				if (obj.length === 0) return "[]";
				let s = "[\n";
				for (const item of obj) s += " ".repeat(indent + 4) + jsonAsJulia(item, indent + 4) + ",\n";
				if (s.endsWith(",\n")) s = s.slice(0, -2) + "\n";
				s += " ".repeat(indent) + "]";
				return s;
			}
			if (Object.keys(obj).length === 0) return "Dict()";
			{
				let s = "Dict(\n";
				for (const [k, v] of Object.entries(obj)) s += " ".repeat(indent + 4) + reprStr$11(k) + " => " + jsonAsJulia(v, indent + 4) + ",\n";
				if (s.endsWith(",\n")) s = s.slice(0, -2) + "\n";
				s += " ".repeat(indent) + ")";
				return s;
			}
		default: throw new CCError("unexpected object type that shouldn't appear in JSON: " + typeof obj);
	}
}
function formatData$1(request, imports) {
	if (!request.dataArray) return ["", ""];
	const contentType = request.headers.getContentType();
	if (request.dataArray && request.dataArray.length === 1 && request.dataArray[0] instanceof Word && request.dataArray[0].isString()) {
		if (contentType === "application/json") try {
			const result = jsonAsJulia(parse(request.dataArray[0].toString()));
			imports.add("JSON");
			return [result, "JSON.json(body)"];
		} catch (_a) {}
		else if (contentType === "application/x-www-form-urlencoded") {
			const [queryList] = parseQueryString(request.dataArray[0]);
			if (queryList) {
				let code = "Dict(\n";
				for (const [k, v] of queryList) {
					if (v === null) continue;
					code += "    " + repr$12(k) + " => " + repr$12(v) + ",\n";
				}
				if (code.endsWith(",\n")) code = code.slice(0, -2) + "\n";
				code += ")";
				return [code, "body"];
			}
		}
	}
	const formattedItems = [];
	for (const item of request.dataArray) if (item instanceof Word) formattedItems.push(repr$12(item));
	else {
		let formattedItem = "";
		if (item.name) formattedItem += repr$12(mergeWords(item.name, "=")) + " * ";
		const filename = eq(item.filename, "-") ? "stdin" : repr$12(item.filename);
		if (item.filetype === "data") formattedItem += "replace(read(" + filename + ", String), \"\\n\" => \"\")";
		else formattedItem += "read(" + filename + ", String)";
		formattedItems.push(formattedItem);
	}
	return [formattedItems.join(" * \n    "), "body"];
}
function _toJulia(requests, warnings = []) {
	const request = getFirst(requests, warnings, { dataReadsFile: true });
	let code = "";
	const imports = /* @__PURE__ */ new Set(["HTTP"]);
	const methods = [
		"GET",
		"POST",
		"PUT",
		"DELETE",
		"PATCH",
		"HEAD"
	];
	const method = request.urls[0].method;
	let fn = "HTTP.request";
	const args = [];
	if (method.isString() && methods.includes(method.toString())) fn = "HTTP." + method.toString().toLowerCase();
	else args.push(repr$12(method));
	let url = repr$12(request.urls[0].url);
	let hasQuery = false;
	if (request.urls[0].queryList) {
		code += "query = [\n";
		for (const [k, v] of request.urls[0].queryList) code += "    " + repr$12(k) + " => " + repr$12(v) + ",\n";
		if (code.endsWith(",\n")) code = code.slice(0, -2) + "\n";
		code += "]\n\n";
		url = repr$12(request.urls[0].urlWithoutQueryList);
		hasQuery = true;
	}
	args.push(url);
	const hasHeaders = request.headers.length || request.urls[0].auth;
	if (hasHeaders) {
		code += "headers = Dict(\n";
		for (const [k, v] of request.headers) {
			if (v === null) continue;
			code += "    " + repr$12(k) + " => " + repr$12(v) + ",\n";
		}
		if (request.urls[0].auth) {
			code += "    \"Authorization\" => \"Basic \" * base64encode(" + repr$12(mergeWords(request.urls[0].auth[0], ":", request.urls[0].auth[1])) + "),\n";
			imports.add("Base64");
		}
		if (code.endsWith(",\n")) code = code.slice(0, -2) + "\n";
		code += ")\n\n";
		args.push("headers");
	}
	let bodyArg = null;
	if (request.urls[0].uploadFile) {
		if (eq(request.urls[0].uploadFile, "-")) bodyArg = "stdin";
		else {
			code += "body = open(" + repr$12(request.urls[0].uploadFile) + ", \"r\")\n\n";
			bodyArg = "body";
		}
	} else if (request.multipartUploads) {
		code += "form = HTTP.Form(\n";
		code += "    Dict(\n";
		for (const f of request.multipartUploads) {
			code += "        " + repr$12(f.name) + " => ";
			if ("content" in f) code += repr$12(f.content) + ",\n";
			else if (!f.contentType && f.filename && eq(f.contentFile, f.filename)) code += "open(" + repr$12(f.contentFile) + "),\n";
			else if (!f.filename) code += "read(" + repr$12(f.contentFile) + ", String),\n";
			else {
				code += "HTTP.Multipart(";
				if (eq(f.contentFile, f.filename)) code += repr$12(f.filename);
				else code += repr$12(f.contentFile);
				code += ", open(" + repr$12(f.contentFile) + ")";
				if (f.contentType) code += ", " + repr$12(f.contentType);
				code += "),\n";
			}
		}
		if (code.endsWith(",\n")) code = code.slice(0, -2) + "\n";
		code += "    )\n";
		code += ")\n\n";
		bodyArg = "form";
	} else if (request.dataArray && request.dataArray.length) {
		let bodyCode;
		[bodyCode, bodyArg] = formatData$1(request, imports);
		code += "body = " + bodyCode + "\n\n";
	}
	if (bodyArg) {
		if (!hasHeaders) args.push("[]");
		args.push(bodyArg);
	}
	if (hasQuery) args.push("query=query");
	if (request.timeout) {
		args.push("readtimeout=" + request.timeout.toString());
		warnings.push(["not-read-timeout", "curl has no read timeout, using Julia's `readtimeout` instead"]);
	}
	if (request.compressed === false) args.push("decompress=false");
	if (request.retry) args.push("retries=" + request.retry.toString());
	if (request.followRedirects === false) args.push("redirect=false");
	if (request.maxRedirects) args.push("redirect_limit=" + request.maxRedirects.toString());
	if (request.insecure) args.push("require_ssl_verification=false");
	if (request.verbose) args.push("verbose=1");
	code += "resp = " + fn + "(";
	const oneLineArgs = args.join(", ");
	if ((fn === "HTTP.request" && args.length > 2 || fn !== "HTTP.request" && args.length > 1) && oneLineArgs.length > 70) {
		code += "\n    " + args.join(",\n    ");
		code += "\n)\n";
	} else code += oneLineArgs + ")\n";
	let importCode = "";
	if (imports.size) importCode = "using " + Array.from(imports).sort().join(", ") + "\n\n";
	return importCode + code;
}
function toJuliaWarn(curlCommand, warnings = []) {
	return [_toJulia(parse$1(curlCommand, supportedArgs$23, warnings), warnings), warnings];
}
function toJulia(curlCommand) {
	return toJuliaWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/kotlin.js
var supportedArgs$22 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"max-time",
	"connect-timeout",
	"location",
	"location-trusted",
	"upload-file",
	"form",
	"form-string"
]);
var regexEscape$6 = /\$|"|\\|\p{C}|[^ \P{Z}]/gu;
var regexDigit$1 = /[0-9]/;
function reprStr$10(s) {
	return "\"" + s.replace(regexEscape$6, (c, index, string) => {
		switch (c) {
			case "$": return "\\$";
			case "\\": return "\\\\";
			case "\b": return "\\b";
			case "\f": return "\\f";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\"": return "\\\"";
		}
		if (c.length === 2) {
			const first = c.charCodeAt(0);
			const second = c.charCodeAt(1);
			return "\\u" + first.toString(16).padStart(4, "0") + "\\u" + second.toString(16).padStart(4, "0");
		}
		if (c === "\0" && !regexDigit$1.test(string.charAt(index + 1))) return "\\0";
		return "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0");
	}) + "\"";
}
function repr$11(w, imports) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$10(t));
	else if (t.type === "variable") {
		args.push("System.getenv(" + reprStr$10(t.value) + ") ?: \"\"");
		imports.add("java.lang.System");
	} else {
		args.push("exec(" + reprStr$10(t.value) + ")");
		imports.add("java.lang.Runtime");
		imports.add("java.util.Scanner");
	}
	return args.join(" + ");
}
function _toKotlin(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const url = request.urls[0];
	const imports = /* @__PURE__ */ new Set([
		"java.io.IOException",
		"okhttp3.OkHttpClient",
		"okhttp3.Request"
	]);
	let kotlinCode = "";
	kotlinCode += "val client = OkHttpClient()";
	const clientLines = [];
	if (request.timeout) {
		clientLines.push("  .callTimeout(" + request.timeout.toString() + ", TimeUnit.SECONDS)\n");
		imports.add("java.util.concurrent.TimeUnit");
	}
	if (request.connectTimeout) {
		clientLines.push("  .connectTimeout(" + request.connectTimeout.toString() + ", TimeUnit.SECONDS)\n");
		imports.add("java.util.concurrent.TimeUnit");
	}
	if (request.followRedirects === false) {
		clientLines.push("  .followRedirects(false)\n");
		clientLines.push("  .followSslRedirects(false)\n");
	}
	if (clientLines.length) {
		kotlinCode += ".newBuilder()\n";
		for (const line of clientLines) kotlinCode += line;
		kotlinCode += "  .build()";
	}
	kotlinCode += "\n\n";
	if (url.auth) {
		const [name, password] = url.auth;
		kotlinCode += "val credential = Credentials.basic(" + repr$11(name, imports) + ", " + repr$11(password, imports) + ");\n\n";
		imports.add("okhttp3.Credentials");
		if (request.authType !== "basic") warnings.push(["okhttp-unsupported-auth-type", "OkHttp doesn't support auth type " + request.authType]);
	}
	const methodCallArgs = [];
	const contentType = request.headers.getContentType();
	const exactContentType = request.headers.get("content-type");
	if (url.uploadFile) {
		if (eq(url.uploadFile, "-") || eq(url.uploadFile, ".")) warnings.push(["upload-stdin", "uploading from stdin isn't supported"]);
		if (exactContentType) {
			kotlinCode += "val MEDIA_TYPE = " + repr$11(exactContentType, imports) + ".toMediaType()\n\n";
			imports.add("okhttp3.MediaType.Companion.toMediaType");
		}
		methodCallArgs.push("file.asRequestBody(MEDIA_TYPE)");
		kotlinCode += "val file = File(" + repr$11(url.uploadFile, imports) + ")\n\n";
		imports.add("java.io.File");
		imports.add("okhttp3.RequestBody.Companion.asRequestBody");
	} else if (request.multipartUploads) {
		methodCallArgs.push("requestBody");
		kotlinCode += "val requestBody = MultipartBody.Builder()\n";
		kotlinCode += "  .setType(MultipartBody.FORM)\n";
		for (const m of request.multipartUploads) {
			const args = [repr$11(m.name, imports)];
			if ("content" in m) args.push(repr$11(m.content, imports));
			else if ("filename" in m && m.filename) {
				args.push(repr$11(m.filename, imports));
				args.push("File(" + repr$11(m.contentFile, imports) + ").asRequestBody()");
				imports.add("java.io.File");
				imports.add("okhttp3.RequestBody.Companion.asRequestBody");
			} else args.push("Files.readAllBytes(" + repr$11(m.contentFile, imports) + ")");
			kotlinCode += "  .addFormDataPart(" + args.join(", ") + ")\n";
		}
		kotlinCode += "  .build()\n\n";
		imports.add("okhttp3.MultipartBody");
	} else if (request.dataArray && request.dataArray.length === 1 && !(request.dataArray[0] instanceof Word) && !request.dataArray[0].name) {
		if (exactContentType) {
			kotlinCode += "val MEDIA_TYPE = " + repr$11(exactContentType, imports) + ".toMediaType()\n\n";
			imports.add("okhttp3.MediaType.Companion.toMediaType");
		}
		methodCallArgs.push("file.asRequestBody(MEDIA_TYPE)");
		imports.add("okhttp3.RequestBody.Companion.asRequestBody");
		kotlinCode += "val file = File(" + repr$11(request.dataArray[0].filename, imports) + ")\n\n";
		imports.add("java.io.File");
	} else if (request.data) {
		if (contentType === "application/x-www-form-urlencoded") {
			const [queryList] = parseQueryString(request.data);
			if (!queryList) {
				if (exactContentType) {
					kotlinCode += "val MEDIA_TYPE = " + repr$11(exactContentType, imports) + ".toMediaType()\n\n";
					imports.add("okhttp3.MediaType.Companion.toMediaType");
				}
				methodCallArgs.push("requestBody.toRequestBody(MEDIA_TYPE)");
				imports.add("okhttp3.RequestBody.Companion.toRequestBody");
				kotlinCode += "val requestBody = " + repr$11(request.data, imports) + "\n\n";
			} else {
				methodCallArgs.push("formBody");
				kotlinCode += "val formBody = FormBody.Builder()\n";
				for (const [name, value] of queryList) kotlinCode += "  .add(" + repr$11(name, imports) + ", " + repr$11(value, imports) + ")\n";
				kotlinCode += "  .build()\n\n";
				imports.add("okhttp3.FormBody");
			}
		} else {
			if (exactContentType) {
				kotlinCode += "val MEDIA_TYPE = " + repr$11(exactContentType, imports) + ".toMediaType()\n\n";
				imports.add("okhttp3.MediaType.Companion.toMediaType");
			}
			methodCallArgs.push("requestBody.toRequestBody(MEDIA_TYPE)");
			kotlinCode += "val requestBody = " + repr$11(request.data, imports) + "\n\n";
			imports.add("okhttp3.RequestBody.Companion.toRequestBody");
		}
	}
	kotlinCode += "val request = Request.Builder()\n";
	kotlinCode += "  .url(" + repr$11(url.url, imports) + ")\n";
	const methods = [
		"DELETE",
		"GET",
		"HEAD",
		"PATCH",
		"POST",
		"PUT"
	];
	const dataMethods = [
		"DELETE",
		"PATCH",
		"POST",
		"PUT"
	];
	const requiredDataMethods = [
		"PATCH",
		"POST",
		"PUT"
	];
	const method = url.method;
	const methodStr = url.method.toString();
	let methodCall = "method";
	if (!method.isString() || !methods.includes(methodStr) || methodCallArgs.length && !dataMethods.includes(methodStr) || !methodCallArgs.length && requiredDataMethods.includes(methodStr)) {
		if (!methodCallArgs.length) {
			methodCallArgs.push("\"\".toRequestBody()");
			imports.add("okhttp3.RequestBody.Companion.toRequestBody");
		}
		methodCallArgs.unshift(repr$11(method, imports));
	} else {
		if (methodStr === "DELETE" && !methodCallArgs.length) {
			methodCallArgs.push("\"\".toRequestBody()");
			imports.add("okhttp3.RequestBody.Companion.toRequestBody");
		}
		methodCall = method.toString().toLowerCase();
	}
	if (methodCall !== "get") kotlinCode += "  ." + methodCall + "(" + methodCallArgs.join(", ") + ")\n";
	if (request.headers.length) for (const [headerName, headerValue] of request.headers) {
		if (headerValue === null) continue;
		kotlinCode += "  .header(" + repr$11(headerName, imports) + ", " + repr$11(headerValue, imports) + ")\n";
	}
	if (url.auth) {
		const authHeader = request.headers.lowercase ? "authorization" : "Authorization";
		kotlinCode += "  .header(\"" + authHeader + "\", credential)\n";
	}
	kotlinCode += "  .build()\n";
	kotlinCode += "\n";
	kotlinCode += "client.newCall(request).execute().use { response ->\n";
	kotlinCode += "  if (!response.isSuccessful) throw IOException(\"Unexpected code $response\")\n";
	kotlinCode += "  response.body!!.string()\n";
	kotlinCode += "}\n";
	let preambleCode = "";
	for (const imp of Array.from(imports).sort()) preambleCode += "import " + imp + "\n";
	if (imports.size) preambleCode += "\n";
	if (imports.has("java.lang.Runtime")) {
		preambleCode += "fun exec(cmd: String): String {\n";
		preambleCode += "  try {\n";
		preambleCode += "    val p = Runtime.getRuntime().exec(cmd)\n";
		preambleCode += "    p.waitFor()\n";
		preambleCode += "    val s = Scanner(p.getInputStream()).useDelimiter(\"\\\\A\")\n";
		preambleCode += "    return s.hasNext() ? s.next() : \"\"\n";
		preambleCode += "  } catch (Exception e) {\n";
		preambleCode += "    return \"\"\n";
		preambleCode += "  }\n";
		preambleCode += "}\n";
		preambleCode += "\n";
	}
	return preambleCode + kotlinCode;
}
function toKotlinWarn(curlCommand, warnings = []) {
	return [_toKotlin(parse$1(curlCommand, supportedArgs$22, warnings), warnings), warnings];
}
function toKotlin(curlCommand) {
	return toKotlinWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/lua.js
var supportedArgs$21 = /* @__PURE__ */ new Set([...COMMON_SUPPORTED_ARGS]);
function reprStr$9(s) {
	if (s.includes("\"") && !s.includes("'")) return reprStr$14(s, "'");
	return reprStr$14(s, "\"");
}
function repr$10(w) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$9(t));
	else if (t.type === "variable") args.push("os.getenv(" + reprStr$9(t.value) + ")");
	else args.push("io.popen(" + reprStr$9(t.value) + "):read(\"*a\")");
	return args.join(" .. ");
}
var VALID_KEY = /^[a-zA-Z_][a-zA-Z0-9_]*$/;
function reprKey(key) {
	if (key instanceof Word) {
		if (key.isString() && VALID_KEY.test(key.toString())) return key.toString();
		return "[" + repr$10(key) + "]";
	}
	if (VALID_KEY.test(key)) return key;
	return "[" + reprStr$9(key) + "]";
}
function jsonToLua(data, indent = 0) {
	if (typeof data === "string") return reprStr$9(data);
	if (typeof data === "number") return data.toString();
	if (typeof data === "boolean") return data ? "true" : "false";
	if (data === null) return "nil";
	if (Array.isArray(data)) {
		if (data.length === 0) return "{}";
		let code = "{\n";
		for (const item of data) code += "	".repeat(indent + 1) + jsonToLua(item, indent + 1) + ",\n";
		if (code.endsWith(",\n")) code = code.slice(0, -2) + "\n";
		code += "	".repeat(indent) + "}";
		return code;
	}
	if (typeof data === "object") {
		const entries = Object.entries(data);
		if (entries.length === 0) return "{}";
		let code = "{\n";
		for (const [key, value] of entries) code += "	".repeat(indent + 1) + reprKey(key) + " = " + jsonToLua(value, indent + 1) + ",\n";
		if (code.endsWith(",\n")) code = code.slice(0, -2) + "\n";
		code += "	".repeat(indent) + "}";
		return code;
	} else throw new Error("Unsupported JSON type: " + typeof data);
}
function _toLua(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const imports = /* @__PURE__ */ new Set(["http"]);
	let code = "";
	code += "local body, code, headers, status = http.request";
	if (eq(request.urls[0].method, "GET") && !request.data && !request.headers.length && !request.urls[0].auth) code += "(" + repr$10(request.urls[0].originalUrl) + ")\n";
	else if (eq(request.urls[0].method, "POST") && request.data && !request.urls[0].auth && request.headers.length === 1 && request.headers.has("content-type") && eq(request.headers.get("content-type"), "application/x-www-form-urlencoded")) {
		code += "(\n";
		code += "	" + repr$10(request.urls[0].originalUrl) + "\n";
		code += "	" + repr$10(request.data) + "\n";
		code += ")\n";
	} else {
		code += "{\n";
		if (!eq(request.urls[0].method, "GET")) code += "	method = " + repr$10(request.urls[0].method) + ",\n";
		code += "	url = " + repr$10(request.urls[0].originalUrl) + ",\n";
		if (request.data) {
			code += "	source = ltn12.source.string(";
			if (request.headers.getContentType() === "application/json" && request.data.isString()) try {
				code += "json.encode(" + jsonToLua(JSON.parse(request.data.toString()), 1) + ")";
				imports.add("json");
			} catch (e) {
				code += repr$10(request.data);
			}
			else code += repr$10(request.data);
			code += "),\n";
			imports.add("ltn12");
		}
		if (request.headers.length > 0 || request.urls[0].auth) {
			code += "	headers = {\n";
			for (const [name, value] of request.headers) {
				if (value === null) continue;
				code += "		" + reprKey(name) + " = " + repr$10(value) + ",\n";
			}
			if (request.urls[0].auth) {
				code += "		authentication = \"Basic \" .. (mime.b64(" + repr$10(joinWords(request.urls[0].auth, ":")) + ")),\n";
				imports.add("mime");
			}
			if (code.endsWith(",\n")) code = code.slice(0, -2) + "\n";
			code += "	},\n";
		}
		if (code.endsWith(",\n")) code = code.slice(0, -2) + "\n";
		code += "}\n";
	}
	let importCode = "";
	if (imports.size) for (const imp of Array.from(imports).sort()) if (imp === "http") importCode += "local http = require(\"socket.http\")\n";
	else importCode += "local " + imp + " = require(\"" + imp + "\")\n";
	return importCode + "\n" + code;
}
function toLuaWarn(curlCommand, warnings = []) {
	return [_toLua(parse$1(curlCommand, supportedArgs$21, warnings), warnings), warnings];
}
function toLua(curlCommand) {
	return toLuaWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/matlab/common.js
var regexEscape$5 = /(\p{C}|[^ \P{Z}])/gu;
function strToParts(s) {
	if (!s) return ["''"];
	return s.replace(/'/g, "''").split(regexEscape$5).filter((x) => x).flatMap((x) => {
		if (x.match(regexEscape$5)) {
			if (x.length === 1) switch (x) {
				case "\x07": return "sprintf('\\a')";
				case "\b": return "sprintf('\\b')";
				case "\f": return "sprintf('\\f')";
				case "\n": return "newline";
				case "\r": return "sprintf('\\r')";
				case "	": return "sprintf('\\t')";
				case "\v": return "sprintf('\\v')";
				default: return `char(${x.charCodeAt(0)})`;
			}
			else return [`char(${x.charCodeAt(0)})`, `char(${x.charCodeAt(1)})`];
		}
		return "'" + x + "'";
	});
}
function joinParts(parts) {
	if (parts.length > 1) return "[" + parts.join(" ") + "]";
	if (parts.length === 0) return "''";
	return parts[0];
}
function reprStr$8(s) {
	return joinParts(strToParts(s));
}
function repr$9(w) {
	if (w === null || w.length === 0) return "''";
	let parts = [];
	for (const t of w.tokens) if (typeof t === "string") parts = parts.concat(strToParts(t));
	else if (t.type === "variable") parts.push("getenv(" + reprStr$8(t.value) + ")");
	else parts.push("system(" + reprStr$8(t.value) + "){2}");
	return joinParts(parts);
}
function setVariableValue(outputVariable, value, termination) {
	let result = "";
	if (outputVariable) result += outputVariable + " = ";
	result += value;
	result += typeof termination === "undefined" || termination === null ? ";" : termination;
	return result;
}
function callFunction(outputVariable, functionName, params, termination) {
	let functionCall = functionName + "(";
	if (Array.isArray(params)) {
		const singleLine = params.map((x) => Array.isArray(x) ? x.join(", ") : x).join(", ");
		const skipToNextLine = "...\n" + " ".repeat(4);
		let multiLine = skipToNextLine;
		multiLine += params.map((x) => Array.isArray(x) ? x.join(", ") : x).join("," + skipToNextLine);
		multiLine += "...\n";
		const combinedSingleLineLength = [
			outputVariable,
			functionName,
			singleLine
		].map((x) => x ? x.length : 0).reduce((x, y) => x + y) + (outputVariable ? 3 : 0) + 2 + (termination ? termination.length : 1);
		functionCall += combinedSingleLineLength < 120 ? singleLine : multiLine;
	} else functionCall += params;
	functionCall += ")";
	return setVariableValue(outputVariable, functionCall, termination);
}
function addCellArray(mapping, keysNotToQuote, indentLevel = 1, pairs) {
	if (mapping.length === 0) return "";
	const indentUnit = " ".repeat(4);
	const indent = indentUnit.repeat(indentLevel);
	const indentPrevLevel = indentUnit.repeat(indentLevel - 1);
	const separator = pairs ? ", " : " ";
	let response = "";
	if (!pairs) response += "{";
	if (pairs && mapping.length > 1) response += "...";
	for (const [counter, [key, value]] of mapping.entries()) {
		const k = typeof key === "string" ? reprStr$8(key) : repr$9(key);
		let val;
		if (keysNotToQuote && keysNotToQuote.includes(key.toLowerCase().toString())) val = value.toString();
		else val = typeof value === "string" ? reprStr$8(value) : repr$9(value);
		if (mapping.length > 1) response += "\n" + indent;
		response += k + separator + val;
		if (pairs && mapping.length > 1) {
			if (counter !== mapping.length - 1) response += ",";
			response += "...";
		}
	}
	if (mapping.length > 1) response += "\n" + indentPrevLevel;
	if (!pairs) response += "}";
	return response;
}
function structify(obj, indentLevel) {
	let response = "";
	indentLevel = !indentLevel ? 1 : ++indentLevel;
	const indent = " ".repeat(4 * indentLevel);
	const prevIndent = " ".repeat(4 * (indentLevel - 1));
	if (obj instanceof Array) {
		const list = [];
		let listContainsNumbers = true;
		for (const k in obj) {
			if (listContainsNumbers && typeof obj[k] !== "number") listContainsNumbers = false;
			const value = structify(obj[k], indentLevel);
			list.push(`${value}`);
		}
		if (listContainsNumbers) {
			const listString = list.join(" ");
			response += `[${listString}]`;
		} else {
			list.unshift("{{");
			const listString = list.join(`\n${indent}`);
			response += `${listString}\n${prevIndent}}}`;
		}
	} else if (obj instanceof Object) {
		response += "struct(...";
		let first = true;
		for (const k in obj) if (Object.prototype.hasOwnProperty.call(obj, k)) {
			if (!k[0].match(/[a-z]/i)) throw new CCError("MATLAB structs do not support keys starting with non-alphabet symbols");
			if (first) first = false;
			else response += ",...";
			response += `\n${indent}`;
			response += `'${k}', `;
			response += structify(obj[k], indentLevel);
		}
		response += "...";
		response += `\n${prevIndent})`;
	} else if (typeof obj === "number") response += obj.toString();
	else response += obj === null ? "string(nan)" : reprStr$8(obj);
	return response;
}
function containsBody(request) {
	return Boolean(request.data || request.multipartUploads);
}
function prepareQueryString(request) {
	if (!request.urls[0].queryList) return null;
	return setVariableValue("params", addCellArray(request.urls[0].queryList));
}
function prepareCookies(request) {
	if (!request.cookies) return null;
	return setVariableValue("cookies", addCellArray(request.cookies));
}
var cookieString = "char(join(join(cookies, '='), '; '))";
var paramsString = "char(join(join(params, '='), '&'))";
// node_modules/curlconverter/dist/src/generators/matlab/webservices.js
function isSupportedByWebServices(request) {
	return [
		"get",
		"post",
		"put",
		"delete",
		"patch"
	].includes(request.urls[0].method.toLowerCase().toString()) && !request.multipartUploads && !request.insecure;
}
function setHeader(headers, header, value, lowercase) {
	headers.push([lowercase ? header.toLowerCase() : header, value]);
}
function parseWebOptions(request) {
	const options = {};
	const method = request.urls[0].method.toLowerCase().toString();
	if (method !== "get" && method !== "post") options.RequestMethod = request.urls[0].method.toLowerCase();
	const headers = [];
	const preformattedHeaders = [];
	if (request.urls[0].auth) {
		const [username, password] = request.urls[0].auth;
		if (username.length) {
			options.Username = username;
			options.Password = password;
		} else {
			const authHeader = `['Basic ' matlab.net.base64encode(${repr$9(joinWords(request.urls[0].auth, ":"))})]`;
			setHeader(headers, new Word("Authorization"), new Word(authHeader), request.headers.lowercase);
			preformattedHeaders.push("authorization");
		}
	}
	if (request.headers.length) for (const [header, value] of request.headers) {
		if (value === null) continue;
		switch (header.toLowerCase().toString()) {
			case "user-agent":
				options.UserAgent = value;
				break;
			case "content-type":
				options.MediaType = value;
				break;
			case "cookie":
				if (request.cookies) {
					setHeader(headers, new Word("Cookie"), new Word(cookieString), request.headers.lowercase);
					preformattedHeaders.push("cookie");
				} else setHeader(headers, header, value, request.headers.lowercase);
				break;
			case "accept":
				switch (value.toLowerCase().toString()) {
					case "application/json":
						options.ContentType = "json";
						break;
					case "text/csv":
						options.ContentType = "table";
						break;
					case "text/plain":
					case "text/html":
					case "application/javascript":
					case "application/x-javascript":
					case "application/x-www-form-urlencoded":
						options.ContentType = "text";
						break;
					case "text/xml":
					case "application/xml":
						options.ContentType = "xmldom";
						break;
					case "application/octet-stream":
						options.ContentType = "binary";
						break;
					default: if (value.startsWith("image/")) options.ContentType = "image";
					else if (value.startsWith("audio/")) options.ContentType = "audio";
					else setHeader(headers, header, value, request.headers.lowercase);
				}
				break;
			default: setHeader(headers, header, value, request.headers.lowercase);
		}
	}
	if (headers.length > 0) options.HeaderFields = addCellArray(headers, preformattedHeaders, 1 + (Object.keys(options).length === 0 ? 0 : 1));
	return options;
}
function prepareOptions(request, options) {
	const lines = [];
	if (Object.keys(options).length === 0) return lines;
	const pairValues = addCellArray(Object.entries(options), ["headerfields"], 1, true);
	lines.push(callFunction("options", "weboptions", pairValues));
	return lines;
}
function prepareBasicURI(request) {
	const response = [];
	if (request.urls[0].queryList) {
		response.push(setVariableValue("baseURI", repr$9(request.urls[0].urlWithoutQueryList)));
		response.push(setVariableValue("uri", `[baseURI '?' ${paramsString}]`));
	} else response.push(setVariableValue("uri", repr$9(request.urls[0].url)));
	return response;
}
function prepareBasicData(request) {
	var _a;
	if (request.data && request.data.length === 0) return setVariableValue("body", repr$9(new Word()));
	if (!request.data) return [];
	let response = [];
	if (request.data.charAt(0) === "@") {
		response.push(callFunction("body", "fileread", repr$9(request.data.slice(1))));
		if (!request.isDataBinary) response.push(setVariableValue("body(body==13 | body==10)", "[]"));
	} else if (request.data.isString()) try {
		const jsonData = JSON.parse((_a = request.data) === null || _a === void 0 ? void 0 : _a.toString());
		if (typeof jsonData === "object") {
			let jsonText = structify(jsonData);
			if (!jsonText.startsWith("struct")) jsonText = reprStr$8(jsonText);
			response = setVariableValue("body", jsonText);
		} else response = setVariableValue("body", repr$9(request.data));
	} catch (e) {
		response = setVariableValue("body", repr$9(request.data));
	}
	return response;
}
function prepareWebCall(request, options) {
	const lines = [];
	const webFunction = containsBody(request) ? "webwrite" : "webread";
	const params = ["uri"];
	if (containsBody(request)) params.push("body");
	if (Object.keys(options).length > 0) params.push("options");
	lines.push(callFunction("response", webFunction, params));
	return lines;
}
function toWebServices(request, warnings) {
	let lines = ["%% Web Access using Data Import and Export API"];
	if (!isSupportedByWebServices(request)) {
		lines.push("% This is not possible with the webread/webwrite API");
		return [lines, warnings];
	}
	const options = parseWebOptions(request);
	lines = lines.concat([
		prepareQueryString(request),
		prepareCookies(request),
		prepareBasicURI(request),
		prepareBasicData(request),
		prepareOptions(request, options),
		prepareWebCall(request, options)
	]);
	return [lines, warnings];
}
// node_modules/curlconverter/dist/src/generators/matlab/httpinterface.js
function prepareHeaders(request) {
	if (!request.headers.length) return null;
	const headerStrs = [];
	for (const [key, value] of request.headers) {
		if (value === null) continue;
		const keyStr = key.toLowerCase().toString();
		if (keyStr === "cookie" && request.cookies) {
			const cookieFieldParams = callFunction(null, "cellfun", ["@(x) Cookie(x{:})", callFunction(null, "num2cell", ["cookies", "2"], "")], "");
			headerStrs.push(callFunction(null, "field.CookieField", cookieFieldParams, ""));
		} else if (keyStr === "accept") {
			const accepts = value.split(",");
			if (accepts.length === 1) headerStrs.push(`field.AcceptField(MediaType(${repr$9(value)}))`);
			else {
				let acceptheader = "field.AcceptField([";
				for (const accept of accepts) acceptheader += `\n        MediaType(${repr$9(accept.trim())})`;
				acceptheader += "\n    ])";
				headerStrs.push(acceptheader);
			}
		} else headerStrs.push(`HeaderField(${repr$9(key)}, ${repr$9(value)})`);
	}
	if (headerStrs.length === 1) return setVariableValue("header", headerStrs[0]);
	let header = "[\n";
	header += "    " + headerStrs.join("\n    ") + "\n";
	header += "]'";
	return setVariableValue("header", header);
}
function prepareURI(request) {
	const uriParams = [];
	if (request.urls[0].queryList) {
		uriParams.push(repr$9(request.urls[0].urlWithoutQueryList));
		uriParams.push("QueryParameter(params')");
	} else uriParams.push(repr$9(request.urls[0].url));
	return callFunction("uri", "URI", uriParams);
}
function prepareAuth(request) {
	const options = [];
	const optionsParams = [];
	if (request.urls[0].auth) {
		const [usr, pass] = request.urls[0].auth;
		const userfield = `'Username', ${repr$9(usr)}`;
		const passfield = `'Password', ${repr$9(pass)}`;
		const authparams = (usr.length ? `${userfield}, ` : "") + passfield;
		optionsParams.push(reprStr$8("Credentials"), "cred");
		options.push(callFunction("cred", "Credentials", authparams));
	}
	if (request.insecure) optionsParams.push(reprStr$8("VerifyServerName"), "false");
	if (optionsParams.length > 0) options.push(callFunction("options", "HTTPOptions", optionsParams));
	return options;
}
function prepareMultipartUploads(request) {
	if (!request.multipartUploads) return null;
	const params = [];
	for (const m of request.multipartUploads) {
		const readsFile = "contentFile" in m;
		const fileProvider = prepareDataProvider(readsFile ? m.contentFile.prepend("@") : m.content, null, "", 1, true, !readsFile);
		params.push([repr$9(m.name), fileProvider]);
	}
	return callFunction("body", "MultipartFormProvider", params);
}
function isJsonString(str) {
	try {
		JSON.parse(str);
	} catch (e) {
		return false;
	}
	return true;
}
function prepareDataProvider(value, output, termination, indentLevel, isDataBinary = true, isDataRaw = false) {
	var _a;
	if (!isDataRaw && value.charAt(0) === "@") {
		const filename = value.slice(1);
		if (!isDataBinary) return [callFunction(output, "fileread", repr$9(filename)), setVariableValue(`${output}(${output}==13 | ${output}==10)`, "[]")];
		const extension = ((_a = filename.split(".")[1]) !== null && _a !== void 0 ? _a : "").toLowerCase().toString();
		return callFunction(output, [
			"jpeg",
			"jpg",
			"png",
			"tif",
			"gif"
		].includes(extension) ? "ImageProvider" : "FileProvider", repr$9(filename), termination);
	}
	if (!value.length) return callFunction(output, "FileProvider", "", termination);
	if (value.isString() && isJsonString(value.toString())) {
		const obj = JSON.parse(value.toString());
		try {
			return callFunction(output, "JSONProvider", structify(obj, indentLevel), termination);
		} catch (e) {
			return callFunction(output, "StringProvider", repr$9(value), termination);
		}
	}
	return callFunction(output, "FormProvider", value.split("&").map((x) => x.split("=").map((x) => repr$9(x))), termination);
}
function prepareData(request) {
	if (!request.data || request.multipartUploads) return null;
	if (request.data && request.data.split("&", 2).length > 1) return callFunction("body", "FormProvider", request.data.split("&").map((x) => x.split("=").map((x) => {
		let ans = repr$9(x);
		if (x.isString()) try {
			const jsonData = JSON.parse(x.toString());
			if (typeof jsonData === "object") ans = callFunction(null, "JSONProvider", structify(jsonData, 1), "");
		} catch (e) {}
		return ans;
	})));
	let response = prepareDataProvider(request.data, "body", ";", 0, !!request.isDataBinary, !!request.isDataRaw);
	if (!response) response = setVariableValue("body", repr$9(request.data));
	return response;
}
function prepareRequestMessage(request) {
	const method = request.urls[0].method.toLowerCase();
	let reqMessage = [repr$9(method)];
	if (request.headers.length) reqMessage.push("header");
	if (containsBody(request)) {
		if (reqMessage.length === 1) reqMessage.push("[]");
		reqMessage.push("body");
	}
	if (!request.headers.length && !containsBody(request) && method.toString() === "get") reqMessage = "";
	const params = ["uri.EncodedURI"];
	if (request.urls[0].auth || request.insecure) params.push("options");
	return [callFunction("response", "RequestMessage", reqMessage, callFunction(null, ".send", params))].join("\n");
}
function toHTTPInterface(request, warnings) {
	return [[
		"%% HTTP Interface",
		"import matlab.net.*",
		"import matlab.net.http.*",
		containsBody(request) ? "import matlab.net.http.io.*" : null,
		"",
		prepareQueryString(request),
		prepareCookies(request),
		prepareHeaders(request),
		prepareURI(request),
		prepareAuth(request),
		prepareMultipartUploads(request),
		prepareData(request),
		prepareRequestMessage(request),
		""
	], warnings];
}
// node_modules/curlconverter/dist/src/generators/matlab/matlab.js
var supportedArgs$20 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"insecure",
	"no-insecure",
	"form",
	"form-string"
]);
function _toMATLAB(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const [webServicesLines] = toWebServices(request, warnings);
	const [httpInterfaceLines] = toHTTPInterface(request, warnings);
	return webServicesLines.concat("", httpInterfaceLines).flat().filter((line) => line !== null).join("\n");
}
function toMATLABWarn(curlCommand, warnings = []) {
	return [_toMATLAB(parse$1(curlCommand, supportedArgs$20, warnings), warnings), warnings];
}
function toMATLAB(curlCommand) {
	return toMATLABWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/javascript/axios.js
var supportedArgs$19 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"max-time",
	"form",
	"form-string",
	"proxy",
	"proxy-user"
]);
function _getDataString$2(request, imports) {
	if (!request.data) return [null, null];
	const originalStringRepr = repr$22(request.data, imports);
	const contentType = request.headers.getContentType();
	const exactContentType = request.headers.get("content-type");
	if (contentType === "application/json" && request.data.isString()) {
		const dataStr = request.data.toString();
		const parsed = JSON.parse(dataStr);
		if (typeof parsed !== "object" || parsed === null) return [originalStringRepr, null];
		const roundtrips = JSON.stringify(parsed) === dataStr;
		const jsonAsJavaScript = reprObj(parsed, 1);
		if (roundtrips && eq(exactContentType, "application/json") && eq(request.headers.get("accept"), "application/json, text/plain, */*")) {
			request.headers.delete("content-type");
			request.headers.delete("accept");
		}
		return [jsonAsJavaScript, roundtrips ? null : originalStringRepr];
	}
	if (contentType === "application/x-www-form-urlencoded") {
		const [queryList, queryDict] = parseQueryString(request.data);
		if (queryList) {
			if (eq(exactContentType, "application/x-www-form-urlencoded")) request.headers.delete("content-type");
			return [toURLSearchParams([queryList, queryDict], imports), null];
		} else return [originalStringRepr, null];
	}
	return [null, null];
}
function getDataString$5(request, imports) {
	if (!request.data) return [null, null];
	let dataString = null;
	let commentedOutDataString = null;
	try {
		[dataString, commentedOutDataString] = _getDataString$2(request, imports);
	} catch (_a) {}
	if (!dataString) dataString = repr$22(request.data, imports);
	return [dataString, commentedOutDataString];
}
function buildConfigObject(request, method, methodStr, methods, dataMethods, hasSearchParams, imports) {
	let code = "{\n";
	if (!methods.includes(methodStr)) code += "  method: " + repr$22(method, imports) + ",\n";
	if (hasSearchParams) code += "  params: params,\n";
	else if (request.urls[0].queryDict) code += "  params: " + reprStringToStringList(request.urls[0].queryDict, 1, imports) + ",\n";
	const [dataString, commentedOutDataString] = getDataString$5(request, imports);
	if (request.headers.length || request.multipartUploads) {
		code += "  headers: {\n";
		if (request.multipartUploads) code += "    ...form.getHeaders(),\n";
		for (const [key, value] of request.headers) code += "    " + repr$22(key, imports) + ": " + repr$22(value !== null && value !== void 0 ? value : new Word(), imports) + ",\n";
		if (code.endsWith(",\n")) {
			code = code.slice(0, -2);
			code += "\n";
		}
		code += "  },\n";
	}
	if (request.urls[0].auth) {
		const [username, password] = request.urls[0].auth;
		code += "  auth: {\n";
		code += "    username: " + repr$22(username, imports);
		if (password.toBool()) {
			code += ",\n";
			code += "    password: " + repr$22(password, imports) + "\n";
		} else code += "\n";
		code += "  },\n";
	}
	if (!dataMethods.includes(methodStr)) {
		if (request.multipartUploads) code += "  data: form,\n";
		else if (request.data) {
			if (commentedOutDataString) code += "  // data: " + commentedOutDataString + ",\n";
			code += "  data: " + dataString + ",\n";
		}
	}
	if (request.timeout) {
		if (parseFloat(request.timeout.toString()) !== 0) code += "  timeout: " + asParseFloatTimes1000(request.timeout, imports) + ",\n";
	}
	if (request.proxy && request.proxy.toString() === "") code += "  proxy: false,\n";
	else if (request.proxy) {
		let [protocol, host] = (request.proxy.includes("://") ? request.proxy : request.proxy.prepend("http://")).split("://", 2);
		protocol = protocol.toLowerCase().toString() === "socks" ? new Word("socks4") : protocol.toLowerCase();
		let port = "1080";
		const proxyPart = host.match(/:([0-9]+$)/);
		if (proxyPart) {
			host = host.slice(0, proxyPart.index);
			port = proxyPart[1];
		}
		code += "  proxy: {\n";
		code += "    protocol: " + repr$22(protocol, imports) + ",\n";
		code += "    host: " + repr$22(host, imports) + ",\n";
		if (isInt(port)) code += "    port: " + port + ",\n";
		else code += "    port: " + reprStr$19(port) + ",\n";
		if (request.proxyAuth) {
			const [proxyUser, proxyPassword] = request.proxyAuth.split(":", 2);
			code += "    auth: {\n";
			code += "      user: " + repr$22(proxyUser, imports);
			if (proxyPassword !== void 0) {
				code += ",\n";
				code += "      password: " + repr$22(proxyPassword, imports) + "\n";
			} else code += "\n";
			code += "    },\n";
		}
		if (code.endsWith(",\n")) {
			code = code.slice(0, -2);
			code += "\n";
		}
		code += "  },\n";
	}
	if (code.endsWith(",\n")) code = code.slice(0, -2);
	code += "\n}";
	return code;
}
function _toNodeAxios(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	let importCode = "import axios from 'axios';\n";
	const imports = [];
	let code = "";
	const hasSearchParams = request.urls[0].queryList && (!request.urls[0].queryDict || request.urls[0].queryDict.some((q) => Array.isArray(q[1])));
	if (hasSearchParams && request.urls[0].queryList) {
		code += "const params = new URLSearchParams();\n";
		for (const [key, value] of request.urls[0].queryList) code += "params.append(" + repr$22(key, imports) + ", " + repr$22(value, imports) + ");\n";
		code += "\n";
	}
	if (request.multipartUploads) {
		importCode += "import FormData from 'form-data';\n";
		code += "const form = new FormData();\n";
		for (const m of request.multipartUploads) {
			code += "form.append(" + repr$22(m.name, imports) + ", ";
			if ("contentFile" in m) {
				addImport(imports, "* as fs", "fs");
				if (eq(m.contentFile, "-")) code += "fs.readFileSync(0).toString()";
				else code += "fs.readFileSync(" + repr$22(m.contentFile, imports) + ")";
				if ("filename" in m && m.filename) code += ", " + repr$22(m.filename, imports);
			} else code += repr$22(m.content, imports);
			code += ");\n";
		}
		code += "\n";
	}
	const method = request.urls[0].method.toLowerCase();
	const methodStr = method.toString();
	const methods = [
		"get",
		"delete",
		"head",
		"options",
		"post",
		"put",
		"patch"
	];
	code += "const response = await axios";
	if (methods.includes(methodStr)) code += "." + methodStr;
	code += "(";
	const url = request.urls[0].queryDict || hasSearchParams ? request.urls[0].urlWithoutQueryList : request.urls[0].url;
	const dataMethods = [
		"post",
		"put",
		"patch"
	];
	let needsConfig = !!(!methods.includes(methodStr) || request.urls[0].queryList || request.urls[0].queryDict || request.headers.length || request.urls[0].auth || request.multipartUploads || request.data && !dataMethods.includes(methodStr) || request.timeout || request.proxy);
	const needsData = dataMethods.includes(methodStr) && (request.data || request.multipartUploads || needsConfig);
	let dataString, commentedOutDataString;
	if (needsData) {
		code += "\n";
		code += "  " + repr$22(url, imports) + ",\n";
		if (request.multipartUploads) code += "  form";
		else if (request.data) {
			try {
				[dataString, commentedOutDataString] = getDataString$5(request, imports);
				if (!dataString) dataString = repr$22(request.data, imports);
			} catch (_a) {
				dataString = repr$22(request.data, imports);
			}
			if (commentedOutDataString) code += "  // " + commentedOutDataString + ",\n";
			code += "  " + dataString;
		} else if (needsConfig) code += "  ''";
	} else code += repr$22(url, imports);
	needsConfig = !!(!methods.includes(methodStr) || request.urls[0].queryList || request.urls[0].queryDict || request.headers.length || request.urls[0].auth || request.multipartUploads || request.data && !dataMethods.includes(methodStr) || request.timeout || request.proxy);
	if (needsConfig) {
		const config = buildConfigObject(request, method, methodStr, methods, dataMethods, !!hasSearchParams, imports);
		if (needsData) {
			code += ",\n";
			for (const line of config.split("\n")) code += "  " + line + "\n";
		} else {
			code += ", ";
			code += config;
		}
	} else if (needsData) code += "\n";
	code += ");\n";
	importCode += reprImports(imports);
	return importCode + "\n" + code;
}
function toNodeAxiosWarn(curlCommand, warnings = []) {
	return [_toNodeAxios(parse$1(curlCommand, supportedArgs$19, warnings), warnings), warnings];
}
function toNodeAxios(curlCommand) {
	return toNodeAxiosWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/javascript/got.js
var supportedArgs$18 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"max-time",
	"connect-timeout",
	"location",
	"no-location",
	"location-trusted",
	"no-location-trusted",
	"max-redirs",
	"compressed",
	"insecure",
	"http2",
	"http2-prior-knowledge",
	"form",
	"form-string"
]);
function getBodyString(request, imports) {
	const contentType = request.headers.getContentType();
	const exactContentType = request.headers.get("content-type");
	if (request.multipartUploads) {
		if (eq(exactContentType, "multipart/form-data")) request.headers.delete("content-type");
		return ["body: form", null];
	}
	if (!request.data) return [null, null];
	const simpleString = "body: " + repr$22(request.data, imports);
	try {
		if (contentType === "application/json" && request.data.isString()) {
			const dataStr = request.data.toString();
			const parsed = JSON.parse(dataStr);
			const roundtrips = JSON.stringify(parsed) === dataStr;
			const jsonAsJavaScript = "json: " + reprObj(parsed, 1);
			if (roundtrips && eq(exactContentType, "application/json")) request.headers.delete("content-type");
			return [jsonAsJavaScript, roundtrips ? null : simpleString];
		}
		if (contentType === "application/x-www-form-urlencoded") {
			const [queryList, queryDict] = parseQueryString(request.data);
			if (queryDict && queryDict.every((v) => !Array.isArray(v[1]))) {
				if (eq(exactContentType, "application/x-www-form-urlencoded")) request.headers.delete("content-type");
				return ["form: " + reprAsStringToStringDict(queryDict, 1, imports), null];
			}
			if (queryList) return ["body: " + toURLSearchParams([queryList, null], imports) + ".toString()", null];
		}
	} catch (_a) {}
	return [simpleString, null];
}
function buildOptionsObject(request, method, methodStr, methods, nonDataMethods, warnings, imports) {
	let code = "{\n";
	if (!method.isString || !methods.includes(methodStr.toUpperCase())) code += "  method: " + repr$22(method, imports) + ",\n";
	if (request.urls[0].queryDict && request.urls[0].queryDict.every((v) => !Array.isArray(v[1]))) code += "  searchParams: " + reprAsStringToStringDict(request.urls[0].queryDict, 1, imports) + ",\n";
	else if (request.urls[0].queryList) code += "  searchParams: " + toURLSearchParams([request.urls[0].queryList, null], imports) + ",\n";
	const [bodyString, commentedOutBodyString] = getBodyString(request, imports);
	if (request.headers.length) {
		const headers = request.headers.headers.filter((h) => h[1] !== null);
		if (headers.length) code += "  headers: " + reprAsStringToStringDict(headers, 1, imports) + ",\n";
	}
	if (request.urls[0].auth) {
		const [username, password] = request.urls[0].auth;
		code += "  username: " + repr$22(username, imports) + ",\n";
		if (password.toBool()) code += "  password: " + repr$22(password, imports) + ",\n";
		if (request.authType !== "basic") {}
	}
	if (request.data || request.multipartUploads) {
		if (commentedOutBodyString) code += "  // " + commentedOutBodyString + ",\n";
		code += "  " + bodyString + ",\n";
		if (nonDataMethods.includes(methodStr.toUpperCase())) code += "  allowGetBody: true,\n";
	}
	if (request.timeout || request.connectTimeout) {
		code += "    timeout: {\n";
		if (request.timeout) code += "    request: " + asParseFloatTimes1000(request.timeout, imports) + ",\n";
		if (request.connectTimeout) code += "    connect: " + asParseFloatTimes1000(request.connectTimeout, imports) + ",\n";
		if (code.endsWith(",\n")) {
			code = code.slice(0, -2);
			code += "\n";
		}
		code += "  },\n";
	}
	let followRedirects = request.followRedirects;
	if (followRedirects === void 0) followRedirects = true;
	let maxRedirects = request.maxRedirects ? asParseInt(request.maxRedirects, imports) : null;
	const hasMaxRedirects = followRedirects && maxRedirects && maxRedirects !== "0" && maxRedirects !== "10";
	if (!followRedirects || maxRedirects === "0") code += "  followRedirect: false,\n";
	else if (maxRedirects) {
		if (maxRedirects === "-1") maxRedirects = "Infinity";
	}
	if (followRedirects && request.followRedirectsTrusted) warnings.push(["--location-trusted", "got doesn't have an easy way to disable removing the Authorization: header on redirect"]);
	if (hasMaxRedirects) code += "  maxRedirects: " + maxRedirects + ",\n";
	if (request.compressed === false) code += "  decompress: false,\n";
	if (request.insecure) {
		code += "  https: {\n";
		code += "    rejectUnauthorized: false\n";
		code += "  },\n";
	}
	if (request.http2) code += "  http2: true,\n";
	if (code.endsWith(",\n")) code = code.slice(0, -2);
	code += "\n}";
	return code;
}
function _toNodeGot(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const imports = [];
	let code = "";
	if (request.multipartUploads) {
		code += "const form = new FormData();\n";
		for (const m of request.multipartUploads) {
			code += "form.append(" + repr$22(m.name, imports) + ", ";
			if ("contentFile" in m) {
				addImport(imports, "* as fs", "fs");
				if (eq(m.contentFile, "-")) code += "fs.readFileSync(0).toString()";
				else code += "fs.readFileSync(" + repr$22(m.contentFile, imports) + ")";
				if ("filename" in m && m.filename) code += ", " + repr$22(m.filename, imports);
			} else code += repr$22(m.content, imports);
			code += ");\n";
		}
		code += "\n";
		warnings.push(["node-form-data", "Node 18 is required for FormData"]);
	}
	const method = request.urls[0].method;
	const methodStr = method.toString();
	if (method.isString() && methodStr !== methodStr.toUpperCase()) warnings.push(["lowercase-method", "got will uppercase the method: " + JSON.stringify(methodStr)]);
	const methods = [
		"GET",
		"POST",
		"PUT",
		"PATCH",
		"HEAD",
		"DELETE"
	];
	const nonDataMethods = ["GET", "HEAD"];
	code += "const response = await got";
	if (method.isString() && methods.includes(methodStr.toUpperCase()) && methodStr.toUpperCase() !== "GET") code += "." + methodStr.toLowerCase();
	code += "(";
	const url = request.urls[0].queryList ? request.urls[0].urlWithoutQueryList : request.urls[0].url;
	code += repr$22(url, imports);
	if (!!(!method.isString() || !methods.includes(methodStr.toUpperCase()) || request.urls[0].queryList || request.urls[0].queryDict || request.headers.length || request.urls[0].auth || request.multipartUploads || request.data || request.followRedirects || request.maxRedirects || request.compressed || request.insecure || request.http2 || request.timeout || request.connectTimeout)) {
		code += ", ";
		code += buildOptionsObject(request, method, methodStr, methods, nonDataMethods, warnings, imports);
	}
	code += ");\n";
	let importCode = "import got from 'got';\n";
	for (const [varName, imp] of Array.from(imports).sort(bySecondElem)) importCode += "import " + varName + " from " + reprStr$19(imp) + ";\n";
	return importCode + "\n" + code;
}
function toNodeGotWarn(curlCommand, warnings = []) {
	return [_toNodeGot(parse$1(curlCommand, supportedArgs$18, warnings), warnings), warnings];
}
function toNodeGot(curlCommand) {
	return toNodeGotWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/javascript/http.js
var supportedArgs$17 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"max-time"
]);
function _getDataString$1(data, contentType, imports) {
	const originalStringRepr = repr$22(data, imports);
	if (contentType === "application/json" && data.isString()) {
		const dataStr = data.toString();
		const parsed = JSON.parse(dataStr);
		if (typeof parsed !== "object" || parsed === null) return [originalStringRepr, null];
		const roundtrips = JSON.stringify(parsed) === dataStr;
		return ["JSON.stringify(" + reprObj(parsed, 1) + ")", roundtrips ? null : originalStringRepr];
	}
	if (contentType === "application/x-www-form-urlencoded") {
		const query = parseQueryString(data);
		if (query[0]) return [toURLSearchParams(query, imports) + ".toString()", null];
	}
	return [originalStringRepr, null];
}
function getDataString$4(data, contentType, imports) {
	let dataString = null;
	let commentedOutDataString = null;
	try {
		[dataString, commentedOutDataString] = _getDataString$1(data, contentType, imports);
	} catch (_a) {}
	if (!dataString) dataString = repr$22(data, imports);
	return [dataString, commentedOutDataString];
}
function _toNodeHttp(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const imports = [];
	let importCode = "";
	let code = "";
	let options = "";
	const method = request.urls[0].method;
	if (!eq(method, "GET")) options += "  method: " + repr$22(method, imports) + ",\n";
	if (!eq(request.urls[0].method.toUpperCase(), method)) warnings.push(["method-case", "http uppercases the method, so it will be changed to " + JSON.stringify(method.toUpperCase().toString())]);
	const url = request.urls[0].url;
	let dataString, commentedOutDataString;
	let formString;
	const contentType = request.headers.getContentType();
	if (request.multipartUploads) {
		formString = getFormString$1(request.multipartUploads, imports);
		code += formString;
		importCode += "import FormData from 'form-data';\n";
	} else if (request.data) [dataString, commentedOutDataString] = getDataString$4(request.data, contentType, imports);
	if (request.urls[0].auth) {
		const [username, password] = request.urls[0].auth;
		options += "  auth: " + repr$22(joinWords([username, password], ":"), imports) + ",\n";
	}
	if (request.headers.length) {
		options += "  headers: {\n";
		for (const [key, value] of request.headers) {
			if (value === null) continue;
			options += "    " + repr$22(key, imports) + ": " + repr$22(value, imports) + ",\n";
		}
		if (formString) options += "    ...form.getHeaders(),\n";
		if (options.endsWith(",\n")) {
			options = options.slice(0, -2);
			options += "\n";
		}
		options += "  },\n";
	} else if (formString) options += "  headers: form.getHeaders(),\n";
	if (request.timeout) options += "  timeout: " + asParseFloatTimes1000(request.timeout, imports) + ",\n";
	if (options.endsWith(",\n")) {
		options = options.slice(0, -2);
		options += "\n";
	}
	const urlObj = request.urls[0].urlObj;
	let optArg = repr$22(url, imports);
	if (options) {
		code += "const options = {\n";
		code += "  hostname: " + repr$22(urlObj.host, imports) + ",\n";
		if (urlObj.host.includes(":")) warnings.push(["node-http-port", "Parsing the port out of the hostname is not supported. If you get an ENOTFOUND error, you'll need to do it manually"]);
		const path = mergeWords(urlObj.path, urlObj.query);
		if (path.toBool()) code += "  path: " + repr$22(path, imports) + ",\n";
		code += options;
		code += "};\n";
		code += "\n";
		optArg = "options";
	}
	const module = urlObj.scheme.toString() === "https" ? "https" : "http";
	const fn = eq(method, "GET") && !dataString && !commentedOutDataString && !formString ? "get" : "request";
	code += "const req = " + module + "." + fn + "(" + optArg + ", function (res) {\n";
	code += "  const chunks = [];\n";
	code += "\n";
	code += "  res.on('data', function (chunk) {\n";
	code += "    chunks.push(chunk);\n";
	code += "  });\n";
	code += "\n";
	code += "  res.on('end', function () {\n";
	code += "    const body = Buffer.concat(chunks);\n";
	code += "    console.log(body.toString());\n";
	code += "  });\n";
	code += "});\n";
	if (commentedOutDataString) code += "\n// req.write(" + commentedOutDataString + ");";
	if (dataString) code += "\nreq.write(" + dedent(dataString) + ");\n";
	else if (formString) code += "\nform.pipe(req);\n";
	if (fn !== "get" && !formString) code += "req.end();\n";
	importCode = "import " + module + " from '" + module + "';\n" + importCode;
	importCode += reprImports(imports);
	importCode += "\n";
	return importCode + code;
}
function toNodeHttpWarn(curlCommand, warnings = []) {
	return [_toNodeHttp(parse$1(curlCommand, supportedArgs$17, warnings), warnings), warnings];
}
function toNodeHttp(curlCommand) {
	return toNodeHttpWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/javascript/ky.js
var supportedArgs$16 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"upload-file",
	"form",
	"form-string",
	"next",
	"compressed",
	"upload-file",
	"retry",
	"max-time"
]);
function getDataString$3(request, data, imports) {
	const originalStringRepr = "body: " + repr$22(data, imports);
	const contentType = request.headers.getContentType();
	if (contentType === "application/json") try {
		const dataStr = data.toString();
		const parsed = JSON.parse(dataStr);
		const roundtrips = JSON.stringify(parsed) === dataStr;
		return ["json: " + reprObj(parsed, 1), roundtrips ? null : originalStringRepr];
	} catch (_a) {
		return [originalStringRepr, null];
	}
	if (contentType === "application/x-www-form-urlencoded") try {
		const [queryList, queryDict] = parseQueryString(data);
		if (queryList) {
			if (eq(request.headers.get("content-type"), "application/x-www-form-urlencoded")) request.headers.delete("content-type");
			return ["body: " + toURLSearchParams([queryList, queryDict], imports), null];
		}
		return [originalStringRepr, null];
	} catch (_b) {
		return [originalStringRepr, null];
	}
	return [originalStringRepr, null];
}
function getData(request, isNode, imports) {
	if (!request.dataArray || request.multipartUploads) return ["", null];
	if (request.dataArray.length === 1 && request.dataArray[0] instanceof Word && request.dataArray[0].isString()) try {
		return getDataString$3(request, request.dataArray[0], imports);
	} catch (_a) {}
	const parts = [];
	const encoding = request.dataArray.some((d) => !(d instanceof Word) && d.filetype === "binary") ? "" : ", 'utf-8'";
	for (const d of request.dataArray) if (d instanceof Word) parts.push(repr$22(d, imports));
	else {
		const { filetype, name, filename } = d;
		if (filetype === "urlencode" && name) parts.push(repr$22(name, imports));
		if (eq(filename, "-")) parts.push("fs.readFileSync(0" + encoding + ")");
		else parts.push("fs.readFileSync(" + repr$22(filename, imports) + encoding + ")");
		addImport(imports, "* as fs", "fs");
	}
	if (parts.length === 0) return ["body: ''", null];
	if (parts.length === 1) return ["body: " + parts[0], null];
	let start = "new ArrayBuffer(";
	let joiner = ", ";
	let end = ")";
	if (parts.reduce((a, b) => a + b.length, 0) > 80) {
		start += "\n    ";
		joiner = ",\n    ";
		end = "\n  )";
	}
	return ["body: " + start + parts.join(joiner) + end, null];
}
function requestToKy(request, warnings, imports) {
	warnIfPartsIgnored(request, warnings, {
		multipleUrls: true,
		dataReadsFile: true,
		queryReadsFile: true
	});
	let code = "";
	if (request.multipartUploads) code += getFormString$1(request.multipartUploads, imports);
	const [dataString, commentedOutDataString] = getData(request, true, imports);
	for (const urlObj of request.urls) {
		let optionsCode = "";
		const method = urlObj.method;
		const methodStr = urlObj.method.toString();
		const nonDataMethods = ["GET", "HEAD"];
		const methods = [
			"GET",
			"POST",
			"PUT",
			"PATCH",
			"HEAD",
			"DELETE"
		];
		const url = urlObj.queryList ? urlObj.urlWithoutQueryList : urlObj.url;
		if (method.isString() && methods.includes(methodStr)) {
			const fn = methodStr.toLowerCase().toString();
			code += "ky." + fn + "(" + repr$22(url, imports);
		} else {
			code += "ky(" + repr$22(url, imports);
			optionsCode += "  method: " + repr$22(method, imports) + ",\n";
			if (method.isString() && FORBIDDEN_METHODS.includes(methodStr)) warnings.push(["forbidden-method", "the method " + JSON.stringify(methodStr) + " is not allowed in fetch() and therefore Ky"]);
		}
		if (urlObj.queryList) optionsCode += "searchParams: " + toDictOrURLSearchParams([urlObj.queryList, urlObj.queryDict], imports);
		if (urlObj.queryReadsFile) warnings.push(["unsafe-query", "the URL query string is not correct, " + JSON.stringify("@" + urlObj.queryReadsFile) + " means it should read the file " + JSON.stringify(urlObj.queryReadsFile)]);
		if (request.headers.length || urlObj.auth && request.authType === "basic") {
			optionsCode += "  headers: {\n";
			for (const [headerName, headerValue] of request.headers) optionsCode += "    " + repr$22(headerName, imports) + ": " + repr$22(headerValue || new Word(), imports) + ",\n";
			if (urlObj.auth && request.authType === "basic") optionsCode += "    'Authorization': 'Basic ' + btoa(" + repr$22(joinWords(urlObj.auth, ":"), imports) + "),\n";
			if (optionsCode.endsWith(",\n")) {
				optionsCode = optionsCode.slice(0, -2);
				optionsCode += "\n";
			}
			optionsCode += "  },\n";
		}
		if (urlObj.uploadFile) {
			addImport(imports, "* as fs", "fs");
			optionsCode += "  body: fs.readFileSync(" + repr$22(urlObj.uploadFile, imports) + "),\n";
		} else if (request.multipartUploads) optionsCode += "  body: form,\n";
		else if (request.data) {
			if (commentedOutDataString) optionsCode += "  // " + commentedOutDataString + ",\n";
			optionsCode += "  " + dataString + ",\n";
		}
		if (method.isString() && methodStr in nonDataMethods && (urlObj.uploadFile || request.data || request.multipartUploads)) warnings.push(["non-data-method", "Ky doesn't support sending data with GET or HEAD requests"]);
		if (request.retry) optionsCode += "  retry: " + asParseInt(request.retry, imports);
		if (request.timeout) optionsCode += "  timeout: " + asParseFloatTimes1000(request.timeout, imports);
		if (optionsCode) {
			if (optionsCode.endsWith(",\n")) optionsCode = optionsCode.slice(0, -2);
			code += ", {\n";
			code += optionsCode;
			code += "\n}";
		}
		code += ");\n";
	}
	return code;
}
function _toNodeKy(requests, warnings) {
	const imports = [];
	const code = requests.map((r) => requestToKy(r, warnings || [], imports)).join("\n");
	return "import ky from 'ky';\n" + reprImports(imports) + "\n" + code;
}
function toNodeKyWarn(curlCommand, warnings = []) {
	return [_toNodeKy(parse$1(curlCommand, supportedArgs$16, warnings), warnings), warnings];
}
function toNodeKy(curlCommand) {
	return toNodeKyWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/javascript/superagent.js
var supportedArgs$15 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"max-time",
	"connect-timeout",
	"location",
	"max-redirs",
	"retry",
	"insecure",
	"cert",
	"key",
	"cacert",
	"http2"
]);
function serializeQuery(fn, query, imports) {
	const [queryList, queryDict] = query;
	let code = "";
	if (queryDict) {
		code += "{\n";
		for (const [key, value] of queryDict) {
			code += "  " + repr$22(key, imports) + ": ";
			if (Array.isArray(value)) code += "[" + value.map((v) => repr$22(v, imports)).join(", ") + "]";
			else code += repr$22(value, imports);
			code += ",\n";
		}
		if (code.endsWith(",\n")) code = code.slice(0, -2);
		code += "\n}";
		code = "  ." + fn + "(" + indent$1(code) + ")\n";
	} else if (queryList) for (const [key, value] of queryList) code += "  ." + fn + "({ " + repr$22(key, imports) + ": " + repr$22(value, imports) + " })\n";
	else return "";
	return code;
}
function _getDataString(request, contentType, exactContentType, imports) {
	if (!request.data) return [
		exactContentType,
		null,
		null
	];
	const originalStringRepr = "  .send(" + repr$22(request.data, imports) + ")\n";
	if (contentType === "application/json" && request.data.isString()) {
		const dataStr = request.data.toString();
		const parsed = JSON.parse(dataStr);
		if (typeof parsed !== "object" || parsed === null) return [
			exactContentType,
			originalStringRepr,
			null
		];
		const roundtrips = JSON.stringify(parsed) === dataStr;
		const jsonAsJavaScript = "  .send(" + reprObj(parsed, 1) + ")\n";
		if (roundtrips && eq(exactContentType, "application/json")) exactContentType = null;
		return [
			exactContentType,
			jsonAsJavaScript,
			roundtrips ? null : originalStringRepr
		];
	}
	if (contentType === "application/x-www-form-urlencoded") {
		const [queryList, queryDict] = parseQueryString(request.data);
		if (queryList) {
			exactContentType = null;
			const queryCode = "  .type('form')\n" + serializeQuery("send", [queryList, queryDict], imports);
			return [
				exactContentType,
				queryCode,
				null
			];
		}
	}
	return [
		exactContentType,
		originalStringRepr,
		null
	];
}
function getDataString$2(request, contentType, exactContentType, imports) {
	if (!request.data) return [
		exactContentType,
		null,
		null
	];
	let dataString = null;
	let commentedOutDataString = null;
	try {
		[exactContentType, dataString, commentedOutDataString] = _getDataString(request, contentType, exactContentType, imports);
	} catch (_a) {}
	if (!dataString) dataString = "  .send(" + repr$22(request.data, imports) + ")\n";
	return [
		exactContentType,
		dataString,
		commentedOutDataString
	];
}
function getFormString(multipartUploads, imports) {
	let code = "";
	for (const m of multipartUploads) if ("contentFile" in m) {
		code += "  .attach(" + repr$22(m.name, imports);
		code += ", " + repr$22(m.contentFile, imports);
		if ("filename" in m && m.filename) code += ", " + repr$22(m.filename, imports);
		code += ")\n";
	} else code += "  .field(" + repr$22(m.name, imports) + ", " + repr$22(m.content, imports) + ")\n";
	return code;
}
function _toNodeSuperAgent(requests, warnings = []) {
	var _a;
	const request = getFirst(requests, warnings);
	const imports = [];
	let code = "";
	const method = request.urls[0].method;
	const methodStr = method.toString();
	const nonDataMethods = ["GET", "HEAD"];
	if (!eq(request.urls[0].method.toUpperCase(), method)) warnings.push(["method-case", "SuperAgent uppercases the method, so it will be changed to " + JSON.stringify(method.toUpperCase().toString())]);
	const hasData = request.data || request.multipartUploads;
	const url = request.urls[0].queryList ? request.urls[0].urlWithoutQueryList : request.urls[0].url;
	const contentType = request.headers.getContentType();
	let exactContentType = request.headers.get("content-type");
	request.headers.delete("content-type");
	let dataCode, commentedOutDataCode;
	if (request.multipartUploads) {
		dataCode = getFormString(request.multipartUploads, imports);
		exactContentType = null;
	} else if (request.data) [exactContentType, dataCode, commentedOutDataCode] = getDataString$2(request, contentType, exactContentType, imports);
	if (nonDataMethods.includes(methodStr) && hasData) warnings.push(["data-with-get", "SuperAgent doesn't send data with GET or HEAD requests"]);
	const methodToFn = {
		GET: "get",
		HEAD: "head",
		OPTIONS: "options",
		DELETE: "del",
		PATCH: "patch",
		POST: "post",
		PUT: "put"
	};
	code += "request";
	if (methodStr in methodToFn) {
		const fn = methodToFn[methodStr];
		code += "\n";
		code += "  ." + fn + "(" + repr$22(url, imports) + ")\n";
	} else code += "(" + repr$22(method, imports) + ", " + repr$22(url, imports) + ")\n";
	if (request.urls[0].queryList) code += serializeQuery("query", [request.urls[0].queryList, (_a = request.urls[0].queryDict) !== null && _a !== void 0 ? _a : null], imports);
	if (request.urls[0].auth) {
		const [username, password] = request.urls[0].auth;
		code += "  .auth(" + repr$22(username, imports) + ", " + repr$22(password, imports) + ")\n";
	}
	if (request.headers.length) for (const [key, value] of request.headers) {
		if (value === null) continue;
		code += "  .set(" + repr$22(key, imports) + ", " + repr$22(value, imports) + ")\n";
	}
	if (exactContentType) {
		if (eq(exactContentType, "application/x-www-form-urlencoded")) code += "  .type('form')\n";
		else if (eq(exactContentType, "application/json")) code += "  .type('json')\n";
		else code += "  .type(" + repr$22(exactContentType, imports) + ")\n";
	}
	if (commentedOutDataCode) code += "  //" + commentedOutDataCode;
	if (dataCode) code += dataCode;
	if (request.connectTimeout) {
		code += "  .timeout({ ";
		code += "response: " + asParseFloatTimes1000(request.connectTimeout, imports);
		if (request.timeout) code += "deadline: " + asParseFloatTimes1000(request.timeout, imports);
		code += " })\n";
	} else if (request.timeout) code += "  .timeout(" + asParseFloatTimes1000(request.timeout, imports) + ")\n";
	if (request.followRedirects === false) code += "  .redirects(0)\n";
	else if (request.maxRedirects) code += "  .redirects(" + repr$22(request.maxRedirects, imports) + ")\n";
	if (request.retry) code += "  .retry(" + asParseInt(request.retry, imports) + ")\n";
	if (request.insecure) code += "  .disableTLSCerts()\n";
	if (request.cert) {
		const [cert, password] = request.cert;
		code += "  .cert(fs.readFileSync(" + repr$22(cert, imports) + "))\n";
		addImport(imports, "* as fs", "fs");
		if (password) warnings.push(["cert-password", "SuperAgent doesn't support certificate passwords: " + JSON.stringify(password.toString())]);
	}
	if (request.key) {
		code += "  .key(fs.readFileSync(" + repr$22(request.key, imports) + "))\n";
		addImport(imports, "* as fs", "fs");
	}
	if (request.cacert) {
		code += "  .ca(fs.readFileSync(" + repr$22(request.cacert, imports) + "))\n";
		addImport(imports, "* as fs", "fs");
	}
	if (request.http2) code += "  .http2()\n";
	code += "  .then(res => {\n";
	code += "     console.log(res.body);\n";
	code += "  });\n";
	let importCode = "import request from 'superagent';\n";
	importCode += reprImports(imports);
	importCode += "\n";
	return importCode + code;
}
function toNodeSuperAgentWarn(curlCommand, warnings = []) {
	return [_toNodeSuperAgent(parse$1(curlCommand, supportedArgs$15, warnings), warnings), warnings];
}
function toNodeSuperAgent(curlCommand) {
	return toNodeSuperAgentWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/javascript/request.js
var supportedArgs$14 = /* @__PURE__ */ new Set([...COMMON_SUPPORTED_ARGS, "next"]);
var INVALID_PATH_REGEX = /[^\u0021-\u00ff]/;
function requestToNodeRequest(request, requestIndex, definedVariables, imports, warnings = []) {
	warnIfPartsIgnored(request, warnings);
	let nodeRequestCode = "";
	if (request.headers.length) {
		nodeRequestCode += defVar(definedVariables, "headers", "{\n");
		let i = 0;
		for (const [headerName, headerValue] of request.headers) {
			nodeRequestCode += "    " + repr$22(headerName, imports) + ": " + repr$22(headerValue || new Word(), imports);
			nodeRequestCode += i < request.headers.length - 1 ? ",\n" : "\n";
			i++;
		}
		nodeRequestCode += "};\n\n";
	}
	if (request.data) nodeRequestCode += defVar(definedVariables, "dataString", repr$22(request.data, imports) + ";\n\n");
	nodeRequestCode += defVar(definedVariables, "options", "{\n");
	const path = mergeWords(request.urls[0].urlObj.path, request.urls[0].urlObj.query);
	if (path.toBool() && INVALID_PATH_REGEX.test(path.toString())) {
		warnings.push(["invalid-path-characters", "encodeURI() is needed because request path contains unescaped characters"]);
		nodeRequestCode += "    url: encodeURI(" + repr$22(request.urls[0].url, imports) + ")";
	} else nodeRequestCode += "    url: " + repr$22(request.urls[0].url, imports);
	if (!eq(request.urls[0].method.toUpperCase(), "GET")) nodeRequestCode += ",\n    method: " + repr$22(request.urls[0].method.toUpperCase(), imports);
	if (request.headers.length) {
		nodeRequestCode += ",\n";
		nodeRequestCode += "    headers: headers";
		const h = request.headers.get("accept-encoding");
		if (h) {
			const acceptedEncodings = h.split(",").map((s) => s.trim().toLowerCase().toString());
			if (acceptedEncodings.includes("gzip") || acceptedEncodings.includes("deflate")) nodeRequestCode += ",\n    gzip: true";
		}
	}
	if (request.data) nodeRequestCode += ",\n    body: dataString";
	if (request.urls[0].auth) {
		nodeRequestCode += ",\n";
		const [user, password] = request.urls[0].auth;
		nodeRequestCode += "    auth: {\n";
		nodeRequestCode += "        'user': " + repr$22(user, imports) + ",\n";
		nodeRequestCode += "        'pass': " + repr$22(password, imports) + "\n";
		nodeRequestCode += "    }\n";
	} else nodeRequestCode += "\n";
	nodeRequestCode += "};\n\n";
	if (requestIndex === 0) {
		nodeRequestCode += "function callback(error, response, body) {\n";
		nodeRequestCode += "    if (!error && response.statusCode == 200) {\n";
		nodeRequestCode += "        console.log(body);\n";
		nodeRequestCode += "    }\n";
		nodeRequestCode += "}\n\n";
	}
	nodeRequestCode += "request(options, callback);";
	return nodeRequestCode + "\n";
}
function defVar(variables, name, value) {
	if (!variables.has(name)) {
		variables.add(name);
		name = "var " + name;
	}
	return `${name} = ${value}`;
}
function _toNodeRequest(requests, warnings = []) {
	const code = "var request = require('request');\n";
	const definedVariables = /* @__PURE__ */ new Set(["request"]);
	const imports = [];
	const requestCode = requests.map((r, i) => requestToNodeRequest(r, i, definedVariables, imports, warnings));
	return code + reprImportsRequire(imports) + "\n" + requestCode.join("\n\n");
}
function toNodeRequestWarn(curlCommand, warnings = []) {
	const requests = parse$1(curlCommand, supportedArgs$14, warnings);
	warnings.unshift(["node-request", "the request package is deprecated"]);
	return [_toNodeRequest(requests, warnings), warnings];
}
function toNodeRequest(curlCommand) {
	return toNodeRequestWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/objectivec.js
var supportedArgs$13 = /* @__PURE__ */ new Set([...COMMON_SUPPORTED_ARGS, "max-time"]);
var regexEscape$4 = /"|\\|\p{C}|[^ \P{Z}]/gu;
function reprStr$7(s) {
	return "@\"" + s.replace(regexEscape$4, (c) => {
		switch (c) {
			case "\x07": return "\\a";
			case "\b": return "\\b";
			case "\f": return "\\f";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\v": return "\\v";
			case "\\": return "\\\\";
			case "\"": return "\\\"";
		}
		const hex = c.codePointAt(0).toString(16);
		if (hex.length <= 2) return "\\x" + hex.padStart(2, "0");
		if (hex.length <= 4) return "\\u" + hex.padStart(4, "0");
		return "\\U" + hex.padStart(8, "0");
	}) + "\"";
}
function repr$8(w) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$7(t));
	else if (t.type === "variable") args.push("[[[NSProcessInfo processInfo] environment] objectForKey:" + reprStr$7(t.value) + "]");
	else if (t.type === "command") args.push("system(" + reprStr$7(t.value) + ")");
	if (args.length === 1) return args[0];
	return "[NSString stringWithFormat:@\"" + "%@".repeat(args.length) + "\", " + args.join(", ") + "]";
}
var reservedHeaders = [
	"Content-Length",
	"Authorization",
	"Connection",
	"Host",
	"Proxy-Authenticate",
	"Proxy-Authorization",
	"WWW-Authenticate"
].map((h) => h.toLowerCase());
function _toObjectiveC(requests, warnings = []) {
	const request = getFirst(requests, warnings, { dataReadsFile: true });
	let code = "";
	code += "#import <Foundation/Foundation.h>\n";
	code += "\n";
	code += "NSURL *url = [NSURL URLWithString:" + repr$8(request.urls[0].url) + "];\n";
	if (request.urls[0].auth) {
		const [user, password] = request.urls[0].auth;
		code += "\n";
		code += "NSString *credentials = [NSString stringWithFormat:@\"%@:%@\", " + repr$8(user) + ", " + repr$8(password) + "];\n";
		code += "NSData *credentialsData = [credentials dataUsingEncoding:NSUTF8StringEncoding];\n";
		code += "NSString *base64Credentials = [credentialsData base64EncodedStringWithOptions:0];\n";
	}
	if (request.headers.length || request.urls[0].auth) {
		const headerLines = [];
		for (const [key, value] of request.headers) {
			if (value === null) continue;
			if (key.isString() && reservedHeaders.includes(key.toLowerCase().toString())) warnings.push(["reserved-header", key.toString() + " is a reserved header"]);
			headerLines.push("    " + repr$8(key) + ": " + repr$8(value));
		}
		if (request.urls[0].auth) {
			warnings.push(["reserved-header", "Authorization is a reserved header"]);
			headerLines.push("    @\"Authorization\": [NSString stringWithFormat:@\"Basic %@\", base64Credentials]");
		}
		if (headerLines.length) {
			code += "NSDictionary *headers = @{\n";
			code += headerLines.join(",\n") + "\n";
			code += "};\n";
			code += "\n";
		}
	}
	let hasData = false;
	let hasDataStream = false;
	if (request.urls[0].uploadFile) {
		code += "InputStream *dataStream = [InputStream fileAtPath:" + repr$8(request.urls[0].uploadFile) + "];";
		hasDataStream = true;
	} else if (request.multipartUploads) {} else if (request.dataArray && request.dataArray.length >= 1) {
		if (request.dataArray.length === 1 && !(request.dataArray[0] instanceof Word) && !request.dataArray[0].name) {
			code += "InputStream *dataStream = [InputStream fileAtPath:" + repr$8(request.dataArray[0].filename) + "];";
			hasDataStream = true;
		} else {
			const parts = [];
			if (request.dataArray.length === 1 && request.dataArray[0] instanceof Word) {
				const entries = request.dataArray[0].split("&");
				for (const [i, entry] of entries.entries()) {
					const newEntry = i === 0 ? entry : entry.prepend("&");
					parts.push(repr$8(newEntry));
				}
			} else {
				const entries = [];
				for (const d of request.dataArray) if (d instanceof Word) entries.push(d);
				else {
					if (d.name) {
						const name = d.name.append("=");
						const lastEntry = entries[entries.length - 1];
						if (entries.length && lastEntry instanceof Word) entries[entries.length - 1] = mergeWords(lastEntry, name);
						else entries.push(name);
					}
					entries.push(d);
				}
				for (const entry of entries) if (entry instanceof Word) parts.push(repr$8(entry));
				else parts.push("[NSString stringWithContentsOfFile:" + repr$8(entry.filename) + " encoding:NSUTF8StringEncoding error:nil];");
			}
			const [firstPart, ...restParts] = parts;
			code += "NSMutableData *data = [[NSMutableData alloc] initWithData:[" + firstPart + " dataUsingEncoding:NSUTF8StringEncoding]];\n";
			for (const part of restParts) code += "[data appendData:[" + part + " dataUsingEncoding:NSUTF8StringEncoding]];\n";
			code += "\n";
			hasData = true;
		}
	}
	if (request.timeout && !eq(request.timeout, "60") && !eq(request.timeout, "60.0")) {
		code += "NSMutableURLRequest *request = [NSMutableURLRequest requestWithURL:url\n";
		code += "                                                          cachePolicy:NSURLRequestUseProtocolCachePolicy\n";
		code += "                                                      timeoutInterval:" + request.timeout.toString() + "];\n";
	} else code += "NSMutableURLRequest *request = [NSMutableURLRequest requestWithURL:url];\n";
	if (!eq(request.urls[0].method, "GET")) code += "[request setHTTPMethod:" + repr$8(request.urls[0].method) + "];\n";
	if (request.headers.length || request.urls[0].auth) code += "[request setAllHTTPHeaderFields:headers];\n";
	if (hasData) code += "[request setHTTPBody:data];\n";
	else if (hasDataStream) code += "[request setHTTPBodyStream:dataStream];\n";
	code += "\n";
	code += "NSURLSessionConfiguration *defaultSessionConfiguration = [NSURLSessionConfiguration defaultSessionConfiguration];\n";
	code += "NSURLSession *session = [NSURLSession sessionWithConfiguration:defaultSessionConfiguration];\n";
	code += "NSURLSessionDataTask *dataTask = [session dataTaskWithRequest:request completionHandler:^(NSData *data, NSURLResponse *response, NSError *error) {\n";
	code += "    if (error) {\n";
	code += "        NSLog(@\"%@\", error);\n";
	code += "    } else {\n";
	code += "        NSHTTPURLResponse *httpResponse = (NSHTTPURLResponse *) response;\n";
	code += "        NSLog(@\"%@\", httpResponse);\n";
	code += "    }\n";
	code += "}];\n";
	code += "[dataTask resume];\n";
	return code;
}
function toObjectiveCWarn(curlCommand, warnings = []) {
	return [_toObjectiveC(parse$1(curlCommand, supportedArgs$13, warnings), warnings), warnings];
}
function toObjectiveC(curlCommand) {
	return toObjectiveCWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/ocaml.js
var supportedArgs$12 = /* @__PURE__ */ new Set([...COMMON_SUPPORTED_ARGS]);
var regexEscape$3 = /"|\\|\p{C}|[^ \P{Z}]/gu;
function reprStr$6(s) {
	return "\"" + s.replace(regexEscape$3, (c) => {
		switch (c) {
			case "\\": return "\\\\";
			case "\"": return "\\\"";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\b": return "\\b";
		}
		const hex = c.codePointAt(0).toString(16);
		if (hex.length <= 2) return "\\x" + hex.padStart(2, "0");
		return "\\u{" + hex + "}";
	}) + "\"";
}
function repr$7(w) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$6(t));
	else if (t.type === "variable") args.push("(Sys.getenv " + reprStr$6(t.value) + ")");
	else if (t.type === "command") args.push("(Sys.command " + reprStr$6(t.value) + ")");
	if (args.length === 1) return args[0];
	return "(" + args.join(" ^ ") + ")";
}
function _toOCaml(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	let code = "";
	code += "open Lwt\n";
	code += "open Cohttp\n";
	code += "open Cohttp_lwt_unix\n";
	code += "\n";
	const method = request.urls[0].method;
	const methodStr = method.toString();
	const methodConstants = [
		"GET",
		"POST",
		"HEAD",
		"DELETE",
		"PATCH",
		"PUT",
		"OPTIONS",
		"TRACE",
		"CONNECT"
	];
	const methodFns = [
		"HEAD",
		"GET",
		"DELETE",
		"POST",
		"PUT",
		"PATCH"
	];
	const bodyMethods = [
		"POST",
		"PUT",
		"PATCH"
	];
	code += "let uri = Uri.of_string " + repr$7(request.urls[0].url) + " in\n";
	if (!method.isString() || !methodConstants.includes(methodStr)) code += "let meth = Code.method_of_string " + repr$7(method) + " in\n";
	const hasBody = Boolean(request.data);
	if (request.headers.length === 1 && !request.urls[0].auth) {
		const [key, value] = request.headers.headers[0];
		if (value !== null) code += "let headers = Header.init_with " + repr$7(key) + " " + repr$7(value) + " in\n";
	} else if (request.headers.length || request.urls[0].auth) {
		code += "let headers = Header.init ()";
		for (const header of request.headers) {
			const [key, value] = header;
			if (value !== null) code += "\n  |> fun h -> Header.add h " + repr$7(key) + " " + repr$7(value);
		}
		if (request.urls[0].auth) {
			const [user, pass] = request.urls[0].auth;
			code += "\n  |> fun h -> Header.add_authorization h (`Basic (" + repr$7(user) + ", " + repr$7(pass) + "))";
		}
		code += " in\n";
	}
	if (request.data) code += "let body = Cohttp_lwt.Body.of_string " + repr$7(request.data) + " in\n";
	let fn = "Client.call";
	const args = [];
	if (request.headers.length || request.urls[0].auth) args.push("~headers");
	if (hasBody) args.push("~body");
	if (!method.isString() || !methodConstants.includes(methodStr)) args.push("meth");
	else if (methodFns.includes(methodStr) && (!hasBody || bodyMethods.includes(methodStr))) fn = "Client." + methodStr.toLowerCase();
	else args.push("`" + methodStr);
	args.push("uri");
	code += fn + " " + args.join(" ") + "\n";
	code += ">>= fun (resp, body) ->\n";
	code += "  (* Do stuff with the result *)\n";
	return code;
}
function toOCamlWarn(curlCommand, warnings = []) {
	return [_toOCaml(parse$1(curlCommand, supportedArgs$12, warnings), warnings), warnings];
}
function toOCaml(curlCommand) {
	return toOCamlWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/perl.js
var supportedArgs$11 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"max-time",
	"insecure",
	"no-insecure",
	"upload-file",
	"max-redirs",
	"max-time",
	"form",
	"form-string"
]);
var needsEscaping = /\p{C}|[^ \P{Z}]/gu;
var regexEscape$2 = /\$|@|"|\\|\p{C}|[^ \P{Z}]/gu;
function reprStr$5(s) {
	if (!needsEscaping.test(s)) return "'" + s.replace("\\", "\\\\").replace("'", "\\'") + "'";
	return "\"" + s.replace(regexEscape$2, (c) => {
		switch (c) {
			case "$": return "\\$";
			case "@": return "\\@";
			case "\\": return "\\\\";
			case "\x07": return "\\a";
			case "\b": return "\\b";
			case "\f": return "\\f";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\v": return "\\v";
			case "\"": return "\\\"";
		}
		const hex = c.codePointAt(0).toString(16);
		if (hex.length <= 2) return "\\x" + hex.padStart(2, "0");
		return "\\x{" + hex + "}";
	}) + "\"";
}
function repr$6(w) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$5(t));
	else if (t.type === "variable") args.push("$ENV{" + t.value + "}");
	else args.push("`" + t.value + "`");
	return args.join(" . ");
}
var hashKeySafe = /^[a-zA-Z]+$/u;
function reprHashKey(w) {
	if (w.tokens.length === 1 && typeof w.tokens[0] === "string" && hashKeySafe.test(w.tokens[0])) return w.tokens[0];
	return repr$6(w);
}
function _toPerl(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const method = request.urls[0].method;
	const methodStr = method.toString();
	if (method.isString() && ["GET", "HEAD"].includes(methodStr) && !request.headers.length && !request.urls[0].auth && !request.data && !request.multipartUploads && !request.insecure && !request.timeout && !request.maxRedirects) {
		let code = "use LWP::Simple;\n";
		code += "$content = " + methodStr.toLowerCase() + "(" + repr$6(request.urls[0].url) + ");\n";
		return code;
	}
	const helperFunction = method.isString() && [
		"DELETE",
		"GET",
		"HEAD",
		"PATCH",
		"POST",
		"PUT"
	].includes(methodStr);
	let code = "use LWP::UserAgent;\n";
	if (request.urls[0].auth) code += "use MIME::Base64;\n";
	if (!helperFunction) code += "require HTTP::Request;\n";
	if (request.urls[0].uploadFile) code += "use File::Slurp;\n";
	code += "\n";
	code += "$ua = LWP::UserAgent->new(";
	const uaArgs = [];
	if (request.insecure) uaArgs.push("ssl_opts => { verify_hostname => 0 }");
	if (request.timeout) uaArgs.push("timeout => " + request.timeout.toString());
	if (request.maxRedirects) uaArgs.push("max_redirect => " + request.maxRedirects.toString());
	if (uaArgs.length > 1) code += "\n    " + uaArgs.join(",\n    ") + "\n";
	else code += uaArgs.join(", ");
	code += ");\n";
	const args = [];
	if (!helperFunction) {
		code += "$request = HTTP::Request->new(";
		args.push(repr$6(method));
		args.push(repr$6(request.urls[0].url));
	} else {
		code += "$response = $ua->" + methodStr.toLowerCase() + "(";
		args.push(repr$6(request.urls[0].url));
		if (request.headers.length || request.urls[0].auth) {
			for (const [k, v] of request.headers) {
				if (v === null) continue;
				args.push(reprHashKey(k) + " => " + repr$6(v));
			}
			if (request.urls[0].auth) args.push("Authorization => \"Basic \" . MIME::Base64::encode(" + repr$6(mergeWords(request.urls[0].auth[0], ":", request.urls[0].auth[1])) + ")");
		}
		if (request.urls[0].uploadFile) args.push("Content => read_file(" + repr$6(request.urls[0].uploadFile) + ")");
		else if (request.multipartUploads) {
			args.push("Content_Type => 'form-data'");
			const lines = [];
			for (const m of request.multipartUploads) if ("content" in m) lines.push(reprHashKey(m.name) + " => " + repr$6(m.content));
			else if (!("filename" in m)) lines.push(reprHashKey(m.name) + " => read_file(" + repr$6(m.contentFile) + ")");
			else {
				let line = reprHashKey(m.name) + " => [" + repr$6(m.contentFile);
				if (m.filename && !eq(m.filename, m.contentFile)) line += ", " + repr$6(m.filename);
				lines.push(line + "]");
			}
			args.push("Content => [\n        " + lines.join(",\n        ") + "\n    ]");
		} else if (request.data) args.push("Content => " + repr$6(request.data));
	}
	if (!helperFunction && args.length > 2 || helperFunction && args.length > 1) code += "\n    " + args.join(",\n    ") + "\n";
	else code += args.join(", ");
	code += ");\n";
	if (!helperFunction) code += "$response = $ua->request($request);\n";
	return code;
}
function toPerlWarn(curlCommand, warnings = []) {
	return [_toPerl(parse$1(curlCommand, supportedArgs$11, warnings), warnings), warnings];
}
function toPerl(curlCommand) {
	return toPerlWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/php/php.js
var supportedArgs$10 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"max-time",
	"insecure",
	"no-insecure",
	"compressed",
	"no-compressed",
	"digest",
	"no-digest",
	"location",
	"no-location",
	"form",
	"form-string",
	"proxy",
	"proxy-user",
	"unix-socket"
]);
var regexSingleEscape$1 = /'|\\/gu;
var regexDoubleEscape$2 = /"|\$|\\|\p{C}|[^ \P{Z}]/gu;
function reprStr$4(s) {
	let [quote, regex] = ["'", regexSingleEscape$1];
	if (s.includes("'") && !s.includes("\"") || /[^\x20-\x7E]/.test(s)) [quote, regex] = ["\"", regexDoubleEscape$2];
	return quote + s.replace(regex, (c) => {
		switch (c) {
			case "$": return quote === "'" ? "$" : "\\$";
			case "\\": return "\\\\";
			case "'":
			case "\"": return c === quote ? "\\" + c : c;
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\v": return "\\v";
			case "\x1B": return "\\e";
			case "\f": return "\\f";
		}
		const hex = c.codePointAt(0).toString(16);
		if (hex.length > 2) return "\\u{" + hex + "}";
		return "\\x" + hex.padStart(2, "0");
	}) + quote;
}
function repr$5(w) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$4(t));
	else if (t.type === "variable") args.push("getenv(" + reprStr$4(t.value) + ") ?? " + reprStr$4(""));
	else if (t.type === "command") args.push("shell_exec(" + reprStr$4(t.value) + ")");
	return args.join(" . ");
}
function _toPhp(requests, warnings = []) {
	const request = getFirst(requests, warnings, { dataReadsFile: true });
	let cookieString;
	if (request.headers.has("cookie")) {
		cookieString = request.headers.get("cookie");
		request.headers.delete("cookie");
	}
	let phpCode = "<?php\n";
	phpCode += "$ch = curl_init();\n";
	phpCode += "curl_setopt($ch, CURLOPT_URL, " + repr$5(request.urls[0].url) + ");\n";
	phpCode += "curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);\n";
	phpCode += "curl_setopt($ch, CURLOPT_CUSTOMREQUEST, " + repr$5(request.urls[0].method) + ");\n";
	if (request.compressed) request.headers.setIfMissing("Accept-Encoding", "gzip");
	if (request.headers.length) {
		let headersArrayCode = "[\n";
		for (const [headerName, headerValue] of request.headers) {
			if (headerValue === null) continue;
			headersArrayCode += "    " + repr$5(joinWords([headerName, headerValue], ": ")) + ",\n";
		}
		headersArrayCode += "]";
		phpCode += "curl_setopt($ch, CURLOPT_HTTPHEADER, " + headersArrayCode + ");\n";
	}
	if (cookieString) phpCode += "curl_setopt($ch, CURLOPT_COOKIE, " + repr$5(cookieString) + ");\n";
	if (request.urls[0].auth && ["basic", "digest"].includes(request.authType)) {
		const authType = request.authType === "digest" ? "CURLAUTH_DIGEST" : "CURLAUTH_BASIC";
		phpCode += "curl_setopt($ch, CURLOPT_HTTPAUTH, " + authType + ");\n";
		phpCode += "curl_setopt($ch, CURLOPT_USERPWD, " + repr$5(joinWords(request.urls[0].auth, ":")) + ");\n";
	}
	if (request.data || request.multipartUploads) {
		let requestDataCode = "";
		if (request.multipartUploads) {
			requestDataCode = "[\n";
			for (const m of request.multipartUploads) {
				requestDataCode += "    " + repr$5(m.name) + " => ";
				if ("contentFile" in m) {
					requestDataCode += "new CURLFile(" + repr$5(m.contentFile);
					if (m.contentType) requestDataCode += ", " + repr$5(m.contentType);
					if (m.filename && !eq(m.filename, m.contentFile)) {
						if (!m.contentType) requestDataCode += ", null";
						requestDataCode += ", " + repr$5(m.filename);
					}
					requestDataCode += ")";
				} else if ("filename" in m && m.filename) {
					requestDataCode += "new CURLStringFile(" + repr$5(m.content);
					requestDataCode += ", " + repr$5(m.filename);
					if (m.contentType) requestDataCode += ", " + repr$5(m.contentType);
					requestDataCode += ")";
				} else requestDataCode += repr$5(m.content);
				requestDataCode += ",\n";
			}
			requestDataCode += "]";
		} else if (request.isDataBinary && request.data.charAt(0) === "@") requestDataCode = "file_get_contents(" + repr$5(request.data.slice(1)) + ")";
		else requestDataCode = repr$5(request.data);
		phpCode += "curl_setopt($ch, CURLOPT_POSTFIELDS, " + requestDataCode + ");\n";
	}
	if (request.proxy) {
		phpCode += "curl_setopt($ch, CURLOPT_PROXY, " + repr$5(request.proxy) + ");\n";
		if (request.proxyAuth) phpCode += "curl_setopt($ch, CURLOPT_PROXYUSERPWD, " + repr$5(request.proxyAuth) + ");\n";
	}
	if (request.timeout) phpCode += "curl_setopt($ch, CURLOPT_TIMEOUT, " + (parseInt(request.timeout.toString(), 10) || 0) + ");\n";
	if (request.unixSocket) phpCode += "curl_setopt($ch, CURLOPT_UNIX_SOCKET_PATH, " + repr$5(request.unixSocket) + ");\n";
	if (request.followRedirects) phpCode += "curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);\n";
	if (request.insecure) {
		phpCode += "curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);\n";
		phpCode += "curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);\n";
	}
	phpCode += "\n$response = curl_exec($ch);\n\n";
	phpCode += "curl_close($ch);\n";
	return phpCode;
}
function toPhpWarn(curlCommand, warnings = []) {
	return [_toPhp(parse$1(curlCommand, supportedArgs$10, warnings), warnings), warnings];
}
function toPhp(curlCommand) {
	return toPhpWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/php/guzzle.js
var supportedArgs$9 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"digest",
	"no-digest",
	"ntlm",
	"no-ntlm",
	"ntlm-wb",
	"no-ntlm-wb",
	"http3",
	"http3-only",
	"http2",
	"http2-prior-knowledge",
	"max-time",
	"connect-timeout",
	"insecure",
	"no-insecure",
	"cacert",
	"capath",
	"cert",
	"key",
	"compressed",
	"no-compressed",
	"location",
	"no-location",
	"proxy",
	"noproxy"
]);
function removeTrailingComma(str) {
	if (str.endsWith(",\n")) return str.slice(0, -2) + "\n";
	return str;
}
function jsonToPhp(obj, indent = 0) {
	if (obj === null) return "null";
	if (typeof obj === "boolean") return obj ? "true" : "false";
	if (typeof obj === "number") return obj.toString();
	if (typeof obj === "string") return reprStr$4(obj);
	if (Array.isArray(obj)) {
		if (obj.length === 0) return "[]";
		let str = "[\n";
		for (const item of obj) {
			str += " ".repeat(indent + 4);
			str += jsonToPhp(item, indent + 4);
			str += ",\n";
		}
		str = removeTrailingComma(str);
		str += " ".repeat(indent);
		str += "]";
		return str;
	}
	if (typeof obj === "object") {
		const entries = Object.entries(obj);
		if (entries.length === 0) return "new stdClass()";
		let str = "[\n";
		for (const [key, value] of entries) {
			str += " ".repeat(indent + 4);
			str += reprStr$4(key);
			str += " => ";
			str += jsonToPhp(value, indent + 4);
			str += ",\n";
		}
		str = removeTrailingComma(str);
		str += " ".repeat(indent);
		str += "]";
		return str;
	}
	throw new Error("Unknown type");
}
function jsonStrToPhp(obj, indent = 0) {
	const json = JSON.parse(obj);
	if (json === null) throw new Error("null as a top level JSON object doesn't work");
	return [jsonToPhp(json, indent), JSON.stringify(json) === obj];
}
function _toPhpGuzzle(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const url = request.urls[0].queryDict ? request.urls[0].urlWithoutQueryList : request.urls[0].url;
	const method = request.urls[0].method;
	const imports = /* @__PURE__ */ new Set(["GuzzleHttp\\Client"]);
	let guzzleCode = "$client = new Client();\n\n";
	guzzleCode += "$response = $client->";
	if (method.isString() && [
		"GET",
		"DELETE",
		"HEAD",
		"OPTIONS",
		"PATCH",
		"POST",
		"PUT"
	].includes(method.toString())) guzzleCode += method.toString().toLowerCase() + "(";
	else guzzleCode += "request(" + repr$5(method) + ", ";
	let options = "";
	if (request.urls[0].queryDict) {
		options += "    'query' => [\n";
		for (const [name, value] of request.urls[0].queryDict) {
			options += `        ${repr$5(name)} => `;
			if (Array.isArray(value)) {
				options += "[\n";
				for (const v of value) options += `            ${repr$5(v)},\n`;
				options = removeTrailingComma(options);
				options += "        ],\n";
			} else options += `${repr$5(value)},\n`;
		}
		options = removeTrailingComma(options);
		options += "    ],\n";
	}
	if (request.headers.length) {
		const headerReprs = [];
		for (const [name, value] of request.headers) {
			if (value === null) continue;
			headerReprs.push([repr$5(name), repr$5(value)]);
		}
		if (headerReprs.length) {
			const longestHeader = Math.max(...headerReprs.map((h) => h[0].length));
			options += "    'headers' => [\n";
			for (const [name, value] of headerReprs) options += `        ${name.padEnd(longestHeader)} => ${value},\n`;
			options = removeTrailingComma(options);
			options += "    ],\n";
		}
	}
	if (request.urls[0].auth) {
		const [user, password] = request.urls[0].auth;
		options += `    'auth' => [${repr$5(user)}, ${repr$5(password)}`;
		switch (request.authType) {
			case "basic":
			case "none": break;
			case "digest":
				options += ", 'digest'";
				break;
			case "ntlm":
			case "ntlm-wb":
				options += ", 'ntlm'";
				break;
			default: warnings.push(["unsupported-auth-type", "Guzzle does not support ${request.authType} authentication"]);
		}
		options += "],\n";
	}
	if (request.urls[0].uploadFile) {
		options += `    'body' => Psr7\\Utils::tryFopen(${repr$5(request.urls[0].uploadFile)}, 'r')\n`;
		imports.add("GuzzleHttp\\Psr7");
	} else if (request.multipartUploads) {
		options += "    'multipart' => [\n";
		for (const m of request.multipartUploads) {
			options += "        [\n";
			options += `            'name' => ${repr$5(m.name)},\n`;
			if ("content" in m) options += `            'contents' => ${repr$5(m.content)},\n`;
			else {
				if (m.filename && !eq(m.filename, m.contentFile)) options += `            'filename' => ${repr$5(m.filename)},\n`;
				options += `            'contents' => Psr7\\Utils::tryFopen(${repr$5(m.contentFile)}, 'r'),\n`;
				imports.add("GuzzleHttp\\Psr7");
			}
			options = removeTrailingComma(options);
			options += "        ],\n";
		}
		options = removeTrailingComma(options);
		options += "    ],\n";
	} else if (request.data) {
		const contentType = request.headers.getContentType();
		if (contentType === "application/x-www-form-urlencoded") {
			const [_, queryAsDict] = parseQueryString(request.data);
			if (queryAsDict) {
				options += "    'form_params' => [\n";
				for (const [name, value] of queryAsDict) {
					options += `        ${repr$5(name)} => `;
					if (Array.isArray(value)) {
						options += "[\n";
						for (const v of value) options += `            ${repr$5(v)},\n`;
						options = removeTrailingComma(options);
						options += "        ],\n";
					} else options += `${repr$5(value)},\n`;
				}
				options = removeTrailingComma(options);
				options += "    ],\n";
			} else options += `    'body' => ${repr$5(request.data)},\n`;
		} else if (contentType === "application/json" && request.data.isString()) try {
			const [json, roundtrips] = jsonStrToPhp(request.data.toString(), 4);
			if (!roundtrips) options += `    // 'body' => ${repr$5(request.data)},\n`;
			options += `    'json' => ${json},\n`;
		} catch (_a) {
			options += `    'body' => ${repr$5(request.data)},\n`;
		}
		else options += `    'body' => ${repr$5(request.data)},\n`;
	}
	if (request.noproxy) {
		options += `    'proxy' => [\n`;
		if (request.proxy) {
			options += `        'http' => ${repr$5(request.proxy)},\n`;
			options += `        'https' => ${repr$5(request.proxy)},\n`;
		}
		const noproxies = request.noproxy.split(",").map((s) => s.trim());
		options += `        'no' => [${noproxies.map((np) => repr$5(np)).join(", ")}]\n`;
		options += "    ],\n";
	} else if (request.proxy) options += `    'proxy' => ${repr$5(request.proxy)},\n`;
	if (request.timeout) options += `    'timeout' => ${parseFloat(request.timeout.toString()) || 0},\n`;
	if (request.connectTimeout) options += `    'connect_timeout' => ${parseFloat(request.connectTimeout.toString()) || 0},\n`;
	if (request.followRedirects === false) options += "    'allow_redirects' => false,\n";
	if (request.insecure) options += "    'verify' => false,\n";
	else if (request.cacert) options += `    'verify' => ${repr$5(request.cacert)},\n`;
	else if (request.capath) options += `    'verify' => ${repr$5(request.capath)},\n`;
	if (request.cert) {
		const [cert, password] = request.cert;
		if (password) options += `    'cert' => [${repr$5(cert)}, ${repr$5(password)}],\n`;
		else options += `    'cert' => ${repr$5(cert)},\n`;
	}
	if (request.key) options += `    'ssl_key' => ${repr$5(request.key)},\n`;
	if (request.http3) options += "    'http_version' => 3.0,\n";
	else if (request.http2) options += "    'http_version' => 2.0,\n";
	options = removeTrailingComma(options);
	guzzleCode += repr$5(url);
	if (options) {
		guzzleCode += ", [\n";
		guzzleCode += options;
		guzzleCode += "]";
	}
	guzzleCode += ");";
	return "<?php\nrequire 'vendor/autoload.php';\n\n" + Array.from(imports).sort().map((i) => "use " + i + ";\n").join("") + "\n" + guzzleCode + "\n";
}
function toPhpGuzzleWarn(curlCommand, warnings = []) {
	return [_toPhpGuzzle(parse$1(curlCommand, supportedArgs$9, warnings), warnings), warnings];
}
function toPhpGuzzle(curlCommand) {
	return toPhpGuzzleWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/php/requests.js
var supportedArgs$8 = /* @__PURE__ */ new Set([...COMMON_SUPPORTED_ARGS]);
function _toPhpRequests(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	let headerString;
	if (request.headers.length) {
		headerString = "$headers = array(\n";
		let i = 0;
		for (const [headerName, headerValue] of request.headers) {
			if (headerValue === null) continue;
			headerString += "    " + repr$5(headerName) + " => " + repr$5(headerValue);
			if (i < request.headers.length - 1) headerString += ",\n";
			i++;
		}
		headerString += "\n);";
	} else headerString = "$headers = array();";
	let optionsString;
	if (request.urls[0].auth) {
		const [user, password] = request.urls[0].auth;
		optionsString = "$options = array('auth' => array(" + repr$5(user) + ", " + repr$5(password) + "));";
	}
	let dataString;
	if (request.data) {
		const [parsedQueryString] = parseQueryString(request.data);
		dataString = "$data = array(\n";
		if (!parsedQueryString || !parsedQueryString.length) dataString = "$data = " + repr$5(request.data) + ";";
		else {
			const terms = [];
			for (const q of parsedQueryString) {
				const [key, value] = q;
				terms.push("    " + repr$5(key) + " => " + repr$5(value));
			}
			dataString += terms.join(",\n") + "\n);";
		}
	}
	let requestLine = "$response = Requests::" + request.urls[0].method.toLowerCase().toString() + "(" + repr$5(request.urls[0].url);
	requestLine += ", $headers";
	if (dataString) requestLine += ", $data";
	if (optionsString) requestLine += ", $options";
	requestLine += ");";
	let phpCode = "<?php\n";
	phpCode += "include('vendor/rmccue/requests/library/Requests.php');\n";
	phpCode += "Requests::register_autoloader();\n";
	phpCode += headerString + "\n";
	if (dataString) phpCode += dataString + "\n";
	if (optionsString) phpCode += optionsString + "\n";
	phpCode += requestLine;
	return phpCode + "\n";
}
function toPhpRequestsWarn(curlCommand, warnings = []) {
	return [_toPhpRequests(parse$1(curlCommand, supportedArgs$8, warnings), warnings), warnings];
}
function toPhpRequests(curlCommand) {
	return toPhpRequestsWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/powershell.js
var unprintableChars = /\p{C}|[^ \P{Z}]/gu;
var regexDoubleEscape$1 = /\$|`|"|\p{C}|[^ \P{Z}]/gu;
function escapeStr(s, quote) {
	if (quote === "\"") return s.replace(regexDoubleEscape$1, (c) => {
		switch (c) {
			case "\0": return "`0";
			case "\x07": return "`a";
			case "\b": return "`b";
			case "\x1B": return "`e";
			case "\f": return "`f";
			case "\n": return "`n";
			case "\r": return "`r";
			case "	": return "`t";
			case "\v": return "`v";
			case "$": return "`$";
			case "`": return "``";
			case "\"": return "`\"";
		}
		return "`u{" + c.codePointAt(0).toString(16) + "}";
	});
	return s.replace("'", "''");
}
function repr$4(w) {
	let quote = "\"";
	if (w.tokens.length === 1 && typeof w.tokens[0] === "string" && !unprintableChars.test(w.tokens[0]) && w.tokens[0].includes("'") && !w.tokens[0].includes("\"")) quote = "'";
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(escapeStr(t, quote));
	else if (t.type === "variable") args.push(t.text);
	else if (t.text.startsWith("$(") && t.text.endsWith(")")) args.push(t.text);
	else args.push("$(" + t.text + ")");
	if (w.tokens.length === 1 && typeof w.tokens[0] !== "string") return args.join("");
	return quote + args.join("") + quote;
}
var supportedArgs$7 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"upload-file",
	"output",
	"location",
	"location-trusted",
	"max-redirs",
	"proxy",
	"insecure",
	"max-time",
	"keepalive",
	"http2",
	"http3"
]);
function requestToPowershell(request, url, restMethod, warnings) {
	let code = "";
	const command = restMethod ? "Invoke-RestMethod" : "Invoke-WebRequest";
	const args = [];
	const method = url.method;
	const methodStr = url.method.toString();
	if (url.queryList && url.queryDict && url.queryDict.every((q) => !Array.isArray(q[1])) && method.isString() && methodStr === "GET" && !(url.uploadFile || request.data || request.multipartUploads)) {
		code += "$body = @{\n";
		for (const [name, value] of url.queryList) code += "    " + repr$4(name) + " = " + repr$4(value) + "\n";
		code += "}\n";
		args.push(["-Uri", repr$4(url.urlWithoutQueryList)]);
		args.push(["-Body", "$body"]);
		warnings.push(["data-get", "the -Body will be sent in the URL as a query string"]);
	} else args.push(["-Uri", repr$4(url.url)]);
	const methods = {
		DEFAULT: "Default",
		DELETE: "Delete",
		GET: "Get",
		HEAD: "Head",
		MERGE: "Merge",
		OPTIONS: "Options",
		PATCH: "Patch",
		POST: "Post",
		PUT: "Put",
		TRACE: "Trace"
	};
	if (url.method.isString() && methodStr === "GET") {} else if (url.method.isString() && methodStr in methods) args.push(["-Method", methods[methodStr]]);
	else args.push(["-CustomMethod", repr$4(method)]);
	if (request.cookies) {
		code += "$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession\n";
		for (const [name, value] of request.cookies) {
			code += "$cookie = New-Object System.Net.Cookie\n";
			code += "$cookie.Name = " + repr$4(name) + "\n";
			code += "$cookie.Value = " + repr$4(value) + "\n";
			code += "$cookie.Domain = " + repr$4(url.urlObj.host) + "\n";
			code += "$session.Cookies.Add($cookie)\n";
		}
		args.push(["-WebSession", "$session"]);
		request.headers.delete("Cookie");
	}
	const headerArgs = [];
	const headerLines = [];
	for (const [headerName, headerValue] of request.headers) {
		if (headerValue === null) continue;
		if (headerName.toLowerCase().toString() === "content-type") headerArgs.push(["-ContentType", repr$4(headerValue)]);
		else if (headerName.toLowerCase().toString() === "user-agent") headerArgs.push(["-UserAgent", repr$4(headerValue)]);
		else headerLines.push(repr$4(headerName) + " = " + repr$4(headerValue));
	}
	if (url.auth) {
		const [username, password] = url.auth;
		code += "$username = " + repr$4(username) + "\n";
		code += "$password = ConvertTo-SecureString " + repr$4(password) + " -AsPlainText -Force\n";
		code += "$credential = New-Object System.Management.Automation.PSCredential($username, $password)\n";
		args.push(["-Credential", "$credential"]);
		args.push(["-Authentication", "Basic"]);
		if (url.urlObj.scheme.toString() === "http") args.push(["-AllowUnencryptedAuthentication"]);
	}
	if (headerLines.length) {
		code += "$headers = @{\n";
		code += "    " + headerLines.join("\n    ") + "\n";
		code += "}\n";
		args.push(["-Headers", "$headers"]);
	}
	args.push(...headerArgs);
	if (url.uploadFile) {
		if (eq(url.uploadFile, "-") || eq(url.uploadFile, ".")) {}
		args.push(["-InFile", repr$4(url.uploadFile)]);
	} else if (request.multipartUploads) {
		code += "$form = @{\n";
		for (const m of request.multipartUploads) if ("content" in m) code += "    " + repr$4(m.name) + " = " + repr$4(m.content) + "\n";
		else {
			if ("filename" in m && m.filename && !eq(m.filename, m.contentFile)) warnings.push(["powershell-multipart-fake-filename", "PowerShell doesn't support multipart uploads that read a certain filename but send a different filename"]);
			code += "    " + repr$4(m.name) + " = Get-Item " + repr$4(m.contentFile) + "\n";
		}
		code += "}\n";
		args.push(["-Form", "$form"]);
	} else if (request.dataArray && request.dataArray.length === 1 && !(request.dataArray[0] instanceof Word) && !request.dataArray[0].name) args.push(["-InFile", repr$4(request.dataArray[0].filename)]);
	else if (request.data) {
		if (request.headers.getContentType() === "application/x-www-form-urlencoded") {
			let queryList, queryDict;
			try {
				[queryList, queryDict] = parseQueryString(request.data);
			} catch (_a) {}
			if (queryList && queryDict && queryDict.every((q) => !Array.isArray(q[1]))) {
				code += "$body = @{\n";
				for (const [name, value] of queryList) code += "    " + repr$4(name) + " = " + repr$4(value) + "\n";
				code += "}\n";
				args.push(["-Body", "$body"]);
			} else {
				args.push(["-Body", repr$4(request.data)]);
				if (methodStr === "POST" && request.data.includes("=")) warnings.push(["post-string", "all -Body text after the first '=' will be escaped"]);
			}
		} else {
			args.push(["-Body", repr$4(request.data)]);
			if (methodStr === "POST" && request.data.includes("=")) warnings.push(["post-string", "all -Body text after the first '=' will be escaped"]);
		}
		if (methodStr === "GET") warnings.push(["data-get", "the -Body will be sent in the URL as a query string"]);
	}
	if (request.followRedirects === false) args.push(["-MaximumRedirection", "0"]);
	else if (request.maxRedirects && request.maxRedirects.toString() !== "5") args.push(["-MaximumRedirection", request.maxRedirects.toString()]);
	if (request.followRedirectsTrusted) args.push(["-PreserveAuthorizationOnRedirect"]);
	if (request.proxy) args.push(["-Proxy", repr$4(request.proxy)]);
	if (request.proxyAuth) {}
	if (request.noproxy) {}
	if (request.insecure) args.push(["-SkipCertificateCheck"]);
	if (request.timeout) args.push(["-TimeoutSec", request.timeout.toString()]);
	if (request.keepAlive === false) args.push(["-DisableKeepAlive"]);
	if (request.http2) args.push(["-HttpVersion", "2.0"]);
	else if (request.http3) args.push(["-HttpVersion", "3.0"]);
	if (url.output) args.push(["-OutFile", repr$4(url.output)]);
	const joiner = args.length > 3 || args.reduce((a, b) => a + b.length, 0) > 75 ? " `\n    " : " ";
	return code + "$response = " + command + " " + args.map((a) => a.join(" ")).join(joiner) + "\n";
}
function toPowershell(requests, restMethod = true, warnings = []) {
	const commands = [];
	for (const request of requests) {
		warnIfPartsIgnored(request, warnings, {
			dataReadsFile: true,
			multipleUrls: true
		});
		if (request.dataReadsFile && request.dataArray && request.dataArray.length && (request.dataArray.length > 1 || !(request.dataArray[0] instanceof Word) && request.dataArray[0].name)) warnings.push(["unsafe-data", "the generated data content is wrong, " + JSON.stringify("@" + request.dataReadsFile) + " means read the file " + JSON.stringify(request.dataReadsFile)]);
		for (const url of request.urls) commands.push(requestToPowershell(request, url, restMethod, warnings));
	}
	return commands.join("\n\n");
}
function _toPowershellWebRequest(requests, warnings = []) {
	return toPowershell(requests, false, warnings);
}
function toPowershellWebRequestWarn(curlCommand, warnings = []) {
	return [_toPowershellWebRequest(parse$1(curlCommand, supportedArgs$7, warnings), warnings), warnings];
}
function toPowershellWebRequest(curlCommand) {
	return toPowershellWebRequestWarn(curlCommand)[0];
}
function _toPowershellRestMethod(requests, warnings = []) {
	return toPowershell(requests, true, warnings);
}
function toPowershellRestMethodWarn(curlCommand, warnings = []) {
	return [_toPowershellRestMethod(parse$1(curlCommand, supportedArgs$7, warnings), warnings), warnings];
}
function toPowershellRestMethod(curlCommand) {
	return toPowershellWebRequestWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/python/http.js
var supportedArgs$6 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"max-time",
	"insecure",
	"no-insecure",
	"upload-file"
]);
function _toPythonHttp(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const osVars = {};
	const imports = /* @__PURE__ */ new Set();
	let code = "";
	if (eq(request.urls[0].urlObj.scheme, "https")) code += "conn = http.client.HTTPSConnection(";
	else code += "conn = http.client.HTTPConnection(";
	const classArgs = [repr$15(request.urls[0].urlObj.host, osVars, imports)];
	if (request.urls[0].urlObj.port) {}
	if (request.timeout) classArgs.push(`timeout=${asFloat(request.timeout, osVars, imports)}`);
	if (request.insecure && eq(request.urls[0].urlObj.scheme, "https")) {
		classArgs.push("context=ssl._create_unverified_context()");
		imports.add("ssl");
	}
	let joinedClassArgs = classArgs.join(", ");
	if (joinedClassArgs.length > 80) joinedClassArgs = "\n    " + classArgs.join(",\n    ") + "\n";
	code += joinedClassArgs + ")\n";
	if (request.urls[0].auth) {
		const [user, password] = request.urls[0].auth;
		if (request.authType === "basic") {
			const authHeader = "Basic " + btoa(`${user.toString()}:${password.toString()}`);
			request.headers.setIfMissing("Authorization", authHeader);
			imports.add("");
		}
	}
	if (request.headers.length) code += formatHeaders(request.headers, {}, osVars, imports);
	let dataAsJson, jsonRoundtrips;
	const contentType = request.headers.get("content-type");
	if (request.dataArray && request.dataArray.length === 1 && contentType && contentType.split(";")[0].toString().trim() === "application/json" && request.dataArray) [dataAsJson, jsonRoundtrips] = formatDataAsJson(request.dataArray[0], imports, osVars);
	if (dataAsJson) code += dataAsJson;
	code += "conn.request(";
	const args = [repr$15(request.urls[0].method, osVars, imports), repr$15(mergeWords(request.urls[0].urlObj.path, request.urls[0].urlObj.query), osVars, imports)];
	if (dataAsJson) {
		args.push("json.dumps(json_data)");
		if (!jsonRoundtrips && request.data) args.push("# " + repr$15(request.data, osVars, imports));
		imports.add("json");
	} else if (request.urls[0].uploadFile) {
		if (eq(request.urls[0].uploadFile, "-") || eq(request.urls[0].uploadFile, ".")) {
			args.push("sys.stdin.buffer");
			imports.add("sys");
		} else args.push("open(" + repr$15(request.urls[0].uploadFile, osVars, imports, false, true) + ", 'rb')");
	} else if (request.dataArray && request.dataArray.length === 1 && !(request.dataArray[0] instanceof Word) && !request.dataArray[0].name) args.push("open(" + repr$15(request.dataArray[0].filename, osVars, imports, false, true) + ", 'rb')");
	else if (request.data) args.push(repr$15(request.data, osVars, imports));
	if (request.headers.length) {
		if (args.length === 2) args.push("headers=headers");
		else args.push("headers");
	}
	let joinedArgs = args.join(", ");
	if (joinedArgs.length > 80) joinedArgs = "\n    " + args.join(",\n    ") + "\n";
	code += joinedArgs + ")\n";
	code += "response = conn.getresponse()\n";
	let importCode = "import http.client\n";
	importCode += printImports(imports);
	importCode += "\n";
	return importCode + code;
}
function toPythonHttpWarn(curlCommand, warnings = []) {
	return [_toPythonHttp(parse$1(curlCommand, supportedArgs$6, warnings), warnings), warnings];
}
function toPythonHttp(curlCommand) {
	return toPythonHttpWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/r/httr.js
var supportedArgs$5 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"insecure",
	"no-insecure"
]);
var RESERVED_WORDS = /* @__PURE__ */ new Set([
	"if",
	"else",
	"repeat",
	"while",
	"function",
	"for",
	"in",
	"next",
	"break",
	"TRUE",
	"FALSE",
	"NULL",
	"Inf",
	"NaN",
	"NA",
	"NA_integer_",
	"NA_real_",
	"NA_complex_",
	"NA_character_"
]);
var regexBacktickEscape = /`|\\|\p{C}|[^ \P{Z}]/gu;
function reprBacktick(s) {
	if (s instanceof Word) {
		if (!s.isString()) {}
		s = s.toString();
	}
	if ((s.match(/^[a-zA-Z][a-zA-Z0-9._]*$/) || s.match(/^\.[a-zA-Z][a-zA-Z0-9._]*$/)) && !RESERVED_WORDS.has(s)) return s;
	return "`" + s.replace(regexBacktickEscape, (c) => {
		switch (c) {
			case "\x07": return "\\a";
			case "\b": return "\\b";
			case "\f": return "\\f";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\v": return "\\v";
			case "\\": return "\\\\";
			case "`": return "\\`";
		}
		const hex = c.codePointAt(0).toString(16);
		if (hex.length <= 2) return "\\x" + hex.padStart(2, "0");
		if (hex.length <= 4) return "\\u" + hex.padStart(4, "0");
		return "\\U" + hex.padStart(8, "0");
	}) + "`";
}
function reprStr$3(s) {
	return reprStr$14(s, s.includes("\"") && !s.includes("'") ? "'" : "\"");
}
function repr$3(w) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$3(t));
	else if (t.type === "variable") args.push("Sys.getenv(" + reprStr$3(t.value) + ")");
	else args.push("system(" + reprStr$3(t.value) + ", intern = TRUE)");
	if (args.length === 1) return args[0];
	return "paste0(" + args.join(", ") + ")";
}
function toNumeric(w) {
	if (w.isString()) {
		const s = w.toString();
		if (parseFloat(s).toString() === s) return s;
	}
	return "as.numeric(" + repr$3(w) + ")";
}
function getCookieDict(request) {
	if (!request.cookies) return null;
	let cookieDict = "cookies = c(\n";
	const lines = [];
	for (const [key, value] of request.cookies) try {
		const decoded = wordDecodeURIComponent(value.replace(/\+/g, " "));
		lines.push("  " + reprBacktick(key) + " = " + repr$3(decoded));
	} catch (_a) {
		return null;
	}
	cookieDict += lines.join(",\n");
	cookieDict += "\n)\n";
	request.headers.delete("Cookie");
	return cookieDict;
}
function getQueryList$1(request) {
	if (request.urls[0].queryList === void 0) return;
	let queryList = "params = list(\n";
	queryList += request.urls[0].queryList.map((param) => {
		const [key, value] = param;
		return "  " + reprBacktick(key) + " = " + repr$3(value);
	}).join(",\n");
	queryList += "\n)\n";
	return queryList;
}
function getFilesString$2(request) {
	if (!request.multipartUploads) return;
	let filesString = "files = list(\n";
	filesString += request.multipartUploads.map((m) => {
		let fileParam;
		if ("contentFile" in m) fileParam = "  " + reprBacktick(m.name) + " = upload_file(" + repr$3(m.contentFile) + ")";
		else fileParam = "  " + reprBacktick(m.name) + " = " + repr$3(m.content);
		return fileParam;
	}).join(",\n");
	filesString += "\n)\n";
	return filesString;
}
function _toR(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const cookieDict = getCookieDict(request);
	let headerDict;
	if (request.headers.length) {
		const hels = [];
		headerDict = "headers = c(\n";
		for (const [headerName, headerValue] of request.headers) if (headerValue !== null) hels.push("  " + reprBacktick(headerName) + " = " + repr$3(headerValue));
		headerDict += hels.join(",\n");
		headerDict += "\n)\n";
	}
	const queryList = getQueryList$1(request);
	let dataString;
	let dataIsList;
	let filesString;
	if (request.multipartUploads) filesString = getFilesString$2(request);
	else if (request.data) {
		if (request.data.startsWith("@") && !request.isDataRaw) dataString = "data = upload_file(" + repr$3(request.data.slice(1)) + ")";
		else {
			const [parsedQueryString] = parseQueryString(request.data);
			dataIsList = parsedQueryString && parsedQueryString.length;
			if (dataIsList) {
				dataString = "data = list(\n";
				dataString += parsedQueryString.map((q) => {
					const [key, value] = q;
					return "  " + reprBacktick(key) + " = " + repr$3(value);
				}).join(",\n");
				dataString += "\n)\n";
			} else dataString = "data = " + repr$3(request.data) + "\n";
		}
	}
	const url = request.urls[0].queryList ? request.urls[0].urlWithoutQueryList : request.urls[0].url;
	let requestLine = "res <- httr::";
	if ([
		"GET",
		"HEAD",
		"PATCH",
		"PUT",
		"DELETE",
		"POST"
	].includes(request.urls[0].method.toString())) requestLine += request.urls[0].method.toString() + "(";
	else {
		requestLine += "VERB(" + repr$3(request.urls[0].method) + ", ";
		if (!eq(request.urls[0].method, request.urls[0].method.toUpperCase())) warnings.push(["non-uppercase-method", "httr will uppercase the method: " + JSON.stringify(request.urls[0].method.toString())]);
	}
	requestLine += "url = " + repr$3(url);
	let requestLineBody = "";
	if (headerDict) requestLineBody += ", httr::add_headers(.headers=headers)";
	if (request.urls[0].queryList) requestLineBody += ", query = params";
	if (cookieDict) requestLineBody += ", httr::set_cookies(.cookies = cookies)";
	if (request.multipartUploads) requestLineBody += ", body = files, encode = \"multipart\"";
	else if (request.data) {
		requestLineBody += ", body = data";
		if (dataIsList) requestLineBody += ", encode = \"form\"";
	}
	if (request.insecure) requestLineBody += ", config = httr::config(ssl_verifypeer = FALSE)";
	if (request.urls[0].auth) {
		const [user, password] = request.urls[0].auth;
		requestLineBody += ", httr::authenticate(" + repr$3(user) + ", " + repr$3(password) + ")";
	}
	requestLineBody += ")";
	requestLine += requestLineBody;
	let rstatsCode = "";
	rstatsCode += "library(httr)\n\n";
	if (cookieDict) rstatsCode += cookieDict + "\n";
	if (headerDict) rstatsCode += headerDict + "\n";
	if (queryList !== void 0) rstatsCode += queryList + "\n";
	if (dataString) rstatsCode += dataString + "\n";
	else if (filesString) rstatsCode += filesString + "\n";
	rstatsCode += requestLine;
	return rstatsCode + "\n";
}
function toRWarn(curlCommand, warnings = []) {
	return [_toR(parse$1(curlCommand, supportedArgs$5, warnings), warnings), warnings];
}
function toR(curlCommand) {
	return toRWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/r/httr2.js
var supportedArgs$4 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"insecure",
	"no-insecure",
	"oauth2-bearer",
	"max-redirs",
	"max-time",
	"connect-timeout",
	"retry",
	"retry-max-time"
]);
function getQueryList(request) {
	return request.urls[0].queryList || [];
}
function getHeaderList(request) {
	const headerList = [];
	if (request.headers.length) {
		for (const [headerName, headerValue] of request.headers) if (headerValue !== null) headerList.push([headerName, headerValue]);
	}
	return headerList;
}
function getMultipartParams(request) {
	if (!request.multipartUploads) return;
	return request.multipartUploads.map((m) => {
		let content;
		if ("contentFile" in m) content = `curl::form_file(${repr$3(m.contentFile)})`;
		else content = repr$3(m.content);
		return [m.name, content];
	});
}
function addBodyStep(steps, request, contentType) {
	if (request.multipartUploads) {
		const params = getMultipartParams(request);
		return addCurlStep(steps, "req_body_multipart", [], params);
	}
	if (!request.data) return steps;
	if (request.data.startsWith("@") && !request.isDataRaw) {
		const filePath = request.data.slice(1);
		steps = addCurlStep(steps, "req_body_file", [repr$3(filePath)]);
	} else {
		const [parsedQueryString] = parseQueryString(request.data);
		if (parsedQueryString && parsedQueryString.length) steps = addCurlStep(steps, "req_body_form", [], parsedQueryString);
		else {
			contentType = contentType || "application/x-www-form-urlencoded";
			steps = addCurlStep(steps, "req_body_raw", [repr$3(request.data)], [["type", reprStr$3(contentType)]]);
		}
	}
	return steps;
}
function addCurlStep(steps, f, mainArgs, dots = [], keepIfEmpty = false) {
	const dotArgs = dots.map((dot) => {
		let [name, value] = dot;
		if (value instanceof Word) value = repr$3(value);
		if (name === "" || name instanceof Word && name.isEmpty()) return value;
		if (name instanceof Word) name = reprBacktick(name);
		return `${name} = ${value}`;
	});
	const args = mainArgs.concat(...dotArgs);
	if (args.length === 0 && !keepIfEmpty) return steps;
	let newStep;
	if (dots.length === 0 || args.length === 1) newStep = `${f}(${args.join(", ")})`;
	else {
		const indent = "    ";
		newStep = `${f}(\n${indent}${args.join(`,\n${indent}`)}\n  )`;
	}
	return steps.concat(newStep);
}
function _toRHttr2(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const queryList = getQueryList(request);
	const contentType = request.headers.getContentType();
	request.headers.delete("Content-Type");
	if (request.oauth2Bearer && request.authType === "bearer") request.headers.delete("Authorization");
	const headerList = getHeaderList(request);
	const url = request.urls[0].queryList ? request.urls[0].urlWithoutQueryList : request.urls[0].url;
	const method = request.urls[0].method;
	if (!eq(method, method.toUpperCase())) warnings.push(["non-uppercase-method", "httr will uppercase the method: " + JSON.stringify(method.toString())]);
	let steps = [`request(${repr$3(url)})`];
	if (method.toString() != "GET") steps = addCurlStep(steps, "req_method", [repr$3(method)]);
	steps = addCurlStep(steps, "req_url_query", [], queryList);
	steps = addCurlStep(steps, "req_headers", [], headerList);
	steps = addBodyStep(steps, request, contentType);
	if (request.urls[0].auth && request.authType === "basic") {
		const [user, password] = request.urls[0].auth;
		steps = addCurlStep(steps, "req_auth_basic", [repr$3(user), repr$3(password)]);
	} else if (request.oauth2Bearer && request.authType === "bearer") steps = addCurlStep(steps, "req_auth_bearer_token", [repr$3(request.oauth2Bearer)]);
	if (request.proxy) {
		const url = request.proxy.toString();
		addCurlStep(steps, "req_proxy", [url]);
	}
	if (request.timeout) steps = addCurlStep(steps, "req_timeout", [toNumeric(request.timeout)]);
	const curlOptions = [];
	if (request.insecure) curlOptions.push(["ssl_verifypeer", "0"]);
	if (request.maxRedirects !== void 0) curlOptions.push(["maxredirs", toNumeric(request.maxRedirects)]);
	if (request.connectTimeout) curlOptions.push(["connecttimeout", toNumeric(request.connectTimeout)]);
	steps = addCurlStep(steps, "req_options", [], curlOptions);
	const retryOptions = [];
	if (request.retry) retryOptions.push(["max_tries", toNumeric(request.retry)]);
	if (request.retryMaxTime) retryOptions.push(["max_seconds", toNumeric(request.retryMaxTime)]);
	steps = addCurlStep(steps, "req_retry", [], retryOptions);
	const performArgs = [];
	if (request.verbose) performArgs.push(["verbosity", "1"]);
	steps = addCurlStep(steps, "req_perform", [], performArgs, true);
	let rstatsCode = "library(httr2)\n\n";
	rstatsCode += steps.join(" |>\n  ");
	return rstatsCode + "\n";
}
function toRHttr2Warn(curlCommand, warnings = []) {
	return [_toRHttr2(parse$1(curlCommand, supportedArgs$4, warnings), warnings), warnings];
}
function toRHttr2(curlCommand) {
	return toRHttr2Warn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/ruby/ruby.js
var supportedArgs$3 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"http0.9",
	"http1.0",
	"http1.1",
	"insecure",
	"no-digest",
	"no-http0.9",
	"no-insecure",
	"output",
	"proxy",
	"proxy-user",
	"upload-file",
	"next"
]);
var regexSingleEscape = /'|\\/gu;
var regexDoubleEscape = /"|\\|\p{C}|[^ \P{Z}]|#[{@$]/gu;
var regexCurlyEscape = /\}|\\|\p{C}|[^ \P{Z}]|#[{@$]/gu;
var regexDigit = /[0-9]/;
function reprStr$2(s, quote) {
	if (quote === void 0) {
		quote = "'";
		if (s.match(/\p{C}|[^ \P{Z}]/gu) || s.includes("'") && !s.includes("\"")) quote = "\"";
	}
	const regexEscape = quote === "'" ? regexSingleEscape : quote === "\"" ? regexDoubleEscape : regexCurlyEscape;
	const startQuote = quote[0];
	const endQuote = quote === "{}" ? quote[1] : quote[0];
	return startQuote + s.replace(regexEscape, (c, index, string) => {
		switch (c[0]) {
			case "\x07": return "\\a";
			case "\b": return "\\b";
			case "\f": return "\\f";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\v": return "\\v";
			case "\x1B": return "\\e";
			case "\\": return "\\\\";
			case "'": return "\\'";
			case "\"": return "\\\"";
			case "#": return "\\" + c;
			case "}": return "\\}";
			case "\0": if (!regexDigit.test(string.charAt(index + 1))) return "\\0";
		}
		const codePoint = c.codePointAt(0);
		const hex = codePoint.toString(16);
		if (hex.length <= 2 && codePoint < 127) return "\\x" + hex.padStart(2, "0");
		if (hex.length <= 4) return "\\u" + hex.padStart(4, "0");
		return "\\u{" + hex + "}";
	}) + endQuote;
}
function repr$2(w) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr$2(t));
	else if (t.type === "variable") args.push("ENV[" + reprStr$2(t.value) + "]");
	else args.push("%x" + reprStr$2(t.value, "{}"));
	return args.join(" + ");
}
function validSymbol(s) {
	return s.isString() && /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(s.toString());
}
function reprSymbol(s) {
	if (!validSymbol(s)) return repr$2(s);
	return s.toString();
}
function objToRuby(obj, indent = 0) {
	if (obj instanceof Word) return repr$2(obj);
	switch (typeof obj) {
		case "string": return reprStr$2(obj);
		case "number": return obj.toString();
		case "boolean": return obj ? "true" : "false";
		case "object":
			if (obj === null) return "nil";
			if (Array.isArray(obj)) {
				if (obj.length === 0) return "[]";
				else {
					let s = "[\n";
					for (const [i, item] of obj.entries()) {
						s += " ".repeat(indent + 2) + objToRuby(item, indent + 2);
						s += i === obj.length - 1 ? "\n" : ",\n";
					}
					s += " ".repeat(indent) + "]";
					return s;
				}
			} else {
				if (Object.keys(obj).length === 0) return "{}";
				let s = "{\n";
				const objEntries = Object.entries(obj);
				for (const [i, [k, v]] of objEntries.entries()) {
					s += " ".repeat(indent + 2) + reprStr$2(k) + " => " + objToRuby(v, indent + 2);
					s += i === objEntries.length - 1 ? "\n" : ",\n";
				}
				s += " ".repeat(indent) + "}";
				return s;
			}
		default: throw new CCError("unexpected object type that shouldn't appear in JSON: " + typeof obj);
	}
}
function queryToRubyDict(q, indent = 0) {
	if (q.length === 0) return "{}";
	let s = "{\n";
	for (const [i, [k, v]] of q.entries()) {
		s += " ".repeat(indent + 2) + repr$2(k) + " => " + objToRuby(v, indent + 2);
		s += i === q.length - 1 ? "\n" : ",\n";
	}
	s += " ".repeat(indent) + "}";
	return s;
}
function getDataString$1(request) {
	if (!request.data) return ["", false];
	if (request.dataArray && request.dataArray.length === 1 && !(request.dataArray[0] instanceof Word) && !request.dataArray[0].name) {
		const { filetype, filename } = request.dataArray[0];
		if (eq(filename, "-")) {
			if (filetype === "binary") return ["req.body = STDIN.read.delete(\"\\n\")\n", false];
			else return ["req.body = STDIN.read.delete(\"\\n\")\n", false];
		}
		switch (filetype) {
			case "binary": return ["req.body = File.binread(" + repr$2(filename) + ").delete(\"\\n\")\n", false];
			case "data":
			case "json": return ["req.body = File.read(" + repr$2(filename) + ").delete(\"\\n\")\n", false];
			case "urlencode": return ["req.body = File.read(" + repr$2(filename) + ").delete(\"\\n\")\n", false];
		}
	}
	const contentTypeHeader = request.headers.get("content-type");
	if (contentTypeHeader && eq(contentTypeHeader.split(";")[0].trim(), "application/json") && request.data.isString()) try {
		const dataAsStr = request.data.toString();
		const dataAsJson = JSON.parse(dataAsStr);
		if (typeof dataAsJson === "object" && dataAsJson !== null) {
			const roundtrips = JSON.stringify(dataAsJson) === dataAsStr;
			let code = "";
			if (!roundtrips) {
				code += "# The object won't be serialized exactly like this\n";
				code += "# req.body = " + repr$2(request.data) + "\n";
			}
			code += "req.body = " + objToRuby(dataAsJson) + ".to_json\n";
			return [code, true];
		}
	} catch (_a) {}
	const [_, queryAsDict] = parseQueryString(request.data);
	if (!request.isDataBinary && queryAsDict) return ["req.set_form_data(" + queryToRubyDict(queryAsDict) + ")\n", false];
	return ["req.body = " + repr$2(request.data) + "\n", false];
}
function getFilesString$1(request) {
	if (!request.multipartUploads) return "";
	const multipartUploads = request.multipartUploads.map((m) => {
		const name = repr$2(m.name);
		const sentFilename = "filename" in m && m.filename && repr$2(m.filename);
		if ("contentFile" in m) {
			if (eq(m.contentFile, "-")) {
				if (request.stdinFile) return [
					name,
					"File.open(" + repr$2(request.stdinFile) + ")",
					sentFilename
				];
				else if (request.stdin) return [
					name,
					repr$2(request.stdin),
					sentFilename
				];
				return [
					name,
					"STDIN",
					sentFilename
				];
			} else if (m.contentFile === m.filename) return [name, "File.open(" + repr$2(m.contentFile) + ")"];
			return [
				name,
				"File.open(" + repr$2(m.contentFile) + ")",
				sentFilename
			];
		}
		return [
			name,
			repr$2(m.content),
			sentFilename
		];
	});
	let filesString = "req.set_form(\n";
	if (multipartUploads.length === 0) filesString += "  [],\n";
	else {
		filesString += "  [\n";
		for (const [i, [name, content, filename]] of multipartUploads.entries()) {
			filesString += "    [\n";
			filesString += "      " + name + ",\n";
			filesString += "      " + content;
			if (typeof filename === "string") {
				filesString += ",\n";
				filesString += "      {filename: " + filename + "}\n";
			} else filesString += "\n";
			if (i === multipartUploads.length - 1) filesString += "    ]\n";
			else filesString += "    ],\n";
		}
		filesString += "  ],\n";
	}
	filesString += "  'multipart/form-data'\n";
	filesString += ")\n";
	return filesString;
}
function requestToRuby(request, warnings, imports) {
	warnIfPartsIgnored(request, warnings, { dataReadsFile: true });
	if (request.dataReadsFile && request.dataArray && request.dataArray.length && (request.dataArray.length > 1 || !(request.dataArray[0] instanceof Word) && request.dataArray[0].name)) warnings.push(["unsafe-data", "the generated data content is wrong, " + JSON.stringify("@" + request.dataReadsFile) + " means read the file " + JSON.stringify(request.dataReadsFile)]);
	let code = "";
	const methods = {
		GET: "Get",
		HEAD: "Head",
		POST: "Post",
		PATCH: "Patch",
		PUT: "Put",
		PROPPATCH: "Proppatch",
		LOCK: "Lock",
		UNLOCK: "Unlock",
		OPTIONS: "Options",
		PROPFIND: "Propfind",
		DELETE: "Delete",
		MOVE: "Move",
		COPY: "Copy",
		MKCOL: "Mkcol",
		TRACE: "Trace"
	};
	if (request.urls[0].queryDict && request.urls[0].queryDict.every((q) => validSymbol(q[0]))) {
		code += "uri = URI(" + repr$2(request.urls[0].urlWithoutQueryList) + ")\n";
		code += "params = {\n";
		for (const [key, value] of request.urls[0].queryDict) code += "  :" + key.toString() + " => " + objToRuby(value, 2) + ",\n";
		code += "}\n";
		code += "uri.query = URI.encode_www_form(params)\n\n";
	} else code += "uri = URI(" + repr$2(request.urls[0].url) + ")\n";
	const simple = !(request.headers.length || request.urls[0].auth || request.multipartUploads || request.data || request.urls[0].uploadFile || request.insecure || request.proxy || request.urls[0].output);
	const method = request.urls[0].method;
	if (method.isString() && has(methods, method.toString())) {
		if (method.toString() === "GET" && simple) {
			code += "res = Net::HTTP.get_response(uri)\n";
			return code;
		} else code += "req = Net::HTTP::" + methods[method.toString()] + ".new(uri)\n";
	} else code += "req = Net::HTTPGenericRequest.new(" + repr$2(request.urls[0].method) + ", true, true, uri)\n";
	if (request.urls[0].auth && request.authType === "basic") code += "req.basic_auth " + repr$2(request.urls[0].auth[0]) + ", " + repr$2(request.urls[0].auth[1]) + "\n";
	let reqBody;
	if (request.urls[0].uploadFile) {
		if (eq(request.urls[0].uploadFile, "-") || eq(request.urls[0].uploadFile, ".")) reqBody = "req.body = STDIN.read\n";
		else reqBody = "req.body = File.read(" + repr$2(request.urls[0].uploadFile) + ")\n";
	} else if (request.multipartUploads) {
		reqBody = getFilesString$1(request);
		request.headers.delete("content-type");
	} else if (request.data) {
		let importJson = false;
		[reqBody, importJson] = getDataString$1(request);
		if (importJson) imports.add("json");
	}
	const contentType = request.headers.get("content-type");
	if (contentType !== null && contentType !== void 0) {
		code += "req.content_type = " + repr$2(contentType) + "\n";
		request.headers.delete("content-type");
	}
	if (request.headers.length) for (const [headerName, headerValue] of request.headers) {
		if (["accept-encoding", "content-length"].includes(headerName.toLowerCase().toString())) code += "# ";
		code += "req[" + repr$2(headerName) + "] = " + repr$2(headerValue !== null && headerValue !== void 0 ? headerValue : new Word("nil")) + "\n";
	}
	if (reqBody) code += "\n" + reqBody;
	code += "\n";
	if (request.proxy) {
		const proxy = request.proxy.includes("://") ? request.proxy : request.proxy.prepend("http://");
		code += "proxy = URI(" + repr$2(proxy) + ")\n";
	}
	code += "req_options = {\n";
	code += "  use_ssl: uri.scheme == 'https'";
	if (request.insecure) {
		imports.add("openssl");
		code += ",\n";
		code += "  verify_mode: OpenSSL::SSL::VERIFY_NONE\n";
	} else code += "\n";
	code += "}\n";
	if (!request.proxy) code += "res = Net::HTTP.start(uri.hostname, uri.port, req_options) do |http|\n";
	else if (request.proxyAuth) {
		const [proxyUser, proxyPassword] = request.proxyAuth.split(":", 2);
		code += "res = Net::HTTP.start(uri.hostname, uri.port, proxy.hostname, proxy.port, " + repr$2(proxyUser) + ", " + repr$2(proxyPassword || "") + ", req_options) do |http|\n";
	} else code += "res = Net::HTTP.new(uri.hostname, uri.port, proxy.hostname, proxy.port, req_options).start do |http|\n";
	code += "  http.request(req)\n";
	code += "end";
	if (request.urls[0].output && !eq(request.urls[0].output, "/dev/null")) {
		if (eq(request.urls[0].output, "-")) code += "\nputs res.body";
		else code += "\nFile.write(" + repr$2(request.urls[0].output) + ", res.body)";
	}
	return code + "\n";
}
function _toRuby(requests, warnings = []) {
	const imports = /* @__PURE__ */ new Set();
	const code = requests.map((r) => requestToRuby(r, warnings, imports)).join("\n\n");
	let prelude = "require 'net/http'\n";
	for (const imp of Array.from(imports).sort()) prelude += "require '" + imp + "'\n";
	return prelude + "\n" + code;
}
function toRubyWarn(curlCommand, warnings = []) {
	return [_toRuby(parse$1(curlCommand, supportedArgs$3, warnings), warnings), warnings];
}
function toRuby(curlCommand) {
	return toRubyWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/ruby/httparty.js
var supportedArgs$2 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"digest",
	"no-digest",
	"form",
	"form-string",
	"http0.9",
	"http1.0",
	"http1.1",
	"insecure",
	"output",
	"upload-file",
	"next"
]);
function getDataString(request) {
	if (!request.data) return ["", false];
	if (request.dataArray && request.dataArray.length === 1 && !(request.dataArray[0] instanceof Word) && !request.dataArray[0].name) {
		const { filetype, filename } = request.dataArray[0];
		if (eq(filename, "-")) {
			if (filetype === "binary") return ["body = STDIN.read.delete(\"\\n\")\n", false];
			else return ["body = STDIN.read.delete(\"\\n\")\n", false];
		}
		switch (filetype) {
			case "binary": return ["body = File.binread(" + repr$2(filename) + ").delete(\"\\n\")\n", false];
			case "data":
			case "json": return ["body = File.read(" + repr$2(filename) + ").delete(\"\\n\")\n", false];
			case "urlencode": return ["body = File.read(" + repr$2(filename) + ").delete(\"\\n\")\n", false];
		}
	}
	const contentTypeHeader = request.headers.get("content-type");
	if (contentTypeHeader && eq(contentTypeHeader.split(";")[0].trim(), "application/json") && request.data.isString()) try {
		const dataAsStr = request.data.toString();
		const dataAsJson = JSON.parse(dataAsStr);
		if (typeof dataAsJson === "object" && dataAsJson !== null) {
			const roundtrips = JSON.stringify(dataAsJson) === dataAsStr;
			let code = "";
			if (!roundtrips) {
				code += "# The object won't be serialized exactly like this\n";
				code += "# body = " + repr$2(request.data) + "\n";
			}
			code += "body = " + objToRuby(dataAsJson) + ".to_json\n";
			return [code, true];
		}
	} catch (_a) {}
	const [_, queryAsDict] = parseQueryString(request.data);
	if (!request.isDataBinary && queryAsDict) return ["body = " + queryToRubyDict(queryAsDict) + "\n", false];
	return ["body = " + repr$2(request.data) + "\n", false];
}
function getFilesString(request, warnings) {
	if (!request.multipartUploads) return ["", false];
	let explicitMultipart = true;
	let body = "body = {\n";
	for (const m of request.multipartUploads) {
		body += "  " + reprSymbol(m.name) + ": ";
		if ("filename" in m && m.filename && repr$2(m.filename)) warnings.push(["multipart-filename", "Ruby's HTTParty does not support custom filenames for multipart uploads: " + JSON.stringify(m.filename.toString())]);
		if ("contentFile" in m) {
			if (eq(m.contentFile, "-")) {
				if (request.stdinFile) {
					body += "File.open(" + repr$2(request.stdinFile) + ")";
					explicitMultipart = false;
				} else if (request.stdin) body += repr$2(request.stdin);
				body += "STDIN";
			} else if (m.contentFile === m.filename) {
				body += "File.open(" + repr$2(m.contentFile) + ")";
				explicitMultipart = false;
			} else {
				body += "File.open(" + repr$2(m.contentFile) + ")";
				explicitMultipart = false;
			}
		} else body += repr$2(m.content);
		body += "\n";
	}
	body += "}\n";
	return [body, explicitMultipart];
}
function requestToRubyHttparty(request, warnings, imports) {
	warnIfPartsIgnored(request, warnings, { dataReadsFile: true });
	if (request.dataReadsFile && request.dataArray && request.dataArray.length && (request.dataArray.length > 1 || !(request.dataArray[0] instanceof Word) && request.dataArray[0].name)) warnings.push(["unsafe-data", "the generated data content is wrong, " + JSON.stringify("@" + request.dataReadsFile) + " means read the file " + JSON.stringify(request.dataReadsFile)]);
	let code = "";
	let partyCode = "";
	const methods = [
		"GET",
		"HEAD",
		"POST",
		"PATCH",
		"PUT",
		"PROPPATCH",
		"LOCK",
		"UNLOCK",
		"OPTIONS",
		"PROPFIND",
		"DELETE",
		"MOVE",
		"COPY",
		"MKCOL",
		"TRACE"
	];
	code += "url = " + repr$2(request.urls[0].url) + "\n";
	const method = request.urls[0].method;
	const methodStr = method.toString();
	if (method.isString() && methods.includes(methodStr.toUpperCase())) {
		partyCode += "res = HTTParty." + methodStr.toLowerCase() + "(url";
		if (methodStr !== methodStr.toUpperCase()) warnings.push(["method-case", "HTTP method will be uppercased: " + methodStr]);
	} else {
		warnings.push(["unsupported-method", "unsupported HTTP method: " + methodStr]);
		partyCode += `res = HTTParty.get(url`;
	}
	if (request.urls[0].auth && ["basic", "digest"].includes(request.authType)) {
		if (request.authType === "basic") partyCode += ", basic_auth: auth";
		else if (request.authType === "digest") partyCode += ", digest_auth: auth";
		code += "auth = { username: " + repr$2(request.urls[0].auth[0]) + ", password: " + repr$2(request.urls[0].auth[1]) + "}\n";
	}
	let reqBody;
	let explicitMultipart = false;
	if (request.urls[0].uploadFile) {
		if (eq(request.urls[0].uploadFile, "-") || eq(request.urls[0].uploadFile, ".")) reqBody = "body = STDIN.read\n";
		else reqBody = "body = File.read(" + repr$2(request.urls[0].uploadFile) + ")\n";
	} else if (request.data) {
		let importJson = false;
		[reqBody, importJson] = getDataString(request);
		if (importJson) imports.add("json");
	} else if (request.multipartUploads) {
		[reqBody, explicitMultipart] = getFilesString(request, warnings);
		const contentType = request.headers.get("content-type");
		if (explicitMultipart && contentType && contentType.isString() && contentType.toString() === "multipart/form-data") request.headers.delete("content-type");
	}
	if (request.headers.length) {
		partyCode += ", headers: headers";
		code += "headers = {\n";
		for (const [headerName, headerValue] of request.headers) {
			if (["accept-encoding", "content-length"].includes(headerName.toLowerCase().toString())) code += "# ";
			code += "  " + repr$2(headerName) + ": " + repr$2(headerValue !== null && headerValue !== void 0 ? headerValue : new Word("nil")) + ",\n";
		}
		code += "}\n";
	}
	if (reqBody) {
		code += reqBody;
		if (explicitMultipart) partyCode += ", multipart: true";
		if (request.dataArray && request.dataArray.length === 1 && !(request.dataArray[0] instanceof Word) && !request.dataArray[0].name) {
			const { filetype } = request.dataArray[0];
			if (filetype === "binary") partyCode += ", body_stream: body";
			else partyCode += ", body: body";
		} else partyCode += ", body: body";
	}
	if (request.insecure) partyCode += ", verify: false";
	partyCode += ")\n";
	code += partyCode;
	if (request.urls[0].output && !eq(request.urls[0].output, "/dev/null")) {
		if (eq(request.urls[0].output, "-")) code += "\nputs res.body\n";
		else code += "\nFile.write(" + repr$2(request.urls[0].output) + ", res.body)\n";
	}
	return code;
}
function _toRubyHttparty(requests, warnings = []) {
	const imports = /* @__PURE__ */ new Set();
	const code = requests.map((r) => requestToRubyHttparty(r, warnings, imports)).join("\n\n");
	let prelude = "require 'httparty'\n";
	for (const imp of Array.from(imports).sort()) prelude += "require '" + imp + "'\n";
	return prelude + "\n" + code;
}
function toRubyHttpartyWarn(curlCommand, warnings = []) {
	return [_toRubyHttparty(parse$1(curlCommand, supportedArgs$2, warnings), warnings), warnings];
}
function toRubyHttparty(curlCommand) {
	return toRubyHttpartyWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/rust.js
var supportedArgs$1 = /* @__PURE__ */ new Set([
	...COMMON_SUPPORTED_ARGS,
	"form",
	"form-string",
	"max-redirs",
	"location",
	"no-location"
]);
var INDENTATION = " ".repeat(4);
function indent(line, level = 1) {
	return INDENTATION.repeat(level) + line;
}
var regexEscape$1 = /"|\\|\p{C}|[^ \P{Z}]/gu;
function reprStr$1(s) {
	return "\"" + s.replace(regexEscape$1, (c) => {
		switch (c) {
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "	": return "\\t";
			case "\0": return "\\0";
			case "\\": return "\\\\";
			case "\"": return "\\\"";
		}
		const hex = c.codePointAt(0).toString(16);
		if (hex.length <= 2) return "\\x" + hex.padStart(2, "0");
		return "\\u{" + hex + "}";
	}) + "\"";
}
function repr$1(w, imports) {
	const ret = [];
	for (const t of w.tokens) if (typeof t === "string") ret.push(reprStr$1(t));
	else if (t.type === "variable") {
		ret.push("env::var(" + reprStr$1(t.value) + ").unwrap_or(\"\")");
		imports.add("std::env");
	} else {
		ret.push("Command::new(" + reprStr$1(t.value) + ").output().stdout");
		imports.add("std::process::Command");
	}
	if (ret.length === 1) return ret[0];
	return "[" + ret.join(", ") + "].concat()";
}
function _toRust(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	const imports = /* @__PURE__ */ new Set();
	const lines = [];
	lines.push("", "fn main() -> Result<(), Box<dyn std::error::Error>> {");
	if (request.headers.length) {
		lines.push(indent("let mut headers = header::HeaderMap::new();"));
		const headerEnum = { cookie: "header::COOKIE" };
		for (const [headerName, headerValue] of request.headers) {
			const name = headerEnum[headerName.toLowerCase().toString()] || `"${headerName}"`;
			if (headerValue !== null) lines.push(indent(`headers.insert(${name}, ${repr$1(headerValue, imports)}.parse().unwrap());`));
		}
		lines.push("");
	}
	if (request.multipartUploads) {
		lines.push(indent("let form = multipart::Form::new()"));
		const parts = request.multipartUploads.map((m) => {
			if ("contentFile" in m) return indent(`.file(${repr$1(m.name, imports)}, ${repr$1(m.contentFile, imports)})?`, 2);
			return indent(`.text(${repr$1(m.name, imports)}, ${repr$1(m.content, imports)})`, 2);
		});
		parts[parts.length - 1] += ";";
		lines.push(...parts, "");
	}
	if (!request.followRedirects) {
		lines.push(indent("let client = reqwest::blocking::Client::builder()"));
		lines.push(indent(".redirect(reqwest::redirect::Policy::none())", 2));
		lines.push(indent(".build()", 2));
		lines.push(indent(".unwrap();", 2));
	} else if (typeof request.maxRedirects === "undefined") lines.push(indent("let client = reqwest::blocking::Client::new();"));
	else {
		lines.push(indent("let client = reqwest::blocking::Client::builder()"));
		if (eq(request.maxRedirects, "-1")) lines.push(indent(".redirect(reqwest::redirect::Policy::custom(|attempt| { attempt.follow() }))", 2));
		else lines.push(indent(".redirect(reqwest::redirect::Policy::limited(" + request.maxRedirects.trim().toString() + "))", 2));
		lines.push(indent(".build()", 2));
		lines.push(indent(".unwrap();", 2));
	}
	if ([
		"GET",
		"POST",
		"PUT",
		"PATCH",
		"DELETE",
		"HEAD"
	].includes(request.urls[0].method.toString())) lines.push(indent(`let res = client.${request.urls[0].method.toLowerCase()}(${repr$1(request.urls[0].url, imports)})`));
	else lines.push(indent(`let res = client.request(${repr$1(request.urls[0].method, imports)}, ${repr$1(request.urls[0].url, imports)})`));
	if (request.urls[0].auth) {
		const [user, password] = request.urls[0].auth;
		lines.push(indent(`.basic_auth(${repr$1(user, imports)}, Some(${repr$1(password, imports)}))`, 2));
	}
	if (request.headers.length) lines.push(indent(".headers(headers)", 2));
	if (request.multipartUploads) lines.push(indent(".multipart(form)", 2));
	else if (request.data) {
		if (request.data && request.data.indexOf("\n") !== -1) lines.push(indent(".body(r#\"", 2), request.data.toString(), "\"#", indent(")", 2));
		else lines.push(indent(`.body(${repr$1(request.data, imports)})`, 2));
	}
	lines.push(indent(".send()?", 2), indent(".text()?;", 2), indent("println!(\"{}\", res);"), "", indent("Ok(())"), "}");
	const preambleLines = ["extern crate reqwest;"];
	{
		const imports = [{
			want: "header",
			condition: !!request.headers.length
		}, {
			want: "blocking::multipart",
			condition: !!request.multipartUploads
		}].filter((i) => i.condition).map((i) => i.want);
		if (imports.length > 1) preambleLines.push(`use reqwest::{${imports.join(", ")}};`);
		else if (imports.length) preambleLines.push(`use reqwest::${imports[0]};`);
	}
	for (const imp of Array.from(imports).sort()) preambleLines.push("use " + imp + ";");
	return [...preambleLines, ...lines].join("\n") + "\n";
}
function toRustWarn(curlCommand, warnings = []) {
	return [_toRust(parse$1(curlCommand, supportedArgs$1, warnings), warnings), warnings];
}
function toRust(curlCommand) {
	return toRustWarn(curlCommand)[0];
}
// node_modules/curlconverter/dist/src/generators/swift.js
var supportedArgs = /* @__PURE__ */ new Set([...COMMON_SUPPORTED_ARGS, "max-time"]);
var regexEscape = /"|\\|\p{C}|[^ \P{Z}]/gu;
function reprStr(s) {
	return "\"" + s.replace(regexEscape, (c) => {
		switch (c) {
			case "\0": return "\\0";
			case "\\": return "\\\\";
			case "	": return "\\t";
			case "\n": return "\\n";
			case "\r": return "\\r";
			case "\"": return "\\\"";
		}
		return "\\u{" + c.codePointAt(0).toString(16) + "}";
	}) + "\"";
}
function repr(w) {
	const args = [];
	for (const t of w.tokens) if (typeof t === "string") args.push(reprStr(t));
	else if (t.type === "variable") args.push("(ProcessInfo.processInfo.environment[" + reprStr(t.value) + "] ?? \"\")");
	else args.push("exec(" + reprStr(t.value) + ")");
	return args.join(" + ");
}
function reprJson(data, indent = 0) {
	if (typeof data === "string") return reprStr(data);
	else if (typeof data === "number") return data.toString();
	else if (typeof data === "boolean") return data ? "true" : "false";
	else if (data === null) return "nil";
	else if (Array.isArray(data)) {
		if (data.length === 0) return "[]";
		let code = "[\n";
		for (const item of data) code += "    ".repeat(indent + 1) + reprJson(item, indent + 1) + ",\n";
		if (code.endsWith(",\n")) code = code.slice(0, -2) + "\n";
		code += "    ".repeat(indent) + "]";
		return code;
	} else if (typeof data === "object") {
		const entries = Object.entries(data);
		if (entries.length === 0) return "[:]";
		let code = "[\n";
		for (const [key, value] of entries) code += "    ".repeat(indent + 1) + reprStr(key) + ": " + reprJson(value, indent + 1) + ",\n";
		if (code.endsWith(",\n")) code = code.slice(0, -2) + "\n";
		code += "    ".repeat(indent) + "]";
		return code;
	} else throw new Error("Unsupported JSON type: " + typeof data);
}
function formatData(request, data) {
	const contentType = request.headers.getContentType();
	if (contentType === "application/x-www-form-urlencoded" && data.isString()) {
		const [first, ...rest] = data.split("&");
		let code = "let data = NSMutableData(data: " + repr(first) + ".data(using: .utf8)!)\n";
		for (const part of rest) code += "data.append(" + repr(mergeWords("&", part)) + ".data(using: .utf8)!)\n";
		return [code, "request.httpBody = data as Data\n"];
	} else if (contentType === "application/json" && data.isString()) {
		const dataStr = data.toString();
		let parsed;
		try {
			parsed = JSON.parse(dataStr);
			const roundtrips = JSON.stringify(parsed) === dataStr;
			if (Array.isArray(parsed) || typeof parsed === "object" && parsed !== null) {
				let code = "";
				code += "let jsonData = " + reprJson(parsed);
				if (Array.isArray(parsed)) code += " as [Any]\n";
				else code += " as [String : Any]\n";
				code += "let data = try! JSONSerialization.data(withJSONObject: jsonData, options: [])\n";
				if (!roundtrips) code += "// let data = " + repr(data) + ".data(using: .utf8)\n";
				return [code, "request.httpBody = data as Data\n"];
			}
		} catch (_a) {}
	}
	return ["", "request.httpBody = " + repr(data) + ".data(using: .utf8)\n"];
}
function _toSwift(requests, warnings = []) {
	const request = getFirst(requests, warnings);
	let code = "import Foundation\n\n";
	let dataCode, dataArgCode;
	if (request.data) {
		[dataCode, dataArgCode] = formatData(request, request.data);
		if (dataCode) code += dataCode + "\n";
	}
	code += "let url = URL(string: " + repr(request.urls[0].url) + ")!\n";
	if (request.urls[0].auth) {
		const [username, password] = request.urls[0].auth;
		code += "\n";
		code += "let username = " + repr(username) + "\n";
		code += "let password = " + repr(password) + "\n";
		code += "let loginString = String(format: \"\\(username):\\(password)\", username, password)\n";
		code += "let loginData = loginString.data(using: String.Encoding.utf8)!\n";
		code += "let base64LoginString = loginData.base64EncodedString()\n";
		code += "\n";
	}
	if (request.headers.length || request.urls[0].auth) {
		code += "let headers = [\n";
		for (const [headerName, headerValue] of request.headers) {
			if (headerValue === null) continue;
			code += "    " + repr(headerName) + ": " + repr(headerValue) + ",\n";
		}
		if (request.urls[0].auth) {
			const authHeader = request.headers.lowercase ? "authorization" : "Authorization";
			code += "    \"" + authHeader + "\": \"Basic \\(base64LoginString)\",\n";
		}
		if (code.endsWith(",\n")) code = code.slice(0, -2) + "\n";
		code += "]\n";
	}
	code += "\n";
	code += "var request = URLRequest(url: url";
	if (request.timeout && !eq(request.timeout, "60.0")) code += ", timeoutInterval: " + request.timeout.toString();
	code += ")\n";
	if (!eq(request.urls[0].method, "GET")) code += "request.httpMethod = " + repr(request.urls[0].method) + "\n";
	if (request.headers.length) code += "request.allHTTPHeaderFields = headers\n";
	if (dataArgCode) code += dataArgCode;
	code += "\n";
	code += "let task = URLSession.shared.dataTask(with: request) { (data, response, error) in\n";
	code += "    if let error = error {\n";
	code += "        print(error)\n";
	code += "    } else if let data = data {\n";
	code += "        let str = String(data: data, encoding: .utf8)\n";
	code += "        print(str ?? \"\")\n";
	code += "    }\n";
	code += "}\n";
	code += "\n";
	code += "task.resume()\n";
	return code;
}
function toSwiftWarn(curlCommand, warnings = []) {
	return [_toSwift(parse$1(curlCommand, supportedArgs, warnings), warnings), warnings];
}
function toSwift(curlCommand) {
	return toSwiftWarn(curlCommand)[0];
}
export { CCError, toAnsible, toAnsibleWarn, toJavaScript as toBrowser, toJavaScript, toJavaScriptWarn as toBrowserWarn, toJavaScriptWarn, toC, toCFML, toCFMLWarn, toCSharp, toCSharpWarn, toCWarn, toClojure, toClojureWarn, toDart, toDartWarn, toElixir, toElixirWarn, toGo, toGoWarn, toHTTP, toHTTPWarn, toHarString, toHarStringWarn, toHttpie, toHttpieWarn, toJava, toJavaHttpUrlConnection, toJavaHttpUrlConnectionWarn, toJavaJsoup, toJavaJsoupWarn, toJavaOkHttp, toJavaOkHttpWarn, toJavaScriptJquery, toJavaScriptJqueryWarn, toJavaScriptXHR, toJavaScriptXHRWarn, toJavaWarn, toJsonObject, toJsonObjectWarn, toJsonString, toJsonStringWarn, toJulia, toJuliaWarn, toKotlin, toKotlinWarn, toLua, toLuaWarn, toMATLAB, toMATLABWarn, toNode, toNode as toNodeFetch, toNodeAxios, toNodeAxiosWarn, toNodeWarn as toNodeFetchWarn, toNodeWarn, toNodeGot, toNodeGotWarn, toNodeHttp, toNodeHttpWarn, toNodeKy, toNodeKyWarn, toNodeRequest, toNodeRequestWarn, toNodeSuperAgent, toNodeSuperAgentWarn, toOCaml, toOCamlWarn, toObjectiveC, toObjectiveCWarn, toPerl, toPerlWarn, toPhp, toPhpGuzzle, toPhpGuzzleWarn, toPhpRequests, toPhpRequestsWarn, toPhpWarn, toPowershellRestMethod, toPowershellRestMethodWarn, toPowershellWebRequest, toPowershellWebRequestWarn, toPython, toPythonHttp, toPythonHttpWarn, toPythonWarn, toR, toRHttr2, toRHttr2Warn, toRWarn, toRuby, toRubyHttparty, toRubyHttpartyWarn, toRubyWarn, toRust, toRustWarn, toSwift, toSwiftWarn, toWget, toWgetWarn };
