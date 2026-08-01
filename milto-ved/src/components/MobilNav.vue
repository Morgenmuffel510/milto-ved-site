

<template>
  <button class="md:hidden cursor-pointer" @click="openMenu">
    <img src="/icons/menu.png" alt="Открыть меню" class="w-[30px]">
  </button>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed z-50 top-0 bottom-0 left-0 right-0 bg-main px-12 py-14 bg-secondary/85">
      <div class="w-full flex flex-row justify-end pb-20">
        <button @click="closeMenu()" class="cursor-pointer">
          <img src="/icons/close.png" alt="Закрыть меню" class="w-[30px]">
        </button>
      </div>
      <nav class="text-2xl flex flex-col items-center">
        <ul >
          <li class="pb-10">
            <router-link to="/" class=" text-2xl text-white font-bold" @click="closeMenu()">Главная</router-link>
          </li>
          <li class="pb-10">
            <router-link to="/"  @click="closeMenu()" class="text-2xl text-white font-bold">
              О нас
            </router-link>
          </li>
          <li class="pb-10">
            <router-link to="/"  @click="closeMenu()" class="text-2xl text-white font-bold">
              Услуги и цены
            </router-link>
          </li>
          <li class="pb-10">
            <router-link to="/"  @click="closeMenu()" class="text-2xl text-white font-bold">
              Контакты
            </router-link>
          </li>
        </ul>
      </nav>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import {ref} from "vue";

const isOpen = ref(false);

function openMenu () {
  isOpen.value = true;
}

function closeMenu () {
  isOpen.value = false;
}

</script>

<style scoped>

</style>