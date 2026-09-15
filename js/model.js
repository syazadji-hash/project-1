// ==================== КОНСТАНТЫ ====================
const WHITE_POINTS = {
    D65: { x: 95.047, y: 100.000, z: 108.883 },
    D50: { x: 96.422, y: 100.000, z: 82.521 },
    E:   { x: 100.000, y: 100.000, z: 100.000 }
};

let currentWhitePoint = 'D65';

function setWhitePoint(point) {
    currentWhitePoint = point;
}

function getWhitePoint() {
    return WHITE_POINTS[currentWhitePoint];
}

// ==================== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ====================
function F_xyz_lab(x) {
    const delta = 0.008856;
    if (x > delta) {
        return Math.pow(x, 1/3);
    } else {
        return (7.787 * x) + (16 / 116);
    }
}

function F_lab_xyz(x) {
    const delta = 0.008856;
    const delta_cuberoot = 0.20689; // Math.pow(delta, 1/3)
    if (x > delta_cuberoot) {
        return Math.pow(x, 3);
    } else {
        return (x - 16/116) / 7.787;
    }
}

function F_rgb_xyz(x) {
    if (x > 0.04045) {
        return Math.pow((x + 0.055) / 1.055, 2.4) * 100;
    } else {
        return x / 12.92 * 100;
    }
}

function F_xyz_rgb(x) {
    const normalized = x / 100;
    if (normalized > 0.0031308) {
        const result = 1.055 * Math.pow(normalized, 1/2.4) - 0.055;
        return Math.max(0, Math.min(1, result));
    } else {
        const result = 12.92 * normalized;
        return Math.max(0, Math.min(1, result));
    }
}

// ==================== RGB ↔ XYZ ====================
function rgbToXyz(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    
    const R = F_rgb_xyz(rn);
    const G = F_rgb_xyz(gn);
    const B = F_rgb_xyz(bn);
    
    const X = 0.412453 * R + 0.357580 * G + 0.180423 * B;
    const Y = 0.212671 * R + 0.715160 * G + 0.072169 * B;
    const Z = 0.019334 * R + 0.119193 * G + 0.950227 * B;
    
    return { x: X, y: Y, z: Z };
}

function xyzToRgb(x, y, z) {
    const Rn = 3.2406 * x - 1.5372 * y - 0.4986 * z;
    const Gn = -0.9689 * x + 1.8758 * y + 0.0415 * z;
    const Bn = 0.0557 * x - 0.2040 * y + 1.0570 * z;
    
    const r = F_xyz_rgb(Rn) * 255;
    const g = F_xyz_rgb(Gn) * 255;
    const b = F_xyz_rgb(Bn) * 255;
    
    return { 
        r: Math.round(r), 
        g: Math.round(g), 
        b: Math.round(b),
        outOfGamut: r < 0 || r > 255 || g < 0 || g > 255 || b < 0 || b > 255
    };
}

// ==================== XYZ ↔ LAB ====================
function xyzToLab(x, y, z) {
    const wp = getWhitePoint();
    
    const X = x / wp.x;
    const Y = y / wp.y;
    const Z = z / wp.z;
    
    const FX = F_xyz_lab(X);
    const FY = F_xyz_lab(Y);
    const FZ = F_xyz_lab(Z);
    
    const L = 116 * FY - 16;
    const a = 500 * (FX - FY);
    const b_val = 200 * (FY - FZ);
    
    return { L: Math.max(0, Math.min(100, L)), a: a, b: b_val };
}

function labToXyz(L, a, b) {
    const wp = getWhitePoint();
    
    const FY = (L + 16) / 116;
    const FX = FY + a / 500;
    const FZ = FY - b / 200;
    
    const Y = wp.y * F_lab_xyz(FY);
    const X = wp.x * F_lab_xyz(FX);
    const Z = wp.z * F_lab_xyz(FZ);
    
    return { x: X, y: Y, z: Z };
}

// ==================== RGB ↔ HLS ====================
function rgbToHls(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const delta = max - min;
    
    const L = (max + min) / 2;
    
    let H = 0;
    let S = 0;
    
    if (delta === 0) {
        H = 0;
        S = 0;
    } else {
        if (L < 0.5) {
            S = delta / (max + min);
        } else {
            S = delta / (2 - max - min);
        }
        
        if (max === rn) {
            H = ((gn - bn) / delta) % 6;
        } else if (max === gn) {
            H = (bn - rn) / delta + 2;
        } else {
            H = (rn - gn) / delta + 4;
        }
        
        H = Math.round(H * 60);
        if (H < 0) H += 360;
    }
    
    return { 
        h: Math.round(H), 
        l: Math.round(L * 100), 
        s: Math.round(S * 100) 
    };
}

function hueToRgb(t1, t2, hue) {
    if (hue < 0) hue += 1;
    if (hue > 1) hue -= 1;
    
    if (6 * hue < 1) return t1 + (t2 - t1) * 6 * hue;
    if (2 * hue < 1) return t2;
    if (3 * hue < 2) return t1 + (t2 - t1) * (2/3 - hue) * 6;
    return t1;
}

function hlsToRgb(h, l, s) {
    const H = h / 360;
    const L = l / 100;
    const S = s / 100;
    
    let r, g, b;
    
    if (S === 0) {
        r = g = b = L;
    } else {
        const temp2 = L < 0.5 ? L * (1 + S) : L + S - L * S;
        const temp1 = 2 * L - temp2;
        
        r = hueToRgb(temp1, temp2, H + 1/3);
        g = hueToRgb(temp1, temp2, H);
        b = hueToRgb(temp1, temp2, H - 1/3);
    }
    
    return { 
        r: Math.round(r * 255), 
        g: Math.round(g * 255), 
        b: Math.round(b * 255) 
    };
}

// ==================== ОСНОВНЫЕ ФУНКЦИИ КОНВЕРТАЦИИ ====================
function convertXyzToLab(x, y, z) {
    return xyzToLab(x, y, z);
}

function convertLabToXyz(L, a, b) {
    return labToXyz(L, a, b);
}

function convertXyzToHls(x, y, z) {
    const rgb = xyzToRgb(x, y, z);
    return rgbToHls(rgb.r, rgb.g, rgb.b);
}

function convertHlsToXyz(h, l, s) {
    const rgb = hlsToRgb(h, l, s);
    return rgbToXyz(rgb.r, rgb.g, rgb.b);
}

function convertLabToHls(L, a, b) {
    const xyz = labToXyz(L, a, b);
    const rgb = xyzToRgb(xyz.x, xyz.y, xyz.z);
    return rgbToHls(rgb.r, rgb.g, rgb.b);
}

function convertHlsToLab(h, l, s) {
    const rgb = hlsToRgb(h, l, s);
    const xyz = rgbToXyz(rgb.r, rgb.g, rgb.b);
    return xyzToLab(xyz.x, xyz.y, xyz.z);
}

function convertLabToRgb(L, a, b) {
    const xyz = labToXyz(L, a, b);
    return xyzToRgb(xyz.x, xyz.y, xyz.z);
}

function convertHlsToRgb(h, l, s) {
    return hlsToRgb(h, l, s);
}

function convertXyzToRgb(x, y, z) {
    return xyzToRgb(x, y, z);
}

// ==================== ЭКСПОРТ ====================
window.ColorModel = {
    setWhitePoint: setWhitePoint,
    getWhitePoint: getWhitePoint,
    convertXyzToLab: convertXyzToLab,
    convertLabToXyz: convertLabToXyz,
    convertXyzToHls: convertXyzToHls,
    convertHlsToXyz: convertHlsToXyz,
    convertLabToHls: convertLabToHls,
    convertHlsToLab: convertHlsToLab,
    convertLabToRgb: convertLabToRgb,
    convertHlsToRgb: convertHlsToRgb,
    convertXyzToRgb: convertXyzToRgb,
    rgbToXyz: rgbToXyz,
    rgbToHls: rgbToHls
};

console.log("ColorModel loaded successfully!");