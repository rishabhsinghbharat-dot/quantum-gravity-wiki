/**
 * app.js — Quantum Gravity Chronicles
 * 
 * Single Page Application with:
 *   Web X  – Wiki Hub (interactive spacetime canvas, scale slider, YouTube, topic cards)
 *   Web Y  – Topic Detail (learner/thinker buttons, full content)
 *   Learner – Motivational quotes carousel (same tab)
 *   CAPTCHA – Canvas-based distorted shape matching (triggered after Web Z beep ends)
 */
(function () {
  'use strict';

  // ════════════════════════════════════════════
  //  SECTION 1 — TOPIC DATA
  // ════════════════════════════════════════════

  const TOPICS = [
    {
      id: 'string-theory',
      title: 'String Theory',
      icon: '🎻',
      tag: 'Theoretical Physics',
      summary: 'Proposes that fundamental particles are tiny vibrating strings of energy existing in 10 or 11 dimensions of spacetime.',
      content: `
        <h2>The Core Idea</h2>
        <p>String theory replaces the traditional picture of point-like elementary particles with one-dimensional objects called <strong>strings</strong>. These strings can vibrate at different frequencies, and each vibrational mode corresponds to a different particle — an electron, a photon, a graviton, or any other known particle.</p>
        <p>The beauty of string theory lies in its unification: a single type of object (the string) generates the entire zoo of particles we observe, including the elusive graviton — the quantum carrier of gravitational force.</p>
        <div class="equation">S = -T/2 ∫ d²σ √(-h) h^{ab} ∂_a X^μ ∂_b X_μ  (Polyakov Action)</div>

        <h2>Extra Dimensions</h2>
        <p>For the mathematics to be self-consistent, string theory requires extra spatial dimensions beyond the three we experience. Superstring theory demands <strong>10 spacetime dimensions</strong> (9 spatial + 1 time), while M-theory extends this to <strong>11 dimensions</strong>.</p>
        <p>The additional dimensions are thought to be compactified — curled up at incredibly small scales (on the order of the Planck length, ~10⁻³⁵ m) in geometric shapes called <strong>Calabi-Yau manifolds</strong>. The exact shape of these manifolds determines the physics we observe, including particle masses and coupling constants.</p>

        <h2>Five Theories, One M-Theory</h2>
        <p>In the 1980s and 1990s, physicists discovered five apparently different consistent superstring theories:</p>
        <ul>
          <li><strong>Type I</strong> — open and closed strings with SO(32) gauge symmetry</li>
          <li><strong>Type IIA</strong> — closed strings, non-chiral</li>
          <li><strong>Type IIB</strong> — closed strings, chiral</li>
          <li><strong>Heterotic SO(32)</strong> — hybrid of bosonic and superstrings</li>
          <li><strong>Heterotic E₈×E₈</strong> — promising for particle physics phenomenology</li>
        </ul>
        <p>In 1995, Edward Witten proposed that all five are different limits of a single 11-dimensional framework called <strong>M-theory</strong>, connected by dualities (T-duality, S-duality, and U-duality).</p>

        <h2>Supersymmetry (SUSY)</h2>
        <p>String theory naturally incorporates <strong>supersymmetry</strong>, a symmetry relating bosons (force carriers) to fermions (matter particles). For every known particle, SUSY predicts a superpartner — selectrons, squarks, photinos, gluinos, and others. As of 2025, these superpartners have not been observed at the LHC, pushing the predicted energy scales higher.</p>

        <h2>The Landscape Problem</h2>
        <p>One of the deepest challenges is the <strong>string landscape</strong> — the enormous number (estimated at 10⁵⁰⁰) of possible vacuum states corresponding to different Calabi-Yau compactifications. Each vacuum yields different physical constants and particle content. Whether our universe is just one of these many possibilities — and whether this connects to the multiverse hypothesis — remains an open and intensely debated question.</p>

        <div class="highlight-box">
          <strong>Key Insight:</strong> String theory is the only known framework that naturally incorporates quantum gravity — the graviton emerges automatically as a closed string vibration mode. This makes it a leading candidate for a "Theory of Everything."
        </div>
      `
    },
    {
      id: 'general-relativity',
      title: 'General Relativity',
      icon: '🌌',
      tag: 'Gravitational Physics',
      summary: 'Einstein\'s geometric theory of gravitation describing gravity as the curvature of spacetime caused by mass and energy.',
      content: `
        <h2>The Equivalence Principle</h2>
        <p>General Relativity (GR) begins with a profound insight: <strong>gravitational mass and inertial mass are identical</strong>. This equivalence principle means that an observer in a closed elevator cannot distinguish between gravitational acceleration and uniform acceleration. From this seed, Einstein built an entirely new theory of gravity.</p>

        <h2>Spacetime Curvature</h2>
        <p>In GR, gravity is not a force — it is geometry. Mass and energy curve the fabric of spacetime, and objects move along the straightest possible paths (geodesics) in this curved geometry. The Earth orbits the Sun not because a force pulls it, but because the Sun's mass warps spacetime and the Earth follows the resulting curvature.</p>
        <div class="equation">G_μν + Λg_μν = (8πG/c⁴) T_μν  (Einstein Field Equations)</div>
        <p>The left side encodes the curvature of spacetime (via the Einstein tensor G_μν and cosmological constant Λ), while the right side represents the distribution of matter and energy (the stress-energy tensor T_μν).</p>

        <h2>Predictions and Confirmations</h2>
        <ul>
          <li><strong>Perihelion precession of Mercury</strong> — GR perfectly explains the 43 arcseconds per century anomaly that Newtonian gravity could not</li>
          <li><strong>Gravitational lensing</strong> — Light bends around massive objects, confirmed during the 1919 solar eclipse by Arthur Eddington</li>
          <li><strong>Gravitational time dilation</strong> — Clocks run slower in stronger gravitational fields, verified by Pound-Rebka experiment and GPS satellites</li>
          <li><strong>Gravitational waves</strong> — Ripples in spacetime detected by LIGO in 2015, from merging black holes 1.3 billion light-years away</li>
          <li><strong>Black holes</strong> — Regions where curvature becomes so extreme that nothing, not even light, can escape. The Event Horizon Telescope imaged M87's black hole in 2019</li>
        </ul>

        <h2>The Metric Tensor</h2>
        <p>The fundamental object in GR is the <strong>metric tensor g_μν</strong>, which encodes all information about the geometry of spacetime — distances, angles, volumes, and causal structure. The Schwarzschild metric describes spacetime around a non-rotating, uncharged mass:</p>
        <div class="equation">ds² = -(1 - 2GM/rc²)c²dt² + (1 - 2GM/rc²)⁻¹dr² + r²dΩ²</div>

        <h2>Limitations</h2>
        <p>GR breaks down at singularities (inside black holes, at the Big Bang) where curvature diverges to infinity. It also cannot be reconciled with quantum mechanics using standard techniques — this is the central problem of <strong>quantum gravity</strong>.</p>

        <div class="highlight-box">
          <strong>Key Insight:</strong> General Relativity is not just a theory of gravity — it is a theory of spacetime itself. It tells us that space and time are dynamic, can stretch, warp, and wave, and are fundamentally intertwined with the matter and energy they contain.
        </div>
      `
    },
    {
      id: 'electromagnetism',
      title: 'Electromagnetic Fields',
      icon: '⚡',
      tag: 'Classical Field Theory',
      summary: 'The fundamental force field carrying electromagnetic radiation — light, radio waves, X-rays — mediated by photons.',
      content: `
        <h2>The Electromagnetic Force</h2>
        <p>Electromagnetism is one of the four fundamental forces of nature and by far the best understood. It governs the interactions between charged particles, is responsible for chemical bonding, light, magnetism, and virtually all everyday phenomena outside of gravity.</p>
        <p>The electromagnetic force is mediated by <strong>photons</strong> — massless gauge bosons that travel at the speed of light. It has infinite range and obeys an inverse-square law, much like gravity, but can be both attractive and repulsive depending on the charges involved.</p>

        <h2>Electric and Magnetic Fields</h2>
        <p>An <strong>electric field</strong> E is produced by electric charges and exerts forces on other charges. A <strong>magnetic field</strong> B is produced by moving charges (currents) and by changing electric fields. Together, they form the electromagnetic field described by the Faraday tensor F_μν.</p>
        <div class="equation">F = qE + qv × B  (Lorentz Force Law)</div>

        <h2>The Electromagnetic Spectrum</h2>
        <p>Electromagnetic waves span an enormous range of frequencies and wavelengths:</p>
        <ul>
          <li><strong>Radio waves</strong> (λ > 1 mm) — communications, astronomy</li>
          <li><strong>Microwaves</strong> (1 mm – 1 m) — cooking, radar, CMB</li>
          <li><strong>Infrared</strong> (700 nm – 1 mm) — thermal radiation, night vision</li>
          <li><strong>Visible light</strong> (400–700 nm) — human vision</li>
          <li><strong>Ultraviolet</strong> (10–400 nm) — sunburn, sterilization</li>
          <li><strong>X-rays</strong> (0.01–10 nm) — medical imaging, crystallography</li>
          <li><strong>Gamma rays</strong> (< 0.01 nm) — nuclear reactions, cosmic sources</li>
        </ul>

        <h2>Quantum Electrodynamics (QED)</h2>
        <p>The quantum theory of electromagnetism — <strong>QED</strong> — is the most precisely tested theory in all of physics. It describes how photons interact with charged particles using Feynman diagrams and predicts quantities like the anomalous magnetic moment of the electron to 12 decimal places of accuracy.</p>
        <div class="equation">ℒ_QED = ψ̄(iγ^μD_μ - m)ψ - ¼F_μν F^μν</div>

        <h2>Unification with the Weak Force</h2>
        <p>In the 1960s, Sheldon Glashow, Abdus Salam, and Steven Weinberg showed that electromagnetism and the weak nuclear force are two aspects of a single <strong>electroweak force</strong>, unified at energies above ~100 GeV. This unification is a cornerstone of the Standard Model.</p>

        <div class="highlight-box">
          <strong>Key Insight:</strong> Light is not merely something we see — it is an electromagnetic wave, a self-sustaining oscillation of electric and magnetic fields propagating through space at 299,792,458 m/s, requiring no medium and carrying both energy and momentum.
        </div>
      `
    },
    {
      id: 'maxwell-equations',
      title: "Maxwell's Equations",
      icon: '📐',
      tag: 'Mathematical Physics',
      summary: 'The four elegant equations that unify electricity, magnetism, and light into a single coherent framework.',
      content: `
        <h2>The Four Equations</h2>
        <p>James Clerk Maxwell's four equations, published in their modern form in the 1860s, are among the most important equations in all of physics. They describe how electric and magnetic fields are generated by charges and currents, and how they interact with each other.</p>

        <h3>1. Gauss's Law for Electricity</h3>
        <div class="equation">∇ · E = ρ/ε₀</div>
        <p>Electric field lines originate from positive charges and terminate on negative charges. The electric flux through any closed surface is proportional to the enclosed charge.</p>

        <h3>2. Gauss's Law for Magnetism</h3>
        <div class="equation">∇ · B = 0</div>
        <p>There are no magnetic monopoles — magnetic field lines always form closed loops. Every north pole has a corresponding south pole.</p>

        <h3>3. Faraday's Law of Induction</h3>
        <div class="equation">∇ × E = -∂B/∂t</div>
        <p>A changing magnetic field induces an electric field. This is the principle behind electric generators, transformers, and electromagnetic induction.</p>

        <h3>4. Ampère-Maxwell Law</h3>
        <div class="equation">∇ × B = μ₀J + μ₀ε₀ ∂E/∂t</div>
        <p>Magnetic fields are produced by electric currents and by changing electric fields. Maxwell's crucial addition of the displacement current term (μ₀ε₀ ∂E/∂t) completed the equations and predicted electromagnetic waves.</p>

        <h2>The Speed of Light</h2>
        <p>By combining the third and fourth equations, Maxwell derived the wave equation for electromagnetic fields and calculated the speed of these waves:</p>
        <div class="equation">c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s</div>
        <p>This matched the known speed of light, leading Maxwell to his groundbreaking conclusion: <em>"Light is an electromagnetic disturbance propagated through the field according to electromagnetic laws."</em></p>

        <h2>Symmetry and Gauge Invariance</h2>
        <p>Maxwell's equations exhibit a beautiful <strong>U(1) gauge symmetry</strong>, which means the physics is unchanged under certain transformations of the electromagnetic potentials. This symmetry principle became the template for all modern gauge theories, including the Standard Model of particle physics.</p>

        <div class="highlight-box">
          <strong>Key Insight:</strong> Maxwell's equations represent one of the greatest unifications in physics history — merging electricity, magnetism, and optics into a single framework and predicting the existence of electromagnetic waves before they were experimentally observed by Heinrich Hertz in 1887.
        </div>
      `
    },
    {
      id: 'loop-quantum-gravity',
      title: 'Loop Quantum Gravity',
      icon: '🔗',
      tag: 'Quantum Gravity',
      summary: 'A non-perturbative approach to quantum gravity that quantizes spacetime itself into discrete spin network structures.',
      content: `
        <h2>An Alternative to Strings</h2>
        <p>Loop Quantum Gravity (LQG) is one of the two leading candidates (alongside string theory) for a theory of quantum gravity. Unlike string theory, LQG does not require extra dimensions or supersymmetry. Instead, it attempts to directly quantize Einstein's General Relativity using non-perturbative techniques.</p>

        <h2>Quantized Spacetime</h2>
        <p>The central result of LQG is that <strong>space is quantized</strong> — it comes in discrete chunks at the Planck scale. Area and volume are not continuous quantities but have discrete spectra, similar to the quantized energy levels of an atom.</p>
        <div class="equation">A = 8πγl²_P Σ √(j_i(j_i + 1))  (Area Spectrum)</div>
        <p>Here, γ is the Barbero-Immirzi parameter, l_P is the Planck length, and j_i are half-integer quantum numbers labeling the edges of a spin network that puncture the surface.</p>

        <h2>Spin Networks</h2>
        <p>The quantum states of the gravitational field in LQG are described by <strong>spin networks</strong> — graphs whose edges carry representations of SU(2) (labeled by half-integers j = 0, ½, 1, 3/2, ...) and whose nodes carry intertwiners. Each spin network represents a specific quantum geometry:</p>
        <ul>
          <li><strong>Edges</strong> carry quanta of area</li>
          <li><strong>Nodes</strong> carry quanta of volume</li>
          <li>The graph structure encodes adjacency and connectivity of spatial regions</li>
        </ul>

        <h2>Spin Foams</h2>
        <p>While spin networks describe quantum spatial geometry at a single instant, their evolution in time is described by <strong>spin foams</strong> — two-dimensional surfaces swept out by the edges and nodes of evolving spin networks. Spin foams provide a path-integral formulation of quantum gravity.</p>

        <h2>Loop Quantum Cosmology</h2>
        <p>One of LQG's most celebrated results is in cosmology. By applying LQG techniques to the very early universe, researchers found that the Big Bang singularity is resolved — replaced by a <strong>"Big Bounce"</strong> in which a previously contracting universe transitions smoothly to expansion through quantum gravitational effects.</p>

        <h2>Open Challenges</h2>
        <ul>
          <li>Recovering smooth classical spacetime from the discrete quantum geometry (the semiclassical limit)</li>
          <li>Incorporating matter fields naturally</li>
          <li>Making testable predictions that distinguish LQG from string theory</li>
          <li>Fixing the value of the Barbero-Immirzi parameter</li>
        </ul>

        <div class="highlight-box">
          <strong>Key Insight:</strong> In LQG, spacetime is not a smooth continuum — it is a granular, foam-like structure at the Planck scale (~10⁻³⁵ m), woven from quantum threads of geometry. The smooth spacetime we experience emerges as an approximation when many Planck-scale quanta are coarse-grained together.
        </div>
      `
    },
    {
      id: 'hawking-radiation',
      title: 'Hawking Radiation & Black Holes',
      icon: '🕳️',
      tag: 'Quantum Gravity · Thermodynamics',
      summary: 'Where quantum field theory meets general relativity — black holes radiate, evaporate, and pose the deepest puzzles in physics.',
      content: `
        <h2>Black Holes: Classical Picture</h2>
        <p>A black hole forms when matter collapses under its own gravity to a density so extreme that the escape velocity exceeds the speed of light. The boundary beyond which nothing can return is called the <strong>event horizon</strong>. Classically, black holes are perfect absorbers — nothing escapes.</p>
        <div class="equation">r_s = 2GM/c²  (Schwarzschild Radius)</div>

        <h2>Hawking's Discovery (1974)</h2>
        <p>Stephen Hawking showed that when quantum field theory is applied near a black hole's event horizon, the black hole is not perfectly black — it <strong>radiates thermally</strong> with a characteristic temperature:</p>
        <div class="equation">T_H = ℏc³ / (8πGMk_B)</div>
        <p>This temperature is inversely proportional to mass — smaller black holes are hotter. For a stellar-mass black hole (~10 solar masses), T_H ≈ 10⁻⁸ K, far below the cosmic microwave background. But for micro black holes, the temperature could be enormous.</p>

        <h2>The Mechanism</h2>
        <p>Near the event horizon, quantum vacuum fluctuations continuously create virtual particle-antiparticle pairs. Normally these pairs annihilate instantly, but at the horizon, one particle can fall in while the other escapes to infinity as real radiation. The energy for this comes from the black hole's mass, causing it to slowly <strong>evaporate</strong>.</p>

        <h2>Black Hole Thermodynamics</h2>
        <p>Bekenstein and Hawking established four laws of black hole mechanics that mirror the laws of thermodynamics:</p>
        <ul>
          <li><strong>Zeroth law:</strong> Surface gravity κ is constant over the horizon</li>
          <li><strong>First law:</strong> dM = (κ/8π)dA + ΩdJ + ΦdQ</li>
          <li><strong>Second law:</strong> The total area of event horizons never decreases (classically)</li>
          <li><strong>Third law:</strong> κ = 0 cannot be achieved in finite steps</li>
        </ul>
        <p>The Bekenstein-Hawking entropy formula connects the entropy of a black hole to its horizon area:</p>
        <div class="equation">S_BH = k_B c³ A / (4Gℏ)  (Bekenstein-Hawking Entropy)</div>

        <h2>The Information Paradox</h2>
        <p>If a black hole evaporates completely via thermal (random) radiation, the quantum information of everything that fell in appears to be destroyed. This violates a fundamental principle of quantum mechanics — <strong>unitarity</strong> — which demands that information is always preserved. This is the <strong>black hole information paradox</strong>, and resolving it is considered one of the most important clues toward a theory of quantum gravity.</p>

        <div class="highlight-box">
          <strong>Key Insight:</strong> Hawking radiation reveals that black holes are not eternal — they slowly evaporate, and in doing so, create the deepest tension between quantum mechanics and general relativity. Resolving the information paradox may require fundamentally new physics.
        </div>
      `
    },
    {
      id: 'quantum-mechanics',
      title: 'Quantum Mechanics',
      icon: '⚛️',
      tag: 'Foundational Physics',
      summary: 'The fundamental theory of nature at atomic and subatomic scales — wave-particle duality, superposition, and uncertainty.',
      content: `
        <h2>The Quantum Revolution</h2>
        <p>Quantum mechanics (QM) emerged in the early 20th century to explain phenomena that classical physics could not: blackbody radiation, the photoelectric effect, atomic spectra, and the stability of atoms. It is now the foundational framework for all of modern physics.</p>

        <h2>Core Principles</h2>
        <h3>Wave-Particle Duality</h3>
        <p>Every quantum entity exhibits both wave-like and particle-like behavior. Electrons produce interference patterns in the double-slit experiment (wave behavior) yet strike a detector at discrete points (particle behavior). The de Broglie relation connects these:</p>
        <div class="equation">λ = h/p  (de Broglie Wavelength)</div>

        <h3>The Uncertainty Principle</h3>
        <p>Heisenberg's uncertainty principle states that certain pairs of physical properties cannot be simultaneously known with arbitrary precision:</p>
        <div class="equation">Δx · Δp ≥ ℏ/2  (Heisenberg Uncertainty Principle)</div>
        <p>This is not a limitation of measurement instruments — it is a fundamental property of nature. Position and momentum, energy and time, are conjugate variables bound by quantum uncertainty.</p>

        <h3>Superposition</h3>
        <p>A quantum system can exist in a <strong>superposition</strong> of multiple states simultaneously. The state of a system is described by a wave function ψ, and any linear combination of valid states is also a valid state. Measurement collapses the superposition to a definite outcome.</p>

        <h2>The Schrödinger Equation</h2>
        <p>The time evolution of a quantum system is governed by the Schrödinger equation:</p>
        <div class="equation">iℏ ∂ψ/∂t = Ĥψ  (Time-Dependent Schrödinger Equation)</div>
        <p>Here, Ĥ is the Hamiltonian operator (total energy), and ψ is the wave function whose squared modulus |ψ|² gives the probability density of finding the particle at a given location.</p>

        <h2>Entanglement</h2>
        <p>Two or more quantum systems can become <strong>entangled</strong> — their quantum states become correlated in such a way that measuring one instantly determines the state of the other, regardless of distance. Einstein famously called this "spooky action at a distance." Bell's theorem (1964) and subsequent experiments have confirmed that entanglement is real and cannot be explained by local hidden variables.</p>

        <h2>Interpretations</h2>
        <ul>
          <li><strong>Copenhagen</strong> — Wave function collapse upon measurement (Bohr, Heisenberg)</li>
          <li><strong>Many-Worlds</strong> — Every measurement branches the universe (Everett)</li>
          <li><strong>Pilot Wave</strong> — Particles guided by a real wave (de Broglie, Bohm)</li>
          <li><strong>Consistent Histories</strong> — Probabilities assigned to histories (Griffiths, Omnès)</li>
          <li><strong>QBism</strong> — Quantum states represent an agent's beliefs (Fuchs, Schack)</li>
        </ul>

        <div class="highlight-box">
          <strong>Key Insight:</strong> Quantum mechanics is not merely a theory of small things — it is the foundational language of all physical law. Every force, every particle, every interaction in the Standard Model is formulated as a quantum theory. Understanding how gravity fits into this quantum framework is the central unsolved problem of fundamental physics.
        </div>
      `
    }
  ];

  // ════════════════════════════════════════════
  //  SECTION 2 — LEARNER QUOTES
  // ════════════════════════════════════════════

  const LEARNER_QUOTES = [
    { text: 'The important thing is not to stop questioning. Curiosity has its own reason for existing.', author: 'Albert Einstein' },
    { text: 'Live as if you were to die tomorrow. Learn as if you were to live forever.', author: 'Mahatma Gandhi' },
    { text: 'The more that you read, the more things you will know. The more that you learn, the more places you\'ll go.', author: 'Dr. Seuss' },
    { text: 'Education is the most powerful weapon which you can use to change the world.', author: 'Nelson Mandela' },
    { text: 'Tell me and I forget. Teach me and I remember. Involve me and I learn.', author: 'Benjamin Franklin' },
    { text: 'The beautiful thing about learning is that nobody can take it away from you.', author: 'B.B. King' },
    { text: 'Anyone who stops learning is old, whether at twenty or eighty.', author: 'Henry Ford' },
    { text: 'I have no special talents. I am only passionately curious.', author: 'Albert Einstein' },
    { text: 'The mind is not a vessel to be filled, but a fire to be kindled.', author: 'Plutarch' },
    { text: 'Learning is not attained by chance, it must be sought for with ardor and diligence.', author: 'Abigail Adams' }
  ];

  // ════════════════════════════════════════════
  //  SECTION 3 — CAPTCHA SHAPE DEFINITIONS
  // ════════════════════════════════════════════

  const CAPTCHA_SHAPES = [
    {
      id: 'tree', name: 'Pine Tree',
      draw(ctx, s) {
        ctx.beginPath();
        ctx.moveTo(s*.5, s*.06); ctx.lineTo(s*.28, s*.32); ctx.lineTo(s*.72, s*.32); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(s*.5, s*.18); ctx.lineTo(s*.2, s*.52); ctx.lineTo(s*.8, s*.52); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(s*.5, s*.32); ctx.lineTo(s*.13, s*.74); ctx.lineTo(s*.87, s*.74); ctx.closePath(); ctx.fill();
        ctx.fillRect(s*.4, s*.74, s*.2, s*.2);
      }
    },
    {
      id: 'snowflake', name: 'Snowflake',
      draw(ctx, s) {
        const cx = s*.5, cy = s*.5, len = s*.32;
        ctx.lineWidth = s*.06; ctx.strokeStyle = ctx.fillStyle; ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI/3)*i - Math.PI/2;
          const ex = cx+Math.cos(a)*len, ey = cy+Math.sin(a)*len;
          ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(ex,ey); ctx.stroke();
          for (let d = -1; d <= 1; d += 2) {
            const ba = a + d*Math.PI/4;
            const bx = cx+Math.cos(a)*len*.6, by = cy+Math.sin(a)*len*.6;
            ctx.beginPath(); ctx.moveTo(bx,by);
            ctx.lineTo(bx+Math.cos(ba)*len*.3, by+Math.sin(ba)*len*.3); ctx.stroke();
          }
        }
      }
    },
    {
      id: 'flag', name: 'Flag',
      draw(ctx, s) {
        ctx.fillRect(s*.18, s*.1, s*.06, s*.8);
        ctx.beginPath();
        ctx.moveTo(s*.24, s*.12);
        ctx.quadraticCurveTo(s*.45, s*.05, s*.55, s*.22);
        ctx.quadraticCurveTo(s*.65, s*.38, s*.85, s*.28);
        ctx.lineTo(s*.85, s*.52);
        ctx.quadraticCurveTo(s*.65, s*.62, s*.55, s*.48);
        ctx.quadraticCurveTo(s*.45, s*.34, s*.24, s*.42);
        ctx.closePath(); ctx.fill();
      }
    },
    {
      id: 'heart', name: 'Heart',
      draw(ctx, s) {
        ctx.beginPath();
        ctx.moveTo(s*.5, s*.3);
        ctx.bezierCurveTo(s*.5, s*.15, s*.15, s*.1, s*.15, s*.35);
        ctx.bezierCurveTo(s*.15, s*.55, s*.5, s*.8, s*.5, s*.88);
        ctx.bezierCurveTo(s*.5, s*.8, s*.85, s*.55, s*.85, s*.35);
        ctx.bezierCurveTo(s*.85, s*.1, s*.5, s*.15, s*.5, s*.3);
        ctx.closePath(); ctx.fill();
      }
    },
    {
      id: 'cloud', name: 'Cloud',
      draw(ctx, s) {
        ctx.beginPath();
        ctx.arc(s*.35, s*.52, s*.16, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(s*.52, s*.38, s*.19, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(s*.68, s*.48, s*.15, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(s*.5, s*.55, s*.18, 0, Math.PI*2); ctx.fill();
        ctx.fillRect(s*.19, s*.52, s*.64, s*.16);
      }
    },
    {
      id: 'moon', name: 'Crescent Moon',
      draw(ctx, s) {
        ctx.beginPath(); ctx.arc(s*.5, s*.5, s*.35, 0, Math.PI*2); ctx.fill();
        const saved = ctx.fillStyle;
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(s*.62, s*.42, s*.3, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = saved;
      }
    },
    {
      id: 'star', name: 'Star',
      draw(ctx, s) {
        const cx=s*.5, cy=s*.48, or=s*.38, ir=s*.15;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const oa = (Math.PI*2/5)*i - Math.PI/2;
          const ia = oa + Math.PI/5;
          ctx.lineTo(cx+Math.cos(oa)*or, cy+Math.sin(oa)*or);
          ctx.lineTo(cx+Math.cos(ia)*ir, cy+Math.sin(ia)*ir);
        }
        ctx.closePath(); ctx.fill();
      }
    },
    {
      id: 'gift', name: 'Gift Box',
      draw(ctx, s) {
        ctx.fillRect(s*.15, s*.4, s*.7, s*.5);
        ctx.fillRect(s*.12, s*.32, s*.76, s*.14);
        ctx.fillStyle = '#fff';
        ctx.fillRect(s*.46, s*.32, s*.08, s*.58);
        ctx.fillRect(s*.15, s*.5, s*.7, s*.08);
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(s*.38, s*.28, s*.1, Math.PI, 0); ctx.fill();
        ctx.beginPath();
        ctx.arc(s*.62, s*.28, s*.1, Math.PI, 0); ctx.fill();
      }
    },
    {
      id: 'lightning', name: 'Lightning',
      draw(ctx, s) {
        ctx.beginPath();
        ctx.moveTo(s*.55, s*.05);
        ctx.lineTo(s*.35, s*.42);
        ctx.lineTo(s*.52, s*.42);
        ctx.lineTo(s*.3, s*.95);
        ctx.lineTo(s*.58, s*.52);
        ctx.lineTo(s*.42, s*.52);
        ctx.lineTo(s*.65, s*.05);
        ctx.closePath(); ctx.fill();
      }
    },
    {
      id: 'car', name: 'Car',
      draw(ctx, s) {
        ctx.fillRect(s*.1, s*.45, s*.8, s*.22);
        ctx.beginPath();
        ctx.moveTo(s*.25, s*.45);
        ctx.lineTo(s*.35, s*.22);
        ctx.lineTo(s*.65, s*.22);
        ctx.lineTo(s*.78, s*.45);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(s*.3, s*.67, s*.09, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(s*.7, s*.67, s*.09, 0, Math.PI*2); ctx.fill();
      }
    },
    {
      id: 'umbrella', name: 'Umbrella',
      draw(ctx, s) {
        ctx.beginPath();
        ctx.arc(s*.5, s*.38, s*.34, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#fff';
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.arc(s*(.24+i*.18), s*.38, s*.08, Math.PI, 0); ctx.fill();
        }
        ctx.fillStyle = '#000';
        ctx.fillRect(s*.48, s*.35, s*.04, s*.42);
        ctx.beginPath();
        ctx.arc(s*.58, s*.77, s*.06, 0, Math.PI); ctx.stroke();
      }
    },
    {
      id: 'house', name: 'House',
      draw(ctx, s) {
        ctx.fillRect(s*.18, s*.48, s*.64, s*.44);
        ctx.beginPath();
        ctx.moveTo(s*.12, s*.48);
        ctx.lineTo(s*.5, s*.12);
        ctx.lineTo(s*.88, s*.48);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.fillRect(s*.38, s*.62, s*.24, s*.3);
        ctx.fillRect(s*.26, s*.54, s*.12, s*.12);
        ctx.fillRect(s*.62, s*.54, s*.12, s*.12);
      }
    }
  ];

  // ════════════════════════════════════════════
  //  SECTION 4 — CAPTCHA ENGINE
  // ════════════════════════════════════════════

  const CAPTCHA_CELL_SIZE = 100;
  const CAPTCHA_CARD_BG   = '#1e1e2e';

  /** Draw a clean shape icon on a canvas */
  function drawCleanIcon(canvas, shape) {
    const s = canvas.width;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, s, s);
    ctx.fillStyle = CAPTCHA_CARD_BG;
    ctx.fillRect(0, 0, s, s);

    // White paper area
    const pad = s * 0.1;
    ctx.fillStyle = '#ffffff';
    roundRect(ctx, pad, pad, s - pad*2, s - pad*2, s*0.06);
    ctx.fill();

    // Black shape
    ctx.save();
    ctx.fillStyle = '#000000';
    shape.draw(ctx, s);
    ctx.restore();
  }

  /** Draw a distorted shape icon on a canvas (gamefaucet.fun style) */
  function drawDistortedIcon(canvas, shape) {
    const s = canvas.width;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, s, s);

    // Dark background
    ctx.fillStyle = CAPTCHA_CARD_BG;
    ctx.fillRect(0, 0, s, s);

    // White paper area with wavy edges
    ctx.save();
    ctx.beginPath();
    const pad = s * 0.08;
    const waveAmp = s * 0.03;
    const waveFreq = 0.06 + Math.random() * 0.04;
    const phaseOffset = Math.random() * Math.PI * 2;

    // Top edge (wavy)
    for (let x = pad; x <= s - pad; x++) {
      const y = pad + Math.sin((x * waveFreq) + phaseOffset) * waveAmp;
      if (x === pad) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    // Right edge (wavy)
    for (let y = pad; y <= s - pad; y++) {
      const x = s - pad + Math.sin((y * waveFreq) + phaseOffset + 1) * waveAmp;
      ctx.lineTo(x, y);
    }
    // Bottom edge (wavy)
    for (let x = s - pad; x >= pad; x--) {
      const y = s - pad + Math.sin((x * waveFreq) + phaseOffset + 2) * waveAmp;
      ctx.lineTo(x, y);
    }
    // Left edge (wavy)
    for (let y = s - pad; y >= pad; y--) {
      const x = pad + Math.sin((y * waveFreq) + phaseOffset + 3) * waveAmp;
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    // Apply random rotation/flip transform before drawing shape
    ctx.save();
    const angle = [0, Math.PI/2, Math.PI, -Math.PI/2][Math.floor(Math.random()*4)];
    const flipX = Math.random() > 0.5 ? -1 : 1;
    ctx.translate(s/2, s/2);
    ctx.rotate(angle);
    ctx.scale(flipX, 1);
    ctx.translate(-s/2, -s/2);
    ctx.fillStyle = '#000000';
    shape.draw(ctx, s);
    ctx.restore();

    // Wave distortion via pixel manipulation
    const imgData = ctx.getImageData(0, 0, s, s);
    const copy = new Uint8ClampedArray(imgData.data);
    const distAmp = 3 + Math.random() * 4;
    const distFreq = 0.04 + Math.random() * 0.06;
    const distPhase = Math.random() * Math.PI * 2;

    for (let x = 0; x < s; x++) {
      const shift = Math.round(Math.sin(x * distFreq + distPhase) * distAmp);
      for (let y = 0; y < s; y++) {
        const srcY = y + shift;
        const dstIdx = (y * s + x) * 4;
        if (srcY >= 0 && srcY < s) {
          const srcIdx = (srcY * s + x) * 4;
          imgData.data[dstIdx]     = copy[srcIdx];
          imgData.data[dstIdx + 1] = copy[srcIdx + 1];
          imgData.data[dstIdx + 2] = copy[srcIdx + 2];
          imgData.data[dstIdx + 3] = copy[srcIdx + 3];
        } else {
          // Fill with card background color
          imgData.data[dstIdx]     = 30;
          imgData.data[dstIdx + 1] = 30;
          imgData.data[dstIdx + 2] = 46;
          imgData.data[dstIdx + 3] = 255;
        }
      }
    }
    ctx.putImageData(imgData, 0, 0);

    // Blob noise: random large circles in black and white
    const blobCount = 6 + Math.floor(Math.random() * 8);
    for (let i = 0; i < blobCount; i++) {
      ctx.beginPath();
      const bx = Math.random() * s;
      const by = Math.random() * s;
      const br = s * (0.03 + Math.random() * 0.08);
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.5)';
      ctx.fill();
    }

    // Fine pixel noise
    const noiseData = ctx.getImageData(0, 0, s, s);
    for (let i = 0; i < noiseData.data.length; i += 4) {
      if (Math.random() < 0.06) {
        const v = Math.random() > 0.5 ? 255 : 0;
        noiseData.data[i] = v;
        noiseData.data[i+1] = v;
        noiseData.data[i+2] = v;
      }
    }
    ctx.putImageData(noiseData, 0, 0);

    // Random crossing lines
    ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1 + Math.random() * 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random()*s, Math.random()*s);
      ctx.bezierCurveTo(Math.random()*s, Math.random()*s, Math.random()*s, Math.random()*s, Math.random()*s, Math.random()*s);
      ctx.stroke();
    }
  }

  /** Rounded rectangle helper */
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x+r, y);
    ctx.lineTo(x+w-r, y);
    ctx.quadraticCurveTo(x+w, y, x+w, y+r);
    ctx.lineTo(x+w, y+h-r);
    ctx.quadraticCurveTo(x+w, y+h, x+w-r, y+h);
    ctx.lineTo(x+r, y+h);
    ctx.quadraticCurveTo(x, y+h, x, y+h-r);
    ctx.lineTo(x, y+r);
    ctx.quadraticCurveTo(x, y, x+r, y);
    ctx.closePath();
  }

  /** Generate and show the CAPTCHA */
  function showCaptcha() {
    const overlay = document.getElementById('captchaOverlay');
    const grid    = document.getElementById('captchaGrid');
    const result  = document.getElementById('captchaResult');
    const nameEl  = document.getElementById('captchaTargetName');
    const refEl   = document.getElementById('captchaRefIcon');

    result.className = 'captcha-result hidden';
    result.textContent = '';
    grid.innerHTML = '';

    // Pick target + 7 distractors
    const shuffled = [...CAPTCHA_SHAPES].sort(() => Math.random() - 0.5);
    const target = shuffled[0];
    const distractors = shuffled.slice(1, 8);
    const cells = [target, ...distractors].sort(() => Math.random() - 0.5);

    nameEl.textContent = target.name;

    // Reference icon
    refEl.innerHTML = '';
    const refCanvas = document.createElement('canvas');
    refCanvas.width = refCanvas.height = 64;
    drawCleanIcon(refCanvas, target);
    refEl.appendChild(refCanvas);

    // Grid cells
    cells.forEach(shape => {
      const cell = document.createElement('div');
      cell.className = 'captcha-cell';
      const cvs = document.createElement('canvas');
      cvs.width = cvs.height = CAPTCHA_CELL_SIZE;
      drawDistortedIcon(cvs, shape);
      cell.appendChild(cvs);

      cell.addEventListener('click', () => {
        if (result.classList.contains('success')) return;
        if (shape.id === target.id) {
          cell.classList.add('correct');
          result.textContent = '✓ SUCCESSFUL!';
          result.className = 'captcha-result success';
          setTimeout(() => {
            overlay.classList.add('hidden');
          }, 1800);
        } else {
          cell.classList.add('wrong');
          setTimeout(() => cell.classList.remove('wrong'), 600);
        }
      });

      grid.appendChild(cell);
    });

    overlay.classList.remove('hidden');
  }

  // ════════════════════════════════════════════
  //  SECTION 5 — STAR BACKGROUND
  // ════════════════════════════════════════════

  function initStars() {
    const canvas = document.getElementById('starsCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h;
    const stars = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 200; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.3,
        twinkle: Math.random() * Math.PI * 2,
        speed: 0.005 + Math.random() * 0.02
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // Subtle nebula gradient
      const grd = ctx.createRadialGradient(w*0.3, h*0.4, 0, w*0.3, h*0.4, w*0.6);
      grd.addColorStop(0, 'rgba(127, 0, 255, 0.04)');
      grd.addColorStop(0.5, 'rgba(0, 242, 254, 0.02)');
      grd.addColorStop(1, 'transparent');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, w, h);

      for (const s of stars) {
        s.twinkle += s.speed;
        const alpha = 0.4 + Math.sin(s.twinkle) * 0.4;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  // ════════════════════════════════════════════
  //  SECTION 6 — SPACETIME FABRIC CANVAS
  // ════════════════════════════════════════════

  let spacetimeRAF = null;

  function initSpacetimeFabric(container) {
    if (spacetimeRAF) cancelAnimationFrame(spacetimeRAF);

    const canvas = container.querySelector('canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = canvas.width = container.clientWidth;
    let h = canvas.height = container.clientHeight;

    const gridSpacing = 30;
    let mouseX = -1000, mouseY = -1000;
    const singularities = [];

    container.addEventListener('mousemove', e => {
      const rect = container.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    });

    container.addEventListener('mouseleave', () => {
      mouseX = -1000; mouseY = -1000;
    });

    container.addEventListener('click', e => {
      const rect = container.getBoundingClientRect();
      singularities.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        mass: 2000 + Math.random() * 3000,
        age: 0
      });
      if (singularities.length > 5) singularities.shift();
    });

    function getDisplacement(px, py) {
      let dx = 0, dy = 0;

      // Mouse pull
      const mdx = px - mouseX, mdy = py - mouseY;
      const md = Math.sqrt(mdx*mdx + mdy*mdy) + 1;
      const mf = Math.min(2000 / (md*md) * 40, 25);
      dx -= (mdx / md) * mf;
      dy -= (mdy / md) * mf;

      // Singularity pulls
      for (const s of singularities) {
        const sdx = px - s.x, sdy = py - s.y;
        const sd = Math.sqrt(sdx*sdx + sdy*sdy) + 1;
        const sf = Math.min(s.mass / (sd*sd) * 30, 20);
        dx -= (sdx / sd) * sf;
        dy -= (sdy / sd) * sf;
      }
      return { dx, dy };
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // Draw grid
      ctx.strokeStyle = 'rgba(0, 242, 254, 0.15)';
      ctx.lineWidth = 0.8;

      // Horizontal lines
      for (let y = 0; y <= h; y += gridSpacing) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const d = getDisplacement(x, y);
          if (x === 0) ctx.moveTo(x + d.dx, y + d.dy);
          else ctx.lineTo(x + d.dx, y + d.dy);
        }
        ctx.stroke();
      }

      // Vertical lines
      for (let x = 0; x <= w; x += gridSpacing) {
        ctx.beginPath();
        for (let y = 0; y <= h; y += 3) {
          const d = getDisplacement(x, y);
          if (y === 0) ctx.moveTo(x + d.dx, y + d.dy);
          else ctx.lineTo(x + d.dx, y + d.dy);
        }
        ctx.stroke();
      }

      // Draw singularities as glowing dots
      for (const s of singularities) {
        s.age++;
        const grd = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 30);
        grd.addColorStop(0, 'rgba(255, 0, 127, 0.8)');
        grd.addColorStop(0.5, 'rgba(127, 0, 255, 0.3)');
        grd.addColorStop(1, 'transparent');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 30, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      spacetimeRAF = requestAnimationFrame(draw);
    }

    draw();
  }

  // ════════════════════════════════════════════
  //  SECTION 7 — SCALE SLIDER DATA
  // ════════════════════════════════════════════

  const SCALE_STOPS = [
    { val: 0,   exp: '10⁻³⁵ m', name: 'Planck Length', desc: 'The smallest meaningful length — where quantum gravity effects dominate and spacetime itself becomes a seething foam.' },
    { val: 10,  exp: '10⁻²⁰ m', name: 'Weak Force Range', desc: 'The range of the weak nuclear force, responsible for radioactive beta decay and neutrino interactions.' },
    { val: 20,  exp: '10⁻¹⁵ m', name: 'Proton Diameter', desc: 'A proton: three quarks bound by gluons via the strong nuclear force in a volume of roughly 1 femtometer.' },
    { val: 35,  exp: '10⁻¹⁰ m', name: 'Atom', desc: 'The hydrogen atom — an electron cloud orbiting a proton, governed by quantum mechanics and the Coulomb force.' },
    { val: 50,  exp: '10⁰ m', name: 'Human Scale', desc: 'The world of everyday experience — where classical mechanics, thermodynamics, and electromagnetism describe reality with exquisite accuracy.' },
    { val: 65,  exp: '10⁸ m', name: 'Planet Earth', desc: 'Earth: a rocky sphere of 12,742 km diameter, with a magnetic field, atmosphere, and the only known life in the universe.' },
    { val: 80,  exp: '10¹⁶ m', name: 'Light-Year', desc: 'The distance light travels in one year — about 9.46 trillion km. The nearest star system (Alpha Centauri) is 4.37 light-years away.' },
    { val: 100, exp: '10²⁶ m', name: 'Observable Universe', desc: 'The cosmic horizon: ~93 billion light-years across, containing ~2 trillion galaxies and ~10⁸⁰ atoms.' }
  ];

  function getScaleInfo(val) {
    let closest = SCALE_STOPS[0];
    let minDist = Infinity;
    for (const stop of SCALE_STOPS) {
      const d = Math.abs(stop.val - val);
      if (d < minDist) { minDist = d; closest = stop; }
    }
    return closest;
  }

  // ════════════════════════════════════════════
  //  SECTION 8 — YOUTUBE OVERLAY
  // ════════════════════════════════════════════

  function initYouTubeOverlay() {
    const container = document.querySelector('.video-container');
    const overlay   = document.querySelector('.video-overlay');
    const playBtn   = document.getElementById('floatingPlayBtn');

    if (!container || !overlay || !playBtn) return;

    // Desktop hover & glide movement
    container.addEventListener('mousemove', e => {
      if (window.innerWidth > 768) {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        playBtn.style.left = x + 'px';
        playBtn.style.top  = y + 'px';
        playBtn.classList.add('visible');
      }
    });

    container.addEventListener('mouseleave', () => {
      if (window.innerWidth > 768) {
        playBtn.classList.remove('visible');
      }
    });

    // Unmute and start full video mode
    function playAndUnmute() {
      overlay.classList.add('hidden');
      container.classList.add('playing');
      playBtn.classList.remove('visible');

      const video = container.querySelector('video');
      if (video) {
        video.muted = false;
        video.currentTime = 0; // Restart from beginning when clicked
        video.play().catch(err => console.error("Video play error:", err));
      }
    }

    // Autoplay recovery for strict local browser policies
    const video = container.querySelector('video');
    if (video) {
      // Try playing immediately
      video.play().catch(err => {
        console.log("Autoplay blocked. Registering interaction listeners...", err);
        const forcePlay = () => {
          video.play().then(() => {
            console.log("Autoplay successfully recovered on interaction!");
          }).catch(e => console.log("Play failed:", e));
          
          window.removeEventListener('mousemove', forcePlay);
          window.removeEventListener('touchstart', forcePlay);
          window.removeEventListener('click', forcePlay);
        };
        
        window.addEventListener('mousemove', forcePlay);
        window.addEventListener('touchstart', forcePlay);
        window.addEventListener('click', forcePlay);
      });
    }

    overlay.addEventListener('click', playAndUnmute);

    // Mobile touch interaction
    if (window.innerWidth <= 768) {
      // 1. Position playBtn randomly initially within bounds (20% to 80%)
      playBtn.style.left = (20 + Math.random() * 60) + '%';
      playBtn.style.top  = (20 + Math.random() * 60) + '%';
      playBtn.classList.add('visible');

      // 2. Track touch events for gliding inside video container
      let isDragging = false;
      let startX = 0, startY = 0;
      const dragThreshold = 6;

      container.addEventListener('touchstart', e => {
        isDragging = false;
        const touch = e.touches[0];
        startX = touch.clientX;
        startY = touch.clientY;
      }, { passive: true });

      container.addEventListener('touchmove', e => {
        const touch = e.touches[0];
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;
        
        if (Math.abs(dx) > dragThreshold || Math.abs(dy) > dragThreshold) {
          isDragging = true;
        }

        const rect = container.getBoundingClientRect();
        let x = touch.clientX - rect.left;
        let y = touch.clientY - rect.top;

        // Constrain coordinates within video bounds
        x = Math.max(0, Math.min(rect.width, x));
        y = Math.max(0, Math.min(rect.height, y));

        playBtn.style.left = x + 'px';
        playBtn.style.top  = y + 'px';
      }, { passive: true });

      container.addEventListener('touchend', e => {
        if (!isDragging) {
          playAndUnmute();
        }
      });
    }
  }

  // ════════════════════════════════════════════
  //  SECTION 9 — ROUTER & VIEWS
  // ════════════════════════════════════════════

  const app = document.getElementById('app');

  function navigate(hash) {
    window.location.hash = hash;
  }

  function route() {
    const hash = window.location.hash || '#/';

    if (hash.startsWith('#/topic/')) {
      const id = hash.replace('#/topic/', '');
      renderWebY(id);
    } else if (hash === '#/learner') {
      renderLearner();
    } else {
      renderWebX();
    }
  }

  window.addEventListener('hashchange', route);

  // ── Web X ──
  function renderWebX() {
    if (spacetimeRAF) cancelAnimationFrame(spacetimeRAF);

    app.innerHTML = `
      <div class="hero">
        <h1 class="hero-title">QUANTUM GRAVITY CHRONICLES</h1>
        <p class="hero-subtitle">Journey through the deepest mysteries of spacetime, from the quantum foam at the Planck scale to the curvature of the cosmos.</p>
      </div>

      <div class="search-container">
        <span class="search-icon">🔍</span>
        <input type="text" class="search-input" id="searchInput" placeholder="Search topics...">
      </div>

      <!-- Interactive Spacetime Fabric -->
      <div class="interactive-section">
        <div class="section-label">Interactive Spacetime Fabric</div>
        <div class="spacetime-wrap" id="spacetimeContainer">
          <canvas></canvas>
          <span class="spacetime-hint">Move mouse to warp · Click to spawn singularities</span>
        </div>
      </div>

      <!-- Scale of the Universe Slider -->
      <div class="interactive-section">
        <div class="section-label">Scale of the Universe</div>
        <div class="scale-slider-wrap">
          <input type="range" class="scale-slider" id="scaleSlider" min="0" max="100" value="50">
          <div class="scale-labels">
            <span>10⁻³⁵ m (Planck)</span>
            <span>10²⁶ m (Observable Universe)</span>
          </div>
          <div class="scale-display">
            <div class="scale-value" id="scaleValue">10⁰ m</div>
            <div class="scale-desc" id="scaleDesc">Human Scale — The world of everyday experience.</div>
          </div>
        </div>
      </div>

      <!-- Info panels -->
      <div class="info-panels">
        <div class="info-card">
          <h4>🌀 What is Quantum Gravity?</h4>
          <p>Quantum gravity seeks to unify Einstein's General Relativity (gravity as curved spacetime) with Quantum Mechanics (the physics of atoms and particles). At the Planck scale (~10⁻³⁵ m), both theories collide — and neither alone can describe reality.</p>
        </div>
        <div class="info-card">
          <h4>🧮 The Planck Scale</h4>
          <p>At the Planck length (<span class="equation-inline">l_P = √(ℏG/c³) ≈ 1.616 × 10⁻³⁵ m</span>), quantum fluctuations of spacetime become dominant. Space itself may be discrete, foamy, or fundamentally different from the smooth fabric described by GR.</p>
        </div>
        <div class="info-card">
          <h4>⚖️ The Incompatibility</h4>
          <p>Applying quantum field theory techniques to gravity leads to infinities that cannot be tamed by renormalization. This "non-renormalizability" signals that general relativity is an effective theory that breaks down at very high energies.</p>
        </div>
        <div class="info-card">
          <h4>🔮 Leading Approaches</h4>
          <p>String Theory, Loop Quantum Gravity, Causal Dynamical Triangulations, Asymptotic Safety, and Causal Sets are among the approaches physicists are pursuing. Each offers a different vision of what spacetime fundamentally is.</p>
        </div>
      </div>

      <!-- YouTube Video -->
      <div class="video-section">
        <div class="section-label">Featured: Quantum Gravity Explained</div>
        <div class="video-container" id="videoContainer">
          <video id="promoVideo" autoplay loop muted playsinline style="width: 100%; height: 100%; object-fit: cover; transition: opacity 0.5s ease;">
            <source src="https://assets.mixkit.co/videos/preview/mixkit-nebula-in-outer-space-40615-large.mp4" type="video/mp4">
            Your browser does not support the video tag.
          </video>
          <div class="video-overlay" id="videoOverlay">
            <img class="video-thumb" src="https://img.youtube.com/vi/5F58OuvwhK4/maxresdefault.jpg" alt="Video thumbnail" onerror="this.style.display='none'">
          </div>
          <div class="floating-play-btn" id="floatingPlayBtn">\u25B6  PLAY</div>
        </div>
      </div>

      <!-- Topic Cards -->
      <div class="topics-section">
        <div class="section-label">Explore the Fundamentals</div>
        <div class="topics-grid" id="topicsGrid">
          ${TOPICS.map(t => `
            <div class="topic-card" data-id="${t.id}">
              <span class="topic-icon">${t.icon}</span>
              <h3>${t.title}</h3>
              <p>${t.summary}</p>
              <span class="topic-tag">${t.tag}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <footer class="footer">
        Quantum Gravity Chronicles \u2022 Built with curiosity and code by Rishabh Singh \u2022 2026
      </footer>
    `;

    // ── Init interactive elements ──
    // Spacetime fabric
    const stContainer = document.getElementById('spacetimeContainer');
    if (stContainer) {
      setTimeout(() => initSpacetimeFabric(stContainer), 100);
    }

    // Scale slider
    const slider = document.getElementById('scaleSlider');
    const scaleVal = document.getElementById('scaleValue');
    const scaleDesc = document.getElementById('scaleDesc');
    if (slider) {
      slider.addEventListener('input', () => {
        const info = getScaleInfo(parseInt(slider.value));
        scaleVal.textContent = info.exp;
        scaleDesc.textContent = `${info.name} — ${info.desc}`;
      });
    }

    // YouTube overlay
    setTimeout(() => initYouTubeOverlay(), 200);

    // Search filter & AI Search Core
    const searchInput = document.getElementById('searchInput');
    const aiPanel = document.getElementById('aiResponsePanel');
    
    // Quantum AI Response Database
    const AI_RESPONSES = {
      string: {
        title: "String Theory Analysis",
        text: "String Theory replaces point-like zero-dimensional particles with vibrating one-dimensional strings. The vibration frequencies yield specific particles like quarks, photons, and crucially, the spin-2 graviton. It mathematically merges relativity and quantum physics but requires 10 or 11 spacetime dimensions.",
        topicId: "string-theory"
      },
      loop: {
        title: "Loop Quantum Gravity (LQG) Analysis",
        text: "Loop Quantum Gravity quantizes spacetime itself. Space is not an empty background box, but a net of interconnected loops. At the Planck scale, space consists of discrete 'grains' or pixels of volume (~10^-99 cm^3). Spacetime is drawn as a spin network evolving into a spin foam.",
        topicId: "loop-quantum-gravity"
      },
      gravity: {
        title: "Spacetime Gravity Unification",
        text: "Gravity is not a physical pull, but the geometric warping of spacetime coordinates. Unifying this geometric curvature (General Relativity) with subatomic particle exchange (Quantum Mechanics) is the ultimate goal of Quantum Gravity. Near singularities (black holes), both frameworks must unify.",
        topicId: "general-relativity"
      },
      relativity: {
        title: "General Relativity Coordinate Field",
        text: "General Relativity describes gravity as curved spacetime. Mass-energy tells spacetime how to curve, and curved spacetime tells mass how to move. This framework is smooth and continuous, clashing with the discrete, probabilistic mechanics of quantum physics.",
        topicId: "general-relativity"
      },
      maxwell: {
        title: "Maxwell's Electromagnetic Field Theory",
        text: "Maxwell's Equations unify electricity and magnetism. In unified field theories, electromagnetism and gravity are combined. In general relativity, electromagnetic energy curves spacetime, demonstrating that electromagnetism acts as a secondary gravitational source.",
        topicId: "maxwells-equations"
      },
      hawking: {
        title: "Hawking Evaporation & Radiation",
        text: "Hawking Radiation is the quantum evaporation of black holes. Near the event horizon, vacuum quantum fluctuations create particle-antiparticle pairs. One falls inside the horizon, and the other escapes. The escaping particle creates thermal radiation, causing black holes to shrink.",
        topicId: "hawking-radiation"
      },
      quantum: {
        title: "Quantum Mechanics & Superposition",
        text: "Quantum Mechanics explains physics at atomic scales. Particles exist in probabilistic wavefunctions and superpositions until measured. Integrating quantum fields with a fluctuating spacetime fabric requires quantizing gravity itself.",
        topicId: "quantum-mechanics"
      },
      planck: {
        title: "Planck Scale Quantum Foam",
        text: "The Planck length (~1.6 x 10^-35 meters) is the absolute limit of space. Below this scale, spacetime ceases to be smooth. Quantum uncertainty causes coordinates to fluctuate wildly, turning spacetime into a bubbling quantum foam of fluctuating geometry.",
        topicId: "planck-scale"
      }
    };

    let typeInterval = null;
    function triggerAISearch(query) {
      if (!aiPanel) return;
      aiPanel.classList.remove('hidden');
      aiPanel.classList.add('visible');
      clearInterval(typeInterval);

      // Analyze keyword weights
      let matchedKey = null;
      const q = query.toLowerCase();
      if (q.includes("string") || q.includes("susy") || q.includes("dimension")) matchedKey = "string";
      else if (q.includes("loop") || q.includes("lqg") || q.includes("discrete") || q.includes("foam")) matchedKey = "loop";
      else if (q.includes("maxwell") || q.includes("magnet") || q.includes("electric")) matchedKey = "maxwell";
      else if (q.includes("hawking") || q.includes("evap") || q.includes("hole")) matchedKey = "hawking";
      else if (q.includes("quantum") || q.includes("wave") || q.includes("mechanic")) matchedKey = "quantum";
      else if (q.includes("planck") || q.includes("foam") || q.includes("scale")) matchedKey = "planck";
      else if (q.includes("relativity") || q.includes("einstein") || q.includes("coordinate")) matchedKey = "relativity";
      else if (q.includes("gravit")) matchedKey = "gravity";

      let responseTitle = "Quantum AI Cognitive Processor";
      let responseText = "Analyzing spacetime data... No explicit quantum match found. Please search for specific terms like 'String Theory', 'Loop Quantum Gravity', 'Maxwell', 'Planck Scale', or 'Hawking Radiation'.";
      let topicLink = "";

      if (matchedKey && AI_RESPONSES[matchedKey]) {
        const resp = AI_RESPONSES[matchedKey];
        responseTitle = resp.title;
        responseText = resp.text;
        topicLink = `<div class="ai-link" onclick="window.location.hash='#/topic/${resp.topicId}'">?? Jump to full: <strong>${resp.title.split(' ')[0]}</strong> ?</div>`;
      }

      aiPanel.innerHTML = `
        <div class="ai-header">
          <span class="ai-status-dot"></span>
          <span class="ai-header-title">${responseTitle}</span>
        </div>
        <div class="ai-body">
          <div class="ai-text" id="aiResponseText"></div>
          <div class="ai-recs" id="aiRecs">${topicLink}</div>
        </div>
      `;

      // Typewriter animation
      const textEl = document.getElementById('aiResponseText');
      let idx = 0;
      typeInterval = setInterval(() => {
        if (idx < responseText.length) {
          textEl.textContent += responseText.charAt(idx);
          idx++;
        } else {
          clearInterval(typeInterval);
        }
      }, 15);
    }

    if (searchInput) {
      // Filter cards on typing
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.toLowerCase();
        document.querySelectorAll('.topic-card').forEach(card => {
          const text = card.textContent.toLowerCase();
          card.style.display = text.includes(q) ? '' : 'none';
        });
        if (q === "") {
          if (aiPanel) {
            aiPanel.classList.add('hidden');
            aiPanel.classList.remove('visible');
          }
        }
      });

      // Press Enter to ask AI
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const query = searchInput.value.trim();
          if (query.length > 0) {
            triggerAISearch(query);
          }
        }
      });
    }

    // Card clicks
    document.querySelectorAll('.topic-card').forEach(card => {
      card.addEventListener('click', () => {
        navigate('#/topic/' + card.dataset.id);
      });
    });
  }

  // ── Web Y ──
  function renderWebY(topicId) {
    if (spacetimeRAF) cancelAnimationFrame(spacetimeRAF);

    const topic = TOPICS.find(t => t.id === topicId);
    if (!topic) { navigate('#/'); return; }

    app.innerHTML = `
      <div class="detail-page fade-in">
        <nav class="detail-nav">
          <button class="btn-learner" id="btnLearner">🎓 Learner</button>
          <button class="btn-thinker" id="btnThinker">🧠 Thinker</button>
          <button class="btn-back" id="btnBack">← Back to Hub</button>
        </nav>
        <h1 class="detail-title">${topic.icon} ${topic.title}</h1>
        <p class="detail-meta">${topic.tag} · Deep Exploration</p>
        <div class="detail-content">
          ${topic.content}
        </div>
        <footer class="footer">
        Quantum Gravity Chronicles \u2022 Built with curiosity and code by Rishabh Singh \u2022 2026
      </footer>
      </div>
    `;

    // Learner button → same tab
    document.getElementById('btnLearner').addEventListener('click', () => {
      navigate('#/learner');
    });

    // Thinker button → new tab (Web Z)
    document.getElementById('btnThinker').addEventListener('click', () => {
      window.open('thinker.html', '_blank');
    });

    // Back button
    document.getElementById('btnBack').addEventListener('click', () => {
      navigate('#/');
    });
  }

  // ── Learner ──
  function renderLearner() {
    if (spacetimeRAF) cancelAnimationFrame(spacetimeRAF);

    app.innerHTML = `
      <div class="learner-page fade-in">
        <div class="learner-title">Wisdom for the Curious Mind</div>
        <div class="quote-carousel" id="quoteCarousel">
          ${LEARNER_QUOTES.map((q, i) => `
            <div class="quote-slide ${i === 0 ? 'active' : ''}" data-idx="${i}">
              <p class="quote-text-large">${q.text}</p>
              <p class="quote-author-large">— ${q.author}</p>
            </div>
          `).join('')}
        </div>
        <div class="quote-dots" id="quoteDots">
          ${LEARNER_QUOTES.map((_, i) => `
            <button class="quote-dot ${i === 0 ? 'active' : ''}" data-idx="${i}"></button>
          `).join('')}
        </div>
        <div style="margin-top:50px;">
          <button class="btn-back" id="btnBackLearner">← Back</button>
        </div>
      </div>
    `;

    let currentSlide = 0;
    const slides = document.querySelectorAll('.quote-slide');
    const dots = document.querySelectorAll('.quote-dot');

    function goToSlide(n) {
      slides.forEach(s => s.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      slides[n].classList.add('active');
      dots[n].classList.add('active');
      currentSlide = n;
    }

    dots.forEach(dot => {
      dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.idx)));
    });

    // Auto-advance every 5 seconds
    const autoInterval = setInterval(() => {
      goToSlide((currentSlide + 1) % slides.length);
    }, 5000);

    document.getElementById('btnBackLearner').addEventListener('click', () => {
      clearInterval(autoInterval);
      window.history.back();
    });
  }

  // ════════════════════════════════════════════
  //  SECTION 10 — BROADCAST CHANNEL LISTENER
  // ════════════════════════════════════════════

  const channel = new BroadcastChannel('quantum-gravity-wiki');

  channel.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'beep-ended') {
      // Show CAPTCHA on Web Y when the beep from Web Z ends
      showCaptcha();
    }
  });

  // ════════════════════════════════════════════
  //  SECTION 11 — INITIALIZATION
  // ════════════════════════════════════════════

  document.addEventListener('DOMContentLoaded', () => {
    initStars();
    route();
  });

})();
