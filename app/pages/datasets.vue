<template>
  <q-page padding class="bg-grey-2">
    <div class="row items-center justify-between q-mb-md">
      <div class="text-h5 text-weight-bold text-primary">Datasets</div>
      <q-btn 
        color="primary" 
        icon="add" 
        label="Nuevo Dataset" 
        @click="showModal = true" 
      />
    </div>

    <q-card flat bordered>
      <q-table
        :rows="datasets"
        :columns="columns"
        row-key="id"
        flat
        :loading="loading"
      >
        <template v-slot:body-cell-actions="props">
          <q-td :props="props">
            <q-btn flat round color="negative" icon="delete" @click="deleteDataset(props.row.id)" />
          </q-td>
        </template>
      </q-table>
    </q-card>

    <q-dialog v-model="showModal" persistent>
      <q-card style="min-width: 400px">
        <q-card-section class="row items-center">
          <div class="text-h6">Subir Nuevo Dataset</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <q-input v-model="form.name" label="Nombre" outlined dense />
          <q-select 
            v-model="form.type" 
            :options="['estudiantes', 'notas',]" 
            label="Tipo" 
            outlined 
            dense 
          />
          <q-input 
            v-model="form.description" 
            label="Descripción" 
            type="textarea" 
            outlined 
            dense 
          />

          <q-file
            v-model="fileInput"
            label="Arrastra o selecciona un CSV"
            outlined
            accept=".csv"
            @update:model-value="handleFileUpload"
          >
            <template v-slot:prepend>
              <q-icon name="attach_file" />
            </template>
          </q-file>

          <div v-if="form.data.length > 0" class="text-caption text-positive">
            Filas procesadas: {{ form.data.length }}
          </div>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="grey" v-close-popup />
          <q-btn 
            label="Guardar" 
            color="primary" 
            @click="saveDataset" 
            :disable="!isFormValid" 
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import axios from 'axios'
import Papa from 'papaparse'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const token = useCookie('auth_token')

// Configuración de Axios con el Token
const api = axios.create({
  baseURL: 'http://tu-backend-api.com/api',
  headers: { Authorization: `Bearer ${token.value}` }
})

// Estado
const datasets = ref([])
const loading = ref(false)
const showModal = ref(false)
const fileInput = ref(null)

const form = reactive({
  name: '',
  type: '',
  description: '',
  data: [] // Aquí irá el array de objetos del CSV
})

const columns = [
  { name: 'name', label: 'Nombre', field: 'name', align: 'left' },
  { name: 'type', label: 'Tipo', field: 'type', align: 'left' },
  { name: 'description', label: 'Descripción', field: 'description', align: 'left' },
  { name: 'actions', label: 'Acciones', field: 'actions', align: 'right' }
]

const isFormValid = computed(() => {
  return form.name && form.type && form.data.length > 0
})

// Métodos
const fetchDatasets = async () => {
  loading.value = true
  try {
    const { data } = await api.get('/datasets/')
    datasets.value = data
  } catch (error) {
    $q.notify({ color: 'negative', message: 'Error al cargar datos' })
  } finally {
    loading.value = false
  }
}

const handleFileUpload = (file) => {
  if (!file) return

  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: (results) => {
      form.data = results.data // Array de objetos
      $q.notify({ color: 'positive', message: 'CSV procesado correctamente' })
    },
    error: (error) => {
      $q.notify({ color: 'negative', message: 'Error al leer el archivo' })
    }
  })
}

const saveDataset = async () => {
  try {
    await api.post('/datasets/', form)
    $q.notify({ color: 'positive', message: 'Dataset guardado' })
    showModal.value = false
    resetForm()
    fetchDatasets()
  } catch (error) {
    $q.notify({ color: 'negative', message: 'Error al guardar el dataset' })
  }
}

const resetForm = () => {
  form.name = ''
  form.type = ''
  form.description = ''
  form.data = []
  fileInput.value = null
}

const deleteDataset = async (id) => {
  try {
    await api.delete(`/datasets/${id}/`)
    fetchDatasets()
  } catch (error) {
    $q.notify({ color: 'negative', message: 'Error al eliminar' })
  }
}

onMounted(fetchDatasets)
</script>