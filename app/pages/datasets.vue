<template>
  <q-page padding class="bg-grey-2">
    <div class="row items-center justify-between q-mb-md">
      <div class="text-h5 text-weight-bold text-primary">Gestión de Datasets</div>
      <q-btn 
        color="primary" 
        icon="add" 
        label="Nuevo Dataset" 
        @click="isModalOpen = true" 
      />
    </div>

    <q-card flat bordered>
      <q-table
        :rows="datasets"
        :columns="columns"
        :loading="loading"
        flat
        row-key="id"
      >
        <template v-slot:body-cell-validation="props">
          <q-td :props="props">
            <q-badge :color="props.row.validation ? 'positive' : 'warning'">
              {{ props.row.validation ? 'Validado' : 'Pendiente' }}
            </q-badge>
          </q-td>
        </template>

        <template v-slot:body-cell-actions="props">
          <q-td :props="props" class="q-gutter-xs">
            <q-btn flat round color="blue" icon="visibility" @click="viewData(props.row)">
              <q-tooltip>Ver Contenido</q-tooltip>
            </q-btn>
            
            <q-btn 
              v-if="!props.row.validation"
              flat round color="green" icon="check_circle" 
              @click="validateDataset(props.row.id)"
            >
              <q-tooltip>Validar Dataset</q-tooltip>
            </q-btn>

            <q-btn flat round color="negative" icon="delete" @click="confirmDelete(props.row.id)">
              <q-tooltip>Eliminar</q-tooltip>
            </q-btn>
          </q-td>
        </template>
      </q-table>
    </q-card>

    <DatasetModal 
      v-model="isModalOpen" 
      @created="fetchDatasets" 
    />

    <DatasetViewModal 
      v-model="viewModalOpen" 
      :dataset="selectedDataset" 
    />
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useQuasar } from 'quasar'
import DatasetModal from '~/components/DatasetModal.vue'
import DatasetViewModal from '~/components/DatasetViewModal.vue'

const $q = useQuasar()
const isModalOpen = ref(false)
const viewModalOpen = ref(false)
const selectedDataset = ref(null)
const datasets = ref([])
const loading = ref(false)
const token = useCookie('auth_token')
const config = useRuntimeConfig()

const viewData = (dataset) => {
  selectedDataset.value = dataset
  viewModalOpen.value = true
}


const columns = [
  { name: 'name', label: 'Nombre', field: 'name', align: 'left', sortable: true },
  { name: 'type', label: 'Tipo', field: 'type', align: 'left' },
  { name: 'description', label: 'Descripción', field: 'description', align: 'left' },
  { name: 'validation', label: 'Estado', field: 'validation', align: 'center' },
  { name: 'actions', label: 'Acciones', align: 'center' }
]

const fetchDatasets = async () => {
  loading.value = true
  try {
    const { data } = await axios.get(`${config.public.apiBase}/datasets/`, {
      headers: { Authorization: `Bearer ${token.value}` }
    })
    datasets.value = data
  } catch (err) {
    $q.notify({ color: 'negative', message: 'Error al cargar datasets' })
  } finally {
    loading.value = false
  }
}



// Lógica para validar (PATCH)
const validateDataset = async (id) => {
  try {
    await axios.patch(`${config.public.apiBase}/datasets/${id}/`, 
      { validation: true },
      { headers: { Authorization: `Bearer ${token.value}` } }
    )
    $q.notify({ color: 'positive', message: 'Dataset validado correctamente' })
    fetchDatasets()
  } catch (err) {
    $q.notify({ color: 'negative', message: 'No se pudo validar' })
  }
}

const confirmDelete = (id) => {
  $q.dialog({
    title: 'Confirmar eliminación',
    message: '¿Estás seguro de que deseas eliminar este dataset?',
    cancel: true,
    persistent: true,
    ok: { label: 'Eliminar', color: 'negative' }
  }).onOk(async () => {
    try {
      await axios.delete(`${config.public.apiBase}/datasets/${id}/`, {
        headers: { Authorization: `Bearer ${token.value}` }
      })
      
      $q.notify({ 
        color: 'positive', 
        message: 'Dataset eliminado con éxito', 
        icon: 'delete' 
      })
      fetchDatasets()
      
    } catch (err) {
      // Capturamos el error 400 que enviamos desde Django
      const mensaje = err.response?.data?.error || 'Error al intentar eliminar'
      
      $q.notify({ 
        color: 'negative', 
        message: mensaje,
        icon: 'warning',
        timeout: 5000 // Le damos más tiempo para que lo lea
      })
    }
  })
}

onMounted(fetchDatasets)
</script>