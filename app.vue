<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style>

.app-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 16px;
}



* {
    -webkit-tap-highlight-color: transparent;
}

*,
*::after,
*::before {
  box-sizing: border-box;
}

a {
  text-decoration: none;
}

a, h1, h2, h3,h4, p, ul, li {
  margin: 0;
  padding: 0;
  list-style: none;
  
}

@font-face {
    font-family: 'DolomanPavljenkoLight'; 
    src: url('assets/fonts/DolomanPavljenkoLight.woff2') format('woff2'),
         url('assets/fonts/DolomanPavljenkoLight.woff') format('woff'),
         url('assets/fonts/DolomanPavljenkoLight.ttf') format('truetype'),
         url('assets/fonts/DolomanPavljenko.otf') format('opentype');
    font-weight: normal;
    font-style: normal;
    font-display: swap;
}

@font-face {
    font-family: 'FuturaRoundBold'; /* Название вашего шрифта */
    src: url('assets/fonts/FuturaRoundBold.ttf') format('truetype');
    font-weight: normal;
    font-style: normal;
    font-display: swap;
}

</style>