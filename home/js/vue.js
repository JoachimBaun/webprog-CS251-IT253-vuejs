const app = Vue.createApp({
data() {
return {
    message: "I am Joachim Gavin Y. Baun"
}
}
})

const tableOfContents = Vue.createApp({
    data(){
        return{
            message:"Table of Contents"
        }
    }
})

app.mount('#app')
tableOfContents.mount('#tableOfContents')