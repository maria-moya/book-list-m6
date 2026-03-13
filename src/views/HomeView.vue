<template>
    <div>
        <HeaderComp>Conoce nuestros libros</HeaderComp>
    </div>

    <div id="carouselExampleCaptions" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" class="active"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2"></button>
        </div>
        <div class="carousel-inner">
            <div class="carousel-item active">
                <img src="https://picsum.photos/1200/400?1" class="d-block w-100"/>
            </div>
            <div class="carousel-item">
                <img src="https://picsum.photos/1200/400?2" class="d-block w-100"/>
            </div>
            <div class="carousel-item">
                <img src="https://picsum.photos/1200/400?3" class="d-block w-100"/>
            </div>
        </div>

        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
            <span class="carousel-control-prev-icon"></span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
            <span class="carousel-control-next-icon"></span>
        </button>
    </div>

    <div>
        <NovedadesComp/>
    </div>
</template>

<script setup>
    import HeaderComp from '@/components/HeaderComp.vue'
import NovedadesComp from '@/components/NovedadesComp.vue';
    
</script>

<style scoped lang="css"></style>
