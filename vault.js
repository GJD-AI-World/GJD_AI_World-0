/**
 * Vault Opening & Cyber Heist Intro - GJD_AI_World Portfolio
 * Features:
 * - AI Generated Machine Language raining top-to-bottom repeatedly on canvas
 * - Fast 6-second automatic opening sequence
 * - High-tech HUD countdown [6.00s -> 0.00s] & animated progress bar
 * - Revolving combination dial, biometric status, and parting vault doors
 */

(function () {
  'use strict';

  let animationFrameId = null;
  let countdownTimer = null;
  let isUnlocked = false;

  // ========================================================
  // 1. AI MACHINE LANGUAGE DIGITAL STREAM (TOP TO BOTTOM)
  // ========================================================
  function initMatrixRain() {
    const canvas = document.getElementById('vault-matrix-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    // AI, Machine Language, Hex, and Binary Tokens
    const tokens = [
      '01', '10', '0x7F', '0xFF', '0x1A', '0x4D', 'W_out', 'ReLU', 'θ_grad',
      'λ=0.001', 'TENSOR', 'NEURAL_NODE', 'Q_KEY', 'EMBED', 'GJD', 'AI_WORLD',
      '010101', '110011', 'BYTE', '0x91', '0x25', '0x2026', 'DECODE', 'SYNAPSE'
    ];

    const fontSize = 14;
    const columns = Math.floor(width / (fontSize * 1.6));
    const drops = [];

    // Initialize drops with staggered negative starting positions for organic flow
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.floor(Math.random() * -50);
    }

    function drawStream() {
      // Semi-transparent fade creates trailing laser effect
      ctx.fillStyle = 'rgba(2, 6, 13, 0.16)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px "DM Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = tokens[Math.floor(Math.random() * tokens.length)];
        const x = i * (fontSize * 1.6);
        const y = drops[i] * fontSize;

        // Head of drop is bright cyan / white, tail is matrix green/cyan
        ctx.fillStyle = drops[i] % 3 === 0 ? '#ffffff' : (i % 2 === 0 ? '#49d6e8' : '#80e5a9');
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#49d6e8';

        ctx.fillText(text, x, y);

        // Reset drop to top once it falls past screen bottom
        if (y > height && Math.random() > 0.96) {
          drops[i] = 0;
        }

        drops[i]++;
      }

      ctx.shadowBlur = 0;

      if (!isUnlocked || document.getElementById('vault-screen').classList.contains('vault-doors-opening')) {
        animationFrameId = requestAnimationFrame(drawStream);
      }
    }

    drawStream();
  }

  // ========================================================
  // 2. FAST 6-SECOND HIGH-TECH OPENING SEQUENCE
  // ========================================================
  const terminalMessages = [
    { time: 0.0, msg: "> [0.0s] AI MACHINE LANGUAGE STREAM INITIATED..." },
    { time: 1.2, msg: "> [1.2s] DECRYPTING NEURAL CIPHER: GJD_AI_WORLD [0x7F4B]" },
    { time: 2.4, msg: "> [2.4s] ENGAGING ROTARY WHEEL DIAL: [ 91 · 25 · 2026 ]" },
    { time: 3.8, msg: "> [3.8s] RETRACTING HYDRAULIC LOCKING BOLTS..." },
    { time: 5.0, msg: "> [5.0s] VERIFICATION SUCCESSFUL. ACCESS AUTHORIZED!" },
    { time: 5.7, msg: "> [5.7s] VAULT DOORS OPENING... ENTERING PORTFOLIO." }
  ];

  function runVaultOpening() {
    const vaultScreen = document.getElementById('vault-screen');
    const termBody = document.getElementById('vault-terminal-body');
    const dial = document.getElementById('vault-wheel-dial');
    const timerDisplay = document.getElementById('vault-timer-display');
    const progressBar = document.getElementById('vault-progress-fill');
    const statusLed = document.getElementById('vault-status-led');
    const statusText = document.getElementById('vault-status-text');
    const bypassBtn = document.getElementById('vault-bypass-btn');

    if (!vaultScreen) return;

    isUnlocked = false;
    initMatrixRain();

    const totalDuration = 6.0; // exactly 6.0 seconds
    const startTime = performance.now();

    let postedMessages = 0;

    function updateTick() {
      const elapsed = (performance.now() - startTime) / 1000;
      const remaining = Math.max(0, totalDuration - elapsed);
      const progress = Math.min(100, (elapsed / totalDuration) * 100);

      // Update timer HUD
      if (timerDisplay) {
        timerDisplay.textContent = `${remaining.toFixed(2)}s`;
      }
      if (progressBar) {
        progressBar.style.width = `${progress.toFixed(1)}%`;
      }

      // Rotate dial smoothly as time progresses
      if (dial) {
        const rotation = (elapsed / totalDuration) * 720;
        dial.style.transform = `rotate(${rotation.toFixed(1)}deg)`;
      }

      // Post messages on schedule
      if (postedMessages < terminalMessages.length && elapsed >= terminalMessages[postedMessages].time) {
        if (termBody) {
          const line = document.createElement('div');
          line.className = 'vault-code-line';
          line.textContent = terminalMessages[postedMessages].msg;
          termBody.appendChild(line);
          termBody.scrollTop = termBody.scrollHeight;
        }
        postedMessages++;
      }

      // At 5.0s: Turn LED green and change status
      if (elapsed >= 5.0 && statusLed && !statusLed.classList.contains('unlocked')) {
        statusLed.classList.remove('locked');
        statusLed.classList.add('unlocked');
        if (statusText) {
          statusText.textContent = "ACCESS GRANTED // WELCOME GJD_AI_WORLD";
          statusText.style.color = "#80e5a9";
        }
        if (dial) dial.classList.add('dial-unlocked');
      }

      // At 6.0s: Open doors
      if (elapsed >= totalDuration) {
        triggerUnlockDoors(false);
      } else if (!isUnlocked) {
        requestAnimationFrame(updateTick);
      }
    }

    requestAnimationFrame(updateTick);

    // Bypass button for instant entry
    if (bypassBtn) {
      bypassBtn.onclick = () => {
        triggerUnlockDoors(true);
      };
    }

    function triggerUnlockDoors(instant = false) {
      if (isUnlocked) return;
      isUnlocked = true;

      if (statusLed) {
        statusLed.classList.remove('locked');
        statusLed.classList.add('unlocked');
      }
      if (statusText) {
        statusText.textContent = "ACCESS GRANTED // VAULT OPEN";
        statusText.style.color = "#80e5a9";
      }

      if (instant) {
        vaultScreen.classList.add('vault-doors-opening', 'vault-hidden');
        document.body.classList.remove('vault-locked-mode');
        cancelAnimationFrame(animationFrameId);
        showProfileCoverIntro();
      } else {
        vaultScreen.classList.add('vault-doors-opening');
        setTimeout(() => {
          vaultScreen.classList.add('vault-hidden');
          document.body.classList.remove('vault-locked-mode');
          cancelAnimationFrame(animationFrameId);
          showProfileCoverIntro();
        }, 900);
      }
    }

    function showProfileCoverIntro() {
      document.body.classList.add('profile-cover-intro');
      window.setTimeout(() => {
        document.body.classList.remove('profile-cover-intro');
        document.body.classList.add('profile-cover-effects-ready');
      }, 6000);
    }
  }

  // Global replay function
  window.replayVaultIntro = function () {
    const vaultScreen = document.getElementById('vault-screen');
    const termBody = document.getElementById('vault-terminal-body');
    if (!vaultScreen) return;
    vaultScreen.classList.remove('vault-doors-opening', 'vault-hidden');
    document.body.classList.add('vault-locked-mode');
    if (termBody) termBody.innerHTML = '';
    runVaultOpening();
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('vault-locked-mode');
    runVaultOpening();
  });
})();
