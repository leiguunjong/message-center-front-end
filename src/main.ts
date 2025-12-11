import { createApp } from 'vue';
// import './style.css';
import App from './App.vue'
// import index from './index.vue';
import { setupStore } from './store';
import { setupRouter } from './router';
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";
import 'bootstrap/dist/js/bootstrap';

function bootstrap() {
    const app = createApp(App)
    // const app = createApp(index)
    // router
    setupRouter(app)
    // store
    setupStore(app)
    app.mount('#app')
}

bootstrap();