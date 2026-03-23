<template>
  <q-dialog v-model="isOpen" full-width>
    <q-card>
      <q-card-section class="row items-center q-pb-none">
        <div class="text-h6">
          <q-icon name="analytics" color="primary" class="q-mr-sm" />
          Contenido: {{ dataset?.name }} 
          <q-badge align="middle" color="secondary" class="q-ml-sm">{{ dataset?.type }}</q-badge>
        </div>
        <q-spacer />
        <q-btn 
          v-if="rows.length > 0"
          color="positive" 
          icon="download" 
          label="Exportar CSV" 
          flat 
          @click="downloadCSV" 
        />
        <q-btn icon="close" flat round dense v-close-popup />
      </q-card-section>

      <q-card-section style="max-height: 70vh" class="scroll">
        <q-table
          :rows="rows"
          :columns="dynamicColumns"
          :loading="loading"
          flat
          bordered
          :rows-per-page-options="[10, 20, 50, 0]"
          row-key="id"
          separator="cell"
          class="my-sticky-header-table"
        >
          <template v-slot:body-cell-state="props">
            <q-td :props="props">
              <q-icon 
                :name="props.value ? 'check_circle' : 'cancel'" 
                :color="props.value ? 'positive' : 'negative'" 
                size="xs" 
              />
            </q-td>
          </template>

          <template v-slot:no-data>
            <div class="full-width row flex-center q-pa-md text-grey-8">
              <q-icon name="info" size="md" class="q-mr-sm" />
              No se encontraron registros para este dataset.
            </div>
          </template>
        </q-table>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import axios from 'axios'
import { exportFile, useQuasar } from 'quasar'

const props = defineProps({
  modelValue: Boolean,
  dataset: Object
})

const emit = defineEmits(['update:modelValue'])
const $q = useQuasar()
const config = useRuntimeConfig()
const token = useCookie('auth_token')

const rows = ref([])
const loading = ref(false)

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

// Columnas configuradas según los datos que recibes de Django
const dynamicColumns = computed(() => {
  if (props.dataset?.type === 'Estudiantes') {
    return [
      { name: 'student_code', label: 'Código', field: 'student_code', align: 'left', sortable: true },
      { name: 'name', label: 'Nombre', field: 'name', align: 'left', sortable: true },
      { name: 'lastname', label: 'Apellido', field: 'lastname', align: 'left', sortable: true },
      { name: 'gender', label: 'Género', field: 'gender', align: 'center' },
      { name: 'age', label: 'Edad', field: 'age', align: 'center' },
      { name: 'marital_status', label: 'Est. Civil', field: 'marital_status', align: 'left' },
      { name: 'nationality', label: 'Nacionalidad', field: 'nationality', align: 'left' },
      { name: 'who_pays', label: 'Financiamiento', field: 'who_pays', align: 'left' },
      { name: 'state', label: 'Estado', field: 'state', align: 'center' }
    ]
  }
  // Columnas por defecto para otros tipos (como Notas)
  return [
    { name: 'id', label: 'ID', field: 'id', align: 'left' },
    { name: 'info', label: 'Información', field: (row) => 'Registro Académico', align: 'left' }
  ]
})

const fetchData = async () => {
  if (!props.dataset?.id) return
  loading.value = true
  try {
    const { data } = await axios.get(`${config.public.apiBase}/students/`, {
      params: { id_dataset: props.dataset.id },
      headers: { Authorization: `Bearer ${token.value}` }
    })
    rows.value = data
  } catch (err) {
    $q.notify({ color: 'negative', message: 'No se pudieron cargar los datos del estudiante' })
  } finally {
    loading.value = false
  }
}

watch(() => props.modelValue, (val) => {
  if (val && props.dataset) fetchData()
})

const downloadCSV = () => {
  if (rows.value.length === 0) return

  // Mapear cabeceras y filas para el CSV
  const header = dynamicColumns.value.map(col => `"${col.label}"`).join(",")
  const lines = rows.value.map(row => 
    dynamicColumns.value.map(col => {
      const val = typeof col.field === 'function' ? col.field(row) : row[col.field]
      return `"${val ?? ''}"`
    }).join(",")
  )
  
  const csvContent = [header, ...lines].join("\r\n")
  const status = exportFile(`${props.dataset.name}.csv`, csvContent, 'text/csv')

  if (status !== true) {
    $q.notify({ message: 'Error al descargar el archivo', color: 'negative' })
  }
}
</script>

<style scoped>
.my-sticky-header-table {
  /* Opcional: Para que la cabecera se quede fija al hacer scroll */
  height: 100%;
}
</style>