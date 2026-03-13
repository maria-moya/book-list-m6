<template>
  <div>
    <HeaderComp>Detalle del producto</HeaderComp>
  </div>

  <main class="container my-5 px-5">

    <div v-if="book.id" class="card mb-3 border-0 mx-auto" style="max-width: 800px;">
        <div class="row g-0">
            <div class=" col-md-4 col-lg-4">
                <img :src="book.image" class="img-fluid rounded-start" :alt="book.title" />
            </div>
            <div class="col-md-8 col-lg-8">
                <div class="card-body">
                    <h3 class="card-title fw-bold">{{ book.title }}</h3>
                    <p class="card-text text-muted mb-1">{{ book.description }}</p>
                    <p class="card-text text-muted mb-1">{{ book.author }}</p>
                    <p class="card-text text-muted fs-6 mb-5">ID Libro: {{ book.id }}</p>
                    <p class="card-text">
                        <span class="fw-bold text-primary"> ${{ book.price.toLocaleString("es-CL") }}</span>
                    </p>
                    <button class="btn btn-primary mx-2">Añadir a favoritos</button>
                    <button class="btn btn-outline-primary ">Agregar al carro</button>
                </div>
            </div>
        </div>
    </div>

  </main>

</template>

<script setup>
import HeaderComp from '@/components/HeaderComp.vue'
import { useBooksStore } from '@/stores/booksStore'
import { defineProps, onMounted, ref } from 'vue'

const booksStore = useBooksStore()

const props = defineProps(['id'])

const book = ref({})

//CICLOS DE VIDA

onMounted(() => {
  book.value = booksStore.findBook(props.id)
})
</script>

<style scoped lang="css">

</style>
