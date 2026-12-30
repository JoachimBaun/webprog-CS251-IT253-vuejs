<template>
<main>
<div class="main-layout">
  <nav class="navbar">
    <div class="navbar-container">
      <a class="navbar-brand" href="#">My Website</a>
      <button class="navbar-toggle">
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      </button>
          <ul class="navbar-menu">
            <li class="navbar_item">
              <a class="nav-link" href="../index.html">Home</a>
            </li>
            <li class="navbar_item">
              <a class="nav-link" href="Contact/index.html">Contact Details</a>
            </li>
            <li class="navbar_item">
              <a class="nav-link" href="PhotoGallery/index.html">Photo Gallery</a>
            </li>
            <li class="navbar_item">
              <a class="nav-link" href="Sources/index.html">Sources</a>
            </li>
            <!--Add a other projects like bruh-->
      </ul>
    </div>
  </nav>
<!--TABLE OF CONTENTS-->
<aside class="table_of_contents">
  <h2>Table of Contents</h2>
    <ul class="list-group">
      <li class="list-group-item"><a href="#More_About_me">More About Me</a></li>
      <li class="list-group-item"><a href="#Education">Education Table</a></li>
      <li class="list-group-item"><a href="#IT_experience">IT Experience</a></li>
      <li class="list-group-item"><a href="#Hobbies">Hobbies & Interests</a></li>
      <li class="list-group-item"><a href="#Goals">Goals In Life / Dream</a></li>
      <li class="list-group-item"><a href="#Picture_Gallery">Picture Gallery</a></li>
      <li class="list-group-item"><a href="#LinkedIn">LinkedIn</a></li>
    </ul>
</aside>
<!--MAIN CONTENT!!!-->
<main class="content_actual">
  <div class="section">
    <!--About Me-->
    <section class="section" id="More_About_me">
      <h1>More About me.</h1>
      <p>I am Joachim Gavin Y. Baun. I am a student from the class CS251. I like gaming and I am currently studying computer science.</p>
    </section>
  </div>
<section class="education_table" id="Education">
  <h2 class="visually-hidden">Education / Achievements</h2>
  <!--Education/Course-->
  <table class="table table-bordered table-dark">
    <thead>
      <tr>
        <th colspan="3">Education / Achievements</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>Highschool:</b></td>
        <td>Mother Maria Maddalena Starace School</td>
        <td><!-- Year or details --></td>
      </tr>
      <tr>
        <td><b>Senior Highschool:</b></td>
        <td>Asia Pacific College</td>
        <td><!-- Year or details --></td>
      </tr>
      <tr>
        <td><b>College:</b></td>
        <td>Asia Pacific College</td>
        <td><!-- Year or details --></td>
      </tr>
    </tbody>
  </table>
</section>
    <!--IT Experience-->
    <section id="IT_experience">
      <h2>IT Experience</h2>
      <p>1.) Programming</p>
      <p>2.) Linux</p>
      <p>3.) Modifying aspects of a game</p>
    </section>
    <!--Hobbies-->
    <section id="Hobbies">

      <h2>Hobbies & Interests</h2>
        <ul>
          <li>Gaming</li>
          <li>Practice basic cybersecurity (Don't get hacked).</li>
          <li>Cloud (self-study)</li>
        </ul>
    </section>
    <!--Goals-->
    <section id="Goals">
    <h2>Goals In Life / Dream</h2>
    <ul>
      <li>Graduate</li>
      <li>Optional: Get absorbed by the company I am interning at.</li>
      <li>Get a house</li>
      <li>Find love</li>
      <li>Try to live until 90, optional 100.</li>
    </ul>
    </section>
<!--Picture Gallery-->
<section id="Picture_Gallery">
  <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
    <h2 class="mb-0">Picture Gallery</h2>
    <span class="small opacity-75">Click any photo to view</span>
  </div>

  <div class="row g-4">
    <div class="col-md-4">
      <div class="rounded-4 overflow-hidden border">
        <img
          src="/images/Suit_Tie.jpg"
          alt="Me in a suit and tie"
          class="w-100 scrapbook-img clickable-img"
        >
        <div class="p-3 bg-white text-center">
          <span class="fw-semibold small text-dark">Me in a suit and tie.</span>
        </div>
      </div>
    </div>

    <div class="col-md-4">
      <div class="rounded-4 overflow-hidden border">
        <img
          src="/images/image_(3).jpg"
          alt="My Teams profile picture"
          class="w-100 scrapbook-img clickable-img"
        >
        <div class="p-3 bg-white text-center">
          <span class="fw-semibold small text-dark">My teams profile picture.</span>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Pop-Up Modal -->
<div id="photoModal" class="photo-modal" aria-hidden="true">
  <div class="photo-modal-box" role="dialog" aria-modal="true" aria-labelledby="photoModalTitle">
    <div class="photo-modal-header">
      <h3 id="photoModalTitle" class="photo-modal-title">Photo Preview</h3>
      <button type="button" id="closePhotoModal" class="photo-modal-close" aria-label="Close">&times;</button>
    </div>
    <div class="photo-modal-body">
      <img id="photoModalImg" alt="" class="photo-modal-img">
    </div>
  </div>
</div>

<footer id="LinkedIn" class="site-footer mt-4">
  <h3>LinkedIn</h3>
  <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
    Connect with me on LinkedIn
  </a>
</footer>

<!-- PROFILE CARD -->
    <aside class="profile_card">

        <h2>Profile Card</h2>

        <img src="images/Suit_Tie.jpg"
             alt="Profile photo"
             class="img-fluid profile-image">

        <h3>Information</h3>

        <table class="table table-bordered table-dark">
            <tbody>
                <tr>
                    <th>Name</th>
                    <td>Joachim Gavin Y. Baun</td>
                </tr>

                <tr>
                    <th>Age</th>
                    <td>20</td>
                </tr>

                <tr>
                    <th>Course</th>
                    <td>BSCS</td>
                </tr>

                <tr>
                    <th>Section</th>
                    <td>CS251</td>
                </tr>
            </tbody>
        </table>

    </aside>

</div>
</main>
</template>



<script>
export default {
  mounted() {
    const navBar = this.$el.querySelector('.navbar');
    const navbarToggle = this.$el.querySelector('.navbar-toggle');
    const navbarMenu = this.$el.querySelector('.navbar-menu');

    // 1. Sticky navbar on scroll
    let handleScroll = null;
    if (navBar) {
      const navOffsetTop = navBar.offsetTop;
      handleScroll = () => {
        if (window.scrollY >= navOffsetTop) {
          navBar.classList.add('is-stuck');
          document.body.style.paddingTop = `${navBar.offsetHeight}px`;
        } else {
          navBar.classList.remove('is-stuck');
          document.body.style.paddingTop = '0px';
        }
      };
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }

    // 2. Mobile menu toggle
    let handleToggleClick = null;
    if (navbarToggle && navbarMenu) {
      handleToggleClick = () => {
        navbarToggle.classList.toggle('is-active');
        navbarMenu.classList.toggle('is-active');
      };
      navbarToggle.addEventListener('click', handleToggleClick);
    }

    // 3. Photo modal
    const modal = this.$el.querySelector('#photoModal');
    const modalTitle = this.$el.querySelector('#photoModalTitle');
    const modalImg = this.$el.querySelector('#photoModalImg');
    const closeBtn = this.$el.querySelector('#closePhotoModal');
    const images = this.$el.querySelectorAll('.clickable-img');

    let handleKeydown = null;
    let handleModalClick = null;
    const imageHandlers = [];

    if (modal && modalTitle && modalImg && closeBtn) {
      const PLACEHOLDER_IMG = '/images/ph.jpg';

      const closeModal = () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        modalImg.src = PLACEHOLDER_IMG;
        modalTitle.textContent = '';
      };

      images.forEach((img) => {
        const onImgClick = () => {
          const card = img.closest('.rounded-4');
          const captionText = card ? card.querySelector('span')?.textContent.trim() : '';

          modalTitle.textContent = img.alt.trim() || captionText || 'Photo Preview';
          modalImg.src = img.getAttribute('src') || img.src;
          modalImg.alt = img.alt;
          modal.classList.add('is-open');
          modal.setAttribute('aria-hidden', 'false');
        };
        img.addEventListener('click', onImgClick);
        imageHandlers.push({ img, onImgClick });
      });

      handleModalClick = (e) => {
        if (e.target === modal) closeModal();
      };

      handleKeydown = (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
          closeModal();
        }
      };

      closeBtn.addEventListener('click', closeModal);
      modal.addEventListener('click', handleModalClick);
      document.addEventListener('keydown', handleKeydown);

      this._cleanupModal = () => {
        closeBtn.removeEventListener('click', closeModal);
        modal.removeEventListener('click', handleModalClick);
        document.removeEventListener('keydown', handleKeydown);
        imageHandlers.forEach(({ img, onImgClick }) => {
          img.removeEventListener('click', onImgClick);
        });
      };
    }

    this._cleanupNav = () => {
      if (handleScroll) window.removeEventListener('scroll', handleScroll);
      if (handleToggleClick && navbarToggle) {
        navbarToggle.removeEventListener('click', handleToggleClick);
      }
      document.body.style.paddingTop = '0px';
    };
  },
  beforeUnmount() {
    if (this._cleanupNav) this._cleanupNav();
    if (this._cleanupModal) this._cleanupModal();
  }
};
</script>

<style>
* {
    box-sizing:border-box;
}

body {
    background-image: url("/images/ph.jpg");
    background-repeat: no-repeat;
    background-size: cover;
    background-attachment: fixed;
    font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
}

.navbar {
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  background-color: rgba(3, 75, 140,0.5);
  justify-content: center;  
  gap: 12px;
  padding: 15px;
  border-bottom: 2px dashed #10bcdf;
}
.navbar-container{
  display:flex;
  align-items:center;
  justify-content:space-between;
  width:100%;
  padding: 0 2rem;
}
.navbar ul{
  list-style-type: none;
  background-color:transparent;
  padding: 0px;
  margin: 0px;
  overflow: hidden;
}
.navbar a{
  color: white;
  text-decoration: none;
  padding: 15px;
  display: block;
  text-align: center;
}
.navbar a:hover{
  background-color:hsl(0,0%,10%);
}
.navbar li{
  float:none;
}
.navbar-toggle{
  display:none;
  background:transparent;
  padding:10px;
  border:none;
  outline:none;
  cursor:pointer;
}
/*Side bar bruh*/

.table_of_contents {
    background-color: rgba(0, 0, 0, 0.8);
    padding: 20px;
    border-radius: 10px;
    color: white;
}

/*CONTENT ACTUAL*/
.content_actual {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
  background-color: rgba(0, 0, 0, 0.8);
  padding: 20px;
  border-radius: 16px; /* Single smooth outer corner radius for the whole block */
  overflow: hidden;
  color: #F1F5F9;
}

.wrapper {
    background-color: rgba(0, 0, 0, 0.8);
    padding: 20px;
}

.content_actual section {
  background-color: transparent;
  padding: 0;
  border-radius: 0;
}

/*Headings settings*/

h1, h2, h3 {
    color: #F1F5F9;
}
/*Education table*/

.education_table {
    width: 100%;
    overflow-x: auto;
}

/* Card profile */

.profile_card {
    background-color: rgba(0, 0, 0, 0.8);
    color: #F1F5F9;
    padding: 20px;
    border-radius: 10px;
    min-width: 0;
}

/* image profile */

.profile-image {
    display: block;
    width: 100%;
    max-width: 250px;
    height: auto;
    margin: 10px auto 20px;
}

/*FOR THE SCROLL OF THE NAV BAR*/

.navbar.is-stuck {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
}

/*Table of Contents style*/
.table_of_contents .list-group-item {
  background-color: rgba(20, 20, 25, 0.85);
  border-color: rgba(255, 255, 255, 0.15);
  color: #f1f5f9;
}

.table_of_contents .list-group-item a {
  color: #93c5fd; 
  text-decoration: none;
  display: block;
}

.table_of_contents .list-group-item:hover {
  background-color: rgba(45, 45, 58, 0.95);
}

.table_of_contents .list-group-item:hover a {
  color: #ffffff;
}

/*Image Gallery functionality*/
.scrapbook-img {
  display: block;
  height: 220px;
  object-fit: cover;
  transition: filter 0.25s ease;
}

.clickable-img {
  cursor: pointer;
}

.clickable-img:hover {
  filter: brightness(75%);
}

/* Pop-up Modal */
.photo-modal {
  display: none;
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.72);
  z-index: 2000;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.photo-modal.is-open {
  display: flex;
}

.photo-modal-box {
  background-color: #ffffff;
  color: #1e293b;
  border-radius: 16px;
  width: min(92vw, 760px);
  max-height: 90vh;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
  display: flex;
  flex-direction: column;
}

.photo-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 20px;
  border-bottom: 1px solid #e2e8f0;
}

.photo-modal-title {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
  color: #1e293b;
}

.photo-modal-close {
  background: transparent;
  border: none;
  color: #64748b;
  font-size: 28px;
  line-height: 1;
  padding: 2px 8px;
  border-radius: 8px;
  cursor: pointer;
}

.photo-modal-close:hover {
  background-color: #f1f5f9;
  color: #0f172a;
}

.photo-modal-body {
  padding: 18px 20px 22px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: auto;
}

.photo-modal-img {
  display: block;
  max-width: 100%;
  max-height: 70vh;
  border-radius: 12px;
  object-fit: contain;
}

/* Dark gallery card & caption */
.gallery-card,
#Picture_Gallery .rounded-4 {
  background-color: rgba(18, 20, 26, 0.9);
  border-color: rgba(255, 255, 255, 0.14) !important;
}

#Picture_Gallery .bg-white {
  background-color: rgba(24, 27, 35, 0.95) !important;
}

#Picture_Gallery .text-dark,
.gallery-caption {
  color: #f1f5f9 !important;
}

/* Darken image on hover*/
.gallery-image,
.clickable-img,
.scrapbook-img {
  filter: brightness(90%);
  transition: filter 0.25s ease, transform 0.25s ease;
}

.gallery-image:hover,
.clickable-img:hover,
.gallery-card:hover .gallery-image,
.gallery-card:hover .clickable-img {
  filter: brightness(60%);
}
/* Backdrop */
.image-lightbox,
.photo-modal {
  background-color: rgba(0, 0, 0, 0.82);
  z-index: 3000;
}

/* Custom modal box */
.lightbox-dialog,
.photo-modal-box {
  background-color: #14171f;
  color: #f1f5f9;
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.lightbox-header,
.photo-modal-header {
  border-bottom-color: rgba(255, 255, 255, 0.12);
}

.lightbox-title,
.photo-modal-title {
  color: #f8fafc;
}

.lightbox-close,
.photo-modal-close {
  color: #cbd5e1;
}

.lightbox-close:hover,
.photo-modal-close:hover {
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffffff;
}

/* Bootstrap 5 modal (if using .modal) */
.modal {
  z-index: 3000;
}

.modal-content {
  background-color: #14171f;
  color: #f1f5f9;
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.modal-header {
  border-bottom-color: rgba(255, 255, 255, 0.12);
}

.modal-header .btn-close {
  filter: invert(1) grayscale(100%) brightness(200%);
}
.main-layout{
  display: grid;

  grid-template-columns:
  minmax(180px, 1fr)
  minmax(0,2.5fr)
  minmax(250px,1fr);

  grid-template-areas:
    "navbar navbar navbar"
    "sidebar content profile";

  gap:20px;
  padding:20px;
  max-width:1600px;
  margin:0 auto;
  align-items: start;
}

/*Grid Areas*/

.navbar{
  grid-area: navbar;
}
.table_of_contents{
  grid-area: sidebar;
}
.content_actual{
  grid-area: content;
}
.profile_card,.profile{
  grid-area: profile;
}

/*Galleria de imahe*/

.gallery-image {
    max-width: 250px;
    height: auto;
    margin: 10px;
    border-radius: 8px;
}

.grid_gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  align-items: start;
  text-align: center;
}
.navbar-container .navbar-menu{
  display:none;
  flex-direction:column;
  align-items: flex-start;
  gap: 1.7rem !important;
  position:fixed;
  height:100vh;
  width:250px;
  top:0;
  right:0;
  padding:5rem 1.5rem;
  box-shadow: 0 10px 10px rgba(0,0,0,.5);
  backdrop-filter:blur(10px);
  z-index:998;
}
.navbar-container .navbar-menu.is-active{
  display:flex;
}
.navbar-toggle{
    display:block;
    z-index:999;
    background:transparent;
    z-index:999;
}
.bar{
  display:block;
  width:25px;
  height:3px;
  margin:5px auto;
  background-color:white;
  transition: all 0.3 ease-in-out;
}
.navbar-toggle.is-active .bar:nth-child(2){
  opacity:0;
}
.navbar-container .navbar-toggle.is-active .bar:nth-child(1){
  transform:translateY(8px) rotate(45deg);
}
.navbar-container .navbar-toggle.is-active .bar:nth-child(3){
  transform:translateY(-8px) rotate(-45deg);
}
/*Layout for mobile. Responsive actually.*/
@media (max-width: 992px) {
  .main-layout {
    grid-template-columns: 1fr;
    grid-template-areas:
      "navbar"
      "sidebar"
      "content"
      "profile";
  }
}
/*Layout for phones.*/
@media (max-width: 576px) {
  .main-layout {
    padding: 10px;
    gap: 12px;
  }

  .top_nav_bar div {
    margin: 4px;
    padding: 8px 12px;
    font-size: 16px;
  }
}
/*Gallery grid for mobile devices*/
@media (max-width: 576px) {
  .gallery-grid {
    grid-template-columns: 1fr;
  }
}
</style>