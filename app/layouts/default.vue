<template>
  <q-layout view="lHh Lpr lFf">
    
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title class="flex flex-center">
  <div class="flex items-center">
    <img 
      src="/img/logo.png" 
      alt="Logo Sistema" 
      style="height: 40px; max-width: 150px; object-fit: contain;"
      class="q-mr-sm"
    >
    <div class="text-weight-bold gt-xs">MI SISTEMA</div>
  </div>
</q-toolbar-title>

        <q-btn flat round dense icon="account_circle">
          <q-menu auto-close transition-show="scale" transition-hide="scale">
            <q-list style="min-width: 150px">
              <q-item clickable v-ripple to="/perfil/password">
                <q-item-section avatar>
                  <q-icon name="vpn_key" />
                </q-item-section>
                <q-item-section>Cambiar Contraseña</q-item-section>
              </q-item>
              
              <q-separator />

              <q-item clickable v-ripple @click="logout" class="text-negative">
                <q-item-section avatar>
                  <q-icon name="logout" color="negative" />
                </q-item-section>
                <q-item-section>Cerrar Sesión</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
      class="bg-grey-1"
    >
      <q-list>
        <q-item-label header>Navegación</q-item-label>

        <q-item clickable v-ripple to="/">
          <q-item-section avatar>
            <q-icon name="dashboard" />
          </q-item-section>
          <q-item-section>Panel Principal</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/usuarios">
          <q-item-section avatar>
            <q-icon name="people" />
          </q-item-section>
          <q-item-section>Usuarios</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <NuxtPage />
    </q-page-container>

  </q-layout>
</template>

<script setup>
import { ref } from 'vue'

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

function logout() {
  const token = useCookie('auth_token')
  token.value = null 
  navigateTo('/login') 
}
</script>

<style scoped>
/* Puedes personalizar colores o espaciados aquí si es necesario */
</style>