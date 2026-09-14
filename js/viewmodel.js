class ColorViewModel {
    constructor() {
        this.xyz = { x: 0, y: 0, z: 0 };
        this.lab = { L: 0, a: 0, b: 0 };
        this.hls = { h: 0, l: 0, s: 0 };
        
        this.whitePoint = 'D65';
        
        this.warning = null;
        
        this.subscribers = [];
        
        this.setXYZ(95.047, 100, 108.883);
    }
    
    subscribe(callback) {
        this.subscribers.push(callback);
    }
    
    notify() {
        this.subscribers.forEach(callback => callback(this.getState()));
    }
    
    getState() {
        return {
            xyz: { ...this.xyz },
            lab: { ...this.lab },
            hls: { ...this.hls },
            whitePoint: this.whitePoint,
            warning: this.warning
        };
    }
    
    setXYZ(x, y, z) {
        this.xyz = { x, y, z };
        this.lab = ColorModel.convertXyzToLab(x, y, z);
        this.hls = ColorModel.convertXyzToHls(x, y, z);
        
        const rgb = ColorModel.convertXyzToRgb(x, y, z);
        if (rgb.outOfGamut) {
            this.warning = 'Цвет выходит за пределы RGB-гаммы. Применяется обрезание.';
        } else {
            this.warning = null;
        }
        
        this.notify();
    }
    
    setLAB(L, a, b) {
        this.lab = { L, a, b };
        this.xyz = ColorModel.convertLabToXyz(L, a, b);
        this.hls = ColorModel.convertLabToHls(L, a, b);
        
        const rgb = ColorModel.convertLabToRgb(L, a, b);
        if (rgb.outOfGamut) {
            this.warning = 'Цвет выходит за пределы RGB-гаммы. Применяется обрезание.';
        } else {
            this.warning = null;
        }
        
        this.notify();
    }
    
    setHLS(h, l, s) {
        this.hls = { h, l, s };
        this.xyz = ColorModel.convertHlsToXyz(h, l, s);
        this.lab = ColorModel.convertHlsToLab(h, l, s);
        
        const rgb = ColorModel.convertHlsToRgb(h, l, s);
        if (rgb.outOfGamut) {
            this.warning = 'Цвет выходит за пределы RGB-гаммы. Применяется обрезание.';
        } else {
            this.warning = null;
        }
        
        this.notify();
    }
    
    setWhitePoint(wp) {
        this.whitePoint = wp;
        ColorModel.setWhitePoint(wp);
        
        const currentXyz = this.xyz;
        this.setXYZ(currentXyz.x, currentXyz.y, currentXyz.z);
    }
}