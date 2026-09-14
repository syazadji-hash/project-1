// ==================== КОНСТАНТЫ ====================
const WHITE_POINTS = {
    D65: { x: 95.047, y: 100.000, z: 108.883 },  // ИСПРАВЛЕНО: убрана нормализация
    D50: { x: 96.422, y: 100.000, z: 82.521 },
    E:   { x: 100.000, y: 100.000, z: 100.000 }
};

// ... (остальные константы без изменений)

// ==================== RGB ↔ XYZ ====================
function rgbToXyz(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    
    const R = F_rgb_xyz(rn);
    const G = F_rgb_xyz(gn);
    const B = F_rgb_xyz(bn);
    
    const wp = getWhitePoint();
    
    const X = 0.412453 * R + 0.357580 * G + 0.180423 * B;
    const Y = 0.212671 * R + 0.715160 * G + 0.072169 * B;
    const Z = 0.019334 * R + 0.119193 * G + 0.950227 * B;
    
    return { x: X, y: Y, z: Z };
}

function xyzToRgb(x, y, z) {
    const wp = getWhitePoint();
    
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
    
    const X = x / wp.x;  // Теперь правильно: 50 / 95.047 ≈ 0.526
    const Y = y / wp.y;
    const Z = z / wp.z;
    
    const FX = F_xyz_lab(X);
    const FY = F_xyz_lab(Y);
    const FZ = F_xyz_lab(Z);
    
    const L = 116 * FY - 16;
    const a = 500 * (FX - FY);
    const b = 200 * (FY - FZ);
    
    return { L: Math.max(0, Math.min(100, L)), a: a, b: b };
}

function labToXyz(L, a, b) {
    const wp = getWhitePoint();
    
    const FY = (L + 16) / 116;
    const FX = FY + a / 500;
    const FZ = FY - b / 200;
    
    const Y = wp.y * F_lab_xyz(FY);  // Теперь: 100 * F_lab_xyz(...)
    const X = wp.x * F_lab_xyz(FX);
    const Z = wp.z * F_lab_xyz(FZ);
    
    return { x: X, y: Y, z: Z };
}

// ==================== RGB ↔ HLS ====================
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

function hueToRgb(t1, t2, hue) {
    if (hue < 0) hue += 1;
    if (hue > 1) hue -= 1;
    
    // ИСПРАВЛЕНО: правильные формулы
    if (6 * hue < 1) return t1 + (t2 - t1) * 6 * hue;
    if (2 * hue < 1) return t2;
    if (3 * hue < 2) return t1 + (t2 - t1) * (2/3 - hue) * 6;
    return t1;
}