const app = Vue.createApp({
data() {
return {
    message: "I am Joachim Gavin Y. Baun."
}
}
})

const tableOfContents = Vue.createApp({
    data(){
        return{
            message:"Table of Contents but in Vue.js"
        }
    }
})

const homePage = Vue.createApp({
    data(){
        return{
            message:"Home Page"
        }
    }
})

app.mount('#app')
tableOfContents.mount('#tableOfContents')
homePage.mount('#homePage')