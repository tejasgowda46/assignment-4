/**
 * NovaMind Chat UI — chat.js
 * Author: Assignment Submission
 * Technologies: JavaScript + jQuery
 */

$(function () {
  "use strict";

  /* ── STATE ─────────────────────────────────────────────── */
  let messageCount = 0;
  let isProcessing = false;
  let chatLog = []; // For export functionality

  /* ── MOCK AI RESPONSES ──────────────────────────────────── */
  const aiResponses = [
    "That's a great question! Let me think through this carefully.\n\nBased on what I know, there are several key aspects to consider here. The most important thing is to break the problem down into smaller, manageable parts and tackle each one systematically.",
    "Absolutely! Here's a structured breakdown:\n\n**Key Points:**\n- First, understand the core concept thoroughly\n- Second, practice with real-world examples\n- Third, iterate and refine your approach\n\nThis method has proven effective across many domains.",
    "Interesting! Here's a `code example` that might help:\n\n```javascript\nfunction solve(input) {\n  // Process the input\n  const result = input\n    .split(' ')\n    .map(word => word.trim())\n    .filter(Boolean);\n  return result;\n}\n```\n\nThis pattern is quite common in modern JavaScript development.",
    "Great topic! Let me give you a comprehensive answer.\n\nThere are **three main approaches** to this:\n1. The *direct method* — straightforward but limited\n2. The *iterative approach* — flexible and scalable  \n3. The *recursive solution* — elegant for certain problems\n\nWhich one you choose depends on your specific use case and constraints.",
    "Of course! I'd be happy to help with that. The key insight here is that **most complex problems can be simplified** by identifying the core pattern.\n\nStart by asking: what is the minimal version of this problem? Then solve that first, and build up from there.",
    "That's a fascinating area! Here's what I know:\n\nThe concept has evolved significantly over the past decade. Modern best practices emphasize:\n- **Clarity over cleverness** in your code\n- **Separation of concerns** in your architecture\n- **Testing early and often** throughout development\n\nWould you like me to dive deeper into any of these points?",
    "Sure! Let me walk you through this step by step.\n\nThe process typically involves:\n1. **Planning** — define your goals clearly\n2. **Research** — gather relevant information\n3. **Implementation** — execute with precision\n4. **Review** — test and refine\n\nEach stage is equally important for a successful outcome.",
    "Excellent question! This is something many developers encounter.\n\nThe short answer is: it depends on your context. But generally speaking, the `modern approach` favors composition over inheritance, and **immutable data** over mutable state.\n\nHere's a quick example:\n```python\n# Prefer this\nresult = [x * 2 for x in data if x > 0]\n\n# Over this\nresult = []\nfor x in data:\n    if x > 0:\n        result.append(x * 2)\n```",
  ];

  /* ── HELPERS ────────────────────────────────────────────── */
  function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /**
   * Minimal markdown-to-HTML renderer
   * Supports: **bold**, *italic*, `inline code`, ```code blocks```, numbered lists, bullet lists
   */
  function renderMarkdown(text) {
    // Escape first, then re-enable markdown
    let html = text;

    // Code blocks (must run before inline code)
    html = html.replace(/```(\w*)\n?([\s\S]*?)```/g, function (_, lang, code) {
      return `<pre><code>${escapeHtml(code.trim())}</code></pre>`;
    });

    // Inline code
    html = html.replace(/`([^`]+)`/g, function (_, code) {
      return `<code>${escapeHtml(code)}</code>`;
    });

    // Bold
    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

    // Italic
    html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");

    // Numbered list items
    html = html.replace(/^\d+\.\s(.+)/gm, "<li>$1</li>");
    html = html.replace(/(<li>.*<\/li>\n?)+/g, "<ol>$&</ol>");

    // Bullet list items
    html = html.replace(/^[-•]\s(.+)/gm, "<li>$1</li>");
    html = html.replace(/(<li>.*<\/li>\n?)+/g, function (match) {
      // Only wrap if not already wrapped in <ol>
      if (!match.startsWith("<ol>")) return "<ul>" + match + "</ul>";
      return match;
    });

    // Newlines to <br> (outside block elements)
    html = html.replace(/\n/g, "<br>");

    return html;
  }

  /* ── ADD MESSAGE ─────────────────────────────────────────── */
  /**
   * @param {string} text     - Message content
   * @param {string} sender   - 'user' | 'ai'
   */
  function addMessage(text, sender) {
    messageCount++;
    const time = getCurrentTime();
    const isUser = sender === "user";

    // Build HTML
    const avatarHtml = isUser
      ? `<div class="msg-avatar user-avatar-msg">AS</div>`
      : `<div class="msg-avatar ai-avatar"><i class="fa-solid fa-atom"></i></div>`;

    const senderName = isUser ? "You" : "NovaMind";
    const bubbleClass = isUser ? "user-bubble" : "ai-bubble";
    const rowClass = isUser ? "user-row" : "ai-row";

    const bubbleContent = isUser ? escapeHtml(text) : renderMarkdown(text);

    const msgHtml = `
      <div class="msg-row ${rowClass}" id="msg-${messageCount}">
        ${avatarHtml}
        <div class="bubble-wrap">
          <div class="msg-meta">
            <span class="msg-sender">${senderName}</span>
            <span class="msg-time">${time}</span>
          </div>
          <div class="msg-bubble ${bubbleClass}">${bubbleContent}</div>
        </div>
      </div>
    `;

    $("#messagesContainer").append(msgHtml);

    // Save to log for export
    chatLog.push({ sender: senderName, time, text });

    scrollToBottom();
  }

  /* ── SCROLL TO BOTTOM ────────────────────────────────────── */
  function scrollToBottom() {
    const wrapper = document.getElementById("messagesWrapper");
    wrapper.scrollTo({ top: wrapper.scrollHeight, behavior: "smooth" });
  }

  /* ── SHOW / HIDE TYPING INDICATOR ───────────────────────── */
  function showTyping() {
    $("#typingIndicator").fadeIn(200);
    scrollToBottom();
  }

  function hideTyping() {
    $("#typingIndicator").fadeOut(150);
  }

  /* ── HIDE WELCOME SCREEN ─────────────────────────────────── */
  function hideWelcome() {
    const ws = $("#welcomeScreen");
    if (ws.length) {
      ws.css({ transition: "opacity 0.3s ease, transform 0.3s ease" });
      ws.css({ opacity: 0, transform: "scale(0.96)" });
      setTimeout(() => ws.remove(), 320);
    }
  }

  /* ── SEND MESSAGE ─────────────────────────────────────────── */
  function sendMessage() {
    const $input = $("#messageInput");
    const text = $input.val().trim();

    if (!text || isProcessing) return;

    isProcessing = true;

    // Hide welcome screen on first message
    hideWelcome();

    // Add user message
    addMessage(text, "user");

    // Clear & reset input
    $input.val("").trigger("input");
    $("#sendBtn").prop("disabled", true);

    // Show typing indicator
    showTyping();

    // Simulate AI response delay (1–2 seconds)
    const delay = getRandomInt(1000, 2200);
    setTimeout(function () {
      hideTyping();

      const response = aiResponses[getRandomInt(0, aiResponses.length - 1)];
      addMessage(response, "ai");

      isProcessing = false;
    }, delay);
  }

  /* ── INPUT HANDLING ──────────────────────────────────────── */

  // Enable / disable send button based on input
  $("#messageInput").on("input", function () {
    const val = $(this).val().trim();
    $("#sendBtn").prop("disabled", val.length === 0 || isProcessing);

    // Auto-resize textarea
    this.style.height = "auto";
    this.style.height = Math.min(this.scrollHeight, 180) + "px";
  });

  // Enter to send, Shift+Enter for new line
  $("#messageInput").on("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Send button click
  $("#sendBtn").on("click", function () {
    sendMessage();
  });

  /* ── SUGGESTION CARDS ─────────────────────────────────────── */
  $(document).on("click", ".suggestion-card", function () {
    const prompt = $(this).data("prompt");
    if (prompt) {
      $("#messageInput").val(prompt).trigger("input");
      sendMessage();
    }
  });

  /* ── NEW CHAT ─────────────────────────────────────────────── */
  $("#newChatBtn").on("click", function () {
    // Clear messages
    $("#messagesContainer").empty();
    chatLog = [];
    messageCount = 0;
    isProcessing = false;

    // Re-add welcome screen
    const welcomeHtml = `
      <div class="welcome-screen" id="welcomeScreen">
        <div class="welcome-inner">
          <div class="welcome-logo">
            <i class="fa-solid fa-atom"></i>
          </div>
          <h1 class="welcome-title">How can I help you today?</h1>
          <p class="welcome-sub">Ask me anything — I'm powered by NovaMind AI</p>
          <div class="suggestion-grid">
            <div class="suggestion-card" data-prompt="Explain quantum computing in simple terms">
              <div class="card-icon"><i class="fa-solid fa-flask"></i></div>
              <div class="card-title">Explain quantum computing</div>
              <div class="card-desc">In simple, everyday language</div>
            </div>
            <div class="suggestion-card" data-prompt="Write a Python function to sort a list of dictionaries by a key">
              <div class="card-icon"><i class="fa-solid fa-code"></i></div>
              <div class="card-title">Write Python code</div>
              <div class="card-desc">Sort a list of dictionaries</div>
            </div>
            <div class="suggestion-card" data-prompt="Give me 5 tips for better UI/UX design">
              <div class="card-icon"><i class="fa-solid fa-palette"></i></div>
              <div class="card-title">UI/UX design tips</div>
              <div class="card-desc">5 actionable design principles</div>
            </div>
            <div class="suggestion-card" data-prompt="What are the best practices for building REST APIs?">
              <div class="card-icon"><i class="fa-solid fa-server"></i></div>
              <div class="card-title">REST API best practices</div>
              <div class="card-desc">Build scalable, clean APIs</div>
            </div>
          </div>
        </div>
      </div>`;

    $("#messagesContainer").append(welcomeHtml);
    hideTyping();

    // Update history sidebar
    const $history = $("#chatHistory");
    $history.find(".history-item").removeClass("active");
    $history.prepend(`
      <div class="history-item active">
        <i class="fa-regular fa-message"></i>
        <span>New Conversation</span>
      </div>`);

    // Close sidebar on mobile
    if ($(window).width() < 768) closeSidebar();
  });

  /* ── SIDEBAR MOBILE ──────────────────────────────────────── */
  function openSidebar() {
    $("#sidebar").addClass("open");
    $("#sidebarOverlay").addClass("show");
    $("body").css("overflow", "hidden");
  }

  function closeSidebar() {
    $("#sidebar").removeClass("open");
    $("#sidebarOverlay").removeClass("show");
    $("body").css("overflow", "");
  }

  $("#hamburgerBtn").on("click", openSidebar);
  $("#closeSidebar").on("click", closeSidebar);
  $("#sidebarOverlay").on("click", closeSidebar);

  // History item click
  $(document).on("click", ".history-item", function () {
    $(".history-item").removeClass("active");
    $(this).addClass("active");
    if ($(window).width() < 768) closeSidebar();
  });

  /* ── THEME TOGGLE (DARK MODE) ─────────────────────────────── */
  let isDark = true;

  $("#themeToggle").on("click", function () {
    isDark = !isDark;
    $("html").attr("data-theme", isDark ? "dark" : "light");
    $("#themeIcon")
      .removeClass("fa-moon fa-sun")
      .addClass(isDark ? "fa-moon" : "fa-sun");
  });

  /* ── EXPORT CHAT ─────────────────────────────────────────── */
  $("#exportBtn").on("click", function () {
    if (chatLog.length === 0) {
      alert("No messages to export yet. Start a conversation first!");
      return;
    }

    let content = "NovaMind Chat Export\n";
    content += "=".repeat(40) + "\n";
    content += `Exported: ${new Date().toLocaleString()}\n`;
    content += "=".repeat(40) + "\n\n";

    chatLog.forEach(function (entry) {
      content += `[${entry.time}] ${entry.sender}:\n${entry.text}\n\n`;
    });

    // Use Blob API to download
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `novamind-chat-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  /* ── SOUND EFFECTS ───────────────────────────────────────── */
  function playBeep(type) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "send") {
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      } else {
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      }

      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } catch (e) {
      // Audio not supported — silent fail
    }
  }

  // Override sendMessage to include sounds
  const _origSend = sendMessage;
  // Patch: play sound on send
  $("#sendBtn").off("click").on("click", function () {
    const text = $("#messageInput").val().trim();
    if (text && !isProcessing) {
      playBeep("send");
      sendMessage();
    }
  });

  $("#messageInput").off("keydown").on("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const text = $(this).val().trim();
      if (text && !isProcessing) {
        playBeep("send");
        sendMessage();
      }
    }
  });

  // Play receive sound after AI responds
  const origHideTyping = hideTyping;
  // We'll hook into addMessage instead
  const origAddMessage = addMessage;

  // Monkey-patch to play sound on AI message
  window._addMessage = addMessage;

  // Redefine to add sound on AI message
  function addMessageWithSound(text, sender) {
    addMessage(text, sender);
    if (sender === "ai") playBeep("receive");
  }

  // Re-hook the timeout to use sound version
  const _origSendMessage = sendMessage;

  function sendMessage() {
    const $input = $("#messageInput");
    const text = $input.val().trim();
    if (!text || isProcessing) return;

    isProcessing = true;
    hideWelcome();
    addMessage(text, "user");
    $input.val("").trigger("input");
    $("#sendBtn").prop("disabled", true);
    showTyping();

    const delay = getRandomInt(1000, 2200);
    setTimeout(function () {
      hideTyping();
      const response = aiResponses[getRandomInt(0, aiResponses.length - 1)];
      addMessage(response, "ai");
      playBeep("receive");
      isProcessing = false;
    }, delay);
  }

  /* ── INIT ────────────────────────────────────────────────── */
  // Focus input on load
  setTimeout(() => $("#messageInput").focus(), 300);

  // Keyboard shortcut: Ctrl/Cmd + K for new chat
  $(document).on("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      $("#newChatBtn").trigger("click");
    }
  });
});
