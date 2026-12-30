<script setup>
import { ref } from 'vue'

import Introduction from './components/Introduction.vue'
import Contact from './components/Contact.vue'
import PhotoGallery from './components/PhotoGallery.vue'
import Sources from './components/Sources.vue'

const currentPage = ref('home')
const menuOpen = ref(false)

function showPage(page) {
  currentPage.value = page
  menuOpen.value = false
}

const pages = {
  home: Introduction,
  contact: Contact,
  gallery: PhotoGallery,
  sources: Sources
}
</script>

<template>
  <div class="app-shell">

    <!-- SHARED NAVBAR -->
    <nav class="navbar">
      <div class="navbar-container">

        <a
          class="navbar-brand"
          href="#"
          @click.prevent="showPage('home')"
        >
          My Website
        </a>

          <button
            class="navbar-toggle"
            type="button"
            :class="{ 'is-active': menuOpen }"
            @click="menuOpen = !menuOpen"
            :aria-expanded="menuOpen"
            aria-label="Toggle navigation"
          >
            <span class="bar"></span>
            <span class="bar"></span>
            <span class="bar"></span>
          </button>

          <ul
            class="navbar-menu"
            :class="{ 'is-active': menuOpen }"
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

    <!-- DISPLAY SELECTED PAGE -->
    <component :is="pages[currentPage]" />

  </div>
</template>