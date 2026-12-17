// Lightweight Zero-Dependency QR Code SVG Generator (Model 2, Byte Mode, ECC-L, Versions 1-6)
const TNSTC_QR = (function() {
    // GF(256) log/exp tables for Reed-Solomon (primitive polynomial 0x11d)
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
        EXP[i] = x;
        LOG[x] = i;
        x <<= 1;
        if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

    function gfMul(a, b) {
        return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];
    }

    function rsGeneratorPoly(deg) {
        let poly = [1];
        for (let i = 0; i < deg; i++) {
            const next = new Array(poly.length + 1).fill(0);
            const factor = EXP[i];
            for (let j = 0; j < poly.length; j++) {
                next[j] ^= poly[j];
                next[j + 1] ^= gfMul(poly[j], factor);
            }
            poly = next;
        }
        return poly;
    }

    function rsEncode(data, ecLen) {
        const gen = rsGeneratorPoly(ecLen);
        const res = new Uint8Array(data.length + ecLen);
        res.set(data);
        for (let i = 0; i < data.length; i++) {
            const coef = res[i];
            if (coef !== 0) {
                for (let j = 1; j < gen.length; j++) {
                    res[i + j] ^= gfMul(gen[j], coef);
                }
            }
        }
        return res.slice(data.length);
    }

    // Version specs for ECC-L (1 block for V1-V5, 2 blocks for V6)
    const SPECS = {
        1: { size: 21, totalBytes: 26, dataBytes: 19, ecPerBlock: 7, blocks: 1, align: [] },
        2: { size: 25, totalBytes: 44, dataBytes: 34, ecPerBlock: 10, blocks: 1, align: [6, 18] },
        3: { size: 29, totalBytes: 70, dataBytes: 55, ecPerBlock: 15, blocks: 1, align: [6, 22] },
        4: { size: 33, totalBytes: 100, dataBytes: 80, ecPerBlock: 20, blocks: 1, align: [6, 26] },
        5: { size: 37, totalBytes: 134, dataBytes: 108, ecPerBlock: 26, blocks: 1, align: [6, 30] },
        6: { size: 41, totalBytes: 172, dataBytes: 136, ecPerBlock: 18, blocks: 2, align: [6, 34] }
    };

    function encodeBytes(text) {
        const bytes = new TextEncoder().encode(text);
        let version = 1;
        for (let v = 1; v <= 6; v++) {
            if (bytes.length + 2 <= SPECS[v].dataBytes) {
                version = v;
                break;
            }
            if (v === 6) version = 6;
        }
        const spec = SPECS[version];
        const maxBytes = spec.dataBytes - 2;
        const payload = bytes.slice(0, maxBytes);

        // Bit buffer: Mode 0100 (4 bits) + Length (8 bits) + data + terminator
        const bits = [];
        const pushBits = (val, len) => {
            for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
        };
        pushBits(0b0100, 4);
        pushBits(payload.length, 8);
        for (const b of payload) pushBits(b, 8);
        for (let i = 0; i < 4 && bits.length < spec.dataBytes * 8; i++) bits.push(0);
        while (bits.length % 8 !== 0) bits.push(0);

        const dataCW = [];
        for (let i = 0; i < bits.length; i += 8) {
            let byte = 0;
            for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
            dataCW.push(byte);
        }
        const pads = [0xec, 0x11];
        let pIdx = 0;
        while (dataCW.length < spec.dataBytes) {
            dataCW.push(pads[pIdx % 2]);
            pIdx++;
        }

        // Split into blocks & compute ECC
        const blockLen = Math.floor(spec.dataBytes / spec.blocks);
        const dataBlocks = [];
        const ecBlocks = [];
        for (let b = 0; b < spec.blocks; b++) {
            const slice = new Uint8Array(dataCW.slice(b * blockLen, (b + 1) * blockLen));
            dataBlocks.push(slice);
            ecBlocks.push(rsEncode(slice, spec.ecPerBlock));
        }

        const finalCW = [];
        for (let i = 0; i < blockLen; i++) {
            for (let b = 0; b < spec.blocks; b++) finalCW.push(dataBlocks[b][i]);
        }
        for (let i = 0; i < spec.ecPerBlock; i++) {
            for (let b = 0; b < spec.blocks; b++) finalCW.push(ecBlocks[b][i]);
        }

        return { version, spec, codewords: finalCW };
    }

    function buildMatrix(text) {
        const { spec, codewords } = encodeBytes(text);
        const n = spec.size;
        const grid = Array.from({ length: n }, () => new Int8Array(n).fill(-1));
        const isReserved = Array.from({ length: n }, () => new Uint8Array(n));

        const setMod = (r, c, val, reserve = true) => {
            if (r >= 0 && r < n && c >= 0 && c < n) {
                grid[r][c] = val ? 1 : 0;
                if (reserve) isReserved[r][c] = 1;
            }
        };

        // Finder patterns + separators
        const drawFinder = (r0, c0) => {
            for (let dr = -1; dr <= 7; dr++) {
                for (let dc = -1; dc <= 7; dc++) {
                    const r = r0 + dr, c = c0 + dc;
                    if (r < 0 || r >= n || c < 0 || c >= n) continue;
                    const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
                    const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
                    const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
                    setMod(r, c, inOuter && (onBorder || inCenter) ? 1 : 0);
                }
            }
        };
        drawFinder(0, 0);
        drawFinder(0, n - 7);
        drawFinder(n - 7, 0);

        // Alignment pattern (V2-V6 have single center or 2x2)
        if (spec.align.length === 2) {
            const c = spec.align[1];
            for (let dr = -2; dr <= 2; dr++) {
                for (let dc = -2; dc <= 2; dc++) {
                    const val = (Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0)) ? 1 : 0;
                    setMod(c + dr, c + dc, val);
                }
            }
        }

        // Timing patterns
        for (let i = 8; i < n - 8; i++) {
            setMod(6, i, i % 2 === 0 ? 1 : 0);
            setMod(i, 6, i % 2 === 0 ? 1 : 0);
        }

        // Dark module
        setMod(n - 8, 8, 1);

        // Reserve format info areas
        for (let i = 0; i < 9; i++) {
            if (i !== 6) {
                isReserved[8][i] = 1;
                isReserved[i][8] = 1;
            }
        }
        for (let i = n - 8; i < n; i++) {
            isReserved[8][i] = 1;
            isReserved[i][8] = 1;
        }

        // Place data bits (zigzag upward/downward)
        const bitStream = [];
        for (const cw of codewords) {
            for (let b = 7; b >= 0; b--) bitStream.push((cw >> b) & 1);
        }
        let bitIdx = 0;
        let up = true;
        for (let col = n - 1; col >= 1; col -= 2) {
            if (col === 6) col = 5;
            for (let step = 0; step < n; step++) {
                const row = up ? n - 1 - step : step;
                for (let dc = 0; dc < 2; dc++) {
                    const c = col - dc;
                    if (!isReserved[row][c]) {
                        const bit = bitIdx < bitStream.length ? bitStream[bitIdx++] : 0;
                        // Mask 0: (row + c) % 2 === 0
                        const masked = ((row + c) % 2 === 0) ? (bit ^ 1) : bit;
                        grid[row][c] = masked;
                    }
                }
            }
            up = !up;
        }

        // Format info for ECC-L (01) + Mask 0 (000) -> 01000 -> BCH+mask = 0x77c4 (15 bits: 111011111000100)
        const fmt = 0x77c4;
        const fmtBits = [];
        for (let i = 14; i >= 0; i--) fmtBits.push((fmt >> i) & 1);

        const coords1 = [
            [8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],
            [7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]
        ];
        const coords2 = [
            [n-1,8],[n-2,8],[n-3,8],[n-4,8],[n-5,8],[n-6,8],[n-7,8],
            [8,n-8],[8,n-7],[8,n-6],[8,n-5],[8,n-4],[8,n-3],[8,n-2],[8,n-1]
        ];
        for (let i = 0; i < 15; i++) {
            grid[coords1[i][0]][coords1[i][1]] = fmtBits[i];
            grid[coords2[i][0]][coords2[i][1]] = fmtBits[i];
        }

        return grid;
    }

    function toSvg(text, sizePx = 128) {
        const grid = buildMatrix(text);
        const n = grid.length;
        const quiet = 2;
        const total = n + quiet * 2;
        let paths = "";
        for (let r = 0; r < n; r++) {
            for (let c = 0; c < n; c++) {
                if (grid[r][c] === 1) {
                    paths += `M${c + quiet},${r + quiet}h1v1h-1z`;
                }
            }
        }
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${sizePx}" height="${sizePx}" shape-rendering="crispEdges" class="qr-code-svg"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${paths}" fill="#0f172a"/></svg>`;
    }

    return { toSvg };
})();
