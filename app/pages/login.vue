<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <q-page class="flex flex-center bg-primary-gradient">
        
        <q-card class="q-pa-md shadow-24 login-card">
          <q-card-section class="text-center">
            <q-avatar size="120px" class="shadow-10 bg-white">
              <img src="/img/logo1.png" alt="Logotipo del Sistema">
            </q-avatar>

            <div class="text-h5 q-mt-md text-weight-bold text-primary">
              Bienvenido
            </div>
            <div class="text-subtitle2 text-grey-7">
              Ingresa al sistema de gestión
            </div>
          </q-card-section>

          <q-card-section class="q-gutter-md">
            <q-input v-model="formulario.usuario" label="Usuario" outlined dense>
              <template v-slot:prepend><q-icon name="person" /></template>
            </q-input>

            <q-input 
              v-model="formulario.password" 
              label="Contraseña" 
              :type="isPwd ? 'password' : 'text'" 
              outlined 
              dense
            >
              <template v-slot:prepend><q-icon name="lock" /></template>
              <template v-slot:append>
                <q-icon 
                  :name="isPwd ? 'visibility_off' : 'visibility'" 
                  class="cursor-pointer" 
                  @click="isPwd = !isPwd" 
                />
              </template>
            </q-input>
          </q-card-section>

          <q-card-actions class="q-px-md q-pb-lg">
            <q-btn 
              unelevated 
              color="primary" 
              size="lg" 
              class="full-width" 
              label="Entrar" 
              @click="handleLogin" 
            />
          </q-card-actions>
        </q-card>

      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
const config = useRuntimeConfig()

definePageMeta({
  layout: false
})

const router = useRouter()
const isPwd = ref(true)
const formulario = reactive({
  usuario: '',
  password: ''
})
const token = useCookie('auth_token', {
  maxAge: 60 * 60 * 24, // 24 horas
  path: '/'             // Disponible en toda la app
})

async function handleLogin() {
  if (!formulario.usuario || !formulario.password) {
    alert("Por favor rellena los campos")
    return
  }

  try {
    // Usamos $fetch con la URL de tu runtimeConfig
    const data = await $fetch(`${config.public.apiBase}/token/`, {
      method: 'POST',
      body: {
        username: formulario.usuario,
        password: formulario.password
      }
    })

    if (data.access) {
      // Guardamos el token en la cookie
      token.value = data.access
      
      // Redirigimos al Home
      router.push('/home')
    }
  } catch (error) {
    console.error("Error en login:", error)
    alert("Credenciales incorrectas o error de servidor")
  }
}
</script>

<style scoped>
.login-card {
  width: 100%;
  max-width: 400px;
  border-radius: 20px;
}

.bg-primary-gradient {
  background: linear-gradient(135deg, #1976D2 0%, #0D47A1 100%) !important;
}

/* Para que la imagen del logo no se vea deformada */
.q-avatar img {
  object-fit: contain;
  padding: 8px; /* Ajusta este padding si el logo toca los bordes del círculo */
}
</style>