<template>
  <div class="dot-field" aria-hidden="true">
    <svg viewBox="0 0 520 420" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle class="dot-field__ring" cx="268" cy="208" r="176" />
      <circle class="dot-field__ring dot-field__ring--dashed" cx="268" cy="208" r="112" />
      <circle class="dot-field__ring" cx="268" cy="208" r="58" />

      <g class="dot-field__lines">
        <path d="M78 116 186 72 306 132 420 82" />
        <path d="M186 72 236 206 138 300 68 258" />
        <path d="M306 132 356 272 438 330" />
        <path d="M236 206 356 272M306 132 236 206M138 300 236 206" />
      </g>

      <g class="dot-field__nodes">
        <circle cx="78" cy="116" r="3.5" />
        <circle cx="186" cy="72" r="5" />
        <circle cx="306" cy="132" r="4" />
        <circle cx="420" cy="82" r="5" />
        <circle cx="138" cy="300" r="3.5" />
        <circle cx="68" cy="258" r="3" />
        <circle cx="356" cy="272" r="5" />
        <circle cx="438" cy="330" r="3.5" />
        <circle class="dot-field__core" cx="236" cy="206" r="8" />
        <circle class="dot-field__core-halo" cx="236" cy="206" r="18" />
      </g>

      <g class="dot-field__labels">
        <text x="200" y="55">Claude</text>
        <text x="428" y="65">Grok</text>
        <text x="366" y="294">Cursor</text>
        <text x="440" y="352">Runway</text>
      </g>
    </svg>
    <span class="dot-field__caption">20 dots · 8 constellations</span>
  </div>
</template>
