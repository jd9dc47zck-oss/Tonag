/* ===========================================
   功能子页面交互脚本
   =========================================== */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('service-form');
  const input = document.getElementById('service-input');
  const counter = document.getElementById('input-counter');

  // 字符计数器
  if (input && counter) {
    const maxLength = 200;
    input.addEventListener('input', () => {
      const len = input.value.length;
      counter.textContent = `${len} / ${maxLength}`;
      counter.style.color = len > maxLength * 0.9 ? 'var(--red)' : 'var(--text-dim)';
    });
  }

  // 表单提交：弹"加我微信细聊"弹窗
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      PixelSound.success();
      // 按钮反馈
      const btn = form.querySelector('.submit-btn');
      if (btn) {
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => { btn.style.transform = ''; }, 150);
      }
      // 显示用户输入的简短回显
      const userInput = input ? input.value.trim() : '';
      const echoEl = document.getElementById('user-input-echo');
      if (echoEl) {
        if (userInput) {
          const display = userInput.length > 30 ? userInput.substring(0, 30) + '...' : userInput;
          echoEl.textContent = `收到你的想法：${display}`;
          echoEl.style.display = 'block';
        } else {
          echoEl.style.display = 'none';
        }
      }
      // 弹窗
      setTimeout(() => {
        Modal.show('modal-wechat');
      }, 200);
    });
  }

  // 回车键也提交
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (form) form.dispatchEvent(new Event('submit'));
      }
    });
  }
});
