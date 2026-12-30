<script setup>
import { ref } from 'vue'

// Import your page components
import Introduction from './components/Introduction.vue'
import Contact from './components/Contact.vue'
import PhotoGallery from './components/PhotoGallery.vue'
import Sources from './components/Sources.vue'

// Keep track of the currently displayed page
const currentPage = ref('home')

// Control the mobile hamburger menu
const menuOpen = ref(false)

// Change the displayed component
function showPage(page) {
    currentPage.value = page
    menuOpen.value = false
}

// Map page names to components
const pages = {
    home: Introduction,
    contact: Contact,
    gallery: PhotoGallery,
    sources: Sources
}
</script>

<template>
    <div class="main-layout">

        <!-- NAVBAR -->
        <nav class="navbar">
            <div class="navbar-container">

                <a
                    class="navbar-brand"
                    href="#"
                    @click.prevent="showPage('home')"
                >
                    My Website
                </a>

                <!-- Hamburger button -->
                <button
                    class="navbar-toggle"
                    type="button"
                    @click="menuOpen = !menuOpen"
                    :aria-expanded="menuOpen"
                    aria-label="Toggle navigation"
                >
                    <span class="bar"></span>
                    <span class="bar"></span>
                    <span class="bar"></span>
                </button>

                <!-- Navigation links -->
                <ul
                    class="navbar-menu"
                    :class="{ 'is-open': menuOpen }"
                >

                    <li class="navbar_item">
                        <button
                            class="nav-link"
                            :class="{ active: currentPage === 'home' }"
                            @click="showPage('home')"
                        >
                            Home
                        </button>
                    </li>

                    <li class="navbar_item">
                        <button
                            class="nav-link"
                            :class="{ active: currentPage === 'contact' }"
                            @click="showPage('contact')"
                        >
                            Contact Details
                        </button>
                    </li>

                    <li class="navbar_item">
                        <button
                            class="nav-link"
                            :class="{ active: currentPage === 'gallery' }"
                            @click="showPage('gallery')"
                        >
                            Photo Gallery
                        </button>
                    </li>

                    <li class="navbar_item">
                        <button
                            class="nav-link"
                            :class="{ active: currentPage === 'sources' }"
                            @click="showPage('sources')"
                        >
                            Sources
                        </button>
                    </li>

                </ul>
            </div>
        </nav>

        <!-- MAIN CONTENT -->
        <main class="content_actual">

            <component :is="pages[currentPage]" />

        </main>

    </div>
</template>