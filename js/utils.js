/* ==========================================================================
   Utility Functions & Helper Classes
   ========================================================================== */

/* ==========================================================================
   Performance Utilities
   ========================================================================== */

class PerformanceMonitor {
    constructor() {
        this.metrics = {};
        this.observers = {};
    }

    startTimer(name) {
        this.metrics[name] = performance.now();
    }

    endTimer(name) {
        if (this.metrics[name]) {
            const duration = performance.now() - this.metrics[name];
            console.log(`${name}: ${duration.toFixed(2)}ms`);
            return duration;
        }
    }

    measureFPS() {
        let frames = 0;
        let lastTime = performance.now();
        
        const countFrames = () => {
            frames++;
            const currentTime = performance.now();
            
            if (currentTime >= lastTime + 1000) {
                console.log(`FPS: ${frames}`);
                frames = 0;
                lastTime = currentTime;
            }
            
            requestAnimationFrame(countFrames);
        };
        
        requestAnimationFrame(countFrames);
    }
}

/* ==========================================================================
   Viewport Utilities
   ========================================================================== */

class ViewportUtils {
    static getViewportSize() {
        return {
            width: window.innerWidth || document.documentElement.clientWidth,
            height: window.innerHeight || document.documentElement.clientHeight
        };
    }

    static isInViewport(element, offset = 0) {
        const rect = element.getBoundingClientRect();
        const viewport = this.getViewportSize();
        
        return (
            rect.top >= -offset &&
            rect.left >= -offset &&
            rect.bottom <= viewport.height + offset &&
            rect.right <= viewport.width + offset
        );
    }

    static getElementPosition(element) {
        const rect = element.getBoundingClientRect();
        return {
            top: rect.top + window.pageYOffset,
            left: rect.left + window.pageXOffset,
            bottom: rect.bottom + window.pageYOffset,
            right: rect.right + window.pageXOffset
        };
    }

    static isMobile() {
        return window.innerWidth <= 768;
    }

    static isTablet() {
        return window.innerWidth > 768 && window.innerWidth <= 1024;
    }

    static isDesktop() {
        return window.innerWidth > 1024;
    }

    static getDeviceType() {
        if (this.isMobile()) return 'mobile';
        if (this.isTablet()) return 'tablet';
        return 'desktop';
    }
}

/* ==========================================================================
   DOM Utilities
   ========================================================================== */

class DOMUtils {
    static createElement(tag, className = '', attributes = {}) {
        const element = document.createElement(tag);
        
        if (className) {
            element.className = className;
        }
        
        Object.keys(attributes).forEach(key => {
            element.setAttribute(key, attributes[key]);
        });
        
        return element;
    }

    static appendChildren(parent, children) {
        children.forEach(child => parent.appendChild(child));
    }

    static removeChildren(parent) {
        while (parent.firstChild) {
            parent.removeChild(parent.firstChild);
        }
    }

    static hasClass(element, className) {
        return element.classList.contains(className);
    }

    static toggleClass(element, className, force) {
        if (force !== undefined) {
            element.classList.toggle(className, force);
        } else {
            element.classList.toggle(className);
        }
    }

    static getElementData(element, key) {
        return element.dataset[key];
    }

    static setElementData(element, key, value) {
        element.dataset[key] = value;
    }

    static fadeIn(element, duration = 300) {
        element.style.opacity = '0';
        element.style.display = 'block';
        
        const start = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            element.style.opacity = progress;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }

    static fadeOut(element, duration = 300) {
        const start = performance.now();
        const startOpacity = parseFloat(window.getComputedStyle(element).opacity);
        
        const animate = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            element.style.opacity = startOpacity * (1 - progress);
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.style.display = 'none';
            }
        };
        
        requestAnimationFrame(animate);
    }
}

/* ==========================================================================
   Event Utilities
   ========================================================================== */

class EventUtils {
    static debounce(func, wait, immediate = false) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func(...args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func(...args);
        };
    }

    static throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    static once(element, event, callback) {
        const handler = (e) => {
            callback(e);
            element.removeEventListener(event, handler);
        };
        element.addEventListener(event, handler);
    }

    static delegate(parent, selector, event, callback) {
        parent.addEventListener(event, (e) => {
            if (e.target.matches(selector)) {
                callback(e);
            }
        });
    }

    static customEvent(name, detail = {}) {
        return new CustomEvent(name, {
            bubbles: true,
            cancelable: true,
            detail
        });
    }
}

/* ==========================================================================
   Storage Utilities
   ========================================================================== */

class StorageUtils {
    static setItem(key, value, isSessionStorage = false) {
        try {
            const storage = isSessionStorage ? sessionStorage : localStorage;
            storage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Storage error:', error);
            return false;
        }
    }

    static getItem(key, defaultValue = null, isSessionStorage = false) {
        try {
            const storage = isSessionStorage ? sessionStorage : localStorage;
            const item = storage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Storage error:', error);
            return defaultValue;
        }
    }

    static removeItem(key, isSessionStorage = false) {
        try {
            const storage = isSessionStorage ? sessionStorage : localStorage;
            storage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Storage error:', error);
            return false;
        }
    }

    static clear(isSessionStorage = false) {
        try {
            const storage = isSessionStorage ? sessionStorage : localStorage;
            storage.clear();
            return true;
        } catch (error) {
            console.error('Storage error:', error);
            return false;
        }
    }

    static isAvailable(isSessionStorage = false) {
        try {
            const storage = isSessionStorage ? sessionStorage : localStorage;
            const test = '__storage_test__';
            storage.setItem(test, test);
            storage.removeItem(test);
            return true;
        } catch (error) {
            return false;
        }
    }
}

/* ==========================================================================
   Animation Utilities
   ========================================================================== */

class AnimationUtils {
    static easeInOut(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }

    static easeOut(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    static easeIn(t) {
        return t * t * t;
    }

    static linear(t) {
        return t;
    }

    static bounce(t) {
        const n1 = 7.5625;
        const d1 = 2.75;

        if (t < 1 / d1) {
            return n1 * t * t;
        } else if (t < 2 / d1) {
            return n1 * (t -= 1.5 / d1) * t + 0.75;
        } else if (t < 2.5 / d1) {
            return n1 * (t -= 2.25 / d1) * t + 0.9375;
        } else {
            return n1 * (t -= 2.625 / d1) * t + 0.984375;
        }
    }

    static animate(from, to, duration, easing = this.easeInOut, callback) {
        const start = performance.now();
        const range = to - from;

        const step = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easing(progress);
            const current = from + range * easedProgress;

            callback(current, progress);

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    }

    static animateCSS(element, animationName, duration = '1s') {
        return new Promise((resolve) => {
            element.style.animationDuration = duration;
            element.classList.add(animationName);

            const handleAnimationEnd = () => {
                element.classList.remove(animationName);
                element.removeEventListener('animationend', handleAnimationEnd);
                resolve();
            };

            element.addEventListener('animationend', handleAnimationEnd);
        });
    }
}

/* ==========================================================================
   Color Utilities
   ========================================================================== */

class ColorUtils {
    static hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }

    static rgbToHex(r, g, b) {
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }

    static rgbToHsl(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }

            h /= 6;
        }

        return { h: h * 360, s: s * 100, l: l * 100 };
    }

    static interpolateColor(color1, color2, factor) {
        const rgb1 = this.hexToRgb(color1);
        const rgb2 = this.hexToRgb(color2);

        if (!rgb1 || !rgb2) return color1;

        const r = Math.round(rgb1.r + (rgb2.r - rgb1.r) * factor);
        const g = Math.round(rgb1.g + (rgb2.g - rgb1.g) * factor);
        const b = Math.round(rgb1.b + (rgb2.b - rgb1.b) * factor);

        return this.rgbToHex(r, g, b);
    }

    static generateRandomColor() {
        return '#' + Math.floor(Math.random() * 16777215).toString(16);
    }

    static getContrastColor(bgColor) {
        const rgb = this.hexToRgb(bgColor);
        if (!rgb) return '#000000';

        const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
        return brightness > 128 ? '#000000' : '#FFFFFF';
    }
}

/* ==========================================================================
   Form Utilities
   ========================================================================== */

class FormUtils {
    static validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    static validatePhone(phone) {
        const re = /^[\+]?[1-9][\d]{0,15}$/;
        return re.test(phone.replace(/\s/g, ''));
    }

    static validateRequired(value) {
        return value && value.trim().length > 0;
    }

    static validateMinLength(value, minLength) {
        return value && value.length >= minLength;
    }

    static validateMaxLength(value, maxLength) {
        return !value || value.length <= maxLength;
    }

    static serializeForm(form) {
        const formData = new FormData(form);
        const data = {};

        for (let [key, value] of formData.entries()) {
            if (data[key]) {
                if (Array.isArray(data[key])) {
                    data[key].push(value);
                } else {
                    data[key] = [data[key], value];
                }
            } else {
                data[key] = value;
            }
        }

        return data;
    }

    static resetForm(form) {
        form.reset();
        
        // Remove validation classes
        const inputs = form.querySelectorAll('.form-control');
        inputs.forEach(input => {
            input.classList.remove('is-valid', 'is-invalid');
            
            // Remove focus classes
            const formGroup = input.closest('.form-group');
            if (formGroup) {
                formGroup.classList.remove('focused');
            }
        });
    }

    static addValidationClasses(input, isValid) {
        input.classList.remove('is-valid', 'is-invalid');
        input.classList.add(isValid ? 'is-valid' : 'is-invalid');
    }
}

/* ==========================================================================
   Loading Utilities
   ========================================================================== */

class LoadingUtils {
    static showLoader(target = document.body, message = 'Loading...') {
        const loader = DOMUtils.createElement('div', 'loader-overlay');
        loader.innerHTML = `
            <div class="loader-content">
                <div class="spinner"></div>
                <div class="loader-message">${message}</div>
            </div>
        `;
        
        target.appendChild(loader);
        return loader;
    }

    static hideLoader(loader) {
        if (loader && loader.parentNode) {
            DOMUtils.fadeOut(loader, 300);
            setTimeout(() => {
                if (loader.parentNode) {
                    loader.parentNode.removeChild(loader);
                }
            }, 300);
        }
    }

    static createProgressBar(target, initialValue = 0) {
        const progressBar = DOMUtils.createElement('div', 'progress-bar-container');
        progressBar.innerHTML = `
            <div class="progress-bar" style="width: ${initialValue}%"></div>
            <div class="progress-text">${initialValue}%</div>
        `;
        
        target.appendChild(progressBar);
        
        return {
            element: progressBar,
            update(value) {
                const bar = progressBar.querySelector('.progress-bar');
                const text = progressBar.querySelector('.progress-text');
                bar.style.width = `${value}%`;
                text.textContent = `${value}%`;
            },
            destroy() {
                if (progressBar.parentNode) {
                    progressBar.parentNode.removeChild(progressBar);
                }
            }
        };
    }
}

/* ==========================================================================
   Export Utilities
   ========================================================================== */

// Make utilities available globally
window.Utils = {
    Performance: PerformanceMonitor,
    Viewport: ViewportUtils,
    DOM: DOMUtils,
    Event: EventUtils,
    Storage: StorageUtils,
    Animation: AnimationUtils,
    Color: ColorUtils,
    Form: FormUtils,
    Loading: LoadingUtils
};

// Create global instances for commonly used utilities
window.perf = new PerformanceMonitor();

/* ==========================================================================
   Polyfills
   ========================================================================== */

// IntersectionObserver polyfill check
if (!window.IntersectionObserver) {
    console.warn('IntersectionObserver not supported. Consider adding a polyfill.');
}

// CustomEvent polyfill for IE
if (typeof window.CustomEvent !== 'function') {
    function CustomEvent(event, params) {
        params = params || { bubbles: false, cancelable: false, detail: undefined };
        const evt = document.createEvent('CustomEvent');
        evt.initCustomEvent(event, params.bubbles, params.cancelable, params.detail);
        return evt;
    }
    
    CustomEvent.prototype = window.Event.prototype;
    window.CustomEvent = CustomEvent;
}

// requestAnimationFrame polyfill
if (!window.requestAnimationFrame) {
    window.requestAnimationFrame = function(callback) {
        return setTimeout(callback, 1000 / 60);
    };
}

if (!window.cancelAnimationFrame) {
    window.cancelAnimationFrame = function(id) {
        clearTimeout(id);
    };
}