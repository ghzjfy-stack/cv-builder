/* QuickCV v108: local QR encoder (byte mode, ECC level M, versions 1-6).
   Generated entirely in the browser — the handoff link is never sent to
   an external QR service. Enough for short handoff links (~106 bytes). */
(function (global) {
    'use strict';
    // version: [totalCodewords, ecPerBlock, numBlocks, alignmentCenters, remainderBits]
    var VERSIONS = [
        null,
        [26, 10, 1, [], 0],
        [44, 16, 1, [6, 18], 7],
        [70, 26, 1, [6, 22], 7],
        [100, 18, 2, [6, 26], 7],
        [134, 24, 2, [6, 30], 7],
        [172, 16, 4, [6, 34], 7]
    ];
    var EXP = new Array(512), LOG = new Array(256);
    (function () {
        var x = 1;
        for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
        for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];
    })();
    function gfMul(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }
    function rsDivisor(degree) {
        var result = new Array(degree).fill(0);
        result[degree - 1] = 1;
        var root = 1;
        for (var i = 0; i < degree; i++) {
            for (var j = 0; j < result.length; j++) {
                result[j] = gfMul(result[j], root);
                if (j + 1 < result.length) result[j] ^= result[j + 1];
            }
            root = gfMul(root, 0x02);
        }
        return result;
    }
    function rsRemainder(data, divisor) {
        var result = new Array(divisor.length).fill(0);
        data.forEach(function (b) {
            var factor = b ^ result.shift();
            result.push(0);
            divisor.forEach(function (coef, i) { result[i] ^= gfMul(coef, factor); });
        });
        return result;
    }
    function utf8Bytes(str) {
        var bytes = [];
        var encoded = unescape(encodeURIComponent(str));
        for (var i = 0; i < encoded.length; i++) bytes.push(encoded.charCodeAt(i) & 0xff);
        return bytes;
    }
    function dataCapacity(version) {
        var v = VERSIONS[version];
        return v[0] - v[1] * v[2];
    }
    function encodeDataCodewords(bytes, version) {
        var capacityBits = dataCapacity(version) * 8;
        var bits = [];
        function push(value, length) {
            for (var i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1);
        }
        push(0x4, 4); // byte mode
        push(bytes.length, 8); // length bits for versions 1-9
        bytes.forEach(function (b) { push(b, 8); });
        push(0, Math.min(4, capacityBits - bits.length)); // terminator
        while (bits.length % 8) bits.push(0);
        var pad = [0xec, 0x11], pi = 0;
        while (bits.length < capacityBits) { push(pad[pi++ % 2], 8); }
        var codewords = [];
        for (var i = 0; i < bits.length; i += 8) {
            var cw = 0;
            for (var j = 0; j < 8; j++) cw = (cw << 1) | bits[i + j];
            codewords.push(cw);
        }
        return codewords;
    }
    function interleave(data, version) {
        var v = VERSIONS[version], ecLen = v[1], blocks = v[2];
        var shortLen = Math.floor(data.length / blocks);
        var longBlocks = data.length % blocks;
        var divisor = rsDivisor(ecLen);
        var blockData = [], blockEc = [], offset = 0;
        for (var i = 0; i < blocks; i++) {
            var len = shortLen + (i >= blocks - longBlocks ? 1 : 0);
            var block = data.slice(offset, offset + len);
            offset += len;
            blockData.push(block);
            blockEc.push(rsRemainder(block, divisor));
        }
        var out = [];
        var maxLen = Math.max.apply(null, blockData.map(function (b) { return b.length; }));
        for (var j = 0; j < maxLen; j++) {
            blockData.forEach(function (b) { if (j < b.length) out.push(b[j]); });
        }
        for (var k = 0; k < ecLen; k++) {
            blockEc.forEach(function (b) { out.push(b[k]); });
        }
        return out;
    }
    function formatBits(mask) {
        // ECC level M format indicator = 00; BCH(15,5) with generator 0x537, mask 0x5412.
        var data = (0x00 << 3) | mask;
        var rem = data;
        for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
        return ((data << 10) | rem) ^ 0x5412;
    }
    function buildMatrix(text) {
        var bytes = utf8Bytes(String(text || ''));
        var version = 0;
        for (var v = 1; v < VERSIONS.length; v++) {
            if (4 + 8 + bytes.length * 8 <= dataCapacity(v) * 8) { version = v; break; }
        }
        if (!version) return null;
        var size = version * 4 + 17;
        var modules = [], isFunction = [];
        for (var y = 0; y < size; y++) {
            modules.push(new Array(size).fill(0));
            isFunction.push(new Array(size).fill(false));
        }
        function setFn(x, y, dark) {
            if (x >= 0 && x < size && y >= 0 && y < size) {
                modules[y][x] = dark ? 1 : 0;
                isFunction[y][x] = true;
            }
        }
        // Timing patterns
        for (var i = 0; i < size; i++) {
            setFn(6, i, i % 2 === 0);
            setFn(i, 6, i % 2 === 0);
        }
        // Finder patterns + separators
        function finder(cx, cy) {
            for (var dy = -4; dy <= 4; dy++) {
                for (var dx = -4; dx <= 4; dx++) {
                    var dist = Math.max(Math.abs(dx), Math.abs(dy));
                    setFn(cx + dx, cy + dy, dist !== 2 && dist !== 4);
                }
            }
        }
        finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
        // Alignment patterns
        var centers = VERSIONS[version][3];
        centers.forEach(function (cy) {
            centers.forEach(function (cx) {
                var corner = (cx === centers[0] && cy === centers[0]) ||
                    (cx === centers[0] && cy === centers[centers.length - 1]) ||
                    (cx === centers[centers.length - 1] && cy === centers[0]);
                if (corner && centers.length > 1) {
                    // Skip only the three finder-overlapping corners; for a
                    // single center pair list this still leaves the rest.
                    if ((cx === 6 && cy === 6) || (cx === 6 && cy === size - 7) || (cx === size - 7 && cy === 6)) return;
                }
                for (var dy = -2; dy <= 2; dy++) {
                    for (var dx = -2; dx <= 2; dx++) {
                        setFn(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
                    }
                }
            });
        });
        // Reserve format information areas (filled after data placement)
        for (var f = 0; f < 9; f++) { setFn(8, f, 0); setFn(f, 8, 0); }
        for (var g = 0; g < 8; g++) { setFn(size - 1 - g, 8, 0); setFn(8, size - 1 - g, 0); }
        setFn(8, size - 8, 1); // dark module
        // Data placement (mask 0: (x + y) % 2 === 0)
        var codewords = interleave(encodeDataCodewords(bytes, version), version);
        var bits = [];
        codewords.forEach(function (cw) {
            for (var b = 7; b >= 0; b--) bits.push((cw >>> b) & 1);
        });
        for (var r = 0; r < VERSIONS[version][4]; r++) bits.push(0);
        var bitIndex = 0;
        for (var right = size - 1; right >= 1; right -= 2) {
            if (right === 6) right = 5;
            for (var vert = 0; vert < size; vert++) {
                for (var j = 0; j < 2; j++) {
                    var x = right - j;
                    var upward = ((right + 1) & 2) === 0;
                    var yy = upward ? size - 1 - vert : vert;
                    if (!isFunction[yy][x]) {
                        var bit = bitIndex < bits.length ? bits[bitIndex++] : 0;
                        if ((x + yy) % 2 === 0) bit ^= 1;
                        modules[yy][x] = bit;
                    }
                }
            }
        }
        // Format information (mask 0)
        var format = formatBits(0);
        function formatBit(i) { return ((format >>> i) & 1) === 1; }
        for (var a = 0; a <= 5; a++) setFn(8, a, formatBit(a));
        setFn(8, 7, formatBit(6));
        setFn(8, 8, formatBit(7));
        setFn(7, 8, formatBit(8));
        for (var b2 = 9; b2 < 15; b2++) setFn(14 - b2, 8, formatBit(b2));
        for (var c = 0; c < 8; c++) setFn(size - 1 - c, 8, formatBit(c));
        for (var d = 8; d < 15; d++) setFn(8, size - 15 + d, formatBit(d));
        setFn(8, size - 8, 1);
        return { version: version, size: size, modules: modules };
    }
    function toSvg(text, px) {
        var qr = buildMatrix(text);
        if (!qr) return '';
        var quiet = 2;
        var dim = qr.size + quiet * 2;
        var path = '';
        for (var y = 0; y < qr.size; y++) {
            for (var x = 0; x < qr.size; x++) {
                if (qr.modules[y][x]) path += 'M' + (x + quiet) + ' ' + (y + quiet) + 'h1v1h-1z';
            }
        }
        var sizePx = px || 168;
        return '<svg xmlns="http://www.w3.org/2000/svg" width="' + sizePx + '" height="' + sizePx +
            '" viewBox="0 0 ' + dim + ' ' + dim + '" role="img" aria-label="QR" shape-rendering="crispEdges">' +
            '<rect width="' + dim + '" height="' + dim + '" fill="#ffffff"/>' +
            '<path d="' + path + '" fill="#020617"/></svg>';
    }
    var api = { buildMatrix: buildMatrix, toSvg: toSvg, formatBits: formatBits };
    global.QCQR = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
