<template>
  <section class="main-view">
    <p class="home-over-title">{{ overTitle }}</p>
    <h1 class="home-title">{{ title }}</h1>
    <h2 v-if="subtitle" class="home-under-title" v-html="subtitle"></h2>
    <!--v-html så <br> virker-->
    <slot></slot>
  </section>
</template>

<script setup>
defineProps({
  overTitle: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' }, //siden subtitle ikke altid er brugt så den ikk required
})
</script>

<style scoped>
.main-view {
  width: 90%;
  max-width: 1500px;
  height: 100%;
  min-width: 300px;
  margin: 0 auto;
}
.home-over-title {
  margin: 0;
  padding-top: var(--big-margin);
  font-size: var(--font-size-small);
  line-height: 100%;
}
.home-title {
  margin: 0;
  padding-top: var(--small-margin);
  font-size: var(--font-size-big);
  font-family: 'Indie Flower', cursive;
  line-height: 100%;
  font-weight: 400;
  text-shadow: 1px 1px 4px black;
  color: var(--title-color);
}
.home-under-title {
  margin: 0;
  padding-top: var(--medium-margin);
  font-size: var(--font-size-medium);
  font-weight: 400;
  margin-bottom: 50px;
}
@media (max-width: 980px) {
  .home-under-title {
    font-size: clamp(32.3px, 4.9vw, 48px) !important;
  }
}
@media (max-width: 800px) {
  .home-title {
    font-size: clamp(32px, 20.87vw, 128px);
  }
}
</style>
