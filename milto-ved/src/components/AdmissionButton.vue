

<template>
  <router-link to="/" class="pulse-button">
    <span class="text-white font-bold">ЗАПИСЬ</span>
    <span class="pulse-button__rings"></span>
    <span class="pulse-button__rings"></span>
    <span class="pulse-button__rings"></span>

  </router-link>
</template>

<script setup lang="ts">

</script>

<style scoped>
.pulse-button {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;

  /* ИЗМЕНЕНИЯ ТУТ: */
  width: 140px;         /* Увеличили ширину, чтобы прямоугольник выглядел пропорционально и поместился текст */
  height: 50px;         /* Уменьшили высоту для классического вида кнопки */
  border-radius: 25px;   /* Сделали углы просто скругленными (вместо 40px) */

  padding: 10px;
  border: none;
  background: #EE760E;
  box-shadow: 0 5px 35px rgba(0, 0, 0, 0.2);
  position: relative;
  cursor: pointer;
  outline: none;
  z-index: 1;
}

.pulse-button__rings {
  border: 1px solid #EE760E;
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  height: auto;
  width: auto;

  border-radius: 25px;

  animation-duration: 5.0s;
  animation-name: pulse_1;
  animation-iteration-count: infinite;
  z-index: -1;
}


.pulse-button__rings:nth-child(2) {
  animation-name: pulse_2;
}

.pulse-button__rings:nth-child(3) {
  animation-name: pulse_3;
}

@keyframes pulse_1 {
  from { opacity: 1; transform: scale(0.95, 0.95); }
  to { opacity: 0; transform: scale(1.15, 1.25); }
}

@keyframes pulse_2 {
  from { opacity: 1; transform: scale(0.95, 0.95); }
  to { opacity: 0; transform: scale(1.2, 1.35); }
}

@keyframes pulse_3 {
  from { opacity: 1; transform: scale(0.95, 0.95); }
  to { opacity: 0; transform: scale(1.25, 1.45); }
}

</style>