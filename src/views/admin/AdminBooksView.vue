<template>
  <div>
    <HeaderComp>CRUD Libros</HeaderComp>

    <main class="container">

        <div class="">
            <div class="">
                <form @submit.prevent="addOrEditBook($event)" class="row g-3" :class="{ 'was-validated': validated }" novalidate>
                    <div class="mb-3 col-md-4">
                        <label for="validationTextarea" class="form-label">Titulo: </label>
                        <input class="form-control" id="validationTextarea" type="text" required v-model="bookForm.title">
                        <div class="invalid-feedback">
                            Por favor, ingrese el nombre del libro.
                        </div>
                    </div>
                    <div class="mb-3 col-md-4">
                        <label class="form-label">Autor: </label>
                        <input class="form-control" type="text" required v-model="bookForm.author">
                        <div class="invalid-feedback">
                            Por favor, ingrese el autor del libro.
                        </div>
                    </div>
                    <div class="mb-3 col-md-4">
                        <label class="form-label">Categoria: </label>
                        <select class="form-select" required v-model="bookForm.category" aria-label="select example">
                            <option value="">Seleccione una categoria</option>
                            <option :value="category" v-for="(category, index) in booksStore.categories" :key="index">{{ category }}</option>
                        </select>
                        <div class="invalid-feedback">Por favor, seleccione una categoria.</div>
                    </div>
                    <div class="mb-3 col-md-12">
                        <label class="form-label">Descripción:</label>
                        <textarea class="form-control" v-model="bookForm.description" required></textarea>
                        <div class="invalid-feedback">
                            Por favor, ingrese la descripción del libro.
                        </div>
                    </div>
                    <div class="mb-3 col-md-6">
                        <label class="form-label">Imagen: </label>
                        <input class="form-control" type="url" required v-model="bookForm.image">
                        <div class="invalid-feedback">
                            Por favor, ingrese la imagen del libro.
                        </div>
                    </div>
                    <div class="mb-3 col-md-6">
                        <label class="form-label">Precio: </label>
                        <input class="form-control" type="number" min="0" required v-model="bookForm.price" @keyup.enter="addOrEditBook($event)">
                        <div class="invalid-feedback">
                            Por favor, ingrese el precio del libro.
                        </div>
                    </div>
                    <div class="mb-3">
                        <button type="submit" class="btn btn-primary" v-if="!editMode">Crear</button>
                        <button type="submit" class="btn btn-warning mx-2" v-if="editMode">Editar</button>
                        <button type="button" class="btn btn-secondary mx-2" @click="resetBookFrom">Reset</button>
                    </div>
                </form>
            </div>
        </div>

        <hr>

        <table class="table">
            <thead>
            <tr>
                <th scope="col">#</th>
                <th scope="col">Titulo</th>
                <th scope="col">Imagen</th>
                <th scope="col">Autor</th>
                <th scope="col">Descripción</th>
                <th scope="col">Categoria</th>
                <th scope="col">Precio</th>
                <th scope="col">Acciones</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(book, index) in booksStore.books" :key="book.id">
                <th scope="row">{{index +1}}</th>
                <td>{{book.title}}</td>
                <td>
                    <img :src="book.image" :alt="book.title" width="70">
                </td>
                <td>{{book.author}}</td>
                <td>{{book.description}}</td>
                <td>{{book.category}}</td>
                <td>{{book.price.toLocaleString("es-CL")}}</td>
                <td>
                    <button class="btn btn-warning" @click="preEditBook(index)">Editar</button>
                    <button class="btn btn-danger mx-1" @click="deleteBook(book.id, book.title)">Eliminar</button>
                </td>
            </tr>

            </tbody>
        </table>
    </main>
  </div>
</template>

<script setup>
import HeaderComp from '@/components/HeaderComp.vue'
import { useBooksStore } from '@/stores/booksStore'
import { ref } from 'vue';
import Swal from 'sweetalert2'

const booksStore = useBooksStore();

const bookForm = ref ({
        id: '',
        title: '',
        author: '',
        description: '',
        category: '',
        price: '',
        image: 'https://placehold.co/300x200'
});

const editMode = ref(false);

//METODOS -> ACTIONS

const resetBookFrom = () => {
    bookForm.value = {
        id: '',
        title: '',
        author: '',
        description: '',
        category: '',
        price: '0',
        image: 'https://placehold.co/300x200'
    };

    editMode.value = false;
    validated.value = false;
}

const addBook = () => {
    let {title, author, description, category, price, image} = bookForm.value;
    let respuesta =  booksStore.addBook(title, author, description, category, price, image);
    
    if(respuesta.success){
        Swal.fire({
            title: respuesta.success,
            icon: "success",
            draggable: true
        });
    }

    resetBookFrom();
};

const editBook = () => {
    let {title, author, description, category, price, image, id} = bookForm.value;

    let originalBook = booksStore.findBook(id);

    Swal.fire({
        title: `Está seguro de editar el libro ${originalBook.title} `,
        showDenyButton: true,
        confirmButtonText: "Editar",
        denyButtonText: `No editar`
    }).then((result) => {
        if (result.isConfirmed) {
            let respuesta = booksStore.editBook(title, author, description,  category, price, image, id);
            Swal.fire(respuesta.success, "", "success");
        } else if (result.isDenied) {
            Swal.fire("Los cambios no han sido guardados", "", "info");
        }
    }).catch(() => {
        Swal.fire({
            icon: "error",
            title: "No se puedo crear el libro correctamente.",
            text: "vuelva a intentar.",
        });
    }).finally(() => {
        resetBookFrom();
    });
};

const validated = ref(false);

const addOrEditBook = (event) => {
    validated.value = true;

    const form = event.currentTarget;

    if (!form.checkValidity()) {
        return;
    }

    if(editMode.value){
        editBook();
    }else{
        addBook();
    }
};

const deleteBook = (id, title) => {
    
        let originalBooks = booksStore.findBook(id);

        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                confirmButton: "btn btn-success",
                cancelButton: "btn btn-danger",
            },
        });
        swalWithBootstrapButtons.fire({
            title: `Está seguro que desea eliminar el libro ${originalBooks.title}?`,
            text: "No se podrá revertir!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Si, eliminar",
            cancelButtonText: "No, cancelar",
            reverseButtons: true
        }).then((result) => {
            let respuesta = booksStore.deleteBook(id);
            if (result.isConfirmed) {
                swalWithBootstrapButtons.fire({
                    title: respuesta.success,
                    text: "Su archivo ha sido eliminado.",
                    icon: "success"
                });
            } else if (result.dismiss === Swal.DismissReason.cancel) {
                swalWithBootstrapButtons.fire({
                    title: respuesta.error,
                    text: "Tu archvo está seguro.",
                    icon: "error"
                });
            }
        });
};

const preEditBook = (index) => {
    editMode.value = true;

    let selectedBook = booksStore.books[index];

    bookForm.value = {...selectedBook};
};

</script>

<style scoped lang="css">
    th, td{
        align-content: center;
    }
</style>
