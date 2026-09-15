class ColorView {
    constructor(viewModel) {
        this.vm = viewModel;
        
        if (!document.getElementById('x-slider')) {
            console.error("DOM elements not found! Check if HTML is loaded before JS.");
            return;
        }
        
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
        console.log("ColorView initialized successfully!");
    }
    
    bindEvents() {
        const self = this;
        
        // XYZ
        this.elements.xSlider.addEventListener('input', function(e) {
            const x = parseFloat(e.target.value);
            const y = parseFloat(self.elements.ySlider.value);
            const z = parseFloat(self.elements.zSlider.value);
            self.vm.setXYZ(x, y, z);
        });
        
        this.elements.ySlider.addEventListener('input', function(e) {
            const x = parseFloat(self.elements.xSlider.value);
            const y = parseFloat(e.target.value);
            const z = parseFloat(self.elements.zSlider.value);
            self.vm.setXYZ(x, y, z);
        });
        
        this.elements.zSlider.addEventListener('input', function(e) {
            const x = parseFloat(self.elements.xSlider.value);
            const y = parseFloat(self.elements.ySlider.value);
            const z = parseFloat(e.target.value);
            self.vm.setXYZ(x, y, z);
        });
        
        // LAB
        this.elements.lSlider.addEventListener('input', function(e) {
            const L = parseFloat(e.target.value);
            const a = parseFloat(self.elements.aSlider.value);
            const b = parseFloat(self.elements.bSlider.value);
            self.vm.setLAB(L, a, b);
        });
        
        this.elements.aSlider.addEventListener('input', function(e) {
            const L = parseFloat(self.elements.lSlider.value);
            const a = parseFloat(e.target.value);
            const b = parseFloat(self.elements.bSlider.value);
            self.vm.setLAB(L, a, b);
        });
        
        this.elements.bSlider.addEventListener('input', function(e) {
            const L = parseFloat(self.elements.lSlider.value);
            const a = parseFloat(self.elements.aSlider.value);
            const b = parseFloat(e.target.value);
            self.vm.setLAB(L, a, b);
        });
        
        // HLS
        this.elements.hSlider.addEventListener('input', function(e) {
            const h = parseFloat(e.target.value);
            const l = parseFloat(self.elements.lSlider2.value);
            const s = parseFloat(self.elements.sSlider.value);
            self.vm.setHLS(h, l, s);
        });
        
        this.elements.lSlider2.addEventListener('input', function(e) {
            const h = parseFloat(self.elements.hSlider.value);
            const l = parseFloat(e.target.value);
            const s = parseFloat(self.elements.sSlider.value);
            self.vm.setHLS(h, l, s);
        });
        
        this.elements.sSlider.addEventListener('input', function(e) {
            const h = parseFloat(self.elements.hSlider.value);
            const l = parseFloat(self.elements.lSlider2.value);
            const s = parseFloat(e.target.value);
            self.vm.setHLS(h, l, s);
        });
        
        // White point
        this.elements.whitePoint.addEventListener('change', function(e) {
            self.vm.setWhitePoint(e.target.value);
        });
        
        // Color picker
        this.elements.colorPicker.addEventListener('input', function(e) {
            const hex = e.target.value;
            const rgb = self.hexToRgb(hex);
            const xyz = ColorModel.rgbToXyz(rgb.r, rgb.g, rgb.b);
            self.vm.setXYZ(xyz.x, xyz.y, xyz.z);
        });
    }
    
    updateUI(state) {
        // XYZ
        this.elements.xSlider.value = state.xyz.x.toFixed(2);
        this.elements.ySlider.value = state.xyz.y.toFixed(2);
        this.elements.zSlider.value = state.xyz.z.toFixed(2);
        this.elements.xInput.value = state.xyz.x.toFixed(2);
        this.elements.yInput.value = state.xyz.y.toFixed(2);
        this.elements.zInput.value = state.xyz.z.toFixed(2);
        
        // LAB
        this.elements.lSlider.value = state.lab.L.toFixed(1);
        this.elements.aSlider.value = state.lab.a.toFixed(1);
        this.elements.bSlider.value = state.lab.b.toFixed(1);
        this.elements.lInput.value = state.lab.L.toFixed(1);
        this.elements.aInput.value = state.lab.a.toFixed(1);
        this.elements.bInput.value = state.lab.b.toFixed(1);
        
        // HLS
        this.elements.hSlider.value = state.hls.h;
        this.elements.lSlider2.value = state.hls.l;
        this.elements.sSlider.value = state.hls.s;
        this.elements.hInput.value = state.hls.h;
        this.elements.lInput2.value = state.hls.l;
        this.elements.sInput.value = state.hls.s;
        
        // Preview
        const rgb = ColorModel.convertXyzToRgb(state.xyz.x, state.xyz.y, state.xyz.z);
        const r = Math.max(0, Math.min(255, rgb.r));
        const g = Math.max(0, Math.min(255, rgb.g));
        const b = Math.max(0, Math.min(255, rgb.b));
        this.elements.colorPreview.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        
        // Color picker
        this.elements.colorPicker.value = this.rgbToHex(r, g, b);
        
        // Warning
        if (state.warning) {
            this.elements.warning.textContent = state.warning;
            this.elements.warning.style.display = 'block';
        } else {
            this.elements.warning.style.display = 'none';
        }
        
        // Gradients
        this.updateHlsGradients(state.hls);
    }
    
    updateHlsGradients(hls) {
        const hueGradient = `linear-gradient(to right, 
            hsl(0, ${hls.s}%, ${hls.l}%), 
            hsl(60, ${hls.s}%, ${hls.l}%), 
            hsl(120, ${hls.s}%, ${hls.l}%), 
            hsl(180, ${hls.s}%, ${hls.l}%), 
            hsl(240, ${hls.s}%, ${hls.l}%), 
            hsl(300, ${hls.s}%, ${hls.l}%), 
            hsl(360, ${hls.s}%, ${hls.l}%))`;
        this.elements.hSlider.style.background = hueGradient;
        
        this.elements.lSlider2.style.background = 
            `linear-gradient(to right, 
            hsl(${hls.h}, ${hls.s}%, 0%), 
            hsl(${hls.h}, ${hls.s}%, 50%), 
            hsl(${hls.h}, ${hls.s}%, 100%))`;
        
        this.elements.sSlider.style.background = 
            `linear-gradient(to right, 
            hsl(${hls.h}, 0%, ${hls.l}%), 
            hsl(${hls.h}, 100%, ${hls.l}%))`;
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

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM loaded, initializing...");
    try {
        const viewModel = new ColorViewModel();
        const view = new ColorView(viewModel);
        console.log("Application initialized successfully!");
    } catch (e) {
        console.error("Initialization error:", e);
    }
});