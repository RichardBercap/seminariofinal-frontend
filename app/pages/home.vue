<template>
  <q-page padding class="bg-grey-2">
    <div class="text-h5 q-mb-md text-weight-bold text-primary">
      Panel de Control
    </div>

    <div class="row q-col-gutter-md">
      <div 
        v-for="opcion in opciones" 
        :key="opcion.nombre" 
        class="col-6 col-sm-4 col-md-3"
      >
        <q-card 
          v-ripple 
          class="my-menu-card cursor-pointer text-center q-hoverable"
          @click="$router.push(opcion.ruta)"
        >
          <div class="q-focus-helper"></div>
          
          <q-card-section class="q-py-xl">
            <q-icon 
              :name="opcion.icono" 
              size="64px" 
              :class="`text-${opcion.color}`" 
            />
            
            <div class="text-subtitle1 q-mt-md text-weight-medium text-grey-9">
              {{ opcion.nombre }}
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
// Definimos las opciones del menú aquí para que sea fácil de mantener
const opciones = [
  { 
    nombre: 'Datasets', 
    icono: 'inventory_2', 
    ruta: '/datasets', 
    color: 'green' 
  },
  { 
    nombre: 'Carreras', 
    icono: 'group', 
    ruta: '/career', 
    color: 'primary' 
  },
  { 
    nombre: 'Configuración', 
    icono: 'settings', 
    ruta: '/configuracion', 
    color: 'secondary' 
  },
  { 
    nombre: 'Reportes', 
    icono: 'assessment', 
    ruta: '/reportes', 
    color: 'orange' 
  },
  
]
</script>

<style scoped>
.my-menu-card {
  transition: transform 0.2s, box-shadow 0.2s;
  border-radius: 12px;
}

/* Efecto al pasar el mouse (Hover) */
.my-menu-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}
</style>