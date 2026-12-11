/**
 * Crafted Devfolio — Interactive Client Bundle
 * Handles: Live GitHub Heatmap, Visitor Counter, Command Palette,
 * Profile Markdown Copy, Toast Notifications, Last.fm scrobbler, and Keyboard Navigation.
 */
(function () {
  'use strict';

  // 1. Toast Notification Helper
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');

  window.showToast = function (msg) {
    if (!toast) return;
    if (toastMsg) toastMsg.textContent = msg;
    toast.classList.remove('translate-y-20', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
    clearTimeout(window._toastTimeout);
    window._toastTimeout = setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-20', 'opacity-0');
    }, 2600);
  };

  // 2. Profile Markdown Copy Button
  const copyBtn = document.getElementById('copyMdBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const md = `# Anirudh Sahu (aspartic)\nECE Undergrad @ NIT Silchar ('29) | ML & Modern Full-Stack Dev\nExecutive Member @ ML Club NITS | Junior Cloud Specialist @ GDG NITS\nGitHub: https://github.com/aspartic-gthb\nEmail: aspartic.connect@gmail.com`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(md).then(() => {
          showToast('Copied profile .md to clipboard!');
        }).catch(() => {
          showToast('Ready to connect: aspartic.connect@gmail.com');
        });
      } else {
        showToast('Ready to connect: aspartic.connect@gmail.com');
      }
    });
  }

  // 3. GitHub Contributions Heatmap
  const cellsContainer = document.getElementById('heatCells');
  if (cellsContainer) {
    const WEEKS = 53;
    const githubUser = (typeof CONFIG !== 'undefined' && CONFIG.IDENTITY && CONFIG.IDENTITY.GITHUB_USERNAME)
      ? CONFIG.IDENTITY.GITHUB_USERNAME
      : "aspartic-gthb";

    const colorLevels = ['#e0ebe4', '#8ae1af', '#45bf82', '#00925a', '#005d36'];

    function renderHeatmap(weeksArray) {
      const today = new Date();
      const startOffset = today.getDay();
      const startDate = new Date(today);
      startDate.setDate(today.getDate() - (52 * 7 + startOffset));

      function formatDateString(dateStr) {
        if (!dateStr) return '';
        const parts = dateStr.split('-');
        if (parts.length !== 3) return dateStr;
        const date = new Date(parts[0], parts[1] - 1, parts[2]);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      }

      function formatDateObj(dateObj) {
        return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      }

      let cellsHtml = '';
      const hasData = weeksArray !== null;

      for (let w = 0; w < WEEKS; w++) {
        for (let d = 0; d < 7; d++) {
          const cellDate = new Date(startDate);
          cellDate.setDate(startDate.getDate() + (w * 7 + d));
          const dateStrFallback = formatDateObj(cellDate);

          let levelVal = 0;
          let countVal = 0;
          let dateStr = dateStrFallback;

          if (hasData && weeksArray[w] && weeksArray[w][d]) {
            levelVal = weeksArray[w][d].level;
            countVal = weeksArray[w][d].count;
            dateStr = formatDateString(weeksArray[w][d].date);
          }

          // Prevent future days
          const cellDateZero = new Date(cellDate.getFullYear(), cellDate.getMonth(), cellDate.getDate());
          const todayZero = new Date(today.getFullYear(), today.getMonth(), today.getDate());
          if (cellDateZero > todayZero) {
            levelVal = 0;
            countVal = 0;
          }

          const bgColor = colorLevels[Math.min(levelVal, 4)] || colorLevels[0];
          cellsHtml += `<div class="heat-cell w-[10px] h-[10px] sm:w-[11px] sm:h-[11px] rounded-[2px]" style="background-color: ${bgColor};" data-count="${countVal}" data-date="${dateStr}"></div>`;
        }
      }
      cellsContainer.innerHTML = cellsHtml;
    }

    // Heatmap Tooltip
    let tooltip = document.querySelector('.heat-tooltip');
    if (!tooltip) {
      tooltip = document.createElement('div');
      tooltip.className = 'heat-tooltip';
      const parentSection = cellsContainer.closest('section') || document.body;
      parentSection.style.position = 'relative';
      parentSection.appendChild(tooltip);
    }

    cellsContainer.addEventListener('mouseover', (e) => {
      const cell = e.target.closest('.heat-cell');
      if (!cell) return;

      const count = cell.getAttribute('data-count');
      const date = cell.getAttribute('data-date');
      if (!date) return;

      const countText = count === '0' ? 'No contributions' : `${count} contribution${count === '1' ? '' : 's'}`;
      tooltip.innerHTML = `<strong>${countText}</strong> on ${date}`;

      const rect = cell.getBoundingClientRect();
      const parentRect = tooltip.parentElement.getBoundingClientRect();

      const left = rect.left - parentRect.left + (rect.width / 2);
      const top = rect.top - parentRect.top;

      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
      tooltip.style.opacity = '1';
      tooltip.style.transform = 'translate(-50%, -100%) translateY(-6px) scale(1)';
    });

    cellsContainer.addEventListener('mouseout', (e) => {
      if (e.target.closest('.heat-cell')) {
        tooltip.style.opacity = '0';
        tooltip.style.transform = 'translate(-50%, -100%) translateY(-4px) scale(0.95)';
      }
    });

    // Fetch from GitHub Contributions API
    fetch(`https://github-contributions-api.jogruber.de/v4/${githubUser}`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(resData => {
        if (resData && Array.isArray(resData.contributions) && resData.contributions.length > 0) {
          const dateMap = {};
          let totalInLastYear = 0;

          const today = new Date();
          const todayZero = new Date(today.getFullYear(), today.getMonth(), today.getDate());
          const oneYearAgoZero = new Date(todayZero);
          oneYearAgoZero.setDate(todayZero.getDate() - 365);

          resData.contributions.forEach(item => {
            if (item && item.date) {
              dateMap[item.date] = item;
              const parts = item.date.split('-').map(Number);
              const itemDate = new Date(parts[0], parts[1] - 1, parts[2]);
              if (itemDate >= oneYearAgoZero && itemDate <= todayZero) {
                totalInLastYear += (item.count || 0);
              }
            }
          });

          const startOffset = today.getDay();
          const startDate = new Date(today);
          startDate.setDate(today.getDate() - (52 * 7 + startOffset));

          const weeks = Array.from({ length: WEEKS }, () => Array(7).fill(null));

          for (let w = 0; w < WEEKS; w++) {
            for (let d = 0; d < 7; d++) {
              const cellDate = new Date(startDate);
              cellDate.setDate(startDate.getDate() + (w * 7 + d));

              const y = cellDate.getFullYear();
              const m = String(cellDate.getMonth() + 1).padStart(2, '0');
              const day = String(cellDate.getDate()).padStart(2, '0');
              const dateStr = `${y}-${m}-${day}`;

              const apiDay = dateMap[dateStr];
              if (apiDay) {
                weeks[w][d] = {
                  level: typeof apiDay.level === 'number' ? apiDay.level : 0,
                  count: apiDay.count || 0,
                  date: dateStr
                };
              } else {
                weeks[w][d] = {
                  level: 0,
                  count: 0,
                  date: dateStr
                };
              }
            }
          }

          // Streak calculation
          let streak = 0;
          const sortedContribs = resData.contributions
            .filter(c => c && c.date)
            .sort((a, b) => a.date.localeCompare(b.date));

          const y = today.getFullYear();
          const m = String(today.getMonth() + 1).padStart(2, '0');
          const dayStr = String(today.getDate()).padStart(2, '0');
          const todayStr = `${y}-${m}-${dayStr}`;

          let idx = sortedContribs.findIndex(c => c.date === todayStr);
          if (idx === -1) {
            idx = sortedContribs.length - 1;
            while (idx >= 0 && sortedContribs[idx].date > todayStr) idx--;
          }

          if (idx >= 0) {
            if (sortedContribs[idx].date === todayStr && sortedContribs[idx].count === 0) {
              idx--;
            }
            while (idx >= 0 && sortedContribs[idx].count > 0) {
              streak++;
              idx--;
            }
          }

          const heatTotalEl = document.getElementById('heatTotal');
          if (heatTotalEl) {
            heatTotalEl.textContent = `${totalInLastYear} contributions in the last 365 days · ${streak} day streak`;
          }

          renderHeatmap(weeks);
        }
      })
      .catch(err => {
        console.warn("Using simulated GitHub contributions map:", err.message);
      });
  }

  // 4. Live Visitor Counter
  const viewCountEl = document.getElementById('viewCount');
  if (viewCountEl) {
    const updateCounter = async () => {
      try {
        const namespace = "aspartic-portfolio";
        const key = "main-visits";
        const hasVisited = sessionStorage.getItem('visited_portfolio_session');
        const endpoint = hasVisited
          ? `https://api.counterapi.dev/v1/${namespace}/${key}`
          : `https://api.counterapi.dev/v1/${namespace}/${key}/up`;

        const response = await fetch(endpoint);
        const data = await response.json();

        if (!hasVisited) {
          sessionStorage.setItem('visited_portfolio_session', 'true');
        }

        if (data && typeof data.count === 'number') {
          const totalViews = data.count;
          let current = Math.max(0, totalViews - 12);
          viewCountEl.textContent = current.toLocaleString();
          const interval = setInterval(() => {
            current++;
            viewCountEl.textContent = current.toLocaleString();
            if (current >= totalViews) clearInterval(interval);
          }, 40);
        }
      } catch (err) {
        // Fallback calculation if counter API is unreachable
        const launchDate = new Date('2026-01-01');
        const now = new Date();
        const diffDays = Math.floor((now - launchDate) / (1000 * 60 * 60 * 24));
        const totalViews = 340 + (diffDays * 4);
        viewCountEl.textContent = totalViews.toLocaleString();
      }
    };
    updateCounter();
  }

  // 5. Last.fm "Now Spinning" Scrobbler
  const lastFmUser = typeof CONFIG !== 'undefined' ? CONFIG.LASTFM_USER : "asparticlistens";
  const lastFmKey = typeof CONFIG !== 'undefined' ? CONFIG.LASTFM_API_KEY : "";
  const spinningEl = document.getElementById('spinningTrack');

  if (lastFmUser && lastFmKey && spinningEl) {
    const updateNowPlaying = async () => {
      try {
        const res = await fetch(`https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${lastFmUser}&api_key=${lastFmKey}&format=json&limit=1`);
        const data = await res.json();
        if (data && data.recenttracks && data.recenttracks.track && data.recenttracks.track[0]) {
          const track = data.recenttracks.track[0];
          spinningEl.textContent = `${track.name} by ${track.artist['#text']}`;
        }
      } catch (err) {
        // Keeps default spinning track
      }
    };
    updateNowPlaying();
    setInterval(updateNowPlaying, 35000);
  }

  // 6. Command Palette (Ctrl+K)
  const palette = document.getElementById('commandPalette');
  const cmInput = document.getElementById('cmInput');
  const cmList = document.getElementById('cmList');
  let activeIndex = 0;
  let visibleItems = [];

  const defaultCommands = [
    { title: "Home", desc: "Return to profile overview & bio", action: "url:./", icon: "home" },
    { title: "Projects", desc: "Browse all pinned & featured projects", action: "url:projects.html", icon: "terminal" },
    { title: "Research", desc: "Academic ML & DS curated papers", action: "url:research.html", icon: "menu_book" },
    { title: "Blogs", desc: "Technical articles, thoughts & deep-dives", action: "url:blogs.html", icon: "edit_note" },
    { title: "FIFA Pulse", desc: "Live match voting platform & SSE telemetry", action: "url:https://fifa-pulse.onrender.com/", icon: "sports_soccer" },
    { title: "MLC_merch", desc: "SvelteKit Swiss-minimalist campus store", action: "url:https://mlc-merch.vercel.app/", icon: "storefront" },
    { title: "FindInCampus", desc: "MERN + Gemini AI lost and found tracker", action: "url:https://find-in-campus.vercel.app/", icon: "search_insights" },
    { title: "Vyapar Setu", desc: "AI-powered SMB Hindi/Hinglish Telegram bot", action: "url:https://vyapar-setu.onrender.com/dashboard", icon: "send" },
    { title: "Resourcely", desc: "React Native mobile app with Firebase", action: "url:https://github.com/aspartic-gthb/Resourcely_Android_App", icon: "phone_iphone" },
    { title: "Obstacle Avoiding Robot", desc: "Autonomous Arduino robot with ultrasonic sensors", action: "url:https://github.com/aspartic-gthb/obstacle-avoiding-robot", icon: "precision_manufacturing" },
    { title: "Copy Profile Markdown", desc: "Copy profile summary to clipboard", action: "copy-profile", icon: "content_copy" },
    { title: "GitHub Profile", desc: "@aspartic-gthb on GitHub", action: "url:https://github.com/aspartic-gthb", icon: "code" },
    { title: "X / Twitter", desc: "@Aspartic2314 on X", action: "url:https://x.com/Aspartic2314", icon: "alternate_email" },
    { title: "Email Me", desc: "aspartic.connect@gmail.com", action: "url:mailto:aspartic.connect@gmail.com", icon: "mail" }
  ];

  window.openPalette = function () {
    if (!palette) return;
    palette.style.display = 'flex';
    if (cmInput) {
      cmInput.value = '';
      cmInput.focus();
    }
    renderCommands(defaultCommands);
  };

  window.closePalette = function () {
    if (!palette) return;
    palette.style.display = 'none';
  };

  function renderCommands(items) {
    if (!cmList) return;
    visibleItems = items;
    activeIndex = 0;
    if (items.length === 0) {
      cmList.innerHTML = '<div class="p-4 text-center text-xs text-on-surface-variant font-code-base opacity-60">No matching commands found.</div>';
      return;
    }
    cmList.innerHTML = items.map((item, idx) => `
      <div class="cm-item ${idx === 0 ? 'active' : ''}" data-index="${idx}">
        <span class="material-symbols-outlined text-[18px] text-terracotta-accent">${item.icon || 'terminal'}</span>
        <div class="flex flex-col">
          <span class="font-semibold text-on-surface">${item.title}</span>
          <span class="text-[11px] opacity-70">${item.desc}</span>
        </div>
        <kbd class="ml-auto font-code-base text-[10px]">↵</kbd>
      </div>
    `).join('');

    cmList.querySelectorAll('.cm-item').forEach(el => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.getAttribute('data-index'), 10);
        executeCommand(visibleItems[idx]);
      });
    });
  }

  function executeCommand(cmd) {
    if (!cmd) return;
    closePalette();
    if (cmd.action === 'copy-profile') {
      const copyButton = document.getElementById('copyMdBtn');
      if (copyButton) copyButton.click();
    } else if (cmd.action.startsWith('url:')) {
      const targetUrl = cmd.action.replace('url:', '');
      if (targetUrl.startsWith('http') || targetUrl.startsWith('mailto:')) {
        window.open(targetUrl, '_blank', 'noopener');
      } else {
        window.location.href = targetUrl;
      }
    }
  }

  if (cmInput) {
    cmInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      if (!query) {
        renderCommands(defaultCommands);
        return;
      }
      const filtered = defaultCommands.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query)
      );
      renderCommands(filtered);
    });

    cmInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % visibleItems.length;
        updateActiveItem();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = (activeIndex - 1 + visibleItems.length) % visibleItems.length;
        updateActiveItem();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (visibleItems[activeIndex]) {
          executeCommand(visibleItems[activeIndex]);
        }
      } else if (e.key === 'Escape') {
        closePalette();
      }
    });
  }

  function updateActiveItem() {
    if (!cmList) return;
    const items = cmList.querySelectorAll('.cm-item');
    items.forEach((item, idx) => {
      if (idx === activeIndex) {
        item.classList.add('active');
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('active');
      }
    });
  }

  if (palette) {
    palette.addEventListener('click', (e) => {
      if (e.target === palette) closePalette();
    });
  }

  // 7. Global Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    // Check if user is typing in an input
    const isTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);

    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      if (palette && palette.style.display === 'flex') {
        closePalette();
      } else {
        openPalette();
      }
      return;
    }

    if (e.key === 'Escape') {
      closePalette();
      return;
    }

    if (!isTyping) {
      const key = e.key.toLowerCase();
      if (key === 'h') {
        window.location.href = './';
      } else if (key === 'p') {
        const projSec = document.getElementById('projects');
        if (projSec) {
          projSec.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.location.href = 'projects.html';
        }
      } else if (key === 'r') {
        window.location.href = 'research.html';
      } else if (key === 'b') {
        const aboutSec = document.getElementById('about');
        if (aboutSec) {
          aboutSec.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.location.href = 'blogs.html';
        }
      } else if (key === 'e') {
        const expSec = document.getElementById('experience');
        if (expSec) expSec.scrollIntoView({ behavior: 'smooth' });
      } else if (key === 't') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  });

  // 8. Projects Page Filter Buttons (if present on projects.html)
  const filterBtns = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('[data-category]');

  if (filterBtns.length > 0 && projectCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('bg-terracotta-accent', 'text-paper-cream');
          b.classList.add('bg-surface-container-high', 'text-on-surface-variant');
        });
        btn.classList.remove('bg-surface-container-high', 'text-on-surface-variant');
        btn.classList.add('bg-terracotta-accent', 'text-paper-cream');

        const filter = btn.getAttribute('data-filter');
        projectCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category.includes(filter)) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 9. Tactile Cat Doodle Interaction & Web Audio Synthesizer
  function playCatMeow() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1150, ctx.currentTime);
      filter.Q.setValueAtTime(2.8, ctx.currentTime);

      const now = ctx.currentTime;
      // Playful kitten frequency sweep curve:
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(820, now + 0.1);
      osc.frequency.exponentialRampToValueAtTime(1080, now + 0.24);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.52);

      // Volume envelope with gentle attack & decay:
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.16, now + 0.07);
      gain.gain.setValueAtTime(0.16, now + 0.32);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.54);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.55);
    } catch (e) {
      console.warn('AudioContext disabled or error:', e);
    }
  }

  const catBtn = document.getElementById('catDoodleBtn');
  const catBubble = document.getElementById('catBubble');
  if (catBtn) {
    const meowPhrases = ['meow! 🐾', 'purrrr ฅ^•ﻌ•^ฅ', 'mew! ✨', 'click! 🧶', 'meoww~'];
    let meowIdx = 0;

    function triggerCatDoodle() {
      catBtn.classList.remove('meowing');
      void catBtn.offsetWidth; // force CSS reflow
      catBtn.classList.add('meowing');
      playCatMeow();

      if (catBubble) {
        catBubble.textContent = meowPhrases[meowIdx % meowPhrases.length];
        meowIdx++;
        catBubble.classList.add('active');
        clearTimeout(catBtn._bubbleTimer);
        catBtn._bubbleTimer = setTimeout(() => {
          catBubble.classList.remove('active');
        }, 1500);
      }
    }

    catBtn.addEventListener('click', triggerCatDoodle);
    catBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerCatDoodle();
      }
    });
  }

})();
