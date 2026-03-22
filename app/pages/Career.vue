<template>
  <q-page class="q-pa-md">
    <q-card>
      <q-card-section class="row items-center">
        <div class="text-h6">Gestión de Carreras</div>
        <q-space />
        <q-btn color="primary" label="Nueva Carrera" icon="add" @click="mostrarDialogo = true" />
      </q-card-section>

      <q-table
        :rows="carreras"
        :columns="columnas"
        row-key="id"
        flat
        bordered
        :loading="loading"
      >
        <template v-slot:body-cell-actions="props">
          <q-td :props="props">
            <q-btn flat round color="blue" icon="edit" @click="editarCarrera(props.row)" />
            <q-btn flat round color="negative" icon="delete" @click="eliminarCarrera(props.row.id)" />
          </q-td>
        </template>
      </q-table>
    </q-card>

    <q-dialog v-show="mostrarDialogo" v-model="mostrarDialogo">
      <q-card style="min-width: 350px">
        <q-card-section>
          <div class="text-h6">{{ editandoId ? 'Editar Carrera' : 'Nueva Carrera' }}</div>
        </q-card-section>
        <q-card-section>
          <q-input v-model="form.name" label="Nombre de la carrera" outlined dense />
          <q-toggle v-model="form.state" label="Activo" />
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Cancelar" v-close-popup />
          <q-btn color="primary" label="Guardar" @click="guardarCarrera" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
const config = useRuntimeConfig()
const token = useCookie('auth_token')

// Estado
const carreras = ref([])
const loading = ref(false)
const mostrarDialogo = ref(false)
const editandoId = ref(null)
const form = reactive({ name: '', state: true })

const columnas = [
  { name: 'id', label: 'ID', field: 'id', align: 'left' },
  { name: 'name', label: 'Carrera', field: 'name', align: 'left' },
  { name: 'state', label: 'Estado', field: row => row.state ? 'Activo' : 'Inactivo' },
  { name: 'actions', label: 'Acciones', align: 'center' }
]

// --- OPERACIONES CRUD ---

// 1. LISTAR (READ)
const obtenerCarreras = async () => {
  loading.value = true
  try {
    carreras.value = await $fetch(`${config.public.apiBase}/careers/`, {
      headers: { Authorization: `Bearer ${token.value}` }
    })
  } catch (e) {
    console.error("Error al cargar", e)
  } finally {
    loading.value = false
  }
}

// 2. CREAR / ACTUALIZAR (CREATE / UPDATE)
const guardarCarrera = async () => {
  const url = editandoId.value 
    ? `${config.public.apiBase}/careers/${editandoId.value}/` 
    : `${config.public.apiBase}/careers/`
  
  const metodo = editandoId.value ? 'PUT' : 'POST'

  try {
    await $fetch(url, {
      method: metodo,
      headers: { Authorization: `Bearer ${token.value}` },
      body: form
    })
    mostrarDialogo.value = false
    resetForm()
    obtenerCarreras() // Refrescar lista
  } catch (e) {
    alert("Error al guardar")
  }
}

// 3. ELIMINAR (DELETE)
const eliminarCarrera = async (id) => {
  if (!confirm("¿Seguro que quieres eliminar?")) return
  try {
    await $fetch(`${config.public.apiBase}/careers/${id}/`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token.value}` }
    })
    obtenerCarreras()
  } catch (e) {
    alert("Error al eliminar")
  }
}

const editarCarrera = (row) => {
  editandoId.value = row.id
  form.name = row.name
  form.state = row.state
  mostrarDialogo.value = true
}

const resetForm = () => {
  editandoId.value = null
  form.name = ''
  form.state = true
}

// Cargar datos al entrar
onMounted(() => obtenerCarreras())
</script>