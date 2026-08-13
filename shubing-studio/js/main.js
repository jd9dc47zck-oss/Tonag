/* ===========================================
   薯饼工作室 - 全局交互脚本
   =========================================== */

// 全局弹窗控制
const Modal = {
  /**
   * 显示弹窗
   * @param {string} id 弹窗元素 ID
   */
  show(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('active');
    document.body.style.overflow = 'hidden';

    // 弹窗入场时按钮抖动
    const btn = el.querySelector('.pixel-btn, .submit-btn, .modal-close');
    if (btn) {
      btn.style.animation = 'shake 0.4s ease';
      setTimeout(() => { btn.style.animation = ''; }, 400);
    }
  },

  hide(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('active');
    document.body.style.overflow = '';
  },

  /**
   * 点击遮罩关闭
   */
  bindOverlay() {
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          Modal.hide(overlay.id);
        }
      });
    });
  },

  /**
   * 绑定关闭按钮
   */
  bindClose() {
    document.querySelectorAll('.modal-close').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const overlay = btn.closest('.modal-overlay');
        if (overlay) Modal.hide(overlay.id);
      });
    });
  },

  init() {
    this.bindOverlay();
    this.bindClose();
    // ESC 关闭弹窗
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(o => {
          Modal.hide(o.id);
        });
      }
    });
  }
};

// 像素风格音效模拟（用 Web Audio API 合成）
const PixelSound = {
  ctx: null,

  init() {
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      this.ctx = null;
    }
  },

  beep(freq = 440, duration = 0.06, type = 'square', vol = 0.05) {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {}
  },

  click() { this.beep(660, 0.04, 'square', 0.04); },
  hover() { this.beep(880, 0.03, 'square', 0.02); },
  success() {
    this.beep(523, 0.08);
    setTimeout(() => this.beep(784, 0.12), 80);
  },
  open() { this.beep(440, 0.06); this.beep(660, 0.08); },
  close() { this.beep(330, 0.05); },
  coin() {
    this.beep(988, 0.05);
    setTimeout(() => this.beep(1319, 0.1), 50);
  }
};

// 全局绑定按钮音效
function bindButtonSounds() {
  // 在用户首次交互时初始化 AudioContext（避免自动播放限制）
  const initOnFirstInteract = () => {
    PixelSound.init();
    document.removeEventListener('click', initOnFirstInteract);
    document.removeEventListener('keydown', initOnFirstInteract);
  };
  document.addEventListener('click', initOnFirstInteract, { once: true });
  document.addEventListener('keydown', initOnFirstInteract, { once: true });

  // 所有按钮点击音效
  document.addEventListener('click', (e) => {
    const target = e.target.closest('.pixel-btn, .service-card, .submit-btn, .nav-link, .back-btn, .enter-btn, .modal-close');
    if (target) {
      PixelSound.click();
    }
  });

  // hover 音效（鼠标进入）
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('.pixel-btn, .service-card, .nav-link, .back-btn, .enter-btn')) {
      PixelSound.hover();
    }
  });
}

// 平滑跳转到指定页面
function goTo(url) {
  // 出场动画
  document.body.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  document.body.style.opacity = '0';
  document.body.style.transform = 'scale(0.95)';
  PixelSound.click();
  setTimeout(() => {
    window.location.href = url;
  }, 280);
}

// 页面加载入场动画
window.addEventListener('pageshow', () => {
  document.body.style.opacity = '0';
  document.body.style.transform = 'translateY(20px)';
  requestAnimationFrame(() => {
    document.body.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    document.body.style.opacity = '1';
    document.body.style.transform = 'translateY(0)';
  });
});

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  Modal.init();
  bindButtonSounds();
});

// 暴露到全局
window.Modal = Modal;
window.PixelSound = PixelSound;
window.goTo = goTo;
