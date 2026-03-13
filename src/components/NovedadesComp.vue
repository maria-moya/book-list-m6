<template>

<section class="container my-5">

    <div class="d-flex justify-content-between align-items-center mb-4">
        <h3 class="fw-bold">NOVEDADES [+]</h3>
    </div>

    <div class="position-relative">

        <button class="btn-nav left" @click="scrollLeft"> ‹ </button>

        <div class="books-container" ref="slider">

            <div v-for="book in booksStore.books.slice(0,10)" :key="book.id" class="book-card">
                <CardBookComp :book="book"/>
            </div>

        </div>

        <button class="btn-nav right" @click="scrollRight"> › </button>

    </div>

</section>

</template>

<script setup>
    import CardBookComp from './CardBookComp.vue';
    import { ref } from 'vue';
    import { useBooksStore } from '@/stores/booksStore';

    const booksStore = useBooksStore();

    const slider = ref(null);

    const scrollLeft = () => {
        slider.value.scrollBy({
            left: -300,
            behavior: "smooth",
        });
    };

    const scrollRight = () => {
        slider.value.scrollBy({
            left: 300,
            behavior: "smooth",
        });
    };

</script>

<style scoped lang="css">

.books-container{
    display:flex;
    gap:20px;
    overflow-x:auto;
    scroll-behavior:smooth;
    padding:10px 60px; /* espacio para los botones */
}

    .books-container::-webkit-scrollbar{
        display:none;
    }

    .book-card{
        min-width:220px;
    }


.btn-nav{
    position:absolute;
    top:50%;
    transform:translateY(-50%);
    border:none;
    background:white;
    font-size:28px;
    width:40px;
    height:40px;
    border-radius:50%;
    box-shadow:0 2px 6px rgba(0,0,0,0.2);
    cursor:pointer;
    z-index:10; /* evita que desaparezca */
}
.left{
    left:10px;
}

.right{
    right:10px;
}

.book-card{
    min-width:230px;
    max-width:230px;
}

.book-card .card{
    height:100%;
}

</style>