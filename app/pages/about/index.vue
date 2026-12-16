<script setup lang="ts">
import '~/assets/css/pages/about.css'

useYoastSeoForPath('/about')

useAboutPageScripts()
</script>

<template>
  <AboutHero />
  <HomeFrameSpacer />
  <AboutCompany />
  <HomeFrameSpacer />
  <AboutPrinciples />
  <HomeFrameSpacer />
  <AboutInfrastructure />
  <HomeFrameSpacer />
  <AboutDocuments />
  <HomeFrameSpacer />
  <AboutPartners />
  <HomeFrameSpacer />
  <AboutTeam />
  <HomeFrameSpacer />
  <AboutCareers />
  <HomeFrameSpacer />
  <AboutRequisites />
  <HomeFrameSpacer />
  <HomeContact id-prefix="about-contact-" />
</template>