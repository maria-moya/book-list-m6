<template>
    <div>

        <HeaderComp>Listado de libros</HeaderComp>
    
        <main class="container">

            <div>
                <p class="align-items-center d-flex">Filtrar por categoría:
                    <select v-model="category" class="form-select form-select-sm ms-2 d-inline-block" style="width: auto; min-width: 180px;">
                        <option value="">Todas las categorias</option>
                        <option :value="cat" v-for="(cat, index) in booksStore.categoriesInUse" :key="index">{{ cat }}</option>
                    </select>
                </p>
                <p>Cantidad de libros encontrados: {{ filterBooks.length }}</p>
                <p v-show="filterBooks.length > 0" class="text-success fw-bold"> ¡Tenemos opciones ideales para ti!</p>
                
            </div>

            <div class="row g-2" v-if="paginatedBooks.length">
                <div class="col-12 col-sm-6 col-md-4 col-lg-3" v-for="book in paginatedBooks" :key="book.id">
                    <CardBookComp :book/>
                </div>
            </div>
            <p v-else class="alert alert-warning">No hay libros disponibles</p>    
            <br>
            <nav aria-label="Page navigation example">
                <ul class="pagination">
                    <li class="page-item" :class="{ disabled: currentPage === 1 }">
                        <button class="page-link" @click="currentPage--">&laquo;</button>
                    </li>
                    <li class="page-item" v-for="page in totalPages" :key="page" :class="{active: page === currentPage}">
                        <button class="page-link" @click="currentPage = page">{{ page }}</button>
                    </li>
                    <li class="page-item" :class="{disabled: currentPage === totalPages}">
                        <button class="page-link" @click="currentPage++">&raquo;</button>
                    </li>
                </ul>
            </nav>

        </main>
    </div>
  
</template>

<script setup>
    import CardBookComp from '@/components/CardBookComp.vue';
    import HeaderComp from '@/components/HeaderComp.vue';

    import { useBooksStore } from '@/stores/booksStore';
    import { ref, computed, watch } from 'vue';

    const booksStore = useBooksStore();
    const category = ref("");

    const filterBooks = computed(() => {
        if(category.value){
            return booksStore.books.filter(book => book.category == category.value);
        }else{
            return booksStore.books;
        }
    });

    const currentPage = ref(1);
    const booksPerPage = 8;

    const paginatedBooks = computed(() => {
        const start = (currentPage.value - 1) * booksPerPage;
        const end = start + booksPerPage;
        return filterBooks.value.slice(start, end);
    });

    const totalPages = computed(() => {
        return Math.ceil(filterBooks.value.length / booksPerPage);
    });

    watch(category, () => {
        currentPage.value = 1;
    });

</script>

<style scoped lang="css">

</style> 