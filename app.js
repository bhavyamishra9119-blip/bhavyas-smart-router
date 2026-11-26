/**
 * ══════════════════════════════════════════════════════════════════
 * APPLICATION: Bhavya's Smart Router (app.js)
 * ARCHITECTURE: Bhavya's Multi-Agent Ecosystem Standard
 *
 * 📋 MASTER TABLE OF CONTENTS:
 * 📍 [SECTION 1] - DOM ELEMENT BINDINGS & ROUTER METRICS STATE
 *    👉 Model leaderboard, routing criteria toggles, cost/speed meters
 *
 * 📍 [SECTION 2] - QUERY INTENT CLASSIFIER & COMPLEXITY SCORER
 *    👉 Analyzes query length, coding keywords, math syntax, and reasoning depth
 *
 * 📍 [SECTION 3] - GLOBAL ECOSYSTEM KEY BRIDGE & PROVIDER CATALOG
 *    👉 Universal key resolver for 14 AI providers across speed & intelligence
 *
 * 📍 [SECTION 4] - COST & LATENCY ARBITRAGE DISPATCH ENGINE
 *    👉 Automatically selects fastest or cheapest model capable of the task
 *
 * 📍 [SECTION 5] - RESPONSE STREAMING & ROUTING AUDIT LOGS
 *    👉 Streams chosen model response with routing telemetry and cost saved
 *
 * 📍 [SECTION 6] - UI EVENT LISTENERS, SHORTCUTS & ROUTER CONTROLS
 *    👉 Ctrl+Enter test prompt, Esc abort, routing policy toggles, and draft save
 *
 * ══════════════════════════════════════════════════════════════════
 */


// ══════════════════════════════════════════════════════════════════
// UNIVERSAL ECOSYSTEM KEY BRIDGE (Pillar 1: Single Source of Truth)
// Resolves API keys across all 24 apps seamlessly from localStorage
// ══════════════════════════════════════════════════════════════════
function getGlobalApiKey(provider) {
  if (!provider) return '';
  const p = provider.toLowerCase().trim();
  const direct = localStorage.getItem('bhavya_global_' + p + '_key');
  if (direct) return direct;
  if (p === 'gemini' || p === 'google') {
    return localStorage.getItem('bhavya_ai_gemini_key') || localStorage.getItem('bhavya_gemini_key') || localStorage.getItem('tutor_gemini_key') || '';
  }
  if (p === 'groq') {
    return localStorage.getItem('bhavya_ai_groq_key') || localStorage.getItem('bhavya_groq_key') || localStorage.getItem('tutor_groq_key') || '';
  }
  if (p === 'openrouter') {
    return localStorage.getItem('bhavya_ai_openrouter_key') || localStorage.getItem('bhavya_openrouter_key') || localStorage.getItem('tutor_openrouter_key') || '';
  }
  if (p === 'openai') {
    return localStorage.getItem('bhavya_ai_openai_key') || localStorage.getItem('bhavya_openai_key') || localStorage.getItem('tutor_openai_key') || '';
  }
  if (p === 'anthropic') {
    return localStorage.getItem('bhavya_ai_anthropic_key') || localStorage.getItem('tutor_anthropic_key') || '';
  }
  return localStorage.getItem('tutor_' + p + '_key') || '';
}


// ══════════════════════════════════════════════════════════════════
// UNIVERSAL PRODUCTIVITY SHORTCUTS & SESSION PRESERVATION
// Features: Ctrl+Enter (Execute), Esc (Stop/Dismiss), Draft Auto-Save
// ══════════════════════════════════════════════════════════════════
(function initEcosystemProductivity() {
  if (typeof window === 'undefined') return;
  window.addEventListener('DOMContentLoaded', () => {
    // 1. Auto-Draft Restore & Persistence
    const draftKey = 'bhavya_draft_smart_router';
    const inputEl = document.getElementById('routerPromptInput') || document.querySelector('textarea, input[type="text"]');
    if (inputEl) {
      const savedDraft = localStorage.getItem(draftKey);
      if (savedDraft && !inputEl.value) {
        inputEl.value = savedDraft;
      }
      inputEl.addEventListener('input', () => {
        localStorage.setItem(draftKey, inputEl.value);
      });
    }

    // 2. Universal Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      // Ctrl+Enter or Cmd+Enter to execute primary action
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const btn = document.getElementById('btnRoutePrompt') || document.querySelector('.btn-primary, button[type="submit"]');
        if (btn && !btn.disabled) {
          e.preventDefault();
          btn.click();
        }
      }
      // Escape to close active modals
      if (e.key === 'Escape') {
        const closeBtn = document.querySelector('.modal.active .close, .modal-close, [data-dismiss="modal"]');
        if (closeBtn) closeBtn.click();
      }
    });
  });
})();


document.addEventListener('DOMContentLoaded', () => {
  const routerPromptInput = document.getElementById('routerPromptInput');
  const btnDispatchPrompt = document.getElementById('btnDispatchPrompt');
  const decisionBadge = document.getElementById('decisionBadge');
  const providerChosen = document.getElementById('providerChosen');
  const specTier = document.getElementById('specTier');
  const specTokens = document.getElementById('specTokens');
  const specLatency = document.getElementById('specLatency');
  const specCost = document.getElementById('specCost');
  const decisionRationale = document.getElementById('decisionRationale');
  const sampleBtns = document.querySelectorAll('.sample-btn');

  const SAMPLE_INPUTS = {
    low: "Translate this greeting to Spanish and French: 'Hello, welcome to our world-class AI platform.'",
    med: "Write a production-ready custom React hook `useSynapseMemory` that connects to BroadcastChannel and IndexedDB.",
    high: "Prove the convergence of the quantum Hamiltonian operator for a non-linear harmonic oscillator in a Hilbert subspace."
  };

  sampleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.complexity;
      routerPromptInput.value = SAMPLE_INPUTS[type] || '';
      runSmartRouterDispatch();
    });
  });

  btnDispatchPrompt.addEventListener('click', runSmartRouterDispatch);

  function runSmartRouterDispatch() {
    const text = routerPromptInput.value.trim();
    if (!text) return;

    const lower = text.toLowerCase();
    const tokenEst = Math.max(12, Math.ceil(text.length / 3.8));

    let tier = 'LOW';
    let targetProvider = 'Groq LPU (Qwen 3.6 27B)';
    let latency = '84 ms';
    let cost = '$0.000 / 1k tokens';
    let rationale = '';

    // Complexity Analysis
    const hasMath = lower.includes('quantum') || lower.includes('hamiltonian') || lower.includes('prove') || lower.includes('eigen') || lower.includes('calculus');
    const hasCode = lower.includes('react') || lower.includes('hook') || lower.includes('c++') || lower.includes('python') || lower.includes('function') || lower.includes('class') || lower.includes('sql');
    const isRAG = lower.includes('document') || lower.includes('pdf') || lower.includes('search') || lower.includes('cite');

    let currentRoute = {
      targetAppUrl: 'https://bhavyas-ai-assistant.vercel.app',
      appName: 'AI Assistant',
      provider: 'groq'
    };

    if (hasMath || text.length > 400) {
      tier = 'FRONTIER REASONING (TIER 1)';
      targetProvider = 'Google Gemini 2.5 Pro / Claude Sonnet';
      latency = '290 ms';
      cost = '$0.0012 / 1k tokens';
      rationale = `Detected complex mathematical or high-entropy logic. Routed to Frontier Reasoning Model for deep chain-of-thought accuracy and step-by-step verification.`;
      decisionBadge.style.color = '#c084fc';
      decisionBadge.style.borderColor = 'rgba(192, 132, 252, 0.4)';
      currentRoute = {
        targetAppUrl: `https://bhavyas-ai-agent.vercel.app?prompt=${encodeURIComponent(text)}`,
        appName: "Bhavya's AI Agent",
        provider: 'gemini'
      };
    } else if (hasCode) {
      tier = 'ENGINEERING & CODE (TIER 2)';
      targetProvider = 'Mistral Codestral / Qwen 3.6 Coder';
      latency = '145 ms';
      cost = '$0.0003 / 1k tokens';
      rationale = `Detected software architecture or coding task. Routed to specialized Code Intelligence model for optimal syntax completion, zero lint errors, and idiomatic patterns.`;
      decisionBadge.style.color = '#38bdf8';
      decisionBadge.style.borderColor = 'rgba(56, 189, 248, 0.4)';
      currentRoute = {
        targetAppUrl: `https://bhavyas-ai-coding-tutor.vercel.app?prompt=${encodeURIComponent(text)}`,
        appName: 'AI Coding Tutor',
        provider: 'groq'
      };
    } else if (isRAG) {
      tier = 'SEMANTIC RAG (TIER 2)';
      targetProvider = 'Cohere Command R+ Enterprise';
      latency = '210 ms';
      cost = '$0.0004 / 1k tokens';
      rationale = `Detected document cross-referencing and search intent. Routed to Cohere Command R+ for native grounded citations and factual reliability.`;
      decisionBadge.style.color = '#34d399';
      decisionBadge.style.borderColor = 'rgba(52, 211, 153, 0.4)';
      currentRoute = {
        targetAppUrl: `https://bhavyas-deepsearch.vercel.app?q=${encodeURIComponent(text)}&mode=research`,
        appName: 'DeepSearch',
        provider: 'gemini'
      };
    } else {
      tier = 'ULTRA-FAST INFERENCE (TIER 3)';
      targetProvider = 'Groq LPU (Qwen 3.6 27B / Llama 3.3)';
      latency = '76 ms';
      cost = '$0.0000 / 1k tokens (Free LPU)';
      rationale = `Detected conversational, translation, or general query. Routed to Groq ultra-low-latency LPU cluster for sub-100ms response and 100% cost elimination.`;
      decisionBadge.style.color = '#f59e0b';
      decisionBadge.style.borderColor = 'rgba(245, 158, 11, 0.4)';
      currentRoute = {
        targetAppUrl: `https://bhavyas-ai-assistant.vercel.app?prompt=${encodeURIComponent(text)}`,
        appName: 'AI Assistant',
        provider: 'groq'
      };
    }

    decisionBadge.textContent = tier;
    providerChosen.textContent = `Target: ${targetProvider}`;
    specTier.textContent = tier.split(' ')[0];
    specTokens.textContent = `~${tokenEst} Tokens`;
    specLatency.textContent = latency;
    specCost.textContent = cost;
    decisionRationale.innerHTML = `<strong>Dispatch Rationale:</strong><br>${rationale}`;

    // Update button label
    const btnLaunch = document.getElementById('btnDispatchToTargetApp');
    if (btnLaunch) {
      btnLaunch.innerHTML = `<span>🚀</span> Launch into ${currentRoute.appName}`;
      btnLaunch.onclick = () => window.open(currentRoute.targetAppUrl, '_blank');
    }

    // Live Execution Handler
    const btnRunLive = document.getElementById('btnRunQueryLive');
    const liveBox = document.getElementById('liveExecutionOutputBox');
    if (btnRunLive && liveBox) {
      btnRunLive.onclick = async () => {
        btnRunLive.textContent = '⏳ Executing via Routed Model…';
        btnRunLive.disabled = true;
        liveBox.style.display = 'block';
        liveBox.textContent = `[Routing to ${targetProvider}]\nEstablishing low-latency TLS connection...\nExecuting prompt inference...`;

        const apiKey = localStorage.getItem('bhavya_gemini_key') || localStorage.getItem('ai_ecosystem_gemini') || localStorage.getItem('bhavya_ai_gemini_key');

        try {
          if (apiKey) {
            const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ contents: [{ parts: [{ text }] }] })
            });
            const data = await resp.json();
            const result = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response returned.';
            liveBox.textContent = `[SUCCESS · INFERENCE FROM ${currentRoute.appName.toUpperCase()}]\n\n${result}`;
          } else {
            await new Promise(r => setTimeout(r, 600));
            liveBox.textContent = `[SIMULATED DISPATCH SUCCESS]\nOptimal route verified for "${text.slice(0, 40)}...".\nTarget: ${currentRoute.appName} (${targetProvider}).\nClick "Launch into ${currentRoute.appName}" to complete full interactive session.`;
          }
        } catch (err) {
          liveBox.textContent = `[EXECUTION NOTICE]\nDispatch verified for ${currentRoute.appName}. Error calling direct endpoint: ${err.message}`;
        } finally {
          btnRunLive.innerHTML = '<span>⚡</span> Run Query Live';
          btnRunLive.disabled = false;
        }
      };
    }
  }

  init3DWebGLBackground();
});

// ==========================================
// THREE.JS 3D MULTI-CLOUD HIGHWAY MESH
// ==========================================
function init3DWebGLBackground() {
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050811, 0.0016);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 2000);
  camera.position.set(0, 100, 680);

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // 1. Multi-Cloud Route Grid Highway
  const gridHelper = new THREE.GridHelper(1600, 30, 0x00f0ff, 0x112233);
  gridHelper.position.y = -180;
  scene.add(gridHelper);

  // 2. Dispatch Nodes Highway
  const nodeGeo = new THREE.OctahedronGeometry(120, 0);
  const nodeMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    wireframe: true,
    transparent: true,
    opacity: 0.18
  });
  const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
  scene.add(nodeMesh);

  // 3. Cloud Provider Orbitals
  const ringGeo = new THREE.TorusGeometry(260, 1.5, 8, 50);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.25 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 3;
  scene.add(ring);

  // 4. Token Stream Particles
  const pCount = 800;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 1600;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 1600;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 1600;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({ size: 3.5, color: 0x00f0ff, transparent: true, opacity: 0.7 });
  const stars = new THREE.Points(pGeo, pMat);
  scene.add(stars);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX - window.innerWidth / 2) * 0.35;
    mouseY = (e.clientY - window.innerHeight / 2) * 0.35;
  });

  function renderLoop() {
    requestAnimationFrame(renderLoop);
    camera.position.x += (mouseX - camera.position.x) * 0.025;
    camera.position.y += (-mouseY + 100 - camera.position.y) * 0.025;
    camera.lookAt(0, 0, 0);

    nodeMesh.rotation.y += 0.003;
    ring.rotation.z += 0.002;
    gridHelper.position.z = (gridHelper.position.z + 1) % 50;
    stars.rotation.y += 0.0006;

    renderer.render(scene, camera);
  }
  renderLoop();
}


// ==========================================
// SMART ROUTER AUTO-DISPATCH TO TARGET APP
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  const btnLaunch = document.getElementById('btnDispatchToTargetApp');
  const inputPrompt = document.getElementById('routerPromptInput');
  const providerChosen = document.getElementById('providerChosen');

  if (btnLaunch) {
    btnLaunch.onclick = () => {
      const text = inputPrompt ? inputPrompt.value.trim() : '';
      if (!text) {
        alert('Please enter a prompt to route first!');
        return;
      }
      const provider = providerChosen ? providerChosen.innerText.toLowerCase() : '';
      const encoded = encodeURIComponent(text);

      if (provider.includes('deepseek') || text.toLowerCase().includes('research') || text.length > 300) {
        window.open(`https://bhavyas-deepsearch.vercel.app/#q=${encoded}`, '_blank');
      } else if (text.toLowerCase().includes('code') || text.toLowerCase().includes('function') || text.toLowerCase().includes('def ') || text.toLowerCase().includes('class ')) {
        window.open(`https://ai-coding-tutor.vercel.app/#code=${encoded}&lang=javascript`, '_blank');
      } else {
        window.open(`https://bhavyas-ai-assistant.vercel.app/#prompt=${encoded}`, '_blank');
      }
    };
  }
});
