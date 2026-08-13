/* ===========================================
   首页交互脚本
   =========================================== */

document.addEventListener('DOMContentLoaded', () => {
  const enterBtn = document.getElementById('enter-btn');
  const donateBtn = document.getElementById('donate-btn');
  const begModal = document.getElementById('modal-beg');
  const donateModal = document.getElementById('modal-donate');

  // 用户意图：null / 'donate' / 'home'
  // null = 默认关闭跳转内页；'donate' = 关闭 modal-beg 后打开 modal-donate
  let intent = null;
  let navigated = false;  // 防止重复跳转

  function navToHome() {
    if (navigated) return;
    navigated = true;
    setTimeout(() => goTo('home.html'), 180);
  }

  // 进入按钮：弹乞讨弹窗
  if (enterBtn) {
    enterBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      PixelSound.coin();
      enterBtn.style.transform = 'scale(0.9)';
      setTimeout(() => {
        enterBtn.style.transform = '';
        intent = null;  // 重置
        Modal.show('modal-beg');
      }, 120);
    });
  }

  // 积德行善：关闭乞讨弹窗 → 打开图片弹窗
  if (donateBtn) {
    donateBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      PixelSound.success();
      intent = 'donate';
      Modal.hide('modal-beg');
      setTimeout(() => {
        Modal.show('modal-donate');
      }, 180);
    });
  }

  // 通用：监听首页弹窗的关闭（× 按钮 / 遮罩 / ESC）
  function bindCloseNavigation(modalEl, options = {}) {
    if (!modalEl) return;
    modalEl.addEventListener('click', (e) => {
      const isCloseBtn = e.target.closest('.modal-close');
      const isOverlay = e.target === modalEl;
      if (isCloseBtn || isOverlay) {
        e.stopPropagation();
        e.preventDefault();
        PixelSound.close();
        Modal.hide(modalEl.id);
        // 触发后续动作
        if (options.onClose) options.onClose();
      }
    }, true);
  }

  // 乞讨弹窗关闭：根据 intent 决定下一步
  bindCloseNavigation(begModal, {
    onClose: () => {
      if (intent === 'donate') {
        // 已经在 donate handler 里打开 modal-donate，这里什么也不做
      } else {
        // 普通关闭：跳转内页
        navToHome();
      }
    }
  });

  // 图片弹窗关闭：跳转到内页
  bindCloseNavigation(donateModal, {
    onClose: () => {
      intent = null;
      navToHome();
    }
  });

  // ESC 关闭弹窗
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (begModal && begModal.classList.contains('active')) {
      PixelSound.close();
      Modal.hide('modal-beg');
      if (intent !== 'donate') navToHome();
    } else if (donateModal && donateModal.classList.contains('active')) {
      PixelSound.close();
      Modal.hide('modal-donate');
      intent = null;
      navToHome();
    }
  });

  // 标题悬浮效果
  const title = document.querySelector('.home-title');
  if (title) {
    title.addEventListener('mouseenter', () => {
      title.style.animation = 'shake 0.4s ease';
      setTimeout(() => { title.style.animation = 'title-float 3s ease-in-out infinite'; }, 400);
    });
  }

  // 进入按钮 hover 时停止脉动
  if (enterBtn) {
    enterBtn.addEventListener('mouseenter', () => {
      enterBtn.style.animation = 'none';
    });
    enterBtn.addEventListener('mouseleave', () => {
      enterBtn.style.animation = 'pulse-glow 2.5s ease-in-out infinite';
    });
  }
});
