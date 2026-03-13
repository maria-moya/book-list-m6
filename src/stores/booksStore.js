import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { v4 as uuidv4 } from 'uuid';

export const useBooksStore = defineStore('books', () => {
    //ESTADOS

    const categories = ref([
        "Novela",
        "Poesía",
        "Ciencia ficción",
        "Filosofía",
        "Cuentos",
        "Ensayo",
        "Historia",
        "Autoayuda",
        "Infantil",
        "Juvenil",
        "Terror",
        "Misterio",
        "Romance",
        "Biografía",
        "Teatro"
    ]);

const books = ref([
    {
        id: 1,
        title: 'Cien años de soledad',
        author: 'Gabriel García Márquez',
        description: 'La saga épica y mágica de la familia Buendía en Macondo.',
        category: 'Novela',
        price: 8500,
        image: 'https://placehold.co/300x200'
    },
    {
        id: 2,
        title: 'El amor en los tiempos del cólera',
        author: 'Gabriel García Márquez',
        description: 'Un romance incondicional que resiste el paso de las décadas.',
        category: 'Novela',
        price: 9200,
        image: 'https://placehold.co/300x200'
    },
    { 
        id: 3, 
        title: '1984', 
        author: 'George Orwell', 
        description: 'Una distopía asfixiante sobre el control totalitario y la vigilancia.',
        category: 'Ciencia ficción', 
        price: 7800,
        image: 'https://placehold.co/300x200'
    },
    { 
        id: 4, 
        title: 'Rayuela', 
        author: 'Julio Cortázar', 
        description: 'Novela experimental que desafía el orden tradicional de lectura.',
        category: 'Novela', 
        price: 11000,
        image: 'https://placehold.co/300x200'
    },
    { 
        id: 5, 
        title: 'El túnel', 
        author: 'Ernesto Sabato', 
        description: 'Crónica psicológica de una obsesión fatal y la soledad absoluta.',
        category: 'Novela', 
        price: 6900,
        image: 'https://placehold.co/300x200'
    },
    { 
        id: 6, 
        title: 'Poemas humanos', 
        author: 'César Vallejo', 
        description: 'Versos intensos sobre el dolor, la piedad y la condición humana.',
        category: 'Poesía', 
        price: 5200,
        image: 'https://placehold.co/300x200'
    },
    {
        id: 7,
        title: 'La casa de los espíritus',
        author: 'Isabel Allende',
        description: 'Saga familiar chilena marcada por el destino y la política.',
        category: 'Novela',
        price: 9800,
        image: 'https://placehold.co/300x200'
    },
    { 
        id: 8, 
        title: 'El extranjero', 
        author: 'Albert Camus', 
        description: 'Relato existencialista sobre la indiferencia y el absurdo social.',
        category: 'Filosofía', 
        price: 6100,
        image: 'https://placehold.co/300x200'
    },
    { 
        id: 9, 
        title: 'Ficciones', 
        author: 'Jorge Luis Borges', 
        description: 'Cuentos magistrales sobre laberintos, espejos y paradojas lógicas.',
        category: 'Cuentos', 
        price: 7400,
        image: 'https://placehold.co/300x200'
    },
    {
        id: 10,
        title: 'Veinte poemas de amor',
        author: 'Pablo Neruda',
        description: 'Versos icónicos sobre la pasión, el deseo y la melancolía.',
        category: 'Poesía',
        price: 4800,
        image: 'https://placehold.co/300x200'
    }
])

    //GETTERS -> OBTENER O FILTRAR LOS ESTADOS
    const quantityBooks = computed(() => books.value.length);
    const quantityCategories = computed(() => categories.value.length);

    const categoriesInUse = computed(() => {
        let categories = new Set(books.value.map((book) => book.category));
        return [...categories];
    })

    //ACTIONS -> METODOS
    function addBook(title, author, description, category, price, image){
        let id = uuidv4();
        let newbook = {id, title, description, author, category, price, image}

        books.value.push(newbook);

        return{success: "Libro creado con exito."}
    };

    function deleteBook(id){

        let indexBook = books.value.findIndex((b)=> b.id == id);

        if(indexBook < 0) return{error: "Libro no encontrado."};

        books.value.splice(indexBook, 1);

        return {success: "Libro eliminado con exito."};
    };

    function findBook(id){
        let book = books.value.find((b)=> b.id == id);

        return book;
    };

    function editBook(title, author, description, category, price, image, id){
        let indexBook = books.value.findIndex((b)=> b.id == id);

        if(indexBook < 0) return{error: "Libro no encontrado."};

        books.value[indexBook] = {title, author, description, category, price, image};

        return {success: "Libro actualizado con exito."};
    }

    return { categories, books, quantityBooks, quantityCategories, addBook, deleteBook, findBook, editBook, categoriesInUse }
})