<template>
  <q-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)" persistent>
    <q-card style="min-width: 450px">
      <q-card-section class="row items-center">
        <div class="text-h6">Nuevo Dataset</div>
        <q-space />
        <q-btn icon="close" flat round dense v-close-popup />
      </q-card-section>

      <q-separator />

      <q-card-section class="q-gutter-md">
        <q-input v-model="form.name" label="Nombre del Dataset" outlined dense />
        
        <q-select 
          v-model="form.type" 
          :options="['Entrenamiento', 'Validación', 'Prueba']" 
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
          rows="3"
        />

        <q-file
          v-model="fileInput"
          label="Seleccionar o arrastrar CSV"
          outlined
          dense
          accept=".csv"
          @update:model-value="handleFileUpload"
        >
          <template v-slot:prepend>
            <q-icon name="cloud_upload" />
          </template>
        </q-file>

        <div v-if="form.data.length > 0" class="text-caption text-weight-bold text-positive">
          <q-icon name="check" /> {{ form.data.length }} filas procesadas.
        </div>
      </q-card-section>

      <q-card-actions align="right" class="q-pb-md q-pr-md">
        <q-btn flat label="Cancelar" color="grey-7" v-close-popup />
        <q-btn 
          label="Subir Dataset" 
          color="primary" 
          :loading="submitting"
          :disable="!isFormValid"
          @click="submitForm" 
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import Papa from 'papaparse'
import axios from 'axios'

const props = defineProps({
  modelValue: Boolean
})

const emit = defineEmits(['update:modelValue', 'created'])

// Estado local
const submitting = ref(false)
const fileInput = ref(null)
const token = useCookie('auth_token')

const form = reactive({
  name: '',
  type: '',
  description: '',
  data: []
})

const isFormValid = computed(() => {
  return form.name && form.type && form.data.length > 0
})

// Procesar CSV a Array de Objetos
const handleFileUpload = (file) => {
  if (!file) {
    form.data = []
    return
  }

  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: (results) => {
      form.data = results.data
    }
  })
}

// Enviar al servidor
const submitForm = async () => {
  submitting.value = true
  try {
    await axios.post('http://tu-api.com/datasets/', form, {
      headers: { Authorization: `Bearer ${token.value}` }
    })
    
    emit('created') // Avisar al padre para recargar la tabla
    emit('update:modelValue', false) // Cerrar modal
    resetForm()
  } catch (error) {
    console.error("Error al subir:", error)
  } finally {
    submitting.value = false
  }
}

const resetForm = () => {
  form.name = ''
  form.type = ''
  form.description = ''
  form.data = []
  fileInput.value = null
}
</script>