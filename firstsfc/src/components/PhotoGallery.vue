<template>

<!--MAIN CONTENT!!!-->
<div class="Photo-Gallery">
    <!--Picture Gallery-->
  <div class="container-fluid galleryImages">
    <div class="heading pt-4">
      <h1 class="text-center text-white pt-4"> Photo Gallery </h1>
    </div>
    <div class="row py-5 px-lg-5 px-sm-0">
      <div class="column">
        <div class="wrapper">
            <div class="imageBruh" id="butterCard">
              <img src="/images/Butter.jpg" alt="Butter">
              <div class="imageCaption">
                <h1>Butter.</h1>
              </div>
            </div>
        </div>
        <div class="wrapper">
          <div class="imageBruh" id="grandStationCard">
              <img src="/images/GrandStation.jpg" alt="Grand Station">
              <div class="imageCaption">
                <h1>Grand Station.</h1>
              </div>
            </div>
        </div>
        <div class="wrapper">
          <div class="imageBruh" id="empStateView2Card">
              <img src="/images/EmpireStateBuildingView2.jpg" alt="Empire State Building View 2">
              <div class="imageCaption">
                <h1>Empire State Building View #2.</h1>
              </div>
            </div>
        </div>
        <div class="wrapper">
          <div class="imageBruh" id="potterNewYorkCard">
              <img src="/images/PotterNewYork.jpg" alt="Harry Potter New York">
              <div class="imageCaption">
                <h1>Harry Potter Station.</h1>
              </div>
            </div>
        </div>
      </div>
      <div class="column">
        <div class="wrapper">
          <div class="imageBruh">
              <img src="/images/Cookie.jpg" alt="Cookie">
              <div class="imageCaption">
                <h1>Cookie.</h1>
              </div>
            </div>
        </div>
        <div class="wrapper">
          <div class="imageBruh">
              <img src="/images/EmpireStateBuildingView1.jpg" alt="Empire State Building View 2">
              <div class="imageCaption">
                <h1>Empire State Building View #1.</h1>
              </div>
            </div>
        </div>
        <div class="wrapper">
          <div class="imageBruh">
              <img src="/images/Universal_Singapore.jpg" alt="Cookie">
              <div class="imageCaption">
                <h1>Universal Studios Singapore.</h1>
              </div>
            </div>
        </div>
        <div class="wrapper">
          <div class="imageBruh">
              <img src="/images/EmpireStateBuilding.jpg" alt="Cookie">
              <div class="imageCaption">
                <h1>Empire State Building.</h1>
              </div>
            </div>
        </div>
      </div>
      <div class="column">
        <div class="wrapper">
          <div class="imageBruh">
              <img src="/images/Mocha.jpg" alt="Mocha">
              <div class="imageCaption">
                <h1>Mocha.</h1>
              </div>
            </div>
        </div>
        <div class="wrapper">
          <div class="imageBruh">
              <img src="/images/BidenWelcomeCenter.jpg" alt="Cookie">
              <div class="imageCaption">
                <h1>Biden Welcome Center.</h1>
              </div>
            </div>
        </div>
        <div class="wrapper">
          <div class="imageBruh">
              <img src="/images/AbrahamLincolnStatue.jpgamLincolnSrc" alt="Abraham Lincoln Statue">
              <div class="imageCaption">
                <h1>Abraham Memorial.</h1>
              </div>
            </div>
        </div>
        <div class="wrapper">
          <div class="imageBruh">
              <img src="/images/Ww2PacificMemorial.jpg" alt="Pacific Memorial">
              <div class="imageCaption">
                <h1>World War 2 Pacific Memorial.</h1>
              </div>
            </div>
        </div>
      </div>
        </div>
      </div>
    </div>
</template>

<script>
  mounted() {
    const navBar = this.$el.querySelector('.navbar');
    const navbarToggle = this.$el.querySelector('.navbar-toggle');
    const navbarMenu = this.$el.querySelector('.navbar-menu');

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

    let handleToggleClick = null;
    if (navbarToggle && navbarMenu) {
      handleToggleClick = () => {
        navbarToggle.classList.toggle('is-active');
        navbarMenu.classList.toggle('is-active');
      };
      navbarToggle.addEventListener('click', handleToggleClick);
    }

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
  };
</script>

<style>
.main-layout{
  display: grid;

  grid-template-columns:
  minmax(180px, 1fr)
  minmax(0,2.5fr)
  minmax(250px,1fr);

  grid-template-areas:
    "navbar navbar navbar"
    "contentactual contentactual contentactual";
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
.content_actual{
  grid-area:contentactual;
}

/*New Photo Gallery stuff*/
.row{
  display:grid;
  grid-template-columns:repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}
.column{
  grid-column: auto;
  min-width: 0;
  width: auto;
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
@media (max-width: 768px) {
  .row {
    grid-template-columns: 1fr;
  }
}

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
.wrapper {
  width: 100%;
  height: auto;
  padding: 0;
  background-color: transparent;
  display: block;
}
.imageBruh {
  width: 100%;
  max-width: 100%;
  position: relative;
  border-radius: 10px;
  overflow: hidden;
}
img{
  width:100%;
  display:block;
  margin:auto;
}
.imageCaption{
  width:100%;
  height:100%;
  top:0;
  left:0;
  position:absolute;
  background:rgba(0,0,0,0.7);
  display:flex;
  justify-content:center;
  align-items:center;
  opacity:0;
  transition:0.5s;
  font-size: clamp(1rem, 1.8vw, 1.6rem);
  color: #fff;
  margin-bottom: 0;
  padding: 0 10px;
  text-align: center;
}
.imageCaption:hover{
  opacity:1;
}
.imageCaption h1{
  font-size:55px;
  color:#fff;
  margin-bottom:15px;
}
.content p{
  font-size: 19px;
  color:#fff;
}
.content:hover > *{
  transform:translateY(0px);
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