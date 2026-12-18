<!DOCTYPE html>
<html lang="vi" data-theme="midnight-pine">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thiệp Giáng Sinh 3D — Giáng Sinh An Lành</title>

  <!-- Google Fonts: Playfair Display (Tiêu đề cổ điển) & Be Vietnam Pro (Nội dung tiếng Việt sắc nét) -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Playfair+Display:ital,wght@0,600;0,700;1,500;1,600&display=swap"
    rel="stylesheet"
  />

  <style>
    /* ==========================================================================
       1. DESIGN TOKENS & 3 CHỦ ĐỀ (THEMES) QUA CSS VARIABLES
       ========================================================================== */
    :root {
      /* Font families */
      --font-serif: "Playfair Display", Georgia, serif;
      --font-sans: "Be Vietnam Pro", system-ui, -apple-system, sans-serif;

      /* Timing functions tối ưu chuyển động mượt mà */
      --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
      --ease-in-out-sine: cubic-bezier(0.37, 0, 0.63, 1);

      /* Theme mặc định: Đêm Thông Xanh (Midnight Pine) */
      --bg-gradient: radial-gradient(circle at 50% 20%, #133c2e 0%, #092119 52%, #040e0b 100%);
      --accent-primary: #d8b25c;
      --accent-secondary: #f6e09e;
      --accent-glow: rgba(216, 178, 92, 0.35);

      --env-body: #143d30;
      --env-flap: #1a4d3d;
      --env-pocket-left: #11352a;
      --env-pocket-right: #0e2d23;
      --env-pocket-bottom: #164436;
      --env-border: rgba(216, 178, 92, 0.32);

      --wax-color: #9e1b24;
      --wax-highlight: #c92a35;
      --wax-shadow: #5e0d13;

      --card-bg: #fdfaf2;
      --card-inner-bg: #fffdf8;
      --card-text: #1c2b25;
      --card-muted: #52665e;
      --card-border: #d8b25c;

      --glass-bg: rgba(10, 30, 23, 0.58);
      --glass-border: rgba(216, 178, 92, 0.28);
      --glass-text: #f7f3e8;

      --snow-color: 255, 250, 240;
      --bokeh-color: 246, 224, 158;
    }

    /* Theme 2: Đỏ Cổ Điển (Crimson Classic) */
    html[data-theme="crimson-classic"] {
      --bg-gradient: radial-gradient(circle at 50% 20%, #5c111d 0%, #2f070e 55%, #160206 100%);
      --accent-primary: #e5be60;
      --accent-secondary: #ffebb0;
      --accent-glow: rgba(229, 190, 96, 0.38);

      --env-body: #6e1422;
      --env-flap: #821929;
      --env-pocket-left: #5e101c;
      --env-pocket-right: #4f0c17;
      --env-pocket-bottom: #751625;
      --env-border: rgba(229, 190, 96, 0.35);

      --wax-color: #c89b3c;
      --wax-highlight: #edd082;
      --wax-shadow: #785817;

      --card-bg: #fffcf5;
      --card-inner-bg: #fffefa;
      --card-text: #331015;
      --card-muted: #6e454b;
      --card-border: #d9ae4c;

      --glass-bg: rgba(45, 7, 13, 0.62);
      --glass-border: rgba(229, 190, 96, 0.3);
      --glass-text: #fff8eb;

      --snow-color: 255, 248, 240;
      --bokeh-color: 255, 215, 130;
    }

    /* Theme 3: Băng Giá Hoàng Kim (Frosted Gold) */
    html[data-theme="frosted-gold"] {
      --bg-gradient: radial-gradient(circle at 50% 20%, #15315c 0%, #091833 55%, #030914 100%);
      --accent-primary: #cbd5e1;
      --accent-secondary: #f0d794;
      --accent-glow: rgba(203, 213, 225, 0.35);

      --env-body: #173057;
      --env-flap: #1e3d6e;
      --env-pocket-left: #13284a;
      --env-pocket-right: #0f213d;
      --env-pocket-bottom: #193561;
      --env-border: rgba(240, 215, 148, 0.34);

      --wax-color: #9e1b24;
      --wax-highlight: #cc2934;
      --wax-shadow: #5c0c12;

      --card-bg: #f8fafc;
      --card-inner-bg: #ffffff;
      --card-text: #0f213d;
      --card-muted: #475569;
      --card-border: #c5a862;

      --glass-bg: rgba(9, 24, 51, 0.62);
      --glass-border: rgba(203, 213, 225, 0.28);
      --glass-text: #f1f5f9;

      --snow-color: 240, 248, 255;
      --bokeh-color: 240, 215, 148;
    }

    /* ==========================================================================
       2. RESET & BASE LAYOUT
       ========================================================================== */
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      font-family: var(--font-sans);
      color: var(--glass-text);
      background: var(--bg-gradient);
      -webkit-font-smoothing: antialiased;
      user-select: none;
    }

    /* ==========================================================================
       3. LỚP 1: NỀN & HIỆU ỨNG HẠT (z-index: 1, pointer-events: none)
       ========================================================================== */
    .layer-background {
      position: fixed;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      background: var(--bg-gradient);
      transition: opacity 0.6s ease;
    }

    #snowCanvas {
      display: block;
      width: 100%;
      height: 100%;
    }

    /* ==========================================================================
       4. LỚP 2: THIỆP TƯƠNG TÁC 3D (z-index: 10)
       ========================================================================== */
    .layer-stage {
      position: fixed;
      inset: 0;
      z-index: 10;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
      perspective: 1500px;
    }

    /* Vùng chứa phong bì & thiệp */
    .envelope-scene {
      position: relative;
      width: min(88vw, 370px);
      height: min(60vw, 250px);
      transform-style: preserve-3d;
      transition: transform 0.9s var(--ease-out-expo);
      cursor: pointer;
    }

    /* Khi mở phong bì, hạ nhẹ phong bì xuống để tấm thiệp trượt lên chính giữa */
    .envelope-scene.is-open {
      transform: translateY(88px);
      cursor: default;
    }

    /* Thân sau phong bì */
    .envelope-back {
      position: absolute;
      inset: 0;
      background: var(--env-body);
      border-radius: 12px;
      border: 1px solid var(--env-border);
      box-shadow:
        0 28px 60px rgba(0, 0, 0, 0.55),
        0 0 40px var(--accent-glow);
      transform: translateZ(-2px);
    }

    /* Túi phong bì mặt trước (tạo hình tam giác bằng clip-path) */
    .envelope-pocket {
      position: absolute;
      inset: 0;
      border-radius: 12px;
      overflow: hidden;
      pointer-events: none;
      transform: translateZ(14px);
    }

    .pocket-left {
      position: absolute;
      inset: 0;
      background: var(--env-pocket-left);
      clip-path: polygon(0 0, 52% 52%, 0 100%);
    }

    .pocket-right {
      position: absolute;
      inset: 0;
      background: var(--env-pocket-right);
      clip-path: polygon(100% 0, 48% 52%, 100% 100%);
    }

    .pocket-bottom {
      position: absolute;
      inset: 0;
      background: var(--env-pocket-bottom);
      clip-path: polygon(0 100%, 50% 45%, 100% 100%);
      filter: drop-shadow(0 -2px 6px rgba(0, 0, 0, 0.25));
    }

    /* Nắp phong bì (mở ngược lên trên bằng rotateX) */
    .envelope-flap {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 58%;
      transform-origin: top center;
      transform-style: preserve-3d;
      transform: translateZ(16px) rotateX(0deg);
      transition: transform 0.85s var(--ease-out-expo);
      z-index: 5;
    }

    .envelope-flap-shape {
      position: absolute;
      inset: 0;
      background: var(--env-flap);
      clip-path: polygon(0 0, 100% 0, 50% 100%);
      border-top-left-radius: 12px;
      border-top-right-radius: 12px;
      filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.35));
    }

    .envelope-scene.is-open .envelope-flap {
      transform: translateZ(0px) rotateX(178deg);
    }

    /* Con dấu sáp đỏ (Wax Seal) */
    .wax-seal {
      position: absolute;
      left: 50%;
      top: 52%;
      width: 62px;
      height: 62px;
      margin-left: -31px;
      margin-top: -31px;
      border-radius: 50%;
      background: radial-gradient(circle at 32% 30%, var(--wax-highlight) 0%, var(--wax-color) 62%, var(--wax-shadow) 100%);
      box-shadow:
        0 6px 16px rgba(0, 0, 0, 0.45),
        inset 0 2px 4px rgba(255, 255, 255, 0.3),
        inset 0 -3px 6px rgba(0, 0, 0, 0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      transform: translateZ(20px) scale(1);
      transition: transform 0.45s var(--ease-out-expo), opacity 0.35s ease;
      z-index: 6;
    }

    .wax-seal::after {
      content: "";
      position: absolute;
      inset: 5px;
      border-radius: 50%;
      border: 1.5px solid rgba(255, 232, 180, 0.45);
    }

    .envelope-scene:not(.is-open):hover .wax-seal {
      transform: translateZ(22px) scale(1.08);
    }

    .envelope-scene.is-open .wax-seal {
      opacity: 0;
      transform: translateZ(20px) scale(0.6);
      pointer-events: none;
    }

    /* Nhãn mời "Nhấn để mở thiệp" */
    .open-prompt {
      position: absolute;
      left: 50%;
      bottom: -54px;
      transform: translateX(-50%);
      white-space: nowrap;
      padding: 0.45rem 1.15rem;
      border-radius: 999px;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      font-size: 0.85rem;
      font-weight: 500;
      letter-spacing: 0.04em;
      color: var(--accent-secondary);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
      animation: floatPrompt 2.4s var(--ease-in-out-sine) infinite;
      transition: opacity 0.35s ease, transform 0.35s ease;
    }

    .envelope-scene.is-open .open-prompt {
      opacity: 0;
      pointer-events: none;
      animation: none;
    }

    @keyframes floatPrompt {
      0%, 100% { transform: translate(-50%, 0); }
      50% { transform: translate(-50%, -6px); }
    }

    /* ==========================================================================
       TẤM THIỆP 3D BÊN TRONG PHONG BÌ (SLIDE UP + 3D FLIP)
       ========================================================================== */
    .card-wrapper {
      position: absolute;
      left: 50%;
      top: 50%;
      width: min(84vw, 336px);
      height: min(110vw, 430px);
      margin-left: calc(min(84vw, 336px) / -2);
      margin-top: calc(min(110vw, 430px) / -2);
      transform-style: preserve-3d;
      /* Trạng thái đóng: thu nhỏ nằm gọn trong phong bì */
      transform: translateY(0px) translateZ(4px) scale(0.54);
      opacity: 0;
      pointer-events: none;
      transition:
        transform 1.05s var(--ease-out-expo) 0.28s,
        opacity 0.5s ease 0.22s;
      z-index: 4;
    }

    .envelope-scene.is-open .card-wrapper {
      transform: translateY(-102px) translateZ(45px) scale(1);
      opacity: 1;
      pointer-events: auto;
      cursor: pointer;
    }

    /* Thân thiệp có 2 mặt (Front & Back) */
    .card-flipper {
      position: relative;
      width: 100%;
      height: 100%;
      transform-style: preserve-3d;
      transition: transform 0.9s var(--ease-out-expo);
      border-radius: 16px;
    }

    .card-wrapper.is-flipped .card-flipper {
      transform: rotateY(180deg);
    }

    .card-face {
      position: absolute;
      inset: 0;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      border-radius: 16px;
      overflow: hidden;
      box-shadow:
        0 24px 55px rgba(0, 0, 0, 0.48),
        0 0 0 1px rgba(216, 178, 92, 0.35);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: 1.5rem 1.35rem;
    }

    /* Mặt trước thiệp */
    .card-front {
      background: var(--card-bg);
      color: var(--card-text);
    }

    .card-frame {
      position: absolute;
      inset: 10px;
      border: 1.5px solid var(--card-border);
      border-radius: 10px;
      pointer-events: none;
      opacity: 0.7;
    }

    .card-front-header {
      text-align: center;
      z-index: 2;
      margin-top: 0.25rem;
    }

    .card-kicker {
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.22em;
      color: var(--card-muted);
      font-weight: 600;
      margin-bottom: 0.3rem;
    }

    .card-title {
      font-family: var(--font-serif);
      font-size: clamp(1.55rem, 5vw, 1.95rem);
      font-weight: 700;
      line-height: 1.18;
      color: var(--card-text);
    }

    .card-svg-art {
      width: 175px;
      height: 195px;
      z-index: 2;
      filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.12));
    }

    .card-front-footer {
      z-index: 2;
      text-align: center;
      margin-bottom: 0.2rem;
    }

    .flip-hint {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.78rem;
      font-weight: 500;
      color: var(--card-muted);
      padding: 0.35rem 0.85rem;
      border-radius: 999px;
      background: rgba(216, 178, 92, 0.14);
      border: 1px solid rgba(216, 178, 92, 0.35);
    }

    /* Mặt trong thiệp (Lời chúc) */
    .card-back {
      background: var(--card-inner-bg);
      color: var(--card-text);
      transform: rotateY(180deg);
      text-align: center;
      justify-content: space-between;
    }

    .card-back-content {
      z-index: 2;
      width: 100%;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 0.5rem 0.35rem;
      overflow-y: auto;
    }

    .recipient-line {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--card-text);
      margin-bottom: 0.9rem;
    }

    .wish-message {
      font-size: 0.94rem;
      line-height: 1.72;
      color: var(--card-text);
      white-space: pre-line;
      max-width: 96%;
      opacity: 0;
      transform: translateY(8px);
      transition: opacity 0.8s ease 0.25s, transform 0.8s var(--ease-out-expo) 0.25s;
    }

    .card-wrapper.is-flipped .wish-message {
      opacity: 1;
      transform: translateY(0);
    }

    .sender-block {
      margin-top: 1.25rem;
      padding-top: 0.85rem;
      border-top: 1px solid rgba(216, 178, 92, 0.35);
      width: 75%;
    }

    .sender-label {
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.16em;
      color: var(--card-muted);
      margin-bottom: 0.2rem;
    }

    .sender-name {
      font-family: var(--font-serif);
      font-size: 1.12rem;
      font-weight: 700;
      color: var(--card-text);
    }

    /* Thanh nút thao tác nhanh dưới thiệp khi đã mở */
    .card-actions {
      position: fixed;
      bottom: max(1.25rem, env(safe-area-inset-bottom));
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      display: flex;
      gap: 0.65rem;
      z-index: 15;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.45s ease, transform 0.5s var(--ease-out-expo);
    }

    .card-actions.is-visible {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
      pointer-events: auto;
    }

    .action-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.65rem 1.15rem;
      border-radius: 999px;
      border: 1px solid var(--glass-border);
      background: var(--glass-bg);
      color: var(--glass-text);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      font-family: var(--font-sans);
      font-size: 0.85rem;
      font-weight: 500;
      cursor: pointer;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.3);
      transition: transform 0.2s ease, background 0.2s ease;
    }

    .action-pill:hover {
      transform: translateY(-2px);
      background: rgba(255, 255, 255, 0.14);
    }

    .action-pill:active {
      transform: scale(0.96);
    }

    /* ==========================================================================
       5. LỚP 3: HUD & BỘ ĐIỀU KHIỂN ÂM THANH (z-index: 20)
       ========================================================================== */
    .layer-hud {
      position: fixed;
      top: max(1rem, env(safe-area-inset-top));
      right: max(1rem, env(safe-area-inset-right));
      z-index: 20;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.45rem;
      border-radius: 999px;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
    }

    .hud-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      height: 40px;
      padding: 0 0.85rem;
      border-radius: 999px;
      border: none;
      background: transparent;
      color: var(--glass-text);
      font-family: var(--font-sans);
      font-size: 0.82rem;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.2s ease, transform 0.15s ease, color 0.2s ease;
    }

    .hud-btn:hover {
      background: rgba(255, 255, 255, 0.12);
    }

    .hud-btn:active {
      transform: scale(0.95);
    }

    .hud-btn.is-active {
      background: rgba(216, 178, 92, 0.22);
      color: var(--accent-secondary);
    }

    .hud-btn svg {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
    }

    /* Trên màn hình nhỏ, căn giữa HUD và ẩn bớt nhãn chữ dài */
    @media (max-width: 640px) {
      .layer-hud {
        right: 50%;
        transform: translateX(50%);
        gap: 0.25rem;
        padding: 0.35rem;
      }
      .hud-btn {
        padding: 0 0.65rem;
      }
      .hud-label {
        display: none;
      }
    }

    /* ==========================================================================
       6. LỚP 4: MODAL TÙY BIẾN THIỆP (z-index: 30)
       ========================================================================== */
    .layer-modal {
      position: fixed;
      inset: 0;
      z-index: 30;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      background: rgba(0, 0, 0, 0.62);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    .layer-modal.is-open {
      opacity: 1;
      pointer-events: auto;
    }

    .modal-panel {
      width: min(94vw, 480px);
      max-height: 90vh;
      overflow-y: auto;
      background: #101916;
      border: 1px solid var(--glass-border);
      border-radius: 20px;
      padding: 1.5rem;
      color: #f8fafc;
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.6);
      transform: translateY(18px) scale(0.97);
      transition: transform 0.4s var(--ease-out-expo);
    }

    .layer-modal.is-open .modal-panel {
      transform: translateY(0) scale(1);
    }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.15rem;
    }

    .modal-title {
      font-family: var(--font-serif);
      font-size: 1.35rem;
      color: var(--accent-secondary);
    }

    .modal-close {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.06);
      color: #fff;
      font-size: 1.2rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .form-group {
      margin-bottom: 1rem;
    }

    .form-label {
      display: block;
      font-size: 0.8rem;
      font-weight: 500;
      color: #cbd5e1;
      margin-bottom: 0.4rem;
    }

    .form-input, .form-textarea {
      width: 100%;
      padding: 0.7rem 0.9rem;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      background: rgba(255, 255, 255, 0.06);
      color: #fff;
      font-family: var(--font-sans);
      font-size: 0.9rem;
      outline: none;
      transition: border-color 0.2s ease, background 0.2s ease;
    }

    .form-input:focus, .form-textarea:focus {
      border-color: var(--accent-primary);
      background: rgba(255, 255, 255, 0.1);
    }

    .form-textarea {
      resize: vertical;
      min-height: 96px;
      line-height: 1.5;
    }

    .preset-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-top: 0.5rem;
    }

    .preset-chip {
      padding: 0.35rem 0.75rem;
      border-radius: 999px;
      border: 1px solid rgba(216, 178, 92, 0.35);
      background: rgba(216, 178, 92, 0.12);
      color: var(--accent-secondary);
      font-family: var(--font-sans);
      font-size: 0.75rem;
      cursor: pointer;
      transition: background 0.2s ease;
    }

    .preset-chip:hover {
      background: rgba(216, 178, 92, 0.26);
    }

    .theme-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.55rem;
    }

    .theme-option {
      padding: 0.65rem 0.5rem;
      border-radius: 12px;
      border: 1.5px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.04);
      color: #e2e8f0;
      font-family: var(--font-sans);
      font-size: 0.76rem;
      font-weight: 500;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.4rem;
      transition: border-color 0.2s ease, background 0.2s ease;
    }

    .theme-option.is-selected {
      border-color: var(--accent-primary);
      background: rgba(216, 178, 92, 0.16);
      color: #fff;
    }

    .theme-swatch {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.35);
    }

    .btn-primary {
      width: 100%;
      margin-top: 0.5rem;
      padding: 0.85rem 1.2rem;
      border-radius: 12px;
      border: none;
      background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
      color: #141414;
      font-family: var(--font-sans);
      font-size: 0.92rem;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
      transition: transform 0.18s ease, opacity 0.2s ease;
    }

    .btn-primary:hover {
      opacity: 0.94;
      transform: translateY(-1px);
    }

    /* ==========================================================================
       7. TOAST NOTIFICATION (z-index: 40)
       ========================================================================== */
    .toast {
      position: fixed;
      bottom: 5.2rem;
      left: 50%;
      transform: translateX(-50%) translateY(16px);
      z-index: 40;
      padding: 0.65rem 1.25rem;
      border-radius: 999px;
      background: rgba(15, 23, 20, 0.92);
      border: 1px solid var(--accent-primary);
      color: #fff;
      font-size: 0.85rem;
      font-weight: 500;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease, transform 0.35s var(--ease-out-expo);
      white-space: nowrap;
    }

    .toast.is-visible {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    /* Tôn trọng thiết lập giảm chuyển động của hệ điều hành */
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  </style>
</head>
<body>

  <!-- ========================================================================
       LỚP 1: NỀN & HIỆU ỨNG HẠT TUYẾT RƠI (z-index: 1, pointer-events: none)
       ======================================================================== -->
  <div class="layer-background" aria-hidden="true">
    <canvas id="snowCanvas"></canvas>
  </div>

  <!-- ========================================================================
       LỚP 2: SÂN KHẤU THIỆP TƯƠNG TÁC 3D (z-index: 10)
       ======================================================================== -->
  <main class="layer-stage">
    <div id="envelopeScene" class="envelope-scene" role="button" tabindex="0" aria-label="Nhấn để mở thiệp Giáng sinh">
      <!-- Mặt sau phong bì -->
      <div class="envelope-back"></div>

      <!-- Tấm thiệp 3D nằm bên trong phong bì -->
      <div id="cardWrapper" class="card-wrapper">
        <div class="card-flipper">
          <!-- MẶT TRƯỚC THIỆP -->
          <section class="card-face card-front" aria-label="Mặt trước thiệp Giáng sinh">
            <div class="card-frame"></div>

            <div class="card-front-header">
              <div class="card-kicker">Mùa Lễ Hội An Yên</div>
              <h1 class="card-title">Giáng Sinh<br />An Lành</h1>
            </div>

            <!-- Đồ họa SVG sắc nét: Cây thông Noel, ngôi sao vàng, quả châu & cành nhựa ruồi -->
            <svg class="card-svg-art" viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <!-- Hào quang ngôi sao -->
              <circle cx="100" cy="28" r="20" fill="#D8B25C" fill-opacity="0.22" />
              <!-- Ngôi sao đỉnh cây thông -->
              <path d="M100 10L104.5 22.5L117.5 23.2L107.4 31.2L110.8 43.8L100 36.5L89.2 43.8L92.6 31.2L82.5 23.2L95.5 22.5L100 10Z" fill="#E5BE60" stroke="#B5892A" stroke-width="1.2" />
              <!-- Tầng lá 1 (trên) -->
              <path d="M100 38L64 92H136L100 38Z" fill="#1E5641" />
              <!-- Tầng lá 2 (giữa) -->
              <path d="M100 68L50 136H150L100 68Z" fill="#164433" />
              <!-- Tầng lá 3 (dưới) -->
              <path d="M100 104L36 178H164L100 104Z" fill="#0F3326" />
              <!-- Dải ruy băng ánh kim -->
              <path d="M74 80C92 88 110 86 124 78" stroke="#F0D794" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 4" />
              <path d="M58 122C86 134 118 132 140 120" stroke="#F0D794" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 4" />
              <path d="M46 162C84 176 124 174 154 160" stroke="#F0D794" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 4" />
              <!-- Quả châu trang trí -->
              <circle cx="92" cy="70" r="5" fill="#C92A35" />
              <circle cx="114" cy="96" r="5.5" fill="#E5BE60" />
              <circle cx="78" cy="116" r="6" fill="#E5BE60" />
              <circle cx="122" cy="144" r="6" fill="#C92A35" />
              <circle cx="68" cy="154" r="5.5" fill="#C92A35" />
              <circle cx="102" cy="134" r="5" fill="#F8FAFC" />
              <!-- Gốc cây -->
              <rect x="89" y="178" width="22" height="24" rx="3" fill="#6B4423" />
              <!-- Cành nhựa ruồi dưới gốc -->
              <path d="M72 202C80 194 92 195 100 202C108 195 120 194 128 202" stroke="#1E5641" stroke-width="3" stroke-linecap="round" />
              <circle cx="100" cy="201" r="4" fill="#C92A35" />
              <circle cx="94" cy="204" r="3" fill="#C92A35" />
              <circle cx="106" cy="204" r="3" fill="#C92A35" />
            </svg>

            <div class="card-front-footer">
              <span class="flip-hint">✦ Nhấn vào thiệp để xem lời chúc ✦</span>
            </div>
          </section>

          <!-- MẶT TRONG THIỆP (LỜI CHÚC) -->
          <section class="card-face card-back" aria-label="Lời chúc Giáng sinh">
            <div class="card-frame"></div>

            <div class="card-back-content">
              <div id="displayRecipient" class="recipient-line">Gửi Nhi,</div>
              <p id="displayMessage" class="wish-message"></p>
              <div class="sender-block">
                <div class="sender-label">Thân gửi từ</div>
                <div id="displaySender" class="sender-name">Santa claus</div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <!-- Túi phong bì phía trước -->
      <div class="envelope-pocket">
        <div class="pocket-left"></div>
        <div class="pocket-right"></div>
        <div class="pocket-bottom"></div>
      </div>

      <!-- Nắp phong bì 3D -->
      <div class="envelope-flap">
        <div class="envelope-flap-shape"></div>
      </div>

      <!-- Con dấu sáp đỏ -->
      <div class="wax-seal" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FBE7B2" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
          <circle cx="12" cy="12" r="3" fill="#FBE7B2" />
        </svg>
      </div>

      <!-- Nhãn mời -->
      <div class="open-prompt">✨ Nhấn để mở thiệp</div>
    </div>

    <!-- Thanh nút thao tác nhanh khi thiệp đang mở -->
    <div id="cardActions" class="card-actions">
      <button id="btnFlipCard" class="action-pill" type="button">
        <span>↻</span> <span id="btnFlipText">Xem lời chúc</span>
      </button>
      <button id="btnCloseEnvelope" class="action-pill" type="button">
        <span>✉</span> <span>Đóng phong bì</span>
      </button>
    </div>
  </main>

  <!-- ========================================================================
       LỚP 3: HUD & BỘ ĐIỀU KHIỂN ÂM THANH (z-index: 20)
       ======================================================================== -->
  <nav class="layer-hud" aria-label="Điều khiển thiệp">
    <button id="btnAudio" class="hud-btn" type="button" title="Bật/Tắt nhạc hộp Giáng sinh">
      <svg id="iconAudioOff" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M11 5L6 9H2v6h4l5 4V5z" />
        <line x1="23" y1="9" x2="17" y2="15" />
        <line x1="17" y1="9" x2="23" y2="15" />
      </svg>
      <svg id="iconAudioOn" style="display:none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M11 5L6 9H2v6h4l5 4V5z" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
      <span class="hud-label">Nhạc nền</span>
    </button>

    <button id="btnTheme" class="hud-btn" type="button" title="Đổi chủ đề màu sắc">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
      <span class="hud-label">Đổi màu</span>
    </button>

    <button id="btnCustomize" class="hud-btn" type="button" title="Tùy biến nội dung thiệp">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
      <span class="hud-label">Tùy biến</span>
    </button>

    <button id="btnShare" class="hud-btn" type="button" title="Sao chép đường dẫn chia sẻ">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
      <span class="hud-label">Chia sẻ</span>
    </button>
  </nav>

  <!-- ========================================================================
       LỚP 4: MODAL TÙY BIẾN THIỆP & LƯU TRỮ STATELESS URL (z-index: 30)
       ======================================================================== -->
  <div id="customModal" class="layer-modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal-panel">
      <div class="modal-header">
        <h2 id="modalTitle" class="modal-title">Tùy Biến Thiệp Giáng Sinh</h2>
        <button id="btnCloseModal" class="modal-close" type="button" aria-label="Đóng cửa sổ">&times;</button>
      </div>

      <form id="cardForm">
        <div class="form-group">
          <label class="form-label" for="inputRecipient">Tên người nhận</label>
          <input id="inputRecipient" class="form-input" type="text" maxlength="40" placeholder="VD: Minh Anh thân mến" required />
        </div>

        <div class="form-group">
          <label class="form-label" for="inputMessage">Lời chúc Giáng sinh</label>
          <textarea id="inputMessage" class="form-textarea" maxlength="320" placeholder="Nhập lời chúc ấm áp của bạn..." required></textarea>
          <div class="preset-chips">
            <button type="button" class="preset-chip" data-preset="warm">✨ Ấm áp & An lành</button>
            <button type="button" class="preset-chip" data-preset="fun">🎄 Vui vẻ & Trẻ trung</button>
            <button type="button" class="preset-chip" data-preset="formal">🌟 Trang trọng</button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="inputSender">Tên người gửi</label>
          <input id="inputSender" class="form-input" type="text" maxlength="40" placeholder="VD: Gia đình Hoàng Nam" required />
        </div>

        <div class="form-group">
          <label class="form-label">Chọn chủ đề (Theme)</label>
          <div class="theme-grid" id="themeSelector">
            <button type="button" class="theme-option" data-theme-val="midnight-pine">
              <span class="theme-swatch" style="background: linear-gradient(135deg, #133c2e, #d8b25c);"></span>
              <span>Đêm Thông Xanh</span>
            </button>
            <button type="button" class="theme-option" data-theme-val="crimson-classic">
              <span class="theme-swatch" style="background: linear-gradient(135deg, #6e1422, #e5be60);"></span>
              <span>Đỏ Cổ Điển</span>
            </button>
            <button type="button" class="theme-option" data-theme-val="frosted-gold">
              <span class="theme-swatch" style="background: linear-gradient(135deg, #15315c, #cbd5e1);"></span>
              <span>Băng Giá Hoàng Kim</span>
            </button>
          </div>
        </div>

        <button type="submit" class="btn-primary">Lưu & Tạo Đường Dẫn Thiệp</button>
      </form>
    </div>
  </div>

  <!-- Thông báo Toast mượt mà -->
  <div id="toast" class="toast" role="status" aria-live="polite"></div>

  <script>
    /* ==========================================================================
       MODULE 1: StateCodec — Mã hóa & Giải mã Stateless trên URL (UTF-8 + Base64URL)
       ========================================================================== */
    const StateCodec = (() => {
      const DEFAULT_STATE = {
        to: "Bạn thân mến",
        msg: "Chúc bạn một mùa Giáng sinh thật ấm áp, an lành và tràn ngập tiếng cười bên những người thân yêu.\n\nMong mọi điều tốt đẹp nhất sẽ đến với bạn trong năm mới sắp tới!",
        from: "Một người bạn luôn quý mến bạn",
        theme: "midnight-pine"
      };

      const VALID_THEMES = ["midnight-pine", "crimson-classic", "frosted-gold"];

      /** Chuyển đổi JSON object -> chuỗi Base64 URL-safe hỗ trợ đầy đủ tiếng Việt UTF-8 */
      function encode(stateObj) {
        try {
          const jsonStr = JSON.stringify(stateObj);
          const bytes = new TextEncoder().encode(jsonStr);
          let binary = "";
          for (let i = 0; i < bytes.length; i++) {
            binary += String.fromCharCode(bytes[i]);
          }
          return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
        } catch (err) {
          console.error("StateCodec.encode error:", err);
          return "";
        }
      }

      /** Giải mã chuỗi Base64 URL-safe -> JSON object có kiểm tra hợp lệ và fallback */
      function decode(encodedStr) {
        try {
          if (!encodedStr) return { ...DEFAULT_STATE };
          let base64 = encodedStr.replace(/-/g, "+").replace(/_/g, "/");
          while (base64.length % 4) base64 += "=";
          const binary = atob(base64);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
          }
          const jsonStr = new TextDecoder().decode(bytes);
          const parsed = JSON.parse(jsonStr);

          return {
            to: typeof parsed.to === "string" && parsed.to.trim() ? parsed.to.trim().slice(0, 40) : DEFAULT_STATE.to,
            msg: typeof parsed.msg === "string" && parsed.msg.trim() ? parsed.msg.trim().slice(0, 320) : DEFAULT_STATE.msg,
            from: typeof parsed.from === "string" && parsed.from.trim() ? parsed.from.trim().slice(0, 40) : DEFAULT_STATE.from,
            theme: VALID_THEMES.includes(parsed.theme) ? parsed.theme : DEFAULT_STATE.theme
          };
        } catch (err) {
          console.warn("StateCodec.decode fallback to default:", err);
          return { ...DEFAULT_STATE };
        }
      }

      /** Đọc dữ liệu từ URL hash (#card=...) hoặc query (?card=...) */
      function loadFromURL() {
        const hash = window.location.hash || "";
        const hashMatch = hash.match(/card=([^&]+)/);
        if (hashMatch && hashMatch[1]) {
          return decode(hashMatch[1]);
        }
        const params = new URLSearchParams(window.location.search);
        const queryCard = params.get("card");
        if (queryCard) {
          return decode(queryCard);
        }
        return { ...DEFAULT_STATE };
      }

      /** Ghi dữ liệu vào URL hash mà không làm tải lại trang */
      function saveToURL(stateObj) {
        const encoded = encode(stateObj);
        if (encoded) {
          history.replaceState(null, "", `#card=${encoded}`);
        }
      }

      return { DEFAULT_STATE, VALID_THEMES, encode, decode, loadFromURL, saveToURL };
    })();


    /* ==========================================================================
       MODULE 2: SnowfallEngine — Canvas 2D Tuyết rơi 3 lớp Parallax + Object Pooling
       ========================================================================== */
    const SnowfallEngine = (() => {
      const canvas = document.getElementById("snowCanvas");
      const ctx = canvas.getContext("2d", { alpha: true });

      const SNOW_POOL_SIZE = 135;
      const BOKEH_POOL_SIZE = 16;

      // Khởi tạo sẵn mảng cố định (Object Pooling) để tránh tạo/hủy object mỗi frame
      const snowPool = new Array(SNOW_POOL_SIZE);
      const bokehPool = new Array(BOKEH_POOL_SIZE);

      let width = window.innerWidth;
      let height = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      let time = 0;
      let rafId = null;
      let snowRGB = "255, 250, 240";
      let bokehRGB = "246, 224, 158";

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      /** Đọc màu hạt tuyết và bokeh từ CSS Variables của theme hiện tại */
      function syncThemeColors() {
        const styles = getComputedStyle(document.documentElement);
        snowRGB = styles.getPropertyValue("--snow-color").trim() || "255, 250, 240";
        bokehRGB = styles.getPropertyValue("--bokeh-color").trim() || "246, 224, 158";
      }

      /** Đặt lại thuộc tính cho 1 bông tuyết trong pool (tái sử dụng bộ nhớ) */
      function resetFlake(flake, randomY = false) {
        // 3 lớp chiều sâu: 0 (xa), 1 (trung), 2 (gần)
        const depth = Math.floor(Math.random() * 3);
        flake.depth = depth;
        flake.x = Math.random() * width;
        flake.y = randomY ? Math.random() * height : -12;
        flake.radius = depth === 0 ? 1.1 + Math.random() * 1.1 : depth === 1 ? 2.1 + Math.random() * 1.4 : 3.4 + Math.random() * 1.8;
        flake.speedY = depth === 0 ? 0.35 + Math.random() * 0.35 : depth === 1 ? 0.75 + Math.random() * 0.55 : 1.3 + Math.random() * 0.75;
        flake.alpha = depth === 0 ? 0.28 + Math.random() * 0.25 : depth === 1 ? 0.5 + Math.random() * 0.3 : 0.72 + Math.random() * 0.25;
        flake.phase = Math.random() * Math.PI * 2;
        flake.swayAmp = 0.25 + depth * 0.32;
      }

      /** Đặt lại thuộc tính cho 1 đốm sáng bokeh */
      function resetBokeh(b) {
        b.x = Math.random() * width;
        b.y = Math.random() * height;
        b.radius = 24 + Math.random() * 54;
        b.baseAlpha = 0.035 + Math.random() * 0.055;
        b.phase = Math.random() * Math.PI * 2;
        b.speed = 0.008 + Math.random() * 0.012;
      }

      function initPools() {
        for (let i = 0; i < SNOW_POOL_SIZE; i++) {
          snowPool[i] = { x: 0, y: 0, radius: 1, speedY: 1, alpha: 0.5, depth: 0, phase: 0, swayAmp: 0.3 };
          resetFlake(snowPool[i], true);
        }
        for (let i = 0; i < BOKEH_POOL_SIZE; i++) {
          bokehPool[i] = { x: 0, y: 0, radius: 30, baseAlpha: 0.05, phase: 0, speed: 0.01 };
          resetBokeh(bokehPool[i]);
        }
      }

      function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (prefersReducedMotion) renderStaticFrame();
      }

      function renderStaticFrame() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < BOKEH_POOL_SIZE; i++) {
          const b = bokehPool[i];
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${bokehRGB}, ${b.baseAlpha})`;
          ctx.fill();
        }
        for (let i = 0; i < SNOW_POOL_SIZE; i++) {
          const f = snowPool[i];
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${snowRGB}, ${f.alpha})`;
          ctx.fill();
        }
      }

      function tick() {
        time += 0.014;
        ctx.clearRect(0, 0, width, height);

        // Vẽ ánh sáng bokeh lấp lánh
        for (let i = 0; i < BOKEH_POOL_SIZE; i++) {
          const b = bokehPool[i];
          const pulse = 0.55 + 0.45 * Math.sin(time * 2.2 + b.phase);
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${bokehRGB}, ${(b.baseAlpha * pulse).toFixed(4)})`;
          ctx.fill();
        }

        // Lực gió hình sin toàn cục
        const globalWind = Math.sin(time * 0.45) * 0.65;

        // Cập nhật và vẽ tuyết rơi từ Object Pool
        for (let i = 0; i < SNOW_POOL_SIZE; i++) {
          const f = snowPool[i];
          f.y += f.speedY;
          f.x += globalWind * (0.4 + f.depth * 0.35) + Math.sin(time + f.phase) * f.swayAmp;

          // Tái sử dụng đối tượng khi rơi khỏi màn hình
          if (f.y > height + 14) {
            resetFlake(f, false);
          } else if (f.x > width + 14) {
            f.x = -10;
          } else if (f.x < -14) {
            f.x = width + 10;
          }

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${snowRGB}, ${f.alpha})`;
          ctx.fill();
        }

        rafId = requestAnimationFrame(tick);
      }

      function start() {
        syncThemeColors();
        initPools();
        resize();
        window.addEventListener("resize", resize);
        if (prefersReducedMotion) {
          renderStaticFrame();
        } else {
          tick();
        }
      }

      return { start, syncThemeColors };
    })();


    /* ==========================================================================
       MODULE 3: MusicBoxAudio — Tổng hợp hộp nhạc Giáng sinh bằng Web Audio API
       ========================================================================== */
    const MusicBoxAudio = (() => {
      let audioCtx = null;
      let isPlaying = false;
      let timerId = null;
      let noteIndex = 0;

      // Bảng tần số các nốt nhạc (Hz) cho giai điệu "We Wish You a Merry Christmas"
      const N = {
        C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99,
        G5: 783.99, A5: 880.00, B5: 987.77, C6: 1046.50, D6: 1174.66,
        G4: 392.00, A4: 440.00, B4: 493.88
      };

      // Giai điệu [tần số, thời lượng (beats)]
      const MELODY = [
        [N.D5, 1], [N.G5, 1], [N.G5, 0.5], [N.A5, 0.5], [N.G5, 0.5], [N.Fs5, 0.5],
        [N.E5, 1], [N.E5, 1], [N.E5, 1],
        [N.A5, 1], [N.A5, 0.5], [N.B5, 0.5], [N.A5, 0.5], [N.G5, 0.5],
        [N.Fs5, 1], [N.D5, 1], [N.D5, 1],
        [N.B5, 1], [N.B5, 0.5], [N.C6, 0.5], [N.B5, 0.5], [N.A5, 0.5],
        [N.G5, 1], [N.E5, 1], [N.D5, 0.5], [N.D5, 0.5],
        [N.E5, 1], [N.A5, 1], [N.Fs5, 1], [N.G5, 2], [0, 1]
      ];

      const BEAT_MS = 430; // Nhịp độ hộp nhạc nhẹ nhàng, ấm áp

      function ensureContext() {
        if (!audioCtx) {
          const AudioContextClass = window.AudioContext || window.webkitAudioContext;
          audioCtx = new AudioContextClass();
        }
        if (audioCtx.state === "suspended") {
          audioCtx.resume();
        }
      }

      /** Phát 1 nốt âm sắc hộp nhạc (Celesta / Music Box) */
      function playNote(freq, durationSec) {
        if (!audioCtx || freq <= 0) return;
        const now = audioCtx.currentTime;

        const masterGain = audioCtx.createGain();
        masterGain.gain.setValueAtTime(0.0001, now);
        masterGain.gain.linearRampToValueAtTime(0.14, now + 0.015);
        masterGain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec + 0.85);
        masterGain.connect(audioCtx.destination);

        // Sóng chính (Sine ấm áp)
        const osc1 = audioCtx.createOscillator();
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(freq, now);
        osc1.connect(masterGain);

        // Họa âm bậc 2 (Triangle nhẹ tạo độ ngân trong trẻo như hộp nhạc)
        const osc2 = audioCtx.createOscillator();
        const harmonicGain = audioCtx.createGain();
        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(freq * 2, now);
        harmonicGain.gain.setValueAtTime(0.22, now);
        osc2.connect(harmonicGain);
        harmonicGain.connect(masterGain);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + durationSec + 0.9);
        osc2.stop(now + durationSec + 0.9);
      }

      function scheduleNext() {
        if (!isPlaying) return;
        const [freq, beats] = MELODY[noteIndex];
        playNote(freq, (beats * BEAT_MS) / 1000);
        noteIndex = (noteIndex + 1) % MELODY.length;
        timerId = setTimeout(scheduleNext, beats * BEAT_MS);
      }

      function start() {
        if (isPlaying) return;
        try {
          ensureContext();
          isPlaying = true;
          scheduleNext();
        } catch (err) {
          console.warn("Web Audio API error:", err);
        }
      }

      function stop() {
        isPlaying = false;
        if (timerId) {
          clearTimeout(timerId);
          timerId = null;
        }
      }

      function toggle() {
        if (isPlaying) {
          stop();
        } else {
          start();
        }
        return isPlaying;
      }

      return { start, stop, toggle, getIsPlaying: () => isPlaying };
    })();


    /* ==========================================================================
       MODULE 4: CardController — Điều phối giao diện 3D, Theme, Modal & Chia sẻ
       ========================================================================== */
    const CardController = (() => {
      const THEME_NAMES = {
        "midnight-pine": "Đêm Thông Xanh",
        "crimson-classic": "Đỏ Cổ Điển",
        "frosted-gold": "Băng Giá Hoàng Kim"
      };

      const WISH_PRESETS = {
        warm: "Chúc bạn một mùa Giáng sinh thật ấm áp, an lành và tràn ngập tiếng cười bên những người thân yêu.\n\nMong mọi điều tốt đẹp nhất sẽ đến với bạn trong năm mới sắp tới!",
        fun: "Giáng sinh vui vẻ nhé! Chúc bạn nhận được thật nhiều quà, ăn ngon không lo tăng cân, ví luôn đầy ắp và lúc nào cũng rạng rỡ yêu đời!",
        formal: "Kính chúc Quý vị và gia đình một mùa Giáng sinh an khang, hạnh phúc và một năm mới nhiều sức khỏe, thành công và thịnh vượng."
      };

      // DOM Elements
      const envelopeScene = document.getElementById("envelopeScene");
      const cardWrapper = document.getElementById("cardWrapper");
      const cardActions = document.getElementById("cardActions");
      const btnFlipCard = document.getElementById("btnFlipCard");
      const btnFlipText = document.getElementById("btnFlipText");
      const btnCloseEnvelope = document.getElementById("btnCloseEnvelope");

      const displayRecipient = document.getElementById("displayRecipient");
      const displayMessage = document.getElementById("displayMessage");
      const displaySender = document.getElementById("displaySender");

      const btnAudio = document.getElementById("btnAudio");
      const iconAudioOff = document.getElementById("iconAudioOff");
      const iconAudioOn = document.getElementById("iconAudioOn");
      const btnTheme = document.getElementById("btnTheme");
      const btnCustomize = document.getElementById("btnCustomize");
      const btnShare = document.getElementById("btnShare");

      const customModal = document.getElementById("customModal");
      const btnCloseModal = document.getElementById("btnCloseModal");
      const cardForm = document.getElementById("cardForm");
      const inputRecipient = document.getElementById("inputRecipient");
      const inputMessage = document.getElementById("inputMessage");
      const inputSender = document.getElementById("inputSender");
      const themeSelector = document.getElementById("themeSelector");
      const toastEl = document.getElementById("toast");

      // Trạng thái ứng dụng
      let currentState = StateCodec.loadFromURL();
      let isEnvelopeOpen = false;
      let isCardFlipped = false;
      let hasUserTriggeredAudio = false;
      let selectedModalTheme = currentState.theme;
      let toastTimer = null;

      /** Hiển thị thông báo Toast mượt mà */
      function showToast(message) {
        toastEl.textContent = message;
        toastEl.classList.add("is-visible");
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toastEl.classList.remove("is-visible");
        }, 2600);
      }

      /** Cập nhật trạng thái nút âm thanh trên HUD */
      function updateAudioUI(playing) {
        btnAudio.classList.toggle("is-active", playing);
        iconAudioOn.style.display = playing ? "block" : "none";
        iconAudioOff.style.display = playing ? "none" : "block";
      }

      /** Áp dụng Theme và đồng bộ màu cho Canvas tuyết rơi */
      function applyTheme(themeKey) {
        document.documentElement.setAttribute("data-theme", themeKey);
        currentState.theme = themeKey;
        SnowfallEngine.syncThemeColors();
      }

      /** Render nội dung lời chúc lên tấm thiệp */
      function renderCardContent() {
        displayRecipient.textContent = `Gửi ${currentState.to},`;
        displayMessage.textContent = currentState.msg;
        displaySender.textContent = currentState.from;
        applyTheme(currentState.theme);
      }

      /** Mở phong bì & kích hoạt nhạc hộp ở cú click đầu tiên (tuân thủ Autoplay Policy) */
      function openEnvelope() {
        if (isEnvelopeOpen) return;
        isEnvelopeOpen = true;
        envelopeScene.classList.add("is-open");
        cardActions.classList.add("is-visible");

        if (!hasUserTriggeredAudio) {
          hasUserTriggeredAudio = true;
          MusicBoxAudio.start();
          updateAudioUI(MusicBoxAudio.getIsPlaying());
        }
      }

      /** Đóng phong bì */
      function closeEnvelope() {
        isCardFlipped = false;
        cardWrapper.classList.remove("is-flipped");
        btnFlipText.textContent = "Xem lời chúc";

        isEnvelopeOpen = false;
        envelopeScene.classList.remove("is-open");
        cardActions.classList.remove("is-visible");
      }

      /** Lật mặt thiệp 3D */
      function toggleFlip() {
        if (!isEnvelopeOpen) return;
        isCardFlipped = !isCardFlipped;
        cardWrapper.classList.toggle("is-flipped", isCardFlipped);
        btnFlipText.textContent = isCardFlipped ? "Xem mặt trước" : "Xem lời chúc";
      }

      /** Mở Modal tùy biến */
      function openModal() {
        inputRecipient.value = currentState.to;
        inputMessage.value = currentState.msg;
        inputSender.value = currentState.from;
        selectedModalTheme = currentState.theme;
        syncModalThemeButtons();
        customModal.classList.add("is-open");
      }

      function closeModal() {
        customModal.classList.remove("is-open");
      }

      function syncModalThemeButtons() {
        const buttons = themeSelector.querySelectorAll(".theme-option");
        buttons.forEach((btn) => {
          btn.classList.toggle("is-selected", btn.dataset.themeVal === selectedModalTheme);
        });
      }

      /** Sao chép đường dẫn chứa dữ liệu thiệp (hỗ trợ tốt trong cả iframe) */
      function shareCardLink() {
        StateCodec.saveToURL(currentState);
        const urlToCopy = window.location.href;

        const tempInput = document.createElement("textarea");
        tempInput.value = urlToCopy;
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();

        try {
          document.execCommand("copy");
          showToast("✨ Đã sao chép đường dẫn thiệp để chia sẻ!");
        } catch (err) {
          showToast("Không thể tự động sao chép, bạn hãy copy trên thanh địa chỉ nhé!");
        } finally {
          document.body.removeChild(tempInput);
        }
      }

      /** Gắn các sự kiện tương tác */
      function bindEvents() {
        // Mở phong bì khi nhấn hoặc nhấn Enter/Space
        envelopeScene.addEventListener("click", (e) => {
          if (!isEnvelopeOpen) {
            openEnvelope();
          } else if (e.target.closest("#cardWrapper")) {
            toggleFlip();
          }
        });

        envelopeScene.addEventListener("keydown", (e) => {
          if ((e.key === "Enter" || e.key === " ") && !isEnvelopeOpen) {
            e.preventDefault();
            openEnvelope();
          }
        });

        btnFlipCard.addEventListener("click", toggleFlip);
        btnCloseEnvelope.addEventListener("click", closeEnvelope);

        // HUD: Bật/Tắt nhạc
        btnAudio.addEventListener("click", () => {
          hasUserTriggeredAudio = true;
          const playing = MusicBoxAudio.toggle();
          updateAudioUI(playing);
          showToast(playing ? "🎵 Đang phát giai điệu hộp nhạc" : "🔇 Đã tắt nhạc nền");
        });

        // HUD: Chuyển đổi nhanh 3 Theme
        btnTheme.addEventListener("click", () => {
          const themes = StateCodec.VALID_THEMES;
          const nextIdx = (themes.indexOf(currentState.theme) + 1) % themes.length;
          const nextTheme = themes[nextIdx];
          applyTheme(nextTheme);
          StateCodec.saveToURL(currentState);
          showToast(`🎨 Chủ đề: ${THEME_NAMES[nextTheme]}`);
        });

        // HUD: Mở Modal tùy biến & Chia sẻ
        btnCustomize.addEventListener("click", openModal);
        btnShare.addEventListener("click", shareCardLink);

        // Modal controls
        btnCloseModal.addEventListener("click", closeModal);
        customModal.addEventListener("click", (e) => {
          if (e.target === customModal) closeModal();
        });

        // Gợi ý lời chúc nhanh
        document.querySelectorAll(".preset-chip").forEach((chip) => {
          chip.addEventListener("click", () => {
            const key = chip.dataset.preset;
            if (WISH_PRESETS[key]) {
              inputMessage.value = WISH_PRESETS[key];
            }
          });
        });

        // Chọn theme trong Modal
        themeSelector.addEventListener("click", (e) => {
          const btn = e.target.closest(".theme-option");
          if (!btn) return;
          selectedModalTheme = btn.dataset.themeVal;
          syncModalThemeButtons();
        });

        // Lưu form -> Mã hóa vào URL & cập nhật thiệp
        cardForm.addEventListener("submit", (e) => {
          e.preventDefault();
          currentState = {
            to: inputRecipient.value.trim() || StateCodec.DEFAULT_STATE.to,
            msg: inputMessage.value.trim() || StateCodec.DEFAULT_STATE.msg,
            from: inputSender.value.trim() || StateCodec.DEFAULT_STATE.from,
            theme: selectedModalTheme
          };
          renderCardContent();
          StateCodec.saveToURL(currentState);
          closeModal();

          if (!isEnvelopeOpen) {
            openEnvelope();
          }
          showToast("✅ Đã lưu nội dung thiệp vào đường dẫn!");
        });
      }

      function init() {
        renderCardContent();
        bindEvents();
      }

      return { init };
    })();

    // Khởi chạy ứng dụng sau khi trang tải hoàn tất
    window.onload = function () {
      SnowfallEngine.start();
      CardController.init();
    };
  </script>
</body>
</html>