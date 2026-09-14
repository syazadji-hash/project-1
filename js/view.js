class ColorView {
    constructor(viewModel) {
        this.vm = viewModel;
        
        this.elements = {
            xSlider: document.getElementById('x-slider'),
            ySlider: document.getElementById('y-slider'),
            zSlider: document.getElementById('z-slider'),
            xInput: document.getElementById('x-input'),
            yInput: document.getElementById('y-input'),
            zInput: document.getElementById('z-input'),
            
            lSlider: document.getElementById('l-slider'),
            aSlider: document.getElementById('a-slider'),
            bSlider: document.getElementById('b-slider'),
            lInput: document.getElementById('l-input'),
            aInput: document.getElementById('a-input'),
            bInput: document.getElementById('b-input'),
            
            hSlider: document.getElementById('h-slider'),
            lSlider2: document.getElementById('l-slider2'),
            sSlider: document.getElementById('s-slider'),
            hInput: document.getElementById('h-input'),
            lInput2: document.getElementById('l-input2'),
            sInput: document.getElementById('s-input'),
            
            whitePoint: document.getElementById('whitePoint'),
            
            colorPreview: document.getElementById('color-preview'),
            warning: document.getElementById('warning'),
            
            colorPicker: document.getElementById('color-picker')
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.vm.subscribe((state) => this.updateUI(state));
    }
    
    bindEvents() {
        this.elements.xSlider.addEventListener('input', (e) => {
            const x = parseFloat(e.target.value);
            const y = parseFloat(this.elements.ySlider.value);
            const z = parseFloat(this.elements.zSlider.value);
            this.vm.setXYZ(x, y, z);
        });
        
        this.elements.ySlider.addEventListener('input', (e) => {
            const x = parseFloat(this.elements.xSlider.value);
            const y = parseFloat(e.target.value);
            const z = parseFloat(this.elements.zSlider.value);
            this.vm.setXYZ(x, y, z);
        });
        
        this.elements.zSlider.addEventListener('input', (e) => {
            const x = parseFloat(this.elements.xSlider.value);
            const y = parseFloat(this.elements.ySlider.value);
            const z = parseFloat(e.target.value);
            this.vm.setXYZ(x, y, z);
        });
        
        this.elements.xInput.addEventListener('change', (e) => {
            const x = parseFloat(e.target.value);
            const y = parseFloat(this.elements.yInput.value);
            const z = parseFloat(this.elements.zInput.value);
            this.vm.setXYZ(x, y, z);
        });
        
        this.elements.yInput.addEventListener('change', (e) => {
            const x = parseFloat(this.elements.xInput.value);
            const y = parseFloat(e.target.value);
            const z = parseFloat(this.elements.zInput.value);
            this.vm.setXYZ(x, y, z);
        });
        
        this.elements.zInput.addEventListener('change', (e) => {
            const x = parseFloat(this.elements.xInput.value);
            const y = parseFloat(this.elements.yInput.value);
            const z = parseFloat(e.target.value);
            this.vm.setXYZ(x, y, z);
        });
        
        // LAB слайдеры
        this.elements.lSlider.addEventListener('input', (e) => {
            const L = parseFloat(e.target.value);
            const a = parseFloat(this.elements.aSlider.value);
            const b = parseFloat(this.elements.bSlider.value);
            this.vm.setLAB(L, a, b);
        });
        
        this.elements.aSlider.addEventListener('input', (e) => {
            const L = parseFloat(this.elements.lSlider.value);
            const a = parseFloat(e.target.value);
            const b = parseFloat(this.elements.bSlider.value);
            this.vm.setLAB(L, a, b);
        });
        
        this.elements.bSlider.addEventListener('input', (e) => {
            const L = parseFloat(this.elements.lSlider.value);
            const a = parseFloat(this.elements.aSlider.value);
            const b = parseFloat(e.target.value);
            this.vm.setLAB(L, a, b);
        });
        
        this.elements.lInput.addEventListener('change', (e) => {
            const L = parseFloat(e.target.value);
            const a = parseFloat(this.elements.aInput.value);
            const b = parseFloat(this.elements.bInput.value);
            this.vm.setLAB(L, a, b);
        });
        
        this.elements.aInput.addEventListener('change', (e) => {
            const L = parseFloat(this.elements.lInput.value);
            const a = parseFloat(e.target.value);
            const b = parseFloat(this.elements.bInput.value);
            this.vm.setLAB(L, a, b);
        });
        
        this.elements.bInput.addEventListener('change', (e) => {
            const L = parseFloat(this.elements.lInput.value);
            const a = parseFloat(this.elements.aInput.value);
            const b = parseFloat(e.target.value);
            this.vm.setLAB(L, a, b);
        });
        
        this.elements.hSlider.addEventListener('input', (e) => {
            const h = parseFloat(e.target.value);
            const l = parseFloat(this.elements.lSlider2.value);
            const s = parseFloat(this.elements.sSlider.value);
            this.vm.setHLS(h, l, s);
        });
        
        this.elements.lSlider2.addEventListener('input', (e) => {
            const h = parseFloat(this.elements.hSlider.value);
            const l = parseFloat(e.target.value);
            const s = parseFloat(this.elements.sSlider.value);
            this.vm.setHLS(h, l, s);
        });
        
        this.elements.sSlider.addEventListener('input', (e) => {
            const h = parseFloat(this.elements.hSlider.value);
            const l = parseFloat(this.elements.lSlider2.value);
            const s = parseFloat(e.target.value);
            this.vm.setHLS(h, l, s);
        });
        
        this.elements.hInput.addEventListener('change', (e) => {
            const h = parseFloat(e.target.value);
            const l = parseFloat(this.elements.lInput2.value);
            const s = parseFloat(this.elements.sInput.value);
            this.vm.setHLS(h, l, s);
        });
        
        this.elements.lInput2.addEventListener('change', (e) => {
            const h = parseFloat(this.elements.hInput.value);
            const l = parseFloat(e.target.value);
            const s = parseFloat(this.elements.sInput.value);
            this.vm.setHLS(h, l, s);
        });
        
        this.elements.sInput.addEventListener('change', (e) => {
            const h = parseFloat(this.elements.hInput.value);
            const l = parseFloat(this.elements.lInput2.value);
            const s = parseFloat(e.target.value);
            this.vm.setHLS(h, l, s);
        });
        
        this.elements.whitePoint.addEventListener('change', (e) => {
            this.vm.setWhitePoint(e.target.value);
        });
        
        this.elements.colorPicker.addEventListener('input', (e) => {
            const hex = e.target.value;
            const rgb = this.hexToRgb(hex);
            const xyz = ColorModel.rgbToXyz(rgb.r, rgb.g, rgb.b);
            this.vm.setXYZ(xyz.x, xyz.y, xyz.z);
        });
    }
    
    updateUI(state) {
        this.elements.xSlider.value = state.xyz.x.toFixed(2);
        this.elements.ySlider.value = state.xyz.y.toFixed(2);
        this.elements.zSlider.value = state.xyz.z.toFixed(2);
        this.elements.xInput.value = state.xyz.x.toFixed(2);
        this.elements.yInput.value = state.xyz.y.toFixed(2);
        this.elements.zInput.value = state.xyz.z.toFixed(2);
        
        this.elements.lSlider.value = state.lab.L.toFixed(1);
        this.elements.aSlider.value = state.lab.a.toFixed(1);
        this.elements.bSlider.value = state.lab.b.toFixed(1);
        this.elements.lInput.value = state.lab.L.toFixed(1);
        this.elements.aInput.value = state.lab.a.toFixed(1);
        this.elements.bInput.value = state.lab.b.toFixed(1);
        
        this.elements.hSlider.value = state.hls.h;
        this.elements.lSlider2.value = state.hls.l;
        this.elements.sSlider.value = state.hls.s;
        this.elements.hInput.value = state.hls.h;
        this.elements.lInput2.value = state.hls.l;
        this.elements.sInput.value = state.hls.s;
        
        const rgb = ColorModel.convertXyzToRgb(state.xyz.x, state.xyz.y, state.xyz.z);
        const r = Math.max(0, Math.min(255, rgb.r));
        const g = Math.max(0, Math.min(255, rgb.g));
        const b = Math.max(0, Math.min(255, rgb.b));
        this.elements.colorPreview.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        
        this.elements.colorPicker.value = this.rgbToHex(r, g, b);
        
        if (state.warning) {
            this.elements.warning.textContent = state.warning;
            this.elements.warning.style.display = 'block';
        } else {
            this.elements.warning.style.display = 'none';
        }
        
        this.updateHlsGradients(state.hls);
    }
    
    updateHlsGradients(hls) {
        const hueGradient = 'linear-gradient(to right, ' +
            'hsl(0, ' + hls.s + '%, ' + hls.l + '%), ' +
            'hsl(60, ' + hls.s + '%, ' + hls.l + '%), ' +
            'hsl(120, ' + hls.s + '%, ' + hls.l + '%), ' +
            'hsl(180, ' + hls.s + '%, ' + hls.l + '%), ' +
            'hsl(240, ' + hls.s + '%, ' + hls.l + '%), ' +
            'hsl(300, ' + hls.s + '%, ' + hls.l + '%), ' +
            'hsl(360, ' + hls.s + '%, ' + hls.l + '%))';
        this.elements.hSlider.style.background = hueGradient;
        
        this.elements.lSlider2.style.background = 
            `linear-gradient(to right, ` +
            `hsl(${hls.h}, ${hls.s}%, 0%), ` +
            `hsl(${hls.h}, ${hls.s}%, 50%), ` +
            `hsl(${hls.h}, ${hls.s}%, 100%))`;
        
        this.elements.sSlider.style.background = 
            `linear-gradient(to right, ` +
            `hsl(${hls.h}, 0%, ${hls.l}%), ` +
            `hsl(${hls.h}, 100%, ${hls.l}%))`;
    }
    
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, g: 0, b: 0 };
    }
    
    rgbToHex(r, g, b) {
        return '#' + [r, g, b].map(x => {
            const hex = Math.round(x).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }).join('');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const viewModel = new ColorViewModel();
    const view = new ColorView(viewModel);
});